---
title: "Login Security"
sidebar_label: "Overview"
sidebar_position: 0
slug: "/login-security"
description: "Sign people out when idle, limit session length, turn off remember me and require a second factor at login."
hide_title: true
custom_edit_url: null
plugin_id: "login-security"
plugin_version: "1.2.0"
plugin_latest: true
---
Login Security adds login rules for admins: sign people out when idle, limit how long a session lasts, turn off remember me and require a second factor. It also shows everyone their own sessions and API keys, alerts people about sign ins from new devices and holds the admin wait.

## Set it up

1. Install Login Security from the Plugins tab.
2. Open Settings, then Login Security, and pick the rules you want. Everything is off until you turn it on.

Rules apply to logins made after you change them. People who are already signed in keep their session until it ends or they sign out.

## Sign out when idle

Sign out after idle minutes ends a session after that many minutes without activity. The app signs out by itself in the browser, and the server ends the session too, so a copied token stops working once it sits unused. Typing in a terminal counts as activity.

The rule applies to the web app, the desktop app and the mobile app. A desktop app linked to a server for sync is not signed out.

## Limit session length

Longest session in hours ends every session after that many hours, even when someone picked remember me. 0 means no extra limit, so the normal session timeout in Termix applies.

## Remember me

Turn off Allow remember me to hide remember me on the login page. Devices that were remembered before are ignored, so the second factor is asked at every login.

## Require a second factor

Require a second factor has three choices:

- Off: people use a second factor only if they set one up themselves.
- On a new device: a second factor is needed unless the device was remembered after an earlier login.
- At every login: a second factor is needed every time.

Any installed second factor counts, like an authenticator app from the TOTP plugin or a security key from the WebAuthn plugin. Signing in with a passkey that asks for a PIN or fingerprint also counts.

Someone who has no second factor yet can still sign in, but sees a page that asks them to set one up first. Until they do, they can't use anything else. The settings page warns you when no second factor plugin is installed.

SSO and LDAP logins skip the rule unless you turn on Also for single sign-on. Leave it off when your identity provider already asks for a second factor.

## Ask before connecting

Ask for a second factor before connecting asks people for it when they open a terminal, remote desktop or file manager on a host. Pick Every host, or Hosts marked for it and turn on the switch in each host's editor.

The connection stops with a Verify button that opens a tab for the code. Once it is entered, go back and connect again. Minutes before asking again sets how long that lasts, for every host that person connects to. Signing out ends it early. Each person verifies on their own. Metrics, tunnels and other background work are never asked. Someone with no second factor is told to set one up first.

## Sessions and keys

Open Sessions and keys from the command palette. Everyone sees their own sessions with the device, when each was last active and when it signed in, and can sign out any of them or all the others at once. The API keys tab lists the keys an admin made for you with their scopes, when each was last used and when it expires, and can revoke one or all of them.

Admins also get Sign everyone out. It ends every session on the server but their own, and can revoke every API key too. Desktop apps linked to the server have to link again afterwards.

## New device alerts

When someone signs in to an account from a device it has not seen before, that person gets an alert in Termix and on their alert channels, like email or ntfy, if they set any up. A device is the app plus browser and system, not the address. The first sign in after installing Login Security only remembers the device. Admins turn this off for everyone with Alert on a new device, and each person can turn it off for themselves in their own settings.

## Admin wait

On a server with two or more admins, some changes can wait before they apply, so a stolen admin account can't quietly take over the server. Open Admin wait from the command palette, set the minutes and turn it on. It is off by default and does nothing on a server with one admin.

These changes wait: making someone an admin, turning off password login, turning off a sign in plugin like SSO, Login Security or a second factor, and turning on or giving access to a plugin that can read saved logins, run programs, act as other users or change sign in. The other admins get an alert straight away and can cancel the change on the Admin wait page. A plugin installed or updated while the wait is on starts without that access until the wait is over.

Turning the wait on or making it longer applies at once. Turning it off or making it shorter waits too. To set it from the server instead, set `TERMIX_ADMIN_HOLD_MINUTES`; the page then only shows it.

## HTTPS

To send plain HTTP to HTTPS, turn on Redirect HTTP to HTTPS in the Termix admin settings. It only works while Termix serves HTTPS itself. The Docker image already redirects when `ENABLE_SSL` is on.


## Reference {#reference}

### Settings

#### Admin

Set by an admin in **Settings**, under the plugin's name. It applies to everyone.

| Setting | Type | Default | What it does |
| --- | --- | --- | --- |
| Sign out after idle minutes | number | `0` | Sign people out after this many minutes without activity. The server ends the session too, so a copied token stops working. 0 turns it off. |
| Longest session in hours | number | `0` | Sessions end after this many hours, even with remember me. 0 means no extra limit. |
| Allow remember me | boolean | `true` | Off hides remember me at login and ignores devices remembered before, so every login asks for the second factor. |
| Alert on a new device | boolean | `true` | Send people an alert when someone signs in to their account from a device it has not seen before. Each person can turn it off for themselves. |
| Require a second factor | select | `"off"` | People without one must set one up after they sign in, before they can use Termix. A passkey sign in with a PIN or fingerprint counts. |
| Also for single sign-on | boolean | `false` | Ask for the second factor after SSO and LDAP logins too. Leave it off when your identity provider already asks for one. |
| Ask for a second factor before connecting | select | `"off"` | People enter their second factor when they open a terminal, remote desktop or file manager on a host. Metrics, tunnels and other background work are not asked. |
| Minutes before asking again | number | `60` | After entering it, a person can connect to any host for this long. Signing out ends it early. |

#### User

Each person sets these for themselves in **Settings**.

| Setting | Type | Default | What it does |
| --- | --- | --- | --- |
| Alert me on a new device | boolean | `true` | Get an alert when someone signs in to your account from a device not seen before. |

#### Host

Set per host in the host editor, on the plugin's tab. Host defaults can set them for many hosts at once.

| Setting | Type | Default | What it does |
| --- | --- | --- | --- |
| Ask for a second factor before connecting | boolean | `false` | Used when Login Security is set to ask on hosts marked for it. |

### Permissions

Give these to roles in **Settings**, **Roles**.

| Permission | Who has it at first | What it allows |
| --- | --- | --- |
| `login-security.manage` | admin | See the second factor status and change login security settings. |

### Capabilities

What the plugin's code is allowed to do. Termix shows this list before you install it. See [capabilities](/develop/reference/capabilities) for all of them.

| Capability | Risk | What it means |
| --- | --- | --- |
| `auth:policy` | High | Set sign in rules. It can sign people out when idle, limit session length, turn off remember me and require a second factor. |
| `hosts:connect-policy` | High | Decide who can connect. Can block or allow every SSH and remote desktop connection to any host. |
| `network:serve` | Medium | Accept connections. It opens a port on the Termix server. |
| `notify:send` | Medium | Send alerts. To you or other users, and through the channels they set up. |
| `events:core` | Medium | Watch everything happening. Including activity from other users, not just yours. |
| `ui:surface` | Low | Add its own screens. Tabs, panels and settings you can hide later. |
| `kv:own` | Low | Remember small settings. Kept separate from other plugins. |

### API

The plugin's HTTP routes are in the [API reference](/api/login-security/login-security-api).

### Platforms

Linux, Windows, macOS


## Changelog {#changelog}

### 1.2.0

#### Added

- Sessions and keys: see your own sessions and API keys with when they were last used, sign out other sessions and revoke your keys. Admins can sign everyone out and revoke every API key at once
- Admin wait: turn on the server's wait for dangerous admin changes, pick how long, and see or cancel what is waiting
- An alert when someone signs in to your account from a device not seen before. Admins can turn it off for everyone and each person for themselves

#### Changed

- Runs in its own process on Termix 26.11.2 and later, with no access to the server beyond what Termix allows it
- Needs Termix 26.11.2 or newer
- Connect verify asks for your second factor in a Termix prompt, so the code never passes through the plugin

### 1.1.0

#### Added

- Ask for a second factor before connecting to a host, on every host or only marked ones. Once entered it lasts for a set time per person, and background work is never asked (#2)

#### Changed

- Needs Termix 26.11.1 or newer

### 1.0.0

#### Added

- Sign out after a set time without activity, in the browser and on the server
- Limit how long a session can last
- Turn off remember me and remembered devices
- Require a second factor at every login or on a new device, using any installed second factor
- People without a second factor are asked to set one up after they sign in
- A warning in the settings when no second factor plugin is installed
