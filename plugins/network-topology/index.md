---
title: "Network Topology"
sidebar_label: "Overview"
sidebar_position: 0
slug: "/network-topology"
description: "Draws your hosts and the links between them as a live, interactive graph."
hide_title: true
custom_edit_url: null
plugin_id: "network-topology"
plugin_version: "1.2.0"
plugin_latest: true
---
Network Topology draws your hosts and the links between them as a graph. You build it by hand, so it shows your network the way you think about it: the router, the switch behind it, the servers in each rack. Each host shows its live status.

## Open it

Open Network Graph from the sidebar. There is also a Network Graph card you can add to the dashboard.

## Build the graph

- Add Host: pick one of your hosts to add as a node.
- Add Group: make a colored group, like a rack or a VLAN. Groups can nest inside other groups.
- Add Link: draw a line from one host to another, like a jump host to the servers behind it.

Right-click a node for more: move it to a group, open its details, connect it, give it a highlight color, or remove it. The highlight draws a colored border around the host so it stands out, and is saved with your graph. Right-click a group to add a host straight into it.

Drag nodes around. Zoom In, Zoom Out and Reset View help with big graphs.

## Status

Each node shows whether the host is online, from Termix's host status checks. Right-click it to see its details, or open it in [Host Metrics](/guide/stats).

## Save and share

The graph saves as you edit, to your account, and syncs with the desktop app. Export JSON downloads it and Import JSON loads one back, for a backup or to move it to another server.

## With other plugins

[AI Assistant](/plugins/ai) can read the graph to answer questions about how your hosts connect.

Who can use it is set by the `network-topology.use` permission. Admins and users have it at first.


## Reference {#reference}

### Permissions

Give these to roles in **Settings**, **Roles**.

| Permission | Who has it at first | What it allows |
| --- | --- | --- |
| `network-topology.use` | admin, user | View and edit the network topology graph. |

### Actions

Run these from Operations Center, Automations, the CLI (`termix ops`), the phone app or the API. See [actions](/develop/operations).

| Action | Runs on | Risk | Inputs |
| --- | --- | --- | --- |
| `network-topology.get-graph`<br />Get the network topology | The server | Read only |  |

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
| `network-topology.graph` | 1.0.0 | `network-topology.use` |

### API

The plugin's HTTP routes are in the [API reference](/api/network-topology/network-topology-api).

### Platforms

Linux, Windows, macOS


## Changelog {#changelog}

### 1.2.0

#### Added

- Pick a highlight color for a host from its right-click menu

### 1.1.1

#### Changed

- Runs in its own process on Termix 26.11.2 and later, with no access to the server beyond what Termix allows it

#### Fixed

- The API docs list the path parameters and answers of every route

### 1.1.0

#### Added

- A homepage widget with your node and link counts
- A read action for the saved graph, for the assistant and the CLI

#### Changed

- The tab has the Termix page header and matches the rest of the app
- Needs Termix 26.11.1 or newer
- Form labels match the rest of Termix
- Toolbars, loading screens, back buttons and Save bars match the rest of Termix

#### Fixed

- The remove button in the graph toolbar has a name for screen readers

### 1.0.2

#### Changed

- The plugin name and description show in your language

### 1.0.1

#### Changed

- Translated into every supported language

### 1.0.0

#### Added

- First release
- Add hosts and draw links between them
- Live status for each host
- Nested, colored groups
- Import and export as JSON
- A dashboard card for the graph
