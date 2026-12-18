---
title: "Tmux Monitor"
sidebar_label: "Overview"
sidebar_position: 0
slug: "/tmux-monitor"
description: "Browse and control tmux sessions, windows and panes across your hosts."
hide_title: true
custom_edit_url: null
plugin_id: "tmux-monitor"
plugin_version: "1.3.2"
plugin_latest: true
---
Tmux Monitor shows every tmux session on your hosts in one place, with a live preview of each pane. Create, rename, split and kill sessions, windows and panes without attaching, and attach a terminal in one click when you do want in.

## Turn it on for a host

The host needs tmux installed. Open the host in Manage and turn on Enable Tmux Monitor in its Tmux Monitor section. Then pick Tmux Monitor from the host's menu.

Enable tmux mouse support turns on mouse mode for sessions you attach to or create from here. It also rebinds tmux's mouse selection keys so a selection stays highlighted (see Copying text), and that part is server-wide.

## What you can do

- See every session, window and pane as a tree, with a live preview of the selected pane.
- See how much CPU and memory each session uses.
- Search the output of every pane at once, to find the one doing something.
- Tag sessions to remember what they are for.
- Create, rename and kill sessions and windows. Split panes right or down.
- Open sessions from any host side by side: right-click a session, window or pane (or use its … menu) and choose Open in split right / down, or drag a pane onto the preview. Up to four terminals at once.
- On desktop, Attach opens a new terminal tab in Termix. On web, choose between a new Termix tab and a new browser tab. A standalone web monitor offers only the browser-tab destination when there is no Termix tab bar; Attach is unavailable in standalone desktop without a Termix tab layout.

## Copying text

With tmux mouse support on (the default), a mouse selection stays highlighted and copied after you let go, and a left or right click clears it. This needs tmux 3.2 or newer (tested on 3.6). It works by rebinding tmux's mouse selection keys, which is server-wide, lasts until the tmux server restarts, and is POSIX-only. Hold Shift while selecting to use the terminal's own selection. With mouse support off, double-click and drag select text normally and Ctrl+C copies it. Settings apply the next time you attach.

It refreshes every few seconds while it is open.

## Panel beside the terminal

On a host with Tmux Monitor on, open the Tmux panel from the edge of its SSH terminal or the tab menu. It lists the host's sessions. Attach switches that terminal to the session (or attaches it when the terminal is not in tmux yet), clicking a session shows its windows, and clicking a window makes it the active one. Turn the panel off for a host with Panel beside the terminal in its Tmux Monitor settings.

## Auto tmux

To have every terminal on a host start inside tmux, turn on Auto tmux in the host's Terminal settings. That is part of the [SSH Terminal](/guide/terminal) plugin. Tmux Monitor is how you watch those sessions from outside.

Who can use it is set by the `tmux-monitor.use` permission. Admins and users have it at first.


## Reference {#reference}

### Settings

#### User

Each person sets these for themselves in **Settings**.

| Setting | Type | Default | What it does |
| --- | --- | --- | --- |
| Open the tmux panel with a terminal | boolean | `false` | Show the tmux panel when a terminal opens on a host that has it. |
| Tmux panel side | select | `"right"` | Where the panel sits next to the terminal. |
| Tmux panel size | number | `300` | Width, or height at the bottom, in pixels. |
| Tmux panel edge button | boolean | `true` | Show a small button on the terminal edge to open the panel. |

#### Host

Set per host in the host editor, on the plugin's tab. Host defaults can set them for many hosts at once.

| Setting | Type | Default | What it does |
| --- | --- | --- | --- |
| Enable Tmux Monitor | boolean | `false` | Watch and attach to tmux sessions running on this host. |
| Enable tmux mouse support | boolean | `true` | On (default): tmux handles the mouse (pane clicking, tmux copy mode), a mouse selection stays highlighted and copied until you click, and on Linux and macOS hosts the selection keys are rebound for the whole tmux server until it restarts. Off: select and copy text normally and the wheel scrolls tmux history. Applies the next time you attach. |
| Panel beside the terminal | boolean | `true` | Offer a tmux panel next to this host's SSH terminal. |

### Permissions

Give these to roles in **Settings**, **Roles**.

| Permission | Who has it at first | What it allows |
| --- | --- | --- |
| `tmux-monitor.use` | admin, user | Browse and control tmux sessions, windows and panes on hosts with the monitor enabled. |

### Actions

Run these from Operations Center, Automations, the CLI (`termix ops`), the phone app or the API. See [actions](/develop/operations).

| Action | Runs on | Risk | Inputs |
| --- | --- | --- | --- |
| `tmux-monitor.list-sessions`<br />List tmux sessions | A host | Read only |  |
| `tmux-monitor.session-count`<br />Count tmux sessions | A host | Read only |  |
| `tmux-monitor.kill-session`<br />End tmux session | One item on a host | Destructive |  |

### Capabilities

What the plugin's code is allowed to do. Termix shows this list before you install it. See [capabilities](/develop/reference/capabilities) for all of them.

| Capability | Risk | What it means |
| --- | --- | --- |
| `ssh:connect` | High | Run commands on your servers. Any command, on hosts you connect it to, with your access. |
| `credentials:use` | Medium | Connect to your servers. It cannot see your passwords or keys. |
| `network:serve` | Medium | Accept connections. It opens a port on the Termix server. |
| `operations:provide` | Medium | Offer actions. Its actions can be run from Automations, the CLI, the phone app and other places, by people allowed to use them. |
| `hosts:read` | Low | See your host list. Names and addresses for hosts you can already see. |
| `db:own` | Low | Store its own data. Kept in its own tables, separate from other plugins. |
| `ui:surface` | Low | Add its own screens. Tabs, panels and settings you can hide later. |

### Services

Services are how plugins call each other. Plugin authors can use these.

| Provides | Version | Permission |
| --- | --- | --- |
| `tmux.sessions` | 2.0.0 | `tmux-monitor.use` |

### API

The plugin's HTTP routes are in the [API reference](/api/tmux-monitor/tmux-monitor-api).

### Platforms

Linux, Windows, macOS


## Changelog {#changelog}

### 1.3.2

#### Fixed

- Attach and pane preview on a Windows host with psmux send a command PowerShell understands instead of a /bin/sh line

### 1.3.1

#### Fixed

- Tmux sessions are offered as version 2.0.0, so SSH Terminal 1.6.0 can tell a new Tmux Monitor from an old one that made Auto-Tmux open a plain shell

### 1.3.0

#### Changed

- Runs in its own process on Termix 26.11.2 and later, with no access to the server beyond what Termix allows it
- The terminal for a tmux session draws in SSH Terminal's own frame (needs Termix 26.11.2)

#### Fixed

- The session list scrolls when it is taller than the panel
- Auto-Tmux starts on macOS hosts with mouse support on

### 1.2.0

#### Added

- tmux sessions across hosts in the All hosts table, and ending a session through Termix actions
- Opens inside the host page, set to that host

#### Changed

- Needs Termix 26.11.1 or newer
- Empty views use the same look as the rest of Termix
- Toolbars, loading screens, back buttons and Save bars match the rest of Termix

### 1.1.0

#### Added

- Tmux panel beside an SSH terminal: see the host's sessions, attach or switch the terminal to one, jump to a window and start a new session
- Open sessions, windows and panes side by side in a split view, across hosts, with up to four terminals

#### Fixed

- Mouse selections stay highlighted and copied after you release the mouse while tmux mouse support is on
- Sessions show up on Windows hosts that run native psmux and also have Git for Windows

### 1.0.4

#### Fixed

- Mouse mode and the history limit are applied when Termix attaches to a tmux session, so clicking windows and panes in tmux works again

### 1.0.3

#### Changed

- Attach opens the session in a new Termix tab, and on the web you can pick a new browser tab instead. Needs SSH Terminal 1.0.3
- The plugin name and description show in your language

### 1.0.2

#### Fixed

- Windows hosts running psmux showed "tmux is not installed". Hosts without /bin/sh now run tmux straight from cmd.exe or PowerShell

### 1.0.1

#### Changed

- Translated into every supported language

### 1.0.0

#### Added

- First release
- Every host's tmux sessions in one place, with live pane previews
- Resource use for each session
- Search across every pane
- Create, rename, split and kill sessions, windows and panes
- Attach a terminal in one click
