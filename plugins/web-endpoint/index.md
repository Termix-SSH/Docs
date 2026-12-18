---
title: "Web Endpoint"
sidebar_label: "Overview"
sidebar_position: 0
slug: "/web-endpoint"
description: "Open a host's web UI inside Termix, directly or over an SSH tunnel."
hide_title: true
custom_edit_url: null
plugin_id: "web-endpoint"
plugin_version: "1.3.1"
plugin_latest: true
---
Web Endpoint opens a host's web UI inside Termix: Proxmox, a router page, Portainer, Home Assistant, anything with a web interface. Open it in a Termix tab, or in its own window in the desktop app. Reach it directly, or over an SSH tunnel through the host when it isn't reachable otherwise.

It needs the [Tunnels](/guide/tunnels) plugin.

## Add an endpoint

1. Open the host in Manage and turn on Enable web endpoints in its Web UI section.
2. Press Add endpoint and fill in:
   - Label, like `Proxmox`.
   - Scheme, Port and Path, like `https`, `8006` and `/`.
   - Access: Direct, or SSH tunnel.
   - Open in: a Termix tab, or an Isolated desktop window in the desktop app.
3. Save, then pick the endpoint from the host's menu.

## Through Termix

Use Through Termix when your browser can't reach the host, for example when you open Termix from outside through a tunnel. The page opens in a new browser tab on its own temporary address, and every request goes through this server. Apps that expect to sit at the root of a site work, and so do WebSockets and logins. Nothing is rewritten, and pages stay apart from Termix and from each other.

It needs the Reverse Proxy plugin with a Web endpoint domain set: one wildcard DNS record, like `*.apps.example.com`, pointing at the proxy. See [Reverse Proxy](/plugins/reverse-proxy). Connect from Termix picks how the server reaches the host. Auto uses a tunnel when the host has SSH and connects directly when it does not. SSH tunnel and Direct force one or the other, like Direct for a firewall that has SSH on but serves its web UI to the server. Direct always needs an admin to turn on Let Termix reach hosts directly. It always opens in a browser tab, since a frame could not keep the app's login. The desktop app uses an SSH tunnel instead.

## Beside the terminal and on the dashboard

A host with a web UI that opens inside Termix gets a Web UI panel beside its SSH terminal. Open it from the terminal edge or its tab menu, and pick the endpoint when the host has more than one. Turn it off for a host with Panel beside the terminal.

Add the Web UIs card in the dashboard's edit mode to open any of your web UIs in one click.

## Direct or SSH tunnel

- Direct: your browser opens the host's address and port itself. The port has to be reachable from where you are.
- SSH tunnel: Termix forwards the port over the host's SSH connection. Use it for a web UI that only listens on the host itself, or behind a firewall. It needs SSH on for the host.

A tunnel always listens on `127.0.0.1` on the Termix server. In the browser, Termix serves it to you through its own address, behind your login, using a link that expires when you stop using it. The desktop app opens the tunnel directly.

Apps that load files from absolute paths like `/static/app.js`, or that need WebSockets, may not work through the browser. Use the desktop app for those.

Bind Host lets a tunnel listen on another address, but only when an admin turns on Allow tunnels on other addresses in the plugin's settings. Anyone who can reach that port then gets the web UI with no Termix login. Local Port is picked for you unless you set one.

## Your Termix login stays safe

An embedded page never sees your Termix session. Embedded pages run in an isolated frame with their own cookies. If opening an endpoint would send your Termix cookies to it, because it is on the same hostname as Termix, Termix refuses and tells you why.

Some web UIs won't load in a frame, or loop on sign in because of how they set cookies. Use Open externally, or an Isolated desktop window in the desktop app, for those.

Allow invalid certificate accepts a self-signed certificate on a direct endpoint.


## Reference {#reference}

### Settings

#### Admin

Set by an admin in **Settings**, under the plugin's name. It applies to everyone.

| Setting | Type | Default | What it does |
| --- | --- | --- | --- |
| Allow tunnels on other addresses | boolean | `false` | Lets an endpoint's bind address publish its tunnel on this server's network, with no Termix login in front of it. Leave off: browsers reach tunnels through Termix itself. |
| Let Termix reach hosts directly | boolean | `false` | Through Termix uses an SSH tunnel when a host has SSH. Turn this on for hosts without SSH, like firewalls and iLO, so this server connects to them itself. Anyone who can edit a host can then point it at addresses this server can reach. |

#### User

Each person sets these for themselves in **Settings**.

| Setting | Type | Default | What it does |
| --- | --- | --- | --- |
| Open the web UI panel with a terminal | boolean | `false` | Show the web UI panel when a terminal opens on a host that has it. |
| Web UI panel side | select | `"right"` | Where the panel sits next to the terminal. |
| Web UI panel size | number | `520` | Width, or height at the bottom, in pixels. |
| Web UI panel edge button | boolean | `true` | Show a small button on the terminal edge to open the panel. |

#### Host

Set per host in the host editor, on the plugin's tab. Host defaults can set them for many hosts at once.

| Setting | Type | Default | What it does |
| --- | --- | --- | --- |
| Enable web endpoints | boolean | `false` | Open this host's web interfaces from the sidebar. |
| Endpoints | json |  |  |
| Alert when a web UI is down | boolean | `false` | Send an alert when a web UI on this host stops answering. |
| Panel beside the terminal | boolean | `true` | Offer a web UI panel next to this host's SSH terminal. |

### Permissions

Give these to roles in **Settings**, **Roles**.

| Permission | Who has it at first | What it allows |
| --- | --- | --- |
| `web-endpoint.use` | admin, user | Check that web pages on hosts you can reach answer. |

### Actions

Run these from Operations Center, Automations, the CLI (`termix ops`), the phone app or the API. See [actions](/develop/operations).

| Action | Runs on | Risk | Inputs |
| --- | --- | --- | --- |
| `web-endpoint.check`<br />Check web endpoints | A host | Read only |  |

### Capabilities

What the plugin's code is allowed to do. Termix shows this list before you install it. See [capabilities](/develop/reference/capabilities) for all of them.

| Capability | Risk | What it means |
| --- | --- | --- |
| `ssh:connect` | High | Run commands on your servers. Any command, on hosts you connect it to, with your access. |
| `users:impersonate` | High | Act as other users. Runs background work with another user's access, such as scheduled jobs. Every use is written to the audit log. |
| `network:sockets` | High | Open its own network connections. It can listen on ports and connect to any address directly, without Termix checking each connection. |
| `credentials:use` | Medium | Connect to your servers. It cannot see your passwords or keys. |
| `network:serve` | Medium | Accept connections. It opens a port on the Termix server. |
| `desktop:window` | Medium | Open desktop windows. Only in the Termix desktop app. |
| `operations:provide` | Medium | Offer actions. Its actions can be run from Automations, the CLI, the phone app and other places, by people allowed to use them. |
| `notify:send` | Medium | Send alerts. To you or other users, and through the channels they set up. |
| `hosts:read` | Low | See your host list. Names and addresses for hosts you can already see. |
| `ui:surface` | Low | Add its own screens. Tabs, panels and settings you can hide later. |
| `kv:own` | Low | Remember small settings. Kept separate from other plugins. |

### Works with other plugins

Needs: [tunnels](/guide/tunnels) ^1.0.0.

### Services

Services are how plugins call each other. Plugin authors can use these.

| Uses | Version | Optional |
| --- | --- | --- |
| `tunnels.access` | ^1.0.0 | no |
| `reverse-proxy.endpoints` | ^1.0.0 | yes |

### API

The plugin's HTTP routes are in the [API reference](/api/web-endpoint/web-endpoint-api).

### Platforms

Linux, Windows, macOS


## Changelog {#changelog}

### 1.3.1

#### Fixed

- Open Through Termix endpoints in a new tab from the plugin page
- Check endpoint status on Windows OpenSSH hosts

### 1.3.0

#### Added

- Through Termix endpoints can pick how the server connects: Auto, SSH tunnel or Direct. Direct still needs the admin setting that lets Termix reach hosts directly

### 1.2.1

#### Changed

- Runs in its own process on Termix 26.11.2 and later, with no access to the server beyond what Termix allows it
- Its screens run in a sandboxed frame on Termix 26.11.2 and later. The server picks the page a tab shows and Termix draws it, so the tab can't point it anywhere else or trust a bad certificate on its own
- Its process stops when it has nothing to watch or run, and Termix starts it again when there is work, which saves memory on Termix 26.11.2 and later

#### Fixed

- A very long mount path no longer keeps the server busy for a long time

### 1.2.0

#### Added

- Through Termix: open a host's web page in a new browser tab through this server, with no route to it from your browser. Full apps work, with WebSockets and cookies. Needs Reverse Proxy 1.2.0 with a web endpoint domain (#7)
- Check that a host's web endpoints answer through Termix actions, with a status tile on the host page
- Permission Check web endpoints

#### Changed

- Needs Termix 26.11.1 or newer
- The host editor section uses the Termix tile look
- Toolbars, loading screens, back buttons and Save bars match the rest of Termix

### 1.1.0

#### Added

- Web UI panel beside an SSH terminal: the host's web UI next to its shell, with a picker when it has several
- Web UIs dashboard card: every web UI on your hosts, one click to open

#### Fixed

- Needs Termix 26.10.3 or later, since the desktop web view it uses is not in older versions and the plugin failed to load there

### 1.0.3

#### Changed

- In the desktop app, pages open in a native view instead of a sandboxed iframe, so sites that need storage, sign-in popups or their own cookies work

#### Fixed

- The port field in the host editor can be cleared and retyped, so ports like 8006 can be set

### 1.0.2

#### Changed

- In the browser, tunnel endpoints now open through Termix itself, behind your login, and the tunnel only listens on 127.0.0.1
- Bind Host is ignored unless an admin turns on Allow tunnels on other addresses
- The plugin name and description show in your language

#### Fixed

- Setting Bind Host to an address like 0.0.0.0 published the endpoint's web UI to anyone who could reach the port, with no Termix login (GHSA-ccmp-2wpj-x458)

### 1.0.1

#### Changed

- Translated into every supported language

### 1.0.0

#### Added

- First release
- Open a web UI in a Termix tab or its own desktop window
- Connect directly, or over an SSH tunnel through the host
- Embedded pages never see your Termix login
