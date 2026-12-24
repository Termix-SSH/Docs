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
