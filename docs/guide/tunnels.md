---
title: Tunnels
---

# Tunnels

Open Tunnels to forward a port through SSH. Changing a server tunnel or starting an X11 app needs edit access on a shared host. Only an admin can open a tunnel to the Termix server itself. A port that listens on more than localhost has no login, so anyone who can reach it can use it. Tunnel gateways are gone, and people who had one see a notice here. Their saved gateway data stays in the database.

## Kinds of tunnel

| Mode    | Like     | What it does                                                                                  |
| ------- | -------- | --------------------------------------------------------------------------------------------- |
| Local   | `ssh -L` | Opens a port and forwards it to a port on the remote side, or a machine the remote can reach. |
| Remote  | `ssh -R` | Opens a port on the remote side and forwards it back.                                         |
| Dynamic | `ssh -D` | Opens a SOCKS5 proxy. Anything you point at it goes out through the host.                     |

And two places a tunnel can run:

- On the Termix server (server to server). Termix holds the tunnel open between a host and an endpoint. It keeps running when you close your browser.
- On your computer (client to server). Only in the desktop app. The tunnel listens on your own machine, like running `ssh -L` yourself.

## Add a server tunnel

1. Turn on Enable Tunneling in the host's Tunnels section in the host editor. It is off unless you turn it on, or your host defaults do.
2. Open the Tunnels tab and pick Add tunnel to host. On a host's own Tunnels tab, use Add Tunnel.
3. Pick the mode, the ports, and the Endpoint Host: the same host, another of your hosts, or any address the host can reach.
4. Turn on Auto-start to bring it up whenever Termix starts. Termix connects on its own, so nobody has to be signed in.
5. Save.

The row shows whether a tunnel is running. Use Start or Stop there. In the editor, Listen on and Send to name each end. Check the sentence above the form before saving a remote forward. Saved sets and X11 apps are under More.

### Open a web page

When a running forward answers like a web page, its row gets a button. Open in browser goes straight to the port, when your browser can reach it. For a server tunnel, Open through Termix loads the page through the Termix server, so it works from outside your network.

### Unix sockets

Either end of a local or remote tunnel on the SSH host can be a socket in place of a port, like `/var/run/docker.sock`. Pick Socket next to that end. The host needs OpenSSH. On your own computer, sockets only work in the desktop app on Linux and macOS, and are made in `~/.termix/sockets`. Dynamic tunnels have no socket choice, and the Termix server's own sockets can't be used.

Whoever can use `docker.sock` has full control of that host, so only listen for it on an address you trust.

### Through a second host

An endpoint can be another SSH host. Termix connects to the first host, then through it to the endpoint, checking the endpoint's host key and login like any other connection.

### Reconnecting

When a tunnel drops, Termix tries again, 10 times for a new tunnel unless you change Max retries. Each wait is longer than the one before, up to a minute. A wrong password or a bad setting is not retried, since trying again won't fix it.

## Client tunnels in the desktop app

Open Tunnels in the desktop app and add a tunnel that runs on your computer. Save sets of them as Client Tunnel Presets. Presets are stored on the server, so you can load them on another computer.

## X11 apps

X11 apps runs a graphical program on a host over SSH with X11 forwarding, and shows its windows on your computer.

1. Run an X server on your computer and allow the Termix server to reach it.
2. An admin sets X server for X11 programs in Settings, Connections, Terminal, Advanced, like `localhost:0`. Terminals with X11 forwarding use the same setting. The Termix server connects to it, so this is mostly for the desktop app.
3. Open Tunnels, More, X11 apps, pick a host, type a program and press Start.

The host needs `X11Forwarding yes` in its sshd config and `xauth` installed. The program stays listed while it runs. Stop ends it, and closing its last window ends it too. Tailscale SSH does not support X11 forwarding.

The terminal can also forward X11 for programs you start in a terminal. Turn on X11 forwarding for the host there.
