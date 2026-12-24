---
title: Move from Royal TS or Royal TSX
description: Bring your Royal TS or Royal TSX document into Termix.
---

# Move from Royal TS or Royal TSX

## Export

Pick your Royal TS document, a `.rtsz` or `.rtsx` file. A document that is encrypted as a whole can't be read, so save a copy without encryption first and delete it afterwards.

## Import into Termix

1. Open Hosts, press More and pick Import from SSH config or another app.
2. Under App, pick Royal TS or Royal TSX, or leave it on Find out from the file.
3. Press Pick files or Pick folder and choose what you exported. Pick your key files in the same step if the document uses them.
4. Look over the list. It shows what comes with each host, things to check, and entries that were left out.
5. Set a Username for hosts without one if you need it. Turn on Update existing hosts to update hosts with the same address, port and username instead of skipping them.
6. Press Import.

One import takes up to 20 MB and 2000 hosts.

## What comes over

| What                                                                 | Comes over                                                       |
| -------------------------------------------------------------------- | ---------------------------------------------------------------- |
| Name, address, port, username                                        | Yes, including logins taken from a parent folder or a credential |
| Folders                                                              | Yes. The trash folder is skipped                                 |
| Terminal (SSH and Telnet), RDP, VNC and file transfer (SFTP and SCP) | Yes                                                              |
| FTP, web and other connections                                       | No                                                               |
| Passwords                                                            | No. Royal encrypts them                                          |
| Keys                                                                 | Yes, if you pick the key files too                               |
| Secure Gateway and VNC over SSH                                      | Yes, as jump hosts                                               |
| RD Gateway and RDP domain                                            | Yes                                                              |
| Description                                                          | Yes, as notes                                                    |
