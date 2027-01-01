---
title: Sharing
description: Give other users access to your hosts and credentials.
---

# Sharing

Share a host with a person or a whole role. They can use it without getting their own copy, and you can take it back any time.

## Share a host

Open the host's menu and pick Share Host, or use the Sharing section in the editor.

1. Pick users or roles under Share with.
2. Pick a Permission level.
3. Pick when it expires: never, 1 hour, 24 hours, 7 days, 30 days, or a custom number of hours.
4. Press Share.

## Levels

| Level   | What they can do                                                                                            |
| ------- | ----------------------------------------------------------------------------------------------------------- |
| Connect | Open sessions: terminal, remote desktop, file manager, tunnels, Docker. They can't see the host's settings. |
| View    | Connect, and see the settings. Secrets are never shown.                                                     |
| Edit    | View, and change settings. Changes apply to the real host.                                                  |
| Manage  | Edit, and share it with others, change levels and revoke access.                                            |

Only the owner can delete the host, change how it signs in or change where it connects (address, ports, jump hosts, proxy and Cloudflare Tunnel).

## How they sign in

Turn on Share SSH Authentication on the host to let the people you share with use your login for it. Each gets an encrypted copy, which updates when you change it and is removed when you revoke.

It is off for a new host, which keeps your login private. Then each person picks their own with Set personal SSH authentication from the host's menu. A personal login always wins over yours. RDP, VNC and Telnet logins can be set the same way.

On a linked desktop app, hosts shared at Connect or View come without your login. They connect through the server, or with a device login the person adds on that desktop. Edit and Manage get the login like before.

When many hosts are shared with you in one folder, set your login once with the key button on the folder (Set personal login for shared hosts). You can set one for each protocol. It is used for every host shared with you in that folder and its subfolders. A login set on a single host still wins over the folder's, and a subfolder's wins over its parent's.

A shared host that goes through a jump host you did not share still connects. Termix uses your login for the jump host, only to reach that host, and shows the other person nothing about it. This also applies when Share SSH Authentication is off.

Taking a share away closes what the person had open on the host. A share with an end time closes within 30 seconds of it.

## Share a folder

Share Folder shares every host in it. The share also stays on the folder: a host you add to it later, or move into it, gets the same access. Stop inheriting removes that rule for future hosts.

## Share a live session {#share-a-live-session}

Share is in the tools of a terminal, RDP, VNC, Apple Remote Desktop, Telnet or RustDesk session. It shows the session to someone else while it is running.

1. Pick who: anyone with the link, or a Termix user.
2. Pick View only or Control. View only is the default. With Control they can type and click like you.
3. Pick how long, from 15 minutes to 7 days. One hour is the default.
4. For a link, you can set a password. Create the link and copy it. It is only shown once.

The bottom bar says how many people are watching. End cuts everyone off at once. A share also ends when its time runs out. Sessions shared with you are listed on the Hosts page, and a user you share with needs no access to the host. Guests get no clipboard, files or drives. Serial, the local terminal, Quick Connect, Moonlight and VM consoles can't be shared.

Admins turn sharing on and set a Public URL for guest links in Settings, Data, Session sharing. Each host also has a switch. Shares and joins are written to the audit log.

RustDesk guests need https or localhost for the video. A guest on a phone with control of a remote desktop can tap but has no on screen keyboard.

Share links from 26.12 keep working. Sharing stays off if the Session Sharing plugin was off or not installed. Meeting rooms are not part of it.

## Credentials

Credentials have their own sharing. See [credentials](/guide/credentials#share).

## Roles

Admins make roles and put users in them. See [roles](/guide/roles).

In Hosts, select several rows to share them with the same people or roles in one form.
