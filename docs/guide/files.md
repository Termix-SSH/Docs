---
title: Files
---

# Files

Open Files from a host. For SSH hosts it uses SFTP. Pick New file or upload a file in the current directory. Use split screen to keep a terminal beside it.

## FTP hosts

Some devices only speak FTP, like an Xbox 360 or a Wii. Open the host in Manage, add the FTP protocol and fill in the port, security and login. Choose None for plain FTP, or Explicit or Implicit TLS for FTPS. Anonymous sign in is a login choice too.

A host with SSH and File Manager on opens over SFTP first. Pick FTP in the toolbar to use it instead.

## WebDAV hosts

WebDAV works with Nextcloud, ownCloud, many NAS boxes and any web server with WebDAV on. Open the host in Manage, add the WebDAV protocol and fill in:

- HTTPS, on unless the server has none, and the port if it is not 443 or 80.
- Path, where WebDAV lives on the server. Nextcloud uses `/remote.php/dav/files/<your user>`. Leave it empty for the root.
- The login. Termix signs in with Basic authentication, so keep HTTPS on.

## SMB shares

SMB opens a Windows or Samba share, like a NAS. Open the host in Manage, add the SMB protocol and fill in the share name, the domain or workgroup (WORKGROUP when unsure), and the login.

Termix speaks SMB 2 and signs in with NTLMv2. Samba, most NAS boxes and older Windows work. Shares that require SMB 3, encryption or signing do not work yet. That includes Windows 11 24H2 and Windows Server 2025 with their default settings.

## Trash

Deleting a file moves it to a trash folder, `.termix-trash` in your home folder on that server, instead of destroying it. Open Trash from the sidebar to see what you deleted and Restore it to where it was.

- Each host and user has its own trash.
- Restore fails rather than overwriting something that is now at that path.
- Items older than the retention period, 7 days by default, are cleaned up when you open the trash. Change it in the trash view, from 1 to 3650 days.
- Files on a different filesystem than your home folder can't go to the trash. Termix tells you instead of quietly deleting them.
- Deleting from the trash, or emptying it, is permanent.

Turn off Confirm before moving files to trash in Settings, File Manager to skip the question.

To skip the trash, tick Delete permanently in the delete prompt, or press Shift+Delete, which opens the prompt with it already ticked. A permanent delete always asks first, even with the question turned off.

## Copy between hosts

Open SFTP from a host's menu to see two hosts side by side, and copy between them. Termix tries a direct route between the hosts and a relay through Termix, picks the faster one, and checks every file with SHA-256 when it is done.

Both hosts need to be reachable from the Termix server.

## Local files in the desktop app

In the desktop app, Show local files adds your own computer as a pane next to the server, for drag and drop in both directions. Simultaneous File Transfers in settings sets how many files go at once. Lower it if your server limits SFTP channels.

![Files](/img/guide/files.png)
