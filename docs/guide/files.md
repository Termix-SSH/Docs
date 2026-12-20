---
title: Files
---

# Files

Open Files from a host. For SSH hosts it uses SFTP. Use New or Upload in the toolbar to add files. In Places, Home opens the home directory on the server. You can type `~` or `$HOME` in the path.

## Open a file

Select a file to open its editor or viewer inside Files. The toolbar shows the path and a Back button to return to the list. Use Open files to switch between files you have opened. Termix asks before discarding unsaved changes.

Use [split screen](/guide/split-screen) to keep a terminal beside Files.

## FTP hosts

Some devices only speak FTP, like an Xbox 360 or a Wii. Edit the host, add the FTP protocol and fill in the port, security and login. Choose None for plain FTP, or Explicit or Implicit TLS for FTPS. Anonymous sign in is a login choice too.

An SSH host with Files on opens over SFTP first. Pick FTP in the toolbar to use it instead.

## WebDAV hosts

WebDAV works with Nextcloud, ownCloud, many NAS boxes and any web server with WebDAV on. Edit the host, add the WebDAV protocol and fill in:

- HTTPS, on unless the server has none, and the port if it is not 443 or 80.
- Path, where WebDAV lives on the server. Nextcloud uses `/remote.php/dav/files/<your user>`. Leave it empty for the root.
- The login. Termix signs in with Basic authentication, so keep HTTPS on.

## SMB shares

SMB opens a Windows or Samba share, like a NAS. Edit the host, add the SMB protocol and fill in the share name, the domain or workgroup (WORKGROUP when unsure), and the login.

Termix speaks SMB 2 and signs in with NTLMv2. Samba, most NAS boxes and older Windows work. Shares that require SMB 3, encryption or signing do not work yet. That includes Windows 11 24H2 and Windows Server 2025 with their default settings.

## Trash

Deleting a file moves it to a trash folder, `.termix-trash` in your home folder on that server, instead of destroying it. Open Trash from Places to see what you deleted and Restore it to where it was.

- Each host and user has its own trash.
- Restore fails rather than overwriting something that is now at that path.
- Items older than the retention period, 7 days by default, are cleaned up when you open the trash. Change it in the trash view, from 1 to 3650 days.
- Files on a different filesystem than your home folder can't go to the trash. Termix tells you instead of quietly deleting them.
- Deleting from the trash, or emptying it, is permanent.

Turn off Confirm before moving files to trash in Settings, Files to skip the question.

To skip the trash, tick Delete permanently in the delete prompt, or press Shift+Delete, which opens the prompt with it already ticked. A permanent delete always asks first, even with the question turned off.

## Copy between hosts

Open SFTP from the Pages menu. Pick a host on each side. Both hosts need to be reachable from the Termix server. On a phone, use the side switch to see each file list.

Select files and press Copy or Move beside the host picker. The arrows show which way the files will go. You can also use the file menu to copy or move to the other side. Drag files across to copy them into the folder you drop on.

If a name already exists, choose what to do. Use Apply to all to reuse that choice. Transfers between hosts run as jobs in the bottom bar. Termix tries a direct route and a relay, picks the faster one and checks the copied files.

To copy or move files from a host's Files tool, use Copy to host or Move to host in the file menu. The host picker opens inside Files.

## Local files in the desktop app

In the desktop app, pick This computer on one side of SFTP to upload or download files. In a host's Files tool, Show local files also opens a pane for your computer. Simultaneous File Transfers in settings sets how many files go at once. Lower it if your server limits SFTP channels.

![Files](/img/guide/files.png)
