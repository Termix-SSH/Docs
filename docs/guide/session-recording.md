---
title: Session recording
description: Record terminal and remote desktop sessions and play them back later.
---

# Session recording

Termix can record sessions and play them back later. It is off until you turn it on. The person in a session always sees a Recording mark.

## What is recorded

Recorded:

- SSH terminals, the local terminal (desktop app), Docker and Proxmox consoles and serial, as text
- RDP, VNC, Apple Remote Desktop, Telnet and RustDesk

Not recorded:

- Moonlight streams
- The native Windows RDP window

Remote desktops are saved as video. Keys people type are only kept when you choose it, because they can include passwords. Clipboard text is not part of a desktop recording.

## Start recording

- Per host: in the host form, open Advanced settings, Session recording, and turn on Enable session recording. Record typed keys is next to it.
- For one session: use Record in the session's tools. Stopping saves it.
- For everything: an admin turns on Record every host or Require recording.

## Admin settings

Open Settings, Data, Session recording. The last five are under Advanced.

| Setting                          | What it does                                                                                                      |
| -------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| Record every host                | Records every session. People can still stop it.                                                                  |
| Require recording                | Off, on privileged hosts or on every host. Nobody can stop it, and a session that can't be recorded doesn't open. |
| Retention (days)                 | How long a recording is kept. 30 by default.                                                                      |
| Most space used (MB)             | The oldest recordings are deleted first. 0 is no limit. Recordings on hold are never deleted.                     |
| Record typed keys                | Keeps what people type on every host. Off by default.                                                             |
| Folder                           | Where new recordings go. It is checked when saved.                                                                |
| Encrypt recordings               | On by default.                                                                                                    |
| Alert when a recording is opened | Tells auditors when someone watches or downloads one.                                                             |

Serial sessions in a browser are recorded by the page itself, so requiring recording there depends on the browser. A recording that is cut short, for example by a full disk, says why.

## Watch and export

Open Recordings from the page menu, or from a host's menu under More tools. The player can change speed, skip idle time, seek, go full window and copy a link to a time. Terminal recordings can be searched.

Export saves a recording as text, text with timestamps, an asciicast file, a WebM video for remote desktops, or the original file. Videos are made in your browser and need https and a current browser. You can select several recordings and export them at once.

You see your own recordings. People with the audit permission see all of them. Only admins delete them, and a hold blocks deleting. Every view, download, check and delete is written to the [audit log](/guide/audit-log).

## Notes

Add a note while watching a finished terminal or desktop recording with Add note or the N key. It marks that moment on the time bar and in the list beside the player, and a click jumps there. Shift with the left or right arrow goes to the previous or next note. Older plain text logs have no times, so they take no notes.

Everyone who can watch a recording can read its notes and add one. You change and delete your own, and whoever can delete the recording can delete any note. On a recording on hold, notes can be added but not changed or deleted. Notes never change the recording file or its checksum, are not part of exports, and are deleted with the recording. Searching the recordings list also finds them.

## Where they are kept

Recordings are kept in `plugin-data/session-recording` in the Termix data folder (`/app/data` in Docker) unless you set another folder. They stay when the host is deleted.

## After updating from 26.12

Old recordings and settings carry over. Command rules no longer run, and watching a session live is not part of it. If the Session Recording plugin was off, no recording starts on its own.
