---
title: "Session Sharing"
sidebar_label: "Overview"
sidebar_position: 0
slug: "/session-sharing"
description: "Share live sessions by link or with another user, and present sessions to a group in meeting rooms."
hide_title: true
custom_edit_url: null
plugin_id: "session-sharing"
plugin_version: "1.2.3"
plugin_latest: true
---
Session Sharing lets other people watch or join a session you have open: a terminal, or an RDP, VNC or Telnet session. Share it by link, with another Termix user, or present it in a meeting room.

Use it to get a second pair of eyes on a problem, or to show a group how something works, without screen sharing over a call.

## Share a session

Press the share button in the terminal toolbar, or Share in the tab's menu. Pick:

- Link: anyone with the link can join. No account needed.
- User: only that Termix user can join. They need access to the host already. [Share the host](/guide/sharing) with them first if they don't.

Then pick what they can do:

| Level      | They can                     |
| ---------- | ---------------------------- |
| Read-only  | Watch it live.               |
| Read-write | Type into it, just like you. |

Set an expiry and press Create link or share with the user.

Read-write means they type into your real session on your real server. Only give it to people you would give the password to. A link works for anyone who has it, so prefer sharing with a user when you can.

### While it is shared

You see who is watching. Revoke a share at any time without closing your own session. Closing the session ends every share.

## Meeting rooms

A meeting room is for showing sessions to a group. Open Meetings from the sidebar and press New room.

- Invite members. Anyone in the room can Present one of their sessions on the stage.
- Viewers can Request control. The presenter decides who gets it.
- Turn on Guest link to let people without an account watch the stage.
- Persistent room keeps the room around after the meeting ends, to reuse.
- End meeting disconnects everyone.

## On the dashboard

Add the Sharing card in the dashboard's edit mode. It lists your live shares on every host, with Revoke, and your meeting rooms. Click a room to open it.

## Turning it off

Admins can turn sharing off for everyone with Allow Session Sharing in Settings, Session Sharing. Each host also has its own Allow Session Sharing switch. With the server setting off, nothing can be shared.

Share links only work for sessions that run on a Termix server, not for hosts the desktop app connects to on its own.

## More than one Termix server

Rooms keep live state in memory. If you run several Termix servers behind a load balancer, point them all at the same Redis with `REDIS_URL` so rooms work across them.

Who can share and join rooms is set by the `session-sharing.use` permission. Admins and users have it at first.

## Environment variables

This plugin reads some environment variables on the Termix server. See the [reference](/plugins/session-sharing#environment-variables) for the list.


## Reference {#reference}

### Settings

#### Admin

Set by an admin in **Settings**, under the plugin's name. It applies to everyone.

| Setting | Type | Default | What it does |
| --- | --- | --- | --- |
| Allow Session Sharing | boolean | `true` | Allow live terminal, RDP, VNC, and Telnet sessions to be shared instance-wide. Overrides every per-host sharing toggle when disabled. |
| Public URL for guest links | string |  | The address guests open, when it differs from the one you use, like a public proxy in front of a server on a VPN. Leave empty to use the current address. |

#### Host

Set per host in the host editor, on the plugin's tab. Host defaults can set them for many hosts at once.

| Setting | Type | Default | What it does |
| --- | --- | --- | --- |
| Allow Session Sharing | boolean | `true` | Let live sessions on this host be shared via link or with other users |

### Environment variables

Set these on the Termix server, for example under `environment:` in your compose file. See [environment variables](/configure/environment-variables) for the ones core and other plugins read.

| Variable | Default | What it does |
| --- | --- | --- |
| `REDIS_URL` |  | Redis that several Termix servers share for meeting rooms, like redis://redis:6379. Not needed with one server. |
| `TERMIX_REDIS_PREFIX` | `termix:collab` | Prefix for the keys it writes in Redis. |

### Permissions

Give these to roles in **Settings**, **Roles**.

| Permission | Who has it at first | What it allows |
| --- | --- | --- |
| `session-sharing.use` | admin, user | Share live sessions by link or with other users, and create and join collaboration rooms. |

### Actions

Run these from Operations Center, Automations, the CLI (`termix ops`), the phone app or the API. See [actions](/develop/operations).

| Action | Runs on | Risk | Inputs |
| --- | --- | --- | --- |
| `session-sharing.list-shares`<br />List active shares | The server | Read only |  |
| `session-sharing.host-shares`<br />Shares of this host | A host | Read only |  |
| `session-sharing.revoke-share`<br />Revoke share | The server | Changes | `share` |

### Capabilities

What the plugin's code is allowed to do. Termix shows this list before you install it. See [capabilities](/develop/reference/capabilities) for all of them.

| Capability | Risk | What it means |
| --- | --- | --- |
| `users:impersonate` | High | Act as other users. Runs background work with another user's access, such as scheduled jobs. Every use is written to the audit log. |
| `db:core-refs` | High | Read core account tables. Can query users, roles and hosts directly from the database. |
| `network:serve` | Medium | Accept connections. It opens a port on the Termix server. |
| `operations:provide` | Medium | Offer actions. Its actions can be run from Automations, the CLI, the phone app and other places, by people allowed to use them. |
| `hosts:read` | Low | See your host list. Names and addresses for hosts you can already see. |
| `db:own` | Low | Store its own data. Kept in its own tables, separate from other plugins. |
| `ui:surface` | Low | Add its own screens. Tabs, panels and settings you can hide later. |

### Works with other plugins

Needs: [ssh-terminal](/guide/terminal) ^1.0.0.

Works better with: [remote-desktop](/guide/remote-desktop) ^1.0.0.

### Services

Services are how plugins call each other. Plugin authors can use these.

| Provides | Version | Permission |
| --- | --- | --- |
| `sessions.sharing` | 1.0.0 | `session-sharing.use` |

| Uses | Version | Optional |
| --- | --- | --- |
| `sessions.live` | ^1.0.0 | no |

### API

The plugin's HTTP routes are in the [API reference](/api/session-sharing/session-sharing-api).

### Platforms

Linux, Windows, macOS


## Changelog {#changelog}

### 1.2.3

#### Fixed

- Copy buttons work on servers opened over plain HTTP

### 1.2.2

#### Changed

- Sharing opens as a panel beside the terminal or remote desktop instead of a window over the whole screen (needs SSH Terminal 1.4.2 or Remote Desktop 1.4.3)

#### Fixed

- Sharing a terminal works again: the Create link button no longer stays greyed out
- Share links open again, and people without an account see the shared terminal (needs Termix 26.11.3 and SSH Terminal 1.4.2)

### 1.2.1

#### Changed

- The participants list over a terminal only loads while someone else is watching, which saves memory with many terminals open
- Runs in its own process on Termix 26.11.2 and later, with no access to the server beyond what Termix allows it
- The shared terminal and remote desktop draw in their own frames (needs Termix 26.11.2)

#### Fixed

- Share and guest links are stored as hashes, never as the link itself. Existing links keep working

### 1.2.0

#### Added

- List and revoke active session shares through Termix actions, and see how many are open as a status tile
- Show a host's active shares on the host page

#### Changed

- Needs Termix 26.11.1 or newer
- Toolbars, loading screens, back buttons and Save bars match the rest of Termix

#### Fixed

- The sharing dashboard card scrolls as one list instead of squeezing shares and rooms into two small boxes

### 1.1.0

#### Added

- Sharing dashboard card: your live shares on every host with revoke, and your meeting rooms

### 1.0.2

#### Added

- Public URL for guest links, an admin setting for servers that guests reach at a different address, like a public proxy in front of a VPN-only server

#### Changed

- The plugin name and description show in your language

#### Fixed

- Revoking a remote desktop share now disconnects the viewers who joined through it, and ending a shared remote desktop session ends it for everyone
- Presenting an RDP, VNC or Telnet host in a meeting room never started when Remote Desktop used guacd

### 1.0.1

#### Changed

- Translated into every supported language

### 1.0.0

#### Added

- First release
- Share terminal, RDP, VNC and Telnet sessions by link or with a Termix user
- Read-only or read and write, with links that expire or can be revoked
- Meeting rooms where a presenter shows a session and can hand over control
- Guest links for people without an account
