---
title: "Notes"
sidebar_label: "Overview"
sidebar_position: 0
slug: "/notes"
description: "Write markdown notes for each host, folder or yourself, with commands you can copy or send to the terminal."
hide_title: true
custom_edit_url: null
plugin_id: "notes"
plugin_version: "1.1.1"
plugin_latest: true
---
Notes lets you write down what you know about your servers, right next to them. Each host can have as many notes as you like, written in markdown: commands, ports, quirks, who to call.

Open Notes from a host's menu, from the command palette, or in a panel beside the host's SSH terminal.

## Where notes live

The scope bar above the list picks which notes you see.

- This host: notes for the open host. Anyone who can open the host can read them. You need edit access to the host to add, change or delete them.
- Folder: notes for every host in the host's folder. Anyone who can open a host in that folder can read them. You need edit access to a host in the folder to change them.
- Mine: private notes that belong to you and no host. Nobody else can see them.
- All: search across every note you can open.

Notes are stored as plain text on the Termix server, not encrypted. Keep passwords and keys out of them. Use a credential for those.

## Writing

Press New note, then write in the editor. Changes save on their own a moment after you stop typing.

- Write shows the text, Preview shows it formatted, Split shows both side by side in the full tab.
- The toolbar adds headings, bold, italic, code, code blocks, lists, task lists, quotes and links.
- Task lists in the preview can be ticked with a click.
- Add tags separated by commas. Tags are searchable.
- Pin a note to keep it at the top of its list.

Raw HTML and images are not shown, so a note cannot load anything from outside.

## Commands

Code blocks in a note have two buttons when you hover them.

- Copy puts the command on your clipboard.
- Send to terminal pastes it into the terminal you used last. It does not press Enter, so you can read it first.

In the panel beside a terminal, Send goes to that terminal.

## Panel beside the terminal

On a terminal tab, open the tab menu and pick Notes panel. In Settings, Plugins, Notes you can choose the side, the size, and whether it opens by itself.

To turn Notes or its panel off for one host, open the host in Manage and change its Notes settings.

## Permissions

The Use Notes permission lets a role read and write notes. Host and folder notes still follow host access.


## Reference {#reference}

### Settings

#### User

Each person sets these for themselves in **Settings**.

| Setting | Type | Default | What it does |
| --- | --- | --- | --- |
| Open the notes panel with a terminal | boolean | `false` | Show the notes panel when a terminal opens on a host that has it. |
| Notes panel side | select | `"right"` | Where the panel sits next to the terminal. |
| Notes panel size | number | `420` | Width, or height at the bottom, in pixels. |
| Notes panel edge button | boolean | `true` | Show a small button on the terminal edge to open the panel. |

#### Host

Set per host in the host editor, on the plugin's tab. Host defaults can set them for many hosts at once.

| Setting | Type | Default | What it does |
| --- | --- | --- | --- |
| Notes | boolean | `true` | Show Notes for this host in its menu. |
| Panel beside the terminal | boolean | `true` | Offer a notes panel next to this host's SSH terminal. |

### Permissions

Give these to roles in **Settings**, **Roles**.

| Permission | Who has it at first | What it allows |
| --- | --- | --- |
| `notes.use` | admin, user | Read and write notes on hosts you can access and keep your own global notes. |

### Actions

Run these from Operations Center, Automations, the CLI (`termix ops`), the phone app or the API. See [actions](/develop/operations).

| Action | Runs on | Risk | Inputs |
| --- | --- | --- | --- |
| `notes.list`<br />List notes | A host | Read only |  |
| `notes.get`<br />Read a note | A host | Read only | `note` |
| `notes.create`<br />Create a note | A host | Changes | `title`, `body` |
| `notes.append`<br />Add to a note | A host | Changes | `note`, `text` |

### Capabilities

What the plugin's code is allowed to do. Termix shows this list before you install it. See [capabilities](/develop/reference/capabilities) for all of them.

| Capability | Risk | What it means |
| --- | --- | --- |
| `events:core` | Medium | Watch everything happening. Including activity from other users, not just yours. |
| `network:serve` | Medium | Accept connections. It opens a port on the Termix server. |
| `operations:provide` | Medium | Offer actions. Its actions can be run from Automations, the CLI, the phone app and other places, by people allowed to use them. |
| `hosts:read` | Low | See your host list. Names and addresses for hosts you can already see. |
| `ui:surface` | Low | Add its own screens. Tabs, panels and settings you can hide later. |
| `db:own` | Low | Store its own data. Kept in its own tables, separate from other plugins. |

### API

The plugin's HTTP routes are in the [API reference](/api/notes/notes-api).

### Platforms

Linux, Windows, macOS


## Changelog {#changelog}

### 1.1.1

#### Fixed

- Copy buttons work on servers opened over plain HTTP

### 1.1.0

#### Changed

- Runs in its own process on Termix 26.11.2 and later, with no access to the server beyond what Termix allows it

### 1.0.0

#### Added

- Markdown notes for each host, for each folder, and private notes of your own
- A Notes tab with a list, search, pins and tags, and a Write and Preview editor with a small toolbar
- Copy and Send to terminal buttons on code blocks
- Clickable task lists
- A notes panel beside any SSH terminal
- Actions to list, read, create and add to host notes for the assistant and automations
