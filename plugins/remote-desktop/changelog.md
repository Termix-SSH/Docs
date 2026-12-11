---
title: "Changelog"
sidebar_label: "Changelog"
sidebar_position: 99
slug: "/remote-desktop/changelog"
custom_edit_url: null
toc_max_heading_level: 2
plugin_id: "remote-desktop"
plugin_version: "1.4.5"
plugin_latest: true
---
## 1.4.5

### Fixed

- Default desktop connections keep working when the built in engine can only open a local display
- Apple Remote Desktop shows the server cursor with a dot while no cursor is available
- Switching back to a RustDesk monitor resumes its picture
- Paste from the toolbar works on servers opened over plain HTTP
- The Drive files panel lists folders and downloads files with your own guacd

## 1.4.4

### Added

- Paste clipboard text from the session toolbar or with Shift+Insert

### Fixed

- Moonlight tab loads its stream page through Termix again instead of failing with a 401
- Setup no longer asks for guacd when remote desktop runs built in, for example with REMOTE_DESKTOP_ENGINE=builtin
- The RustDesk setting for unencrypted direct connections is saved with the host
- RDP uses even monitor widths within the protocol's display size limits

## 1.4.3

### Added

- View only: a toolbar button stops sending your mouse and keyboard to the session, and the server drops that input, so you can watch first and act when you choose. Built-in engine only
- A setting to start every Quick Connect session view only, and Quick Connect logins from other plugins can ask for view only. A link or plugin can only turn it on, never off
- A Quick Connect session can use a saved credential by its id, opened on the server so the password never reaches the browser (needs Termix 26.11.3)
- Other plugins can dock a panel beside the remote desktop, so Session Sharing opens its share panel there instead of a window over the whole screen

### Fixed

- RDP connects to older Windows Servers that only speak TLS 1.0 or 1.1 again, instead of failing with "TLS failed: read ECONNRESET"
- Ctrl+V inside a session no longer swaps the session's clipboard for your PC's text when that text did not change, so copying files from folder to folder in the session works again
- Ctrl+V reaches the session when your PC's clipboard is empty
- A right-click Copy in the session now reaches your PC's clipboard on plain HTTP too

## 1.4.2

### Added

- Two finger pan for VNC and Apple Remote Desktop on phones, and a Show keyboard button on touch devices
- RustDesk direct IP: an Allow unencrypted sessions switch for older RustDesk versions that never start a secure session. Off by default

### Changed

- Runs in its own process with only the access it needs (plugin API 2.3, needs Termix 26.11.2)
- The RDP drive folder and recordings live in the plugin's own data folder (`/app/data/plugin-data/remote-desktop`). Files in the old `/app/data/rdp-drive` stay there; copy them over if you still need them
- Session Recording takes its own copy of a finished recording
- Kerberos KDC requests run in a worker thread instead of a separate process, so they work in desktop builds that can't start Node
- A Moonlight stream shows inside the tab only when it runs through Termix. A stream on another address opens in its own window, since plugin views can't show other sites (needs Termix 26.11.2)
- Built-in engine frames are about four times smaller, so RDP over a slower link feels quicker
- Form fields use the same background as the rest of Termix
- The simple host editor shows each enabled protocol's connection and login. Display, performance and the rest are under Advanced

### Fixed

- Korean Han/Eng and Hanja keys keep working on Windows, where the keyboard driver marks every press after the first as a repeat
- Keypad digits type in RDP sessions when Num Lock is on
- The Windows key and its shortcuts reach a focused remote session
- GNOME Remote Login works with the built-in engine: it follows the login screen into the user's session
- A remote display at 100% zoom no longer resizes in a loop
- A DOMAIN\user login with an empty domain field signs in

## 1.4.1

### Fixed

- RDP sessions to Windows no longer drop with "rfx progressive decode failed" when the screen shows a wallpaper, the Start menu or images
- Updated Rust crates in the built in engine to releases with security fixes

## 1.4.0

### Added

- Kerberos sign in for RDP with a KDC address per host, for accounts in the Protected Users group
- RDP server redirection, so GNOME Remote Login on Ubuntu connects to the user session
- Check from the server that a host's RDP, VNC and Telnet ports answer, through Termix actions and as a status tile on the host page
- A dashboard card with your open remote sessions, and a host's open sessions on the host page
- Other plugins can show a VNC display that only an SSH host can reach, such as a VM console
- Intel AMT machines, through AMT's built-in VNC (see the docs for setup)
- Moonlight streaming from Sunshine PCs through your own Moonlight Web server, with pairing and app choice in the host editor
- RustDesk hosts, by ID through the public or your own RustDesk server or by direct IP, with password and 2FA logins, clipboard, audio and monitor switching
- When an admin makes recording required, every session is recorded with the whole screen and keys, the Record button can't stop it, and VNC uses the built-in engine so it can be recorded
- When a host needs approved access, the connect screen says so and offers a Request access button
- Admins can let Session Recording list, watch and end everyone's remote sessions with the new Watch everyone's remote desktop sessions permission
- A host switch to turn off reconnecting an RDP session on its own, so an idle tab does not kick out a session opened elsewhere
- A host switch to keep the RDP screen size from when you connected instead of following the window
- A Verify button when a host needs a second factor before connecting

### Changed

- Needs Termix 26.11.1 or newer
- The remote desktop toolbar uses the darker page color
- Toolbars, loading screens, back buttons and Save bars match the rest of Termix

### Fixed

- Other features could end a remote session or get a viewer link to it without owning it
- Pasting with Ctrl or Command still held no longer lets go of that key on the remote side
- Ctrl+V right after copying pastes the new text in an RDP session instead of the one copied before it
- The desktop app connects to RDP servers whose certificate is only made for encryption, like many Windows ones, when Ignore certificate errors is on
- The Korean Han/Eng and Hanja keys work on every tap with keyboards that never send a key release
- RDP servers that need the graphics pipeline, like GNOME Remote Desktop, connect with the built-in engine
- RDP sound plays after the first click in the session, and people who join a shared session hear it too
- An idle RDP session is no longer reconnected after you switch browser tabs and come back
- The RDP drive file panel shows an error instead of loading forever when a folder can't be listed
- The session toolbar moves buttons into More before they run off the edge, so the last one is no longer cut off

## 1.3.1

### Fixed

- Option characters on Apple Remote Desktop hosts, like Option+2 for @ on a Spanish keyboard, go through the Mac's own layout, and right Option works as Option
- The Korean Han/Eng and Hanja keys switch the remote IME once per press. Holding them or a slightly long tap no longer flips it many times

## 1.3.0

### Added

- Sign out button for RDP that signs out of Windows after you confirm
- Record button to start and stop a recording during a session on the built-in engine, with Session Recording on

### Changed

- A TLS failure on the built-in engine says why it failed

### Fixed

- A remote desktop no longer freezes after the browser tab was hidden or the screen locked; it reconnects on its own when the connection dropped (#104)
- The built-in engine no longer ends a session because a hidden tab or a phone in the background stopped sending keepalives for a few seconds
- RDP in the built-in engine keeps its display scale after the window is resized or a phone is rotated
- Copying text in a remote session reaches your clipboard when Termix is opened over plain HTTP: it is put there on your next click or key press, with a note saying so
- The Korean Han/Eng and Hanja keys switch the input language in RDP sessions on the built-in engine, also from clients with a Korean keyboard driver
- The built-in engine connects to Windows Server 2019 hosts that send a short multitransport message during connect
- Open in Windows Remote Desktop shows the mstsc window instead of opening it hidden

## 1.2.1

### Fixed

- Apple Remote Desktop with a macOS account no longer shows a black screen in the built-in engine
- The built-in engine connects to Windows servers that offer a UDP transport while licensing, instead of failing with a license error
- Right Alt now reaches Windows as Alt on layouts without AltGr, so the Korean Han/Eng key switches the language
- Debug logs from the built-in engine, like the sound channel lines, now show when the log level is debug

## 1.2.0

### Changed

- Opening a host in Windows Remote Desktop now runs inside this plugin instead of the desktop app itself, so fixes to it no longer need a new desktop build
- Debug logs now show whether the built-in RDP engine negotiates audio and receives any sound from the server
- Needs Termix 26.10.3 or newer

## 1.1.0

### Added

- A built-in remote desktop engine: RDP, VNC and Telnet run inside Termix with no guacd container, on Docker, bare metal and the desktop app
- RDP with NLA, TLS, clipboard, drive redirection with a Download folder, audio, printing to PDF and resizing without a reconnect
- VNC with VncAuth, VeNCrypt, Tight security, UltraVNC MS-Logon II and Apple Remote Desktop logins, Tight, ZRLE, Hextile, RRE and CopyRect, and 8, 16 or 24 bit color
- Telnet with guacd's auto login patterns, color schemes, scrollback and copy on select
- Use an external guacd setting and REMOTE_DESKTOP_ENGINE to keep using guacd
- RDP_DRIVE_PATH for where the built-in engine keeps drive files
- More RDP keyboard layouts: Latin American Spanish, Portuguese, Swiss French, Danish, Norwegian, Polish, Hungarian, Romanian and Turkish
- RemoteApp, console sessions, Wake-on-LAN and clipboard line ending settings work in the built-in engine
- Apple Remote Desktop as a host type, with Force Quit, Lock screen and Spotlight in the toolbar

### Changed

- The toolbar sits along the top or bottom edge instead of floating over the desktop. Each host can pick its position, icons or names, and which buttons show in what order, and buttons that don't fit go in a More menu
- The desktop app runs remote desktop on this device for hosts left on Default, like SSH
- VNC sessions are recorded too
- Read only viewers of a shared session can no longer send clipboard or files
- Revoking a share disconnects the viewers who joined through it
- RDP hosts behind an RD Gateway use the external guacd when one is set up
- guacd Proxy is marked optional, and host settings that only work with an external guacd say so
- The plugin name and description show in your language

### Fixed

- Saved RDP hosts failed with "Failed to generate connection token" when the Session Recording plugin was turned off
- RDP sessions on some touch screens in Chrome kept resizing as a scrollbar showed and hid
- Presenting an RDP, VNC or Telnet host in a collab room never started
- The failsafe keyboard layout was sent under its translated name in other languages
- Remote desktop never connected under npm run dev, since the display socket skipped the dev server's proxy
- A tab could open two connections at once and get stuck on connecting
- Remote desktop on the desktop app follows its local server when it moves off port 30001
- With an external guacd, a VNC session to a slow server like macOS Screen Sharing could hang on connecting
- Cmd+C and Cmd+V from a browser reached a Mac as a plain c and v

## 1.0.2

### Fixed

- VNC without a username and hosts behind jump hosts hung at "Negotiating VNC handshake" on Kubernetes. Without GUACD_TUNNEL_HOST set, guacd now reaches Termix by its pod IP

## 1.0.1

### Changed

- Translated into every supported language

## 1.0.0

### Added

- First release
- RDP, VNC and Telnet from any browser, in tabs and split screen like any other session
- Clipboard sync and file transfer through RDP drives
- Jump host support
- Session sharing and recording
- Open a host in the native Windows Remote Desktop client from the desktop app
- Connections need the remote desktop permission, only the server decides guacd paths, drive folders and VNC listen mode, and only admins set a host's own guacd
