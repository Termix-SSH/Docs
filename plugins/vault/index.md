---
title: "SSH Certificate Signer"
sidebar_label: "Overview"
sidebar_position: 0
slug: "/vault"
description: "Connect to hosts with short-lived SSH certificates signed by HashiCorp Vault or OpenBao."
hide_title: true
custom_edit_url: null
plugin_id: "vault"
plugin_version: "1.2.0"
plugin_latest: true
---
SSH Certificate Signer lets you connect to hosts with short-lived SSH certificates signed by [HashiCorp Vault](https://www.vaultproject.io/) or [OpenBao](https://openbao.org/). When you connect, you sign in to your Vault or OpenBao server with OIDC, it signs a throwaway key, and Termix uses that key for the connection. No token, password or long-lived key is stored in Termix.

OpenBao is a fork of Vault with the same API, so both work the same way. Pick which one you use on each signer profile.

## Before you start

- The SSH secrets engine set up to sign client keys, and your hosts set to trust its CA. See the [Vault docs](https://developer.hashicorp.com/vault/docs/secrets/ssh/signed-ssh-certificates) or the [OpenBao docs](https://openbao.org/docs/secrets/ssh/signed-ssh-certificates/).
- The OIDC auth method set up with your identity provider. See the [Vault docs](https://developer.hashicorp.com/vault/docs/auth/jwt) or the [OpenBao docs](https://openbao.org/docs/auth/jwt/).

## Set it up

1. Install the plugin from the Plugins tab.
2. Open Settings, SSH Certificate Signer and copy the Redirect URI, like `https://termix.example.com/plugin-api/vault/oidc/callback`. Add it to `allowed_redirect_uris` on each OIDC role Termix signs in with.
3. If your server is on your own network, an admin lists it under Allowed private signer hosts.

## Make a signer profile

A profile says how to talk to your server. Open a host in Manage, set Authentication Method to Vault or OpenBao, and press Manage signer profiles, then New profile:

| Field              | What it is                                                             |
| ------------------ | ---------------------------------------------------------------------- |
| Signer             | HashiCorp Vault or OpenBao.                                            |
| Server Address     | Like `https://vault.example.com` or `https://openbao.example.com`.     |
| Namespace          | For Vault Enterprise or OpenBao namespaces.                            |
| OIDC Auth Mount    | Where the OIDC auth method is mounted. `oidc` by default.              |
| OIDC Role          | The OIDC role to sign in with.                                         |
| SSH Secrets Mount  | Where the SSH engine is mounted. `ssh-client-signer` by default.       |
| SSH Signer Role    | The SSH role that decides the certificate's principals and extensions. |
| Valid Principals   | Principals to ask for, comma separated.                                |
| Ephemeral Key Type | The throwaway key's type. `ssh-ed25519` by default.                    |

Admins can turn on Share with all users so everyone can pick the profile. Profiles sync with the desktop app.

## Use it on a host

Set Authentication Method to Vault or OpenBao, pick a Signer Profile and save. When you connect, Termix asks you to sign in in the browser, then carries on.

It works for the terminal, file manager, Docker and every other plugin that connects over SSH. A host's profile can only be changed by its owner, and it has to be a shared profile or one the owner made.

## Permissions

| Permission    | What it allows                                        |
| ------------- | ----------------------------------------------------- |
| `vault.use`   | Make profiles and connect to hosts that use a signer. |
| `vault.share` | Share a profile with everyone. Admins only at first.  |

The permission names still start with `vault` because the plugin id is `vault`.


## Reference {#reference}

### Settings

#### Admin

Set by an admin in **Settings**, under the plugin's name. It applies to everyone.

| Setting | Type | Default | What it does |
| --- | --- | --- | --- |
| Allowed private signer hosts | textarea |  | Private or loopback Vault or OpenBao hostnames or IPs that anyone's own profile may use. Shared profiles and profiles made by people who can share already may. Separate entries with commas or new lines. |

### Permissions

Give these to roles in **Settings**, **Roles**.

| Permission | Who has it at first | What it allows |
| --- | --- | --- |
| `vault.use` | admin, user | Create signer profiles and connect to hosts that use Vault or OpenBao. |
| `vault.share` | admin | Mark a signer profile as shared so every user can pick it. |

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

### API

The plugin's HTTP routes are in the [API reference](/api/vault/ssh-certificate-signer-api).

### Platforms

Linux, Windows, macOS


## Changelog {#changelog}

### 1.2.0

#### Changed

- Runs in its own process on Termix 26.11.2 and later, with no access to the server beyond what Termix allows it
- Terminals load its sign in part only for hosts that use it or go through a jump host, so they open faster and use less memory
- The terminal sign in looks like the Step CA and OPKSSH ones: an Open Browser to Authenticate button opens the sign in page, instead of a popup that opened by itself
- Form fields use the same background as the rest of Termix

### 1.1.0

#### Added

- OpenBao support: pick HashiCorp Vault or OpenBao on each signer profile

#### Changed

- Renamed to SSH Certificate Signer
- The page you land on after signing in now matches the Termix look and follows your theme and language
- Needs Termix 26.11.1 or newer

#### Fixed

- Generated SSH keys always work. About 1 in 256 ed25519 keys used to come out unreadable

### 1.0.2

#### Changed

- The plugin name and description show in your language

### 1.0.1

#### Changed

- Translated into every supported language

### 1.0.0

#### Added

- First release
- Adds the Vault auth type to hosts
- Sign in to Vault with OIDC when you connect
- Never stores a Vault token or long-lived key
- Reusable signer profiles you can share with everyone
- A personal profile only reaches a private or internal Vault address when an admin allows that host
