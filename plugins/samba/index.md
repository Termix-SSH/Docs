---
title: "Samba Shares"
sidebar_label: "Overview"
sidebar_position: 0
slug: "/samba"
description: "Create and manage Samba (SMB) file shares, users and permissions on your hosts from one tab."
hide_title: true
custom_edit_url: null
plugin_id: "samba"
plugin_version: "1.2.0"
plugin_latest: true
---
Samba Shares lets you share folders on your hosts over SMB from Termix. Install Samba, create shares, add users and set folder permissions from one tab. Windows, macOS, Linux and phones can then open the shares.

It talks to your hosts over SSH, the same way the terminal does. Nothing is installed on the host except Samba itself.

## Set up a host

1. The SSH user must be root, or have passwordless sudo. Check by running `sudo -n true` in a terminal on the host. If it asks for a password, add a sudoers rule for the user.
2. Open the host in Manage and turn on Samba shares.
3. Save. Open the host's menu and pick Samba Shares.
4. If Samba is not installed, press Install Samba. It works with apt, dnf, yum, pacman, apk and zypper.

## What you can do

- Shares: Create, edit and delete shares. Set the folder, comment, read only, guest access, allowed users, a write list, force user and group, masks, recycle bin and more.
- Users: Add Samba users with a password, change a password, turn an account off or on and remove it. Make Linux groups and manage who is in them.
- Browse files: The folder button on a share opens its folder in File Manager over SSH. File Manager can also open the share itself over SMB: add the SMB protocol to a host in Manage.
- Folder permissions: Set the owner, group and mode of a share's folder, and add or remove user and group ACL entries.
- Sessions: See who is connected, which shares they use and which files are open. Disconnect a session.
- Config: Edit the file Termix manages, test the config with testparm and read smb.conf.
- Logs: Read the Samba log from the journal or the log file.
- Service: Start, stop, restart or reload Samba and set it to start at boot.

## How the config is kept

Termix never rewrites your smb.conf. It adds one line at the end that includes `/etc/samba/termix.conf`, and keeps a copy of the original as `smb.conf.termix.bak`. Shares made in Termix live in that file.

Every change is written to a temporary file and checked with testparm first. If the check fails, nothing changes and you see the error.

Shares that already exist in smb.conf show up in the list with a From smb.conf badge. They are read only here. Change them in smb.conf.

Keep the include line as the last line of smb.conf. Anything added after it would end up inside the last share.

## Users

Samba keeps its own passwords. A Samba user must also be a Linux user. When you add a user that does not exist, Termix creates a Linux user without a login shell, so the account cannot be used to sign in over SSH.

Passwords go to the host over the SSH session and are never stored by Termix.

Removing a user removes the Samba account. The Linux user stays.

## Folder permissions

Samba can only give out what the folder allows. A share is open to a user when both the share settings and the folder permissions allow it. The Folder permissions section on a share changes the owner, group and mode, and adds ACL entries for single users or groups. ACLs need the acl package, which Install Samba adds.

Apply to everything inside runs the change on all files and folders below the share. Use it with care on large shares.

## Firewall and SELinux

Termix does not change your firewall. The Service view shows the command to open Samba for ufw or firewalld.

On hosts with SELinux enforcing, run `setsebool -P samba_export_all_rw on` to let Samba share folders outside the home directories.

## Limits

- Linux hosts only.
- Standalone Samba servers with local users. Domain joins and Active Directory are not managed.
- Printer sharing and the homes share are not managed.


## Reference {#reference}

### Settings

#### User

Each person sets these for themselves in **Settings**.

| Setting | Type | Default | What it does |
| --- | --- | --- | --- |
| Open the shares panel with new terminals | boolean | `false` | Show the shares panel beside every SSH terminal that has Samba on. You can still open and close it from the button on the right edge. |
| Shares panel side | select | `"right"` | Where the shares panel sits next to a terminal. |
| Shares panel size | number | `380` | Width in pixels, or height when it is at the bottom. You can also drag its edge. |
| Show the panel button | boolean | `true` | Show a small button on the right edge of a terminal that opens the shares panel. |

#### Host

Set per host in the host editor, on the plugin's tab. Host defaults can set them for many hosts at once.

| Setting | Type | Default | What it does |
| --- | --- | --- | --- |
| Samba shares | boolean | `false` | Show the Samba Shares tab for this host in its menu. |
| Show shares panel in terminals | boolean | `true` | Let the shares panel open beside this host's SSH terminal. |

### Permissions

Give these to roles in **Settings**, **Roles**.

| Permission | Who has it at first | What it allows |
| --- | --- | --- |
| `samba.use` | admin, user | Manage Samba shares, users and permissions on hosts you can edit. |

### Actions

Run these from Operations Center, Automations, the CLI (`termix ops`), the phone app or the API. See [actions](/develop/operations).

| Action | Runs on | Risk | Inputs |
| --- | --- | --- | --- |
| `samba.list-shares`<br />List Samba shares | A host | Read only |  |
| `samba.status`<br />Samba | A host | Read only |  |
| `samba.start`<br />Start Samba | A host | Changes |  |
| `samba.stop`<br />Stop Samba | A host | Destructive |  |
| `samba.restart`<br />Restart Samba | A host | Changes |  |
| `samba.reload`<br />Reload Samba | A host | Changes |  |

### Capabilities

What the plugin's code is allowed to do. Termix shows this list before you install it. See [capabilities](/develop/reference/capabilities) for all of them.

| Capability | Risk | What it means |
| --- | --- | --- |
| `ssh:connect` | High | Run commands on your servers. Any command, on hosts you connect it to, with your access. |
| `credentials:use` | Medium | Connect to your servers. It cannot see your passwords or keys. |
| `network:serve` | Medium | Accept connections. It opens a port on the Termix server. |
| `operations:provide` | Medium | Offer actions. Its actions can be run from Automations, the CLI, the phone app and other places, by people allowed to use them. |
| `hosts:read` | Low | See your host list. Names and addresses for hosts you can already see. |
| `ui:surface` | Low | Add its own screens. Tabs, panels and settings you can hide later. |

### API

The plugin's HTTP routes are in the [API reference](/api/samba/samba-shares-api).

### Platforms

Linux, Windows, macOS


## Changelog {#changelog}

### 1.2.0

#### Added

- A Browse files button on each share that opens its folder in File Manager

### 1.1.0

#### Changed

- Runs in its own process on Termix 26.11.2 and later, with no access to the server beyond what Termix allows it

### 1.0.1

#### Added

- Start, stop, restart and reload Samba through Termix actions, list shares across hosts and see whether Samba runs as a status tile
- Dashboard card with Samba state, shares and sessions on every host
- Shares panel beside SSH terminals

#### Fixed

- Notes at the top of the tab no longer squeeze their text to one word per line
- Every view in the tab shows a loading message instead of a blank screen while it loads
- The Back button in a group's members stays pinned at the bottom

#### Changed

- Needs Termix 26.11.1 or newer
- Pages use the Termix tile look, with lines between sections instead of separate boxes
- Toolbars, loading screens, back buttons and Save bars match the rest of Termix

### 1.0.0

#### Added

- A Samba Shares tab for each host to install and manage Samba over SSH
- Create, edit and delete shares, with a tested config before every change
- Samba users, passwords and Linux groups
- Folder owner, mode and ACL entries for shares
- Connected users, open files and disconnecting a session
- A config editor with testparm, a log viewer and service controls
