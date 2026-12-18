---
title: "Privileged Access"
sidebar_label: "Overview"
sidebar_position: 0
slug: "/privileged-access"
description: "Ask for approval before anyone connects to a privileged host, with access that ends on its own and a full audit trail."
hide_title: true
custom_edit_url: null
plugin_id: "privileged-access"
plugin_version: "1.0.1"
plugin_latest: true
---
Privileged Access keeps your most important hosts closed until someone approves. Mark a host as privileged and every SSH and remote desktop session to it needs approved access: a user asks with a reason and the hours they need, an approver says yes or no, and the access ends on its own.

It works with [Session Recording](/plugins/session-recording), which can make recording required on privileged hosts, and with [Audit Tools](/plugins/audit-tools), which sends every request and decision to your SIEM or ticket system.

## Mark a host as privileged

Open the host in Manage and turn on Privileged host in its Privileged Access section. From then on, a session to it needs approved access. The section also sets:

- Approver roles: role names, separated by commas, whose members may approve. Leave it empty to let anyone with the approve permission decide. Admins can always decide.
- Longest access (hours): the most one request can ask for. 4 at first.
- Ask for a reason and Ask for a ticket: what a request must include.
- Let background work through: plugin connections nobody waits on, like metrics polling, skip the approval. Off at first, so a host without access gets no background work either.

Only people with `privileged-access.configure` (admins at first) can change this section, so someone with edit on a host can not turn it off. That holds for the host editor, host imports, bulk edits, host defaults and desktop sync.

The check runs inside Termix for every SSH connection, file manager and tunnels included, and for every RDP, VNC and Telnet login, so no plugin can skip it.

## Ask for access

Connecting to a privileged host without access shows a Request access button. It opens the Access tab with the host picked. You can also open Access from the sidebar, the command palette or the host menu.

Pick the hours, say why and add a ticket number if you have one, then Ask for access. Approvers get an alert. When they decide you get one too, and once approved you can connect until the time runs out. You can end your access early under My requests.

## Approve

Approvers (`privileged-access.approve`, admins at first) see To decide in the Access tab and an alert for each new request. Nobody can approve their own request. Active access lists who can connect right now; End now takes access away and closes that person's open sessions on the host.

A request nobody decides expires after 24 hours. Change it with Request lifetime (hours) in Settings, Privileged Access.

## Break glass

Users with `privileged-access.bypass` connect without a request. Admins have it at first, so a single admin is never locked out. Every use is written to the audit log and approvers get a critical alert, at most once an hour per person and host. Take the permission away from the admin role for strict setups, and keep one break glass account for emergencies.

## History and reports

History lists every request with who decided, when, and why. Export CSV downloads all of it for a report. Every request, approval, denial, revoke, expiry and break glass use is also in the Termix audit log.

## Termix actions

Ask for privileged access works from a host page, the assistant and MCP. Access requests to decide counts what waits on you, and a status tile shows on the host page whether you have access to that host.


## Reference {#reference}

### Settings

#### Admin

Set by an admin in **Settings**, under the plugin's name. It applies to everyone.

| Setting | Type | Default | What it does |
| --- | --- | --- | --- |
| Request lifetime (hours) | number | `24` | A request nobody decides in this time expires. |
| Alert on break glass access | boolean | `true` | Alert approvers when someone connects with break glass access. |

#### Host

Set per host in the host editor, on the plugin's tab. Host defaults can set them for many hosts at once.

| Setting | Type | Default | What it does |
| --- | --- | --- | --- |
| Privileged host | boolean | `false` | SSH and remote desktop sessions to this host need approved access. |
| Approver roles | string |  | Role names, separated by commas, whose members may approve. Empty lets anyone with the approve permission decide. |
| Longest access (hours) | number | `4` | The most hours one request can ask for. |
| Ask for a reason | boolean | `true` | A request must say why access is needed. |
| Ask for a ticket | boolean | `false` | A request must name a ticket number. |
| Let background work through | boolean | `false` | Polling and other non interactive plugin connections skip the approval. Leave off to block every session without access. |

### Permissions

Give these to roles in **Settings**, **Roles**.

| Permission | Who has it at first | What it allows |
| --- | --- | --- |
| `privileged-access.request` | admin, user | Ask for time limited access to privileged hosts. |
| `privileged-access.approve` | admin | Decide other people's access requests, end access early and read the report. |
| `privileged-access.bypass` | admin | Connect to privileged hosts without a request. Every use is audited and alerted. |
| `privileged-access.configure` | admin | Mark hosts as privileged and change who approves access to them |

### Actions

Run these from Operations Center, Automations, the CLI (`termix ops`), the phone app or the API. See [actions](/develop/operations).

| Action | Runs on | Risk | Inputs |
| --- | --- | --- | --- |
| `privileged-access.request`<br />Ask for privileged access | A host | Changes | `hours`, `reason`, `ticket` |
| `privileged-access.pending`<br />Access requests to decide | The server | Read only |  |
| `privileged-access.status`<br />Privileged access | A host | Read only |  |

### Events

Automations can start when one of these happens.

| Event | What it means |
| --- | --- |
| `privileged-access.requested` | Someone asked for access |
| `privileged-access.approved` | Access was approved |
| `privileged-access.bypassed` | Break glass access was used |

### Capabilities

What the plugin's code is allowed to do. Termix shows this list before you install it. See [capabilities](/develop/reference/capabilities) for all of them.

| Capability | Risk | What it means |
| --- | --- | --- |
| `hosts:connect-policy` | High | Decide who can connect. Can block or allow every SSH and remote desktop connection to any host. |
| `db:core-refs` | High | Read core account tables. Can query users, roles and hosts directly from the database. |
| `users:impersonate` | High | Act as other users. Runs background work with another user's access, such as scheduled jobs. Every use is written to the audit log. |
| `network:serve` | Medium | Accept connections. It opens a port on the Termix server. |
| `notify:send` | Medium | Send alerts. To you or other users, and through the channels they set up. |
| `operations:provide` | Medium | Offer actions. Its actions can be run from Automations, the CLI, the phone app and other places, by people allowed to use them. |
| `events:core` | Medium | Watch everything happening. Including activity from other users, not just yours. |
| `hosts:read` | Low | See your host list. Names and addresses for hosts you can already see. |
| `db:own` | Low | Store its own data. Kept in its own tables, separate from other plugins. |
| `ui:surface` | Low | Add its own screens. Tabs, panels and settings you can hide later. |

### Services

Services are how plugins call each other. Plugin authors can use these.

| Provides | Version | Permission |
| --- | --- | --- |
| `privileged-access.hosts` | 1.0.0 | `privileged-access.request` |

| Uses | Version | Optional |
| --- | --- | --- |
| `sessions.live` | ^1.0.0 | yes |

### API

The plugin's HTTP routes are in the [API reference](/api/privileged-access/privileged-access-api).

### Platforms

Linux, Windows, macOS


## Changelog {#changelog}

### 1.0.1

#### Changed

- Runs in its own process on Termix 26.11.2 and later, with no access to the server beyond what Termix allows it

#### Fixed

- The API docs list the path parameters and answers of every route

### 1.0.0

#### Added

- First release
- Mark a host as privileged, so SSH and remote desktop sessions to it need approved access
- Ask for access with a reason, a ticket and the hours you need, from the Access tab or the host menu
- Approvers decide in the Access tab or from the alert, never for their own request. A host can name the roles that may approve
- Access ends on its own, and the user's open sessions on the host close when it ends or is revoked
- Break glass access for emergencies, always audited and alerted
- Requests nobody decides expire
- History and a CSV report of every request
- Dashboard card with requests waiting on you and your open access
- Termix actions to ask for access, list requests to decide, and a status tile on the host page
