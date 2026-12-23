---
title: Remote desktop
---

# Remote desktop

Enable RDP, VNC, RustDesk, Moonlight or Telnet in the host editor. Save the connection, then pick the protocol from the host. Use RDP for a Windows desktop or VNC for a machine running a VNC server.

The toolbar groups keyboard and display controls and has a disconnect button. In full screen, move the pointer to the top to bring the toolbar back.

## RDP

- Security modes: Any (the server picks), NLA, TLS, NLA extended and Hyper-V console (VMConnect, with the VM id as the preconnection blob). Legacy RDP security is not supported and uses TLS instead.
- RD Gateway works over HTTPS, with the gateway's own login or the host's. A gateway certificate no authority signed is shown to you once and remembered for that host.
- Ignore certificate errors accepts a self-signed certificate. With it off, the certificate must be trusted by the Termix server.
- Resize method: Display update resizes the remote screen as the window changes. Reconnect opens a fresh connection at the new size, for servers without display updates.
- Keyboard layout should match the layout set on the remote machine. Characters it can't type are sent as Unicode.
- Graphics picks Auto, H.264 or Compatible. Auto uses H.264 when the server has it and your browser can play it.

## VNC

VNC supports password logins, VeNCrypt (TLS and X509, with or without a username), UltraVNC MS-Logon II and Apple Remote Desktop logins for macOS Screen Sharing (fill in your macOS username and password). The cursor setting picks whether the server draws the mouse pointer or your browser does, and color depth 8 or 16 uses less bandwidth on slow links.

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
