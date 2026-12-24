---
title: Backup and restore
description: Back up your whole server and bring it back.
---

# Backup and restore

A full backup is one encrypted file with everything on your server. Restore it on an empty server to get that server back.

The export in your account settings is not this. It only holds your own hosts and settings. See [export your own data](#export-from-the-app).

## What is in it

A full backup holds:

- the database: users, hosts, saved passwords and keys, and settings
- the keys Termix made on first start (the `.env` file in the data folder)
- plugins, their data and the access you gave them
- branding and certificates
- session recordings, if you tick them

It does not hold:

- your compose file
- environment variables set outside the data folder's `.env`
- recordings or image folders that live outside the data folder
- symbolic links, empty folders and uploads that are still running

A restored server keeps its own database address, `DATABASE_KEY` and `JWT_SECRET`. So keep your compose file and env file somewhere too.

## Back up now {#back-up}

Only admins can do this.

1. Open Settings and pick Data, under Server.
2. Under Full backup, type a passphrase of 12 characters or more, twice.
3. Tick Session recordings if you want them in the file. They can be big.
4. Press Back up now and confirm with your password or second factor.
5. The backup runs as a job in the bottom bar. Download the file from Backups on this server.

![Full backup in Settings, Data](/img/guide/backup.png)

The file is called `termix-<version>-<date>-<id>.tmxbackup`. It is saved in `/app/data/backups/server` in Docker, or `db/data/backups/server` when you run from source. Download it too, so a broken disk does not take it along.

Whoever has the file and its passphrase can open every saved password in it. Nobody can reset the passphrase. Every backup is written to the audit log, and one you start by hand also sends an alert to admins.

## Back up on a schedule

On the same page, set Schedule to Every day or Every Sunday, and pick the time and time zone.

- Scheduled backups use the passphrase saved on the server. It is stored sealed, so keep your own copy.
- Keep sets how many backups stay. It is 7 unless you change it. Older ones are deleted, on the server and in the bucket.
- Termix checks for free space first and opens every file after making it.
- Admins get an alert when a scheduled backup fails or is missed. Last results on the page shows each run.

To write backups to another disk, mount it and set `TERMIX_BACKUP_DIR` to a folder on it. It has to be outside the data folder. Several servers can share one folder or bucket. Each one only counts its own files when it deletes old ones.

### Copy to S3

Turn on Copy to S3 to also put every backup in an S3 compatible bucket. No plugin is needed.

| Field                            | What to enter                                              |
| -------------------------------- | ---------------------------------------------------------- |
| Endpoint                         | Leave empty for Amazon S3. Otherwise the server's address. |
| Region, Bucket                   | As your storage provider gives them.                       |
| Folder                           | Optional.                                                  |
| Access key ID, Secret access key | A key that can write to the bucket.                        |
| Path style addresses (Advanced)  | Most servers other than Amazon S3 need this.               |
| CA certificate (Advanced)        | For a server with its own certificate authority.           |
| Allowed private hosts (Advanced) | Needed when the bucket is on a private address.            |

Termix saves a bucket only once it answers.

Each user can also [back up their own hosts to S3](/guide/import-export#s3) from the Hosts page. That is not a server backup.

## Restore

A backup restores on a Termix of the same version or newer. A server backup restores on a server, and a desktop backup in the desktop app. Restoring into another type of database needs the same version on both sides.

1. Set up a new Termix with an empty data folder.
2. If the backup is only in your bucket, download the file first.
3. Open Termix. On the Make the admin account screen, find Have a full backup? and press Restore it. In the desktop app, pick Restore a backup on the first start screen.
4. Choose the file, type its passphrase and press Restore.
5. Termix checks the whole file, puts it back and restarts. Sign in with an account from the backup.

If the file is refused, nothing changes. Everyone has to sign in again after a restore. If the restored server does not start three times in a row, Termix puts the old data back.

Termix restarts by exiting. The compose files in these docs start it again. If you wrote your own systemd unit or container entrypoint, give it a restart policy, or start Termix by hand.

## Restore from a shell

Use this when the server already has accounts, or does not start. Put the backup file in the current folder and name it `termix.tmxbackup`, then:

```bash
docker compose stop termix
docker compose run --rm -v "$PWD":/restore termix \
  termix-recover restore /restore/termix.tmxbackup --replace
docker compose start termix
```

It asks for the passphrase. A backup that is already on the server is in `/app/data/backups/server/`, so you can leave out `-v` and use that path.

- `--replace` overwrites a server that has accounts. The old data is kept in `backups/replaced-<date>` in the data folder. Without it, only a server with no accounts takes a backup.
- `--replace` works with SQLite only. With PostgreSQL or MySQL, point Termix at a new empty database and leave it out.
- `--passphrase-file <file>` reads the passphrase from a file instead of asking.
- `--key-file <file>` reads `ENCRYPTION_KEY` from a file. See below.

If it says it can't read the file, make the file readable for the user Termix runs as, for example with `chmod 644 termix.tmxbackup`, and remove it when you are done.

Without Docker, stop Termix and run `npm run recover -- restore <file> --replace` in the Termix folder, as the same user Termix runs as.

## Keys kept outside the data folder

Some people give Termix its keys from environment variables or secret files, such as `ENCRYPTION_KEY` or `ENCRYPTION_KEY_FILE`. A backup leaves those keys out unless you tick Keys set outside Termix.

- Ticked: the file is enough to restore.
- Not ticked: the restore asks for `ENCRYPTION_KEY`. Keep a copy of it apart from the backup, or you can't open the saved passwords. Keep `OIDC_SYSTEM_SECRET` and `WEBAUTHN_SYSTEM_SECRET` too if you set them yourself.

If the new server already gets a different `ENCRYPTION_KEY` from outside, set the old key there and restart before you restore. The same goes for a server with `TERMIX_REQUIRE_EXTERNAL_SECRETS=true`.

## Copy the data folder instead

You can also back up by copying the whole data folder while Termix is stopped. The copy holds the keys and has no passphrase, so keep it somewhere safe.

```bash
docker compose stop termix
docker compose run --rm -v "$PWD":/backup termix \
  tar czf /backup/termix-data.tgz -C /app/data .
docker compose start termix
```

With PostgreSQL or MySQL the database is not in that folder. Back it up with your usual tools too, such as `pg_dump`.

To put a copy back, stop Termix, replace what is in the folder and start it. This deletes the current data first:

```bash
docker compose stop termix
docker compose run --rm -v "$PWD":/backup termix \
  sh -c "find /app/data -mindepth 1 -delete && tar xzf /backup/termix-data.tgz -C /app/data"
docker compose start termix
```

## Export your own data {#export-from-the-app}

These exports are handy for moving your own things. They are not a backup of the server.

- Settings, Account, Your data: export and import your own hosts, credentials and settings as a `.sqlite` file. Other users' data is not in it.
- Hosts, More, Export: write your hosts to Termix JSON or an SSH config. See [import and export](/guide/import-export).

These files can hold your secrets, decrypted. Treat them like passwords.
