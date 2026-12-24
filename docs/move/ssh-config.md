---
title: Move from an SSH config
description: Bring the hosts in your OpenSSH config into Termix.
---

# Move from an SSH config

## Export

There is nothing to export. Pick your `~/.ssh/config`, or the whole `.ssh` folder to bring keys and included files along. Nothing in the file is run.

## Import into Termix

1. Open Hosts, press More and pick Import from SSH config or another app.
2. Under App, pick SSH config, or leave it on Find out from the file.
3. Press Pick files or Pick folder and choose what you exported.
4. Look over the list. It shows what comes with each host, things to check, and entries that were left out.
5. Set a Username for hosts without one if you need it. Turn on Update existing hosts to update hosts with the same address, port and username instead of skipping them.
6. Press Import.

One import takes up to 20 MB and 2000 hosts.

## What comes over

| What                                                                        | Comes over                                       |
| --------------------------------------------------------------------------- | ------------------------------------------------ |
| Host entries with a HostName                                                | Yes. Entries without one are listed and skipped  |
| Settings from `Host *` and other pattern blocks                             | Yes                                              |
| Address, port, user                                                         | Yes                                              |
| IdentityFile keys                                                           | Yes, if you pick the folder or the key files     |
| Include files                                                               | Yes, if you pick them                            |
| ProxyJump, and ProxyCommand that uses `ssh -W` or `nc` through another host | Yes, as jump hosts. Missing jump hosts are added |
| Other ProxyCommand and Match blocks                                         | No. They are listed. `Match all` is applied      |
| ForwardAgent, ServerAliveInterval, ServerAliveCountMax                      | Yes                                              |
| Port forwards and other options                                             | No                                               |

You can also go the other way: Hosts, More, Export with the SSH config format. See [import and export](/guide/import-export).
