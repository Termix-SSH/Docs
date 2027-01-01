---
title: Move from PuTTY
description: Bring your PuTTY saved sessions into Termix.
---

# Move from PuTTY

## Export

PuTTY keeps sessions in the Windows registry. Export them from a command prompt:

```bash
reg export HKCU\Software\SimonTatham putty.reg
```

## Import into Termix

1. Open Hosts, press More and pick Import from SSH config or another app.
2. Under App, pick PuTTY, or leave it on Find out from the file.
3. Press Pick files or Pick folder and choose what you exported.
4. Look over the list. It shows what comes with each host, things to check, and entries that were left out.
5. Set a Username for hosts without one if you need it. Turn on Update existing hosts to update hosts with the same address, port and username instead of skipping them.
6. Press Import.

One import takes up to 20 MB and 2000 hosts.

## What comes over

| What                                            | Comes over                                           |
| ----------------------------------------------- | ---------------------------------------------------- |
| Name, address, port, username                   | Yes                                                  |
| SSH and Telnet sessions                         | Yes                                                  |
| Serial sessions                                 | No. Open them with Serial in Quick Connect           |
| Raw and Rlogin sessions                         | No                                                   |
| Passwords                                       | No. PuTTY does not save them                         |
| Keys                                            | No. The key file path is written in the host's notes |
| Proxy, port forwards, colors and other settings | No                                                   |

## Your keys

Termix takes OpenSSH and PEM keys, and PuTTY version 2 keys (RSA or DSA). PuTTY 0.75 and newer save version 3 keys. Open one in PuTTYgen and use Conversions, Export OpenSSH key, then add it in [Credentials](/guide/credentials).
