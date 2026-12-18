---
title: "Users"
sidebar_label: "Overview"
sidebar_position: 0
slug: "/user-manager"
description: "Manage the user accounts, groups, passwords and SSH keys on your hosts."
hide_title: true
custom_edit_url: null
plugin_id: "user-manager"
plugin_version: "1.1.0"
plugin_latest: true
---
Users manages the accounts on a Linux host over SSH. Each host gets its own tab with its users, groups and sessions.

## Set up a host

1. Make sure Termix logs in to the host as root, or as a user with passwordless sudo, or save the host's Sudo Password.
2. Open the host in Manage and turn on the Users setting.
3. Open the host menu and choose Users.

Without root or sudo you can still see accounts, but password states show as unknown and nothing can be changed.

## What you can do

- Users: see every account with its groups, shell and password state. System accounts are behind a filter.
- New users: set the name, full name, shell, home folder, groups, sudo and an optional password.
- Passwords: set a password, or make the user pick a new one at the next login.
- Access: give or take sudo, and lock or unlock an account.
- SSH keys: add and remove the keys in `~/.ssh/authorized_keys`.
- Groups: create and delete groups and change who is in them.
- Sessions: see who is logged in and recent logins.

## Locking an account

Lock turns off the password and expires the account, so SSH keys stop working too. Unlock undoes both.

## Safety

Root and the user Termix logs in as can't be locked or deleted, and the login user can't lose sudo. These checks also run on the host itself, so a request can't get around them. Removing the only way to log in to a host is still possible in other ways, so take care with passwords and keys.

## Passwords

A password travels over SSH inside the script and is set with `chpasswd`. It never shows up in a command line, and it is not stored in Termix or written to the audit log.

## Sudo

Sudo here means being in the `sudo` or `wheel` group. Rules in `/etc/sudoers` are not read or changed. Removing a user from the group does not end sessions they already have.

## In Host Metrics

With [Host Metrics](/guide/stats) installed, Users fills its Users card.

## Limits

- Accounts from LDAP or another directory show up, but changes only work on local accounts.
- Alpine needs the `shadow` package for `useradd` and `usermod`.
- SSH keys with options like `from=` are shown and marked, and new keys with options can't be added here.


## Reference {#reference}

### Settings

#### Host

Set per host in the host editor, on the plugin's tab. Host defaults can set them for many hosts at once.

| Setting | Type | Default | What it does |
| --- | --- | --- | --- |
| Users | boolean | `false` | Manage user accounts and groups on this host from the Users tab. |
| Use sudo | boolean | `true` | Use sudo to read and change accounts. Turn off if the login is root. |
| Read only | boolean | `false` | Show accounts but never change them on this host. |

### Permissions

Give these to roles in **Settings**, **Roles**.

| Permission | Who has it at first | What it allows |
| --- | --- | --- |
| `user-manager.use` | admin, user | See accounts on hosts you can reach, and change them on hosts you can edit. |

### Actions

Run these from Operations Center, Automations, the CLI (`termix ops`), the phone app or the API. See [actions](/develop/operations).

| Action | Runs on | Risk | Inputs |
| --- | --- | --- | --- |
| `user-manager.list-users`<br />List users | A host | Read only |  |
| `user-manager.empty-passwords`<br />Accounts without a password | A host | Read only |  |
| `user-manager.lock`<br />Lock user | One item on a host | Changes |  |
| `user-manager.unlock`<br />Unlock user | One item on a host | Changes |  |
| `user-manager.delete-user`<br />Delete user | One item on a host | Destructive |  |

### Capabilities

What the plugin's code is allowed to do. Termix shows this list before you install it. See [capabilities](/develop/reference/capabilities) for all of them.

| Capability | Risk | What it means |
| --- | --- | --- |
| `credentials:read` | Critical | See your passwords and keys. It can read the stored secret for any host you can reach. |
| `ssh:connect` | High | Run commands on your servers. Any command, on hosts you connect it to, with your access. |
| `credentials:use` | Medium | Connect to your servers. It cannot see your passwords or keys. |
| `network:serve` | Medium | Accept connections. It opens a port on the Termix server. |
| `operations:provide` | Medium | Offer actions. Its actions can be run from Automations, the CLI, the phone app and other places, by people allowed to use them. |
| `hosts:read` | Low | See your host list. Names and addresses for hosts you can already see. |
| `ui:surface` | Low | Add its own screens. Tabs, panels and settings you can hide later. |

### API

The plugin's HTTP routes are in the [API reference](/api/user-manager/users-api).

### Platforms

Linux, Windows, macOS


## Changelog {#changelog}

### 1.1.0

#### Changed

- Runs in its own process on Termix 26.11.2 and later, with no access to the server beyond what Termix allows it

### 1.0.0

#### Added

- Lock, unlock and delete users through Termix actions, and see accounts with an empty password as a status tile
- See every account on a host with its groups, shell and password state
- Create users with a home folder, shell, groups, sudo and a password
- Set passwords, lock accounts and make users pick a new password
- Add and remove the SSH keys a user can log in with
- Create groups and change who is in them
- See who is logged in and recent logins
- A Users card in Host Metrics

#### Changed

- Needs Termix 26.11.1 or newer
