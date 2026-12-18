---
title: "Services"
sidebar_label: "Overview"
sidebar_position: 0
slug: "/service-manager"
description: "Manage services, timers and logs on your hosts over SSH."
hide_title: true
custom_edit_url: null
plugin_id: "service-manager"
plugin_version: "1.1.3"
plugin_latest: true
---
Services lets you manage the services on your hosts from Termix. Start, stop and restart them, see why one failed, edit its unit file, check timers and read the logs, all from one tab.

It talks to your hosts over SSH, the same way the terminal does. Nothing is installed on the host.

## Set up a host

1. Open the host in Manage and turn on Services.
2. Save. Open the host's menu and pick Services.
3. To make changes, the SSH user must be root or have passwordless sudo. Check by running `sudo -n true` in a terminal on the host. Without it you can still look at services and logs the login user can read.

## What you can do

- Services: See every service with its state and whether it starts at boot. Filter by running, failed, stopped or start at boot, or switch to sockets, timers, targets, paths and mounts. Start, stop and restart from the list.
- Unit details: Open a unit to see its main PID, memory, CPU time, tasks, restarts, files and what it depends on, plus `systemctl status` and its recent log with a Follow button for live lines.
- Actions: Start, stop, restart, reload, start at boot or not, mask, unmask, clear a failed state and revert local changes.
- Edit unit: Change a unit with an override (a drop-in that keeps the package's file) or edit the full file. Check runs `systemd-analyze verify` first. Save checks again, keeps a `.termix.bak` copy and reloads systemd. Units in `/etc/systemd/system` can be deleted.
- New service: Fill in a name and a command, and Termix writes the unit, checks it, and starts it. Turn on Run on a schedule to make a timer instead.
- Timers: See every timer with its schedule, the last and next run and the service it starts. Run it now, or turn it on or off.
- Journal: Read the journal by unit, priority, time, boot and text, or show only kernel messages. Follow streams new lines live. Download what you see as a text file. Free space removes journal files older than 4 weeks.
- Log files: Browse the files in `/var/log`, search a file, follow it live and download it. Compressed old copies can be read too.
- Alerts: Press the bell on a service to get an alert when it fails or stops, and another when it runs again. Alerts go to your Alerts inbox and channels, like other Termix alerts.
- Terminal panel: Open the services panel beside an SSH terminal to start, stop and restart services and see a service's log while you work.

## On the dashboard

Add the Watched services card in the dashboard's edit mode. It lists every service you watch with the bell, on every host, down ones first. Click one to open that host's Services tab.

## In Host Metrics

With [Host Metrics](/guide/stats) on, this plugin fills its Services, Timers and Log Viewer cards. Turn on Services for the host first.

## Host settings

- Use sudo: Runs changes and protected reads with passwordless sudo when the login is not root. On by default.
- Read only: Lets people look at services and logs, but blocks every change.
- Log folders: The folders Log files may read, separated by commas. `/var/log` by default. Files outside them, or links that point outside them, are refused.
- Panel beside the terminal: Offers the services panel next to this host's terminal.

## Who can do what

Anyone with the Use Services permission and connect access to a host can look at its services and logs and set alerts for themselves. Changing anything needs edit access to the host. Every change is written to the audit log.

## OpenRC

On hosts with OpenRC (like Alpine) you can list services, start, stop and restart them and set them to start at boot. Unit files, timers and the journal need systemd. Log files work everywhere.

## Limits

- Linux hosts only.
- System services only. User services (`systemctl --user`) are not shown.
- Downloads give the last 4 MB of a file.
- Alerts check watched services every 30 seconds while Termix is running.


## Reference {#reference}

### Settings

#### User

Each person sets these for themselves in **Settings**.

| Setting | Type | Default | What it does |
| --- | --- | --- | --- |
| Open the services panel with a terminal | boolean | `false` | Show the services panel when a terminal opens on a host that has it. |
| Services panel side | select | `"right"` | Where the panel sits next to the terminal. |
| Services panel size | number | `360` | Width, or height at the bottom, in pixels. |
| Services panel edge button | boolean | `true` | Show a small button on the terminal edge to open the panel. |

#### Host

Set per host in the host editor, on the plugin's tab. Host defaults can set them for many hosts at once.

| Setting | Type | Default | What it does |
| --- | --- | --- | --- |
| Services | boolean | `false` | Show the Services tab for this host to manage systemd services, timers and logs. |
| Use sudo | boolean | `true` | Run changes and protected reads with passwordless sudo when the login is not root. |
| Read only | boolean | `false` | Allow reading services and logs, but block every change from Termix. |
| Log folders | string | `"/var/log"` | Folders the Log files view may read, separated by commas. |
| Panel beside the terminal | boolean | `true` | Offer a services panel next to this host's SSH terminal. |

### Permissions

Give these to roles in **Settings**, **Roles**.

| Permission | Who has it at first | What it allows |
| --- | --- | --- |
| `service-manager.use` | admin, user | Open the Services tab on hosts you can reach. Changes also need edit access to the host. |

### Actions

Run these from Operations Center, Automations, the CLI (`termix ops`), the phone app or the API. See [actions](/develop/operations).

| Action | Runs on | Risk | Inputs |
| --- | --- | --- | --- |
| `service-manager.list-services`<br />List services | A host | Read only |  |
| `service-manager.failed-units`<br />Failed services | A host | Read only |  |
| `service-manager.start`<br />Start service | One item on a host | Changes |  |
| `service-manager.stop`<br />Stop service | One item on a host | Changes |  |
| `service-manager.restart`<br />Restart service | One item on a host | Changes |  |
| `service-manager.reload`<br />Reload service | One item on a host | Changes |  |
| `service-manager.enable`<br />Start at boot | One item on a host | Changes |  |
| `service-manager.disable`<br />Do not start at boot | One item on a host | Changes |  |
| `service-manager.enable-now`<br />Start now and at boot | One item on a host | Changes |  |
| `service-manager.disable-now`<br />Stop now and at boot | One item on a host | Changes |  |
| `service-manager.mask`<br />Mask service | One item on a host | Destructive |  |
| `service-manager.unmask`<br />Unmask service | One item on a host | Changes |  |
| `service-manager.reset-failed`<br />Clear failed state | One item on a host | Changes |  |
| `service-manager.revert`<br />Revert to the packaged unit | One item on a host | Destructive |  |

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
| `ui:surface` | Low | Add its own screens. Tabs, panels and settings you can hide later. |

### API

The plugin's HTTP routes are in the [API reference](/api/service-manager/services-api).

### Platforms

Linux, Windows, macOS


## Changelog {#changelog}

### 1.1.3

#### Changed

- Runs in its own process on Termix 26.11.2 and later, with no access to the server beyond what Termix allows it
- Its process stops when it has nothing to watch or run, and Termix starts it again when there is work, which saves memory on Termix 26.11.2 and later

#### Fixed

- Unit editor Verify button now matches the Save button size

### 1.1.2

#### Added

- Services, Timers and Logs cards in Host Metrics, which replace the cards it used to ship
- Start, stop, restart and the other service actions work from Automations, Fleets, the CLI, the phone app and the command palette through Termix actions
- Failed services show as a status tile on the dashboard and host page

#### Changed

- Pages use the Termix tile look, with lines between sections instead of separate boxes
- Toolbars, loading screens, back buttons and Save bars match the rest of Termix

#### Fixed

- Notes at the top of the tab no longer squeeze their text to one word per line
- The services list scrolls with the whole tab, so a note above it no longer shrinks the list on short windows
- The back buttons in the new service form, unit details and unit editor are full size like everywhere else

### 1.1.1

#### Changed

- Needs Termix 26.10.6 or newer

### 1.1.0

#### Added

- Watched services dashboard card: every service you watch, on every host, with whether it is up

### 1.0.0

#### Added

- A Services tab for each host to manage systemd services over SSH
- Start, stop, restart, reload, enable, disable, mask and revert units
- Unit details with memory, CPU, tasks, restarts, files and recent logs
- Unit file and override editor, checked with systemd-analyze before saving
- A form to create a new service or a scheduled job with a timer
- Timers with the last and next run, run now and turn on or off
- A journal viewer with filters, live follow and download
- Log files from /var/log with search, live follow and download
- Alerts when a watched service fails or stops, and when it runs again
- A services panel beside the SSH terminal
- Basic OpenRC support
