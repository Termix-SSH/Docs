---
title: "Session Recording"
sidebar_label: "Overview"
sidebar_position: 0
slug: "/session-recording"
description: "Record terminal and remote desktop sessions, watch them live, and keep an audited, encrypted record of who did what."
hide_title: true
custom_edit_url: null
plugin_id: "session-recording"
plugin_version: "1.2.1"
plugin_latest: true
---
Session Recording saves what happens in your sessions so you can watch them back later: SSH terminals as text, and RDP, VNC and Telnet sessions as video. Use it for audits, for training, or to see what you ran last week.

For teams that need an audit trail it can also make recording required, encrypt recordings, show auditors every session live or recorded, log who opened each one, and alert on risky commands. Together with [Privileged Access](/plugins/privileged-access), which asks for approval before anyone connects to a privileged host, it covers what a PAM tool does.

## Turn it on for a host

Open the host in Manage and turn on Enable session recording in its Session Recording section. Every session on that host is recorded from then on. A Recording badge shows in the terminal while it is.

For RDP, VNC and Telnet, [Remote Desktop](/guide/remote-desktop#recording) needs its recording paths set up too.

## Make recording required

Admins set Require recording in Settings, Session Recording:

- Off: each host's own switch decides.
- On privileged hosts: every host Privileged Access marks as privileged is recorded, whatever its switch says.
- On every host: every session is recorded.

A required recording can't be stopped from the Remote Desktop toolbar, always keeps the whole screen and keys, and VNC sessions use the built-in engine so they can be recorded.

## Watch them

Open Session Logs from the sidebar. Recordings are listed with the host, start time, duration and size. Filter by host and search.

Open one to play it back. Drag the timeline, pause, and change the speed. Terminal recordings can be copied or downloaded as a file or as plain text.

You only see your own recordings, unless you are an auditor.

## Timestamps in text downloads

Turn on Timestamps in text downloads in a host's Session Recording settings to put a time in front of each line when you use Download as text on its SSH recordings. Each line gets the UTC time its first character was printed, to the millisecond. Colors and other terminal codes are left out, and a line redrawn in place, like a progress bar, shows only its last state. It also works for recordings made before you turned it on. Older plain text logs have no timing and download as plain text.

```text
[2026-11-06T12:00:00.123Z] hello
[2026-11-06T12:00:01.123Z] 100%
```

## Encryption and changes

New recordings are encrypted on disk with their own key, which is sealed with the server's encryption key. Turn this off with Encrypt recordings in Settings, Session Recording. Recordings made before stay as they are and still play.

Each recording keeps a fingerprint (SHA-256) from when it ended. Press Check for changes in the player to compare. If the file was changed, auditors get a critical alert.

## Auditors

The `session-recording.audit` permission (admins at first) makes someone an auditor. Auditors get three more tabs in Session Logs:

- All users: everyone's recordings. The player shows its access history: who watched, downloaded or checked it, when, and from which address. Auditors can put a recording on hold, which keeps it from retention and from being deleted.
- Live: every open SSH and remote desktop session. Watch one read only, or end it. Watching needs `ssh-terminal.monitor` for SSH and `remote-desktop.monitor` for remote desktop, both admin at first. A watcher can never type into the session.
- Rules: see the next section. Needs `session-recording.rules`.

Every view, download, check, hold, live watch and end goes to the Termix audit log, so [Audit Tools](/plugins/audit-tools) can send it to your SIEM or ticket system. Set Alert when a recording is opened to also alert auditors through [Alerts](/guide/alerts), for every access or only when someone opens another person's session.

## Command alert rules

A rule looks at each line typed in an SSH session, or each line the host prints, and matches plain text or a regular expression. On a match it:

- marks the time in the recording, shown under the player and as an alert count in the list
- alerts auditors, at the level you chose
- sends the `session-recording.alert` Termix event, so an automation or the AI assistant can react
- ends the session, when the rule says so

Termix adds a few starter rules turned off, such as deleting the root folder, piping a download into a shell and clearing shell history. Turn on the ones you want. A rule can apply to every host or only to privileged ones. Remote desktop sessions have no text, so rules only cover SSH.

## On the dashboard

Add the Recent recordings card in the dashboard's edit mode. Click a recording to open it in Session Logs.

## How long they are kept

Recordings are deleted after 30 days. Admins change it with Retention (days) in Settings, Session Recording. Old ones are cleaned up at start and once a day. Recordings on hold are kept.

Recordings are files in the data folder, `plugin-data/session-recording`. Long recordings of busy sessions use disk, so pick a retention that fits.

A recording stays when its user is deleted, since it is a record of what happened on the host. For the same reason only admins can delete a recording by hand, and never one on hold.

Who can watch their own recordings is set by the `session-recording.view` permission. Admins and users have it at first.


## Reference {#reference}

### Settings

#### Admin

Set by an admin in **Settings**, under the plugin's name. It applies to everyone.

| Setting | Type | Default | What it does |
| --- | --- | --- | --- |
| Retention (days) | number | `30` | How long a session recording is kept before it is deleted automatically. |
| Require recording | select | `"off"` | Record every session even when a host has recording turned off. Users can't stop a required recording. |
| Encrypt recordings | boolean | `true` | Encrypt new recordings on disk. Recordings made before stay as they are. |
| Alert when a recording is opened | select | `"off"` | Send an alert to auditors when someone watches, downloads or live watches a session. |

#### User

Each person sets these for themselves in **Settings**.

| Setting | Type | Default | What it does |
| --- | --- | --- | --- |
| Always show buttons | boolean | `false` | Keep the view, download and delete buttons under each log visible. Turn off to show them only on hover. |

#### Host

Set per host in the host editor, on the plugin's tab. Host defaults can set them for many hosts at once.

| Setting | Type | Default | What it does |
| --- | --- | --- | --- |
| Enable session recording | boolean | `false` | Record terminal output for this host so you can play it back or download it later. |
| Timestamps in text downloads | boolean | `false` | Download as text puts the time each line was printed at its start, in UTC. Recordings and playback stay the same. |

### Permissions

Give these to roles in **Settings**, **Roles**.

| Permission | Who has it at first | What it allows |
| --- | --- | --- |
| `session-recording.view` | admin, user | See and play back your own session recordings. |
| `session-recording.audit` | admin | See and play back everyone's recordings, see who opened each one, put recordings on hold and watch or end live sessions. |
| `session-recording.rules` | admin | Add and change the rules that alert on, or end, a session when a command matches. |

### Actions

Run these from Operations Center, Automations, the CLI (`termix ops`), the phone app or the API. See [actions](/develop/operations).

| Action | Runs on | Risk | Inputs |
| --- | --- | --- | --- |
| `session-recording.list`<br />Session recordings | A host | Read only |  |
| `session-recording.usage`<br />Recording storage | A host | Read only |  |
| `session-recording.verify`<br />Check a recording for changes | One item on a host | Read only |  |

### Events

Automations can start when one of these happens.

| Event | What it means |
| --- | --- |
| `session-recording.alert` | A command alert rule matched |

### Capabilities

What the plugin's code is allowed to do. Termix shows this list before you install it. See [capabilities](/develop/reference/capabilities) for all of them.

| Capability | Risk | What it means |
| --- | --- | --- |
| `db:core-refs` | High | Read core account tables. Can query users, roles and hosts directly from the database. |
| `network:serve` | Medium | Accept connections. It opens a port on the Termix server. |
| `events:core` | Medium | Watch everything happening. Including activity from other users, not just yours. |
| `operations:provide` | Medium | Offer actions. Its actions can be run from Automations, the CLI, the phone app and other places, by people allowed to use them. |
| `notify:send` | Medium | Send alerts. To you or other users, and through the channels they set up. |
| `hosts:read` | Low | See your host list. Names and addresses for hosts you can already see. |
| `db:own` | Low | Store its own data. Kept in its own tables, separate from other plugins. |
| `files:own` | Low | Store its own files. In its own folder on disk, separate from other plugins. |
| `ui:surface` | Low | Add its own screens. Tabs, panels and settings you can hide later. |
| `secrets:own` | Low | Store its own secrets. Encrypted by Termix. The plugin never holds the key. |
| `kv:own` | Low | Remember small settings. Kept separate from other plugins. |

### Services

Services are how plugins call each other. Plugin authors can use these.

| Provides | Version | Permission |
| --- | --- | --- |
| `recordings.writer` | 1.2.0 | `session-recording.view` |

| Uses | Version | Optional |
| --- | --- | --- |
| `sessions.live` | ^1.0.0 | yes |
| `privileged-access.hosts` | ^1.0.0 | yes |

### API

The plugin's HTTP routes are in the [API reference](/api/session-recording/session-recording-api).

### Platforms

Linux, Windows, macOS


## Changelog {#changelog}

### 1.2.1

#### Changed

- Runs in its own process on Termix 26.11.2 and later, with no access to the server beyond what Termix allows it
- Remote desktop recordings play in Remote Desktop's own frame (needs Termix 26.11.2)
- The settings button in the Session Logs panel opens the Session Recording page in Settings

#### Fixed

- The API docs list the path parameters and answers of every route

### 1.2.0

#### Added

- List a host's recordings through Termix actions, so they show on the host page
- Recording storage tile and a recordings list on the host page, open to the assistant and MCP
- Admins can make recording required on every host or only on privileged ones. Users can't stop a required recording
- New recordings are encrypted on disk, and each one keeps a fingerprint you can check for changes
- Auditors, with the new Audit every session permission, see everyone's recordings and who opened each one
- Every time a recording is watched or downloaded it goes to the audit log, and auditors can get an alert
- Put a recording on hold so it is never deleted
- Live tab: auditors see every open SSH and remote desktop session, watch it read only and end it
- Rules tab: alert auditors, or end the session, when a typed or printed line matches a rule. Starter rules come turned off
- A host setting to put the time in front of each line of a text download

#### Changed

- Needs Termix 26.11.1 or newer
- Settings use the Termix tile look
- Admins can delete any recording, not only their own
- Toolbars, loading screens, back buttons and Save bars match the rest of Termix

### 1.1.1

#### Fixed

- RDP, VNC and Telnet recordings play instead of showing a black screen
- Remote desktop recordings fit the panel when you press play

### 1.1.0

#### Added

- Recent recordings dashboard card: your latest recordings, one click to play one

### 1.0.2

#### Changed

- The plugin name and description show in your language

### 1.0.1

#### Fixed

- Recordings broke after upgrading from 2.8 because the old table had no username column

### 1.0.0

#### Added

- First release
- Record SSH, RDP and VNC sessions
- Play recordings back at any speed
- Download a recording as a file or plain text
- Old recordings are removed after a number of days you choose
- Only admins can delete a recording
