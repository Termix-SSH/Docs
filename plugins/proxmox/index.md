---
title: "Proxmox"
sidebar_label: "Overview"
sidebar_position: 0
slug: "/proxmox"
description: "Import Proxmox VE guests as hosts, keep them in sync and watch node stats."
hide_title: true
custom_edit_url: null
plugin_id: "proxmox"
plugin_version: "1.5.0"
plugin_latest: true
---
Proxmox finds the VMs and LXC containers on a Proxmox VE node and imports them as hosts, so you don't add each one by hand. It can keep them in sync as guests come and go, and shows node, guest, storage and cluster stats in their own tab.

It works over SSH to the node and runs `pvesh`. No API token needed.

This page is about managing guests on a Proxmox server you already run. To install Termix itself on Proxmox, see [Proxmox install](/install/server/proxmox).

## Set up the node

1. Add your Proxmox node as a normal SSH host. The SSH user needs to be able to run `pvesh`, so `root` or a user with the right rights.
2. Open the node in Manage, go to its Proxmox section and turn on Enable Proxmox.
3. Pick how imported guests sign in under Default Auth Type, and a Default Credential if you use one.
4. Save.

## Import guests

1. Pick Discover & import Proxmox guests from the node's menu.
2. Termix lists every VM and container in the cluster, with its status and IP when it has one.
3. Select the ones you want and import them.

Imported guests go in a folder named after the cluster, or after the node when it is not in a cluster. Set Folder
for guests on the node to pick another name, and turn on Folder per node to put each guest in a subfolder named after
the node it runs on.

Turn on Nest guests under their node to put each guest under the host of the node it runs on instead, the same as
picking a parent host in the host editor. A node counts when one of your hosts has its address or name. Guests on a
node that is not one of your hosts still go in the folder. Needs Termix 26.12.1.

Termix guesses how each guest connects:

- Windows / RDP detection: guests whose name matches one of these patterns are set up for RDP, if [Remote Desktop](/guide/remote-desktop) is on.
- Docker detection: guests whose name matches turn on [Docker](/guide/docker).

Both are comma separated name patterns, not case sensitive. You can change any guest before importing.

A guest that matches a host you already have, by address or else by name, shows "Links to" that host. Importing it
links the guest to your host instead of making a second one: your host keeps its name, folder, notes and login, and
gets the guest's tags. Click the label to make a new host instead.

## Keep them in sync

Turn on Auto sync guests and set a Sync interval (5 minutes or more). Termix rediscovers the node on that schedule and creates or updates hosts to match. It runs as you, while your account is unlocked.

Every node of a cluster sees the whole cluster, so you can turn on sync for more than one node. Termix knows they are
in the same cluster and keeps one host per guest. When a guest moves to another node, its host is updated, not copied.
A guest you moved to a folder of your own, or put under a host that is not a node, stays there. With nesting on, a
guest moves to the host of its new node, or back to the folder when that node is not one of your hosts. Turning nesting
off moves the guests sync nested back to the folder and leaves the ones you nested yourself.

Sync also links a guest to a host you made before when that host is the only one with the guest's address. From then
on sync only updates that host's address and tags.

## Proxmox Stats

Turn on Enable Proxmox Stats on the node and pick Proxmox Stats from its menu. The tab shows:

- Node CPU, memory, disk, network, uptime and PVE version.
- Every guest with its state and use. Filter by VM or LXC and search.
- Storage pools.
- Cluster health and quorum.

Poll interval sets how often it refreshes, 15 seconds or more. If the node name isn't the same as its hostname, set Node name override.

## Proxmox nodes card

Add the Proxmox nodes card in the dashboard's edit mode. It shows CPU, memory, disk and running guests for every node with Proxmox Stats on, and only collects them while the card is on screen. Click a node to open its stats.

## Consoles

In Proxmox Stats, open Guests. Every running guest has a console button:

- VMs open their screen with noVNC, like the console in the Proxmox web UI. Use Ctrl+Alt+Del and Full screen at the top.
- VMs also have a serial console button. It needs a serial port on the VM (Hardware, Add, Serial Port) and a guest that uses it, like `console=ttyS0` on Linux.
- Containers open a root shell inside the container, like `pct enter`.

Consoles work for guests that have no network or SSH, because they go through the Proxmox node. A guest on another node of the cluster is reached with the cluster's own SSH between nodes.

Opening a console needs the Proxmox guests permission and edit access to the node's host. The node's SSH login must be root, have passwordless sudo, or have a saved sudo password. With a saved sudo password a text console can't follow window resizes.

## Create and clone

New guest in the Guests list creates a VM or a container. Pick the node, a name, the ID (the next free one is filled in), CPU, memory, a disk storage and size, and the network bridge. A VM can boot from an ISO on the node's storage. A container needs a template; download one in Proxmox under the storage, CT Templates. Add an SSH public key so you can log in, or set a root password from the console with `passwd`.

The clone button copies a guest. A full clone copies every disk. A linked clone is faster, but Proxmox only allows it from a template. Pick a target node to clone onto another node.

Create and clone are also Operations Center and Automations actions, and wait for the Proxmox task to finish.

## Actions and snapshots

With Proxmox on for the node, Operations Center and Automations can list guests, start, shut down, reboot and stop them, and work with snapshots:

- List guest snapshots, for every guest or one guest ID.
- Take snapshot. Leave the name empty to get a dated one like `termix-20261119-153000`. The result carries the name, so a later step can roll back to it.
- Roll back to snapshot and Delete snapshot. Both are destructive, so approval rules apply.

A snapshot action waits for the Proxmox task to finish, so the next step only runs once the snapshot exists.

## Troubleshooting

- pvesh was not found: The host isn't a Proxmox node, or the SSH user can't run `pvesh`.
- Guests have no IP: Proxmox only knows a VM's IP when the QEMU guest agent runs in it. Install the agent, or set the address by hand after import.


## Reference {#reference}

### Settings

#### Host

Set per host in the host editor, on the plugin's tab. Host defaults can set them for many hosts at once.

| Setting | Type | Default | What it does |
| --- | --- | --- | --- |
| Alert on guest and node changes | boolean | `false` | Send an alert when a guest that was running stops, or a node goes offline. |

### Permissions

Give these to roles in **Settings**, **Roles**.

| Permission | Who has it at first | What it allows |
| --- | --- | --- |
| `proxmox.guests` | admin, user | Start, stop and reboot VMs and containers on Proxmox nodes you can edit. |

### Actions

Run these from Operations Center, Automations, the CLI (`termix ops`), the phone app or the API. See [actions](/develop/operations).

| Action | Runs on | Risk | Inputs |
| --- | --- | --- | --- |
| `proxmox.list-guests`<br />List Proxmox guests | A host | Read only |  |
| `proxmox.start-guest`<br />Start guest | One item on a host | Changes |  |
| `proxmox.shutdown-guest`<br />Shut down guest | One item on a host | Destructive |  |
| `proxmox.reboot-guest`<br />Reboot guest | One item on a host | Destructive |  |
| `proxmox.stop-guest`<br />Force stop guest | One item on a host | Destructive |  |
| `proxmox.list-snapshots`<br />List guest snapshots | A host | Read only | `vmid` |
| `proxmox.create-snapshot`<br />Take snapshot | One item on a host | Changes | `name`, `description`, `vmstate` |
| `proxmox.rollback-snapshot`<br />Roll back to snapshot | One item on a host | Destructive |  |
| `proxmox.delete-snapshot`<br />Delete snapshot | One item on a host | Destructive |  |
| `proxmox.create-vm`<br />Create VM | A host | Changes | `name`, `node`, `vmid`, `cores`, `memoryMiB`, `diskGiB`, `storage`, `bridge`, `start`, `iso` |
| `proxmox.create-ct`<br />Create container | A host | Changes | `hostname`, `template`, `node`, `vmid`, `cores`, `memoryMiB`, `diskGiB`, `storage`, `bridge`, `start`, `unprivileged`, `sshKey` |
| `proxmox.clone-guest`<br />Clone guest | One item on a host | Changes | `name`, `newid`, `full`, `target`, `storage` |

### Capabilities

What the plugin's code is allowed to do. Termix shows this list before you install it. See [capabilities](/develop/reference/capabilities) for all of them.

| Capability | Risk | What it means |
| --- | --- | --- |
| `credentials:read` | Critical | See your passwords and keys. It can read the stored secret for any host you can reach. |
| `ssh:connect` | High | Run commands on your servers. Any command, on hosts you connect it to, with your access. |
| `users:impersonate` | High | Act as other users. Runs background work with another user's access, such as scheduled jobs. Every use is written to the audit log. |
| `hosts:write` | Medium | Create and change hosts. It can add hosts and edit the ones you already have. |
| `credentials:use` | Medium | Connect to your servers. It cannot see your passwords or keys. |
| `network:serve` | Medium | Accept connections. It opens a port on the Termix server. |
| `notify:send` | Medium | Send alerts. To you or other users, and through the channels they set up. |
| `operations:provide` | Medium | Offer actions. Its actions can be run from Automations, the CLI, the phone app and other places, by people allowed to use them. |
| `hosts:read` | Low | See your host list. Names and addresses for hosts you can already see. |
| `db:own` | Low | Store its own data. Kept in its own tables, separate from other plugins. |
| `ui:surface` | Low | Add its own screens. Tabs, panels and settings you can hide later. |
| `kv:own` | Low | Remember small settings. Kept separate from other plugins. |

### API

The plugin's HTTP routes are in the [API reference](/api/proxmox/proxmox-api).

### Platforms

Linux, Windows, macOS


## Changelog {#changelog}

### 1.5.0

#### Added

- Nest guests under their node: import and Auto sync put each guest under the host of the node it runs on and move it when it migrates

### 1.4.1

#### Added

- Discovered guests link to hosts you already have with the same address or name, instead of making a copy

#### Fixed

- Avoid rewriting hosts during Proxmox auto-sync when discovery finds no changes
- Let guest consoles fill the available height

### 1.4.0

#### Added

- Snapshot actions for guests: list, take, roll back and delete, so Operations Center and Automations can take a snapshot before an update
- A console for every running guest from the Guests list: the VM's screen with noVNC, a VM serial console, or a container shell. Works for guests with no network or SSH, and for guests on other nodes of the cluster
- Create VMs and containers from the Guests list, with the node's storages, ISO images, templates and bridges to pick from
- Clone a guest, as a full or linked clone and to another node
- VMs and containers show under their Proxmox host in layouts with a host tree, like Host Layout, and open in its Guests list

#### Fixed

- Import from Proxmox in the hosts Import / Export menu showed "Something went wrong" instead of opening

### 1.3.1

#### Changed

- Runs in its own process on Termix 26.11.2 and later, with no access to the server beyond what Termix allows it
- Other plugins can add their own settings to the Proxmox host settings, drawn in their own frames (needs Termix 26.11.2)
- Its process stops when it has nothing to watch or run, and Termix starts it again when there is work, which saves memory on Termix 26.11.2 and later
- Form fields use the same background as the rest of Termix

#### Fixed

- Auto sync on several nodes of one cluster no longer creates the same guest twice when the nodes sync at the same time
- Stopping the stats view checks that you can see the host and only stops your own view
- Discovering guests on a host you can't reach answers not found, and server errors no longer show their details

### 1.3.0

#### Added

- Start, shut down, reboot and stop VMs and containers through Termix actions, list guests across clusters and see running guests as a status tile
- Permission Manage Proxmox guests

#### Changed

- Needs Termix 26.11.1 or newer
- The overview uses the Termix tile look, with tiles edge to edge and lines between them instead of separate cards
- Toolbars, loading screens, back buttons and Save bars match the rest of Termix

#### Fixed

- The Discover button is as tall as the node picker next to it

### 1.2.1

#### Fixed

- Switching browser tabs no longer shows the connection screen on Proxmox stats. A quick switch keeps the session, and after a longer one the stats stay up while they reconnect, unless the reconnect fails

### 1.2.0

#### Added

- Cluster aware sync: nodes of the same cluster share one host per guest, so sync can run on every node
- Imported guests go in a folder named after the cluster, with a Folder for guests setting and an optional folder per node

#### Fixed

- Auto Sync no longer makes duplicate guests when a linked desktop and the server both sync the same Proxmox host. Delete the duplicates once and they stay gone
- Discovery uses an IP in your Preferred IP ranges for a container with more than one network card, also when that card gets its address from DHCP
- The Proxmox view no longer fails and retries on the first connect after a restart

### 1.1.0

#### Added

- Proxmox nodes dashboard card: CPU, memory, disk and running guests for every node with Proxmox Stats on

### 1.0.2

#### Changed

- The plugin name and description show in your language

### 1.0.1

#### Fixed

- Stats, guests and discovery work when the SSH user is not root, using sudo with the saved sudo password or passwordless sudo

### 1.0.0

#### Added

- First release
- Find and import VMs and LXC containers from a node
- Keep imported hosts in sync on a schedule
- Set up Windows guests for RDP and turn on Docker for guests by name
- Node, guest, storage and cluster stats in their own tab
