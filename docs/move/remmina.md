---
title: Move from Remmina
description: Bring your Remmina connections into Termix.
---

# Move from Remmina

## Export

Your connections are `.remmina` files in `~/.local/share/remmina`. Add `remmina.pref` from `~/.config/remmina` to bring saved passwords.

## Import into Termix

1. Open Hosts, press More and pick Import from SSH config or another app.
2. Under App, pick Remmina, or leave it on Find out from the file.
3. Press Pick files or Pick folder and choose what you exported. Pick `remmina.pref` and any key files in the same step.
4. Look over the list. It shows what comes with each host, things to check, and entries that were left out.
5. Set a Username for hosts without one if you need it. Turn on Update existing hosts to update hosts with the same address, port and username instead of skipping them.
6. Press Import.

One import takes up to 20 MB and 2000 hosts.

## What comes over

| What                                       | Comes over                                                                    |
| ------------------------------------------ | ----------------------------------------------------------------------------- |
| Name, address, port, username              | Yes                                                                           |
| Groups                                     | Yes, as folders                                                               |
| SSH, SFTP, RDP, VNC and Telnet connections | Yes. SFTP comes in as SSH                                                     |
| Other connections                          | No                                                                            |
| Passwords                                  | Yes, with `remmina.pref`. Passwords kept in your desktop keyring are not read |
| SSH keys and agent sign in                 | Yes. Pick the key files too                                                   |
| SSH tunnels                                | Yes, as jump hosts                                                            |
| RD Gateway and RDP domain                  | Yes                                                                           |
| Proxy commands                             | No. They are listed so you can check them                                     |
