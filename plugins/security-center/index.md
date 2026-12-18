---
title: "Security Center"
sidebar_label: "Overview"
sidebar_position: 0
slug: "/security-center"
description: "Audit SSH keys, rotate them and scan hosts for known vulnerabilities over SSH."
hide_title: true
custom_edit_url: null
plugin_id: "security-center"
plugin_version: "1.1.0"
plugin_latest: true
---
Security Center audits the SSH keys on your hosts, helps you rotate them, and scans installed packages for known vulnerabilities.

Termix reads each host over SSH, the same way the terminal does. Nothing is installed on the host by this plugin.

## Set up a host

1. Open the host in Manage and turn on Security Center.
2. Make sure the SSH user can run `sudo` without a password, or log in as root. Without root, Security Center only sees what the login user can read, and tells you so.
3. Save. Open the host's menu and pick Security.

## Keys

The Keys view lists three kinds of keys.

- Authorized keys: every key in the `authorized_keys` files of every user on the host, with its type, size, fingerprint and any options like `from=` or `command=`. Keys that match a key credential you saved in Termix, or the key Termix logs in with, are marked as known. Other keys show as not in Termix.
- Host keys: the keys sshd shows to clients.
- Private keys: private key files in users' `.ssh` folders. Termix only checks whether a passphrase protects each file. The private key itself is never sent anywhere.

If a key is also accepted on other watched hosts, the list says so.

## Findings

The Overview shows a score from 0 to 100 and every finding, worst first.

- DSA keys, RSA keys smaller than your limit (3072 bits by default)
- Private keys without a passphrase, or readable by other users
- `authorized_keys` files or `.ssh` folders that other users can write to
- Keys files not changed in a number of days you choose (off by default)
- Keys not saved in Termix
- A key for root with no `from=` or `command=` limit
- sshd settings: root login with a password, password logins, empty passwords and weak ciphers, key exchange or MACs

Findings come from `sshd -T`, which needs root. Without root, Security Center reads `sshd_config` instead, which may miss settings from included files.

## Rotate and remove keys

These need the Rotate and remove keys permission, manage access to the host and a host that is not set to read only.

Rotate login key replaces the key Termix uses to log in to the host. Termix makes a new Ed25519 key, adds it next to the old one, checks that it can log in, saves it as a new credential, points the host at it, checks the normal login again and only then removes the old key from the host. If any step fails, the old key stays in place. Only the owner of the host can rotate its login key. If other hosts use the same old credential, they keep working.

Remove key deletes every line with that fingerprint from one `authorized_keys` file. A backup is kept next to the file as `authorized_keys.termix.bak`. Termix will not remove the key it logs in with. Rotate it instead.

New host keys copies the current host keys to `/var/lib/termix-security`, makes new ones, checks them with `sshd -t` and reloads sshd. If sshd does not accept the new keys, the old ones are put back. Every client, Termix included, sees a changed host key the next time it connects.

Every rotation and removal is written to the audit log.

## Vulnerabilities

Security Center lists the installed packages on the host and looks them up in [OSV](https://osv.dev). It supports Debian, Ubuntu, Alpine, Rocky Linux and AlmaLinux. Other systems show a note.

Each result shows the advisory, the package, the version that fixes it, a severity and a flag when the vulnerability is on the CISA known exploited list. Use the filters to show only exploited, fixable or critical ones. Ignore an advisory to hide it for that host. The ignore is kept, and you can show it again.

Some notes:

- Severity comes from the CVSS 3 score or the distribution's own rating. Advisories with no rating show as unrated.
- The first scan looks up many advisories and may take a few minutes to finish. Termix continues in the background until every advisory has a severity.
- A vulnerability with no fix yet counts much less toward the score than one you can fix by updating.
- Scans run every 24 hours by default. You can change that per host, or scan now.

### What leaves your server

A scan sends package names and versions to OSV (`api.osv.dev`), and once a day downloads the CISA known exploited list. Nothing else about the host is sent, and no host names or addresses. An admin can turn scanning off, or point the plugin at their own OSV mirror, in the plugin settings.

## Alerts

Alerts go to the user who first opened the host's Security tab, through the Alerts plugin and the channels they set up.

- New critical and high findings, and critical findings that clear
- One alert per scan for new critical vulnerabilities with a fix, and for any known exploited vulnerability

Medium and low findings are shown but do not alert. Turn alerts off per host in Settings.

## Host settings

- Security Center: turns the plugin on for the host.
- Use sudo: run the checks with passwordless sudo. On by default.
- Read only: blocks rotation and removal from Termix.

## Admin settings

- Scan for vulnerabilities: on by default.
- OSV address: `https://api.osv.dev` by default.
- Check known exploited list: on by default.

## Permissions

- Use Security Center: see keys, findings and vulnerabilities on hosts you can access.
- Scan for vulnerabilities: start a scan from Termix. Scheduled scans run either way.
- Rotate and remove keys: admins only by default.

## For other plugins

Security Center sends the events `security-center.vuln-found`, `security-center.key-weak` and `security-center.rotated` with the host id. Automations can start a flow from them. Operations Center shows a Security status, critical vulnerability count and key problem count for each host. Other plugins can ask the `security-center.access` service for the latest status of a host.


## Reference {#reference}

### Settings

#### Admin

Set by an admin in **Settings**, under the plugin's name. It applies to everyone.

| Setting | Type | Default | What it does |
| --- | --- | --- | --- |
| Scan for vulnerabilities | boolean | `true` | Send installed package names and versions to OSV to find known vulnerabilities. Turn off to keep package lists on your network. |
| OSV address | string | `"https://api.osv.dev"` | Where to look vulnerabilities up. Change it to use your own OSV mirror. |
| Check known exploited list | boolean | `true` | Download the CISA list of known exploited vulnerabilities once a day to mark the urgent ones. |

#### User

Each person sets these for themselves in **Settings**.

| Setting | Type | Default | What it does |
| --- | --- | --- | --- |
| Open the Security panel with terminals | boolean | `false` | Open the panel by itself on hosts that have it. |
| Panel side | select | `"right"` | Where the Security panel opens beside a terminal. |
| Panel size | number | `380` | Width or height of the panel in pixels. |
| Show the edge button | boolean | `true` | Show a small button on the edge of the terminal to open the panel. |

#### Host

Set per host in the host editor, on the plugin's tab. Host defaults can set them for many hosts at once.

| Setting | Type | Default | What it does |
| --- | --- | --- | --- |
| Security Center | boolean | `false` | Audit the SSH keys on this host and scan it for known vulnerabilities. |
| Use sudo | boolean | `true` | Run the checks with passwordless sudo so every user's keys can be read. |
| Read only | boolean | `false` | Block key rotation and removal from Termix. |
| Show the side panel | boolean | `true` | Offer the Security panel beside terminals on this host. |

### Permissions

Give these to roles in **Settings**, **Roles**.

| Permission | Who has it at first | What it allows |
| --- | --- | --- |
| `security-center.use` | admin, user | See keys, findings and vulnerabilities on hosts you can access. |
| `security-center.scan-vulns` | admin, user | Start a vulnerability scan from Termix. |
| `security-center.rotate` | admin | Rotate login keys and host keys, and remove keys from hosts. |

### Actions

Run these from Operations Center, Automations, the CLI (`termix ops`), the phone app or the API. See [actions](/develop/operations).

| Action | Runs on | Risk | Inputs |
| --- | --- | --- | --- |
| `security-center.keys`<br />SSH keys | A host | Read only |  |
| `security-center.findings`<br />Security findings | A host | Read only |  |
| `security-center.vulns`<br />Vulnerabilities | A host | Read only |  |
| `security-center.status`<br />Security | A host | Read only |  |
| `security-center.critical-vulns`<br />Critical vulnerabilities | A host | Read only |  |
| `security-center.weak-keys`<br />Key problems | A host | Read only |  |
| `security-center.scan`<br />Scan for vulnerabilities | A host | Changes |  |
| `security-center.rotate-key`<br />Rotate login key | A host | Destructive |  |
| `security-center.revoke-key`<br />Remove an SSH key | A host | Destructive | `fingerprint`, `path` |
| `security-center.rotate-host-keys`<br />Make new host keys | A host | Destructive |  |

### Events

Automations can start when one of these happens.

| Event | What it means |
| --- | --- |
| `security-center.vuln-found` | New critical vulnerability |
| `security-center.key-weak` | Weak key found |
| `security-center.rotated` | Login key rotated |

### Capabilities

What the plugin's code is allowed to do. Termix shows this list before you install it. See [capabilities](/develop/reference/capabilities) for all of them.

| Capability | Risk | What it means |
| --- | --- | --- |
| `credentials:read` | Critical | See your passwords and keys. It can read the stored secret for any host you can reach. |
| `ssh:connect` | High | Run commands on your servers. Any command, on hosts you connect it to, with your access. |
| `users:impersonate` | High | Act as other users. Runs background work with another user's access, such as scheduled jobs. Every use is written to the audit log. |
| `hosts:write` | Medium | Create and change hosts. It can add hosts and edit the ones you already have. |
| `credentials:use` | Medium | Connect to your servers. It cannot see your passwords or keys. |
| `credentials:write` | Medium | Save new credentials. It can add passwords and keys to your saved credentials. |
| `network:serve` | Medium | Accept connections. It opens a port on the Termix server. |
| `network:outbound` | Medium | Reach the internet. It can send requests to outside services. |
| `notify:send` | Medium | Send alerts. To you or other users, and through the channels they set up. |
| `operations:provide` | Medium | Offer actions. Its actions can be run from Automations, the CLI, the phone app and other places, by people allowed to use them. |
| `hosts:read` | Low | See your host list. Names and addresses for hosts you can already see. |
| `db:own` | Low | Store its own data. Kept in its own tables, separate from other plugins. |
| `kv:own` | Low | Remember small settings. Kept separate from other plugins. |
| `files:own` | Low | Store its own files. In its own folder on disk, separate from other plugins. |
| `ui:surface` | Low | Add its own screens. Tabs, panels and settings you can hide later. |

### Services

Services are how plugins call each other. Plugin authors can use these.

| Provides | Version | Permission |
| --- | --- | --- |
| `security-center.access` | 1.0.0 | `security-center.use` |

### API

The plugin's HTTP routes are in the [API reference](/api/security-center/security-center-api).

### Platforms

Linux, Windows, macOS


## Changelog {#changelog}

### 1.1.0

#### Changed

- Runs in its own process on Termix 26.11.2 and later, with no access to the server beyond what Termix allows it
- Its process stops when it has nothing to watch or run, and Termix starts it again when there is work, which saves memory on Termix 26.11.2 and later

### 1.0.0

#### Added

- A Security tab for each host that audits SSH keys and scans packages for known vulnerabilities over SSH
- Inventory of authorized keys, host keys and private keys, with type, size, fingerprint and options
- Findings for DSA and small RSA keys, keys without a passphrase, loose permissions, unknown keys and risky sshd settings, with a score for each host
- Rotate the login key Termix uses for a host, with a login check before the old key is removed
- Remove a key from a host by fingerprint, and make new host keys
- Vulnerability scan with OSV for Debian, Ubuntu, Alpine, Rocky Linux and AlmaLinux, with severity, fixed versions and the CISA known exploited flag
- Ignore an advisory for a host
- Alerts for new critical findings, critical vulnerabilities with a fix and known exploited vulnerabilities
- A dashboard card, signals and events for Operations and Automations

#### Changed

- Needs Termix 26.11.1 or newer
