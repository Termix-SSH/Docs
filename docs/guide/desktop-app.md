---
title: Desktop app
description: App lock, links, start at login and other things only the desktop app does.
---

# Desktop app

Get it for [Windows](/install/apps/windows), [macOS](/install/apps/macos) or [Linux](/install/apps/linux). It can sign in to your server, or run on its own with everything on your computer. See [desktop sync](/configure/desktop-sync).

The settings below are in Settings, This device. They stay on this computer.

## App lock {#app-lock}

Turn on App lock and set a PIN of at least 4 characters. You can also unlock with Touch ID or Windows Hello.

![App lock screen](/img/guide/app-lock.png)

Termix locks after the time without input that you pick, when the computer sleeps, or when you pick Lock now. Your sessions keep running while it is locked. On Linux, Termix is not told when only the screen locks.

The lock covers a screen nobody is watching. It does not protect the files on your computer.

If you forget the PIN, pick Forgot PIN. Termix starts empty and moves what it had to a folder named `set-aside` in its data folder, still locked. Hosts you sync with a server come back when you sign in.

## Open links with Termix {#links}

Turn on Open links with Termix to open `ssh://`, `rdp://` and `vnc://` links from web pages and other apps. For `.rdp` files, use Open with in your file manager. The Mac App Store, Flatpak and Snap builds are picked in the system's default apps.

Termix always asks before it connects. You can use a saved host that matches, or save the link as a new host. Passwords and options in a link are ignored, and links with paths or extra settings are refused.

## Notifications and start up

- Alert notifications: new alerts show as system notifications while Termix is in the background. They follow your popup and quiet hour settings. The portable Windows zip may not show them.
- Start at login: open Termix when you sign in to your computer. Add Start in the tray to keep the window closed.
- Close to tray: closing the window keeps Termix running so your connections stay open.

## Jump list, Dock and terminal shortcut

Under Advanced:

- Hosts in the jump list (Windows) or Dock menu (macOS): right click Termix to open pinned and recent hosts.
- Terminal shortcut: keys that bring up a terminal from any app, and put Termix away when pressed again. It is off until you set it. Some Linux desktops on Wayland don't allow it.

## Updates

See [updating](/install/updating#desktop-app).
