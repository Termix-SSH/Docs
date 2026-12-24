---
title: Import and export
description: Move hosts in and out of Termix.
---

# Import and export

Everything here is under Hosts, More. The forms open inside the Hosts page. To move from another app, see [move to Termix](/move).

## Sources

Sources import machines from Proxmox, cloud accounts, Tailscale or Headscale and keep them in sync. Pick Sources in the menu. See [host sources](/guide/host-sources).

## Export

Pick Export, then what to include.

- Scope: all hosts or only the ones you selected.
- Format: Termix JSON, or an SSH config file.
- Include: connection, credentials, notes, tags and pin, proxy, jump hosts, plugin settings and advanced config.

If you include credentials, the file has passwords and keys in it, decrypted. Keep it safe.

The SSH config format writes SSH hosts and their jump hosts, never passwords. With Include private key files you get a zip with the config and the keys you may see, and it is written to the audit log.

## Import

- Import a Termix file reads a JSON export. It skips hosts you already have, or turn on Replace hosts you already have. A host with the same address, port and username counts as the same. Up to 100 hosts at once. Download sample gives you an example file.
- Import from SSH config or another app reads SSH config files and exports from other apps. See [move to Termix](/move).
- Import from Proxmox adds the guests of a Proxmox host.

## Back up hosts to S3 {#s3}

Back up to S3 puts your own hosts, with their passwords and keys, into an S3 bucket, locked with a passphrase. It runs when you press Back up now, every day or every Sunday. Without the passphrase a backup can't be opened, so keep it somewhere safe. To back up the whole server, use a [full backup](/install/backup).

## The JSON format

```json
{
  "hosts": [
    {
      "name": "Web server",
      "ip": "192.168.1.100",
      "port": 22,
      "username": "admin",
      "authType": "password",
      "password": "your-password",
      "folder": "Production/Web",
      "tags": ["web", "nginx"],
      "pin": true,
      "notes": "Main web server"
    },
    {
      "name": "Database",
      "ip": "192.168.1.101",
      "username": "dbadmin",
      "authType": "key",
      "key": "-----BEGIN OPENSSH PRIVATE KEY-----\n...\n-----END OPENSSH PRIVATE KEY-----",
      "keyPassword": "optional-passphrase",
      "folder": "Production"
    },
    {
      "name": "Uses a saved credential",
      "ip": "10.0.0.5",
      "username": "ops",
      "credentialName": "Ops key"
    }
  ]
}
```

| Field                | What it is                                                                                          |
| -------------------- | --------------------------------------------------------------------------------------------------- |
| `name`               | What the host is called.                                                                            |
| `ip`                 | Address or hostname. `address`, `host` and `hostname` work too.                                     |
| `port`               | Port. Defaults to 22 for SSH.                                                                       |
| `username`           | Username. `user` works too.                                                                         |
| `authType`           | `password`, `key`, `credential`, `agent` or `none`. Left out, Termix guesses from the other fields. |
| `password`           | For `password`.                                                                                     |
| `key`, `keyPassword` | For `key`.                                                                                          |
| `credentialName`     | Use a saved credential by name.                                                                     |
| `credentialId`       | Use a saved credential by id.                                                                       |
| `folder`             | Folder path. Use `/` to nest. `group` works too.                                                    |
| `tags`               | A list of tags.                                                                                     |
| `pin`                | `true` to pin it.                                                                                   |
| `notes`              | Private notes.                                                                                      |
| `connectionType`     | The protocol, like `ssh`, `rdp`, `vnc` or `telnet`. Defaults to `ssh`.                              |

An export has many more fields, for jump hosts, proxies and every plugin's settings. Export a host that is set up the way you want to see them.

## Whole account

To move your own data, not just hosts, use Export under Your data in your [account](/guide/account#your-data). To copy the whole server, use a [full backup](/install/backup).
