---
title: "Changelog"
sidebar_label: "Changelog"
sidebar_position: 99
slug: "/simple-layout/changelog"
custom_edit_url: null
toc_max_heading_level: 2
plugin_id: "simple-layout"
plugin_version: "1.2.2"
plugin_latest: true
---
## 1.2.2

### Fixed

- Plugin apps, tabs and host actions with an icon Termix can't draw show the plugin icon instead of crashing the layout

## 1.2.1

### Added

- Pick where the desktop connects from in the host editor
- Saving a host keeps the IPv4 or IPv6 choice made in another layout
- Host cards show the icon a plugin gives a host

## 1.2.0

### Added

- Zen mode: a bare bar with only the open tabs as plain text, a search and a way back. Turn it on from the account menu or with Ctrl Alt Z, and it stays on next time

## 1.1.0

### Changed

- Runs in its own process on Termix 26.11.2 and later, with no access to the server beyond what Termix allows it
- Host cards show badges and status dots from other plugins, also from plugins that run in their own frame (needs Termix 26.11.2)
- A plugin's settings button opens that plugin's page in Settings, also when Settings is already open

### Fixed

- The host form lists the settings of plugins that load after it opens

## 1.0.2

### Added

- Host cards show the badges plugins add next to a host's name, such as the Operations Center attention dot

### Changed

- Home uses the Termix tile look, with host cards edge to edge
- Toolbars, loading screens, back buttons and Save bars match the rest of Termix

### Fixed

- Password fields with the show button are the same height as the other fields next to them
- A host's saved password no longer shows as placeholder text in the host form, and emptying a password, key or passphrase field keeps the saved one
- Emptying the private key of a new host no longer marks it as saved
- Opening a host that no longer exists shows a message instead of a new host form
- Switching between plugin settings pages quickly no longer shows the first plugin's values

## 1.0.1

### Fixed

- The Hosts tab was named Manage in the top bar

## 1.0.0

### Added

- A simple layout for small setups: top bar, Home screen with a card for each host, short host and credential forms, and a short Settings screen
- A search window that finds hosts, tabs and plugin actions
- A bottom bar on phones
