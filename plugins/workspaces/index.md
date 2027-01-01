---
title: "Workspaces"
sidebar_label: "Overview"
sidebar_position: 0
slug: "/workspaces"
description: "Save your open tabs and split layouts and reopen them in one click."
hide_title: true
custom_edit_url: null
plugin_id: "workspaces"
plugin_version: "1.2.0"
plugin_latest: true
---
:::note
Since Termix 27.1, workspaces are built in. You do not need this plugin. See [workspaces](/guide/workspaces).
:::

Workspaces saves your open tabs and split layout under a name, so you can bring it all back in one click. Keep one for production debugging, one for the homelab, one for a project.

## Save one

Open the tabs and splits you want, then open Workspaces from the sidebar and press Save Current. Give it a name and a color.

## Open one

Click a workspace in the list and confirm. Your current tabs close and the workspace's tabs open in the same layout, connecting to each host again.

## On the dashboard

Add the Workspaces card in the dashboard's edit mode to open a saved workspace, or your last session, in one click. It asks before replacing your open tabs.

## Change one

- Update with Current overwrites a workspace with what you have open now.
- Rename, Duplicate and delete with the buttons on its row.
- Set as Default opens that workspace when you sign in.

## Last session

Termix keeps your Last Session as a workspace on each device, so you can get back what you had open after closing the browser. It stays on that device and doesn't sync.

## Sync

Your saved workspaces are kept on your account and sync with the desktop app.

Who can use workspaces is set by the `workspaces.use` permission. Admins and users have it at first.


## Reference {#reference}

### Settings

#### User

Each person sets these for themselves in **Settings**.

| Setting | Type | Default | What it does |
| --- | --- | --- | --- |
| Always show buttons | boolean | `false` | Keep the buttons under each workspace visible. Turn off to show them only on hover. |

### Permissions

Give these to roles in **Settings**, **Roles**.

| Permission | Who has it at first | What it allows |
| --- | --- | --- |
| `workspaces.use` | admin, user | Save, apply and manage saved tab layouts. |

### Actions

Run these from Operations Center, Automations, the CLI (`termix ops`), the phone app or the API. See [actions](/develop/operations).

| Action | Runs on | Risk | Inputs |
| --- | --- | --- | --- |
| `workspaces.list-workspaces`<br />List workspaces | The server | Read only |  |

### Capabilities

What the plugin's code is allowed to do. Termix shows this list before you install it. See [capabilities](/develop/reference/capabilities) for all of them.

| Capability | Risk | What it means |
| --- | --- | --- |
| `network:serve` | Medium | Accept connections. It opens a port on the Termix server. |
| `operations:provide` | Medium | Offer actions. Its actions can be run from Automations, the CLI, the phone app and other places, by people allowed to use them. |
| `db:own` | Low | Store its own data. Kept in its own tables, separate from other plugins. |
| `ui:surface` | Low | Add its own screens. Tabs, panels and settings you can hide later. |

### Services

Services are how plugins call each other. Plugin authors can use these.

| Provides | Version | Permission |
| --- | --- | --- |
| `workspaces.saved` | 1.0.0 | `workspaces.use` |

### Platforms

Linux, Windows, macOS


## Changelog {#changelog}

### 1.2.0

#### Changed

- The workspaces panel puts search, its buttons and the save button on one row on Termix 26.11.2 and later
- Runs in its own process on Termix 26.11.2 and later, with no access to the server beyond what Termix allows it
- The settings button in the Workspaces panel opens the Workspaces page in Settings

### 1.1.1

#### Added

- Saved workspaces in the command palette
- A read action that lists workspaces, for the assistant and the CLI

#### Changed

- Settings use the Termix tile look
- Needs Termix 26.11.1 or newer
- Form labels match the rest of Termix
- Toolbars, loading screens, back buttons and Save bars match the rest of Termix

#### Fixed

- A failed save no longer leaves an uncaught error behind the toast

### 1.1.0

#### Added

- Workspaces dashboard card: open a saved workspace or your last session in one click

### 1.0.2

#### Changed

- The plugin name and description show in your language

### 1.0.1

#### Changed

- Translated into every supported language

### 1.0.0

#### Added

- First release
- Save your tabs and split layout as a named workspace
- Reopen it in one click
- Recover your last session
- Syncs between the desktop app and a Termix server
