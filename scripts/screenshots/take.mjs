#!/usr/bin/env node
/**
 * Takes the guide screenshots in static/img/guide from a running Termix.
 * Run it only for the final screenshots right before a stable release; until
 * then the pictures are placeholders, since the UI still changes in betas.
 *
 * 1. Start the made up hosts: docker compose -f scripts/screenshots/compose.yaml up -d
 * 2. Point their names at them, in /etc/hosts:
 *      172.29.77.11 web-01.home.lan
 *      172.29.77.12 web-02.home.lan
 *      172.29.77.13 db-01.home.lan
 *      172.29.77.14 docker-01.home.lan
 * 3. Start Termix (npm run dev in core) and make a user for the pictures,
 *    for example alex. The script adds its hosts and snippets to that user.
 * 4. node scripts/screenshots/take.mjs --user alex --pass <password>
 *      [--url http://localhost:5173] [--api http://localhost:30001]
 *      [--only terminal,files] [--playwright ../Videos/node_modules/playwright]
 *
 * Playwright is not a dependency of the docs, so the script loads it from
 * --playwright (default: the core or Demo checkout next to this repo).
 * Take everything down after: docker compose ... down -v, and drop the
 * /etc/hosts lines.
 */
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, "../..");

function arg(name, fallback) {
  const i = process.argv.indexOf(name);
  return i >= 0 ? process.argv[i + 1] : fallback;
}

const BASE = arg("--url", "http://localhost:5173").replace(/\/$/, "");
const API = arg("--api", "http://localhost:30001").replace(/\/$/, "");
const USER = arg("--user", "alex");
const PASS = arg("--pass", "");
const OUT = path.resolve(arg("--out", path.join(root, "static/img/guide")));
const ONLY = arg("--only", "").split(",").filter(Boolean);
const HOST_PASS = "docs-shots";

function loadPlaywright() {
  const given = arg("--playwright", "");
  const tries = given
    ? [given]
    : ["../Termix/node_modules/playwright", "../Demo/node_modules/playwright"];
  for (const t of tries) {
    const dir = path.resolve(root, t);
    if (fs.existsSync(path.join(dir, "package.json")))
      return createRequire(path.join(dir, "package.json"))(dir);
  }
  throw new Error("Playwright not found, pass --playwright <dir>");
}

const HOSTS = [
  ["web-01", "Web", ["nginx"]],
  ["web-02", "Web", ["nginx"]],
  ["db-01", "Databases", ["postgres"]],
  ["docker-01", "Docker", ["docker"]],
].map(([name, folder, tags]) => ({
  name,
  ip: `${name}.home.lan`,
  port: 2222,
  sshPort: 2222,
  username: "alex",
  authType: "password",
  password: HOST_PASS,
  folder,
  tags,
  enableSsh: true,
  enableTerminal: true,
  enableFileManager: true,
  enableTunnel: true,
  enableDocker: name === "docker-01",
  defaultPath: "/config",
}));

const SNIPPETS = [
  { name: "Disk use", content: "df -h", folder: "Checks" },
  {
    name: "Top memory",
    content: "ps aux --sort=-%mem | head",
    folder: "Checks",
  },
  { name: "Last logins", content: "last -n 10", folder: "Checks" },
  { name: "Reload nginx", content: "sudo nginx -s reload", folder: "Web" },
  {
    name: "Tail nginx log",
    content: "tail -f /var/log/nginx/access.log",
    folder: "Web",
  },
];

async function settle(page, ms = 400) {
  await page.waitForLoadState("networkidle", { timeout: 1500 }).catch(() => {});
  if (ms) await page.waitForTimeout(ms);
}

async function call(request, method, route, data) {
  const res = await request.fetch(`${API}${route}`, { method, data });
  if (!res.ok()) throw new Error(`${method} ${route}: ${res.status()}`);
  return res.json().catch(() => null);
}

async function seed(request) {
  await call(request, "PUT", "/user-preferences", { themeId: "dark" });
  await call(request, "POST", "/plugin-api/import-export/bulk-import", {
    hosts: HOSTS,
    overwrite: true,
  });
  await call(request, "POST", "/plugin-api/snippets/bulk-import", {
    snippets: SNIPPETS,
    folders: [{ name: "Checks" }, { name: "Web" }],
    overwrite: true,
  });
}

/** Helpers the shots use. */
function helpers(page) {
  const h = {
    page,
    async home() {
      await page.goto(BASE, { waitUntil: "domcontentloaded" });
      await page.waitForSelector("aside", { timeout: 180_000 });
      await settle(page, 1000);
    },
    async find(query, option = query) {
      const box = page.getByPlaceholder("Find anything").first();
      await box.click();
      await box.fill(query);
      await settle(page, 300);
      await page
        .locator("[role=option]")
        .filter({ hasText: option })
        .first()
        .click();
      await settle(page, 800);
    },
    async openHost(name) {
      const box = page.getByPlaceholder("Find anything").first();
      await box.click();
      await box.fill(name);
      await settle(page, 400);
      await page
        .locator("aside")
        .getByText(name, { exact: true })
        .first()
        .click();
      const accept = page.getByRole("button", {
        name: /^Accept (&|and) continue$/i,
      });
      await accept.waitFor({ timeout: 4000 }).catch(() => {});
      if (await accept.count()) await accept.click();
      await box.fill("");
      await page
        .locator("main")
        .first()
        .click({ position: { x: 600, y: 300 } });
      await settle(page, 2500);
    },
    async tool(name) {
      const tab = page.getByRole("tab", { name, exact: true });
      if (await tab.count()) await tab.first().click();
      else {
        await page.getByRole("button", { name: "More tools" }).first().click();
        await settle(page, 200);
        await page.getByRole("menuitem", { name }).first().click();
      }
      await settle(page, 2500);
    },
    async type(text) {
      await page.keyboard.type(text);
      await page.keyboard.press("Enter");
      await settle(page, 800);
    },
    async morePage(name) {
      await page
        .getByRole("button", { name: "Pages", exact: true })
        .first()
        .click();
      await settle(page, 200);
      await page
        .locator("[data-area=float]")
        .getByText(name, { exact: true })
        .first()
        .click();
      await settle(page, 1200);
    },
    async settings(place) {
      await page.locator("aside button[aria-label=Settings]").first().click();
      await settle(page, 800);
      if (place) {
        await page.getByText(place, { exact: true }).first().click();
        await settle(page, 800);
      }
    },
  };
  return h;
}

/** Each shot starts on the dashboard and ends where the picture is taken. */
const SHOTS = [
  { id: "dashboard", run: async () => {} },
  {
    id: "hosts",
    run: async (h) => {
      await h.page
        .locator("aside")
        .getByText("Hosts", { exact: true })
        .first()
        .click();
      await settle(h.page, 1200);
    },
  },
  {
    id: "terminal",
    run: async (h) => {
      await h.openHost("web-01");
      await h.type("uptime && df -h /");
    },
  },
  {
    id: "terminal-side-list",
    run: async (h) => {
      await h.openHost("web-01");
      await h.page
        .getByRole("button", { name: "Side list", exact: true })
        .click();
      await h.page.getByText("Snippets", { exact: true }).last().click();
      await settle(h.page, 1200);
    },
  },
  {
    id: "split-screen",
    run: async (h) => {
      await h.openHost("web-01");
      await h.type("htop");
      await h.page.keyboard.press("Control+Shift+Backslash");
      await settle(h.page, 800);
      await h.page.getByRole("button", { name: "db-01: Terminal" }).click();
      const accept = h.page.getByRole("button", {
        name: /^Accept (&|and) continue$/i,
      });
      await accept.waitFor({ timeout: 4000 }).catch(() => {});
      if (await accept.count()) await accept.click();
      await settle(h.page, 2500);
      await h.type("uptime");
    },
  },
  {
    id: "files",
    run: async (h) => {
      await h.openHost("web-01");
      await h.tool("Files");
    },
  },
  {
    id: "stats",
    run: async (h) => {
      await h.openHost("web-01");
      await h.tool("Host metrics");
      await settle(h.page, 4000);
    },
  },
  {
    id: "docker",
    run: async (h) => {
      await h.openHost("docker-01");
      await h.tool("Docker");
      await settle(h.page, 3000);
    },
  },
  { id: "tunnels", run: (h) => h.morePage("Tunnels") },
  { id: "snippets", run: (h) => h.morePage("Snippets") },
  { id: "credentials", run: (h) => h.morePage("Credentials") },
  { id: "settings", run: (h) => h.settings() },
];

async function main() {
  if (!PASS) throw new Error("--pass is required");
  const { chromium } = loadPlaywright();
  fs.mkdirSync(OUT, { recursive: true });
  const browser = await chromium.launch();
  const context = await browser.newContext({
    viewport: { width: 1280, height: 760 },
    colorScheme: "dark",
  });
  const page = await context.newPage();
  await page.goto(BASE, { waitUntil: "domcontentloaded" });
  await page.waitForSelector("aside, input[type=password]", {
    timeout: 180_000,
  });
  if (await page.locator("input[type=password]").count()) {
    await page.getByRole("textbox", { name: "Username" }).fill(USER);
    await page.locator("input[type=password]").fill(PASS);
    await page.getByRole("button", { name: "Sign in", exact: true }).click();
    await page.waitForSelector("aside", { timeout: 180_000 });
  }
  await seed(context.request);

  const failed = [];
  for (const shot of SHOTS) {
    if (ONLY.length && !ONLY.includes(shot.id)) continue;
    const h = helpers(page);
    try {
      await h.home();
      await shot.run(h);
      await page.screenshot({ path: path.join(OUT, `${shot.id}.png`) });
      console.log(`ok ${shot.id}`);
    } catch (err) {
      failed.push(shot.id);
      console.error(`failed ${shot.id}: ${err.message.split("\n")[0]}`);
    }
  }
  await browser.close();
  if (failed.length) process.exit(1);
}

await main();
