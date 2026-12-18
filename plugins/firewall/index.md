---
title: "Firewall"
sidebar_label: "Overview"
sidebar_position: 0
slug: "/firewall"
description: "Manage UFW, firewalld, nftables and iptables rules on your hosts over SSH, with lockout protection."
hide_title: true
custom_edit_url: null
plugin_id: "firewall"
plugin_version: "1.2.0"
plugin_latest: true
---
Firewall lets you see and change the firewall on your hosts from Termix. It works with UFW, firewalld, nftables and iptables, and talks to the host over SSH, the same way the terminal does.

Before a change that could cut Termix off, it stops and tells you why. Risky changes also undo themselves on the host if you don't press Keep in time, so a bad rule can't lock you out for good.

## Set up a host

1. The SSH user must be root, or have passwordless sudo. Check by running `sudo -n true` in a terminal on the host. If it asks for a password, add a sudoers rule for the user.
2. Open the host in Manage and turn on Firewall.
3. Save. Open the host's menu and pick Firewall.
4. If the host has no firewall yet, press Install UFW (or firewalld or nftables). It works with apt, dnf, yum, pacman, apk and zypper. Installing never turns the firewall on.

## Which firewall Termix uses

Termix picks the firewall that is in charge of the host, in this order: UFW when it is on, firewalld when it runs, the Termix rules from an earlier session, UFW or firewalld when installed but off, then plain nftables, then iptables.

- UFW: Termix runs the `ufw` command for every change and reads the rules from `/etc/ufw/user.rules` and `user6.rules`. IPv4 and IPv6 copies of a rule show as one rule. Routed rules and rules with a source port show but can't be changed here. Rules with an app profile or logging can be deleted but not edited.
- firewalld: Rules live in zones. Termix shows the default zone and every active zone, with their services, ports and rich rules. Each change goes to the running config and the permanent one, so it stays after a reboot. Zone targets are set in the permanent config, then firewalld reloads. firewalld zones only filter incoming traffic.
- nftables and iptables: Termix never edits other tools' rules here. It keeps its own rules in a table `inet termix` (nftables) or in the chains `TERMIX-IN` and `TERMIX-OUT` (iptables), saved in `/etc/termix-firewall`. A small `termix-firewall` service loads them at boot. Rules from other tools, like Docker, show in the Raw view. A Termix deny always works, but a Termix allow can't open a port that another tool drops.
- Windows Firewall: on a Windows host with OpenSSH, Termix runs PowerShell as the login user, who must be an administrator. It lists the rules people made, not the hundreds built into Windows, and keeps its own rules in the group `Termix`. Rules made outside Termix can be deleted but not edited. Defaults and on or off apply to every profile. Windows only allows or blocks, and a block rule wins over any allow. The undo timer exports the policy with `netsh advfirewall export` and a scheduled task in `\Termix\` imports it back.

## Rules

Add a rule with Add rule. Pick allow, deny or reject, the direction, the protocol and the port. A port can be a single port, a list like `80,443` or a range like `8000-8100`. Lists and ranges need TCP or UDP. Leave From empty for anywhere, or give an address or a range like `10.0.0.0/8`. Limit (UFW only) allows a port but blocks an address that connects too often, which is handy for SSH.

The quick picks fill in common services like SSH, HTTPS, PostgreSQL and WireGuard.

The order matters on UFW, nftables and iptables: the first rule that matches wins. New rules go at the end. Editing a rule keeps its place where the firewall allows it.

## Defaults

Defaults decide what happens to traffic no rule matches. A common setup is to deny incoming, allow outgoing and allow only the ports you need. On firewalld this is the zone target. You can also change the default zone there.

## Turning the firewall on

When the firewall is off, the Rules view has a Turn on button. Allow SSH first is on by default and adds an allow rule for every SSH port Termix knows of: the host's SSH port in Termix and every port sshd listens on.

## The lockout check and the undo timer

Termix knows which port it uses for SSH and which address it connects from. Before each change it works out whether a new SSH connection from Termix would still get through. If not, it stops and shows the reason. You can still go ahead.

Some changes are risky even when the check passes: turning the firewall on, denying by default, changing or removing a rule for SSH, zone changes and rule sets. For these Termix first saves a copy of the firewall on the host and starts a timer there (60 seconds by default, Undo timer in the host settings). Then it makes the change and opens a new SSH connection to see if it still gets in. Press Keep to make the change stay, or Undo now to put it back. If you do nothing, the host puts the old firewall back by itself when the timer runs out. This runs on the host, so it still works when the change cut the connection.

While a change waits for Keep, other changes on that host wait too.

Undoing puts back the whole firewall config as it was before the change. Changes someone else made in the meantime are undone as well. On firewalld, runtime only changes from other tools are dropped too, since the undo reloads the permanent config.

Turn on Timer on every change in the host settings to use the timer for every change.

## Fail2ban

The Fail2ban view shows each jail with its failed and banned counts and the banned addresses. Unban an address, or ban one in a jail. Termix stops you from banning the address it connects from. If Fail2ban is missing you can install it from there.

## Rule sets

Open Firewall rule sets from the command palette. A rule set is a named list of rules, like Web server with 80 and 443. Pick the hosts it is for, then:

- Check hosts shows which rules each host is missing.
- Apply adds the missing rules to each host. It never removes rules. Each host gets the lockout check and the undo timer. When Termix can open a new SSH connection afterwards, the change is kept by itself. If it can't, the host undoes it.

With the Fleets plugin you can also apply a rule set to all hosts of a fleet.

## Alerts

The bell in the Firewall tab sends you an alert when the firewall on that host turns off, or when its rules change outside Termix. Termix checks every 5 minutes. Changes made through Termix don't alert.

## Panel and dashboard card

The firewall panel sits beside SSH terminals and shows the rules, any change waiting for Keep, and a box to allow a TCP port. Turn it off per host with Firewall panel, and pick its side and size in your settings.

The Firewalls dashboard card lists every host with Firewall on, whether its firewall is on, the rule count and Fail2ban bans.

With Host Metrics installed, this plugin also fills its Firewall manager card, so you can change rules from the metrics tab too.

## Access

Seeing the firewall needs connect access to the host. Changes need edit access. Read only in the host settings blocks every change from Termix.

## Limits

- Linux hosts only.
- UFW routed rules, firewalld policies, ipsets and direct rules are shown but not managed.
- The lockout check is a best guess. It can't see rules from other tools on nftables and iptables hosts, or which zone firewalld puts an interface in. The undo timer is the real safety net.


## Reference {#reference}

### Settings

#### User

Each person sets these for themselves in **Settings**.

| Setting | Type | Default | What it does |
| --- | --- | --- | --- |
| Open the firewall panel with a terminal | boolean | `false` | Show the firewall panel when a terminal opens on a host that has it. |
| Firewall panel side | select | `"right"` | Where the panel sits next to the terminal. |
| Firewall panel size | number | `360` | Width, or height at the bottom, in pixels. |
| Firewall panel edge button | boolean | `true` | Show a small button on the terminal edge to open the panel. |

#### Host

Set per host in the host editor, on the plugin's tab. Host defaults can set them for many hosts at once.

| Setting | Type | Default | What it does |
| --- | --- | --- | --- |
| Firewall | boolean | `false` | Show the Firewall tab for this host to manage its firewall over SSH. |
| Use sudo | boolean | `true` | Run firewall commands with passwordless sudo when the login is not root. |
| Read only | boolean | `false` | Show the firewall but block every change from Termix. |
| SSH lockout check | boolean | `true` | Stop and ask before a change that looks like it would block SSH from Termix. |
| Undo timer | number | `60` | Seconds you get to press Keep after a risky change before the host undoes it. |
| Timer on every change | boolean | `false` | Use the undo timer for every change, not only the risky ones. |
| Firewall panel | boolean | `true` | Offer the firewall panel beside SSH terminals for this host. |

### Permissions

Give these to roles in **Settings**, **Roles**.

| Permission | Who has it at first | What it allows |
| --- | --- | --- |
| `firewall.use` | admin, user | Open the Firewall tab on hosts you can reach. Changes also need edit access to the host. |

### Actions

Run these from Operations Center, Automations, the CLI (`termix ops`), the phone app or the API. See [actions](/develop/operations).

| Action | Runs on | Risk | Inputs |
| --- | --- | --- | --- |
| `firewall.list-rules`<br />List firewall rules | A host | Read only |  |
| `firewall.status`<br />Firewall | A host | Read only |  |
| `firewall.port-allowed`<br />Port is allowed | A host | Read only | `port`, `protocol`, `source` |
| `firewall.allow-port`<br />Allow a port | A host | Changes | `port`, `protocol`, `source` |
| `firewall.remove-port`<br />Remove an allowed port | A host | Destructive | `port`, `protocol`, `source` |
| `firewall.delete-rule`<br />Delete firewall rule | One item on a host | Destructive |  |

### Capabilities

What the plugin's code is allowed to do. Termix shows this list before you install it. See [capabilities](/develop/reference/capabilities) for all of them.

| Capability | Risk | What it means |
| --- | --- | --- |
| `ssh:connect` | High | Run commands on your servers. Any command, on hosts you connect it to, with your access. |
| `users:impersonate` | High | Act as other users. Runs background work with another user's access, such as scheduled jobs. Every use is written to the audit log. |
| `credentials:use` | Medium | Connect to your servers. It cannot see your passwords or keys. |
| `network:serve` | Medium | Accept connections. It opens a port on the Termix server. |
| `notify:send` | Medium | Send alerts. To you or other users, and through the channels they set up. |
| `operations:provide` | Medium | Offer actions. Its actions can be run from Automations, the CLI, the phone app and other places, by people allowed to use them. |
| `hosts:read` | Low | See your host list. Names and addresses for hosts you can already see. |
| `db:own` | Low | Store its own data. Kept in its own tables, separate from other plugins. |
| `ui:surface` | Low | Add its own screens. Tabs, panels and settings you can hide later. |

### Works with other plugins

Works better with: [fleets](/plugins/fleets) ^1.0.0.

### Services

Services are how plugins call each other. Plugin authors can use these.

| Uses | Version | Optional |
| --- | --- | --- |
| `fleets.access` | ^1.0.0 | yes |

### API

The plugin's HTTP routes are in the [API reference](/api/firewall/firewall-api).

### Platforms

Linux, Windows, macOS


## Changelog {#changelog}

### 1.2.0

#### Added

- Windows Firewall on Windows hosts with OpenSSH: see the profiles and the rules people made, add, change and delete rules, set the default for incoming and outgoing traffic, and turn it on or off, with the same SSH lockout check and undo timer

### 1.1.0

#### Changed

- Runs in its own process on Termix 26.11.2 and later, with no access to the server beyond what Termix allows it
- Its process stops when it has nothing to watch or run, and Termix starts it again when there is work, which saves memory on Termix 26.11.2 and later

### 1.0.0

#### Added

- Allow or remove a port, check a port is allowed and delete rules through Termix actions, so a port can roll out across hosts and be watched for drift in Operations Center
- Firewall rules show in the All hosts table, and whether the firewall is on shows as a status tile
- A Firewall tab for each host to manage UFW, firewalld, nftables and iptables over SSH
- Add, edit and delete rules, set the default policies and firewalld zones
- Turn the firewall on or off, and install UFW, firewalld, nftables or Fail2ban
- An SSH lockout check before changes that could cut off Termix
- Risky changes undo themselves on the host unless you press Keep
- Rule sets to add the same rules to many hosts or a fleet, with a drift check
- Fail2ban jails, banned addresses, ban and unban
- Alerts when a firewall turns off or its rules change outside Termix
- A firewall panel beside SSH terminals and a dashboard card for every host
