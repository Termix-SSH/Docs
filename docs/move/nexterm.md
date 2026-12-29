---
title: Move from Nexterm
description: Bring your Nexterm servers into Termix.
---

# Move from Nexterm

## Export

Nexterm keeps its servers in a database, so make a plain dump of it.

For SQLite, which is the default:

```sh
sqlite3 data/nexterm.db ".dump entries folders identities entries_identities credentials folder_identity_profiles tags entry_tags" > nexterm.sql
```

For MySQL:

```sh
mysqldump --hex-blob nexterm entries folders identities entries_identities credentials folder_identity_profiles tags entry_tags > nexterm.sql
```

Keep `--hex-blob`, or the saved passwords will not survive the dump. Termix only reads the dump and never runs it.

To bring passwords and keys along you also need the `ENCRYPTION_KEY` your Nexterm server runs with.

## Import into Termix

1. Open Hosts, press More and pick Import from SSH config or another app.
2. Under App, pick Nexterm, or leave it on Find out from the file.
3. Press Pick files and choose the file you made. Type the `ENCRYPTION_KEY` in the Password field and press Open. Without it the hosts come over with no passwords or keys.
4. Look over the list. It shows what comes with each host, things to check, and entries that were left out.
5. Set a Username for hosts without one if you need it. Turn on Update existing hosts to update hosts with the same address, port and username instead of skipping them.
6. Press Import.

One import takes up to 20 MB and 2000 hosts.

## What comes over

| What                                                      | Comes over                                      |
| --------------------------------------------------------- | ----------------------------------------------- |
| Name, address, port, username                             | Yes                                             |
| Folders and settings they hand down                       | Yes                                             |
| Tags and notes                                            | Yes                                             |
| SSH, SFTP, Telnet, RDP and VNC                            | Yes. SFTP comes in as SSH                       |
| Passwords, keys and passphrases                           | Yes, with the `ENCRYPTION_KEY`                  |
| Jump hosts                                                | Yes                                             |
| RDP domain, security, keyboard layout, sound and resizing | Yes                                             |
| Proxmox guests                                            | No. Use Import from Proxmox on the Proxmox host |
| Users, organizations, snippets and scripts                | No                                              |
