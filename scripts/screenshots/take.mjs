#!/usr/bin/env node
/**
 * Takes every Termix picture that is committed in a repo: the guide and home
 * page shots, the social card, the core README pair and banner, the Mac App
 * Store set and the Mobile store pictures. Run it for the screenshots right
 * before a stable release; until then the pictures are placeholders.
 *
 * 1. Start a fresh dev server in core: npm run dev -- --fresh
 *    (Without --fresh it also works on a server this script set up before.)
 * 2. node scripts/screenshots/take.mjs --out <folder>
 *
 * The script starts the made up hosts in compose.yaml, adds their names to
 * /etc/hosts (needs sudo), makes the account, adds the data through the API,
 * takes the pictures and takes the hosts down again.
 *
 * --out <dir>        writes <dir>/<repo>/<path>. Without it the pictures
 *                    replace the ones in the repos next to this one.
 * --root <dir>       folder holding the Termix, Docs and Mobile checkouts
 * --only a,b         picture ids (or groups: guide, core, appstore, mobile)
 * --store-run <id>   Store Media run in Termix-SSH/Mobile with the captures
 * --store-raw <dir>  captures already downloaded (needed for the mobile group,
 *                    with --store-run or this)
 * --url, --api       dev server, http://localhost:5173 and :30001
 * --playwright <dir> Playwright to use (default: the Demo or core checkout)
 * --keep             leave the made up hosts running
 * --list             print every picture as JSON and stop
 */
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import dns from "node:dns/promises";
import { execFileSync } from "node:child_process";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));

function arg(name, fallback) {
  const i = process.argv.indexOf(name);
  return i >= 0 ? process.argv[i + 1] : fallback;
}
const flag = (name) => process.argv.includes(name);

const ROOT = path.resolve(arg("--root", path.resolve(here, "../../..")));
const OUT = path.resolve(arg("--out", ROOT));
const BASE = arg("--url", "http://localhost:5173").replace(/\/$/, "");
const API = arg("--api", "http://localhost:30001").replace(/\/$/, "");
const ONLY = arg("--only", "").split(",").filter(Boolean);
const USER = "alex";
// Made up, for the throwaway server and hosts only.
const PASS = "made-up-pass-27";
const HOST_PASS = "docs-shots";
const GOAL = "Connect to and manage your servers from web, desktop and phone.";
const ACCENT = "#3574f0";

/* ---------------------------------------------------------------- data */

const HOSTS = [
  ["web-01", 11, "Web", ["nginx"], "/config/site"],
  ["web-02", 12, "Web", ["nginx"], "/config/site"],
  ["db-01", 13, "Databases", ["postgres"], "/config/backups"],
  ["docker-01", 14, "Docker", ["docker"], "/config"],
  ["nas", 15, "Storage", [], "/config/data"],
  ["backup", 16, "Storage", [], "/config/data"],
].map(([name, last, folder, tags, defaultPath]) => ({
  host: {
    name,
    ip: `${name}.home.lan`,
    port: 2222,
    sshPort: 2222,
    username: "alex",
    authType: "password",
    password: HOST_PASS,
    folder,
    tags,
    defaultPath,
    enableSsh: true,
    enableTerminal: true,
    enableFileManager: true,
    enableTunnel: true,
    enableDocker: name === "docker-01",
  },
  address: `172.29.77.${last}`,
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

const CREDENTIALS = [
  { name: "Web servers", folder: "Web", tags: [] },
  { name: "Databases", folder: "Databases", tags: [] },
  { name: "Storage boxes", folder: "Storage", tags: [] },
];

const LINKS = [
  { label: "Status page", url: "https://status.home.lan" },
  { label: "Grafana", url: "https://grafana.home.lan" },
  { label: "Router", url: "https://router.home.lan" },
  { label: "Git", url: "https://git.home.lan" },
];

const NOTE =
  "Backups copy to backup.home.lan at 3 AM.\nRenew the certificate on web-01 in March.";

/* ------------------------------------------------------------ pictures */

const DARK = "dark";
const LIGHT = "light";

/** Every picture, where it goes and how the app gets into that state. */
const PICTURES = [];

function picture(entry) {
  PICTURES.push({
    size: [1280, 760],
    theme: DARK,
    ...entry,
    files: entry.files.map(([repo, file]) => ({ repo, path: file })),
  });
}

function guide(id, shows, page, setup, run, extra = {}) {
  picture({
    id,
    group: "guide",
    files: [["Docs", `static/img/guide/${id}.png`]],
    shows,
    usedBy: [`Docs/${page}`],
    setup,
    run,
    ...extra,
  });
}

guide(
  "dashboard",
  "Dashboard with links and widgets",
  "docs/guide/dashboard.md",
  "Cards: fleet, hosts, recent activity, quick actions, Your links, a Notes widget. All hosts opened once.",
  dashboard,
);
guide(
  "hosts",
  "Hosts list with folders",
  "docs/guide/hosts.md",
  "Hosts page, wait for the host numbers to load.",
  hostsPage,
);
guide(
  "terminal",
  "Terminal on web-01",
  "docs/guide/terminal.md",
  "Open web-01 and run a few commands.",
  (a) => terminal(a),
);
guide(
  "terminal-side-list",
  "Terminal with the snippets side list",
  "docs/guide/terminal.md",
  "Open web-01, Side list, Snippets.",
  async (a) => {
    await terminal(a);
    await a.page.getByRole("button", { name: "Side list" }).first().click();
    await a.page.getByText("Snippets", { exact: true }).last().click();
    await a.page.getByText("Checks", { exact: true }).last().click();
    await a.wait(1500);
  },
);
guide(
  "files",
  "Files on web-01 with a file open",
  "docs/guide/files.md",
  "Open web-01, Files, the site folder, open nginx.conf.",
  files,
);
guide(
  "stats",
  "Host metrics of web-01",
  "docs/guide/stats.md",
  "Open web-01, Host metrics, wait for the live charts.",
  async (a) => {
    await a.openHost("web-01");
    await a.tool("Host metrics");
    await a.wait(30_000);
  },
);
guide(
  "docker",
  "Docker containers on docker-01",
  "docs/guide/docker.md",
  "Open docker-01, Docker, wait for the live numbers.",
  async (a) => {
    await a.openHost("docker-01");
    await a.tool("Docker");
    await a.wait(9000);
  },
);
guide(
  "known-hosts",
  "Known hosts with a few trusted keys",
  "docs/guide/known-hosts.md",
  "Every host connected once, then Find anything, Known hosts.",
  async (a) => {
    await a.find("Known hosts");
    await a.wait(2000);
  },
);
guide(
  "backup",
  "Full backup and schedule in Settings, Data",
  "docs/install/backup.md",
  "A daily backup schedule at 3 AM and one full backup made, then Settings, Data.",
  async (a) => {
    await a.settings("Data");
  },
);
guide(
  "phone",
  "Host list on a phone",
  "docs/guide/web-app.md",
  "Phone sized window, Hosts.",
  async (a) => {
    await a.page.getByRole("button", { name: "Hosts", exact: true }).click();
    await a.wait(6000);
  },
  { size: [390, 844], phone: true },
);
guide(
  "app-lock",
  "Desktop app lock screen",
  "docs/guide/desktop-app.md",
  "The desktop lock page (electron/lock-page) with the default look.",
  null,
  { lock: true },
);

for (const theme of [DARK, LIGHT])
  picture({
    id: `app-${theme}`,
    group: "core",
    theme,
    size: [1440, 900],
    files: [
      ["Termix", `.github/readme/app-${theme}.png`],
      ["Docs", `static/img/home/app-${theme}.png`],
    ],
    shows: "A terminal on web-01 with htop and a shell on db-01 side by side",
    usedBy: ["Termix/README.md", "Docs/src/pages/index.tsx"],
    setup:
      "Open web-01, run htop, split (Ctrl+Shift+Backslash), open db-01 in the other pane.",
    run: split,
  });

picture({
  id: "signup",
  group: "guide",
  size: [1920, 919],
  files: [["Docs", "static/img/ginernet/termix-signup.png"]],
  shows: "First run screen that makes the admin account",
  usedBy: ["Docs/docs/install/ginernet.md"],
  setup: "A server with no accounts yet.",
  signup: true,
});

for (const [id, repo, file, size, scale, usedBy] of [
  [
    "social-card",
    "Docs",
    "static/img/social-card.png",
    [1200, 630],
    1,
    ["Docs/docusaurus.config.ts (link previews)"],
  ],
  [
    "banner",
    "Termix",
    "public/banner.png",
    [2560, 1440],
    2,
    ["Termix/public/banner.png (brand art)"],
  ],
])
  picture({
    id,
    group: "core",
    size,
    scale,
    files: [[repo, file]],
    shows: `Logo, wordmark and the line "${GOAL}"`,
    usedBy,
    setup: "Drawn from the logo, no server needed.",
    card: true,
  });

const APPSTORE = [
  [
    "01-dashboard",
    "All your servers, <em>one app</em>",
    "Status, activity and quick access at a glance",
    "Dashboard",
    dashboard,
  ],
  [
    "02-terminal",
    "A <em>fast</em> real terminal",
    "SSH sessions with tabs, themes and split view",
    "Terminal on web-01",
    (a) => terminal(a),
  ],
  [
    "03-split",
    "Work in <em>split view</em>",
    "Run more than one session side by side",
    "web-01 and db-01 side by side",
    split,
  ],
  [
    "04-hosts",
    "Every host <em>in reach</em>",
    "Folders, tags and search for big fleets",
    "Hosts list",
    hostsPage,
  ],
  [
    "05-manage",
    "Manage hosts and <em>logins</em>",
    "Share access and keep credentials in one place",
    "Credentials list",
    async (a) => {
      await a.page
        .getByRole("button", { name: "Credentials", exact: true })
        .first()
        .click();
      await a.wait(2000);
    },
  ],
  [
    "06-settings",
    "Make it <em>yours</em>",
    "Themes, layouts and plugins for what you need",
    "Settings, Look",
    async (a) => {
      await a.settings("Look");
    },
  ],
];
for (const [name, title, subtitle, shows, run] of APPSTORE)
  picture({
    id: `appstore-${name}`,
    group: "appstore",
    size: [2560, 1600],
    files: [["Termix", `packaging/appstore/screenshots/en-US/${name}.png`]],
    shows: `Mac App Store frame: ${shows}`,
    usedBy: ["Termix/.github/workflows/electron.yml (Mac App Store upload)"],
    setup: `The ${shows.toLowerCase()} screen, framed with its headline.`,
    frame: { title, subtitle, logo: name === "01-dashboard" },
    run,
  });

const MOBILE_SLIDES = [
  "hosts",
  "terminal",
  "files",
  "metrics",
  "docker",
  "themes",
  "snippets",
  "home",
];
const WIDE_SLIDES = [
  "hosts",
  "terminal",
  "split",
  "files",
  "metrics",
  "docker",
  "themes",
  "snippets",
];
const numbered = (list) =>
  list.map((id, i) => `${String(i + 1).padStart(2, "0")}-${id}`);

function mobile(id, file, size, from, shows, usedBy) {
  picture({
    id,
    group: "mobile",
    size,
    files: [["Mobile", file]],
    shows,
    usedBy: [usedBy],
    setup:
      "Store Media workflow in Mobile captures the app with its demo data; " +
      "this script renders the slides from those captures.",
    from,
  });
}

for (const slide of MOBILE_SLIDES)
  mobile(
    `mobile-readme-${slide}`,
    `.github/readme/${slide}.jpg`,
    [480, 1043],
    { store: "ios", output: "iphone", slide },
    `Mobile app, ${slide}`,
    "Mobile/README.md",
  );
mobile(
  "mobile-readme-tablet",
  ".github/readme/tablet.jpg",
  [1400, 1050],
  { store: "ios", output: "ipad", slide: "split" },
  "Mobile app, split view on a tablet",
  "Mobile/README.md",
);
for (const [folder, output, size, slides] of [
  ["phoneScreenshots", "phone", [1080, 1920], MOBILE_SLIDES],
  ["sevenInchScreenshots", "tablet-7", [1920, 1080], WIDE_SLIDES],
  ["tenInchScreenshots", "tablet-10", [2560, 1440], WIDE_SLIDES],
])
  for (const name of numbered(slides))
    mobile(
      `mobile-${output}-${name}`,
      `fastlane/metadata/android/en-US/images/${folder}/${name}.png`,
      size,
      { store: "android", output, name },
      `F-Droid ${folder}: ${name.slice(3)}`,
      "Mobile/fastlane (F-Droid listing)",
    );
for (const [name, size] of [
  ["header-3840x1646", [3840, 1646]],
  ["search-3840x2560", [3840, 2560]],
])
  mobile(
    `mobile-art-${name}`,
    `store/art/${name}.png`,
    size,
    { art: name },
    `App Store ${name.split("-")[0]} artwork`,
    "App Store Connect, uploaded by hand",
  );

const wanted = (p) =>
  !ONLY.length || ONLY.includes(p.id) || ONLY.includes(p.group);

/* ------------------------------------------------------------- screens */

async function dashboard(a) {
  // Host numbers come on a slow poll, and CPU only from the second one.
  await a.wait(65_000);
}

async function hostsPage(a) {
  await a.page
    .getByRole("button", { name: "Hosts", exact: true })
    .first()
    .click();
  await a.wait(65_000);
  // CPU needs a second sample, a slow host shows a dash until then.
  await a.page.waitForFunction(
    () =>
      ![...document.querySelectorAll("table td")].some(
        (td) => td.textContent.trim() === "-",
      ),
    null,
    { timeout: 120_000 },
  );
}

async function terminal(a) {
  await a.openHost("web-01");
  await a.run("clear");
  await a.run("cd site && ls -l");
  await a.run("cat nginx.conf | head -12");
  await a.run("df -h /config");
}

async function files(a) {
  await a.openHost("web-01");
  await a.tool("Files");
  await a.page.locator('[data-file-path="/config/site"]').dblclick();
  await a.wait(1500);
  await a.page.locator('[data-file-path="/config/site/nginx.conf"]').dblclick();
  await a.wait(3000);
}

async function split(a) {
  await a.openHost("web-01");
  await a.page.keyboard.press("Control+Shift+Backslash");
  await a.wait(1000);
  await a.page.getByRole("button", { name: "db-01: Terminal" }).click();
  await a.accept();
  await a.wait(3000);
  // The new pane takes the keyboard once it is clicked.
  await a.page.mouse.click(a.width * 0.8, a.height / 2);
  await a.run("clear");
  await a.run("cd backups && ls -1sh");
  await a.run("cat rotate.sh");
  await a.page.mouse.click(a.width * 0.35, a.height / 2);
  await a.wait(500);
  await a.run("clear && htop");
  // The status bar numbers come on a slow poll.
  await a.wait(12_000);
}

/* ------------------------------------------------------------- browser */

function loadPlaywright() {
  const given = arg("--playwright", "");
  const tries = given
    ? [path.resolve(given)]
    : ["Demo", "Termix", "Videos"].map((repo) =>
        path.join(ROOT, repo, "node_modules/playwright"),
      );
  for (const dir of tries)
    if (fs.existsSync(path.join(dir, "package.json")))
      return createRequire(path.join(dir, "package.json"))(dir);
  throw new Error("Playwright not found, pass --playwright <dir>");
}

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function call(request, method, route, data) {
  const res = await request.fetch(`${API}${route}`, { method, data });
  const text = await res.text();
  if (!res.ok())
    throw new Error(
      `${method} ${route}: ${res.status()} ${text.slice(0, 200)}`,
    );
  try {
    return JSON.parse(text);
  } catch {
    return null;
  }
}

/** Steps the pictures use, on one page. */
function actions(page, [width, height]) {
  const a = {
    page,
    width,
    height,
    wait: (ms) => page.waitForTimeout(ms),
    async accept() {
      const button = page.getByRole("button", { name: "Accept & continue" });
      await button.waitFor({ timeout: 4000 }).catch(() => {});
      if (await button.count()) await button.click();
    },
    async home() {
      await page.goto(BASE, { waitUntil: "domcontentloaded" });
      await page.waitForSelector("aside, [data-slot=table], main", {
        timeout: 180_000,
      });
      await page
        .getByRole("button", { name: /Dashboard/ })
        .first()
        .waitFor({
          timeout: 180_000,
        });
      await page.waitForTimeout(2000);
    },
    async find(query) {
      const box = page.getByPlaceholder("Find anything").first();
      await box.click();
      await box.fill(query);
      await page.waitForTimeout(800);
      await page.keyboard.press("Enter");
      await page.waitForTimeout(800);
    },
    async openHost(name) {
      await a.find(name);
      await a.accept();
      await page.waitForTimeout(3000);
    },
    async tool(name) {
      await page
        .getByRole("tab", { name: new RegExp(`^${name}`) })
        .first()
        .click();
      await a.accept();
      await page.waitForTimeout(3000);
    },
    async run(command) {
      await page.keyboard.type(command);
      await page.keyboard.press("Enter");
      await page.waitForTimeout(900);
    },
    async settings(place) {
      await page.locator("aside button[aria-label=Settings]").first().click();
      await page.waitForTimeout(1000);
      await page.getByText(place, { exact: true }).first().click();
      await page.waitForTimeout(2500);
    },
  };
  return a;
}

/** Keeps version and uptime the same on every run. */
async function steady(context) {
  const patch = (glob, change) =>
    context.route(glob, async (route) => {
      const response = await route.fetch();
      const body = await response.json().catch(() => null);
      if (!body) return route.fulfill({ response });
      await route.fulfill({ response, json: change(body) });
    });
  await patch("**/version", (body) => ({ ...body, status: "up_to_date" }));
  // The real folder is a path on this machine.
  await patch("**/server-backup", (body) =>
    body.folder ? { ...body, folder: "/app/data/backups/server" } : body,
  );
  await patch("**/dashboard/uptime", (body) => ({
    ...body,
    formatted: "12d 4h 30m",
  }));
  // Before a release the themes are only in the Registry's dev branch, so the
  // server can't reach them. Show the ones in the checkout instead.
  const themes = path.join(ROOT, "Registry/themes/index.json");
  if (fs.existsSync(themes))
    await context.route("**/user-preferences/look/community", (route) =>
      route.fulfill({ json: JSON.parse(fs.readFileSync(themes, "utf8")) }),
    );
}

async function newContext(browser, size, options = {}) {
  const context = await browser.newContext({
    viewport: { width: size[0], height: size[1] },
    colorScheme: options.theme ?? DARK,
    reducedMotion: "reduce",
    timezoneId: "America/Chicago",
    locale: "en-US",
    ...options.context,
  });
  await steady(context);
  // Headless Chromium reports a wrong canvas size above 1x, which draws the
  // terminal twice as big. Without this xterm works the size out itself.
  await context.addInitScript(() => {
    const observe = ResizeObserver.prototype.observe;
    ResizeObserver.prototype.observe = function (target, options) {
      if (String(options?.box) === "device-pixel-content-box")
        throw new Error("not reliable here");
      return observe.call(this, target, options);
    };
  });
  return context;
}

async function signIn(browser) {
  const context = await newContext(browser, [1280, 760]);
  const request = context.request;
  const { setup_required } = await call(
    request,
    "GET",
    "/users/setup-required",
  );
  if (setup_required)
    await call(request, "POST", "/users/create", {
      username: USER,
      password: PASS,
    });
  const page = await context.newPage();
  await page.goto(BASE, { waitUntil: "domcontentloaded" });
  await page.waitForSelector("aside, input[type=password]", {
    timeout: 180_000,
  });
  if (await page.locator("input[type=password]").count()) {
    await page.getByRole("textbox", { name: "Username" }).fill(USER);
    await page.locator("input[type=password]").first().fill(PASS);
    await page.getByRole("button", { name: "Sign in", exact: true }).click();
    await page.waitForSelector("aside", { timeout: 180_000 });
  }
  await page.waitForTimeout(2000);
  return { context, page };
}

async function closeTabs(request) {
  for (const tab of await call(request, "GET", "/open-tabs"))
    await call(request, "DELETE", `/open-tabs/${tab.id}`);
}

const gridLine = (id, x, y, w, extra = {}) =>
  [
    extra.key ?? id,
    id,
    x,
    y,
    w,
    extra.h ?? "",
    extra.title ? encodeURIComponent(extra.title) : "",
    "",
  ].join("|");

async function seed({ context, page }) {
  const request = context.request;
  await call(request, "PUT", "/plugins/alerts/settings/admin", {
    announcements: false,
  });
  await call(request, "PUT", "/user-preferences", { themeId: DARK });
  await call(request, "POST", "/plugin-api/import-export/bulk-import", {
    hosts: HOSTS.map((h) => h.host),
    overwrite: true,
  });
  await call(request, "POST", "/plugin-api/snippets/bulk-import", {
    snippets: SNIPPETS,
    folders: [{ name: "Checks" }, { name: "Web" }],
    overwrite: true,
  });

  const saved = await call(request, "GET", "/credentials");
  for (const entry of CREDENTIALS)
    if (!saved.some((c) => c.name === entry.name))
      await call(request, "POST", "/credentials", {
        ...entry,
        authType: "password",
        username: "alex",
        password: HOST_PASS,
      });

  const links = await call(
    request,
    "GET",
    "/plugin-api/homepage/service-links",
  );
  for (const link of LINKS)
    if (!links.some((l) => l.label === link.label))
      await call(request, "POST", "/plugin-api/homepage/service-links", link);
  const items = await call(request, "GET", "/plugin-api/homepage/items");
  const note =
    items.find((item) => item.typeId === "notes") ??
    (await call(request, "POST", "/plugin-api/homepage/items", {
      typeId: "notes",
      title: "Notes",
      config: { content: NOTE },
    }));
  await call(request, "PUT", "/ui-preferences", {
    overrides: {
      "plugin:classic-layout": {
        dashboardGrid: [
          gridLine("fleet", 0, 0, 12),
          gridLine("hosts", 0, 100, 5),
          gridLine("recent_activity", 5, 100, 4),
          gridLine("quick_actions", 9, 100, 3),
          gridLine("service_links", 0, 500, 5),
          gridLine("homepage_item", 5, 500, 4, {
            key: `hp_${note.id}`,
            title: "Notes",
          }),
        ],
      },
    },
  });

  const passphrase = "made-up-passphrase";
  await call(request, "PUT", "/server-backup/schedule", {
    schedule: "daily",
    hour: 3,
    zone: "America/Chicago",
    keep: 7,
    passphrase,
    currentPassword: PASS,
  });
  const { backups } = await call(request, "GET", "/server-backup");
  if (!backups.length)
    await call(request, "POST", "/server-backup", {
      passphrase,
      currentPassword: PASS,
    });

  // New containers have new keys, so drop the ones an earlier run trusted.
  const hosts = await call(request, "GET", "/host/db/host");
  await call(request, "POST", "/host/known-hosts/forget", {
    hostIds: hosts.map((h) => h.id),
  });

  // Open every host once: trusts its key and fills recent activity.
  await closeTabs(request);
  await call(request, "DELETE", "/dashboard/activity/reset");
  const a = actions(page, [1280, 760]);
  for (const name of [
    "backup",
    "nas",
    "docker-01",
    "db-01",
    "web-02",
    "web-01",
  ]) {
    await a.home();
    await a.openHost(name);
    if (name === "docker-01") await a.tool("Docker");
    if (name === "db-01") await a.tool("Files");
  }
  // The OS logos show once each host has reported its stats.
  await a.home();
  await page.waitForFunction(
    (count) =>
      Object.keys(JSON.parse(localStorage.getItem("termix_host_os_v1") || "{}"))
        .length >= count,
    HOSTS.length,
    { timeout: 180_000 },
  );
  await closeTabs(request);
}

/* -------------------------------------------------------------- output */

const targets = (p) =>
  p.files.map((file) => {
    const target = path.join(OUT, file.repo, file.path);
    fs.mkdirSync(path.dirname(target), { recursive: true });
    return target;
  });

function which(name) {
  return (process.env.PATH ?? "")
    .split(path.delimiter)
    .some((dir) => fs.existsSync(path.join(dir, name)));
}

const written = [];

function save(p, buffer) {
  for (const target of targets(p)) {
    fs.writeFileSync(target, buffer);
    written.push(target);
  }
}

/** Lossless, so the committed pictures stay small. */
function optimize() {
  const pngs = written.filter((file) => file.endsWith(".png"));
  if (!pngs.length) return;
  if (which("oxipng"))
    execFileSync("oxipng", ["-o", "4", "--strip", "safe", "-q", ...pngs]);
  else if (which("optipng"))
    execFileSync("optipng", ["-o2", "-quiet", "-strip", "all", ...pngs]);
  else console.warn("oxipng or optipng not found, PNGs not optimized");
}

const dataUri = (buffer, type = "image/png") =>
  `data:${type};base64,${buffer.toString("base64")}`;

const logo = () =>
  dataUri(
    fs.readFileSync(path.join(ROOT, "Docs/static/img/logo.svg")),
    "image/svg+xml",
  );

async function draw(browser, size, scale, body) {
  const context = await browser.newContext({
    viewport: { width: size[0] / scale, height: size[1] / scale },
    deviceScaleFactor: scale,
  });
  const page = await context.newPage();
  await page.setContent(
    `<!doctype html><meta charset="utf-8"><style>
      html,body{margin:0;width:100%;height:100%;overflow:hidden;background:#1e1f22;color:#fff;
        font-family:"Open Sans","Noto Sans",system-ui,sans-serif}
      em{font-style:normal;color:${ACCENT}}
    </style>${body}`,
    { waitUntil: "load" },
  );
  await page.evaluate(() => document.fonts.ready);
  const buffer = await page.screenshot();
  await context.close();
  return buffer;
}

function cardHtml(width) {
  const s = width / 1200;
  return `<div style="height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:${34 * s}px">
    <div style="display:flex;align-items:center;gap:${28 * s}px">
      <img src="${logo()}" style="height:${92 * s}px">
      <span style="font-size:${80 * s}px;font-weight:600">Termix</span>
    </div>
    <div style="font-size:${30 * s}px;color:#8c8f95">${GOAL}</div>
  </div>`;
}

function frameHtml({ title, subtitle, logo: withLogo }, shot) {
  return `<div style="position:relative;width:1280px;height:800px">
    ${
      withLogo
        ? `<div style="position:absolute;top:18px;width:100%;display:flex;justify-content:center;align-items:center;gap:10px;font-size:20px;font-weight:600"><img src="${logo()}" style="height:22px">Termix</div>`
        : ""
    }
    <div style="position:absolute;top:52px;width:100%;text-align:center;font-size:40px;font-weight:700">${title}</div>
    <div style="position:absolute;top:110px;width:100%;text-align:center;font-size:18px;color:#8c8f95">${subtitle}</div>
    <div style="position:absolute;top:160px;left:126px;padding:5px;border:2px solid #43454a;border-radius:14px;background:#141517">
      <img src="${dataUri(shot)}" style="display:block;width:1014px;height:602px;border-radius:8px">
    </div>
  </div>`;
}

async function lockScreen(browser, p) {
  const dir = path.join(ROOT, "Termix/electron/lock-page");
  const { DEFAULT_LOOK } = createRequire(import.meta.url)(
    path.join(ROOT, "Termix/electron/app-lock-look.cjs"),
  );
  const context = await newContext(browser, p.size);
  await context.route("https://lock.termix.test/**", (route) => {
    const name = path.basename(new URL(route.request().url()).pathname);
    const file = path.join(dir, name || "index.html");
    if (!fs.existsSync(file)) return route.fulfill({ status: 404 });
    const types = {
      ".html": "text/html",
      ".css": "text/css",
      ".js": "text/javascript",
    };
    return route.fulfill({
      path: file,
      contentType: types[path.extname(file)],
    });
  });
  await context.addInitScript((look) => {
    window.lockPage = {
      state: async () => ({
        look,
        broken: false,
        touchId: false,
        hello: false,
        waitMs: 0,
      }),
      pin: async () => ({ ok: false }),
      touchId: async () => false,
      startOver: async () => false,
    };
  }, DEFAULT_LOOK);
  const page = await context.newPage();
  await page.goto("https://lock.termix.test/index.html");
  await page.waitForTimeout(1500);
  save(p, await page.screenshot());
  await context.close();
}

async function signupScreen(browser, p) {
  const context = await newContext(browser, p.size);
  await context.route("**/users/setup-required", (route) =>
    route.fulfill({ json: { setup_required: true } }),
  );
  const page = await context.newPage();
  await page.goto(BASE, { waitUntil: "domcontentloaded" });
  await page.waitForSelector("input[type=password]", { timeout: 180_000 });
  await page.waitForTimeout(2000);
  save(p, await page.screenshot());
  await context.close();
}

/** One app screen in a clean browser, signed in. */
async function appShot(browser, storageState, request, p, size) {
  await closeTabs(request);
  await call(request, "DELETE", "/plugin-api/alerts/items");
  await call(request, "PUT", "/user-preferences", { themeId: p.theme });
  const context = await newContext(browser, size, {
    theme: p.theme,
    context: {
      storageState,
      deviceScaleFactor: p.frame ? 2 : 1,
      isMobile: !!p.phone,
      hasTouch: !!p.phone,
    },
  });
  await context.addInitScript(
    (theme) => localStorage.setItem("vite-ui-theme", theme),
    p.theme,
  );
  try {
    const page = await context.newPage();
    const a = actions(page, size);
    await a.home();
    await p.run(a);
    await page.evaluate(() => document.fonts.ready);
    return await page.screenshot();
  } finally {
    await context.close();
  }
}

/* -------------------------------------------------------------- mobile */

function storeCaptures(temp) {
  const given = arg("--store-raw", "");
  if (given) return path.resolve(given);
  const run = arg("--store-run", "");
  if (!run) throw new Error("mobile pictures need --store-run or --store-raw");
  const download = path.join(temp, "download");
  execFileSync(
    "gh",
    [
      "run",
      "download",
      run,
      "-R",
      "Termix-SSH/Mobile",
      "-D",
      download,
      "-p",
      "store-raw-*",
    ],
    { stdio: "inherit" },
  );
  return download;
}

/** The captures sit in one folder per artifact; the renderer wants one. */
function mergeRaw(from, to) {
  for (const entry of fs.readdirSync(from, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const dir = path.join(from, entry.name);
    if (entry.name.startsWith("store-raw")) mergeRaw(dir, to);
    else fs.cpSync(dir, path.join(to, entry.name), { recursive: true });
  }
}

function mobilePictures(list) {
  const temp = fs.mkdtempSync(path.join(os.tmpdir(), "termix-store-"));
  try {
    const store = path.join(temp, "store");
    const source = path.join(ROOT, "Mobile/store");
    fs.cpSync(source, store, {
      recursive: true,
      filter: (file) =>
        !["node_modules", "out", "public", "art"].includes(
          path.relative(source, file),
        ),
    });
    if (!fs.existsSync(path.join(source, "node_modules")))
      execFileSync("npm", ["ci"], { cwd: source, stdio: "inherit" });
    fs.symlinkSync(
      path.join(source, "node_modules"),
      path.join(store, "node_modules"),
    );
    fs.cpSync(
      path.join(ROOT, "Mobile/assets/brand"),
      path.join(temp, "assets/brand"),
      {
        recursive: true,
      },
    );
    // The slides take their colors from the app's own source.
    fs.symlinkSync(path.join(ROOT, "Mobile/src"), path.join(temp, "src"));
    mergeRaw(storeCaptures(temp), path.join(store, "out/raw"));

    const tsx = path.join(store, "node_modules/.bin/tsx");
    const outputs = [
      ...new Set(list.map((p) => p.from.output).filter(Boolean)),
    ];
    if (outputs.length)
      execFileSync(
        tsx,
        ["render/run.ts", "--no-music", "--device", outputs.join(",")],
        { cwd: store, stdio: "inherit" },
      );
    if (list.some((p) => p.from.art))
      execFileSync(tsx, ["render/banners.ts"], {
        cwd: store,
        stdio: "inherit",
      });

    for (const p of list) {
      const { from } = p;
      let file;
      if (from.art) file = path.join(store, "art", `${from.art}.png`);
      else {
        const dir = path.join(store, "out/final", from.store, from.output);
        const name = fs
          .readdirSync(dir)
          .find((f) =>
            from.name
              ? f === `${from.name}.png`
              : f.endsWith(`-${from.slide}.png`),
          );
        if (!name) throw new Error(`no rendered slide for ${p.id}`);
        file = path.join(dir, name);
      }
      for (const target of targets(p)) {
        if (target.endsWith(".jpg"))
          execFileSync("convert", [
            file,
            "-strip",
            "-resize",
            `${p.size[0]}x${p.size[1]}!`,
            "-quality",
            "86",
            target,
          ]);
        else fs.copyFileSync(file, target);
        written.push(target);
      }
      console.log(`ok ${p.id}`);
    }
  } finally {
    fs.rmSync(temp, { recursive: true, force: true });
  }
}

/* --------------------------------------------------------------- hosts */

const compose = (...args) =>
  execFileSync(
    "docker",
    ["compose", "-f", path.join(here, "compose.yaml"), ...args],
    { encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] },
  );

const MARK = "# termix-shots";

async function startHosts() {
  compose("up", "-d");
  const missing = [];
  for (const { host, address } of HOSTS) {
    const found = await dns.lookup(host.ip).catch(() => null);
    if (found && found.address !== address)
      throw new Error(`${host.ip} points at ${found.address}, not ${address}`);
    if (!found) missing.push(`${address} ${host.ip} ${MARK}\n`);
  }
  if (missing.length)
    execFileSync("sudo", ["-n", "tee", "-a", "/etc/hosts"], {
      input: missing.join(""),
      stdio: ["pipe", "ignore", "inherit"],
    });
  // Ready once the tools are installed and the containers are made.
  const ready = [
    ["web-01", "pgrep nginx"],
    ["db-01", "test -f /config/backups/rotate.sh && which htop"],
    ["docker-01", "docker inspect old-worker"],
  ];
  for (const [service, check] of ready)
    for (let tries = 0; ; tries++) {
      try {
        compose("exec", "-T", service, "sh", "-c", check);
        break;
      } catch (err) {
        if (tries > 90) throw err;
        await sleep(2000);
      }
    }
  await sleep(3000);
}

function stopHosts() {
  compose("down", "-v");
  execFileSync("sudo", ["-n", "sed", "-i", `/${MARK}$/d`, "/etc/hosts"]);
}

/* ---------------------------------------------------------------- main */

async function main() {
  if (flag("--list")) {
    const list = PICTURES.flatMap((p) =>
      p.files.map((file) => ({
        id: p.id,
        repo: file.repo,
        path: file.path,
        size: p.size.join("x"),
        theme: p.theme,
        shows: p.shows,
        usedBy: p.usedBy,
        setup: p.setup,
      })),
    );
    console.log(JSON.stringify(list, null, 2));
    return;
  }

  const list = PICTURES.filter(wanted);
  if (!list.length) throw new Error(`nothing matches --only ${ONLY.join(",")}`);
  const failed = [];
  const attempt = async (p, work) => {
    try {
      await work();
      console.log(`ok ${p.id}`);
    } catch (err) {
      failed.push(p.id);
      console.error(`failed ${p.id}: ${err.message.split("\n")[0]}`);
    }
  };

  const drawn = list.filter((p) => p.group !== "mobile");
  if (drawn.length) {
    const { chromium } = loadPlaywright();
    const browser = await chromium.launch();
    const needsServer = drawn.filter((p) => !p.card && !p.lock);
    let session;
    try {
      for (const p of drawn.filter((p) => p.card))
        await attempt(p, async () =>
          save(
            p,
            await draw(browser, p.size, p.scale, cardHtml(p.size[0] / p.scale)),
          ),
        );
      for (const p of drawn.filter((p) => p.lock))
        await attempt(p, () => lockScreen(browser, p));
      for (const p of drawn.filter((p) => p.signup))
        await attempt(p, () => signupScreen(browser, p));

      const screens = needsServer.filter((p) => !p.signup);
      if (screens.length) {
        await startHosts();
        session = await signIn(browser);
        await seed(session);
        const state = await session.context.storageState();
        const request = session.context.request;
        // The signed in page would keep the tabs the shots open.
        await session.page.close();
        // Dashboards first, before the other pictures add recent activity.
        const late = (p) => (p.run === dashboard ? 0 : 1);
        for (const p of screens.sort((x, y) => late(x) - late(y)))
          await attempt(p, async () => {
            if (!p.frame)
              return save(p, await appShot(browser, state, request, p, p.size));
            const shot = await appShot(browser, state, request, p, [1280, 760]);
            save(p, await draw(browser, p.size, 2, frameHtml(p.frame, shot)));
          });
        await call(request, "PUT", "/user-preferences", { themeId: DARK });
        await closeTabs(request);
      }
    } finally {
      await browser.close();
      if (session && !flag("--keep")) stopHosts();
    }
  }

  const phones = list.filter((p) => p.group === "mobile");
  if (phones.length)
    await attempt({ id: "mobile" }, () => mobilePictures(phones));

  optimize();
  console.log(`${written.length} files in ${OUT}`);
  if (failed.length) {
    console.error(`failed: ${failed.join(", ")}`);
    process.exit(1);
  }
}

await main();
