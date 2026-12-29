---
title: Move from Apache Guacamole
description: Bring your Guacamole connections into Termix.
---

# Move from Apache Guacamole

## Export

Guacamole has no export button, so use one of these:

- `user-mapping.xml`, if you keep your connections there
- A batch import file (JSON, CSV or YAML), if you made your connections with one
- A plain dump of its database

For MySQL or MariaDB:

```sh
mysqldump guacamole_db guacamole_connection guacamole_connection_parameter guacamole_connection_group > guacamole.sql
```

For PostgreSQL:

```sh
pg_dump -t guacamole_connection -t guacamole_connection_parameter -t guacamole_connection_group guacamole_db > guacamole.sql
```

Add the user and password options your database needs. Termix only reads the dump and never runs it. The file holds your passwords in plain text, so delete it when you are done.

## Import into Termix

1. Open Hosts, press More and pick Import from SSH config or another app.
2. Under App, pick Apache Guacamole, or leave it on Find out from the file.
3. Press Pick files and choose the file you made.
4. Look over the list. It shows what comes with each host, things to check, and entries that were left out.
5. Set a Username for hosts without one if you need it. Turn on Update existing hosts to update hosts with the same address, port and username instead of skipping them.
6. Press Import.

One import takes up to 20 MB and 2000 hosts.

## What comes over

| What                                                  | Comes over                             |
| ----------------------------------------------------- | -------------------------------------- |
| Name, address, port, username                         | Yes                                    |
| Passwords, private keys and passphrases               | Yes                                    |
| Connection groups                                     | Yes, as folders                        |
| SSH, Telnet, RDP and VNC                              | Yes                                    |
| Kubernetes and other protocols                        | No                                     |
| RDP domain, security mode, certificate check, gateway | Yes                                    |
| Screen, clipboard, sound and drive settings           | Yes, where Termix has the same setting |
| Other settings                                        | No. They are listed by name            |
| Tokens like `${GUAC_USERNAME}`                        | No. The field is left empty and listed |
| Users, permissions, sharing profiles and history      | No                                     |
