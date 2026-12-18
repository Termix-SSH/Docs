---
title: "OPKSSH"
sidebar_label: "Overview"
sidebar_position: 0
slug: "/opkssh"
description: "Connect to hosts with short-lived OpenPubkey SSH certificates after signing in with your identity provider."
hide_title: true
custom_edit_url: null
plugin_id: "opkssh"
plugin_version: "1.0.4"
plugin_latest: true
---
OPKSSH lets you connect to hosts with short-lived SSH certificates from [OpenPubkey](https://github.com/openpubkey/opkssh). You sign in with your identity provider, like Google, Microsoft or your own Keycloak, and Termix gets a certificate that lasts 24 hours. No passwords or long-lived keys on your hosts.

On first use the plugin downloads its pinned opkssh binary and verifies its checksum. For an offline server, put the matching release binary in the directory named by OPKSSH_BUNDLED_DIR before starting Termix. Keep its release filename.

## Before you start

- Each host needs OPKSSH installed and set up to trust your identity provider and your user. Follow the [OPKSSH install guide](https://github.com/openpubkey/opkssh#getting-started).
- An OAuth client at your identity provider, with a client ID and secret.

## Set it up

1. Install the plugin from the Plugins tab.
2. Open Settings, OPKSSH and copy the Redirect URI. It looks like `https://termix.example.com/plugin-api/opkssh/callback`. Register it as an allowed redirect URI with every identity provider you use.
3. Connect to an OPKSSH host once (see below). Termix writes a starter config file the first time.
4. Edit the config file. In Docker it is `/app/data/plugin-data/opkssh/config.yml`. Add your provider:

   ```yaml
   providers:
     - alias: google
       issuer: https://accounts.google.com
       client_id: YOUR_CLIENT_ID
       client_secret: YOUR_CLIENT_SECRET
       scopes: openid email profile
       access_type: offline
       prompt: consent
   ```

   See the [OPKSSH config docs](https://github.com/openpubkey/opkssh/blob/main/docs/config.md) for other providers.

Leave `redirect_uris` out. In OPKSSH it only lists localhost ports for its own listener. Termix gives your identity provider the public Redirect URI itself.

## Use it on a host

1. Open the host in Manage.
2. Set Authentication Method to OPKSSH and save.
3. Connect. Termix asks you to sign in. Press Sign in with your provider (or Open Browser to Authenticate), sign in, and the connection carries on. Finish within five minutes, or the sign in times out and you can try again.

The certificate is kept for 24 hours, so you sign in about once a day. It works for the terminal, file manager, Docker and every other plugin that connects over SSH.

## Troubleshooting

- The config file can't be written: In Docker, make sure `/app/data` is a volume the container's user can write.
- The provider says the redirect URI is wrong: Register the exact Redirect URI from settings, including the scheme. Behind a reverse proxy, make sure it sends `X-Forwarded-Proto`.
- The host refuses the certificate: Check the host's OPKSSH policy lists your email and provider.

## Environment variables

This plugin reads some environment variables on the Termix server. See the [reference](/plugins/opkssh#environment-variables) for the list.


## Reference {#reference}

### Environment variables

Set these on the Termix server, for example under `environment:` in your compose file. See [environment variables](/configure/environment-variables) for the ones core and other plugins read.

| Variable | Default | What it does |
| --- | --- | --- |
| `OPKSSH_VERSION` | `v0.19.2` | Use another opkssh release than the one Termix pins. Needs OPKSSH_SHA256 too. |
| `OPKSSH_SHA256` |  | SHA-256 of the opkssh binary for OPKSSH_VERSION. OPKSSH_SHA256_AMD64 and OPKSSH_SHA256_ARM64 set it per CPU. |
| `OPKSSH_SHA256_AMD64` |  | SHA-256 of the x64 binary for OPKSSH_VERSION. |
| `OPKSSH_SHA256_ARM64` |  | SHA-256 of the ARM64 binary for OPKSSH_VERSION. |
| `OPKSSH_BUNDLED_DIR` | `opkssh-bundled` | Folder with a copy of opkssh baked into the image, used before downloading. |

### Capabilities

What the plugin's code is allowed to do. Termix shows this list before you install it. See [capabilities](/develop/reference/capabilities) for all of them.

| Capability | Risk | What it means |
| --- | --- | --- |
| `process:spawn` | High | Run programs on this machine. Programs run on the Termix server itself, not on your hosts. |
| `auth:provide` | High | Handle sign in. It can add a login method, a second factor or an SSH sign-in type. |
| `network:sockets` | High | Open its own network connections. It can listen on ports and connect to any address directly, without Termix checking each connection. |
| `network:outbound` | Medium | Reach the internet. It can send requests to outside services. |
| `network:serve` | Medium | Accept connections. It opens a port on the Termix server. |
| `db:own` | Low | Store its own data. Kept in its own tables, separate from other plugins. |
| `files:own` | Low | Store its own files. In its own folder on disk, separate from other plugins. |
| `secrets:own` | Low | Store its own secrets. Encrypted by Termix. The plugin never holds the key. |
| `hosts:read` | Low | See your host list. Names and addresses for hosts you can already see. |
| `ui:surface` | Low | Add its own screens. Tabs, panels and settings you can hide later. |

### API

The plugin's HTTP routes are in the [API reference](/api/opkssh/opkssh-api).

### Platforms

Linux, Windows, macOS


## Changelog {#changelog}

### 1.0.4

#### Changed

- Runs in its own process on Termix 26.11.2 and later, with no access to the server beyond what Termix allows it
- Your Termix login cookies are no longer passed to the OPKSSH sign in page
- Its screens run in a sandboxed frame on Termix 26.11.2 and later
- Terminals load its sign in part only for hosts that use it or go through a jump host, so they open faster and use less memory

#### Fixed

- Pins opkssh 0.19.2 instead of 0.16.0, which brings security fixes in the libraries it is built with

### 1.0.3

#### Changed

- The page you land on after signing in now matches the Termix look and follows your theme and language

### 1.0.2

#### Changed

- The plugin name and description show in your language

#### Fixed

- Signing in never showed the browser dialog when the config had a default_provider or a single provider, since OPKSSH then skips its provider chooser

### 1.0.1

#### Changed

- Translated into every supported language

### 1.0.0

#### Added

- First release
- Adds the OPKSSH auth type to hosts
- Sign in with your identity provider in the browser
- Certificates last 24 hours, so you sign in once a day
- Uses a pinned, checksum verified `opkssh` release
