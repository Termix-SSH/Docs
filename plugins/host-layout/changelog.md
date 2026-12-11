---
title: "Changelog"
sidebar_label: "Changelog"
sidebar_position: 99
slug: "/host-layout/changelog"
custom_edit_url: null
toc_max_heading_level: 2
plugin_id: "host-layout"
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

- A host first layout: a tree of folders, hosts and sub hosts on the left and the selected host on the right
- Containers and VMs that plugins list under a host in the tree, opening in that plugin's tab
- A tab for every tool and session a host has, with an Overview tab showing its details, tools and host page cards
- Sessions keep running when you switch hosts, and each host opens on the tab you left
- Host search, status dots, badges, open tab counts and a menu with edit and plugin actions on each host row
- Open pages list, Tools menu and a right side dock for plugin panels, Quick Connect and Connections
- Dashboard, Manage, Settings, admin pages, host and credential editors and command palette from Classic Layout
- Phone view with the tree first and a back button to it
