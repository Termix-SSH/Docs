---
title: Remote desktop
---

# Remote desktop

Enable RDP, VNC, RustDesk, Moonlight or Telnet in the host editor. Save the connection, then pick the protocol from the host. Use RDP for a Windows desktop or VNC for a machine running a VNC server.

The toolbar groups keyboard and display controls and has a disconnect button. In full screen, move the pointer to the top to bring the toolbar back.

## RDP

- Security modes: Any (the server picks), NLA, TLS, NLA extended and Hyper-V console (VMConnect, with the VM id as the preconnection blob). Legacy RDP security is not supported and uses TLS instead.
- RD Gateway needs an [external guacd](#external-guacd-optional). Hosts with gateway settings use it automatically once one is set up.
- Ignore certificate errors accepts a self-signed certificate. With it off, the certificate must be trusted by the Termix server.
- Resize method: Display update resizes the remote screen as the window changes. Reconnect opens a fresh connection at the new size, for servers without display updates.
- Keyboard layout should match the layout set on the remote machine. Characters it can't type are sent as Unicode.
- The graphics pipeline works without H.264. A server that only allows H.264 (AVC420 or AVC444), like some KDE versions, needs an [external guacd](#external-guacd-optional) built with H.264.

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

RDP, VNC, Apple Remote Desktop, Telnet and RustDesk sessions can be recorded. See [session recording](/guide/session-recording). With an external guacd, set up the recording path below.

## Wake on LAN {#wake-on-lan}

A sleeping host can be woken before connecting. See [Wake-on-LAN](/guide/hosts#wake-on-lan).

## External guacd (optional)

Termix can still send sessions to an [Apache guacd](https://guacamole.apache.org/) you run yourself. Turn on Use an external guacd in Settings, Remote Desktop, or set `REMOTE_DESKTOP_ENGINE=guacd`. A host can also use its own guacd under guacd Proxy in the host editor; only admins can set it.

```yaml
termix:
  environment:
    REMOTE_DESKTOP_ENGINE: "guacd"
    GUACD_HOST: "guacd"
    GUACD_TUNNEL_HOST: "termix"
    GUACD_RECORDING_PATH: "/termix-data/plugin-data/remote-desktop/session_recordings/guacamole"

guacd:
  image: guacamole/guacd:1.6.0
  volumes:
    - termix-data:/termix-data
```

These only apply to an external guacd:

- `GUACD_HOST`, `GUACD_PORT` or `GUACD_URL`: where guacd listens. Don't publish its port.
- `GUACD_TUNNEL_HOST`: the address guacd uses to reach Termix for jump hosts (the Termix container's name in Compose). In Kubernetes it defaults to the pod IP.
- `GUACD_RECORDING_PATH`: where guacd writes recordings, inside the guacd container. It must be the same folder Termix reads.
- `GUACD_DRIVE_PATH`: where guacd keeps RDP drive files.

If guacd connects from a different address than `GUACD_HOST` resolves to, put its extra addresses or subnets in `GUACD_TUNNEL_PEERS`, separated by commas. See [environment variables](/configure/environment-variables).
