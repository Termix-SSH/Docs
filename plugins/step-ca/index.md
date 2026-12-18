---
title: "Step CA"
sidebar_label: "Overview"
sidebar_position: 0
slug: "/step-ca"
description: "Connect to hosts with short-lived SSH certificates from a smallstep step-ca server."
hide_title: true
custom_edit_url: null
plugin_id: "step-ca"
plugin_version: "1.1.0"
plugin_latest: true
---
Step CA lets you connect to hosts with short-lived SSH certificates from a [smallstep step-ca](https://smallstep.com/docs/step-ca/) server. You sign in with your identity provider in the browser, the CA signs a certificate, and Termix uses it until it expires. No passwords or long-lived keys on your hosts.

No `step` binary is needed on the Termix server.

## Before you start

- A step-ca server with SSH certificates on and an OIDC provisioner, set up with your identity provider. See [smallstep's SSH guide](https://smallstep.com/docs/tutorials/ssh-certificate-login/).
- Your hosts set to trust the CA's SSH user key.

## Set it up

1. Install the plugin from the Plugins tab.
2. Open Settings, Step CA:
   - CA URL: your CA's https address.
   - Root fingerprint (SHA-256): from `step ca bootstrap` or `step certificate fingerprint root_ca.crt`.
   - OIDC provisioner name: the provisioner's name on the CA.
3. Copy the Redirect URI, like `https://termix.example.com/plugin-api/step-ca/callback`, and register it with the identity provider behind the provisioner.
4. If the CA or your identity provider is on your own network, list their hosts under Allowed private Step CA hosts.
5. Save.

Leave the CA URL, fingerprint and provisioner empty to turn Step CA off.

## Use it on a host

1. Open the host in Manage.
2. Set Authentication Method to Step CA and save.
3. Connect. Termix asks you to sign in with your identity provider in the browser, then carries on.

The certificate is kept until it expires, so you only sign in again after that. It works for the terminal, file manager, Docker and every other plugin that connects over SSH.

## More than one Termix server

Several Termix servers behind one load balancer already share a database, and sign in state goes through it, so a sign in started on one server finishes there even when the identity provider sends you back to another. Nothing else to set up.


## Reference {#reference}

### Settings

#### Admin

Set by an admin in **Settings**, under the plugin's name. It applies to everyone.

| Setting | Type | Default | What it does |
| --- | --- | --- | --- |
| CA URL | string |  | The https URL of your smallstep CA. Leave the CA URL, fingerprint and provisioner empty to turn Step CA off. |
| Root fingerprint (SHA-256) | string |  | The root certificate fingerprint, as shown by step ca bootstrap. |
| OIDC provisioner name | string |  | The name of the CA's OIDC provisioner. Then choose "Step CA" as a host's authentication type. |
| Allowed private Step CA hosts | textarea |  | Private hosts the Step CA certificate flow may contact: the CA itself and, if internal, your identity provider. Separate them with commas or new lines. |
| Require the host username in the certificate | boolean | `true` | Turn off when your CA puts other principals in the certificate and the server maps them to the login name, for example with AuthorizedPrincipalsFile. |

### Capabilities

What the plugin's code is allowed to do. Termix shows this list before you install it. See [capabilities](/develop/reference/capabilities) for all of them.

| Capability | Risk | What it means |
| --- | --- | --- |
| `auth:provide` | High | Handle sign in. It can add a login method, a second factor or an SSH sign-in type. |
| `network:outbound` | Medium | Reach the internet. It can send requests to outside services. |
| `network:serve` | Medium | Accept connections. It opens a port on the Termix server. |
| `db:own` | Low | Store its own data. Kept in its own tables, separate from other plugins. |
| `secrets:own` | Low | Store its own secrets. Encrypted by Termix. The plugin never holds the key. |
| `ui:surface` | Low | Add its own screens. Tabs, panels and settings you can hide later. |
| `kv:own` | Low | Remember small settings. Kept separate from other plugins. |

### API

The plugin's HTTP routes are in the [API reference](/api/step-ca/step-ca-api).

### Platforms

Linux, Windows, macOS


## Changelog {#changelog}

### 1.1.0

#### Changed

- Runs in its own process on Termix 26.11.2 and later, with no access to the server beyond what Termix allows it
- Several Termix servers share sign in state through their shared database, so Redis is no longer needed
- Terminals load its sign in part only for hosts that use it or go through a jump host, so they open faster and use less memory

### 1.0.3

#### Changed

- The page you land on after signing in now matches the Termix look and follows your theme and language
- Needs Termix 26.11.1 or newer

#### Fixed

- Generated SSH keys always work. About 1 in 256 ed25519 keys used to come out unreadable

### 1.0.2

#### Added

- Require the host username in the certificate, an admin setting that is on by default. Turn it off for a CA that puts other principals in the certificate and lets the server map them

#### Changed

- The plugin name and description show in your language

### 1.0.1

#### Changed

- Translated into every supported language

### 1.0.0

#### Added

- First release
- Adds the Step CA auth type to hosts
- Sign in with your identity provider in the browser
- Certificates are kept until they expire
- No `step` binary needed
- Several Termix servers can share sign in state through Redis
