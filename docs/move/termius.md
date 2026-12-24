---
title: Move from Termius
description: Bring your Termius hosts into Termix from a CSV file.
---

# Move from Termius

## Export

Termius has no export of its own. Fill in its CSV import template, or use a tool that exports Termius to CSV. Termix reads columns like Label, Hostname/IP, Port, Username, Password, Groups, Tags and Protocol. Comma, semicolon and tab files all work.

## Import into Termix

1. Open Hosts, press More and pick Import from SSH config or another app.
2. Under App, pick Termius or CSV, or leave it on Find out from the file.
3. Press Pick files or Pick folder and choose what you exported.
4. Look over the list. It shows what comes with each host, things to check, and entries that were left out.
5. Set a Username for hosts without one if you need it. Turn on Update existing hosts to update hosts with the same address, port and username instead of skipping them.
6. Press Import.

One import takes up to 20 MB and 2000 hosts.

## What comes over

| What                                | Comes over                                                                  |
| ----------------------------------- | --------------------------------------------------------------------------- |
| Name, address, port, username       | Yes                                                                         |
| Groups                              | Yes, as folders. Use `/` for folders inside folders                         |
| Tags                                | Yes                                                                         |
| Passwords                           | Yes, if the file has them                                                   |
| Protocol                            | SSH, Telnet, RDP and VNC. Mosh and SFTP come in as SSH. Others are left out |
| Notes                               | Yes                                                                         |
| Keys                                | No. A key column is copied into the host's notes                            |
| Jump hosts, port forwards, snippets | No                                                                          |

This works for any CSV with those columns, not only Termius.

A CSV with passwords in it is not encrypted. Delete it once you are done.
