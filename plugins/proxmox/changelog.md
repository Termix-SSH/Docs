---
title: "Changelog"
sidebar_label: "Changelog"
sidebar_position: 99
slug: "/proxmox/changelog"
custom_edit_url: null
toc_max_heading_level: 2
plugin_id: "proxmox"
plugin_version: "1.5.0"
plugin_latest: true
---
## 1.5.0

### Added

- Nest guests under their node: import and Auto sync put each guest under the host of the node it runs on and move it when it migrates

## 1.4.1

### Added

- Discovered guests link to hosts you already have with the same address or name, instead of making a copy

### Fixed

- Avoid rewriting hosts during Proxmox auto-sync when discovery finds no changes
- Let guest consoles fill the available height

## 1.4.0

### Added

- Snapshot actions for guests: list, take, roll back and delete, so Operations Center and Automations can take a snapshot before an update
- A console for every running guest from the Guests list: the VM's screen with noVNC, a VM serial console, or a container shell. Works for guests with no network or SSH, and for guests on other nodes of the cluster
- Create VMs and containers from the Guests list, with the node's storages, ISO images, templates and bridges to pick from
- Clone a guest, as a full or linked clone and to another node
- VMs and containers show under their Proxmox host in layouts with a host tree, like Host Layout, and open in its Guests list

### Fixed

- Import from Proxmox in the hosts Import / Export menu showed "Something went wrong" instead of opening

## 1.3.1

### Changed

- Runs in its own process on Termix 26.11.2 and later, with no access to the server beyond what Termix allows it
- Other plugins can add their own settings to the Proxmox host settings, drawn in their own frames (needs Termix 26.11.2)
- Its process stops when it has nothing to watch or run, and Termix starts it again when there is work, which saves memory on Termix 26.11.2 and later
- Form fields use the same background as the rest of Termix

### Fixed

- Auto sync on several nodes of one cluster no longer creates the same guest twice when the nodes sync at the same time
- Stopping the stats view checks that you can see the host and only stops your own view
- Discovering guests on a host you can't reach answers not found, and server errors no longer show their details

## 1.3.0

### Added

- Start, shut down, reboot and stop VMs and containers through Termix actions, list guests across clusters and see running guests as a status tile
- Permission Manage Proxmox guests

### Changed

- Needs Termix 26.11.1 or newer
- The overview uses the Termix tile look, with tiles edge to edge and lines between them instead of separate cards
- Toolbars, loading screens, back buttons and Save bars match the rest of Termix

### Fixed

- The Discover button is as tall as the node picker next to it

## 1.2.1

### Fixed

- Switching browser tabs no longer shows the connection screen on Proxmox stats. A quick switch keeps the session, and after a longer one the stats stay up while they reconnect, unless the reconnect fails

## 1.2.0

### Added

- Cluster aware sync: nodes of the same cluster share one host per guest, so sync can run on every node
- Imported guests go in a folder named after the cluster, with a Folder for guests setting and an optional folder per node

### Fixed

- Auto Sync no longer makes duplicate guests when a linked desktop and the server both sync the same Proxmox host. Delete the duplicates once and they stay gone
- Discovery uses an IP in your Preferred IP ranges for a container with more than one network card, also when that card gets its address from DHCP
- The Proxmox view no longer fails and retries on the first connect after a restart

## 1.1.0

### Added

- Proxmox nodes dashboard card: CPU, memory, disk and running guests for every node with Proxmox Stats on

## 1.0.2

### Changed

- The plugin name and description show in your language

## 1.0.1

### Fixed

- Stats, guests and discovery work when the SSH user is not root, using sudo with the saved sudo password or passwordless sudo

## 1.0.0

### Added

- First release
- Find and import VMs and LXC containers from a node
- Keep imported hosts in sync on a schedule
- Set up Windows guests for RDP and turn on Docker for guests by name
- Node, guest, storage and cluster stats in their own tab
