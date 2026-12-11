---
title: "Changelog"
sidebar_label: "Changelog"
sidebar_position: 99
slug: "/ssh-terminal/changelog"
custom_edit_url: null
toc_max_heading_level: 2
plugin_id: "ssh-terminal"
plugin_version: "1.6.1"
plugin_latest: true
---
## 1.6.1

### Changed

- The list of existing tmux sessions is sorted by last activity, newest first, instead of by name

### Fixed

- A command with a lot of output, like a cat of a huge file, no longer freezes the page. The shell waits while the terminal catches up, and the tab can be closed at any time
- Resuming a session on another device, like the web after the phone app, no longer ends it when the first device lets go
- With Command Autocomplete on, Tab after the command name goes to the shell, so file names and arguments complete instead of showing old commands
- Pressing Ctrl or Cmd right after a touchpad scroll no longer zooms the terminal
- Output highlighting keeps colors the server already set, so a folder named like a keyword, such as complete, stays the folder color
- A session recording keeps the output of a session left running after its tab closes, and is finished properly when the session ends
- Local Terminal sits on the desktop app's rail again instead of only in All apps
- SSH terminals honor the host's IPv4 or IPv6 setting when resolving its address

## 1.6.0

### Added

- Actions to run a command on a host and to open, type into, read and close a terminal session, for the assistant and MCP. A session opened this way shows in Open terminals with an AI badge, and you can open it in a tab to watch or take over

### Changed

- A PNG or JPEG over 16 megapixels (8 for a 16-bit PNG), or an interlaced PNG, is stored as it came instead of as an upright PNG, because converting it could run the terminal's backend out of memory
- An image that would be over the 10 MB limit as a PNG, like most phone photos, is stored as it came instead of being refused, as long as the file itself is under 10 MB
- An image file over 10 MB is refused right away instead of being converted first, even if it would fit as a PNG

### Fixed

- Select all inside tmux copies the whole pane history, not only the lines on screen
- Pasting or dropping an image works again (needs Termix 26.11.3). Plugins can't load native modules any more, so a PNG or JPEG is now turned into an upright PNG in plain JavaScript, and a GIF, WebP, AVIF, HEIC/HEIF, TIFF, JPEG 2000 or JPEG XL image is stored as it came, with its own extension
- A host set to password or key login with nothing saved now asks for it instead of failing to connect
- SSH activity is recorded as the signed-in user, and host key answers no longer log an unknown message warning
- A local image folder written the Windows way, with backslashes, is accepted on the desktop app
- Nerd Font icons show right away in Chrome and Edge instead of as boxes until you zoom
- The $ask username prompt shows above the Connecting screen instead of behind it
- A terminal whose host went away without closing the connection, like a host behind Tailscale rebooting, shows Connection lost with Reconnect a few seconds after you type, instead of hanging for minutes
- Broadcast input reaches terminals in other tabs and split panes again, and lists them as targets
- Progress that redraws several lines, like docker compose pull, no longer blinks between colored and plain
- Auto-Tmux needs Tmux Monitor 1.3.1 or newer, so an older one no longer makes it open a plain shell without a word
- A host name the server can't resolve no longer crashes SSH Terminal until Termix turns it off

## 1.5.0

### Added

- A host saved with the username `$ask` asks who to log in as each time you connect, and offers the last names you used for it
- The terminal draws with WebGL, so heavy output stays smooth. It falls back to the old renderer when WebGL can't start, and GPU rendering can be turned off in your settings
- Pictures printed with sixel or the iTerm image format show in the terminal, so chafa, img2sixel and yazi or ranger previews work. Inline images can be turned off in your settings
- X11 forwarding: windows of graphical programs started in the terminal, like xclock, show on an X server the admin picks, such as VcXsrv or XQuartz next to the desktop app. Turn it on per host
- Drop any file on a terminal, not just an image, to upload it to the host and type its path. Other files keep their name, go to /tmp/termix-files over SFTP with the image expiry and limits, and can be up to 50 MB
- A host whose login comes from a vault you still have to unlock, like your own Vaultwarden in Secret Sources, shows Verify to open the unlock page instead of a failed login (needs Termix 26.11.3)

### Changed

- An uploaded image's path is typed with a space after it, like a file's, so the next word you type or the next path you drop or paste is a separate argument. A path dropped or pasted right after a typed word gets a space in front

### Fixed

- Check login works on Windows hosts whose SSH shell is PowerShell or cmd, instead of showing Exit 1
- The local terminal shows again in the desktop app (needs Termix 26.11.3)
- People who open a shared session link see the terminal again (needs Termix 26.11.3)
- Share from the tab or its right-click menu opens the share panel beside the terminal (needs Termix 26.11.3)
- Snippets, macros and other plugins can type into terminals again, thanks to ZacharyZcR
- Filling the saved password or sudo password at a prompt works again
- The SSH login check no longer runs on hosts with SSH turned off, even when the Terminal setting is still on
- Keys bound to the shell or another plugin, like Next tab, work while a terminal has focus
- Split screen and tab number shortcuts work while a terminal has focus
- In the desktop app, terminals to hosts set to connect from the server go through the server again, instead of failing when the address only resolves there
- Cmd+K clears the terminal on a Mac instead of opening the quick panel

## 1.4.1

### Added

- A padding setting for the space around the terminal text, per host or as a default
- Drop an image on a terminal to upload it to the host and type its path, like pasting one. Several images are typed in order

### Changed

- Keys are always sent to the host right away (TCP_NODELAY), so typing and holding a key no longer arrive in bursts on slow links
- Terminal settings and keybinding fields are a shade darker than the page, like every other field
- A tab stays open when the shell ends within a few seconds of connecting, so a refusal from a gateway like Warpgate stays readable
- Terminal overlays from other plugins can tell when the session is shared, so the participants list only loads then
- The macros panel puts search, its buttons and the add button on one row on Termix 26.11.2 and later
- Runs in its own process with only the access it needs (plugin API 2, needs Termix 26.11.2)
- When a signed certificate from SSH Certificate Signer, Step CA or OPKSSH stops working, the terminal asks you to sign in again even when that plugin runs in its own process (needs Termix 26.11.2)
- Warpgate sign-in prompts and Tailscale SSH checks still show when those plugins run in their own process (needs Termix 26.11.2)
- Live readouts at the end of the toolbar come in as plain values, with no extra frame per tab (needs Termix 26.11.2)
- Side panels, toolbar buttons and sign-in prompts from other plugins draw in their own frames over the terminal. Prompts only take clicks while they show, and broadcast and Find in all terminals still see your splits (needs Termix 26.11.2)
- A background image from another site loads through Termix, so the terminal never contacts that site itself (needs Termix 26.11.2)
- The settings buttons in the History and Macros panels open the SSH Terminal page in Settings
- Form fields use the same background as the rest of Termix
- The simple host editor shows the terminal switches, theme, font and size. The rest is under Advanced

### Fixed

- A sign in link sent by the SSH server only opens when it is a web address
- Macro editor Run button now matches the Save button size
- Quick Connect with a saved credential logs in on the server, so a credential shared with you for use only works there too (needs Termix 26.11.2)
- Reconnecting a terminal tab no longer runs the startup snippet, environment exports and auto mosh again, and joining a shared session never runs them
- Opening a terminal in a folder always treats the folder name as plain text
- Command history is only saved for hosts you can reach, and a failed save no longer shows database errors
- Connecting to a shared host you have no login for says so, instead of saying the host is not on the sync server (needs Termix 26.11.2)
- A terminal that loses its connection while the network is down (for example right after the computer wakes) retries with the usual growing wait instead of many times a second, which filled the connection log with "Connection closed unexpectedly". A first connection that fails stops at the error with its Reconnect button
- A terminal tab with Auto tmux whose session ended (for example while the computer slept) goes back to the tmux session it was showing, even a renamed one, instead of asking which session to open
- A sudo-rs password prompt keeps the password out of the command history, like sudo
- Hosts with SSH turned off, like RDP only hosts, no longer get an SSH login check or warning
- Pasting an image into a desktop terminal that runs on the linked server uploads it there
- Opening a tmux session from Tmux Monitor attaches it even with Auto tmux on and several sessions
- A local terminal tab closes when its shell exits
- Two windows with the same terminal tab no longer keep taking the session from each other. The other window says so and offers Retry

### Removed

- The per-host TCP_NODELAY toggle, since keys now always go out at once

## 1.4.0

### Added

- Check that SSH login works and see recent commands through Termix actions, with SSH login as a status tile on the host page
- A dashboard card with your open terminal sessions, and the open sessions of a host on the host page
- A Recording badge in the terminal while the session is recorded
- When a host needs approved access, the terminal says so and offers a Request access button
- Admins can let Session Recording list, watch and end everyone's live sessions with the new Watch everyone's sessions permission
- Snippets and other plugins can send text to local terminals
- A Verify button when a host needs a second factor before connecting

### Changed

- Needs Termix 26.11.1 or newer
- Settings use the Termix tile look
- The terminal toolbar uses the darker page color
- Toolbars, loading screens, back buttons and Save bars match the rest of Termix

### Fixed

- Other features could watch or type into a live session they did not own if they knew its id
- A new SSH session no longer gets mouse codes typed into the shell after a tmux session that used the mouse
- The Edit host button on a failed connection shows for saved hosts again
- The mouse wheel scrolls in tmux with mouse support on, even right after tmux starts
- The last row of a local terminal is no longer cut off
- The terminal offers to fill a saved sudo or SSH password at a password prompt again
- Clear All in command history asks first and says when it fails, and switching terminals no longer shows the last host's history
- Running a second macro no longer leaves the first one running with no way to stop it
- A macro that times out says so in your language, and stopping a macro no longer logs an error
- Watch rules say when they could not be saved
- A broadcast that only had one terminal ends when that terminal closes
- Links opened straight from the terminal can no longer reach back into Termix
- Some terminal errors and notices were always in English
- Auto-Tmux from a desktop app linked to a sync server uses the host's Tmux Monitor settings, such as mouse support, instead of the defaults

## 1.3.0

### Added

- Broadcast: type in one terminal and every terminal in the group gets it, with a bar and colored border on each, a box to write and send commands, and a pause at password prompts so a password never reaches another host
- Fill password answers only terminals that are asking, each with its own host's password
- Watch output: alerts when output matches some text or a regex, a job goes quiet, or a background tab has new output
- Find in all terminals: search every open terminal's scrollback and jump to a result
- Save or copy a terminal's output as plain text
- Reset display, clear scrollback, reset shell and send keys such as Ctrl+C or Ctrl+Z from a new Tools button in the tab bar next to split view (needs Classic Layout 1.1.1), the terminal's right click menu, the command palette and the phone key row
- A Right click setting with copy or paste, a terminal menu, or the browser menu
- Terminal overlay plugins can read the text at the prompt and paste into it, and they now work in the desktop app's local terminal too
- A per-host Disable Nagle's Algorithm (TCP_NODELAY) option to reduce terminal input latency

### Changed

- Right click, Ctrl+V and copy on select are now terminal settings that follow your account, moved over from your browser once

### Fixed

- With Auto-Tmux, a new tab on a host whose only tmux session is already open asks what to do instead of mirroring that tab
- Commands run right after answering a password prompt were left out of command history
- Tools that send to a terminal no longer report success when its connection is closed

### Removed

- The SSH Tools panel. Its tools are now in the terminal's Tools menu and its switches are in settings

## 1.2.0

### Added

- Connect from host setting for the mobile app: the phone, this server, or automatic
- Auto-Tmux host option Ask when one session exists, so a new tab can start its own tmux session instead of joining the only one
- Ctrl+click (Cmd+click on Mac) opens a link right away, and a new link setting opens links only that way so a plain click can select text
- An Edit host button on the connection failure screen opens the host's editor (needs Termix 26.10.6)
- Su Password Auto-fill: at a su prompt the terminal offers the password saved on another host with the same address and that user, and never offers the login password there
- rz and sz (lrzsz) file transfers in the terminal, with progress and cancel

### Fixed

- Right click goes to programs that use the mouse, like tmux with mouse mode, instead of pasting into their menus. Hold Shift for the old behavior
- Reconnecting a tab no longer types stray text like 1;2c at the prompt
- A tab that reconnects to its live session no longer logs in to the host again first, so auth logs and fail2ban stay quiet
- Hosts with Cloudflare Tunnel on now work in File Manager, Snippets and every other feature, not only the terminal

## 1.1.1

### Fixed

- Pasting or uploading an image to a Windows OpenSSH host works when the host has no C:\tmp folder

## 1.1.0

### Added

- A Panels card in the host Terminal tab turns the panel bar on or off, picks the side and sets which panels show and in what order, with defaults like the toolbar
- Panels from other plugins can read the terminal's current folder, which the files panel uses to stay in sync
- The terminal finds its current folder from /proc, so it works on hosts with a minimal ps such as busybox
- A Clear console keybinding action wipes the screen and scrollback without sending anything to the shell
- With Auto-Tmux, a host with exactly one tmux session attaches to it directly instead of asking which one

### Fixed

- The sudo password prompt is found on hosts whose prompt ends in a color reset or a window title
- A tab that reconnects to its live session no longer leaves an extra connection open on the jump host

### Changed

- The local terminal now runs in the plugin instead of the desktop app, so fixes to it no longer need a new desktop build
- Needs Termix 26.10.3 or newer

## 1.0.3

### Added

- A keyboard shortcut to open a new local terminal, set in Settings, Keyboard Shortcuts
- Pasting a copied image with Ctrl+V or Cmd+V uploads it to the host, the same as the paste image button
- Connect to hosts behind a Cloudflare Tunnel, with an optional Access service token, from the host's Terminal tab
- Other plugins can open a terminal tab attached to a tmux session
- Keep tab open on exit, in a host's Terminal tab, keeps the output on screen when the shell exits or the connection closes; press Enter to reconnect
- Copy selected text automatically and right-click paste now work in the local terminal too

### Changed

- The terminal toolbar uses the same background as the tab bar, so its border matches the rest of the app
- The local terminal uses your terminal look from host defaults (theme, font, cursor and spacing)
- On macOS, Option+drag selects text even while an app like Midnight Commander uses the mouse
- The plugin name and description show in your language

### Fixed

- The Files button and Ctrl+right-click opened the file manager in the home folder instead of the shell's current folder
- The mouse wheel over a tmux session walked shell history instead of scrolling; it now scrolls tmux's own history
- Option+Left and Option+Right on macOS move the cursor by word again. Alt+Arrow only leaves the terminal when there is a split pane to move to
- Tab inside tmux, vim or less showed a short list of history entries instead of going to the app, and keys typed there were saved to command history

## 1.0.2

### Fixed

- The mouse wheel walked shell history instead of doing nothing when there was nothing to scroll back
- Fast scroll with a modifier key no longer scrolls the page behind the terminal
- Password autofill now knows a macOS or BSD sudo `Password:` prompt is from sudo, so it follows the sudo autofill setting and fills the sudo password
- Passwords typed at a password prompt are no longer saved to command history

## 1.0.1

### Fixed

- Terminal links opened straight from a URL no longer crash with a command history error

## 1.0.0

### Added

- First release
- SSH terminals with tabs, split screen, jump hosts and host key checks
- Sessions stay alive after a disconnect and reconnect on their own, with tmux and Mosh support
- Themes, fonts, syntax highlighting and a toolbar with live stats
- Command history with autocomplete, macros and keystrokes sent to several terminals at once
- Shared sessions keep read-only viewers read-only, even after they leave
- A local terminal in the desktop app
