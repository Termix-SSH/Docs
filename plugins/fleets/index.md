---
title: "Fleets"
sidebar_label: "Overview"
sidebar_position: 0
slug: "/fleets"
description: "Group hosts into fleets and run commands, package actions and file transfers on all of them at once."
hide_title: true
custom_edit_url: null
plugin_id: "fleets"
plugin_version: "1.3.1"
plugin_latest: true
---
A fleet is a group of hosts you treat as one thing. Instead of opening five servers and typing the same command five times, you put them in a fleet and run it once.

Fleets are useful for anything you manage as a set: all your web servers, everything in one rack, every machine that needs the same update.

## Creating a fleet

Open Fleets from the sidebar and press Create Fleet. A fleet needs a name. You can also give it a description, a color, and tag rules.

## How membership works

A fleet gets its hosts from two places, and it adds them together:

- Hosts you add by hand. Open the fleet, press Manage Members, and tick the hosts you want.
- Tag rules. Give the fleet a list of tags. Any host carrying one of those tags joins automatically.

Tag rules are the reason fleets stay useful over time. If your fleet matches the tag `web`, then every new host you tag `web` joins on its own. You never have to remember to add it.

Tags are matched exactly. A rule for `web` matches a host tagged `web`, but not one tagged `web-server` or `Web`.

A host only appears once even if it matches both ways. Fleets only ever contain hosts you own.

Removing a host from a fleet only takes it off the hand-picked list. If it still matches a tag rule, it stays. To take it out for good, remove the tag or change the rule.

## Running a command on every host

Open a fleet and pick Run command. Type the command once and Termix runs it on every host in the fleet at the same time.

You get a result for each host separately, so you can see exactly which ones worked and which did not. One host failing does not stop the rest. Termix works on up to 10 hosts at a time.

These variables get filled in per host, the same ones snippets use:

| Variable               | What it becomes                   |
| ---------------------- | --------------------------------- |
| `$HOST`                | The host address                  |
| `$USER`                | The SSH username                  |
| `$PORT`                | The SSH port                      |
| `$NAME`                | The host name in Termix           |
| `$INPUT_1`, `$INPUT_2` | Values you type in before running |

Each host gets 60 seconds to finish. You need edit access to a host for it to be included.

## Moving files to and from every host

The Transfer tab does two things:

- Push sends one file to the same path on every host in the fleet. Good for pushing out a config file or a script.
- Pull grabs the same path from every host and downloads them together as a zip. Inside the zip each host gets its own folder, so nothing overwrites anything.

Files are capped at 200 MB per transfer. You need edit access on a host for it to take part.

## Installing packages

The Packages tab installs, removes, or upgrades packages across the fleet. Termix works out which package manager each host uses, so a mixed fleet of apt and dnf machines is fine.

Package actions run with sudo using the host's stored sudo password, and they need manage access, which is a higher bar than running a normal command. Upgrades can take a while, so each host gets up to 10 minutes.

## Sharing a fleet

Share gives other users or roles access to the hosts that are in the fleet right now. You pick the access level and can set it to expire after a number of hours.

Sharing a fleet is a one time snapshot of its hosts right now. Hosts that join later are not shared. Share again to include them.

## Access is always checked per host

Being in a fleet never grants access to anything. Termix checks your permission on every host separately, every time, and quietly skips the ones you are not allowed to touch. A fleet is a convenience for grouping, not a way around permissions.

## Inventory

Fleets also collect basic facts about each host, like the OS and kernel. See [inventory](#inventory).

## With other plugins

- [Automations](/plugins/automations) can watch a fleet, so new hosts are covered on their own.
- With [Snippets](/guide/snippets) on, you can run a saved snippet on a fleet.
- Run a command and report is an action for [Operations Center](/plugins/operations-center). It runs one command on one host and returns stdout, stderr, the exit code and how long it took, without failing on a non zero exit. AI tools reach it through the Operations Center MCP server as `fleets__exec`, with an optional time limit in seconds. It needs the Run fleet actions permission and edit access to the host, every run is audited, and by default each run from MCP waits for someone to approve it in Approvals.

## Permissions

| Permission       | What it allows                                                 |
| ---------------- | -------------------------------------------------------------- |
| `fleets.view`    | See fleets, members and inventory.                             |
| `fleets.manage`  | Create, edit and delete fleets, change members and share them. |
| `fleets.execute` | Run commands, package actions and file transfers on a fleet.   |


## Inventory {#inventory}

Inventory answers a simple question: what is actually running on these machines? It collects the basics from every host in a fleet so you can see them side by side instead of connecting to each one.

### Collecting inventory

Open a fleet, go to the Inventory tab, and press refresh. Termix connects to each host, reads a few facts, and stores them.

For each host it records:

| Field           | What it is                                          |
| --------------- | --------------------------------------------------- |
| OS              | The operating system name and version               |
| Kernel          | The running kernel version                          |
| Architecture    | The CPU architecture, like `x86_64` or `aarch64`    |
| Hostname        | The machine's own hostname                          |
| Uptime          | How long the machine has been running               |
| IP              | The address Termix connects to                      |
| Package manager | The package tool found on the host, like apt or dnf |

The check is quick and read only. It does not change anything on the host.

### Viewing inventory

The Inventory tab inside the fleet shows a card for each host. For a bigger view, open the inventory as its own tab, where you get a full table you can sort by any column and search through.

This is the fastest way to answer things like which machines are still on an old kernel, or which ones have been up for a suspiciously long time.

### How the data is stored

Inventory is a snapshot, not a history. Each refresh replaces the previous result for that host, so you always see the state from the last time you collected it. The tab shows when each snapshot was taken.

Opening the tab does not connect to anything. It reads what was stored last time, so it loads instantly and works even if a host is currently offline. Press refresh when you want fresh numbers.

Hosts that are offline or unreachable during a refresh keep their old snapshot, and the rest of the fleet still updates.


## Reference {#reference}

### Settings

#### Admin

Set by an admin in **Settings**, under the plugin's name. It applies to everyone.

| Setting | Type | Default | What it does |
| --- | --- | --- | --- |
| Retries after a connection timeout | number | `2` | How many more times a fleet action tries a host whose SSH connection timed out. Only the failed hosts try again, and nothing runs twice. |
| Seconds between retries | number | `5` | How long to wait before trying a timed out host again. |

#### User

Each person sets these for themselves in **Settings**.

| Setting | Type | Default | What it does |
| --- | --- | --- | --- |
| Always show buttons | boolean | `false` | Keep the share, edit and delete buttons under each fleet visible. Turn off to show them only on hover. |

### Permissions

Give these to roles in **Settings**, **Roles**.

| Permission | Who has it at first | What it allows |
| --- | --- | --- |
| `fleets.view` | user | See fleets, their members and inventory. |
| `fleets.manage` | user | Create, edit and delete fleets, change membership, and share fleets with other users or roles. |
| `fleets.execute` | user | Run commands and package actions across a fleet, and transfer files to and from its member hosts. |

### Actions

Run these from Operations Center, Automations, the CLI (`termix ops`), the phone app or the API. See [actions](/develop/operations).

| Action | Runs on | Risk | Inputs |
| --- | --- | --- | --- |
| `fleets.list-fleets`<br />List fleets | The server | Read only |  |
| `fleets.run-command`<br />Run a command | A host | Changes | `command` |
| `fleets.exec`<br />Run a command and report | A host | Destructive | `command`, `timeoutSeconds` |

### Capabilities

What the plugin's code is allowed to do. Termix shows this list before you install it. See [capabilities](/develop/reference/capabilities) for all of them.

| Capability | Risk | What it means |
| --- | --- | --- |
| `credentials:read` | Critical | See your passwords and keys. It can read the stored secret for any host you can reach. |
| `ssh:connect` | High | Run commands on your servers. Any command, on hosts you connect it to, with your access. |
| `hosts:write` | Medium | Create and change hosts. It can add hosts and edit the ones you already have. |
| `credentials:use` | Medium | Connect to your servers. It cannot see your passwords or keys. |
| `network:serve` | Medium | Accept connections. It opens a port on the Termix server. |
| `operations:provide` | Medium | Offer actions. Its actions can be run from Automations, the CLI, the phone app and other places, by people allowed to use them. |
| `hosts:read` | Low | See your host list. Names and addresses for hosts you can already see. |
| `db:own` | Low | Store its own data. Kept in its own tables, separate from other plugins. |
| `ui:surface` | Low | Add its own screens. Tabs, panels and settings you can hide later. |

### Works with other plugins

Works better with: [snippets](/guide/snippets) ^1.0.0.

### Services

Services are how plugins call each other. Plugin authors can use these.

| Provides | Version | Permission |
| --- | --- | --- |
| `fleets.access` | 1.0.0 | `fleets.view` |

### API

The plugin's HTTP routes are in the [API reference](/api/fleets/fleets-api).

### Platforms

Linux, Windows, macOS


## Changelog {#changelog}

### 1.3.1

#### Fixed

- Run fleet package actions without sudo when the SSH session is already root

### 1.3.0

#### Added

- Run a command and report: runs one command on a host and gives back its output and exit code, even when it fails. Offered to AI tools through the Operations Center MCP server, where each run waits for approval by default

### 1.2.1

#### Changed

- The fleets panel puts search, its buttons and the add button on one row on Termix 26.11.2 and later
- Runs in its own process on Termix 26.11.2 and later, with no access to the server beyond what Termix allows it
- The settings button in the Fleets panel opens the Fleets page in Settings

#### Fixed

- Fleet commands keep filling $HOST, $USER and $INPUT values when Snippets runs in its own process

### 1.2.0

#### Added

- Run a command as a Termix action, so it can roll out across hosts from Operations Center and Automations with a result per host in run history
- A Fleets dashboard card with each fleet and its host count, and a list action for the assistant and the CLI
- Fleets and their hosts sync to linked desktop apps (#5)

#### Changed

- Needs Termix 26.11.1 or newer
- Settings and the inventory use the Termix tile look
- Form labels match the rest of Termix
- Toolbars, loading screens, back buttons and Save bars match the rest of Termix

### 1.1.0

#### Added

- Fleet actions try a host again when its SSH connection times out, only for the hosts that failed, with admin settings for how many tries and how long to wait

### 1.0.2

#### Added

- Pick a snippet in a fleet's Run command tab to run it on every host in the fleet

#### Changed

- The plugin name and description show in your language

### 1.0.1

#### Fixed

- Fleet commands, package actions and file transfers no longer time out after 30 seconds
- Fleet commands can run for up to an hour per host

### 1.0.0

#### Added

- First release
- Group hosts by hand or with tag rules, so new hosts join on their own
- Run one command on every host and see each result
- Install, remove or upgrade packages across the fleet
- Push and pull files on every host
- Collect an inventory of OS, kernel, architecture and uptime
- Share a fleet with users or roles
