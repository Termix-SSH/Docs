---
title: Updating
---

# Updating

## Which versions can update

| From           | Do this first                        |
| -------------- | ------------------------------------ |
| 26.10 or newer | Nothing. Update straight away.       |
| 2.9.x          | Start 26.12.2 once.                  |
| 2.8 or older   | Start 2.9.1 once, then 26.12.2 once. |

Termix 27.1 refuses to start on an older database and changes nothing. See [coming from 2.8 or older](#coming-from-28-or-older).

## From 26.12 to 27.1

27.1 is a large update. Your hosts, credentials, sharing, sign in methods and settings stay. Most of the old official plugins are now part of Termix.

### What looks different {#what-changes}

- Termix has a new look. It stays dark unless you had picked a theme.
- There is one layout. Click the logo to see every page and pin the ones you want. Saved dashboards, open folders and the sidebar width come along.
- The Manage tab is gone. Hosts and Credentials are pages in the sidebar.
- Settings is one tab with a search box.
- Terminal, files, remote desktop, Docker and stats work without installing anything.
- The Power tab and tunnel gateways are gone. The Tunnels page says so if you used a gateway.
- External guacd is not used any more. See [if you ran your own guacd](/guide/remote-desktop#external-guacd-optional).
- A web page of your own that calls the API from another address must be added to `CORS_ALLOWED_ORIGINS`.

### Before you update {#before}

1. Be on 26.10 or newer. Updating from 26.12.2 is the best tested.
2. With the default SQLite database, keep free space on the data volume of about twice the size of the database file, plus a few MB. With too little, Termix stops, says how much it needs and changes nothing.
3. With Postgres or MySQL, take a dump with `pg_dump` or `mysqldump`. Termix cannot copy an external database, and you need the dump to go back.
4. Keep the same data volume and keys. The keys are in the `.env` file in the data folder, unless you set them yourself.
5. Without internet on the server, download `termix-old-plugins.tar` from the release and put it in the data folder. Leave it packed. If you use OPKSSH, also put its [helper program](/guide/opkssh#the-opkssh-program) in place.

### Update {#update}

Pull the new image and recreate the container, or install the new desktop version. The old `-full` and `-minimal` image tags point to the same image now. Full desktop installs update to the same installer as other installs.

```bash
docker compose pull
docker compose up -d
```

### How long it takes {#how-long}

The database is converted on the first start. It usually takes seconds: with a real 26.12 server and an 8 MB SQLite database, that start took 9 seconds and about 320 MB of memory. Postgres and MySQL took 5 to 30 seconds on a busy machine. A large database takes longer.

Old plugins that come back are downloaded after Termix has started, so you can sign in while that runs.

If the power goes or the container is stopped halfway, start it again. The next start finishes the update.

### After the update {#after}

1. Sign in. Updated installs open straight to the app.
2. Admins: open Plugins, then After the update. It lists what is built in now, what came back, what stayed off and what failed, with Turn on and Retry.
3. Read the alert that names the wake and shutdown schedules, recording rules and plugin alerts that no longer run.
4. Update the apps. A 27.1 server works with the desktop app 26.10.0 or newer and the phone app 1.6.0 or newer.

### What happens to plugins {#old-plugins}

- Features that are [built in now](#built-in-features) need nothing. Their data and settings carry over.
- Other official plugins that were on and hold data come back by themselves, signed and with the same permissions. Without internet they come from `termix-old-plugins.tar`, or you can pick that file under After the update.
- They are no longer maintained. Each one uses memory, so turn off the ones you no longer need.
- Plugins that were on but never used stay off. You can turn them on under After the update.
- Community plugins keep working if they use plugin API 2. Plugins made for plugin API 1 do not run.

### Built in features {#built-in-features}

The plugins below are built into Termix now. There is nothing to install, and your saved settings, hosts and data carry over. SSH terminal, file manager, remote desktop, Docker, host stats, tunnels, snippets, alerts, dashboard widgets, single sign-on, two step login, sync, import and export, and workspaces are built in too.

| Before                             | Now                                                                                           |
| ---------------------------------- | --------------------------------------------------------------------------------------------- |
| OPKSSH                             | [OPKSSH](/guide/opkssh)                                                                       |
| SSH Certificate Signer, Step CA    | [SSH certificates](/guide/ssh-certificates). Hosts move over on their own                     |
| Secret Sources                     | [Secret manager](/guide/secret-manager)                                                       |
| Tailscale, Warpgate                | [Tailscale SSH](/guide/tailscale-ssh), [Warpgate](/guide/warpgate)                            |
| LDAP, Login Security               | [Login and SSO](/guide/login)                                                                 |
| Audit Tools                        | [Audit log](/guide/audit-log)                                                                 |
| Session Recording, Session Sharing | [Session recording](/guide/session-recording), [sharing](/guide/sharing#share-a-live-session) |
| ACME Certificates                  | [Automatic certificate](/configure/https#automatic-certificate)                               |
| Wake-on-LAN                        | [Wake-on-LAN](/guide/hosts#wake-on-lan)                                                       |
| Proxmox, Cloud Providers           | [Host sources](/guide/host-sources)                                                           |
| Web Endpoint                       | [Web pages on hosts](/guide/web-pages)                                                        |
| Serial                             | [Serial console](/guide/terminal#serial)                                                      |

RustDesk and Moonlight are part of [remote desktop](/guide/remote-desktop). The interface font choice is in [Look](/guide/looks).

Some things the old plugins did are not built in:

- Meeting rooms in session sharing. Share a session with several people instead.
- Session recording command rules and live watching. Saved rules no longer run.
- Wake-on-LAN power schedules, shutdown, network scans and custom commands. Saved schedules stop running.
- Proxmox stats, node cards, snapshots, alerts and creating guests.
- The cloud and Proxmox dashboard cards, and the Tailnet card.
- The web page side panel, dashboard card, down alerts and wildcard address mode.

## Going back

Stop Termix and start the 26.12.2 image again (`ghcr.io/termix-ssh/termix:26.12.2`, or its `-full` or `-minimal` tag), or install the 26.12.2 desktop app. Keep the same data volume and keys. What you need to do before that start depends on the database.

- SQLite (the default): nothing. The update leaves `db.sqlite.encrypted` as it was, so 26.12 starts with your data from right before the update. What you changed after the update is not there. Termix also keeps a copy named like `db-26.12-backup.sqlite.encrypted` in the data folder for 30 days, when the disk has room for it.
- SQLite with `DB_FILE_ENCRYPTION=false`: put the copy from before the update, named like `db-26.12-backup.sqlite`, back as `db.sqlite`.
- Postgres or MySQL: restore the dump you took before the update.

The packages of plugins that are built into 27.1 now stay in the data folder for 30 days too, so 26.12 still has them.

Without that copy or dump 26.12 does start on the updated database, but it can't check the password of anyone who signed in after the update. 27.1 stores passwords in a stronger way that 26.12 does not know.

If you update to 27.1 again later, what you did on 26.12 comes with you. With the default SQLite, Termix converts the 26.12 database again and keeps the older 27.1 one next to it for 30 days, named like `db-27.1.0-backup.sqlite.pages`.

26.12 gets security fixes for 3 more months. See [backup and restore](/install/backup).

## Docker

```bash
docker compose pull
docker compose up -d
```

If you pinned a version tag, change the tag first.

### Rebuilt images {#rebuilds}

When Debian, Node or nginx get security fixes, the image is built and published again under the same version. The version tag, the release line tag (like `27.1`) and `latest` move to the new image, so pulling picks it up. Each build also gets its own tag, like `27.1.0-r1`. An install pinned by digest stays as it is.

## Desktop app

From 26.10.1 the desktop app can update itself. Pick how in Settings, Updates, under Desktop app. The app also asks once, the first time you open it on 26.10.1.

- Automatic downloads new versions in the background and installs them the next time Termix restarts.
- Ask first tells you when a new version is out. You choose when to download it and when to restart. This is the default. From 26.12.1 the download shows its progress, size and speed.
- Never does not check. You can still press Check now in Settings.

Stable installs only get stable releases. A beta install moves to the next beta, then to the stable release.

Not every install can replace itself:

| Installed with                                                                    | Updates                                                       |
| --------------------------------------------------------------------------------- | ------------------------------------------------------------- |
| Windows installer (`.exe`), 64-bit                                                | Itself                                                        |
| macOS disk image (`.dmg`) or Homebrew                                             | Itself                                                        |
| Linux AppImage, `.deb` or `.rpm`                                                  | Itself. The `.deb` and `.rpm` ask for your password           |
| Windows `.msi`, Chocolatey, portable `.zip`, 32-bit Windows, Linux `.tar.gz`, AUR | Tells you a new version is out and links to the download      |
| Fedora Silverblue and other ostree systems with the `.rpm`                        | Tells you a new version is out and links to the download      |
| Linux Flatpak                                                                     | `flatpak update`. The app also tells you a new version is out |
| Mac App Store                                                                     | The App Store                                                 |

Homebrew still works, but since the app updates itself, `brew upgrade` skips Termix unless you add `--greedy`.

## Mobile apps

Update through the app store you installed from.

A 27.1 server works with the desktop app 26.10.0 or newer and the phone app 1.6.0 or newer. New features need the newer apps.

## Plugins

Admins update plugins in the Plugins tab, under Updates. You can:

- Update one plugin, or all of them.
- Turn on auto update for a plugin.
- Pin a plugin to a version so it stays there.

An update that asks for new [capabilities](/develop/reference/capabilities) never installs on its own. It waits for you to review it. See [managing plugins](/guide/plugins).

## Turn off update checks

In Settings, About and diagnostics, enable Turn off update checks to stop the update notices.

## Coming from 2.8 or older {#coming-from-28-or-older}

2.9 can only be reached through its own image. Point your compose file at `ghcr.io/lukegus/termix:2.9.1`, from before the image moved to `ghcr.io/termix-ssh/termix`. Start it once and sign in. Then start `ghcr.io/termix-ssh/termix:26.12.2` once, then switch to `ghcr.io/termix-ssh/termix:latest`.

2.9 moved most features into plugins. When it started for the first time, it copied each feature's data into its plugin. Some of that data, like TOTP secrets and RDP passwords, is encrypted with a key that only opens when that user signs in. Ask your users to sign in to 2.9 once so nothing is left behind.

Before 2.9 changes the database, it saves a copy of your data folder in `backups/` inside it.
