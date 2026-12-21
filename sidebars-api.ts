import fs from "node:fs";
import type { SidebarsConfig } from "@docusaurus/plugin-content-docs";

// The core API sidebar, made by gen-api-docs.
type Item = { type: string; id?: string };

function generated(id: string): Item[] {
  const file = `./api/${id}/sidebar.ts`;
  if (!fs.existsSync(file)) return [];
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const mod = require(file);
  const items = mod.default ?? mod;
  return Array.isArray(items) ? items : (items.apisidebar ?? []);
}

// The info page is skipped, so the tag groups sit right under API.
const routes = generated("core").filter((item) => item.type !== "doc");

const sidebars: SidebarsConfig = {
  api: ["index", ...(routes as never[])],
};

export default sidebars;
