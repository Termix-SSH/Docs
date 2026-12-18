---
title: Updating
---

# Updating

## From 26.12 to 27.1

Keep your data volume and keys. For Postgres or MySQL, take a dump with `pg_dump` or `mysqldump` before starting 27.1. Termix cannot copy an external database.

Pull the new image and recreate the container, or install the new desktop version. The old full and minimal image tags point to the same image. Full desktop installs update to the same installer as other installs.

Hosts, credentials, permissions, enrollments and settings stay in place. The terminal, files and other built-in tools are ready on first start. Termix restores signed copies of the old plugins you used. Plugins without data can stay off. Open Plugins, After the update as an admin to see what came back, retry a failed download or turn a plugin back on.

For a server without internet, copy `termix-old-plugins.tar` from the release to the data directory before startup, or select the file under After the update. Leave it packed. If you use OPKSSH offline, also provision its [verified helper binary](/plugins/opkssh) before starting the new image. Termix checks each package signature.

## Going back

Stop Termix first. Restore into a separate data folder with the original keys. If you later update again, start from the folder used by 26.12 so you keep the changes you made there. Going back restores the data as it was before the upgrade. Later changes are lost.

- SQLite: before migration Termix tries to copy the database and its matching metadata into the data directory. Look for `db-<version>-backup.sqlite.encrypted` and, for a two-file database, its `.meta` file. Check the startup log to confirm the copy succeeded. Termix removes old copies after 30 days. Move `db.sqlite.pages` out of the directory. Restore the copy as `db.sqlite.encrypted`. If there is a matching metadata file, restore it as `db.sqlite.encrypted.meta`. For an unencrypted database, use the original filename shown in the log.
- Postgres or MySQL: restore your pre-update dump.

Start the 26.12 desktop version or pin the image to `ghcr.io/termix-ssh/termix:26.12`. Keep the original keys and data volume. See [backup and restore](/install/backup).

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

In Settings, Appearance, turn on Disable Update Checks to stop the update notices.

## Coming from 2.8 or older

26.10 can only open a database that 2.9 has opened at least once. If you are on 2.8 or older, update to 2.9 first, start it once and sign in, then update to 26.10.

The 2.9 Docker image is `ghcr.io/lukegus/termix:2.9.1`, from before the image moved to `ghcr.io/termix-ssh/termix`. Point your compose file at it, start it once, sign in, then switch back to `ghcr.io/termix-ssh/termix:latest`.

2.9 moved most features into plugins. When it started for the first time, it copied each feature's data into its plugin. Some of that data, like TOTP secrets and RDP passwords, is encrypted with a key that only opens when that user signs in. Ask your users to sign in to 2.9 once so nothing is left behind.

Before 2.9 changes the database, it saves a copy of your data folder in `backups/` inside it.
