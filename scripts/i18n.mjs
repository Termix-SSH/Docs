// Translated docs. The LLM server translates one flat file of strings.
//
//   node scripts/i18n.mjs extract   docs and UI text -> i18n/en.json
//   node scripts/i18n.mjs render    i18n/translated/*.json -> i18n/<locale>/
//
// Only i18n/languages.json and i18n/translated/ are committed.
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
  hashText,
  mapPage,
  messageUnit,
  pageStrings,
  translateMessage,
  translator,
} from "./i18n-lib.mjs";

const root = fileURLToPath(new URL("../", import.meta.url));
const at = (...parts) => path.join(root, ...parts);
const readJson = (file) => JSON.parse(fs.readFileSync(file, "utf8"));
const write = (file, text) => {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, text);
};
const toJson = (value) => `${JSON.stringify(value, null, 2)}\n`;

const languages = readJson(at("i18n/languages.json"));
const translatedFile = (language) =>
  at("i18n/translated", `${language.file}.json`);

const pages = fs
  .readdirSync(at("docs"), { recursive: true })
  .filter((file) => /\.mdx?$/.test(file))
  .sort()
  .map((file) => ({ file, source: fs.readFileSync(at("docs", file), "utf8") }));

const envVars = readJson(at("src/data/env.json")).core;

/** Menu, footer and component text, as Docusaurus writes it. */
function uiMessages() {
  const dir = at("i18n/en");
  fs.rmSync(dir, { recursive: true, force: true });
  execFileSync(
    process.execPath,
    [
      at("node_modules/@docusaurus/core/bin/docusaurus.mjs"),
      "write-translations",
      "--locale",
      "en",
    ],
    {
      cwd: root,
      stdio: ["ignore", "ignore", "inherit"],
      // Any other locale leaves out the pages that stay English.
      env: { ...process.env, DOCUSAURUS_CURRENT_LOCALE: languages[0].locale },
    },
  );
  const files = {
    "code.json": {},
    "docusaurus-theme-classic/navbar.json": {},
    "docusaurus-theme-classic/footer.json": {},
    "docusaurus-plugin-content-docs/current.json": {},
  };
  for (const file of Object.keys(files)) {
    for (const [id, { message }] of Object.entries(
      readJson(path.join(dir, file)),
    )) {
      // Docusaurus ships its own translations for the theme.
      if (id.startsWith("theme.") || !/\p{L}/u.test(message)) continue;
      files[file][id] = message;
    }
  }
  // English is built from the source, not from this folder.
  fs.rmSync(dir, { recursive: true, force: true });
  for (const v of envVars) files["code.json"][`env.${v.name}`] = v.description;
  return files;
}

function extract() {
  const strings = {};
  const add = (text) => (strings[hashText(text)] = text);
  for (const messages of Object.values(uiMessages()))
    Object.values(messages).map(messageUnit).forEach(add);
  for (const { source } of pages) pageStrings(source).forEach(add);
  write(at("i18n/en.json"), toJson(strings));
  const chars = Object.values(strings).join("").length;
  console.log(`${Object.keys(strings).length} strings, ${chars} characters`);
}

function render() {
  const ready = languages.filter((l) => fs.existsSync(translatedFile(l)));
  for (const { locale } of languages)
    fs.rmSync(at("i18n", locale), { recursive: true, force: true });
  if (!ready.length) return console.log("No translations yet, English only.");

  const ui = uiMessages();
  for (const language of ready) {
    const translations = readJson(translatedFile(language));
    const dir = at("i18n", language.locale);
    const missing = new Set();
    const note = (text) => missing.add(text);
    for (const [file, messages] of Object.entries(ui)) {
      const out = {};
      for (const [id, message] of Object.entries(messages))
        out[id] = { message: translateMessage(translations, message, note) };
      write(path.join(dir, file), toJson(out));
    }
    const take = translator(translations, note);
    for (const { file, source } of pages) {
      write(
        path.join(dir, "docusaurus-plugin-content-docs/current", file),
        mapPage(source, take),
      );
    }
    console.log(`${language.locale}: ${missing.size} strings still in English`);
    if (process.argv.includes("--verbose"))
      for (const text of missing) console.log(`  ${text}`);
  }
}

const commands = { extract, render };
const command = commands[process.argv[2]];
if (!command) {
  console.error("usage: i18n.mjs extract|render [--verbose]");
  process.exit(1);
}
command();
