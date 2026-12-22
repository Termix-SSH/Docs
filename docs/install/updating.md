---
title: Updating
---

# Updating

## From 26.12 to 27.1

Keep your data volume and keys. For Postgres or MySQL, take a dump with `pg_dump` or `mysqldump` before starting 27.1. Termix cannot copy an external database.

Pull the new image and recreate the container, or install the new desktop version. The old full and minimal image tags point to the same image. Full desktop installs update to the same installer as other installs.

Hosts, credentials, permissions, enrollments and settings stay in place. The terminal, files and other built-in tools are ready on first start. Termix restores signed copies of the old plugins you used. Plugins without data can stay off. As an admin, open Plugins, Installed, then expand After the update to see what came back, retry a failed download or turn a plugin back on.

For a server without internet, copy `termix-old-plugins.tar` from the release to the data directory before startup, or select the file in the After the update notice in Installed. Leave it packed. If you use OPKSSH offline, also provision its [helper program](/guide/opkssh#the-opkssh-program) before starting the new image. Termix checks each package signature.

### Built in features

The plugins below are built into Termix now. There is nothing to install, and your saved settings, hosts and data carry over.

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

Stop Termix and start the 26.12.1 image again (`ghcr.io/termix-ssh/termix:26.12.1`, or its `-full` or `-minimal` tag), or install the 26.12.1 desktop app. Keep the same data volume and keys. There is nothing else to do.

- SQLite (the default): the update leaves `db.sqlite.encrypted` as it was, so 26.12 starts with your data from right before the update. What you changed after the update is not there. Termix also keeps a copy named like `db-26.12-backup.sqlite.encrypted` in the data folder for 30 days, when the disk has room for it.
- SQLite with `DB_FILE_ENCRYPTION=false`: 26.12 runs on the updated `db.sqlite` and keeps what you changed after the update. The copy from before the update is named like `db-26.12-backup.sqlite`.
- Postgres or MySQL: 26.12 runs on the updated database and keeps what you changed after the update. Take a dump before you update anyway, so you can restore it if anything looks wrong.

If you update to 27.1 again later, what you did on 26.12 comes with you. With the default SQLite, Termix converts the 26.12 database again and keeps the older 27.1 one next to it for 30 days, named like `db-27.1.0-backup.sqlite.pages`.

26.12 gets security fixes for 3 more months. See [backup and restore](/install/backup).

## Docker

```bash
docker compose pull
docker compose up -d
```

If you pinned a version tag, change the tag first.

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
| Linux AppImage or `.deb`                                                          | Itself. The `.deb` asks for your password to install          |
| Windows `.msi`, Chocolatey, portable `.zip`, 32-bit Windows, Linux `.tar.gz`, AUR | Tells you a new version is out and links to the download      |
| Linux Flatpak                                                                     | `flatpak update`. The app also tells you a new version is out |
| Mac App Store                                                                     | The App Store                                                 |

Homebrew still works, but since the app updates itself, `brew upgrade` skips Termix unless you add `--greedy`.

## Mobile apps

Update through the app store you installed from.

The apps and the server should be on the same version. When they are not, the app shows an update screen.

## Plugins

Admins update plugins in the Plugins tab, under Updates. You can:

- Update one plugin, or all of them.
- Turn on auto update for a plugin.
- Pin a plugin to a version so it stays there.

An update that asks for new [capabilities](/develop/reference/capabilities) never installs on its own. It waits for you to review it. See [managing plugins](/guide/plugins).

## Turn off update checks

In Settings, About and diagnostics, enable Turn off update checks to stop the update notices.

## Coming from 2.8 or older

26.10 can only open a database that 2.9 has opened at least once. If you are on 2.8 or older, update to 2.9 first, start it once and sign in, then update to 26.10.

The 2.9 Docker image is `ghcr.io/lukegus/termix:2.9.1`, from before the image moved to `ghcr.io/termix-ssh/termix`. Point your compose file at it, start it once, sign in, then switch back to `ghcr.io/termix-ssh/termix:latest`.

2.9 moved most features into plugins. When it started for the first time, it copied each feature's data into its plugin. Some of that data, like TOTP secrets and RDP passwords, is encrypted with a key that only opens when that user signs in. Ask your users to sign in to 2.9 once so nothing is left behind.

Before 2.9 changes the database, it saves a copy of your data folder in `backups/` inside it.
