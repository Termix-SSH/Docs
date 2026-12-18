---
title: "Certificates"
sidebar_label: "Overview"
sidebar_position: 0
slug: "/certificates"
description: "See, issue and renew TLS certificates on your hosts with certbot and acme.sh, and get an alert before they expire."
hide_title: true
custom_edit_url: null
plugin_id: "certificates"
plugin_version: "1.1.0"
plugin_latest: true
---
Certificates manages the TLS certificates on a Linux host over SSH. Each host gets its own tab for its certbot and acme.sh certificates. For the HTTPS certificate of Termix itself, use [ACME SSL](/plugins/acme-ssl).

## Set up a host

1. Make sure Termix logs in to the host as root, or as a user with passwordless sudo, or save the host's Sudo Password.
2. Open the host in Manage and turn on the Certificates setting.
3. Open the host menu and choose Certificates.
4. If neither client is installed, press Install certbot.

## What you can do

- Certificates: see every certificate with its days left, soonest first.
- Issue: get a new certificate with the standalone, web root or DNS challenge.
- Renew: renew one certificate or everything that is due. Certbot also has a dry run.
- Revoke: mark a certificate as invalid and remove it.
- Stop managing: remove a certificate from the client without revoking it.
- Inspect: read a certificate file on the host, or check what a server sends over TLS, as seen from the host.
- Renewal: see whether a timer or cron job renews certificates on its own.

## Challenges

- Standalone: the client runs a small web server on port 80, so nothing else may use that port.
- Web root: the client puts a file in your web server's folder. The folder must be inside `/var/www`, `/srv` or `/usr/share/nginx`.
- DNS: the client adds a DNS record through your provider's API. Wildcards need this one.

DNS API tokens are set up on the host. For certbot, install the DNS plugin and enter the path of its credentials file. For acme.sh, set the provider's variables once on the host, and enter the name without `dns_`, like `cf`. Termix never reads these files.

## Alerts

Press the bell to get alerts for a host. It is checked every 6 hours as you, and you get one alert when a certificate gets close to expiring and one when it expires. Set how close with the Warn before expiry host setting.

## Dashboard card

The Certificates card lists the certificates that expire next across your hosts. Each host is checked once an hour unless you press Check again.

## In Host Metrics

With [Host Metrics](/guide/stats) installed, Certificates fills its SSL card.

## Limits

- acme.sh is read from the home of root, or of the login user without sudo.
- acme.sh has no dry run.
- Certificates made by other tools don't show in the list. Use Inspect to read them.
- On RHEL, certbot needs the EPEL repository.


## Reference {#reference}

### Settings

#### User

Each person sets these for themselves in **Settings**.

| Setting | Type | Default | What it does |
| --- | --- | --- | --- |
| Open the certificates panel with new terminals | boolean | `false` | Show the certificates panel beside every SSH terminal that has Certificates on. You can still open and close it from the button on the right edge. |
| Certificates panel side | select | `"right"` | Where the certificates panel sits next to a terminal. |
| Certificates panel size | number | `380` | Width in pixels, or height when it is at the bottom. You can also drag its edge. |
| Show the panel button | boolean | `true` | Show a small button on the right edge of a terminal that opens the certificates panel. |

#### Host

Set per host in the host editor, on the plugin's tab. Host defaults can set them for many hosts at once.

| Setting | Type | Default | What it does |
| --- | --- | --- | --- |
| Certificates | boolean | `false` | Manage TLS certificates on this host from the Certificates tab. |
| Use sudo | boolean | `true` | Use sudo to read and change certificates. Turn off if the login is root. |
| Read only | boolean | `false` | Show certificates but never change them on this host. |
| Warn before expiry | number | `14` | Certificates with this many days or fewer left show as expiring and send an alert. |
| Show certificates panel in terminals | boolean | `true` | Let the certificates panel open beside this host's SSH terminal. |

### Permissions

Give these to roles in **Settings**, **Roles**.

| Permission | Who has it at first | What it allows |
| --- | --- | --- |
| `certificates.use` | admin, user | See certificates on hosts you can reach, and change them on hosts you can edit. |

### Actions

Run these from Operations Center, Automations, the CLI (`termix ops`), the phone app or the API. See [actions](/develop/operations).

| Action | Runs on | Risk | Inputs |
| --- | --- | --- | --- |
| `certificates.list`<br />List certificates | A host | Read only |  |
| `certificates.expiring`<br />Certificates expiring | A host | Read only |  |
| `certificates.renew`<br />Renew certificate | One item on a host | Changes |  |
| `certificates.renew-all`<br />Renew all certificates | A host | Changes |  |
| `certificates.revoke`<br />Revoke certificate | One item on a host | Destructive |  |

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

The plugin's HTTP routes are in the [API reference](/api/certificates/certificates-api).

### Platforms

Linux, Windows, macOS


## Changelog {#changelog}

### 1.1.0

#### Changed

- Runs in its own process on Termix 26.11.2 and later, with no access to the server beyond what Termix allows it

### 1.0.0

#### Added

- Renew and revoke through Termix actions, and see expiring certificates as a status tile
- See every certbot and acme.sh certificate on a host with its days left
- Issue certificates with the standalone, web root or DNS challenge
- Renew one or all certificates, with a dry run for certbot
- Revoke or stop managing a certificate
- Read any certificate file, or check what a server sends over TLS
- See how automatic renewal is set up
- Get an alert before a certificate expires
- A dashboard card with the certificates that expire next and a Certificates card in Host Metrics
