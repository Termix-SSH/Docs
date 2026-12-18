const plugins = require("./src/data/plugins.json");

module.exports = Object.fromEntries(
  plugins.map((plugin) => [
    `plugin-${plugin.id}`,
    [
      { type: "link", label: "Old plugins", href: "/plugins" },
      `${plugin.id}/index`,
      ...(plugin.apiPath
        ? [{ type: "link", label: "API reference", href: plugin.apiPath }]
        : []),
    ],
  ]),
);
