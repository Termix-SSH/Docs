---
title: Move from Tabby
description: Bring your Tabby profiles into Termix.
---

# Move from Tabby

## Export

Pick `config.yaml` from the Tabby folder. Tabby can show it under Settings, Config file.

## Import into Termix

1. Open Hosts, press More and pick Import from SSH config or another app.
2. Under App, pick Tabby, or leave it on Find out from the file.
3. Press Pick files or Pick folder and choose what you exported. If the config is encrypted or uses the vault, type the vault passphrase in the Password field and press Open.
4. Look over the list. It shows what comes with each host, things to check, and entries that were left out.
5. Set a Username for hosts without one if you need it. Turn on Update existing hosts to update hosts with the same address, port and username instead of skipping them.
6. Press Import.

One import takes up to 20 MB and 2000 hosts.

## What comes over

| What                                       | Comes over                                |
| ------------------------------------------ | ----------------------------------------- |
| Name, address, port, username              | Yes. A profile with no username gets root |
| Groups and group defaults                  | Yes, as folders                           |
| SSH and Telnet profiles                    | Yes                                       |
| Local shells, serial and other profiles    | No                                        |
| Saved passwords and vault keys             | Yes, with your vault passphrase           |
| Key files                                  | Yes, if you pick them too                 |
| Jump hosts and SSH proxy commands          | Yes, as jump hosts                        |
| Agent sign in, agent forwarding, keepalive | Yes                                       |
| Port forwards, colors, fonts               | No                                        |
