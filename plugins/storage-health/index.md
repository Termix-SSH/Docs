---
title: "Storage Health"
sidebar_label: "Overview"
sidebar_position: 0
slug: "/storage-health"
description: "Watch drive and array health over SSH: SMART, NVMe, ZFS, mdadm, btrfs and LVM, with history, alerts and self tests."
hide_title: true
custom_edit_url: null
plugin_id: "storage-health"
plugin_version: "1.1.0"
plugin_latest: true
---
Storage Health shows the health of the drives, pools and arrays on your hosts. It reads SMART and NVMe data, ZFS pools, mdadm arrays, btrfs filesystems and LVM thin pools, keeps a history, and alerts you when something starts to fail.

Termix reads each host over SSH, the same way the terminal does. Nothing is installed by this plugin.

## Set up a host

1. Install the tools you need on the host. `smartmontools` reads SMART for SATA, SAS and NVMe drives. `nvme-cli` is only a fallback for NVMe. ZFS, mdadm, btrfs and LVM need no extra package if you already use them.
2. Open the host in Manage and turn on Storage Health.
3. Make sure the SSH user can run `sudo` without a password, or log in as root. SMART, ZFS and LVM need root to read.
4. Save. Open the host's menu and pick Storage.

Without root, Storage Health still shows what the login user can read, and tells you that some drives may be missing.

## What you see

- Drives: every disk with its health, temperature, wear and power on time. Open one for the SMART attributes, a short or long self test and charts. Drives that are asleep are not woken.
- Pools and arrays: ZFS pools, mdadm arrays, btrfs filesystems and LVM thin pools. Start or stop a scrub from here. For an mdadm array this runs a check.
- Events: every problem found and cleared, self tests and scrubs, newest first. The last 300 are kept per host.
- Settings: alerts, how often to read, and the heat, wear and thin pool limits.

Termix reads each host every 15 minutes by default. History keeps 24 hours as read and 30 days as hourly averages.

## Alerts

Alerts go to the user who first opened the host's Storage tab, through the Alerts plugin and the channels they set up. You get one alert when a problem starts, and a note when a critical one clears.

Termix alerts for a failed SMART check, SMART warnings (bad or pending sectors, media errors, low spare blocks), an NVMe critical warning, heat, wear, a pool that is not online, pool or btrfs errors, a degraded array, a thin pool that is filling up, and a host that cannot be read three times in a row. A rebuild is logged but does not alert.

## Self tests and scrubs

Self tests and scrubs need edit access to the host, the Run tests and scrubs permission, and a host that is not set to read only. A scrub reads every block and can slow the disks for hours, so Termix asks first.

## Host settings

- Storage Health: turns the plugin on for the host.
- Use sudo: run the checks with passwordless sudo. On by default.
- Read only: blocks self tests and scrubs from Termix.

## Permissions

- Use Storage Health: see health on hosts you can access.
- Run tests and scrubs: start SMART self tests and scrubs.

## Dashboard card and Host Metrics

The Storage health dashboard card lists every watched host, worst first. Host Metrics gets a Storage health manager card when both plugins are on for the host.

## For other plugins

Storage Health sends the events `storage-health.degraded`, `storage-health.recovered`, `storage-health.smart-failing` and `storage-health.raid-degraded` with the host id. Automations can start a flow from them. Other plugins can ask the `storage-health.access` service for the latest status of a host.


## Reference {#reference}

### Settings

#### User

Each person sets these for themselves in **Settings**.

| Setting | Type | Default | What it does |
| --- | --- | --- | --- |
| Open the Storage health panel with terminals | boolean | `false` | Open the panel by itself on hosts that have it. |
| Panel side | select | `"right"` | Where the Storage health panel opens beside a terminal. |
| Panel size | number | `380` | Width or height of the panel in pixels. |
| Show the edge button | boolean | `true` | Show a small button on the edge of the terminal to open the panel. |

#### Host

Set per host in the host editor, on the plugin's tab. Host defaults can set them for many hosts at once.

| Setting | Type | Default | What it does |
| --- | --- | --- | --- |
| Storage Health | boolean | `false` | Watch drives, pools and arrays on this host. |
| Use sudo | boolean | `true` | Run the checks with passwordless sudo. SMART needs root. |
| Read only | boolean | `false` | Block self tests and scrubs from Termix. |
| Show the side panel | boolean | `true` | Offer the Storage health panel beside terminals on this host. |

### Permissions

Give these to roles in **Settings**, **Roles**.

| Permission | Who has it at first | What it allows |
| --- | --- | --- |
| `storage-health.use` | admin, user | See drive and array health on hosts you can access. |
| `storage-health.run-tests` | admin, user | Start SMART self tests and scrubs. Also needs edit access to the host. |

### Actions

Run these from Operations Center, Automations, the CLI (`termix ops`), the phone app or the API. See [actions](/develop/operations).

| Action | Runs on | Risk | Inputs |
| --- | --- | --- | --- |
| `storage-health.devices`<br />Drives | A host | Read only |  |
| `storage-health.pools`<br />Pools and arrays | A host | Read only |  |
| `storage-health.status`<br />Storage health | A host | Read only |  |
| `storage-health.temperature`<br />Hottest drive | A host | Read only |  |
| `storage-health.selftest`<br />SMART self test | A host | Changes | `device`, `action` |
| `storage-health.scrub`<br />Scrub | A host | Changes | `target`, `stop` |

### Events

Automations can start when one of these happens.

| Event | What it means |
| --- | --- |
| `storage-health.degraded` | Storage problem found |
| `storage-health.recovered` | Storage problem cleared |
| `storage-health.smart-failing` | Drive failing its SMART check |
| `storage-health.raid-degraded` | Pool or array degraded |

### Capabilities

What the plugin's code is allowed to do. Termix shows this list before you install it. See [capabilities](/develop/reference/capabilities) for all of them.

| Capability | Risk | What it means |
| --- | --- | --- |
| `ssh:connect` | High | Run commands on your servers. Any command, on hosts you connect it to, with your access. |
| `users:impersonate` | High | Act as other users. Runs background work with another user's access, such as scheduled jobs. Every use is written to the audit log. |
| `credentials:use` | Medium | Connect to your servers. It cannot see your passwords or keys. |
| `network:serve` | Medium | Accept connections. It opens a port on the Termix server. |
| `notify:send` | Medium | Send alerts. To you or other users, and through the channels they set up. |
| `operations:provide` | Medium | Offer actions. Its actions can be run from Automations, the CLI, the phone app and other places, by people allowed to use them. |
| `hosts:read` | Low | See your host list. Names and addresses for hosts you can already see. |
| `db:own` | Low | Store its own data. Kept in its own tables, separate from other plugins. |
| `kv:own` | Low | Remember small settings. Kept separate from other plugins. |
| `files:own` | Low | Store its own files. In its own folder on disk, separate from other plugins. |
| `ui:surface` | Low | Add its own screens. Tabs, panels and settings you can hide later. |

### Services

Services are how plugins call each other. Plugin authors can use these.

| Provides | Version | Permission |
| --- | --- | --- |
| `storage-health.access` | 1.0.0 | `storage-health.use` |

### API

The plugin's HTTP routes are in the [API reference](/api/storage-health/storage-health-api).

### Platforms

Linux, Windows, macOS


## Changelog {#changelog}

### 1.1.0

#### Changed

- Runs in its own process on Termix 26.11.2 and later, with no access to the server beyond what Termix allows it
- Its process stops when it has nothing to watch or run, and Termix starts it again when there is work, which saves memory on Termix 26.11.2 and later

### 1.0.0

#### Added

- A Storage tab for each host that reads drive, pool and array health over SSH
- SMART and NVMe health, temperature, wear, power on time and bad sector counts
- ZFS pools, mdadm arrays, btrfs filesystems and LVM thin pools
- Charts for the last 24 hours, 7 days and 30 days
- A log of problems, self tests and scrubs for every host
- Alerts when a drive fails or has SMART warnings, runs hot or wears out, a pool or array degrades, or a thin pool fills up
- Start and stop SMART self tests and scrubs, with a check before a scrub starts
- Drives, pools and arrays show in the All hosts table, and health and temperature show as status tiles
- Events for Automations and Operations when storage degrades, recovers, a drive fails or an array degrades
- A storage card in Host Metrics and a dashboard card with every watched host, worst first

#### Changed

- Needs Termix 26.11.1 or newer
