---
title: "Warpgate"
sidebar_label: "Overview"
sidebar_position: 0
slug: "/warpgate"
description: "Connect to hosts through a Warpgate SSH bastion."
hide_title: true
custom_edit_url: null
plugin_id: "warpgate"
plugin_version: "1.1.0"
plugin_latest: true
---
Warpgate lets Termix connect to hosts through a [Warpgate](https://github.com/warp-tech/warpgate) SSH bastion. Warpgate can ask you to approve a sign in in the browser. Termix shows that as a sign in dialog in the terminal, and sends your saved password to Warpgate for you.

## Set up a host

1. Install the plugin from the Plugins tab.
2. Add the host with Warpgate's address and port, and the username Warpgate expects, like `you:target-name`. See the [Warpgate docs](https://warpgate.null.page/) for the format.
3. Set the login, like a password, as you would for Warpgate.
4. Turn on Warpgate Gateway in the host's Warpgate section and save.

## Connect

Connect as usual. If Warpgate asks for a browser approval, Termix shows a dialog with the link. Open it, approve, and the connection carries on.

Without this plugin, Warpgate's prompts show up as plain keyboard-interactive questions in the terminal.


## Reference {#reference}

### Settings

#### Host

Set per host in the host editor, on the plugin's tab. Host defaults can set them for many hosts at once.

| Setting | Type | Default | What it does |
| --- | --- | --- | --- |
| Warpgate Gateway | boolean | `false` | This host connects through a Warpgate SSH proxy. Termix will handle the browser-based approval flow automatically after authenticating. |

### Capabilities

What the plugin's code is allowed to do. Termix shows this list before you install it. See [capabilities](/develop/reference/capabilities) for all of them.

| Capability | Risk | What it means |
| --- | --- | --- |
| `auth:provide` | High | Handle sign in. It can add a login method, a second factor or an SSH sign-in type. |

### Platforms

Linux, Windows, macOS


## Changelog {#changelog}

### 1.1.0

#### Changed

- Runs in its own process on Termix 26.11.2 and later, with no access to the server beyond what Termix allows it

### 1.0.2

#### Changed

- The plugin name and description show in your language

### 1.0.1

#### Changed

- Translated into every supported language

### 1.0.0

#### Added

- First release
- Warpgate's browser approval shows as a sign in dialog
- Your saved password is sent to Warpgate for you
