---
title: "Cron"
sidebar_label: "Overview"
sidebar_position: 0
slug: "/cron"
description: "See, add and run cron jobs on your hosts, with a schedule preview and the system cron files."
hide_title: true
custom_edit_url: null
plugin_id: "cron"
plugin_version: "1.1.0"
plugin_latest: true
---
Cron shows and edits the cron jobs on a Linux host over SSH. Each host gets its own tab with its jobs, the system cron files and the cron log.

## Set up a host

1. Open the host in Manage and turn on the Cron setting.
2. Open the host menu and choose Cron.

Your own crontab needs no extra rights. Other users' crontabs and `/etc/cron.d` need a root login, passwordless sudo or the host's saved Sudo Password.

## What you can do

- Jobs: add, change, turn off, delete and run jobs in a crontab.
- Other users: pick another user's crontab. This needs edit access to the host.
- Edit as text: change the whole crontab at once. The host checks it and keeps the old one if it has errors.
- System: see `/etc/crontab`, `/etc/cron.d` and the hourly, daily, weekly and monthly scripts, and add or change files in `/etc/cron.d`.
- Logs: read the cron log from the journal, `/var/log/cron` or syslog.

## Schedules

Type a schedule or press a preset. The form shows the schedule in plain words and its next run times in the host's time zone. Words like `@daily` and `@reboot` work too.

## Turning a job off

An off job stays in the crontab as a comment, so you can turn it back on later. A single comment right above a job is shown as its label.

## Run now

Run now runs the job's command once as the crontab's user and shows its output. It stops after 2 minutes. Cron's own environment can differ from this run, so a job can work here and still fail under cron.

## Files in /etc/cron.d

Every line is checked before saving, and each job must name a user. The old file is copied to `/var/lib/termix-cron/backup`. File names can only use letters, numbers, `-` and `_`, because cron skips anything else.

## In Host Metrics

With [Host Metrics](/guide/stats) installed, Cron fills its Cron card.

## Limits

- Next run times use the host's current UTC offset, so they can be an hour off across a daylight saving change.
- Actions from other plugins and the assistant only reach the login user's crontab.
- Systemd timers are not shown here. The [Services](/plugins/service-manager) plugin manages them.


## Reference {#reference}

### Settings

#### Host

Set per host in the host editor, on the plugin's tab. Host defaults can set them for many hosts at once.

| Setting | Type | Default | What it does |
| --- | --- | --- | --- |
| Cron | boolean | `false` | Manage cron jobs on this host from the Cron tab. |
| Use sudo | boolean | `true` | Use sudo for other users' crontabs and /etc/cron.d. Turn off if the login is root. |
| Read only | boolean | `false` | Show cron jobs but never change them on this host. |

### Permissions

Give these to roles in **Settings**, **Roles**.

| Permission | Who has it at first | What it allows |
| --- | --- | --- |
| `cron.use` | admin, user | See cron jobs on hosts you can reach, and change them on hosts you can edit. |

### Actions

Run these from Operations Center, Automations, the CLI (`termix ops`), the phone app or the API. See [actions](/develop/operations).

| Action | Runs on | Risk | Inputs |
| --- | --- | --- | --- |
| `cron.list-jobs`<br />List cron jobs | A host | Read only |  |
| `cron.status`<br />Cron status | A host | Read only |  |
| `cron.enable`<br />Turn on cron job | One item on a host | Changes |  |
| `cron.disable`<br />Turn off cron job | One item on a host | Changes |  |
| `cron.run-now`<br />Run cron job now | One item on a host | Changes |  |
| `cron.delete`<br />Delete cron job | One item on a host | Destructive |  |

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

The plugin's HTTP routes are in the [API reference](/api/cron/cron-api).

### Platforms

Linux, Windows, macOS


## Changelog {#changelog}

### 1.1.0

#### Changed

- Runs in its own process on Termix 26.11.2 and later, with no access to the server beyond what Termix allows it

### 1.0.0

#### Added

- Turn on, turn off, run and delete jobs through Termix actions
- List, add, change and delete cron jobs on a host
- A schedule helper with a plain summary and the next run times
- Turn jobs off without losing them, and run any job now
- Edit another user's crontab, or the whole crontab as text
- See /etc/crontab, /etc/cron.d and the hourly to monthly scripts
- Read the cron log
- A Cron card in Host Metrics
