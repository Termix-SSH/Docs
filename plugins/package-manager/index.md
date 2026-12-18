---
title: "Packages"
sidebar_label: "Overview"
sidebar_position: 0
slug: "/package-manager"
description: "See and install updates on your hosts, search, install and remove packages, and read the package history."
hide_title: true
custom_edit_url: null
plugin_id: "package-manager"
plugin_version: "1.2.0"
plugin_latest: true
---
Packages manages the software on a Linux host over SSH. Each host gets its own tab for updates, installed packages, search, history and repositories.

## Set up a host

1. Make sure Termix logs in to the host as root, or as a user with passwordless sudo, or save the host's Sudo Password.
2. Open the host in Manage and turn on the Packages setting.
3. Open the host menu and choose Packages.

It works with apt, dnf, yum, zypper, pacman and apk, and with Flatpak, Snap and Homebrew next to them. Without root or sudo you can still see everything, but nothing can be changed.

## What you can do

- Updates: see what can be updated, with security updates first. Update one, pick some or upgrade everything.
- Refresh index: download the newest package lists. Updates are read from the list the host already has.
- Installed: browse and filter installed packages, remove them or hold them at their version.
- Search: find a package in the host's repositories and install it.
- History: read recent package changes.
- Repositories: see where the host installs from. Change these on the host.

A notice shows when the host needs a reboot to finish an update.

## Flatpak, Snap and Homebrew

When a host has Flatpak, Snap or Homebrew, a Package manager picker shows above the views. Pick one to see its updates, installed apps, search, history and remotes or taps, and to install, update, remove or hold. A host with only these and no system package manager opens on the first one.

- Flatpak: system wide apps and runtimes. Hold uses `flatpak mask`.
- Snap: Hold uses `snap refresh --hold`. Snaps that need classic confinement can't be installed here.
- Homebrew: always runs as the user that owns the Homebrew folder, never as root. Hold uses `brew pin`. Search shows formula names only.

Pending updates from all of them count toward the dashboard card and the update alerts.

## Long actions

Installs and upgrades can take several minutes. The tab shows that one is running and then shows the end of its output. On Debian and Ubuntu, config files you changed are kept.

## Dashboard card

The Package updates card lists pending updates on every host with Packages on, with security updates and reboots marked. Each host is checked once an hour unless you press Check again.

## In Host Metrics

With [Host Metrics](/guide/stats) installed, Packages fills its Packages card.

## Limits

- Arch only supports full upgrades, so single updates are turned off there.
- Security updates are marked on apt, dnf and yum only.
- Holds work on apt, dnf, yum and zypper. dnf and yum need the versionlock plugin.
- History is not available on apk or Homebrew, and Snap has no repository list.
- Reboot detection works on Debian, Ubuntu and zypper hosts, and on RHEL hosts with `needs-restarting`.


## Reference {#reference}

### Settings

#### User

Each person sets these for themselves in **Settings**.

| Setting | Type | Default | What it does |
| --- | --- | --- | --- |
| Open the updates panel with new terminals | boolean | `false` | Show the updates panel beside every SSH terminal that has Packages on. You can still open and close it from the button on the right edge. |
| Updates panel side | select | `"right"` | Where the updates panel sits next to a terminal. |
| Updates panel size | number | `380` | Width in pixels, or height when it is at the bottom. You can also drag its edge. |
| Show the panel button | boolean | `true` | Show a small button on the right edge of a terminal that opens the updates panel. |

#### Host

Set per host in the host editor, on the plugin's tab. Host defaults can set them for many hosts at once.

| Setting | Type | Default | What it does |
| --- | --- | --- | --- |
| Packages | boolean | `false` | Manage packages and updates on this host from the Packages tab. |
| Use sudo | boolean | `true` | Use sudo to install, update and remove packages. Turn off if the login is root. |
| Read only | boolean | `false` | Show packages and updates but never change them on this host. |
| Show updates panel in terminals | boolean | `true` | Let the updates panel open beside this host's SSH terminal. |
| Alert on security updates | boolean | `false` | Send an alert when this host has security updates or needs a reboot. Checked when updates are read, about once an hour. |

### Permissions

Give these to roles in **Settings**, **Roles**.

| Permission | Who has it at first | What it allows |
| --- | --- | --- |
| `package-manager.use` | admin, user | See packages and updates on hosts you can reach, and change them on hosts you can edit. |

### Actions

Run these from Operations Center, Automations, the CLI (`termix ops`), the phone app or the API. See [actions](/develop/operations).

| Action | Runs on | Risk | Inputs |
| --- | --- | --- | --- |
| `package-manager.list-updates`<br />List package updates | A host | Read only |  |
| `package-manager.updates`<br />Pending updates | A host | Read only |  |
| `package-manager.upgrade-all`<br />Upgrade all packages | A host | Changes |  |
| `package-manager.install`<br />Install packages | A host | Changes | `package` |
| `package-manager.remove`<br />Remove packages | A host | Destructive | `package` |

### Capabilities

What the plugin's code is allowed to do. Termix shows this list before you install it. See [capabilities](/develop/reference/capabilities) for all of them.

| Capability | Risk | What it means |
| --- | --- | --- |
| `credentials:read` | Critical | See your passwords and keys. It can read the stored secret for any host you can reach. |
| `ssh:connect` | High | Run commands on your servers. Any command, on hosts you connect it to, with your access. |
| `credentials:use` | Medium | Connect to your servers. It cannot see your passwords or keys. |
| `network:serve` | Medium | Accept connections. It opens a port on the Termix server. |
| `operations:provide` | Medium | Offer actions. Its actions can be run from Automations, the CLI, the phone app and other places, by people allowed to use them. |
| `notify:send` | Medium | Send alerts. To you or other users, and through the channels they set up. |
| `hosts:read` | Low | See your host list. Names and addresses for hosts you can already see. |
| `ui:surface` | Low | Add its own screens. Tabs, panels and settings you can hide later. |
| `kv:own` | Low | Remember small settings. Kept separate from other plugins. |

### API

The plugin's HTTP routes are in the [API reference](/api/package-manager/packages-api).

### Platforms

Linux, Windows, macOS


## Changelog {#changelog}

### 1.2.0

#### Added

- Flatpak, Snap and Homebrew: pick them next to the system package manager to see updates, installed apps, search, history and remotes, and to install, update, remove and hold. Homebrew runs as the user that owns it
- Their pending updates count toward the dashboard card and the update alerts

### 1.1.0

#### Changed

- Runs in its own process on Termix 26.11.2 and later, with no access to the server beyond what Termix allows it

### 1.0.0

#### Added

- Upgrade, install and remove packages through Termix actions, and see pending updates as a status tile
- See pending updates with security updates marked, and install one, some or all
- Refresh the package index and see when a reboot is needed
- Browse installed packages, remove them or hold them at their version
- Search for packages and install them
- Read the package history and the list of repositories
- Works with apt, dnf, yum, zypper, pacman and apk
- A dashboard card with pending updates on every host and a Packages card in Host Metrics
- Needs Termix 26.11.1 or newer
