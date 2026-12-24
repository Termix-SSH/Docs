---
title: Move from SecureCRT
description: Bring your SecureCRT sessions into Termix.
---

# Move from SecureCRT

## Export

In SecureCRT, open Tools, Export Settings and save the XML file. You can also pick your `Config/Sessions` folder.

## Import into Termix

1. Open Hosts, press More and pick Import from SSH config or another app.
2. Under App, pick SecureCRT, or leave it on Find out from the file.
3. Press Pick files or Pick folder and choose what you exported.
4. Look over the list. It shows what comes with each host, things to check, and entries that were left out.
5. Set a Username for hosts without one if you need it. Turn on Update existing hosts to update hosts with the same address, port and username instead of skipping them.
6. Press Import.

One import takes up to 20 MB and 2000 hosts.

## What comes over

| What                                       | Comes over                                                       |
| ------------------------------------------ | ---------------------------------------------------------------- |
| Name, address, port, username              | Yes                                                              |
| Folders                                    | Yes                                                              |
| Description                                | Yes, as notes                                                    |
| SSH1, SSH2, Telnet and RDP sessions        | Yes. Telnet over SSL becomes plain Telnet                        |
| Serial, Rlogin and other sessions          | No                                                               |
| Passwords                                  | No                                                               |
| Keys                                       | No. A session's own key file path is written in the host's notes |
| Jump hosts, port forwards, scripts, colors | No                                                               |

Add passwords and keys in [Credentials](/guide/credentials) after the import.
