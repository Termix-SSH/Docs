---
title: "ACME Certificates"
sidebar_label: "Overview"
sidebar_position: 0
slug: "/acme-ssl"
description: "Gets the Termix HTTPS certificate from Let's Encrypt or any ACME provider and renews it for you."
hide_title: true
custom_edit_url: null
plugin_id: "acme-ssl"
plugin_version: "1.2.1"
plugin_latest: true
---
ACME Certificates gets the HTTPS certificate Termix serves from Let's Encrypt, or any other ACME certificate authority, and renews it before it runs out. The new certificate is swapped in without a restart.

Use it when Termix serves HTTPS itself. If a reverse proxy like Caddy or Traefik handles HTTPS for you, you don't need this plugin.

## Before you start

- A public domain name that points at your Termix server, like `termix.example.com`.
- One of:
  - Port 80 on that domain reaching Termix, for the HTTP challenge. In Docker, publish it: `"80:8080"`.
  - A Cloudflare API token with `Zone:DNS:Edit` on the domain, for the DNS challenge. Port 80 can stay closed.
  - Or the DNS plugin with a login for the domain, for the DNS challenge at any provider it supports. Port 80 can stay closed.
- Port `8443` published, so the certificate can be served. See [HTTPS](/configure/https).

## Set it up

1. Install the plugin from the Plugins tab.
2. Open Settings, then ACME Certificates.
3. Fill in Domain and Email.
4. Pick a Certificate authority. Try Let's Encrypt (staging) first if you are testing. Staging certificates are not trusted by browsers, but they don't count against Let's Encrypt's rate limits.
5. Pick a Challenge type. For the Cloudflare DNS challenge, paste your Cloudflare API token. For the DNS plugin challenge, add a login for your domain in the DNS plugin first. No token is needed here.
6. Turn on Renew automatically and save.
7. Press Request certificate now.

Once it is issued, Termix serves it over HTTPS at once. The status at the top of the page shows the names it covers, who issued it and when it expires.

## Renewing

With Renew automatically on, the plugin checks twice a day. It gets a new certificate when there is none, when it doesn't cover the domain any more, or when it expires within 30 days. If a renewal fails, admins get an alert.

The SSL page in Settings shows that ACME Certificates renews the certificate. If you turn the plugin off, the last certificate keeps being served until it expires.

## On the dashboard

Admins can add the HTTPS certificate card in the dashboard's edit mode. It shows how many days the certificate has left, turning orange under 14 days and red under 3, the last error, and a button to renew now.

## Another certificate authority

Pick Custom ACME directory and paste the authority's directory URL. It must be https. This works with Buypass, step-ca and other authorities that don't need external account binding (EAB). ZeroSSL needs EAB, so it does not work yet.

## Troubleshooting

- The HTTP challenge fails: Let's Encrypt has to reach `http://your-domain/.well-known/acme-challenge/` from the internet. Check port 80 is forwarded to Termix and nothing else answers it first. Behind a reverse proxy, forward that path to Termix too.
- The DNS challenge fails: Check the token has `Zone:DNS:Edit` on the right zone.
- Rate limited: Let's Encrypt limits how often you can ask for the same domain. Use staging while you test.


## Reference {#reference}

### Settings

#### Admin

Set by an admin in **Settings**, under the plugin's name. It applies to everyone.

| Setting | Type | Default | What it does |
| --- | --- | --- | --- |
| Renew automatically | boolean | `false` | Check twice a day and get a new certificate when there is none, it does not cover the domain, or it expires within 30 days. |
| Domain | string |  | The public domain name for the certificate. |
| Email | string |  | Contact email for the ACME account and expiry notices. |
| Certificate authority | select | `"letsencrypt"` | Where to get the certificate. Use staging to test without hitting Let's Encrypt rate limits. |
| ACME directory URL | string |  | Only for a custom certificate authority. Must be an https URL. |
| Challenge type | select | `"http-01"` | How to prove you own the domain. |
| Cloudflare API token | secret |  | Scoped token with Zone:DNS:Edit permission for your domain. |

### Permissions

Give these to roles in **Settings**, **Roles**.

| Permission | Who has it at first | What it allows |
| --- | --- | --- |
| `acme-ssl.manage` | admin | See the certificate status and request a new certificate now. |

### Actions

Run these from Operations Center, Automations, the CLI (`termix ops`), the phone app or the API. See [actions](/develop/operations).

| Action | Runs on | Risk | Inputs |
| --- | --- | --- | --- |
| `acme-ssl.certificate`<br />HTTPS certificate | The server | Read only |  |
| `acme-ssl.request`<br />Request a certificate now | The server | Changes |  |

### Capabilities

What the plugin's code is allowed to do. Termix shows this list before you install it. See [capabilities](/develop/reference/capabilities) for all of them.

| Capability | Risk | What it means |
| --- | --- | --- |
| `system:tls` | Critical | Manage certificates. It can replace the certificate Termix serves over HTTPS and answer domain checks from certificate authorities. |
| `users:impersonate` | High | Act as other users. Runs background work with another user's access, such as scheduled jobs. Every use is written to the audit log. |
| `network:outbound` | Medium | Reach the internet. It can send requests to outside services. |
| `network:serve` | Medium | Accept connections. It opens a port on the Termix server. |
| `notify:send` | Medium | Send alerts. To you or other users, and through the channels they set up. |
| `operations:provide` | Medium | Offer actions. Its actions can be run from Automations, the CLI, the phone app and other places, by people allowed to use them. |
| `kv:own` | Low | Remember small settings. Kept separate from other plugins. |
| `secrets:own` | Low | Store its own secrets. Encrypted by Termix. The plugin never holds the key. |
| `ui:surface` | Low | Add its own screens. Tabs, panels and settings you can hide later. |

### Services

Services are how plugins call each other. Plugin authors can use these.

| Uses | Version | Optional |
| --- | --- | --- |
| `dns.records` | ^1.0.0 | yes |

### API

The plugin's HTTP routes are in the [API reference](/api/acme-ssl/acme-certificates-api).

### Platforms

Linux, Windows, macOS


## Changelog {#changelog}

### 1.2.1

#### Changed

- Runs in its own process on Termix 26.11.2 and later, with no access to the server beyond what Termix allows it

#### Fixed

- Updated node-forge and follow-redirects to releases with security fixes

### 1.2.0

#### Added

- A DNS plugin challenge type that answers the DNS challenge at any provider the DNS plugin supports
- How long the HTTPS certificate has left shows as a status tile, with Request a certificate now as its fix through Termix actions

#### Changed

- Needs Termix 26.11.1 or newer
- Toolbars, loading screens, back buttons and Save bars match the rest of Termix

### 1.1.0

#### Added

- HTTPS certificate dashboard card: days left on the certificate, the last error and a button to renew now

### 1.0.2

#### Changed

- The plugin name and description show in your language

### 1.0.1

#### Changed

- Translated into every supported language

### 1.0.0

#### Added

- First release
- Certificates from Let's Encrypt or any ACME directory
- HTTP challenge on port 80, or a Cloudflare DNS challenge when port 80 is closed
- Renews before the certificate expires and alerts admins when a renewal fails
- Swaps in the new certificate without a restart
