---
title: "Changelog"
sidebar_label: "Changelog"
sidebar_position: 99
slug: "/terminal-layout/changelog"
custom_edit_url: null
toc_max_heading_level: 2
plugin_id: "terminal-layout"
plugin_version: "1.0.2"
plugin_latest: true
---
## 1.0.2

### Fixed

- Plugin apps, tabs and host actions with an icon Termix can't draw show the plugin icon instead of crashing the layout
- Copy buttons work on servers opened over plain HTTP
- Profile no longer asks for API keys for users who are not admins
- Screen readers name the admin switches and the host editor's number and tag fields

## 1.0.1

### Added

- Pick IPv4 or IPv6 for a host in the host editor
- Host rows show the icon a plugin gives a host
- Desktop app settings: a switch to keep logins of web pages after a restart, on desktop apps that support it

### Changed

- Desktop app settings: a switch to turn hardware acceleration off

### Fixed

- Searching a host or host defaults now finds plugin sections like Tmux Monitor by name
- API keys made from your account or a user's page can now pick their access, instead of always being read only

## 1.0.0

### Added

- A terminal first layout: sessions fill the screen with one status line at the bottom
- Tiled panes like tmux or Zellij, with Ctrl+Space prefix keys to split, move, zoom, close and even them out
- Prefix keys for the palette, next and previous tab, last tab, tab numbers, rename and the status line
- Ctrl+Space works inside terminals and can be changed in Settings, Keybindings
- Command palette with hosts, open tabs, pane commands, plugin actions and settings
- Ctrl+Enter in the palette opens a host in a new pane
- Status line with numbered tabs, the focused host and the terminal's plugin buttons
- Start screen with your hosts when nothing is open
- Hosts, Quick Connect, Connections and plugin panels on the right side
- Dashboard, Manage, Settings, admin pages and the host and credential editors from Classic Layout
- Phone view with a taller status line and a back button on pages
