---
title: "Audit Tools"
sidebar_label: "Overview"
sidebar_position: 0
slug: "/audit-tools"
description: "Send the audit log to your SIEM and export it as CSV or NDJSON."
hide_title: true
custom_edit_url: null
plugin_id: "audit-tools"
plugin_version: "1.2.1"
plugin_latest: true
---
Audit Tools sends your audit log to other systems and checks that it was not changed. It forwards each audit entry to a collector as it happens, exports the log as a file and shows the log's hash chain.

Termix still writes, shows and prunes the audit log itself. This plugin only copies it out.

## Turn it on

1. Install Audit Tools from the Plugins tab.
2. Open its settings and fill in the collector URL. Add a bearer token if your collector wants one.

An empty URL turns forwarding off.

## Forwarding

Each entry is posted to the collector as one line of JSON, with the content type `application/x-ndjson`. The token is sent as `Authorization: Bearer <token>`. The request times out after 5 seconds and the collector must answer with a 2xx status.

Forwarding never slows down or blocks what was audited. If the collector is down, the plugin keeps the time of the last entry it delivered and sends the missed ones from the stored log, oldest first, when the collector is back. It checks every 30 seconds. One catch up run sends at most 5000 entries, then carries on at the next check. Entries older than your audit log retention cannot be sent.

The first time you set a URL, only new entries are sent. The existing log is not replayed. Use the export for that.

Only public addresses are allowed. A collector on a private network is refused.

Instead of the settings you can set `AUDIT_LOG_FORWARD_URL` and `AUDIT_LOG_FORWARD_TOKEN` on the server. The URL in the settings wins over the variable, and the token follows the URL that is used.

## Export

Admins see Export CSV and Export NDJSON buttons in the audit log section of Settings. The export uses the filters you have set in the viewer and streams the whole result, oldest first. The export itself is written to the audit log.

In CSV, a value that starts with `=`, `+`, `-` or `@` gets a leading quote so spreadsheet software does not run it as a formula.

Exporting needs the Export the audit log permission. Only admins have it by default.

## Audit log check

Each audit entry stores a hash of the one before it, so a changed, added or removed entry breaks the chain. Termix checks the chain every hour and alerts every admin when it breaks, with or without this plugin.

Open Audit log check from the command palette to see the last check, how many entries it covered and the newest entry's hash. Check now runs a check right away. Entries written before Termix 26.11.2 have no hash and are counted on their own.

Someone who can change the database could rewrite the whole chain so it still checks out. To catch that, press Download head now and then and keep the file somewhere else, like a password manager or another machine. Later, paste it into Paste a saved head and press Compare. If that entry still has the same hash and the chain after it holds, nothing before it was changed. Once the log's size or age limit removes the saved entry, it can't be compared any more, so download a new head before then.

Forwarded entries and exports carry `id`, `hash` and `prevHash`, so a collector keeps its own copy of the chain without any extra step.

The check needs the Export the audit log permission.

## Environment variables

This plugin reads some environment variables on the Termix server. See the [reference](/plugins/audit-tools#environment-variables) for the list.


## Reference {#reference}

### Settings

#### Admin

Set by an admin in **Settings**, under the plugin's name. It applies to everyone.

| Setting | Type | Default | What it does |
| --- | --- | --- | --- |
| Collector URL | string |  | Every audit entry is posted here as one line of JSON. Leave empty to turn forwarding off. |
| Bearer token | secret |  | Sent with each entry in the Authorization header. Optional. |
| Alert when forwarding fails | boolean | `true` | Send an alert to admins when the collector stops accepting entries, and again when it works. |

### Environment variables

Set these on the Termix server, for example under `environment:` in your compose file. See [environment variables](/configure/environment-variables) for the ones core and other plugins read.

| Variable | Default | What it does |
| --- | --- | --- |
| `AUDIT_LOG_FORWARD_URL` |  | Collector URL audit entries are posted to. The URL set in the plugin's settings wins over this. |
| `AUDIT_LOG_FORWARD_TOKEN` |  | Bearer token sent with the entries. Only used when the URL comes from this variable. |

### Permissions

Give these to roles in **Settings**, **Roles**.

| Permission | Who has it at first | What it allows |
| --- | --- | --- |
| `audit-tools.export` | admin | Download the audit log as CSV or NDJSON. |

### Capabilities

What the plugin's code is allowed to do. Termix shows this list before you install it. See [capabilities](/develop/reference/capabilities) for all of them.

| Capability | Risk | What it means |
| --- | --- | --- |
| `audit:read` | Medium | Read the audit log. It can see who did what and when. |
| `network:outbound` | Medium | Reach the internet. It can send requests to outside services. |
| `network:serve` | Medium | Accept connections. It opens a port on the Termix server. |
| `notify:send` | Medium | Send alerts. To you or other users, and through the channels they set up. |
| `kv:own` | Low | Remember small settings. Kept separate from other plugins. |
| `ui:surface` | Low | Add its own screens. Tabs, panels and settings you can hide later. |

### API

The plugin's HTTP routes are in the [API reference](/api/audit-tools/audit-tools-api).

### Platforms

Linux, Windows, macOS


## Changelog {#changelog}

### 1.2.1

#### Fixed

- The audit log check only loads for users with export access

### 1.2.0

#### Added

- Audit log check: see whether the audit log's hash chain holds, check it now, download its newest hash to keep somewhere else and paste it back later to compare
- Forwarded entries and NDJSON and CSV exports carry each entry's chain hash, so your SIEM keeps its own copy of the head

#### Changed

- Runs in its own process on Termix 26.11.2 and later, with no access to the server beyond what Termix allows it
- Needs Termix 26.11.2 or newer
- Its process stops when it has nothing to watch or run, and Termix starts it again when there is work, which saves memory on Termix 26.11.2 and later

### 1.1.0

#### Added

- Alert admins when forwarding to the collector fails and when it recovers

### 1.0.0

#### Added

- Forward every audit entry to an HTTP collector as it happens, with an optional bearer token
- Entries written while the collector or Termix was down are sent when it is back
- Export the audit log as CSV or NDJSON from the audit log section, with the viewer's filters
- Move the forwarding settings and the export out of Termix core. Existing forwarding settings and the token are copied over on upgrade
