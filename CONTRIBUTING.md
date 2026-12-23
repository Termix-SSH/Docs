# Contributing to the docs

## Development

```bash
npm install
npm start          # dev server on http://localhost:3000
npm run build      # production build, fails on broken links
npm run check-links  # every docs link in the Termix app has a page (after build)
npm run typecheck
npm run format
```

## Where things are

| Path              | What it is                                                         |
| ----------------- | ------------------------------------------------------------------ |
| `docs/`           | Core pages: install, configure, guide, CLI.                        |
| `develop/`        | Building plugins. `develop/reference/` is partly made by the sync. |
| `plugins/`        | Last published guides for the archived plugins.                    |
| `api/`            | Made by `npm run gen-api` from `static/openapi/`. Don't edit.      |
| `src/data/`       | JSON made by the sync: plugins, env vars, releases, capabilities.  |
| `src/components/` | Page components, like the plugin catalog and download tables.      |
| `redirects.ts`    | Old URLs and where they go now.                                    |

## Refresh the reference

Build the SDK in the adjacent Termix checkout. Run `npm run sync:local` here, then `npm run gen-api`. The sync reads the community index from the adjacent Registry checkout. Archived guides stay in this repository.

## Writing

Short sentences, plain words, no em dashes. Name buttons and fields the way the app does, no bold. Tell people what to do.

## Tests and license

Every pull request and every push to the main or dev branch runs the type check, format check, a build that fails on broken
links and `npm run check-links`. Run the same commands before you open a pull request. New site code is covered by these
checks, so add to them when they would miss a mistake.

By contributing you agree that your work is licensed under Apache 2.0 and that you have the right to give it, as
[GitHub's terms](https://docs.github.com/en/site-policy/github-terms/github-terms-of-service#6-contributions-under-repository-license)
say.
