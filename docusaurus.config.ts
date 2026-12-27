import { themes as prismThemes } from "prism-react-renderer";
import type { Config } from "@docusaurus/types";
import type * as Preset from "@docusaurus/preset-classic";
import type * as OpenApiPlugin from "docusaurus-plugin-openapi-docs";
import { existsSync } from "node:fs";
import languages from "./i18n/languages.json";
import { redirects } from "./redirects";

// A language shows up once it has translations. Develop, API and plugin pages
// are only built in English, so the other languages link to those.
const translated = languages.filter((l) =>
  existsSync(`${__dirname}/i18n/translated/${l.file}.json`),
);
const locale = process.env.DOCUSAURUS_CURRENT_LOCALE ?? "en";
const english = locale === "en";
const englishPage = (path: string) =>
  english
    ? { to: path }
    : { href: `https://docs.termix.site${path}`, target: "_self" };

const openApiConfig: Record<string, OpenApiPlugin.Options> = {
  core: {
    specPath: "static/openapi/core.json",
    outputDir: "api/core",
    sidebarOptions: { groupPathsBy: "tag" },
  },
};

const config: Config = {
  title: "Termix",
  tagline: "Connect to and manage your servers from web, desktop and phone.",
  favicon: "img/favicon.ico",

  url: "https://docs.termix.site",
  baseUrl: "/",

  onBrokenLinks: "throw",
  onBrokenAnchors: "warn",

  markdown: {
    // .md is plain markdown, so plugin docs pulled from other repos can not
    // run code here. Pages that need components are .mdx.
    format: "detect",
    hooks: { onBrokenMarkdownLinks: "throw" },
  },

  i18n: {
    defaultLocale: "en",
    locales: ["en", ...translated.map((l) => l.locale)],
    localeConfigs: {
      en: { label: "English" },
      ...Object.fromEntries(
        // Docusaurus drops the prefix when a language is built alone.
        translated.map((l) => [
          l.locale,
          { label: l.label, baseUrl: `/${l.locale}/` },
        ]),
      ),
    },
  },

  plugins: english
    ? [
        [
          "@docusaurus/plugin-content-docs",
          {
            id: "develop",
            path: "develop",
            routeBasePath: "develop",
            sidebarPath: "./sidebars-develop.ts",
          },
        ],
        [
          "@docusaurus/plugin-content-docs",
          {
            id: "plugins",
            path: "plugins",
            routeBasePath: "plugins",
            sidebarPath: "./sidebars-plugins.js",
          },
        ],
        [
          "@docusaurus/plugin-content-docs",
          {
            id: "api",
            path: "api",
            routeBasePath: "api",
            sidebarPath: "./sidebars-api.ts",
            docItemComponent: "@theme/ApiItem",
          },
        ],
        [
          "docusaurus-plugin-openapi-docs",
          {
            id: "openapi",
            docsPluginId: "api",
            config: openApiConfig,
          },
        ],
        ["@docusaurus/plugin-client-redirects", { redirects }],
      ]
    : [],

  presets: [
    [
      "classic",
      {
        docs: {
          sidebarPath: "./sidebars.ts",
          routeBasePath: "/",
          editUrl: "https://github.com/Termix-SSH/Docs/edit/main/",
        },
        blog: false,
        theme: {
          customCss: "./src/css/custom.css",
        },
      } satisfies Preset.Options,
    ],
  ],

  themes: [
    "docusaurus-theme-openapi-docs",
    [
      "@easyops-cn/docusaurus-search-local",
      {
        hashed: true,
        indexBlog: false,
        language: english ? ["en"] : ["en", locale.split("-")[0]],
        docsRouteBasePath: english ? ["/", "develop", "plugins"] : ["/"],
        docsPluginIdForPreferredVersion: undefined,
        highlightSearchTermsOnTargetPage: true,
        explicitSearchResultPath: true,
        ignoreFiles: [/^api\//, /\/v\/\d/],
      },
    ],
  ],

  themeConfig: {
    image: "img/social-card.png",
    metadata: [{ name: "twitter:card", content: "summary_large_image" }],
    colorMode: {
      respectPrefersColorScheme: true,
    },
    docs: {
      sidebar: { hideable: false, autoCollapseCategories: true },
    },
    navbar: {
      title: "Termix",
      logo: {
        alt: "Termix",
        src: "img/logo.svg",
        href: "https://termix.site",
        target: "_self",
      },
      items: [
        {
          type: "docSidebar",
          sidebarId: "docs",
          position: "left",
          label: "Docs",
        },
        { ...englishPage("/plugins"), position: "left", label: "Plugins" },
        english
          ? {
              type: "docSidebar",
              sidebarId: "develop",
              docsPluginId: "develop",
              position: "left",
              label: "Develop",
            }
          : { ...englishPage("/develop"), position: "left", label: "Develop" },
        english
          ? {
              type: "docSidebar",
              sidebarId: "api",
              docsPluginId: "api",
              position: "left",
              label: "API",
            }
          : { ...englishPage("/api"), position: "left", label: "API" },
        { to: "/contact", position: "left", label: "Contact" },
        { to: "/donate", position: "left", label: "Donate" },
        { type: "search", position: "right" },
        ...(translated.length
          ? [{ type: "localeDropdown", position: "right" as const }]
          : []),
        {
          href: "https://github.com/Termix-SSH/Termix",
          position: "right",
          className: "navbar-github-link",
          "aria-label": "GitHub",
        },
      ],
    },
    footer: {
      style: "light",
      links: [
        {
          title: "Docs",
          items: [
            { label: "Install", to: "/install" },
            { label: "Plugins", ...englishPage("/plugins") },
            { label: "Build a plugin", ...englishPage("/develop") },
            { label: "API", ...englishPage("/api") },
          ],
        },
        {
          title: "Code",
          items: [
            { label: "Termix", href: "https://github.com/Termix-SSH/Termix" },
            { label: "Mobile", href: "https://github.com/Termix-SSH/Mobile" },
            {
              label: "Plugin registry",
              href: "https://github.com/Termix-SSH/Termix-Registry",
            },
          ],
        },
        {
          title: "Help",
          items: [
            {
              label: "Report a bug",
              href: "https://github.com/Termix-SSH/Termix/issues/new/choose",
            },
            { label: "Discord", href: "https://discord.gg/jVQGdvHDrf" },
            { label: "Email", href: "mailto:mail@termix.site" },
            { label: "Contact", to: "/contact" },
            { label: "Donate", to: "/donate" },
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} Luke Gustafson. Termix is licensed under the Apache License, Version 2.0.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.oneDark,
      additionalLanguages: [
        "bash",
        "yaml",
        "nginx",
        "json",
        "ini",
        "powershell",
      ],
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
