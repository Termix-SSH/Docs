---
title: "Web Servers"
sidebar_label: "Overview"
sidebar_position: 0
slug: "/web-servers"
description: "Manage nginx, Apache and Caddy on your hosts: sites, config, logs and HTTPS, with every change tested first."
hide_title: true
custom_edit_url: null
plugin_id: "web-servers"
plugin_version: "1.1.0"
plugin_latest: true
---
Web Servers manages nginx, Apache and Caddy on a Linux host over SSH. Each host gets its own tab for its sites, config files, logs and the server itself. Every change is tested with the server's own check before it reloads, and a broken change is put back.

This plugin works with web servers installed on the host. For a proxy that runs inside Termix itself, use [Reverse Proxy](/plugins/reverse-proxy). For web servers in containers, use [Docker](/guide/docker).

## Set up a host

1. Make sure Termix logs in to the host as root, or as a user with passwordless sudo, or save the host's Sudo Password.
2. Open the host in Manage and turn on the Web Servers setting.
3. Open the host menu and choose Web Servers.
4. If no web server is installed, open Server and press Install next to the one you want.

## Supported layouts

- nginx with `sites-available` and `sites-enabled` (Debian, Ubuntu), or with `conf.d` (Fedora, RHEL, Rocky, Alma).
- Apache as `apache2` with `sites-available` and `sites-enabled` (Debian, Ubuntu), or as `httpd` with `conf.d` (Fedora, RHEL, Rocky, Alma).
- Caddy with `/etc/caddy/Caddyfile`. Termix keeps its sites in `/etc/caddy/sites` and adds one `import` line to the Caddyfile the first time you add a site. The old Caddyfile is kept as `Caddyfile.termix.bak`.

Other layouts show their files in Config, but a new site may not be loaded if the main config does not include its folder.

## What you can do

- Sites: see every site with its domains, web root or app, HTTPS and how many days its certificate has left. Turn sites on and off, or delete them.
- Add site: make a static, reverse proxy, PHP or redirect site from a form, with HTTPS, compression, an upload limit and its own log files. Press Preview to see the config before you save.
- Edit a site: sites made in the form open in the form again. Any site can be edited as text. Saving the text of a form site turns its form off, so your own changes are kept.
- Get certificate: certbot gets a Let's Encrypt certificate for the site's domains with its nginx or Apache plugin. A site made in the form switches to HTTPS with it. certbot renews it and reloads the server. Caddy does all of this by itself.
- Config: open any file under `/etc/nginx`, `/etc/apache2`, `/etc/httpd` or `/etc/caddy`, test the config and save. The last 10 versions of each file are kept and can be restored.
- Logs: read the end of any file in the server's log folder, or its journal, and follow it live. Access logs also show counts by status code, the top paths and the top clients.
- Server: start, stop, restart and reload each server, choose whether it starts at boot, and install nginx, Apache, Caddy or certbot.

## Safe changes

Every save, site change, restore and reload runs the server's own test first: `nginx -t`, `apachectl -t` or `caddy validate`. When the test fails, the file is put back and the server keeps running the old config. The error shows in Termix.

Old versions of changed and deleted files are kept on the host in `/var/lib/termix-web-servers/backups`.

## Alerts

Press the bell to get alerts for a host. Termix checks every minute as you and sends one alert when a web server stops and one when it runs again.

## Logs and permissions

Reading logs and following them live uses the same login. When the login is not root and sudo needs a password, live follow runs as the login user, which needs to be in the `adm` group (Debian, Ubuntu) to read the logs.

## Read only hosts

Turn on Read only in the host settings to see sites, config and logs without any way to change them.


## Reference {#reference}

### Settings

#### User

Each person sets these for themselves in **Settings**.

| Setting | Type | Default | What it does |
| --- | --- | --- | --- |
| Open the panel with the terminal | boolean | `false` | Show the Web Servers panel when a terminal opens on a host that has it. |
| Panel side | select | `"right"` | Where the panel sits next to the terminal. |
| Panel size | number | `360` | Width of the panel, or its height at the bottom, in pixels. |
| Edge button | boolean | `true` | Show a small button on the terminal edge to open the panel. |

#### Host

Set per host in the host editor, on the plugin's tab. Host defaults can set them for many hosts at once.

| Setting | Type | Default | What it does |
| --- | --- | --- | --- |
| Web Servers | boolean | `false` | Manage nginx, Apache and Caddy on this host from the Web Servers tab. |
| Use sudo | boolean | `true` | Use sudo to read and change the web server. Turn off if the login is root. |
| Read only | boolean | `false` | Show sites, config and logs but never change them on this host. |
| Panel beside the terminal | boolean | `true` | Offer the Web Servers panel on this host's terminal tabs. |

### Permissions

Give these to roles in **Settings**, **Roles**.

| Permission | Who has it at first | What it allows |
| --- | --- | --- |
| `web-servers.use` | admin, user | See web servers and sites on hosts you can reach, and change them on hosts you can edit. |

### Actions

Run these from Operations Center, Automations, the CLI (`termix ops`), the phone app or the API. See [actions](/develop/operations).

| Action | Runs on | Risk | Inputs |
| --- | --- | --- | --- |
| `web-servers.status`<br />Web server status | A host | Read only |  |
| `web-servers.list-sites`<br />List sites | A host | Read only |  |
| `web-servers.test-config`<br />Test web server config | A host | Read only | `server` |
| `web-servers.reload`<br />Reload web server | A host | Changes | `server` |
| `web-servers.restart`<br />Restart web server | A host | Changes | `server` |
| `web-servers.enable-site`<br />Turn site on | One item on a host | Changes |  |
| `web-servers.disable-site`<br />Turn site off | One item on a host | Changes |  |
| `web-servers.delete-site`<br />Delete site | One item on a host | Destructive |  |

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
| `kv:own` | Low | Remember small settings. Kept separate from other plugins. |

### API

The plugin's HTTP routes are in the [API reference](/api/web-servers/web-servers-api).

### Platforms

Linux, Windows, macOS


## Changelog {#changelog}

### 1.1.0

#### Changed

- Runs in its own process on Termix 26.11.2 and later, with no access to the server beyond what Termix allows it
- Its process stops when it has nothing to watch or run, and Termix starts it again when there is work, which saves memory on Termix 26.11.2 and later

### 1.0.0

#### Added

- See nginx, Apache and Caddy on a host with their version and state
- List every site with its domains, ports, HTTPS and certificate expiry
- Add static, reverse proxy, PHP and redirect sites from a form
- Edit any config file, with a test before every save and backups to go back to
- Turn sites on and off, start, stop, reload and restart the server
- Get a Let's Encrypt certificate for a site with certbot
- Read and follow access and error logs, with counts by status, path and client
- Install nginx, Apache, Caddy or certbot
- Get an alert when a web server stops
- A dashboard card, a panel beside the terminal and a Web Servers card in Host Metrics
- Reload, restart, test and turn sites on and off through Termix actions, and see web server state as a status tile
