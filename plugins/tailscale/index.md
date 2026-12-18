---
title: "Tailscale"
sidebar_label: "Overview"
sidebar_position: 0
slug: "/tailscale"
description: "Add tailnet devices as hosts and connect with Tailscale SSH."
hide_title: true
custom_edit_url: null
plugin_id: "tailscale"
plugin_version: "1.3.1"
plugin_latest: true
---
Tailscale connects Termix to your [Tailscale](https://tailscale.com/) tailnet. Add tailnet devices as hosts in a couple of clicks, and connect to them with Tailscale SSH so no passwords or keys are stored in Termix. It works with [Headscale](https://headscale.net/) too.

Termix's server needs to be on the tailnet to reach those devices.

## List your devices

1. Make an API key in the [Tailscale admin console](https://login.tailscale.com/admin/settings/keys), or with `headscale apikeys create` for Headscale.
2. Install the plugin from the Plugins tab.
3. Open Settings, Tailscale and paste the API key. For Headscale, set Control server to Headscale and API base URL to your Headscale address, like `https://headscale.example`.
4. Press Check to see how many devices it can reach.

Open the Tailscale panel from the sidebar to see your devices. Add host adds one as a host, and Copy Tailscale IP copies its `100.x` address. In the host editor, Select Tailscale device fills in a device's address.

The key is stored encrypted. It is only used to list devices. Headscale does not report a device's OS, so that column stays empty for it.

## On the dashboard

Add the Tailnet card in the dashboard's edit mode. It shows how many devices are online and lists them with the online ones first.

## Tailscale SSH

If a host runs [Tailscale SSH](https://tailscale.com/kb/1193/tailscale-ssh), Termix can connect with no credentials at all. Tailscale checks who you are and whether your tailnet's ACL allows it.

1. On the host, turn on Tailscale SSH: `tailscale set --ssh`.
2. In Termix, set the host's Authentication Method to Tailscale.
3. Set the username to a Unix user your tailnet's SSH ACL lets you use. It doesn't have to be root.

If your ACL has `check` mode on, Termix asks you to sign in to Tailscale in the browser before it connects.

## In Host Metrics

With [Host Metrics](/guide/stats) on, hosts get a Tailscale card: whether Tailscale runs, its IPs, peers and status. Save the host's sudo password to allow changes from the card. Turning Tailscale on or off needs edit access to the host. With only connect access the card is read only.

## Troubleshooting

- Tailscale SSH fails: Check Tailscale runs on the host, SSH is turned on with `tailscale set --ssh`, and your ACL allows the connection from the Termix server's tailnet identity.
- No devices: Check the API key, and the base URL for Headscale.

Who can see the device list is set by `tailscale.devices.view`. Only admins have it at first.


## Reference {#reference}

### Settings

#### Admin

Set by an admin in **Settings**, under the plugin's name. It applies to everyone.

| Setting | Type | Default | What it does |
| --- | --- | --- | --- |
| Control server | select | `"tailscale"` | Pick Headscale if you run your own Headscale server. |
| API key | secret |  | Used to list the devices on your tailnet. Works with a Tailscale or Headscale key. |
| API base URL | string |  | Leave empty for Tailscale. For Headscale, enter your Headscale address. |
| Alert when a device goes offline | boolean | `false` | Send an alert to admins when a tailnet device that was online drops off. Needs the API key. |

### Permissions

Give these to roles in **Settings**, **Roles**.

| Permission | Who has it at first | What it allows |
| --- | --- | --- |
| `tailscale.devices.view` | admin |  |

### Actions

Run these from Operations Center, Automations, the CLI (`termix ops`), the phone app or the API. See [actions](/develop/operations).

| Action | Runs on | Risk | Inputs |
| --- | --- | --- | --- |
| `tailscale.devices`<br />Tailnet devices | The server | Read only |  |
| `tailscale.status`<br />Tailscale | A host | Read only |  |
| `tailscale.up`<br />Connect Tailscale | A host | Changes |  |
| `tailscale.down`<br />Disconnect Tailscale | A host | Destructive |  |

### Capabilities

What the plugin's code is allowed to do. Termix shows this list before you install it. See [capabilities](/develop/reference/capabilities) for all of them.

| Capability | Risk | What it means |
| --- | --- | --- |
| `credentials:read` | Critical | See your passwords and keys. It can read the stored secret for any host you can reach. |
| `auth:provide` | High | Handle sign in. It can add a login method, a second factor or an SSH sign-in type. |
| `ssh:connect` | High | Run commands on your servers. Any command, on hosts you connect it to, with your access. |
| `network:outbound` | Medium | Reach the internet. It can send requests to outside services. |
| `network:serve` | Medium | Accept connections. It opens a port on the Termix server. |
| `credentials:use` | Medium | Connect to your servers. It cannot see your passwords or keys. |
| `notify:send` | Medium | Send alerts. To you or other users, and through the channels they set up. |
| `operations:provide` | Medium | Offer actions. Its actions can be run from Automations, the CLI, the phone app and other places, by people allowed to use them. |
| `hosts:read` | Low | See your host list. Names and addresses for hosts you can already see. |
| `ui:surface` | Low | Add its own screens. Tabs, panels and settings you can hide later. |

### Works with other plugins

Works better with: [host-metrics](/guide/stats) ^1.0.0.

### API

The plugin's HTTP routes are in the [API reference](/api/tailscale/tailscale-api).

### Platforms

Linux, Windows, macOS


## Changelog {#changelog}

### 1.3.1

#### Fixed

- Copy buttons work on servers opened over plain HTTP
- The devices refresh button has a screen reader label
- The Tailscale panel only loads devices for users with device list access

### 1.3.0

#### Changed

- Runs in its own process on Termix 26.11.2 and later, with no access to the server beyond what Termix allows it
- Terminals load its approval prompt only for hosts that use it or go through a jump host, so they open faster and use less memory
- Form fields use the same background as the rest of Termix

### 1.2.0

#### Added

- Connect and disconnect Tailscale on a host through Termix actions, and whether it is connected as a status tile
- Headscale servers list their devices too: pick Headscale as the control server in settings

#### Changed

- Needs Termix 26.11.1 or newer
- Toolbars, loading screens, back buttons and Save bars match the rest of Termix

### 1.1.0

#### Added

- Tailnet dashboard card: how many devices are online and the list, online first

### 1.0.2

#### Changed

- The plugin name and description show in your language

### 1.0.1

#### Changed

- Translated into every supported language

### 1.0.0

#### Added

- First release
- Add tailnet devices as hosts in a couple of clicks
- Connect with Tailscale SSH, with no credentials stored
- Works with Headscale
- A Tailscale card in Host Metrics
