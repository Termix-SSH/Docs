---
title: Move from Asbru Connection Manager
description: Bring your Asbru connections into Termix.
---

# Move from Asbru Connection Manager

## Export

Export your connections from Asbru, or pick `asbru.yml` from `~/.config/asbru`.

## Import into Termix

1. Open Hosts, press More and pick Import from SSH config or another app.
2. Under App, pick Asbru Connection Manager, or leave it on Find out from the file.
3. Press Pick files or Pick folder and choose what you exported.
4. Look over the list. It shows what comes with each host, things to check, and entries that were left out.
5. Set a Username for hosts without one if you need it. Turn on Update existing hosts to update hosts with the same address, port and username instead of skipping them.
6. Press Import.

One import takes up to 20 MB and 2000 hosts.

## What comes over

| What                                                   | Comes over                         |
| ------------------------------------------------------ | ---------------------------------- |
| Name, address, port, username                          | Yes                                |
| Folders and descriptions                               | Yes                                |
| SSH, SFTP, Mosh, Telnet, RDP and VNC                   | Yes. SFTP and Mosh come in as SSH  |
| RDP domain                                             | Yes, from the connection options   |
| Passwords                                              | No                                 |
| Keys                                                   | Yes, if you pick the key files too |
| Jump servers and ssh ProxyJump or ProxyCommand options | Yes, as jump hosts                 |
| Agent forwarding and ServerAliveInterval               | Yes                                |
| SOCKS proxy settings, expect scripts, local commands   | No                                 |
