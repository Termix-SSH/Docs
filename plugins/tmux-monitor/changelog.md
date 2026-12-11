---
title: "Changelog"
sidebar_label: "Changelog"
sidebar_position: 99
slug: "/tmux-monitor/changelog"
custom_edit_url: null
toc_max_heading_level: 2
plugin_id: "tmux-monitor"
plugin_version: "1.3.2"
plugin_latest: true
---
## 1.3.2

### Fixed

- Attach and pane preview on a Windows host with psmux send a command PowerShell understands instead of a /bin/sh line

## 1.3.1

### Fixed

- Tmux sessions are offered as version 2.0.0, so SSH Terminal 1.6.0 can tell a new Tmux Monitor from an old one that made Auto-Tmux open a plain shell

## 1.3.0

### Changed

- Runs in its own process on Termix 26.11.2 and later, with no access to the server beyond what Termix allows it
- The terminal for a tmux session draws in SSH Terminal's own frame (needs Termix 26.11.2)

### Fixed

- The session list scrolls when it is taller than the panel
- Auto-Tmux starts on macOS hosts with mouse support on

## 1.2.0

### Added

- tmux sessions across hosts in the All hosts table, and ending a session through Termix actions
- Opens inside the host page, set to that host

### Changed

- Needs Termix 26.11.1 or newer
- Empty views use the same look as the rest of Termix
- Toolbars, loading screens, back buttons and Save bars match the rest of Termix

## 1.1.0

### Added

- Tmux panel beside an SSH terminal: see the host's sessions, attach or switch the terminal to one, jump to a window and start a new session
- Open sessions, windows and panes side by side in a split view, across hosts, with up to four terminals

### Fixed

- Mouse selections stay highlighted and copied after you release the mouse while tmux mouse support is on
- Sessions show up on Windows hosts that run native psmux and also have Git for Windows

## 1.0.4

### Fixed

- Mouse mode and the history limit are applied when Termix attaches to a tmux session, so clicking windows and panes in tmux works again

## 1.0.3

### Changed

- Attach opens the session in a new Termix tab, and on the web you can pick a new browser tab instead. Needs SSH Terminal 1.0.3
- The plugin name and description show in your language

## 1.0.2

### Fixed

- Windows hosts running psmux showed "tmux is not installed". Hosts without /bin/sh now run tmux straight from cmd.exe or PowerShell

## 1.0.1

### Changed

- Translated into every supported language

## 1.0.0

### Added

- First release
- Every host's tmux sessions in one place, with live pane previews
- Resource use for each session
- Search across every pane
- Create, rename, split and kill sessions, windows and panes
- Attach a terminal in one click
