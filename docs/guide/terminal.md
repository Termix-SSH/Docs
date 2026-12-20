---
title: Terminal
---

# Terminal

Click a host to open its shell. Check the fingerprint when you connect for the first time. Press Side list in the host tool row or Ctrl+Shift+L. Pick Snippets, Macros or History. Each list acts on that terminal. With Session Sharing installed, choose Share from the terminal menu. With Session Recording installed, recording starts from the host editor switch or an admin rule. Wake-on-LAN adds Wake to the host menu. The terminal menu also holds image upload and tmux detach.

## Sessions that survive

- Disconnects: If your browser drops, the session stays alive on the server for 30 minutes. Reopen the tab and you pick up where you left off. Admins change the time or turn it off in Settings, SSH Terminal.
- Reconnect automatically: Turn it on for a host and Termix reconnects on its own after a network blip or sleep, keeping the scrollback.
- Auto tmux: Turn it on for a host and every connection attaches to a tmux session, or makes one. Use it for sessions that must outlive the 30 minutes: a tab that has to log in again later goes back to the tmux session it was showing, even a renamed one, as long as the session still exists.
- Mosh: Turn on Auto mosh to prefer Mosh over SSH when the host has it.

## Command history

Commands you run are saved per host, so you can search them in the History panel and press Tab while typing a command name to pick one you ran before when Command Autocomplete is on in your settings. After the command name, Tab goes to the shell so file names complete as usual. Turn Command History off for a host whose commands are sensitive. Admins can turn history off for everyone.

## rz and sz

With `lrzsz` installed on the host, you can move files right in the terminal:

- `sz file.tar.gz` downloads the file to your computer. Several names download several files.
- `rz` shows a bar at the bottom of the terminal. Press Choose files and pick what to upload.

The bar shows progress and has a button to cancel. Transfers are not kept in session recordings or in the output a
reattached tab replays. Turn it off with rz and sz file transfers in your SSH Terminal settings.

![Terminal](/img/guide/terminal.png)

## Broadcast and macros

Pick Broadcast input in Tools to send keystrokes to selected terminals. Watch rules can alert you when output matches text or goes quiet. [Macros](/guide/terminal-macros) send saved keystrokes and wait for prompts. Change the [terminal appearance](/guide/terminal-appearance) in the host editor. The desktop app also has a local terminal.

![Snippets beside a terminal](/img/guide/terminal-side-list.png)

For a host behind Cloudflare Tunnel, turn on Cloudflare Tunnel in the host connection settings and enter the public hostname.
