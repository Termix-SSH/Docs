// Check app links against the build, including redirects and heading IDs.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const origin = "https://docs.termix.site";
const read = (file) =>
  JSON.parse(fs.readFileSync(path.join(root, "src/data", file)));
const app = Object.values(read("app-links.json"));
// Every page and heading the app's docs search lists.
const search = read("app-search.json").flatMap(([, page, headings]) => [
  page,
  ...headings.map(([, anchor]) => `${page}#${anchor}`),
]);

function checkLocal(url) {
  const visited = new Set();
  for (;;) {
    if (visited.has(url.pathname)) throw Error("Redirect loop at " + url);
    visited.add(url.pathname);
    const html = fs.readFileSync(
      path.join(root, "build", url.pathname, "index.html"),
      "utf8",
    );
    const redirect =
      /<meta http-equiv="refresh" content="0; url=([^"]+)"/i.exec(html);
    if (!redirect) {
      if (url.hash && !html.includes('id="' + url.hash.slice(1) + '"'))
        throw Error("Missing built anchor " + url);
      return;
    }
    const next = new URL(redirect[1], url);
    if (next.origin !== origin) throw Error("External redirect at " + url);
    next.hash ||= url.hash;
    url = next;
  }
}
async function live(url) {
  const response = await fetch(url, { signal: AbortSignal.timeout(30000) });
  if (!response.ok) throw Error(url + " returned " + response.status);
  return response.text();
}
for (const link of app) checkLocal(new URL("/" + link, origin));
for (const link of search) checkLocal(new URL("/" + link, origin));
console.log(app.length + " app links checked in build");
console.log(search.length + " app search links checked in build");

// Translated pages must exist, keep the English heading IDs and have no dead
// links. Docusaurus does not check the ones to the English only sections.
const build = path.join(root, "build");
const known = new Map();
function exists(href) {
  const { pathname } = new URL(href, origin);
  if (!known.has(pathname)) {
    const file = path.join(build, decodeURIComponent(pathname));
    known.set(
      pathname,
      fs.existsSync(path.join(file, "index.html")) ||
        (fs.existsSync(file) && fs.statSync(file).isFile()),
    );
  }
  return known.get(pathname);
}
const languages = JSON.parse(
  fs.readFileSync(path.join(root, "i18n/languages.json"), "utf8"),
);
const headingIds = (file) =>
  Array.from(
    fs.readFileSync(file, "utf8").matchAll(/<h[2-6][^>]* id="?([^\s">]+)/g),
    (m) => m[1],
  ).join(" ");
const pages = fs
  .readdirSync(path.join(root, "docs"), { recursive: true })
  .filter((file) => /\.mdx?$/.test(file))
  .map((file) => {
    const text = fs.readFileSync(path.join(root, "docs", file), "utf8");
    const slug = /^slug: *"?([^"\n]+)/m.exec(text.split("\n---\n")[0])?.[1];
    if (slug?.startsWith("/")) return slug;
    return "/" + file.replace(/(\/?index)?\.mdx?$/, "");
  });
let translated = 0;
for (const { file, locale } of languages) {
  if (!fs.existsSync(path.join(root, "i18n/translated", file + ".json")))
    continue;
  // Chinese has no stemmer, and its build stops when it is set up wrong.
  const lang = locale.split("-")[0];
  const stemmer =
    { ja: "stemmer-jp", zh: "stemmer" }[lang] ?? "stemmer-" + lang;
  const index = fs.readFileSync(
    path.join(build, locale, "search-index.json"),
    "utf8",
  );
  if (!index.includes(`"${stemmer}"]`))
    throw Error("Search does not use the language of /" + locale);
  for (const page of pages) {
    const english = path.join(build, page, "index.html");
    const other = path.join(build, locale, page, "index.html");
    if (headingIds(english) !== headingIds(other))
      throw Error("Heading IDs differ at /" + locale + page);
    const html = fs.readFileSync(other, "utf8");
    if (!html.includes(`/${locale}/assets/js/main.`))
      throw Error("Scripts do not load from /" + locale);
    for (const [, file] of html.matchAll(
      /(?:src|href)="?(\/[^"\s>]*\/assets\/[^"\s>]+|\/assets\/[^"\s>]+)/g,
    ))
      if (!exists(file)) throw Error("Missing file " + file + " at " + other);
    for (const [, href] of html.matchAll(
      /<a [^>]*?href="?(\/[^"\s>]*|https:\/\/docs\.termix\.site[^"\s>]*)/g,
    ))
      if (!exists(href))
        throw Error("Dead link " + href + " at /" + locale + page);
    translated++;
  }
}
console.log(translated + " translated pages checked in build");

// Cloudflare Pages takes 20,000 files.
const files = fs
  .readdirSync(build, { recursive: true, withFileTypes: true })
  .filter((entry) => entry.isFile()).length;
if (files > 18000) throw Error(files + " files is too close to 20,000");
console.log(files + " files in build");

if (process.argv.includes("--published")) {
  const xml = await live(origin + "/sitemap.xml");
  const urls = Array.from(
    xml.matchAll(/<loc>([^<]+)<\/loc>/g),
    (m) => new URL(m[1]),
  );
  if (!urls.length) throw Error("Empty sitemap");
  for (const url of urls) checkLocal(url);
  for (const link of app) {
    const url = new URL("/" + link, origin);
    const html = await live(url);
    if (url.hash && !html.includes('id="' + url.hash.slice(1) + '"'))
      throw Error("Missing published anchor " + url);
  }
  console.log(
    urls.length +
      " published routes and " +
      app.length +
      " live app links checked",
  );
}
