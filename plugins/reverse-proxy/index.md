---
title: "Reverse Proxy"
sidebar_label: "Overview"
sidebar_position: 0
slug: "/reverse-proxy"
description: "Reverse proxy for TCP, UDP, HTTP and HTTPS with free certificates and Termix login, managed per host."
hide_title: true
custom_edit_url: null
plugin_id: "reverse-proxy"
plugin_version: "1.2.2"
plugin_latest: true
---
Reverse Proxy shares services running on your hosts through your Termix server. Routes belong to hosts and are managed in one tab. A route can be a web address with a free certificate, or a raw TCP or UDP port.

## How it works

The plugin opens its own ports on the Termix server and forwards traffic to the host you picked. It does not use the Termix web port, so you need to publish the plugin's ports yourself.

| What                     | Default  | Public port you map to it |
| ------------------------ | -------- | ------------------------- |
| HTTP (and Let's Encrypt) | 8081     | 80                        |
| HTTPS                    | 8444     | 443                       |
| TCP and UDP routes       | Your own | The same number           |

The defaults are high ports because the Termix container does not run as root and cannot open ports below 1024. In Docker Compose it looks like this:

```yaml
services:
  termix:
    ports:
      - "8080:8080"
      - "80:8081"
      - "443:8444"
      - "5432:5432"
      - "5353:5353/udp"
```

Change the HTTP and HTTPS ports in Settings, under Reverse Proxy.

## Web endpoint domain

Set Web endpoint domain in the admin settings to a domain with a wildcard DNS record pointing at this proxy, like `*.apps.example.com`, and set the Termix address. Web Endpoint's Through Termix mode then opens each page on its own temporary name under that domain, so you add one DNS record once and no route per app. Behind a tunnel or another proxy that handles HTTPS, point the wildcard name at the HTTP port. To serve HTTPS here, add a route for the wildcard name with a certificate for it. These temporary routes need a Termix login and connect access to the host, and end after 10 idle minutes.

## Manage routes

Open Reverse Proxy from a host's menu. The tab belongs to that host and lists only its routes, with status and traffic. Search, filter by status, switch a route on or off, or click one to see and change everything about it. Certificates are on their own view in the same tab.

To add a route, choose Add route and fill in the domain (web) or the public port (TCP and UDP) and the port to forward to. The route starts when you save.

The host's own settings only customize routes. Under Reverse proxy in a host's settings you can turn routes off for that host, set a different target address (to reach a container or another machine instead of the host itself), and pick the default login for new web routes.

The target is the host's own address unless a route or the host settings say otherwise.

## On the dashboard

Add the Reverse proxy card in the dashboard's edit mode. It shows how many routes are running, lists the ones that are stopped or failing, and your certificates with the soonest to expire first.

## Web routes

Point the domain's DNS record at your server, then add the route.

- Certificate: Let's Encrypt asks for a free certificate and renews it 30 days before it ends. The plugin answers the check on its HTTP port, so public port 80 must reach it. Set the certificate email in Settings first. Self-signed and your own certificate also work.
- Redirect HTTP to HTTPS: on by default when a certificate is used. If visitors reach HTTPS on a port other than 443, set the public HTTPS port.
- WebSockets work without any setting.
- When an app redirects to its own address (like `http://100.64.0.5:8080/login`), the redirect is pointed back at the route's domain. Turn on Keep the original Host header if an app also needs to see the real domain, for example to build links in its pages.
- Extra request headers, an allow list and a block list of IP addresses are available on every route.
- Use Trust any target certificate when the target serves HTTPS with a self-signed certificate.

To use another ACME certificate authority, such as a private step-ca, set Custom certificate authority in Settings to its directory address.

Use Let's Encrypt staging in Settings while you test. Staging certificates are not trusted by browsers, but they do not count against rate limits.

## Termix login in front of a route

Set Who can open it on a web route:

- Anyone: no login.
- Signed-in Termix users: visitors sign in with Termix first.
- Users with access to this host: visitors also need to be allowed to connect to the host in Termix.

Set Termix address in Settings, for example `https://termix.example.com`. A visitor without a login is sent to a sign in page on Termix, signs in right there, and is sent back with a cookie for the route's domain. Password, LDAP, passkeys and two-factor codes work on that page. SSO opens in a new tab and the page continues by itself once you are signed in. The cookie lasts as long as Login length in Settings. The cookie is only kept by the plugin and is not sent to your service.

This protects the web page. A TCP or UDP route has no login. Use the allow list on those.

## TCP and UDP routes

Pick TCP or UDP, choose the public port and the target port. Use the allow list to limit who can connect. UDP keeps one session per visitor and closes quiet ones after the idle timeout.

## Things to know

- Removing a host removes its routes.
- Routes use the address Termix has for the host. If the host is behind a jump host, set the target address to one the Termix server can reach directly.
- Ports below 1024 need extra setup in Docker. Map a public low port to a high container port as shown above.
- Not included yet: wildcard certificates, DNS challenges and load balancing across several targets.


## Reference {#reference}

### Settings

#### Admin

Set by an admin in **Settings**, under the plugin's name. It applies to everyone.

| Setting | Type | Default | What it does |
| --- | --- | --- | --- |
| HTTP port | number | `8081` | The port this plugin listens on for HTTP. Map your public port 80 to it. Needed for Let's Encrypt. |
| HTTPS port | number | `8444` | The port this plugin listens on for HTTPS. Map your public port 443 to it. |
| Listen address | string | `"0.0.0.0"` | Use 0.0.0.0 to accept connections from anywhere, or 127.0.0.1 to keep routes local. |
| Termix address | string |  | The address people use to open Termix, like https://termix.example.com. Needed for routes that ask for Termix login. |
| Certificate email | string |  | Let's Encrypt uses it for expiry notices. |
| Use Let's Encrypt staging | boolean | `false` | Test certificates that browsers do not trust. Use while setting up to avoid rate limits. |
| Custom certificate authority | string |  | The ACME directory address of another CA, like a private step-ca. Leave empty to use Let's Encrypt. |
| Login length in hours | number | `12` | How long a visitor stays signed in on a protected route. |
| Web endpoint domain | string |  | A domain with a wildcard DNS record pointing at this proxy, like *.apps.example.com. Web Endpoint's Through Termix mode opens each page on its own temporary name under it. Needs the Termix address above. Add a port after a colon if visitors use one. |

#### Host

Set per host in the host editor, on the plugin's tab. Host defaults can set them for many hosts at once.

| Setting | Type | Default | What it does |
| --- | --- | --- | --- |
| Allow reverse proxy routes | boolean | `false` | Routes for this host are managed in the Reverse Proxy tab. Turn this off to stop them. |
| Target address | string |  | Where routes send traffic. Leave empty to use this host's own address. Set it to reach a container or another machine. |
| Default login for new web routes | select | `"none"` | What new web routes on this host start with. |

### Permissions

Give these to roles in **Settings**, **Roles**.

| Permission | Who has it at first | What it allows |
| --- | --- | --- |
| `reverse-proxy.use` | admin | Open the Reverse Proxy tab and add routes to hosts you can edit. |
| `reverse-proxy.access` | admin, user | Sign in to web routes that ask for a Termix login. |

### Actions

Run these from Operations Center, Automations, the CLI (`termix ops`), the phone app or the API. See [actions](/develop/operations).

| Action | Runs on | Risk | Inputs |
| --- | --- | --- | --- |
| `reverse-proxy.list-routes`<br />List proxy routes | A host | Read only |  |
| `reverse-proxy.failing`<br />Proxy routes failing | A host | Read only |  |
| `reverse-proxy.enable-route`<br />Turn a proxy route on | One item on a host | Changes |  |
| `reverse-proxy.disable-route`<br />Turn a proxy route off | One item on a host | Destructive |  |

### Capabilities

What the plugin's code is allowed to do. Termix shows this list before you install it. See [capabilities](/develop/reference/capabilities) for all of them.

| Capability | Risk | What it means |
| --- | --- | --- |
| `network:sockets` | High | Open its own network connections. It can listen on ports and connect to any address directly, without Termix checking each connection. |
| `users:impersonate` | High | Act as other users. Runs background work with another user's access, such as scheduled jobs. Every use is written to the audit log. |
| `network:serve` | Medium | Accept connections. It opens a port on the Termix server. |
| `network:outbound` | Medium | Reach the internet. It can send requests to outside services. |
| `notify:send` | Medium | Send alerts. To you or other users, and through the channels they set up. |
| `operations:provide` | Medium | Offer actions. Its actions can be run from Automations, the CLI, the phone app and other places, by people allowed to use them. |
| `hosts:read` | Low | See your host list. Names and addresses for hosts you can already see. |
| `db:own` | Low | Store its own data. Kept in its own tables, separate from other plugins. |
| `secrets:own` | Low | Store its own secrets. Encrypted by Termix. The plugin never holds the key. |
| `kv:own` | Low | Remember small settings. Kept separate from other plugins. |
| `ui:surface` | Low | Add its own screens. Tabs, panels and settings you can hide later. |

### Services

Services are how plugins call each other. Plugin authors can use these.

| Provides | Version | Permission |
| --- | --- | --- |
| `reverse-proxy.endpoints` | 1.0.0 | `reverse-proxy.access` |

### API

The plugin's HTTP routes are in the [API reference](/api/reverse-proxy/reverse-proxy-api).

### Platforms

Linux, Windows, macOS


## Changelog {#changelog}

### 1.2.2

#### Fixed

- Phone keyboards no longer start the username on the route sign in page with a capital letter

### 1.2.1

#### Changed

- Runs in its own process on Termix 26.11.2 and later. It asks for the new Open its own network connections permission, which its listeners need

#### Fixed

- Updated node-forge and follow-redirects to releases with security fixes
- After signing in to a route, the browser always stays on that route's site

### 1.2.0

#### Added

- Web endpoint domain: one wildcard domain that lets Web Endpoint open internal web pages through Termix, with no route or DNS record per app (Plugin-Web-Endpoint #7)
- Proxy routes across hosts in the All hosts table with their addresses, turning routes on and off through Termix actions, and failing routes as a status tile
- Sign in to Termix right on the login page of a protected route, with password, LDAP, passkeys, two-factor codes and security keys. SSO opens in a new tab and the page continues by itself

#### Changed

- The login page in front of a route now looks like the Termix sign in screen and follows your theme, language and branding
- Pages use the Termix tile look, with lines between sections instead of separate boxes
- Toolbars, loading screens, back buttons and Save bars match the rest of Termix

#### Fixed

- The Open Termix button on the login page opened an error page instead of Termix
- The Reverse Proxy tab shows a loading message instead of a blank screen while it loads
- The sign in page no longer fails on PostgreSQL when the link has no valid route

#### Changed

- Needs Termix 26.11.1 or newer

### 1.1.1

#### Fixed

- Redirects from an app no longer send visitors to the target's own address, like a Tailscale IP. They now point at the route's domain, and plain http redirects move to https

### 1.1.0

#### Added

- Reverse proxy dashboard card: how many routes are running, the ones that are not, and certificates by expiry

### 1.0.0

#### Added

- TCP, UDP, HTTP and HTTPS routes for your hosts, managed from each host
- Host settings to turn routes off, set a target address and pick the default login
- Let's Encrypt, self-signed and uploaded certificates, renewed automatically, plus a setting for another ACME certificate authority
- Termix login in front of web routes
- WebSocket support, HTTP to HTTPS redirect, custom headers and IP allow and block lists
- A Reverse Proxy tab with every route, its status, traffic and certificates
