#!/usr/bin/env node
// Refresh the core reference and community catalog. Archived plugin docs stay in this repo.
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import * as tar from "tar";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const COMMUNITY_URL =
  "https://raw.githubusercontent.com/Termix-SSH/Termix-Registry/main/community/index.json";
const CORE_REPO = "Termix-SSH/Termix";
const CACHE = path.join(ROOT, ".cache", "sources");
const TOKEN = process.env.GITHUB_TOKEN || process.env.GH_TOKEN || "";

const OUT = {
  openapi: path.join(ROOT, "static", "openapi"),
  data: path.join(ROOT, "src", "data"),
  develop: path.join(ROOT, "develop", "reference"),
};

function option(name, fallback = null) {
  const i = process.argv.indexOf(name);
  return i === -1 ? fallback : process.argv[i + 1];
}

const args = {
  community: option("--community", COMMUNITY_URL),
  core: option("--core"),
  sdk: option("--sdk"),
};

// --- fetching -----------------------------------------------------------

async function get(url, accept = "application/json") {
  const headers = { Accept: accept, "User-Agent": "termix-docs-sync" };
  if (TOKEN && url.includes("api.github.com"))
    headers.Authorization = `Bearer ${TOKEN}`;
  const res = await fetch(url, { headers, redirect: "follow" });
  if (!res.ok) throw new Error(`${res.status} ${url}`);
  return res;
}

async function readJson(source) {
  if (/^https?:/.test(source)) return (await get(source)).json();
  return JSON.parse(fs.readFileSync(source, "utf8"));
}

/** Downloads and unpacks a repo at a ref, cached by repo and ref. */
async function fetchSource(repo, ref) {
  const dir = path.join(
    CACHE,
    repo.replace("/", "__"),
    ref.replace(/[\\/]/g, "_"),
  );
  if (fs.existsSync(path.join(dir, ".done"))) return dir;
  fs.rmSync(dir, { recursive: true, force: true });
  fs.mkdirSync(dir, { recursive: true });
  const res = await get(
    `https://codeload.github.com/${repo}/tar.gz/${ref}`,
    "application/gzip",
  );
  const file = path.join(
    os.tmpdir(),
    `termix-docs-${process.pid}-${Date.now()}.tgz`,
  );
  fs.writeFileSync(file, Buffer.from(await res.arrayBuffer()));
  await tar.x({ file, cwd: dir, strip: 1 });
  fs.rmSync(file, { force: true });
  fs.writeFileSync(path.join(dir, ".done"), "");
  return dir;
}

async function latestRelease(repo) {
  const res = await get(`https://api.github.com/repos/${repo}/releases/latest`);
  return res.json();
}

// --- small helpers ------------------------------------------------------

const read = (file) =>
  fs.existsSync(file) ? fs.readFileSync(file, "utf8") : null;
const readJsonFile = (file) => {
  const text = read(file);
  return text ? JSON.parse(text) : null;
};

function write(file, text) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, text.endsWith("\n") ? text : `${text}\n`);
}

function lookup(locale, key) {
  if (!key || !locale) return "";
  const value = key.split(".").reduce((node, part) => node?.[part], locale);
  return typeof value === "string" ? value : "";
}

const cell = (value) =>
  String(value ?? "")
    .replace(/\|/g, "\\|")
    .replace(/\r?\n/g, " ")
    .trim();

function table(head, rows) {
  if (rows.length === 0) return "";
  return [
    `| ${head.join(" | ")} |`,
    `| ${head.map(() => "---").join(" | ")} |`,
    ...rows.map((r) => `| ${r.map(cell).join(" | ")} |`),
  ].join("\n");
}

function frontMatter(data) {
  const lines = ["---"];
  for (const [key, value] of Object.entries(data)) {
    if (value === undefined) continue;
    lines.push(`${key}: ${JSON.stringify(value)}`);
  }
  lines.push("---", "");
  return lines.join("\n");
}

let sdkRoot = null;
async function sdk(name) {
  if (sdkRoot) {
    const file = path.join(sdkRoot, "dist", `${name}.js`);
    if (!fs.existsSync(file))
      throw new Error(
        `${file} is missing. Build the SDK first (npm run build:sdk in core).`,
      );
    return import(pathToFileURL(file).href);
  }
  return import(`@termix-ssh/plugin-sdk/${name}`);
}

/**
 * The API pages are MDX, where a bare <id> in a description is read as a tag.
 * Words with angle brackets become inline code, which reads better anyway.
 */
function mdxSafeSpec(spec) {
  const fix = (text) =>
    text
      .split(/(`[^`]*`)/)
      .map((part, i) =>
        i % 2 === 1 ? part : part.replace(/(\S*<[^<>\s]+>\S*)/g, "`$1`"),
      )
      .join("");
  const walk = (node) => {
    if (Array.isArray(node)) return node.map(walk);
    if (!node || typeof node !== "object") return node;
    const out = {};
    for (const [key, value] of Object.entries(node)) {
      out[key] =
        (key === "description" || key === "summary") &&
        typeof value === "string"
          ? fix(value)
          : walk(value);
    }
    return out;
  };
  return walk(spec);
}

// The spec's "/" server is right inside Termix, but here it would show as
// "//path", so readers fill in their own server instead.
const DOCS_SERVERS = [
  {
    url: "{server}",
    description: "Your Termix server",
    variables: { server: { default: "https://termix.example.com" } },
  },
];

function writeSpec(file, spec) {
  const out = { ...mdxSafeSpec(spec), servers: DOCS_SERVERS };
  write(file, JSON.stringify(out, null, 2));
}

// --- core ---------------------------------------------------------------

const RISK_LABEL = {
  critical: "Critical",
  high: "High",
  medium: "Medium",
  low: "Low",
};

/** Reads CAPABILITY_CATALOG entries without running TypeScript. */
function readCapabilities(coreDir, coreLocale) {
  const text =
    read(path.join(coreDir, "packages/plugin-sdk/src/capabilities.ts")) ?? "";
  const list = [];
  for (const m of text.matchAll(
    /entry\("([a-z]+:[a-z-]+)",\s*"(critical|high|medium|low)"\)/g,
  )) {
    list.push({
      id: m[1],
      risk: m[2],
      title: lookup(coreLocale, `plugins.capabilities.${m[1]}.title`),
      consequence: lookup(
        coreLocale,
        `plugins.capabilities.${m[1]}.consequence`,
      ),
    });
  }
  return list;
}

async function syncCore() {
  let dir = args.core ? path.resolve(args.core) : null;
  let version = null;
  if (!dir) {
    const release = await latestRelease(CORE_REPO);
    version = release.tag_name.replace(/^v/, "");
    dir = await fetchSource(CORE_REPO, release.tag_name);
  }
  const pkg = readJsonFile(path.join(dir, "package.json"));
  version ??= pkg?.version ?? "0.0.0";
  sdkRoot ??= args.sdk
    ? path.resolve(args.sdk)
    : args.core
      ? path.join(dir, "packages", "plugin-sdk")
      : null;

  const locale = readJsonFile(path.join(dir, "src/ui/locales/en.json")) ?? {};
  const capabilities = readCapabilities(dir, locale);
  const env = readJsonFile(path.join(dir, "env.catalog.json"));
  const tags = readJsonFile(
    path.join(dir, "src/backend/utils/openapi-tags.json"),
  );
  const links = readJsonFile(path.join(dir, "src/ui/lib/docs-pages.json"));
  const schema = readJsonFile(
    path.join(dir, "packages/plugin-sdk/schema/manifest.schema.json"),
  );
  const sdkChangelog = read(path.join(dir, "packages/plugin-sdk/CHANGELOG.md"));

  // A release from before the docs rebuild has none of these, so the last
  // good copy stays.
  if (!env || !tags) {
    console.warn(
      `core ${version} has no env catalog or API tags, keeping the old copies`,
    );
  } else {
    const { buildOpenApi } = await sdk("openapi");
    const spec = await buildOpenApi({
      title: "Termix API",
      version,
      description:
        "Core and built-in features. Community plugins document their own routes.",
      files: [path.join(dir, "src/backend/**/!(*.test).ts")],
      tags,
    });
    writeSpec(path.join(OUT.openapi, "core.json"), spec);
  }

  if (links)
    write(
      path.join(OUT.data, "app-links.json"),
      JSON.stringify(links, null, 2),
    );
  if (capabilities.length)
    write(
      path.join(OUT.data, "capabilities.json"),
      JSON.stringify(capabilities, null, 2),
    );
  if (schema) writeManifestReference(schema);
  if (capabilities.length) writeCapabilityReference(capabilities);
  if (sdkChangelog) writeSdkChangelog(sdkChangelog);

  const tokensPath = path.join(dir, "src/ui/theme/tokens.ts");
  if (!fs.existsSync(tokensPath)) {
    console.warn("No theme tokens in this release, keeping the previous table");
    return { env };
  }
  const { TOKENS } = await import(pathToFileURL(tokensPath).href);
  write(
    path.join(ROOT, "develop/_theme-tokens.md"),
    table(
      ["Token", "Kind", "Dark", "Light", "Min", "Max", "Use"],
      TOKENS.map((t) => [t.name, t.kind, t.dark, t.light, t.min, t.max, t.use]),
    ),
  );
  return { env };
}

function writeManifestReference(schema) {
  const props = schema.properties ?? {};
  const required = new Set(schema.required ?? []);
  const rows = Object.entries(props).map(([name, def]) => [
    `\`${name}\``,
    required.has(name) ? "yes" : "",
    def.type ?? (def.enum ? "string" : "object"),
    def.description ?? "",
  ]);
  const contributes = props.contributes?.properties ?? {};
  const contribRows = Object.entries(contributes).map(([name, def]) => [
    `\`${name}\``,
    def.description ?? "",
  ]);
  const categories = props.category?.enum ?? [];
  write(
    path.join(OUT.develop, "manifest.md"),
    frontMatter({
      title: "Manifest fields",
      sidebar_position: 1,
      description: "Every field manifest.json can have.",
    }) +
      [
        "This page is made from `manifest.schema.json` in the plugin SDK. Point your editor at it to get the same checks while you type:",
        "",
        "```json",
        '{ "$schema": "./node_modules/@termix-ssh/plugin-sdk/schema/manifest.schema.json" }',
        "```",
        "",
        "## Top level",
        "",
        table(["Field", "Required", "Type", "What it is"], rows),
        "",
        "## contributes",
        "",
        table(["Field", "What it adds"], contribRows),
        "",
        categories.length
          ? "## Categories\n\n" + categories.map((c) => `- ${c}`).join("\n")
          : "",
        "",
      ].join("\n"),
  );
}

function writeCapabilityReference(capabilities) {
  const order = ["critical", "high", "medium", "low"];
  const parts = [
    frontMatter({
      title: "Capabilities",
      sidebar_position: 2,
      description: "Every capability a plugin can ask for.",
    }),
    "A capability is something a plugin's code may do. List what you need in `capabilities` in `manifest.json`. People see this list before they install your plugin, worst first. The SDK method that needs a capability throws if the manifest does not list it.",
    "",
    "Capabilities are not user permissions. A capability says what the plugin's code can reach. A permission says which users can use a feature.",
    "",
  ];
  for (const risk of order) {
    const rows = capabilities
      .filter((c) => c.risk === risk)
      .map((c) => [`\`${c.id}\``, c.title, c.consequence]);
    if (!rows.length) continue;
    parts.push(
      `## ${RISK_LABEL[risk]}`,
      "",
      table(["Capability", "Shown as", "What it means"], rows),
      "",
    );
  }
  write(path.join(OUT.develop, "capabilities.md"), parts.join("\n"));
}

function writeSdkChangelog(text) {
  const body = text.replace(/^# .*\r?\n/, "").trim();
  write(
    path.join(OUT.develop, "sdk-changelog.md"),
    frontMatter({ title: "SDK changelog", sidebar_position: 9 }) +
      "Changes to `@termix-ssh/plugin-sdk`. A release that bumps the plugin API says so at the top.\n\n" +
      body +
      "\n",
  );
}

// --- app downloads ------------------------------------------------------

async function syncReleases() {
  try {
    const release = await latestRelease(CORE_REPO);
    write(
      path.join(OUT.data, "releases.json"),
      JSON.stringify(
        {
          tag: release.tag_name,
          url: release.html_url,
          publishedAt: release.published_at,
          assets: release.assets.map((a) => ({
            name: a.name,
            url: a.browser_download_url,
            size: a.size,
          })),
        },
        null,
        2,
      ),
    );
  } catch (error) {
    console.warn(`could not read the latest core release: ${error.message}`);
  }
}

// --- plugins ------------------------------------------------------------

function writeEnv(core, plugins) {
  const vars = (core.env?.vars ?? []).filter(
    (v) => !v.internal && v.group !== "internal",
  );
  const out = {
    groups: Object.fromEntries(
      Object.entries(core.env?.groups ?? {}).filter(
        ([group]) => group !== "internal",
      ),
    ),
    core: vars,
    plugins: plugins
      .filter((p) => p.env?.length)
      .map(({ id, name, env }) => ({ id, name, vars: env })),
  };
  if (core.env)
    write(path.join(OUT.data, "env.json"), JSON.stringify(out, null, 2));
}

/** Imports only the Lucide icons plugins use, so the site does not ship all of them. */
async function writeIcons(plugins) {
  const lucide = await import("lucide-react");
  const known = new Set(Object.keys(lucide.icons ?? {}));
  const names = [...new Set(["Puzzle", ...plugins.map((p) => p.icon)])]
    .filter((name) => /^[A-Z][A-Za-z0-9]*$/.test(name) && known.has(name))
    .sort();
  write(
    path.join(OUT.data, "plugin-icons.ts"),
    [
      "// Made by scripts/sync-content.mjs. Do not edit.",
      `import { ${names.join(", ")} } from "lucide-react";`,
      "",
      `export const PLUGIN_ICONS = { ${names.join(", ")} };`,
      "",
    ].join("\n"),
  );
}

/** Community plugins have no pages here, so only what the catalog cards show. */
async function syncCommunity() {
  let index;
  try {
    index = await readJson(args.community);
  } catch (err) {
    console.warn(`community index skipped: ${err.message}`);
    return [];
  }
  return (index.plugins ?? [])
    .map((p) => {
      const latest = p.versions?.[0] ?? p.prereleases?.[0];
      return {
        id: p.id,
        name: p.name,
        description: p.description,
        category: p.category,
        icon: p.icon,
        author: p.author,
        repository: p.repository,
        docs: p.docs ?? p.repository,
        latest: latest?.version ?? "",
        prerelease: !p.versions?.length,
        capabilities: latest?.capabilities ?? [],
      };
    })
    .sort((a, b) => a.name.localeCompare(b.name));
}

async function main() {
  console.log("core");
  const core = await syncCore();
  await syncReleases();
  const plugins = readJsonFile(path.join(OUT.data, "plugins.json"));
  writeEnv(core, plugins);

  console.log("community");
  const community = await syncCommunity();
  write(
    path.join(OUT.data, "community-plugins.json"),
    JSON.stringify(community, null, 2),
  );

  await writeIcons([...plugins, ...community]);
  console.log(`done: ${plugins.length} plugins, ${community.length} community`);
}

await main();
