---
title: Terminal
---

# Terminal

Click a host to open its shell. Check the fingerprint when you connect for the first time. Press Side list in the host tool row or Ctrl+Shift+L. Pick Snippets, Macros or History. Each list acts on that terminal. Share and Record are in the session's tools. See [sharing a session](/guide/sharing#share-a-live-session) and [session recording](/guide/session-recording). The terminal menu also holds image upload and tmux detach.

## Shell integration {#shell-integration}

Shell integration marks each command and follows the folder the shell is in. Turn it on per host under Terminal in the host editor, or for all hosts in [host defaults](/guide/host-defaults): Set up when connecting. It works in bash, zsh, fish and PowerShell, only for that session, and nothing is saved on the server. Shells that already send these marks work with it off. It is not set up when Auto tmux is on, because tmux hides the marks.

With it on:

- Each command gets a mark: gray while it runs, red or yellow when it failed. Hover for the exit code and run time. Click it to copy or select the output.
- Ctrl+Shift+Up and Ctrl+Shift+Down jump between commands. On a Mac use Cmd.
- Copy last output is in the terminal menu.
- Files and Duplicate tab open in the folder the shell is in.
- A watch rule can tell you when a command ends, for commands that run at least 30 seconds unless you change it.

## Command box {#command-box}

Write a command of one or more lines in a box under the terminal, then send it. Open it from Tools, from the terminal menu (Shift+right click if right click copies and pastes for you) or with a shortcut you pick. Ctrl+Enter sends, Escape closes and arrow up brings back what you sent before. Turn off Press Enter to put the text on the line without running it. In a broadcast group it goes to the whole group, as typing does. Text sent at a password prompt is not remembered. Local shells in the desktop app do not have the box.

## Messages from programs {#program-messages}

A program on the host can send you a notification, for example at the end of a long build:

```bash
printf '\033]9;Build done\007'
```

Termix shows it when the tab is not in front. It is on by default, and you can turn it off per host with Messages from programs.

## Tabs and windows

- Reopen a closed tab from the tab menu, from Recently closed in [Find anything](/guide/command-palette) or with Ctrl+Shift+T (Ctrl+Alt+Shift+T in a browser). It opens in the same folder only with shell integration.
- Group tabs and fold a group away.
- Move to new window puts a terminal in its own window. Closing that window brings the tab back.

## Serial console {#serial}

Use a serial cable or USB adapter to reach a router, switch or board plugged into your computer. Open Quick Connect, pick Serial, choose the port and speed, and connect. Data bits, stop bits, parity and flow control are under Advanced. Most network gear uses 9600 baud, 8 data bits, no parity and 1 stop bit. Garbled text usually means the wrong speed.

The session opens in the normal terminal. The menu in the bottom bar, labeled like 9600 8N1, has send break, local echo and what Enter sends. When the cable is unplugged, the page shows why and offers Reconnect.

| Where       | What you need                                                                                                                 |
| ----------- | ----------------------------------------------------------------------------------------------------------------------------- |
| Browser     | Chrome, Edge or Firefox 151 and newer, over https or on localhost. 5 and 6 data bits and software flow control are not there. |
| Desktop app | Any port on your computer. On Linux your user must be in the `dialout` group.                                                 |

The server never opens its own ports. Serial is not on phones, and serial ports are not saved as hosts.

## Sessions that survive

- Disconnects: If your browser drops, the session stays alive on the server for 30 minutes. Reopen the tab and you pick up where you left off. Admins change the time or turn it off in Settings, Connections, under Terminal.
- Reconnect automatically: Turn it on for a host and Termix reconnects on its own after a network blip or sleep, keeping the scrollback.
- Auto tmux: Turn it on for a host and every connection attaches to a tmux session, or makes one. Use it for sessions that must outlive the 30 minutes: a tab that has to log in again later goes back to the tmux session it was showing, even a renamed one, as long as the session still exists.
- Mosh: Turn on Auto mosh and Termix types the Mosh command into the shell after connecting. The session itself stays on SSH.

## Command history

Commands you run are saved per host, so you can search them in the History panel and press Tab while typing a command name to pick one you ran before when Command autocomplete is on in your settings. After the command name, Tab goes to the shell so file names complete as usual. The History page searches all hosts.

Lines that start with a space, passwords you type and commands that hold a password, token or key are never saved. When older history already holds commands like that, Termix asks whether to delete them. Pause command history is in Settings, Terminal. Turn Command History off for a host whose commands are sensitive. Admins can turn history off for everyone.

## Keys and passwords

- With agent forwarding, turn on Ask before each use of the key under Advanced settings, Terminal in the host. It is on when you newly turn on forwarding. Each use asks you to allow it once, for the session or refuse, and it is refused after 60 seconds with no answer.
- Settings, Account, Access, Advanced has Clear copied passwords after: 30 seconds by default, or never. It is set per browser. The desktop app also keeps copied passwords out of the clipboard history.

## rz and sz

With `lrzsz` installed on the host, you can move files right in the terminal:

- `sz file.tar.gz` downloads the file to your computer. Several names download several files.
- `rz` shows a bar at the bottom of the terminal. Press Choose files and pick what to upload.

The bar shows progress and has a button to cancel. Transfers are not kept in session recordings or in the output a
reattached tab replays. Turn it off with rz and sz file transfers in Settings, Terminal, under Advanced.

![Terminal](/img/guide/terminal.png)

## Broadcast and macros

Pick Broadcast input in Tools to send keystrokes to selected terminals. Watch rules can alert you when output matches text or goes quiet. [Macros](/guide/terminal-macros) send saved keystrokes and wait for prompts. Change the [terminal appearance](/guide/terminal-appearance) in the host editor. The desktop app also has a local terminal. Its menu lists the shells on your computer, like PowerShell, WSL and Git Bash, or the ones in `/etc/shells`, and Add a shell adds one of your own.

![Snippets beside a terminal](/img/guide/terminal-side-list.png)

For a host behind Cloudflare Tunnel, turn on Cloudflare Tunnel in the host connection settings and enter the public hostname.
