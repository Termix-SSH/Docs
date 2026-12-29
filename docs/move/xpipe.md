---
title: Move from XPipe
description: Bring your XPipe connections into Termix.
---

# Move from XPipe

## Export

There is nothing to export. Termix reads the XPipe storage folder, usually `.xpipe/storage` in your home folder. It is a hidden folder on macOS and Linux.

If your vault has Encrypt all vault data turned on, turn it off first. Nothing in an encrypted vault can be read.

## Import into Termix

1. Open Hosts, press More and pick Import from SSH config or another app.
2. Under App, pick XPipe, or leave it on Find out from the file.
3. Press Pick folder and choose the `storage` folder.
4. Look over the list. It shows what comes with each host, things to check, and entries that were left out.
5. Set a Username for hosts without one if you need it. Turn on Update existing hosts to update hosts with the same address, port and username instead of skipping them.
6. Press Import.

One import takes up to 20 MB and 2000 hosts.

## What comes over

| What                                          | Comes over                                                 |
| --------------------------------------------- | ---------------------------------------------------------- |
| Name, address, port, username                 | Yes                                                        |
| Categories                                    | Yes, as folders                                            |
| Tags and notes                                | Yes                                                        |
| SSH, SSH config entries, RDP and VNC          | Yes                                                        |
| Passwords and keys sealed by the vault        | No. The host comes over and is listed, so you can add them |
| Key files                                     | Yes, if they are in the storage folder                     |
| Jump hosts, tunnels and RD Gateway            | Yes                                                        |
| Shells, containers, scripts and other entries | No                                                         |
