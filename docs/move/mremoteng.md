---
title: Move from mRemoteNG
description: Bring your mRemoteNG connections into Termix, with passwords.
---

# Move from mRemoteNG

## Export

Copy `confCons.xml` from the mRemoteNG folder in `%APPDATA%`, or use File, Save connection file as.

## Import into Termix

1. Open Hosts, press More and pick Import from SSH config or another app.
2. Under App, pick mRemoteNG, or leave it on Find out from the file.
3. Press Pick files or Pick folder and choose what you exported. If you set a master password, type it in the Password field and press Open.
4. Look over the list. It shows what comes with each host, things to check, and entries that were left out.
5. Set a Username for hosts without one if you need it. Turn on Update existing hosts to update hosts with the same address, port and username instead of skipping them.
6. Press Import.

One import takes up to 20 MB and 2000 hosts.

## What comes over

| What                                        | Comes over                                 |
| ------------------------------------------- | ------------------------------------------ |
| Name, address, port, username               | Yes                                        |
| Folders                                     | Yes                                        |
| Passwords                                   | Yes. They are decrypted during the import  |
| RDP domain                                  | Yes                                        |
| RD Gateway                                  | Yes, with its own login or the host's      |
| Description                                 | Yes, as notes                              |
| SSH1, SSH2, Telnet, RDP and VNC connections | Yes                                        |
| Rlogin, raw, HTTP and other connections     | No                                         |
| Keys                                        | No. mRemoteNG uses PuTTY sessions for keys |
| Jump hosts, other RDP settings              | No                                         |
