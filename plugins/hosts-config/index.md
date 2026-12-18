---
title: "Hosts Config"
sidebar_label: "Overview"
sidebar_position: 0
slug: "/hosts-config"
description: "Keep hosts, folders and sharing in a YAML or JSON file. Termix loads them as read only hosts and reloads when the file changes."
hide_title: true
custom_edit_url: null
plugin_id: "hosts-config"
plugin_version: "1.2.1"
plugin_latest: true
---
Hosts Config loads hosts from a file you keep next to your deployment, for example in git. The file is the source of truth for those hosts: they show a lock in Termix, open read only, and can't be edited, deleted or reshared there. Each user can still pin them and change their order.

Hosts that are not in the file keep working as normal, unless the file turns on strict mode.

## Set it up

1. Install Hosts Config from the Plugins tab.
2. Mount the file into the container and point `TERMIX_HOSTS_CONFIG` at it. Keep it outside Termix's data folder, which plugins can't read.
3. Restart Termix. The file loads a few seconds after start.

```yaml
services:
  termix:
    image: ghcr.io/termix-ssh/termix:latest
    environment:
      TERMIX_HOSTS_CONFIG: /config/hosts.yaml
      WEB1_PASSWORD: ${WEB1_PASSWORD}
    volumes:
      - ./hosts.yaml:/config/hosts.yaml:ro
    secrets:
      - deploy_key

secrets:
  deploy_key:
    file: ./deploy_key
```

The file can be YAML (`.yaml`, `.yml`) or JSON (`.json`).

## Full example

```yaml
version: 1

# true blocks adding hosts by hand in the editor, imports and other plugins
strict: false

# The user that owns every host unless a host names its own owner
owner: admin

# Shares here go to every host in the folder and its subfolders
folders:
  - path: Production
    share:
      - { role: ops, level: connect }

hosts:
  # A bastion with a key from a Docker secret
  - id: bastion
    name: Bastion
    ip: 203.0.113.10
    port: 22
    username: jump
    key: { file: /run/secrets/deploy_key }
    folder: Production

  # A web server that jumps through the bastion and uses a saved credential
  - id: web-1
    name: Web 1
    ip: 10.0.0.5
    username: deploy
    credential: Deploy key
    jumpHosts: [bastion]
    folder: Production / Web
    tags: [web, linux]
    notes: Runs nginx and the API.
    pin: true
    plugins:
      docker: true
      tunnels: false
    share:
      - { user: alice, level: view }

  # Monitoring only: status and metrics, but no terminal or file manager
  - id: nas
    name: NAS
    ip: 10.0.0.20
    username: monitor
    password: { env: NAS_PASSWORD }
    statusCheckEnabled: true
    plugins:
      ssh-terminal: false
      file-manager: false
      docker: false

  # A Windows box over RDP
  - id: win-1
    name: Windows 1
    connectionType: rdp
    ip: 10.0.0.30
    port: 3389
    enableSsh: false
    protocolAuth:
      rdp:
        username: Administrator
        password: { env: WIN1_PASSWORD }

  # VNC with a saved credential
  - id: lab-vnc
    connectionType: vnc
    ip: 10.0.0.40
    port: 5900
    enableSsh: false
    protocolAuth:
      vnc: { credential: Lab VNC }

  # Telnet to a switch, owned by another user
  - id: switch-1
    owner: netadmin
    connectionType: telnet
    ip: 10.0.1.2
    port: 23
    enableSsh: false
```

## Hosts

| Field                                                    | What it is                                                                                                                                                                                                                                                                                                                                                  |
| -------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `id`                                                     | Required. A stable name for the host in this file: letters, numbers, dot, dash and underscore. Keep it the same so a reload updates the host instead of making a new one.                                                                                                                                                                                   |
| `name`                                                   | The name shown in Termix. Defaults to the id.                                                                                                                                                                                                                                                                                                               |
| `connectionType`                                         | `ssh` (the default), `rdp`, `vnc`, `telnet` or any protocol a plugin adds.                                                                                                                                                                                                                                                                                  |
| `ip`, `port`                                             | Required address. `port` defaults to 22 for SSH and is required for other protocols.                                                                                                                                                                                                                                                                        |
| `username`                                               | The login name.                                                                                                                                                                                                                                                                                                                                             |
| `owner`                                                  | The username that owns the host. Defaults to the top level `owner`.                                                                                                                                                                                                                                                                                         |
| `folder`                                                 | The folder path, with `/` between levels, like `Production / Web`.                                                                                                                                                                                                                                                                                          |
| `tags`                                                   | A list, or comma separated text.                                                                                                                                                                                                                                                                                                                            |
| `notes`                                                  | Free text.                                                                                                                                                                                                                                                                                                                                                  |
| `pin`                                                    | Pinned when the host is first made. After that each user pins it themselves.                                                                                                                                                                                                                                                                                |
| `authType`                                               | `password`, `key`, `credential`, `agent`, `none` or a type a plugin adds. Guessed from what you set when left out.                                                                                                                                                                                                                                          |
| `credential`                                             | The name of a credential the owner saved in Termix.                                                                                                                                                                                                                                                                                                         |
| `password`, `key`, `keyPassword`, `sudoPassword`         | Secrets. See below.                                                                                                                                                                                                                                                                                                                                         |
| `keyType`                                                | The key type, when it can't be detected.                                                                                                                                                                                                                                                                                                                    |
| `enableSsh`, `sshPort`                                   | Whether the host has SSH, and its port when the host's main protocol is something else.                                                                                                                                                                                                                                                                     |
| `statusCheckEnabled`, `statusCheckInterval`              | The status dot check, and how often it runs in seconds.                                                                                                                                                                                                                                                                                                     |
| `forceKeyboardInteractive`, `overrideCredentialUsername` | The same switches as in the host editor.                                                                                                                                                                                                                                                                                                                    |
| `sshOptions`                                             | Keepalive, legacy algorithms, agent and environment options, as in a Termix export.                                                                                                                                                                                                                                                                         |
| `jumpHosts`                                              | A list of host ids from this file, in order.                                                                                                                                                                                                                                                                                                                |
| `protocolAuth`                                           | Logins for other protocols, keyed by protocol id. Each takes `username`, `password`, `credential`, `authType` (`direct`, `credential` or `none`) and `fields` for the protocol's extra fields. Set a protocol to `null` to remove its login.                                                                                                                |
| `plugins`                                                | Plugin features for this host, keyed by plugin id. `true` or `false` turns the plugin's host switch on or off (for example `ssh-terminal`, `file-manager`, `docker`, `tunnels`, `tmux-monitor`, `session-recording`, `web-endpoint`). An object sets that plugin's host settings, with `enabled` for the switch. A plugin that is not installed is skipped. |
| `share`                                                  | Who else can reach the host. See below.                                                                                                                                                                                                                                                                                                                     |

Fields you leave out follow the host defaults set in Settings, as for hosts made in the editor.

## Secrets

Never put passwords or keys in the file itself. Every secret field takes one of:

- `{ env: NAME }` reads an environment variable of the Termix container.
- `{ file: /path }` reads a file, like a Docker or Kubernetes secret. A trailing newline is dropped.
- `credential: Name` on a host or a protocol login uses a credential the owner saved in Termix. The name must match exactly one of the owner's credentials.

Plain text still works but is logged as a warning on every load. A missing env var or file stops the whole load.

Termix reads these for the plugin, which needs the Read secrets the server holds access for it. Termix's own variables (such as `JWT_SECRET` or `ENCRYPTION_KEY`), its key files and anything in its data folder are refused. Each secret can be up to 64 KiB.

Secrets are read when the file loads and stored encrypted, like any host. Change the env var or file and reload to update them.

## Sharing

`share` is a list of `{ user: name, level }` or `{ role: name, level }`. The level is `connect` (the default), `view`, `edit` or `manage`. Folder shares are added to every host in that folder. When a host gets the same user or role twice, the higher level wins.

The file is the whole list: shares added in Termix are removed on the next load, and sharing can't be changed in Termix for these hosts.

## Reloads

Termix checks the file every few seconds and loads it when it changes. Admins can also reload it in Settings, Hosts Config, which also shows the file, how many hosts it manages, when it last applied and every problem it found.

Each load first checks the whole file: the format, the ids, users, roles, credentials and secrets. If anything is wrong nothing is written, the problems are listed in Settings and the server log, and the last good load stays in place.

When the file applies, hosts are matched by `id`:

- A new id makes a new host.
- A known id updates that host in place, so its shares, recordings and history stay.
- An id that is gone from the file deletes its host.
- A host deleted in Termix some other way comes back on the next load.
- Changing a host's `owner` moves it by deleting and making it again.

A file with `hosts: []` deletes every host it made. A missing or broken file deletes nothing.

If a single host fails to write, for example because a plugin refused one of its settings, the rest still apply. That host is listed under the hosts that could not be written, and the next load tries again.

## What stays with each user

Pins, order and each user's own settings, like their personal plugin settings, stay theirs. A user with a share can still set their own login for the host when the share allows it.

## Strict mode

With `strict: true` nobody can add hosts by hand: the Add host buttons are hidden, and the editor, imports, desktop sync and other plugins are refused. Hosts that were added before stay and keep working.

## Turning it off

Unset `TERMIX_HOSTS_CONFIG`, or turn off the plugin, and the hosts it made become normal hosts again that their owner can edit.

## Environment variables

This plugin reads some environment variables on the Termix server. See the [reference](/plugins/hosts-config#environment-variables) for the list.


## Reference {#reference}

### Settings

#### Admin

Set by an admin in **Settings**, under the plugin's name. It applies to everyone.

| Setting | Type | Default | What it does |
| --- | --- | --- | --- |
| Alert when the hosts file has problems | boolean | `true` | Send admins an alert when the hosts file cannot be read or some hosts are not applied. |

### Environment variables

Set these on the Termix server, for example under `environment:` in your compose file. See [environment variables](/configure/environment-variables) for the ones core and other plugins read.

| Variable | Default | What it does |
| --- | --- | --- |
| `TERMIX_HOSTS_CONFIG` |  | Path to the hosts file (.yaml, .yml or .json). Unset means the plugin loads nothing and locks no hosts. |

### Permissions

Give these to roles in **Settings**, **Roles**.

| Permission | Who has it at first | What it allows |
| --- | --- | --- |
| `hosts-config.manage` | admin | See the hosts file status and reload it. |

### Actions

Run these from Operations Center, Automations, the CLI (`termix ops`), the phone app or the API. See [actions](/develop/operations).

| Action | Runs on | Risk | Inputs |
| --- | --- | --- | --- |
| `hosts-config.status`<br />Hosts file | The server | Read only |  |
| `hosts-config.reload`<br />Reload hosts file | The server | Changes |  |

### Capabilities

What the plugin's code is allowed to do. Termix shows this list before you install it. See [capabilities](/develop/reference/capabilities) for all of them.

| Capability | Risk | What it means |
| --- | --- | --- |
| `users:impersonate` | High | Act as other users. Runs background work with another user's access, such as scheduled jobs. Every use is written to the audit log. |
| `config:secrets` | High | Read secrets the server holds. Environment variables and files on the server, except Termix's own keys. |
| `hosts:write` | Medium | Create and change hosts. It can add hosts and edit the ones you already have. |
| `hosts:lock` | Medium | Manage hosts as read only. Hosts it manages can't be edited, deleted or reshared by anyone else. |
| `credentials:use` | Medium | Connect to your servers. It cannot see your passwords or keys. |
| `network:serve` | Medium | Accept connections. It opens a port on the Termix server. |
| `notify:send` | Medium | Send alerts. To you or other users, and through the channels they set up. |
| `operations:provide` | Medium | Offer actions. Its actions can be run from Automations, the CLI, the phone app and other places, by people allowed to use them. |
| `db:own` | Low | Store its own data. Kept in its own tables, separate from other plugins. |
| `hosts:read` | Low | See your host list. Names and addresses for hosts you can already see. |
| `ui:surface` | Low | Add its own screens. Tabs, panels and settings you can hide later. |

### API

The plugin's HTTP routes are in the [API reference](/api/hosts-config/hosts-config-api).

### Platforms

Linux, Windows, macOS


## Changelog {#changelog}

### 1.2.1

#### Fixed

- Load the hosts file when TERMIX_HOSTS_CONFIG is set

### 1.2.0

#### Changed

- Runs in its own process on Termix 26.11.2 and later, with no access to the server beyond what Termix allows it
- Termix reads the hosts file and the `{ env }` and `{ file }` secrets it points at for the plugin. Secrets need the new Read secrets the server holds access, which an admin approves with the update. Termix's own keys and data folder can't be used as secrets
- The hosts file must sit outside Termix's data folder

#### Fixed

- A reload only writes the hosts that changed, so a large hosts file no longer times out when one host changes

### 1.1.0

#### Added

- Reload the hosts file through Termix actions and see whether it applied as a status tile
- An alert to admins when the hosts file cannot be read or some hosts are not applied, with a setting to turn it off

#### Changed

- Needs Termix 26.11.1 or newer

### 1.0.0

#### Added

- Load hosts, folders and sharing from the YAML or JSON file named by TERMIX_HOSTS_CONFIG
- Hosts from the file are read only in Termix and keep their id across reloads
- Secrets from env vars, files or saved credentials by name
- Per host plugin switches and settings
- Reload when the file changes or from the admin settings, with every problem listed
- Strict mode that blocks adding hosts by hand
