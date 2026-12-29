---
title: Terminal appearance
---

# Terminal appearance

How the terminal looks and feels is set per host, in the host's Terminal section. Set it once for all your hosts with [host defaults](/guide/host-defaults). These settings are personal: on a host shared with you, you see your own.

## Theme

Pick a built-in theme, or make your own from Saved themes and pick each color. A background image can sit behind the text, with its own opacity.

You can also bring a color scheme from iTerm2, Windows Terminal or Alacritty. Import it in Settings, Terminal and check the preview before saving.

## Font

Termix ships a few monospace fonts, like Caskaydia Cove Nerd Font Mono, JetBrains Mono and Fira Code. To use another, pick Custom and type its exact name, like `MesloLGS NF`.

A custom font has to be installed on the computer you use Termix from, not the server. If the name doesn't match, the terminal falls back to a plain monospace font. This is how you get a Nerd Font for prompts like Powerlevel10k.

Also: font size, line height, letter spacing, minimum contrast and ligatures. Ligatures draw arrows and comparisons as one symbol, with fonts that have them. They are off by default.

## Cursor and scrollback

Cursor style (block, underline or bar), blinking, and how many lines of scrollback to keep.

## Show times {#show-times}

Turn on Show times to see when output arrived, as a dim column at the left in your 12 or 24 hour format. A new time shows when output starts in a new second. The times are only drawn, so copy, search, saved output and recordings do not have them. Full screen programs like vim and tmux hide them, and output replayed after a reconnect has none. It is off by default.

## Rendering

The terminal draws with WebGL, so it keeps up with heavy output like build logs. If text looks wrong on your machine, turn off GPU rendering in your user settings for SSH Terminal. It also falls back on its own when the browser can't use WebGL, and while a background image is set.

## Syntax highlighting

Colors IPs, paths, errors, URLs and more in the output. Pick which kinds under Highlight Categories, or turn it off.

## Your own highlights {#highlights}

Color words or patterns of your own, such as `ERROR` in red. Each highlight is plain text or a regex, with or without matching case, in a theme color. Regexes with lookarounds or back references are not supported. A host can add its own highlights or use only those. Watch rules can have a color too. Copied text does not change.

## Keyboard protocol

Turn on Enhanced keyboard protocol for a host when a program there needs to tell keys apart that a terminal normally sends the same way, like Ctrl+Enter. It uses the Kitty keyboard protocol and is off by default.

## Local echo

On a slow link there is a gap between pressing a key and seeing it. Local echo shows the character at once while the real one is on its way.

| Setting | What it does                          |
| ------- | ------------------------------------- |
| Off     | Never guesses.                        |
| Auto    | Turns on when the connection is slow. |
| On      | Always guesses.                       |

Only plain printable keys are guessed. Password prompts and control keys never are.

## Input

- Right click selects word, Zoom with Ctrl or Cmd and scroll.
- Option is Meta on a Mac.
- Fast scroll key and speed.
- Backspace mode, for old devices that want Ctrl+H.
- Link click: open links straight away, or ask first.
- Offer to fill password prompts and Fill sudo prompts with the host's saved passwords.
- Use the SSH title for the tab name.
