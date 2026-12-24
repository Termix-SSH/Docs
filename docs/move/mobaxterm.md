---
title: Move from MobaXterm
description: Bring your MobaXterm sessions into Termix.
---

# Move from MobaXterm

## Export

In MobaXterm, right click User sessions and pick Export all sessions to file. You can also use your `MobaXterm.ini`.

## Import into Termix

1. Open Hosts, press More and pick Import from SSH config or another app.
2. Under App, pick MobaXterm, or leave it on Find out from the file.
3. Press Pick files or Pick folder and choose what you exported.
4. Look over the list. It shows what comes with each host, things to check, and entries that were left out.
5. Set a Username for hosts without one if you need it. Turn on Update existing hosts to update hosts with the same address, port and username instead of skipping them.
6. Press Import.

One import takes up to 20 MB and 2000 hosts.

## What comes over

| What                                                           | Comes over                                           |
| -------------------------------------------------------------- | ---------------------------------------------------- |
| Name, address, port, username                                  | Yes. VNC sessions have no username                   |
| Folders                                                        | Yes                                                  |
| SSH, Telnet, RDP and VNC sessions                              | Yes                                                  |
| Serial, SFTP, FTP, Mosh, Rlogin, shell, WSL and other sessions | No                                                   |
| Passwords                                                      | No                                                   |
| Keys                                                           | No. The key file path is written in the host's notes |
| Jump hosts, tunnels, terminal settings, macros                 | No                                                   |

After the import, add your passwords and keys in [Credentials](/guide/credentials). Use Edit settings on several selected hosts to give them the same one.
