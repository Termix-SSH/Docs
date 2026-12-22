---
title: Hosts
description: Add, organize and connect to hosts.
---

# Hosts

A host is a machine you connect to. It holds the address, how to sign in, and the settings for every plugin that can use it.

## Add a host

Click the Termix logo, open Hosts and press Add host. The same form opens when you edit a host.

Fill in Connection and Authentication. You can paste an SSH command such as `ssh user@example.com -p 2222` into IP or hostname to fill in the address, user and port. Choose the tools the host needs under Enabled tools. General holds the folder, tags and other options. Open a group under Advanced settings for options such as jumps, proxies and per-tool settings.

Use Test to check the connection before saving. Save keeps the host in your list. Save and connect also opens it.

## How to sign in

Pick one method under Auth method. Termix uses only that one.

| Method            | Use it for                                                                                 |
| ----------------- | ------------------------------------------------------------------------------------------ |
| Password          | A password typed in here.                                                                  |
| Key               | An SSH private key pasted or uploaded here. Termix can make a key pair for you.            |
| Stored Credential | A [credential](/guide/credentials) many hosts share.                                       |
| SSH Agent         | Keys from an agent available to the computer or server making the SSH connection.          |
| None              | The server needs no sign in, or it asks interactively.                                     |
| OPKSSH            | A short-lived certificate from your identity provider. See [OPKSSH](/guide/opkssh).        |
| SSH certificate   | Signed by Vault, OpenBao or step-ca. See [SSH certificates](/guide/ssh-certificates).      |
| Secret manager    | A password or key from your password manager. See [secret manager](/guide/secret-manager). |
| Tailscale         | Nothing saved. See [Tailscale SSH](/guide/tailscale-ssh).                                  |

Plugins can add more. Hosts behind a [Warpgate](/guide/warpgate) bastion sign in with their usual login.

Other useful switches:

- Force Keyboard Interactive asks for the password every time.
- Allow Legacy Algorithms connects to old devices that only speak old SSH algorithms. It is less secure.
- FIDO2 security keys (ed25519-sk and ecdsa-sk) work with SSH Agent when the desktop app connects locally. Load the key with ssh-add, and your key asks for a touch or PIN on your own machine. A pasted security key file cannot be used, since it only holds a handle.
- SSH Agent Forwarding lets the remote host use your agent for the next hop. It is not needed to authenticate this connection with SSH Agent.
- Sudo Password fills sudo prompts in the terminal and in plugins that run sudo.

## SSH Agent authentication

The agent must be available to the Termix process making the SSH connection. In the desktop app, use a local Connection Origin to use an agent on your computer. If connections start from the server, the agent must be available there instead. A browser session uses the server's agent, not the browser computer's agent. See [where connections start](/configure/desktop-sync#where-connections-start).

### PuTTY Pageant on Windows

1. Start Pageant on the Windows computer running the Termix desktop app and load the key you want to use.
2. Edit the host and find Authentication.
3. Set Auth method to SSH Agent.
4. Enter `pageant` in Agent Socket Path. Use this exact lowercase value, not a path to `pageant.exe`.
5. If the app is linked to a server, set Connection Origin to start from your computer.
6. Save and connect.

Termix passes `pageant` to its SSH library as a Windows agent identifier. Leaving the field empty only checks `SSH_AUTH_SOCK`; it does not automatically select Pageant.

### Other agents and socket paths

| Agent                 | Agent Socket Path                                                     |
| --------------------- | --------------------------------------------------------------------- |
| Windows OpenSSH agent | `\\.\pipe\openssh-ssh-agent`                                          |
| Linux or macOS agent  | Leave empty to use `SSH_AUTH_SOCK`, or enter the agent's socket path. |

Start the agent and load the key before connecting. An explicit path takes priority over `SSH_AUTH_SOCK`. On a server (26.12.0 and later) only the desktop app may use a path of its own; a server host leaves the field empty or uses the same path as `SSH_AUTH_SOCK`. If you leave it empty, that variable must be set in the environment of the Termix backend process, not just in an unrelated terminal window. For a container deployment, the socket must be accessible inside the container.

A Termix backend running in WSL uses Linux socket paths. It cannot use the Windows-only `pageant` identifier or a Windows named pipe directly. The Windows desktop app connecting locally uses the Windows agent instead; opening the server's web UI from Windows does not change where the backend runs.

If Termix reports that `SSH_AUTH_SOCK` is not set, supply the correct agent value or start Termix with that variable available. If it reports a missing socket, check the path in the environment where the connection starts. Agent authentication and SSH Agent Forwarding are separate settings; forwarding is only needed when the remote host must use your agent for another connection.

## Wake-on-LAN {#wake-on-lan}

Termix can turn on a host that is off. In the host form, open Advanced settings, Network:

| Field                  | What it is                                                                                                   |
| ---------------------- | ------------------------------------------------------------------------------------------------------------ |
| MAC address            | Needed to wake the host. It is filled in when you open a terminal to it, except for containers and many VMs. |
| Broadcast address      | Where the wake packet is sent.                                                                               |
| Wake through           | Another SSH host on the same network, for when Termix can't reach it. It needs `python3` or `perl`.          |
| Wake before connecting | Terminal and remote desktop wake the host and wait for it.                                                   |

Docker installs usually need Wake through, because the container can't broadcast on your network. Turn on Wake-on-LAN in the machine's BIOS and network card too.

Wake is in the host menu under More, on the Overview of an offline host and on the screen when a connection fails. A job in the bottom bar says when the host is up, and gives up after 5 minutes. You need connect access to the host, and to the other host when you wake through one, and the `wake-on-lan.send` permission. Saved UDP ports and SecureON passwords from 26.12 keep working.

## Folders and sub-hosts

Put a host in a folder, or under another host as a sub-host. A host is in one or the other, not both.

- Type `/` in a folder name to nest it, like `Production/Web`.
- A folder can have a color, an icon and a credential. Hosts in it that use Stored Credential without their own pick it up.
- Folders can have their own [host defaults](/guide/host-defaults).
- Drag hosts between folders. Select multiple moves, connects or changes many at once.

## Tags and pins

Tags filter and group the host list. Admins can set suggested tags in Settings, Host defaults, under Predefined host tags. Pin to Top keeps a host at the top.

## Jump hosts and proxies

- Jump Host Chain connects through one or more other hosts first.
- Use SOCKS5 Proxy goes through a SOCKS5 proxy or a chain of them.

## Port knocking {#port-knocking}

Some servers keep SSH closed until they see a knock on other ports. Add a Port Knocking Sequence: each knock is a port, a protocol (TCP or UDP) and a delay after it. Termix knocks in order before it connects.

## Status checks

The dot next to a host shows if it is reachable. Termix checks it every so often. Open sessions skip the check.

Checks over SSH can trip aggressive Fail2Ban rules. Turn Enable Status Checks off for those hosts. Admins set the default interval in Settings, General.

## Desktop only

In the linked desktop app:

- Connection Origin picks whether the host is reached from your computer or through the server.
- Keep on this device only keeps the host off the server.

See [desktop sync](/configure/desktop-sync).

## Connect

Click a host in the sidebar. Clicking an SSH host opens its terminal. Use the tool row to switch to Files, Docker and other enabled tools. In Settings, Layout, First tool, choose which tool opens when you select a host.

## Host keys {#host-keys}

The first time you open a terminal to a host, Termix shows its key and asks if you trust it. The key is saved on the host, and a later change is asked about again. Jump hosts are asked about the same way.

Plugins, schedules and the API connect with nobody there to ask. They refuse a host whose key was never trusted, and say to open a terminal to it once. An admin can turn on Trust new host keys without a prompt in [admin settings](/guide/admin-settings) to save the first key in that case instead. Each key saved that way is written to the audit log.

![Host list](/img/guide/hosts.png)

Use Hosts to search, choose columns or group rows by folder. Tick a folder's checkbox to select its rows, or select rows one at a time to move or tag them together.

## Overview

Open Overview in the host tool row. It shows status, details, tools and live CPU, memory, disk and network cards. You can also see recent activity, notes and containers.

Press Edit to add, remove, drag or resize cards. Use Undo and Redo while editing. Changes apply to the shared layout for all hosts by default. Turn on Only this host to give the current host its own layout. Use Reset to return to the default and Done to leave edit mode.

## Quick connect

Open Quick connect from the Pages menu to connect without saving a host. Pick SSH, RDP, VNC, Telnet, SFTP, FTP, WebDAV or SMB. Fill in Connection and Authentication for that protocol. For SSH you can open a terminal or open Files.
