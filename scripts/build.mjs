// Builds the site, each language in its own process. The search plugin sets up
// its language once per process, so a combined build would search every
// language with English rules.
import { spawn } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const AT_ONCE = 2;

function run(args, env = {}) {
  return new Promise((resolve, reject) => {
    const started = Date.now();
    const child = spawn(process.execPath, args, {
      cwd: root,
      stdio: "inherit",
      env: { ...process.env, ...env },
    });
    child.on("error", reject);
    child.on("exit", (code, signal) => {
      const label = args.slice(1).join(" ");
      if (code !== 0)
        return reject(Error(`${label} failed: ${code ?? signal}`));
      console.log(`${label}: ${Math.round((Date.now() - started) / 1000)}s`);
      resolve();
    });
  });
}

const build = (locale, env) =>
  run(
    [
      "node_modules/@docusaurus/core/bin/docusaurus.mjs",
      "build",
      "--locale",
      locale,
      "--out-dir",
      "build",
    ],
    env,
  );

await run(["scripts/i18n.mjs", "render"]);
// English empties the build folder, so it goes first. The others go in
// build/<locale>.
await build("en");

const queue = JSON.parse(
  fs.readFileSync(path.join(root, "i18n/languages.json"), "utf8"),
)
  .filter((l) =>
    fs.existsSync(path.join(root, "i18n/translated", `${l.file}.json`)),
  )
  .map((l) => l.locale);

async function worker() {
  while (queue.length) {
    const locale = queue.shift();
    await build(locale, {
      DOCUSAURUS_GENERATED_FILES_DIR_NAME: `.docusaurus/${locale}`,
      // Two of these must fit on Cloudflare's 8 GB builder.
      NODE_OPTIONS: "--max-old-space-size=1536",
    });
  }
}
try {
  await Promise.all(Array.from({ length: AT_ONCE }, worker));
} catch (error) {
  console.error(error.message);
  process.exit(1);
}
