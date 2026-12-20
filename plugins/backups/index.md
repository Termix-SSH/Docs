---
title: "Backups"
sidebar_label: "Overview"
sidebar_position: 0
slug: "/backups"
description: "Back up folders, databases and Docker data on your hosts with restic, then browse, download and restore."
hide_title: true
custom_edit_url: null
plugin_id: "backups"
plugin_version: "1.2.1"
plugin_latest: true
---
Backups keeps encrypted copies of folders, databases and Docker data from your hosts. It runs [restic](https://restic.net) on each host, and Termix starts the jobs, watches them and keeps the history.

## Set up

1. Make sure Termix logs in to the host as root, or as a user with passwordless sudo.
2. Open Backups from the Pages menu, go to Repositories and press Add repository.
3. Save it, pick a host under Check and press Check and set up.
4. Open the host menu and choose Connect, then Backups. If restic is missing, press Install restic.
5. Press Add job, pick what to back up and when, then press Run now to try it.

restic 0.17 or newer is needed. The install uses apt, dnf, yum, pacman, apk or zypper. If that gives no restic or an older one, it downloads restic 0.19.1 from GitHub and checks it against a checksum kept in the plugin.

## Repositories

A repository is where backups are stored. Many jobs on many hosts can share one, and restic only stores each piece of data once. A repository belongs to the user who made it, and only they can see it or pick it for a job.

- S3 compatible: AWS, Backblaze B2, Cloudflare R2, Wasabi or anything else that speaks S3. Leave Endpoint empty for AWS.
- REST server: a [rest-server](https://github.com/restic/rest-server) address, with a user and password if it has one.
- rclone: any rclone remote. Run `rclone config` on your computer, then paste the lines of that remote from `rclone.conf`. Each host that uses it needs rclone: press Install rclone on this host in the repository's Check section.
- Folder on a host: a path on one host, best on a mounted disk. Only jobs on that host can use it, and a disk that dies with the host takes its backups with it.

Termix makes a strong repository password unless you type one. Press Show password and keep a copy somewhere safe. Without it the backups can't be read by anyone. Each time it is shown, a line goes in the audit log.

## Jobs

A job belongs to one host and writes to one repository. It can back up any mix of these:

- Folders and files: full paths, one per line, and restic patterns to skip.
- Databases: MySQL, MariaDB, PostgreSQL, SQLite, MongoDB, Redis and SQL Server. Pick a saved login from the [Databases](/plugins/databases) plugin or type one in. Leave the list of databases empty to dump all of them. Dumps land in the snapshot under `/var/lib/termix-backups/staging/<job>/databases`.

| Engine     | Needs on the host                           | What is saved                                                                     |
| ---------- | ------------------------------------------- | --------------------------------------------------------------------------------- |
| MySQL      | `mysqldump` or `mariadb-dump`               | One `.sql` file                                                                   |
| PostgreSQL | `pg_dump`                                   | A `.dump` per database, or one `.sql` of all                                      |
| SQLite     | `sqlite3`                                   | A `.sqlite` copy of each file                                                     |
| MongoDB    | `mongodump` (MongoDB Database Tools)        | A gzipped `.archive.gz` per database, or one of all                               |
| Redis      | `redis-cli`                                 | One `.rdb` snapshot of the whole instance                                         |
| SQL Server | `sqlcmd` (in `PATH` or `/opt/mssql-tools*`) | A `.bak` per database, made with `COPY_ONLY` so it leaves your backup chain alone |

Passwords never show up on a command line: MongoDB reads it from a private temp file, Redis from `REDISCLI_AUTH` and SQL Server from `SQLCMDPASSWORD`. MongoDB logins use the `admin` database to sign in.

SQL Server writes its backups itself, so set SQL Server backup folder to a folder it can write that the host sees at the same path. The default is `/var/opt/mssql/backup`. When SQL Server runs in Docker, mount a host folder into the container at the same path, like `/srv/mssql-backup:/srv/mssql-backup`, and make it writable for the container's `mssql` user.

- Docker: volumes and compose stacks. A stack backs up its folder and its named volumes. Turn on Stop stacks during the backup to stop them first. Only the services that were running are started again.

### Schedule and keep

Pick By hand, Daily, Weekly or a custom cron, and a time zone. Termix starts scheduled jobs, so a job can't run while Termix is down. A time missed that way runs once when Termix is back. If a job is still running at its next time, that time is skipped.

Keep says which snapshots to hold on to, such as 7 daily and 4 weekly. After each backup, older snapshots of that job are removed and their space is freed. All zeros keeps everything.

### Mirrors

Turn on other repositories under Mirrors to keep the same backup in more than one place. After each backup, the host copies the job's snapshots from the main repository to each mirror with `restic copy`, so every place holds the very same snapshots, and removes old ones there with the same keep rules. A mirror that doesn't exist yet is set up on the first copy. If a copy fails, the backup is still saved and the run ends with warnings, and the next run copies what was missed.

Some pairs can't mirror each other, because restic opens both at once: two S3 repositories need the same access key and region, two rclone repositories need different remote names, and a folder mirror must be on the job's host.

### Run restic on another host

By default restic runs on the job's own host. Pick another host under Run restic on when a host is too small to run restic, should not have it installed, or can't reach the repository.

Termix then reads the job's files over SSH and passes them to the picked host, which keeps a copy of them and backs that copy up with restic. The two hosts never connect to each other, and only the picked host needs restic, the repository and any rclone setup. The job's host only needs tar and a root login or passwordless sudo. Database dumps, Docker stacks and the commands before and after still run on the job's host.

- With GNU tar on both hosts, only files that changed since the last backup are sent. Otherwise every file is sent each time.
- The picked host needs room for a full copy of the job's files, in `/var/lib/termix-backups/pull`.
- Snapshots keep the job host's paths and name, so browsing, downloads and restores look the same as for any other job.
- A restore to a host without restic goes through Termix the same way, from the host that runs restic.
- The copy runs inside Termix, so a backup that is still copying fails if Termix restarts. Retries start it again.
- You need edit access to both hosts.

### Retries

Set Retries after a failed backup to try a failed backup again, up to 10 times, with Minutes between retries in between. The job list shows when the next try starts. The failure alert is only sent once the last try fails. A stopped backup is not retried.

### Commands

Before runs as root ahead of the backup, and if it fails the backup stops. After always runs, and `TERMIX_BACKUP_STATUS` holds `success`, `warning`, `failed` or `canceled`.

## While it runs

A backup runs on the host by itself, so it carries on if Termix restarts or the connection drops. Termix checks on it every 10 seconds, and Stop ends it. A stopped backup saves no snapshot.

A run ends as one of these:

- Done: all went well.
- Warnings: a snapshot was saved, but some files could not be read, a path does not exist, or removing old snapshots failed.
- Failed: no snapshot was saved. The log says why.
- Stopped: someone pressed Stop.

## Browse and restore

Open Snapshots on a host, or the snapshot button on a job, then open a snapshot to walk through its files.

- Download a file, or a folder as a zip file, from the button on its row. The whole download is held in the browser before it saves, so use a restore for very large folders.
- Tick items and press Restore, or press Restore all.

A restore can go to a folder, where files keep their full path inside it, or back to where they were. It can also go to another host you can edit, as long as that host has restic and can reach the repository. For a job that runs restic on another host, a restore to any host but that one goes through Termix, so the target needs only tar. A folder repository can only be restored on its own host.

To reach snapshots that no job made, such as an existing restic repository you added by its address and password, press Browse all snapshots on the repository in the Repositories list. Pick a host to read it from: restic runs there, so it needs restic and must reach the repository. A folder repository is always read on its own host. Snapshots made outside Termix are marked Not from Termix, and any snapshot can be browsed, downloaded or restored to any host you can edit.

Database dumps are restored as files. Load them yourself with `mysql`, `pg_restore` or `psql`, `mongorestore --archive --gzip`, `RESTORE DATABASE` in `sqlcmd`, or use the `.sqlite` copy. For Redis, stop it, put the `.rdb` file in its data folder as `dump.rdb` and start it again.

## Alerts

With [Alerts](/guide/alerts) on, a job's owner hears about a failed backup, a backup with warnings, and when a failed job works again. Set Days without a backup to also get an alert when a job has had no good backup for that long.

Each job picks what it alerts on: failures, warnings, and every good backup. Under Send to, pick which of your alert channels get the job's alerts, such as one email address or a webhook. With none picked they go to all your channels. Channels like email, webhooks (which can reach Gotify or Apprise), ntfy, Telegram and Discord are set up in Alerts.

With [Storage Health](/plugins/storage-health) on the host, a backup to a folder on that host also warns you when its drives, pools or arrays have problems. The backup still runs, because a failing drive is a reason to back up, but keep a copy somewhere else too.

## Who can do what

The Use Backups permission opens the plugin. On top of that:

- Connect access to a host shows its jobs, runs and snapshots.
- Edit access to a host is needed to change jobs, run them, browse files, download and restore.

Scheduled jobs run as the user who last saved them. Downloads, restores and deleted snapshots go in the audit log.

## Where secrets go

Repository keys and passwords are sealed in Termix. They reach the host inside the script sent over SSH and stay in the environment of the running job. They are never on a command line or written to disk. Anyone with root on a host can read them while a job runs there, so only share a repository between hosts you trust the same.

## Limits

- Linux hosts only.
- Scheduled jobs only run while Termix is up.
- `restic check` and repository wide cleanup are not in the plugin yet.
- A repository with very many snapshots takes a while to list.


## Reference {#reference}

### Settings

#### User

Each person sets these for themselves in **Settings**.

| Setting | Type | Default | What it does |
| --- | --- | --- | --- |
| Open the backups panel with new terminals | boolean | `false` | Show the backups panel beside every SSH terminal that has it turned on. You can still open and close it from the button on the right edge. |
| Backups panel side | select | `"right"` | Where the backups panel sits next to a terminal. |
| Backups panel size | number | `380` | Width in pixels, or height when it is at the bottom. You can also drag its edge. |
| Show the panel button | boolean | `true` | Show a small button on the right edge of a terminal that opens the backups panel. |

#### Host

Set per host in the host editor, on the plugin's tab. Host defaults can set them for many hosts at once.

| Setting | Type | Default | What it does |
| --- | --- | --- | --- |
| Show backups panel in terminals | boolean | `false` | Let the backups panel open beside this host's SSH terminal. |

### Permissions

Give these to roles in **Settings**, **Roles**.

| Permission | Who has it at first | What it allows |
| --- | --- | --- |
| `backups.use` | admin, user | Set up backup jobs and repositories, run backups, and browse, download and restore snapshots on hosts they can edit. |

### Actions

Run these from Operations Center, Automations, the CLI (`termix ops`), the phone app or the API. See [actions](/develop/operations).

| Action | Runs on | Risk | Inputs |
| --- | --- | --- | --- |
| `backups.list-jobs`<br />List backup jobs | A host | Read only |  |
| `backups.failed`<br />Failed backups | A host | Read only |  |
| `backups.run-job`<br />Run backup | One item on a host | Changes |  |
| `backups.cancel-run`<br />Stop backup | One item on a host | Changes |  |
| `backups.list-snapshots`<br />List snapshots | One item on a host | Read only |  |

### Events

Automations can start when one of these happens.

| Event | What it means |
| --- | --- |
| `backups.run-finished` | Backup finished |
| `backups.run-failed` | Backup failed |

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
| `secrets:own` | Low | Store its own secrets. Encrypted by Termix. The plugin never holds the key. |
| `ui:surface` | Low | Add its own screens. Tabs, panels and settings you can hide later. |

### Works with other plugins

Works better with: [databases](/plugins/databases) ^1.2.0.

### Services

Services are how plugins call each other. Plugin authors can use these.

| Uses | Version | Optional |
| --- | --- | --- |
| `databases.logins` | ^1.0.0 | yes |
| `storage-health.access` | ^1.0.0 | yes |

### API

The plugin's HTTP routes are in the [API reference](/api/backups/backups-api).

### Platforms

Linux, Windows, macOS


## Changelog {#changelog}

### 1.2.1

#### Fixed

- Copy buttons work on servers opened over plain HTTP

### 1.2.0

#### Added

- MongoDB, Redis and SQL Server backups, next to MySQL, PostgreSQL and SQLite. Pick a saved login from the Databases plugin or type one in
- Browse all snapshots of a repository, also ones Termix did not make, and restore or download from them on any host you can edit
- Mirrors: a job can copy each backup to up to 5 more repositories right after it is saved, with the same keep rules
- Per job alert choices: alert on warnings, alert on every good backup, and which of your alert channels get the job's alerts
- Retries: a failed backup can be tried again up to 10 times with a wait between tries, and the failure alert waits for the last try
- Run restic on another host: Termix copies the job's files to it over SSH, so the job's host needs no restic and no access to the repository. Restores onto hosts without restic go the same way

#### Fixed

- The plugin no longer lists the homepage widget twice in its features

### 1.1.0

#### Added

- Extra restic options for a job, added to restic backup, like `--exclude-caches` or `--limit-upload 2048`
- Remove stale locks from a repository with a button next to Check, when a run that died left one behind

#### Changed

- Runs in its own process on Termix 26.11.2 and later, with no access to the server beyond what Termix allows it
- Its process stops when it has nothing to watch or run, and Termix starts it again when there is work, which saves memory on Termix 26.11.2 and later

#### Fixed

- Very long repository paths and addresses no longer keep the server busy for a long time

### 1.0.0

#### Added

- Back up folders, MySQL, MariaDB, PostgreSQL and SQLite databases, and Docker volumes and stacks with restic
- Store backups in S3 compatible storage, a restic REST server, any rclone remote or a folder on the host
- Install restic on a host from the Backups tab
- Run jobs daily, weekly or on a custom cron, with commands before and after
- Remove old snapshots after each backup with a keep policy per job
- Watch a run live, stop it and read its log
- Browse snapshots, download a file or a folder, and restore to the same host or another one
- Alerts for failed backups and for jobs with no good backup for too long
- A warning when a backup goes to a folder on a host whose storage Storage Health reports as failing
- A dashboard card with every backup job, or one job per tile
- Termix actions to list jobs and snapshots, and to start or stop a backup
