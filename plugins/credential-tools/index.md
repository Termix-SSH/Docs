---
title: "Credential Tools"
sidebar_label: "Overview"
sidebar_position: 0
slug: "/credential-tools"
description: "Generate SSH keys, check them and copy a public key to a host."
hide_title: true
custom_edit_url: null
plugin_id: "credential-tools"
plugin_version: "1.3.0"
plugin_latest: true
---
:::note
Since Termix 27.1, Termix makes keys and puts them on hosts itself. You do not need this plugin. See [credentials](/guide/credentials).
:::

Credential Tools adds key helpers to Termix: make a new SSH key, check one you have, and put a public key on a host.

## Generate a key

In the credential editor, choose SSH key and pick Ed25519, ECDSA or RSA (2048, 3072 or 4096 bits). Termix fills in the private and public key. If you typed a passphrase first, the new private key is protected with it.

## Get the public key

Use Generate from private key next to the public key field to work out the public key of a private key you pasted in. A private key kept in a secret source works too.

## Check a key pair

The tools can tell the type of a private or public key and check that a public key belongs to a private key. The editor uses this when you paste keys in.

## Deploy a key to a host

Each key credential in the Credentials list has a Deploy button. Pick one of your hosts and Termix connects over SSH and adds the public key to the host's `~/.ssh/authorized_keys`. A key that is already there is left alone.

- You need to be allowed to view credentials and edit hosts.
- You can only deploy to hosts you own.
- Every deploy is written to the audit log.

## Permissions

The Use credential tools permission lets a role use the plugin.


## Reference {#reference}

### Permissions

Give these to roles in **Settings**, **Roles**.

| Permission | Who has it at first | What it allows |
| --- | --- | --- |
| `credential-tools.use` | user | Generate and check SSH keys and copy a public key to a host. |

### Actions

Run these from Operations Center, Automations, the CLI (`termix ops`), the phone app or the API. See [actions](/develop/operations).

| Action | Runs on | Risk | Inputs |
| --- | --- | --- | --- |
| `credential-tools.list-keys`<br />List SSH keys | The server | Read only |  |
| `credential-tools.deploy-key`<br />Add SSH key to host | A host | Changes | `key` |

### Capabilities

What the plugin's code is allowed to do. Termix shows this list before you install it. See [capabilities](/develop/reference/capabilities) for all of them.

| Capability | Risk | What it means |
| --- | --- | --- |
| `credentials:read` | Critical | See your passwords and keys. It can read the stored secret for any host you can reach. |
| `ssh:connect` | High | Run commands on your servers. Any command, on hosts you connect it to, with your access. |
| `network:serve` | Medium | Accept connections. It opens a port on the Termix server. |
| `credentials:use` | Medium | Connect to your servers. It cannot see your passwords or keys. |
| `operations:provide` | Medium | Offer actions. Its actions can be run from Automations, the CLI, the phone app and other places, by people allowed to use them. |
| `hosts:read` | Low | See your host list. Names and addresses for hosts you can already see. |
| `ui:surface` | Low | Add its own screens. Tabs, panels and settings you can hide later. |

### Platforms

Linux, Windows, macOS


## Changelog {#changelog}

### 1.3.0

#### Added

- Generate RSA 3072 and RSA 4096 SSH keys

#### Fixed

- Deploy key to host opens its dialog again instead of doing nothing

### 1.2.0

#### Changed

- Runs in its own process on Termix 26.11.2 and later, with no access to the server beyond what Termix allows it
- Form fields use the same background as the rest of Termix

### 1.1.0

#### Added

- Add an SSH key to a host's authorized_keys through Termix actions, so one key can go to many hosts in a rollout
- The assistant and MCP can list your SSH key names

#### Changed

- Needs Termix 26.11.1 or newer

### 1.0.0

#### Added

- Generate Ed25519, ECDSA and RSA key pairs in the credential editor
- Get the public key from a private key, detect key types and check that a key pair matches
- Deploy a key credential's public key to a host's authorized keys, written to the audit log
