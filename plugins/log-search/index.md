---
title: "Log Search"
sidebar_label: "Overview"
sidebar_position: 0
slug: "/log-search"
description: "Search logs from the journal, log files and Docker containers across many hosts at once."
hide_title: true
custom_edit_url: null
plugin_id: "log-search"
plugin_version: "1.3.1"
plugin_latest: true
---
Log Search looks through the logs of many hosts at once. It reads the logs over SSH when you search or follow, so no log lines are copied or stored in Termix.

## Set up

Log Search is on for every host by default. To leave a host out, open it in Manage and turn off the Log Search setting. Then open Logs from the sidebar or the command palette.

The journal, protected log files and some Docker setups need a root login, passwordless sudo or the host's saved Sudo Password. Without one, Log Search reads what the login user can read.

## Search

Type what to look for and press Search. Leave the box empty to read the most recent lines.

- Hosts: all hosts by default. Press the hosts button to pick some.
- Sources: the systemd journal, log files and Docker containers. Turn off the ones you don't need to make the search faster.
- Time range: the last 15 minutes up to the last 7 days.
- Level: all lines, warnings and errors, or errors only.
- Unit, container or file: only look at names that contain this text, like `nginx`.
- Regex: read the search as a regular expression. Plain text is the default and is matched exactly, so characters like `.` and `*` mean themselves.
- Match case: off by default.

Results are merged and shown newest first, up to 500 lines. Matches are marked. A line under the search tells you about hosts that could not be read and why. Use the copy and download buttons to take the results with you.

## Follow live

Press Follow to see new lines as they come in instead of searching back in time. The text, level, name filter, hosts and sources you set apply as you watch, so only matching lines show up, newest first. Pause stops the screen from moving while lines keep coming in, Clear empties it, and Stop ends it.

You can follow up to 10 hosts at once. When lines come in faster than the screen can show, some are skipped and a note says how many. Log files changed in the last day are followed, up to 50 per host, and up to 30 running containers. Following ends when you leave the tab.

## Saved searches

Set up a search and press Save to keep it with a name. Pick it from Saved later to fill in everything again, including its time range. Edit saved changes or deletes it. Each person sees only their own saved searches, up to 50.

### Alerts

Turn on Alert me when it finds lines on a saved search and Termix runs it in the background as you:

- Check every: how often it looks, from every minute to once a day. Each check reads only the lines since the last one.
- Lines needed: how many matching lines a check must find to count.
- Also send to: alert channels that get it besides your own [Alerts](/guide/alerts) rules.

You get one alert when a check finds enough lines, with the first few lines in it, and one more when a later check finds too few again. While it stays over the line, no more alerts are sent. The alerts use the categories `log-search.match` and `log-search.quiet`, so [Automations](/plugins/automations) can act on them too.

## What is searched

- Journal: `journalctl` for the time range. Priorities 0 to 3 count as errors and 4 as warnings.
- Log files: files changed in the time range under `/var/log`, including rotated `.gz`, `.xz`, `.zst` and `.bz2` files. To search other folders, set Log folders in the host settings. Binary files are skipped.
- Docker: running Docker or Podman containers. Stopped containers are not searched.

Files and containers have no fixed level, so Log Search guesses it from words like error, warn and debug in the line. File times are read from the start of each line. A line with no time uses the time its file last changed.

## Limits

- At most 50 hosts per search, 6 at a time.
- At most 7 days back.
- Each file or container gives its newest 1000 lines, and the journal its newest 5000.
- Search text can be 200 characters. Regular expressions with a repeat inside a repeat are refused.

## Permissions

Use Log Search lets a user search. They can only search hosts they can connect to. Admins and users have it by default.

## Assistant, CLI and Operations

Log Search adds a Search logs action. The assistant, the CLI and MCP can use it to search the last 15 minutes up to 7 days across your hosts and read the matching lines. Run a saved log search runs one of your saved searches by name.


## Reference {#reference}

### Settings

#### User

Each person sets these for themselves in **Settings**.

| Setting | Type | Default | What it does |
| --- | --- | --- | --- |
| Open the log panel with terminals | boolean | `false` | Open the panel by itself on hosts that have it. |
| Panel side | select | `"right"` | Where the log panel opens beside a terminal. |
| Panel size | number | `420` | Width or height of the panel in pixels. |
| Show the edge button | boolean | `true` | Show a small button on the edge of the terminal to open the panel. |

#### Host

Set per host in the host editor, on the plugin's tab. Host defaults can set them for many hosts at once.

| Setting | Type | Default | What it does |
| --- | --- | --- | --- |
| Log Search | boolean | `true` | Include this host when searching logs. |
| Use sudo | boolean | `true` | Use root or sudo when the login user is not root. Needed to read the whole journal and protected log files. |
| Log folders | string |  | Folders to search for log files, separated by commas. Leave empty for /var/log. |
| Show the side panel | boolean | `true` | Offer the log search panel beside terminals on this host. |

### Permissions

Give these to roles in **Settings**, **Roles**.

| Permission | Who has it at first | What it allows |
| --- | --- | --- |
| `log-search.use` | admin, user | Search logs on hosts you can connect to. |

### Actions

Run these from Operations Center, Automations, the CLI (`termix ops`), the phone app or the API. See [actions](/develop/operations).

| Action | Runs on | Risk | Inputs |
| --- | --- | --- | --- |
| `log-search.search`<br />Search logs | The server | Read only | `query`, `range`, `source`, `level`, `limit` |
| `log-search.saved-run`<br />Run a saved log search | The server | Read only | `name` |

### Capabilities

What the plugin's code is allowed to do. Termix shows this list before you install it. See [capabilities](/develop/reference/capabilities) for all of them.

| Capability | Risk | What it means |
| --- | --- | --- |
| `credentials:read` | Critical | See your passwords and keys. It can read the stored secret for any host you can reach. |
| `ssh:connect` | High | Run commands on your servers. Any command, on hosts you connect it to, with your access. |
| `users:impersonate` | High | Act as other users. Runs background work with another user's access, such as scheduled jobs. Every use is written to the audit log. |
| `credentials:use` | Medium | Connect to your servers. It cannot see your passwords or keys. |
| `network:serve` | Medium | Accept connections. It opens a port on the Termix server. |
| `operations:provide` | Medium | Offer actions. Its actions can be run from Automations, the CLI, the phone app and other places, by people allowed to use them. |
| `notify:send` | Medium | Send alerts. To you or other users, and through the channels they set up. |
| `hosts:read` | Low | See your host list. Names and addresses for hosts you can already see. |
| `ui:surface` | Low | Add its own screens. Tabs, panels and settings you can hide later. |
| `db:own` | Low | Store its own data. Kept in its own tables, separate from other plugins. |

### API

The plugin's HTTP routes are in the [API reference](/api/log-search/log-search-api).

### Platforms

Linux, Windows, macOS


## Changelog {#changelog}

### 1.3.1

#### Fixed

- Copy buttons work on servers opened over plain HTTP

### 1.3.0

#### Added

- Stop a running search with the Stop button

### 1.2.1

#### Fixed

- Search and Enter did nothing in Chrome, so no log lines showed up

### 1.2.0

#### Added

- Follow: new matching lines from the journal, log files and containers show up live, on up to 10 hosts, with pause and clear
- Saved searches: keep a search with a name and pick it again later
- Alerts on saved searches: a saved search can run in the background every few minutes and send one alert when it finds enough lines and one when it goes quiet
- Run a saved log search action for the assistant, the CLI and MCP

### 1.1.0

#### Changed

- Runs in its own process on Termix 26.11.2 and later, with no access to the server beyond what Termix allows it

### 1.0.0

#### Added

- Search the systemd journal, log files and Docker logs on many hosts at once
- Plain text or regular expression search with a time range and level filter
- One merged result list with a status line for every host
- Live search over SSH, nothing is stored or indexed
- A search action for Operations, the assistant and the CLI
