// Turns docs pages into flat strings and back. No I/O here, see i18n.mjs.
import { createHash } from "node:crypto";
import GithubSlugger from "github-slugger";

// These parts of the site are only built in English.
const ENGLISH_ONLY = /^\/(develop|plugins|api)(?=[/#?]|$)/;

export const hashText = (text) =>
  createHash("sha1").update(text).digest("hex").slice(0, 12);

export const localUrl = (url) =>
  ENGLISH_ONLY.test(url) ? `https://docs.termix.site${url}` : url;

const MASKS =
  /(?<code>(?<!`)(`+)(?!`)[^]*?(?<!`)\2(?!`))|(?<tag><\/?[A-Za-z][^>]*>|<https?:[^>]+>)|(?<image>!?)\[(?<text>(?:`[^`]*`|\\.|[^\]\\])*)\]\((?<url>[^)\s]*)(?<title>\s+"[^"]*")?\)/g;

/** Swaps code, links and tags for {{placeholders}} the translator must keep. */
export function mask(source) {
  const slots = new Map();
  const counts = {};
  const next = (kind) => `${kind}${(counts[kind] = (counts[kind] ?? 0) + 1)}`;
  const put = (kind, value) => {
    const name = next(kind);
    slots.set(`{{${name}}}`, value);
    return `{{${name}}}`;
  };
  const run = (text) =>
    text.replace(MASKS, (all, ...rest) => {
      const g = rest.at(-1);
      if (g.code) return put("c", all);
      if (g.tag) return put("t", all);
      const name = next(g.image ? "m" : "l");
      slots.set(`{{${name}}}`, `${g.image}[`);
      slots.set(`{{/${name}}}`, `](${localUrl(g.url)}${g.title ?? ""})`);
      return `{{${name}}}${run(g.text)}{{/${name}}}`;
    });
  return { text: run(source), slots };
}

const count = (text, pattern) => (text.match(pattern) ?? []).length;

/** Puts the code, links and tags back. Null when the translation is broken. */
export function unmask(masked, slots) {
  const open = [];
  for (const [, close, name] of masked.matchAll(/\{\{(\/?)([lm]\d+)\}\}/g)) {
    if (!close) open.push(name);
    else if (open.pop() !== name) return null;
  }
  if (open.length) return null;
  const plain = masked.replace(/\{\{\/?[a-z]\d+\}\}/g, "");
  if (/[{}<`]/.test(plain)) return null;
  return masked.replace(/\{\{[^{}]+\}\}/g, (slot) => slots.get(slot) ?? slot);
}

/** The string to translate, or null when there are no words in it. */
export function unitText(source) {
  const { text } = mask(source);
  const plain = text.replace(/\{\{\/?[a-z]\d+\}\}/g, "");
  return /[{}<`]/.test(plain) || !/\p{L}/u.test(plain) ? null : text;
}

// A translated paragraph must not turn into a list, heading or quote.
const escapeStart = (text) =>
  text
    .replace(/^(\d+)([.)])(?=\s)/, "$1\\$2")
    .replace(/^([-+*#>]|#+)(?=\s)/, "\\$1");

function headingText(text) {
  return text
    .replace(/!?\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/[`*]/g, "")
    .replace(/\\(.)/g, "$1");
}

const splitCells = (row) => row.split(/(?<!\\)\|/);

const START =
  /^(\s*)(?:([-*+]|\d+[.)])(\s+)|(#{1,6})(\s+)|(>\s?)|(:::)|(\|)|(<|import\s|export\s))/;

/**
 * Rebuilds a page with every piece of prose passed through `take`. `take`
 * gets the English Markdown and returns what to write instead.
 */
export function mapPage(source, take) {
  const out = [];
  const slugger = new GithubSlugger();
  let body = source;

  const front = /^---\n([^]*?)\n---\n/.exec(source);
  if (front) {
    body = source.slice(front[0].length);
    const lines = front[1].split("\n").map((line) => {
      const m = /^(title|description|sidebar_label):\s*(.+)$/.exec(line);
      if (!m) return line;
      const quoted = /^(["'])([^]*)\1$/.exec(m[2]);
      const value =
        quoted?.[1] === '"' ? JSON.parse(m[2]) : (quoted?.[2] ?? m[2]);
      return `${m[1]}: ${JSON.stringify(take(value))}`;
    });
    out.push("---", ...lines, "---");
  }

  // Joins wrapped lines, so a paragraph or list item is one block.
  const blocks = [];
  let fence = null;
  let joinable = false;
  for (const line of body.split("\n")) {
    const mark = /^\s*(`{3,}|~{3,})/.exec(line)?.[1];
    if (fence) {
      blocks.push({ raw: line });
      if (mark && mark[0] === fence[0] && mark.length >= fence.length)
        fence = null;
      continue;
    }
    if (mark) {
      fence = mark;
      joinable = false;
      blocks.push({ raw: line });
      continue;
    }
    const m = START.exec(line);
    if (!line.trim() || m?.[9]) {
      joinable = false;
      blocks.push({ raw: line });
    } else if (!m && joinable) {
      blocks.at(-1).line += ` ${line.trim()}`;
    } else {
      joinable = !m || Boolean(m[2] || m[6]);
      blocks.push({ line, m });
    }
  }

  for (const { raw, line, m } of blocks) {
    if (raw !== undefined) {
      out.push(raw);
    } else if (!m) {
      const indent = /^\s*/.exec(line)[0];
      out.push(indent + escapeStart(take(line.trim())));
    } else if (m[2] || m[6]) {
      const inner = line.slice(m[0].length);
      out.push(m[0] + (inner.trim() ? escapeStart(take(inner.trim())) : ""));
    } else if (m[4]) {
      const [, text, id] = /^(.*?)(?:\s*\{#([^}]+)\})?\s*$/.exec(
        line.slice(m[0].length),
      );
      const slug = id ?? slugger.slug(headingText(text));
      const suffix = id || m[4].length > 1 ? ` {#${slug}}` : "";
      out.push(m[0] + take(text) + suffix);
    } else if (m[7]) {
      const [, start, title] = /^(\s*:::+\s*[\w-]*\s*)(.*)$/.exec(line);
      out.push(start + (title ? take(title) : ""));
    } else if (/^[\s|:-]+$/.test(line)) {
      out.push(line);
    } else {
      const cells = splitCells(line.trim()).slice(1, -1);
      out.push(
        `| ${cells
          .map((cell) => {
            const text = cell.trim();
            return text ? take(text).replace(/(?<!\\)\|/g, "\\|") : "";
          })
          .join(" | ")} |`,
      );
    }
  }
  return out.join("\n");
}

/** Every string of a page, in page order. */
export function pageStrings(source) {
  const texts = [];
  mapPage(source, (english) => {
    const text = unitText(english);
    if (text) texts.push(text);
    return english;
  });
  return texts;
}

/** Returns a translated string, or the English one when there is none. */
export function translator(translations, missing = () => {}) {
  return (english) => {
    const { text, slots } = mask(english);
    const fallback = () => unmask(text, slots) ?? english;
    if (!unitText(english)) return fallback();
    const value = translations[hashText(text)];
    const result = value ? unmask(value, slots) : null;
    if (!result) missing(text);
    return result ?? fallback();
  };
}

// Docusaurus messages use {name}, the translator keeps {{name}}.
export const messageUnit = (message) => message.replace(/\{(\w+)\}/g, "{{$1}}");
const fromUnit = (text) => text.replace(/\{\{(\w+)\}\}/g, "{$1}");

export function translateMessage(translations, message, missing = () => {}) {
  const value = translations[hashText(messageUnit(message))];
  if (!value) missing(message);
  return value ? fromUnit(value) : message;
}
