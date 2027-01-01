---
title: Remote desktop
---

# Remote desktop

Enable RDP, VNC, RustDesk, Moonlight or Telnet in the host editor. Save the connection, then pick the protocol from the host. Use RDP for a Windows desktop or VNC for a machine running a VNC server.

The toolbar groups keyboard and display controls and has a disconnect button. In full screen, move the pointer to the top to bring the toolbar back. Screenshot saves the picture at full size as a PNG, or copies it. Copying needs https or localhost. A host with download or copy turned off hides them.

## RDP

- Security modes: Any (the server picks), NLA, TLS and Hyper-V console (VMConnect). For Hyper-V, fill in the virtual machine ID that `Get-VM -Name MyVM | Select Id` shows. The host address is the Hyper-V server, usually on port 2179.
- Ignore certificate errors accepts a self-signed certificate. With it off, the certificate must be trusted by the Termix server.
- Resize method: Display update resizes the remote screen as the window changes. Reconnect opens a fresh connection at the new size, for servers without display updates.
- Keyboard layout should match the layout set on the remote machine. Characters it can't type are sent as Unicode.
- Printing adds a printer to the session. What you print there downloads as a file, a PDF with Microsoft Print To PDF. It is off when downloads are off.
- A session that uses too much memory is closed with a message.

### Sound and microphone {#sound}

Under Audio settings on a host, Sound picks where the computer's sound plays: Play here, Play on the server or Do not play. Set it for all your hosts with Sound in Settings, Terminal, under Remote desktop. In a session, Picture and sound in the toolbar changes it and reconnects.

To use your microphone, turn on Microphone for the host. Your browser asks the first time a program on the server listens. The toolbar shows when the microphone is on and can mute it.

- It needs https or localhost.
- It is off while someone else is in the session.
- On a host someone shared with you, it waits until you click.

### Graphics and H.264 {#h264}

Under Advanced, Display, Graphics picks Auto, H.264 or Compatible. Auto uses H.264 when the server has it and your browser can play it.

- H.264 needs Chrome, Edge, Safari or Firefox with WebGL2 and WebCodecs, on https or localhost. Phones draw without it.
- Force lossless turns H.264 off.
- Windows only uses H.264 for video unless you set the group policy Prioritize H.264/AVC 444 graphics mode for Remote Desktop Connections.
- A recorded or shared session draws without H.264 for everyone.
- If the picture stays black, pick Compatible.

### RD Gateway {#rd-gateway}

To reach a PC behind a Remote Desktop Gateway, open the host's RDP settings, RD Gateway, and enter the gateway's hostname and port, usually 443.

- Leave the gateway username empty to sign in with the host's login.
- The gateway looks up the host's address, and a jump host can sit in front of the gateway.
- The gateway certificate is always checked. One that no authority signed is shown once, and remembered for that host. Ignore certificate does not cover the gateway.
- Termix signs in with NTLM, Kerberos (with a KDC address set) or Basic, over WebSocket or HTTP. RPC over HTTP, smart cards and cookie sign in are not supported.

Quick Connect has it under Advanced. Imports from `.rdp` files, mRemoteNG, Royal TS and Remmina bring gateways along.

### Several monitors {#monitors}

Press Monitors in the toolbar to use up to four. Each extra monitor opens in its own window, so allow pop-ups. Chrome and Edge can place the windows for you when you allow window management. In other browsers, drag each window to its screen. Closing a window removes that monitor. Phones don't have it.

### Clipboard, pictures and files {#clipboard}

Text, pictures and files can be copied both ways.

- Pictures up to 32 MB, over https.
- Up to 500 files. Files copied in the session show under Copied files to download, as a zip of up to 1 GB when there are several. The desktop app can put up to 180 MB of them on your clipboard.
- Paste or drop files from your computer into the session. In Firefox and Safari, click in the session before you paste.
- The host's copy, paste, upload and download limits apply. On a shared session only the owner gets files, pictures and monitors.

VNC copies text only.

### Open in Windows Remote Desktop

The Windows desktop app can open a host in Windows Remote Desktop, and you type the password there. A host with a gateway, RemoteApp, initial program or load balance info needs a `.rdp` file, so Windows may ask about an unknown publisher.

## VNC

Setting both width and height asks the server for that screen size. VNC supports password logins, VeNCrypt (TLS and X509, with or without a username), UltraVNC MS-Logon II and Apple Remote Desktop logins for macOS Screen Sharing (fill in your macOS username and password). The cursor setting picks whether the server draws the mouse pointer or your browser does, and color depth 8 or 16 uses less bandwidth on slow links.

## Telnet

Telnet logs in for you when the host has a username and password, by watching for the login and password prompts. The prompts, a success pattern and a failure pattern can be changed per host. Select text to copy it, and paste with Ctrl+Shift+V, Shift+Insert or a middle click.

## RustDesk

RustDesk opens a machine by its ID, through the public server or your own, or by direct IP. Turn on RustDesk for the host and enter its ID. Leave the password empty to have someone accept the session on the device. A 2FA code is asked for each session and never saved.

- Own server: set ID server, relay server and key on the host, or for everyone in Settings, Connections, Remote desktop, under Advanced. The key is the one in your server's `id_ed25519.pub`.
- Direct IP: turn on Direct IP access in the host, and direct IP access in RustDesk on the device. RustDesk never encrypts these sessions, so Termix refuses them until Allow unencrypted sessions is on. Only use this over a network you trust, like a VPN.
- Browsers only play RustDesk video over https or on localhost.
- There is no file transfer or drive for RustDesk.

Quick Connect takes a RustDesk ID or an address. An address means direct IP.

## Moonlight

Moonlight streams a PC running [Sunshine](https://github.com/LizardByte/Sunshine) through your own [Moonlight Web](https://github.com/MrCreativ3001/moonlight-web-stream) server.

1. Run a Moonlight Web server.
2. An admin opens Settings, Connections, Remote desktop, under Advanced, and enters its address and an admin username and password there. For a self-signed certificate, turn on Ignore Moonlight Web certificate.
3. On a host, turn on Moonlight under More protocols. Pick the PC, or press Add this host to Moonlight Web.
4. Press Pair and type the PIN in Sunshine's web UI. Newer Sunshine also asks which device. Pressing Pair again shows the same PIN while it is still waiting.
5. Pick the app and save.

Bitrate, frame rate, transport and Sunshine port are under Advanced. Everyone who can open remote desktop sessions can stream any PC paired on that server. Adding and pairing PCs needs the Set up Moonlight PCs permission.

The page comes through Termix, but WebRTC video goes straight between your browser and Moonlight Web, so its UDP ports must be reachable. If they are not, set Transport to WebSockets to send everything through Termix. Moonlight is not in Quick Connect and streams can't be recorded.

## Recording {#recording}

RDP, VNC, Apple Remote Desktop, Telnet and RustDesk sessions can be recorded. See [session recording](/guide/session-recording).

## Wake on LAN {#wake-on-lan}

A sleeping host can be woken before connecting. See [Wake-on-LAN](/guide/hosts#wake-on-lan).

## If you ran your own guacd {#external-guacd-optional}

Since Termix 27.1 an external guacd is not used any more. Termix runs every session itself, and hosts that used guacd open with no edit.

- Remove the guacd container and the `GUACD_` settings, `REMOTE_DESKTOP_ENGINE` and `GUACAMOLE_ENCRYPTION_KEY`. The Termix log names the ones still set.
- If guacd sat in a network Termix can't reach, give those hosts a [jump host](/guide/hosts) there.
- Files people saved to the drive folder of guacd stay where they are. To keep using them, mount that folder into the Termix container and set `RDP_DRIVE_PATH` to it.
