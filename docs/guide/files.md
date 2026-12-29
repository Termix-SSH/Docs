---
title: Files
---

# Files

Open Files from a host. For SSH hosts it uses SFTP. Use New or Upload in the toolbar to add files. In Places, Home opens the home directory on the server. You can type `~` or `$HOME` in the path.

## Open a file

Select a file to open its editor or viewer inside Files. The toolbar shows the path and a Back button to return to the list. Use Open files to switch between files you have opened. Termix asks before discarding unsaved changes.

Use [split screen](/guide/split-screen) to keep a terminal beside Files.

YAML and JSON files show mistakes as you type. Saving a broken one asks first, and autosave waits until it is fixed. Templated YAML and files over 2 MB are not checked. Binary and very large files can be opened as hex, which shows them read only with offsets and search.

The grid view shows small thumbnails for PNG, JPEG, GIF, WebP and BMP pictures up to 5 MB. Your browser makes them, so each picture you see is read from the host. Turn Show thumbnails off in Settings, Files to stop that.

## Search {#search}

Search finds names in the current folder. Pick Subfolders or Inside files, then press Enter. It runs on the host, can be stopped, and opens a match at its line. `/proc`, `/sys`, other filesystems and binary files are skipped. Folders that need sudo are searched when you use sudo.

FTP, WebDAV and SMB can only search names.

## Follow a file {#follow}

Follow shows new lines of a log as they are written. You can pause, filter or highlight lines and jump to the end. It keeps going when the log is rotated. Over FTP, WebDAV and SMB, it follows the file by its size.

## Permissions, links and checksums

- Change permissions on a folder can include everything inside it, for folders only or programs only, and the owner and group. It runs as a job, never follows links, and asks you to type the name of a system folder.
- New link creates a symbolic link, and Change link target edits one. Broken links are marked.
- Checksum works out SHA-256, SHA-1 or MD5 and compares it with one you paste.

## Uploads {#uploads}

In a browser, uploads over 16 MB to an SSH host pick up where they stopped after a lost connection, a restart or a reload. Open More actions, Unfinished uploads, press Continue and pick the same file. An unfinished upload nobody continues is deleted after a day.

To limit speed, set Transfer speed limit (MB/s) in Settings, Files. It is shared by all your running uploads, downloads and copies between hosts. A single transfer can get its own speed in the jobs list.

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

Termix speaks SMB 2.1 to 3.1.1, with signing and encryption, and signs in with NTLMv2. SMB 1 is not supported. Leave the share name empty to list the shares. For guest access, leave the username empty. Renaming can't move a file from one share to another.

FTP, WebDAV and SMB folders with more than 100,000 items are not opened.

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

## Sync folders {#sync-folders}

In the desktop app, the two arrows button on the SFTP page makes one folder match another, between your computer and a host, in one direction.

1. Pick the two folders and the direction.
2. Choose how to compare: size and time, or checksum. Checksum is slower and right even when the times are wrong.
3. Add ignore patterns, one per line, like `*.log` or `node_modules/`.
4. Press Preview. It lists what is new, changed, extra and skipped. Nothing is copied yet.
5. Press Start sync.

Delete extra files is off by default. When on, Termix asks you to confirm the number and moves them to the trash. Links are skipped. Save pair keeps the folders on your computer to run again. On Linux, the trash on your computer needs `gio`.

## Local files in the desktop app

In the desktop app, pick This computer on one side of SFTP to upload or download files. In a host's Files tool, Show local files also opens a pane for your computer. Simultaneous File Transfers in settings sets how many files go at once. Lower it if your server limits SFTP channels.

![Files](/img/guide/files.png)
