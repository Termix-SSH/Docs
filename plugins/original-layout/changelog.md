---
title: "Changelog"
sidebar_label: "Changelog"
sidebar_position: 99
slug: "/original-layout/changelog"
custom_edit_url: null
toc_max_heading_level: 2
plugin_id: "original-layout"
plugin_version: "1.1.0"
plugin_latest: true
---
## 1.1.0

### Added

- Tab Title Width setting: long tab titles end in an ellipsis at the chosen width and show in full on hover

### Fixed

- Right clicking a tab menu item closes the menu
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

- Group host click settings and label the desktop connection source
- Desktop app settings: a switch to turn hardware acceleration off

### Fixed

- Searching a host or host defaults now finds plugin sections like Tmux Monitor by name
- Drop a folder onto another folder to nest it, and find the drag toggle next to Sort
- Hosts stopped pulsing as checking when host status checks are turned off
- API keys made from your account or a user's page can now pick their access, instead of always being read only

## 1.0.0

### Added

- The Termix layout from before 2.3.0: a floating host sidebar, a floating tab bar and a framed tab area
- A card for each host folder, with sub-folders and sub-hosts inside, that you can fold and that stays folded
- Host rows with a status dot, buttons for the tools you use most and a menu for the rest
- Host search by name or with tag:, name:, user:, ip:, port:, folder: and auth:
- Apps menu in the sidebar with everything the icon rail had
- Account menu at the bottom of the sidebar with Profile, Admin Settings, Plugins, Settings, theme and Log out
- Rounded tabs with the open one underlined, plus Tools and Quick Connect buttons in the tab bar
- Tools sidebar on the right for snippets, history and other panels
- Original Dark and Original Light themes with the old colors
- The old system font, white highlights, rounded corners and rounded sub-tab groups while the layout or an Original theme is on
- Dashboard with the old header and links, and cards as separate boxes
- Host Manager with Host Viewer, Add Host, Credentials Viewer and Add Credential tabs, and cards in folder sections
- Settings, admin pages, host and credential editors, command palette and mobile bar from Classic Layout
