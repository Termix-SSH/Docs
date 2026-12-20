---
title: Remote desktop
---

# Remote desktop

Enable RDP, VNC or Telnet in the host editor. Save the connection, then pick the protocol from the host. Use RDP for a Windows desktop or VNC for a machine running a VNC server.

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

## Recording

With [Session Recording](/plugins/session-recording) on, turn on recording for a host and every RDP, VNC and Telnet session is saved as a video you can play back in Termix. Recordings are kept in `/app/data/plugin-data/remote-desktop/session_recordings/guacamole` unless `GUACD_RECORDING_BACKEND_PATH` says otherwise, and Session Recording takes its own copy when a session ends.

To record only part of a session, use Record in the toolbar. It starts a recording right away, beginning with what is
on the screen, and Stop recording saves it. Only the person who opened the session can use it, and it needs Session
Recording and the built-in engine (not an external guacd).

When an admin makes recording required in Session Recording, every session is recorded with the whole screen and keys, the Record button can't stop it, and VNC sessions use the built-in engine even with an external guacd, since guacd can't record VNC. A host with its own guacd keeps it.

With the `remote-desktop.monitor` permission (admins at first), Session Recording's auditors can watch everyone's sessions read only and end them.

## Wake on LAN

With [Wake-on-LAN](/plugins/wake-on-lan) on, a sleeping host can be woken from its connect screen.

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
