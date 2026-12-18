---
title: "Process Manager"
sidebar_label: "Overview"
sidebar_position: 0
slug: "/process-manager"
description: "See and control running processes, pm2 and supervisor apps on your hosts, read their logs and get alerts when they fail."
hide_title: true
custom_edit_url: null
plugin_id: "process-manager"
plugin_version: "1.1.0"
plugin_latest: true
---
Process Manager shows and controls what runs on a Linux host over SSH. Each host gets its own tab with its processes, its pm2 and supervisor apps, their logs and watches that alert you.

## Set up a host

1. Open the host in Manage and turn on the Process Manager setting.
2. Open the host menu and choose Processes.

Your own processes need no extra rights. Other users' processes, supervisor and the system journal need a root login, passwordless sudo or the host's saved Sudo Password. The host needs the procps version of `ps`, which most Linux systems have.

## Processes

The list refreshes every 5 seconds. Sort it, filter it by name, user or pid, or switch to the tree view. Press a process to see its command line, working directory, service, memory, listening ports, environment variable names and the files it writes.

From the detail you can:

- Send a signal: TERM, KILL, HUP, INT, STOP, CONT, USR1 or USR2. TERM and KILL ask first.
- Change its priority (nice). Values below 0 need root.
- Read its logs.

Signals check that the pid still runs the same program before they are sent, so a reused pid is never hit by mistake. Environment variable values are never shown.

## Apps

Process Manager reads pm2 and supervisor if they are installed. For each app you can start, stop, restart, reload (pm2) or clear its logs. pm2 apps can also be deleted. Supervisor has a Reread config button that runs `supervisorctl reread` and `update`.

pm2 runs per user. By default Process Manager uses the login user's pm2. To use another user's, set Run pm2 as in the host settings. This needs root or sudo.

## Logs

Pick a source and press Open:

- Service journal: the systemd journal of a service, such as `nginx.service`.
- Pid journal: everything the journal has for one process id.
- pm2 app: the output and error logs of an app.
- Supervisor process: stdout or stderr of a process.
- Open files: from a process's detail, any regular file it has open for writing. This needs edit access to the host, because it can show any file a process writes.

Press Follow to stream new lines. Filter the lines, pause, clear or download them. The browser keeps the last 5000 lines.

## Watches

A watch alerts you when something is wrong. Add one in the Watches view, from the bell next to an app, or from the plus next to a process.

- Goes down: no matching process, or the app is not online. Process watches match the program name or part of its command line.
- Restarts too often (pm2): more restarts than your limit in 10 minutes.
- CPU above: percent. For a process watch it adds up all matching processes.
- Memory above: percent for processes, MB for apps.

Alerts go to your notification channels and also fire an event that Automations can use. An app watch set to Restart it for me restarts the app when it goes down, at most three times an hour. Watches check every 30 seconds as the user who made them. A watch does nothing about something that is already broken when Termix starts.

## Side panel

On a terminal tab, the Processes panel shows the host's busiest processes beside the terminal and the journal of the one you pick. Turn it off per host with Show the side panel.

## In Host Metrics

With [Host Metrics](/guide/stats) installed, Process Manager fills its Processes card.

## Operations, Automations and the CLI

Process Manager declares its actions, status tiles and events, so they show up everywhere Termix lists actions:

- Operations Center: a host page tile, status tiles, and the Processes and Apps tables.
- Automations: use any action as a step, or react to the process down, app down and restart loop events.
- The assistant and MCP: read processes and logs and propose a signal or restart.
- The CLI: `termix ops list` and `termix ops run process-manager.app-restart`.

Killing a process and deleting a pm2 app are destructive and need a confirm.

## Mobile

The phone app shows the Processes tab through the plugin's web view.

## Limits

- Process Manager reads `ps`, so it does not show Windows or macOS hosts.
- Containers are not covered. The [Docker](/guide/docker) plugin manages them.
- systemd units are managed by the [Services](/plugins/service-manager) plugin. A process's detail names its service and reads its journal.
- CPU and memory limits for a watch use the numbers `ps` and pm2 report, which can differ from other tools.


## Reference {#reference}

### Settings

#### User

Each person sets these for themselves in **Settings**.

| Setting | Type | Default | What it does |
| --- | --- | --- | --- |
| Open the Processes panel with terminals | boolean | `false` | Open the panel by itself on hosts that have it. |
| Panel side | select | `"right"` | Where the Processes panel opens beside a terminal. |
| Panel size | number | `360` | Width or height of the panel in pixels. |
| Show the edge button | boolean | `true` | Show a small button on the edge of the terminal to open the panel. |

#### Host

Set per host in the host editor, on the plugin's tab. Host defaults can set them for many hosts at once.

| Setting | Type | Default | What it does |
| --- | --- | --- | --- |
| Process Manager | boolean | `false` | Show this host's processes, pm2 and supervisor apps and logs. |
| Use sudo | boolean | `true` | Use root or sudo when the login user is not root. Needed to see and stop other users' processes. |
| Read only | boolean | `false` | Look but don't change anything. |
| Run pm2 as | string |  | The user that owns the pm2 apps. Leave empty for the login user. Needs root or sudo. |
| Show the side panel | boolean | `true` | Offer the Processes panel beside terminals on this host. |

### Permissions

Give these to roles in **Settings**, **Roles**.

| Permission | Who has it at first | What it allows |
| --- | --- | --- |
| `process-manager.use` | admin, user | See processes and logs on hosts you can reach. Changing things also needs edit access to the host. |

### Actions

Run these from Operations Center, Automations, the CLI (`termix ops`), the phone app or the API. See [actions](/develop/operations).

| Action | Runs on | Risk | Inputs |
| --- | --- | --- | --- |
| `process-manager.list-processes`<br />List processes | A host | Read only |  |
| `process-manager.list-apps`<br />List pm2 and supervisor apps | A host | Read only |  |
| `process-manager.signal-process`<br />Send a signal | One item on a host | Changes | `signal`, `expectedCommand` |
| `process-manager.kill-process`<br />Kill process | One item on a host | Destructive | `expectedCommand` |
| `process-manager.renice`<br />Change priority | One item on a host | Changes | `nice`, `expectedCommand` |
| `process-manager.app-start`<br />Start app | One item on a host | Changes |  |
| `process-manager.app-stop`<br />Stop app | One item on a host | Changes |  |
| `process-manager.app-restart`<br />Restart app | One item on a host | Changes |  |
| `process-manager.app-reload`<br />Reload app | One item on a host | Changes |  |
| `process-manager.app-delete`<br />Delete app | One item on a host | Destructive |  |
| `process-manager.app-flush-logs`<br />Clear app logs | One item on a host | Changes |  |
| `process-manager.tail-logs`<br />Read logs | A host | Read only | `source`, `target`, `fd`, `stream`, `lines`, `grep` |
| `process-manager.add-watch`<br />Add a watch | A host | Changes | `kind`, `target`, `rule`, `threshold`, `autoRestart` |
| `process-manager.remove-watch`<br />Remove a watch | A host | Changes | `id` |
| `process-manager.read-zombies`<br />Zombie processes | A host | Read only |  |
| `process-manager.read-busy`<br />Busy processes | A host | Read only |  |
| `process-manager.read-top-cpu`<br />Busiest process | A host | Read only |  |
| `process-manager.read-top-processes`<br />Top processes | A host | Read only |  |
| `process-manager.read-apps-down`<br />Apps down | A host | Read only |  |
| `process-manager.read-managers`<br />Process managers | A host | Read only |  |

### Events

Automations can start when one of these happens.

| Event | What it means |
| --- | --- |
| `process-manager.process-down` | A watched process is down |
| `process-manager.app-crashed` | A watched app is down |
| `process-manager.restart-loop` | An app keeps restarting |

### Capabilities

What the plugin's code is allowed to do. Termix shows this list before you install it. See [capabilities](/develop/reference/capabilities) for all of them.

| Capability | Risk | What it means |
| --- | --- | --- |
| `credentials:read` | Critical | See your passwords and keys. It can read the stored secret for any host you can reach. |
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

The plugin's HTTP routes are in the [API reference](/api/process-manager/process-manager-api).

### Platforms

Linux, Windows, macOS


## Changelog {#changelog}

### 1.1.0

#### Changed

- Runs in its own process on Termix 26.11.2 and later, with no access to the server beyond what Termix allows it
- Its process stops when it has nothing to watch or run, and Termix starts it again when there is work, which saves memory on Termix 26.11.2 and later

### 1.0.0

#### Added

- A live process list with a tree, sorting and a detail view
- Send signals and change the priority of a process
- Manage pm2 and supervisor apps
- Read and follow logs from services, apps and open files
- Watches that alert on a process or app going down, restarting too often or using too much CPU or memory
- Restart a failed app automatically, up to three times an hour
- Actions, status tiles and events for Operations, Automations, the assistant and the CLI
- A Processes card in Host Metrics, a side panel on terminals and a dashboard card
- A tile on the Operations Center host page

#### Changed

- Needs Termix 26.11.1 or newer
