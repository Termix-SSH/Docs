---
title: "Termix Identity"
sidebar_label: "Overview"
sidebar_position: 0
slug: "/termix-identity"
description: "Publish your SSH public keys under a public handle and run your own SSH certificate authority."
hide_title: true
custom_edit_url: null
plugin_id: "termix-identity"
plugin_version: "1.1.2"
plugin_latest: true
---
Termix Identity gives you a public handle with a URL that serves your current SSH public keys, like GitHub's `github.com/<you>.keys`. Add your keys to any server with one command. It can also run your own SSH certificate authority.

## Claim a handle

Open ID from the sidebar. Pick a handle (lowercase letters, numbers, `-` and `_`) and create your Termix ID.

Your keys are now served at a URL like:

```
https://termix.example.com/plugin-api/termix-identity/u/yourhandle
```

Anyone can read it, like any public key. It never serves private keys.

## Publish keys

Press Add key and pick one of three ways:

- Generate a new Ed25519 key pair. The public key is published, the private key is downloaded to you, and you can save it as a [credential](/guide/credentials) at the same time.
- Paste a public key you already have.
- Import the public key of a credential saved in Termix.

Turn a published key off without removing it.

## Add your keys to a server

The panel shows a one-line command to run on a server:

```bash
curl -fsSL https://termix.example.com/plugin-api/termix-identity/u/yourhandle >> ~/.ssh/authorized_keys
```

It adds the keys you publish now. It doesn't update later. To keep a server in step, run it from cron, or use the certificate authority below.

## Certificate authority

Instead of copying keys to every server, trust your CA once and sign keys with it.

1. Turn on the CA in the ID panel.
2. Run the trust command it shows on each server, as root. It tells `sshd` to accept certificates from your CA.
3. Hover a key and press the certificate button, then enter the user names it is for (its principals), like `root`, and press Issue. Only Ed25519 keys can be signed.

Certificates expire on their own. To cut off every certificate at once, rotate the CA and run the trust command again on each server. Until a server has the new CA key, it still accepts the old certificates.

The CA's public key is also served, at `/u/yourhandle/ca`.

Who can use it is set by the `termix-identity.use` permission. Admins and users have it at first.


## Reference {#reference}

### Permissions

Give these to roles in **Settings**, **Roles**.

| Permission | Who has it at first | What it allows |
| --- | --- | --- |
| `termix-identity.use` | admin, user | Claim a public handle, publish SSH keys and run a certificate authority. |

### Capabilities

What the plugin's code is allowed to do. Termix shows this list before you install it. See [capabilities](/develop/reference/capabilities) for all of them.

| Capability | Risk | What it means |
| --- | --- | --- |
| `network:serve` | Medium | Accept connections. It opens a port on the Termix server. |
| `credentials:use` | Medium | Connect to your servers. It cannot see your passwords or keys. |
| `credentials:write` | Medium | Save new credentials. It can add passwords and keys to your saved credentials. |
| `db:own` | Low | Store its own data. Kept in its own tables, separate from other plugins. |
| `secrets:own` | Low | Store its own secrets. Encrypted by Termix. The plugin never holds the key. |
| `ui:surface` | Low | Add its own screens. Tabs, panels and settings you can hide later. |

### API

The plugin's HTTP routes are in the [API reference](/api/termix-identity/termix-identity-api).

### Platforms

Linux, Windows, macOS


## Changelog {#changelog}

### 1.1.2

#### Fixed

- Copy buttons work on servers opened over plain HTTP

### 1.1.1

#### Changed

- Runs in its own process on Termix 26.11.2 and later, with no access to the server beyond what Termix allows it
- The ID badge on published credentials is a plain value the credential list draws, with no frame per row (needs Termix 26.11.2)

#### Fixed

- The public CA key link works without signing in

### 1.1.0

#### Added

- A certificate issued for a key that came from a saved login is stored on that login, so the next connection uses it

#### Changed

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
- Publish your public keys under a handle
- Add your keys to any server with one command
- Generate new keys or import saved ones
- Your own SSH certificate authority
