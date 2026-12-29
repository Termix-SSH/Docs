---
title: Move from Active Directory
description: Add the computers in your domain to Termix.
---

# Move from Active Directory

## Export

On a Windows machine with the Active Directory tools, run this in PowerShell:

```powershell
Get-ADComputer -Filter 'Enabled -eq $true' -Properties DNSHostName,OperatingSystem,Description |
  Select-Object Name,DNSHostName,OperatingSystem,Description,DistinguishedName |
  Export-Csv computers.csv -NoTypeInformation -Encoding UTF8
```

Termix never connects to your directory. It only reads `computers.csv`.

## Import into Termix

1. Open Hosts, press More and pick Import from SSH config or another app.
2. Under App, pick Active Directory computers, or leave it on Find out from the file.
3. Press Pick files and choose `computers.csv`.
4. Look over the list. It shows what comes with each host, things to check, and entries that were left out.
5. Set a Username for hosts without one if you need it. Turn on Update existing hosts to update hosts with the same address, port and username instead of skipping them.
6. Press Import.

One import takes up to 20 MB and 2000 hosts.

## What comes over

| What                          | Comes over                                                                           |
| ----------------------------- | ------------------------------------------------------------------------------------ |
| Name and DNS name             | Yes                                                                                  |
| Organizational units          | Yes, as folders, outermost first                                                     |
| Description                   | Yes, as notes                                                                        |
| Windows computers             | Yes, as RDP hosts                                                                    |
| Linux and Unix computers      | Yes, as SSH hosts                                                                    |
| Other systems, or no DNS name | No. They are listed                                                                  |
| Usernames and passwords       | No. Select the hosts after the import and use bulk edit to give them one saved login |
