---
title: "Operations Center"
sidebar_label: "Overview"
sidebar_position: 0
slug: "/operations-center"
description: "Run, roll out, approve and track every plugin action across your hosts, with a page per host and tables across all of them."
hide_title: true
custom_edit_url: null
plugin_id: "operations-center"
plugin_version: "1.2.1"
plugin_latest: true
---
Operations Center is where you run and watch the actions other plugins offer. Plugins such as Docker, Services, Wake-on-LAN, Kubernetes and Host Metrics declare what they can do, and every one of those actions shows up here with no setup.

Open it from the Operations button in the rail, or search for an action in the command palette.

Operations opens on an overview: what needs attention, what waits for approval, the latest runs and rollouts in progress. Arrange tiles moves, resizes and adds tiles, including any plugin's status. The menu on the left shows counts next to Approvals, History (failed runs in the last day), Rollouts and Drift.

## Run an action

1. Open Operations and pick Actions.
2. Search for an action and pick it, or pick a plugin to see only its actions. Its form opens next to the list. Only hosts where the action applies are offered.
3. For an action on one item, such as a container, pick it from the list.
4. Fill in the form and press Dry run to see what would happen, or Run.

Every run is checked the same way wherever it starts: your role permissions, your access to the host, the action's inputs and the approval rules. Destructive actions ask before they run.

## Host page

Each host has a Host page. Open it from the host's menu or the Host page button.

The page opens on an overview made of tiles. Out of the box it shows the host's status tiles, its terminal, tiles other plugins add (such as Host Metrics charts), how many containers, services and other things it has, a few one click actions, recent changes and the full list of actions.

Press Arrange tiles to change it. Drag a tile to move it, drag its edges to resize it, and add tiles from the list on the right. You can add:

- Any status a plugin reports. A count shows as a number, a gauge as a bar, a list as rows. Some have a fix button.
- Any action, with its fields right in the tile, like Run snippet with the snippet to pick. Destructive actions ask first.
- All of one plugin's actions as a row of buttons.
- Lists, such as the host's containers, with buttons on each row.
- A live session, such as the terminal. Full size opens it over the whole page and it keeps running.
- Tiles from other plugins, recent changes, the action list and the counts.

Tiles are the same for every host, and a host only shows the ones it has. Turn on Only this host to give one host its own tiles. Reset goes back to the default.

Every session and tool for the host is also on the left. They open inside the page and keep running while you move between them, so you need one tab instead of ten. Open in its own tab puts one back in a normal tab, for split view.

The tool buttons on a host row still open their own tabs, like always. To open them inside the host page instead, go to Customize sidebar and set Open host tools in to The host page. Then each button shows that tool on the host's page, and a page already open for the host is reused.

Pick Only the host page to make the page the one way to work with a host. Host rows lose their connect buttons, and a click on a host opens its page. Ctrl click or middle click still opens a second page.

The host page also shows up in other places:

- Beside a terminal, as a panel with the host's status tiles and actions. Open it from the panel bar on the terminal's edge.
- In the tab bar, where the Host page button opens the page for the host you are working on. Right click a tab for the same thing.
- On the host row, where a dot shows next to the name while one of the host's status tiles is warning or failing. Hover it to see which. Turn it off with Show the attention dot in this plugin's settings.
- In the host's menu, under Actions, with one list per plugin. Actions with nothing to fill in run right away; the rest open with their form.

## Hosts

Hosts shows a card per host, worst first, with the status tiles that need a look. Click one to open its host page. Switch to the list view for tables:

The tables show one kind of thing across every host, such as every container or every service. Filter by host or status, search the table, select rows on any hosts and run an action on all of them at once. Click a host name to open its host page. Hosts answer in the background, so the table fills in as they reply.

History can show one action, one host or one status. Long lists in every view show a page at a time.

## Rollouts

A rollout runs one action across many hosts in steps:

- Canary hosts run first.
- Then hosts at a time, with an optional wait between groups.
- Stop after failures pauses the rollout when that many hosts fail. 0 never stops.

Pick hosts one by one or by tag. Pause, stop, resume or retry the hosts that failed at any time. If Termix restarts during a rollout, it waits for you to check the hosts and resume. It never carries on with a change on its own.

## Approvals and rules

Rules decide what needs a person. They are checked from the top, and the first one that matches decides:

- Run: goes ahead.
- Needs approval: waits in Approvals until someone with the same access approves or rejects it.
- Refuse: never runs.

A rule can match how risky an action is, which plugin and action it is, where the run came from (the web app, an API key, an automation, a rollout, a drift check, the assistant or MCP) and host tags. With no match, people and their automations go by their permissions, and the assistant and MCP can't change anything. A new server starts with two rules: AI tools can read, and their changes need approval.

The person who asked can't approve their own request, unless the rule allows it or the request came from the assistant, MCP or an automation. Changing rules needs the Manage approval rules permission.

Plugins run inside Termix, so how risky an action is comes from the plugin. Plugins that are not signed as official always count as changes.

## Drift

A baseline is a check that should always pass, such as a firewall port being open. It runs on the hosts you pick every few minutes and shows which hosts are as expected and which drifted. Add a fix action to fix drifted hosts with one click, or let the baseline fix them on its own. Approval rules still apply to the fix. You get an alert when a host drifts.

## Connect AI

Operations Center has an MCP server, so AI tools you already use, like Claude Code, Codex or Cursor, can work on your hosts through Termix.

It is off until an admin turns on Connect AI tools in the plugin's settings. Until then the MCP address answers 404 and Connect AI is hidden.

Open Connect AI from the rail.

1. Pick what the tool may do: look only, or look and make changes.
2. Pick the hosts it may work on, or leave it at every host you can reach.
3. Press Make a key. Only admins can make keys.
4. Pick your tool and copy the setup into it. The key is shown once.

Changes wait in Approvals until a person says yes. Tick Run changes without asking me to let this key skip the wait on the hosts you picked. A rule that refuses an action still refuses it. Host limits and skipping approval need Termix 26.11.4.

The page lists the keys in use, with a Revoke button, and what AI tools did.

The user needs the Use the MCP server permission. To set a tool up by hand, point it at `https://your-termix/plugin-api/operations-center/mcp` with the header `Authorization: Bearer <key>`, using an API key limited to actions.

Only actions a plugin marked safe for MCP are offered. With the SSH Terminal and File Manager plugins that includes running a command, opening a terminal session you can watch from the Open terminals card, and reading and writing text files.

## Dashboard tiles

When you arrange the dashboard, the add list has every plugin's status and action. A status tile shows how every host is doing, worst first, or one host you pick. An action tile is a button, for a host you pick once.

## Needs attention

Add the Needs attention card to the dashboard to see failing status tiles, waiting approvals, failed runs, drifted hosts and stopped rollouts in one place.

## Homepage widgets

With the Homepage plugin on, add these widgets to your homepage:

- Status tiles: what every plugin reports about your hosts. Pick which tiles to show, or only the ones with a problem.
- Found links: web addresses plugins know about, such as Reverse Proxy routes, kept up to date with nothing to type in.
- Action button: one button that runs an action, such as restarting a service on a host. It goes through the same checks and rules as any other run.


## Reference {#reference}

### Settings

#### Admin

Set by an admin in **Settings**, under the plugin's name. It applies to everyone.

| Setting | Type | Default | What it does |
| --- | --- | --- | --- |
| Connect AI tools | boolean | `false` | Let outside AI tools like Claude Code, Codex or Cursor work on your hosts through an MCP server. Turn it on to show the Connect AI page. |

#### User

Each person sets these for themselves in **Settings**.

| Setting | Type | Default | What it does |
| --- | --- | --- | --- |
| Show the attention dot | boolean | `true` | A dot next to a host's name in the host list while one of its status tiles is warning or failing. |

### Permissions

Give these to roles in **Settings**, **Roles**.

| Permission | Who has it at first | What it allows |
| --- | --- | --- |
| `operations-center.use` | admin, user | Run actions from the Operations tab, start rollouts, set up drift checks and open host pages. |
| `operations-center.rules` | admin | Decide which actions need a person to approve them for everyone. |
| `operations-center.mcp` | admin | Let outside AI tools run actions with this user's API keys. |

### Capabilities

What the plugin's code is allowed to do. Termix shows this list before you install it. See [capabilities](/develop/reference/capabilities) for all of them.

| Capability | Risk | What it means |
| --- | --- | --- |
| `operations:approve` | High | Decide what needs approval. Can let actions run with no approval, or block them, for every user. |
| `operations:invoke` | High | Run other plugins' actions. Acts for the signed-in user on the actions its manifest lists. Approval rules still apply. |
| `users:impersonate` | High | Act as other users. Runs background work with another user's access, such as scheduled jobs. Every use is written to the audit log. |
| `network:serve` | Medium | Accept connections. It opens a port on the Termix server. |
| `notify:send` | Medium | Send alerts. To you or other users, and through the channels they set up. |
| `db:own` | Low | Store its own data. Kept in its own tables, separate from other plugins. |
| `hosts:read` | Low | See your host list. Names and addresses for hosts you can already see. |
| `kv:own` | Low | Remember small settings. Kept separate from other plugins. |
| `secrets:own` | Low | Store its own secrets. Encrypted by Termix. The plugin never holds the key. |
| `ui:surface` | Low | Add its own screens. Tabs, panels and settings you can hide later. |

### API

The plugin's HTTP routes are in the [API reference](/api/operations-center/operations-center-api).


## Changelog {#changelog}

### 1.2.1

#### Fixed

- Opening a tool from a host row shows that tool on the host page
- Clickable host cards have space between them

### 1.2.0

#### Added

- Connect AI page: make a key for Claude Code, Codex or Cursor, held to the hosts you pick, and copy the setup to paste. Needs Termix 26.12.0

#### Changed

- The MCP server is off until an admin turns on Connect AI tools in settings

### 1.1.1

#### Removed

- The Actions entry in the host menu, which popped in late and only opened the host page

### 1.1.0

#### Changed

- Session tiles on the host page overview, like a remote desktop, wait for you to click Connect instead of connecting when the page opens. The full size view still connects right away
- The host page overview scrolls with Termix, so tiles from other plugins like the terminal move with the page instead of trailing behind it (needs Termix 26.11.2)
- Status tiles on the dashboard share one request and ask only for their own signal, and check again every 2 seconds while hosts are still answering
- Needs attention shows each part as soon as it loads instead of waiting for the slowest one
- The host page shows one loading screen until its tiles, including ones from other plugins, have loaded, instead of filling in piece by piece (needs Termix 26.11.2)
- Runs in its own process on Termix 26.11.2 and later, with no access to the server beyond what Termix allows it
- Host page tiles from other plugins draw in their own frames over the page, and the tab bar button finds the host of the tab you are on (needs Termix 26.11.2)

#### Fixed

- Status tiles say they are loading instead of "No hosts report this" while hosts are still coming in

### 1.0.0

#### Added

- Operations tab with an overview you can arrange, a side menu with counts for approvals, failed runs, rollouts and drift, and a searchable list of every action any plugin offers with its form beside it
- Rollouts: one action across many hosts with a canary, batches, a pause between them and a failure limit
- History of every action with who ran it, from where and what happened, plus cancel and undo. Filter it by action, host or status
- Approvals for actions a rule holds, showing exactly what will run
- Approval rules by risk, plugin, action, where a run came from and host tag
- Drift checks that run on a schedule, show which hosts drifted and can fix them
- A page per host made of tiles you can move, resize, add and remove: status, the terminal and other sessions, lists like containers, one click actions, plugin tiles such as metrics and recent changes. Every tool opens in the same tab. Tiles can be set for all hosts or just one
- A host page panel beside terminals, a Host page button in the tab bar and an Open host page item when you right click a tab
- A dot on host rows while a status tile on the host is warning or failing. It can be turned off in settings
- The host's actions in the host menu, one list per plugin
- Host tools can open inside the host page when Classic Layout is set to do that
- Hosts view with a card per host showing what needs a look, plus tables across every host, such as every container or service, with filters and bulk actions
- MCP server for outside AI tools, using an API key
- Needs attention dashboard card, and any plugin's status or action as its own dashboard tile
- Every action in the command palette
- Status tiles, action button and found links widgets for the homepage. Found links lists web addresses plugins know about, such as proxy routes
