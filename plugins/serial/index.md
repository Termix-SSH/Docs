---
title: "Serial"
sidebar_label: "Overview"
sidebar_position: 0
slug: "/serial"
description: "Open a serial console to a router, switch or other device plugged into your computer."
hide_title: true
custom_edit_url: null
plugin_id: "serial"
plugin_version: "1.1.0"
plugin_latest: true
---
Serial opens a console to a device plugged into your computer: a router, a switch, a Raspberry Pi, a UPS. It is a terminal over a serial cable or USB adapter, next to your SSH sessions.

The device has to be plugged into the computer you are using Termix on, not the server.

## Where it works

| Where           | How                                                                                         |
| --------------- | ------------------------------------------------------------------------------------------- |
| The desktop app | Talks to the port directly. Works everywhere.                                               |
| A browser       | Uses the Web Serial API: Chrome, Edge, or Firefox 151 and newer. Safari doesn't support it. |

In the desktop app each computer decides for itself whether Serial is on, even when the app is linked to a server.

## Connect

1. Open Serial from the sidebar.
2. Pick the Port, like `/dev/ttyUSB0` on Linux, `/dev/tty.usbserial-*` on macOS or `COM3` on Windows. In a browser, press Connect to Serial and the browser asks you to pick the device.
3. Set the Baud Rate, Data bits, Stop bits and Parity to match the device. Most network gear uses 9600 baud, 8 data bits, no parity, 1 stop bit.
4. Press Connect to Serial.

Refresh ports looks again after you plug something in.

## Troubleshooting

- No ports listed on Linux: Your user needs to be in the `dialout` group (or `uucp` on some distros): `sudo usermod -aG dialout $USER`, then sign out and in.
- Garbled text: The baud rate is wrong. Try 115200 or 9600.
- Nothing at all: Press Enter once. Many consoles wait for input before they print anything.

Don't need it? Hide the Serial icon by right-clicking it in the sidebar.

## Environment variables

This plugin reads some environment variables on the Termix server. See the [reference](/plugins/serial#environment-variables) for the list.


## Reference {#reference}

### Environment variables

Set these on the Termix server, for example under `environment:` in your compose file. See [environment variables](/configure/environment-variables) for the ones core and other plugins read.

| Variable | Default | What it does |
| --- | --- | --- |
| `LIBC` |  | glibc or musl. Picks the serial port binary on Linux. Found on its own when not set. |

### Capabilities

What the plugin's code is allowed to do. Termix shows this list before you install it. See [capabilities](/develop/reference/capabilities) for all of them.

| Capability | Risk | What it means |
| --- | --- | --- |
| `device:serial` | High | Access serial and USB devices. It can open a physical serial port on the machine running Termix. |
| `network:serve` | Medium | Accept connections. It opens a port on the Termix server. |
| `ui:surface` | Low | Add its own screens. Tabs, panels and settings you can hide later. |

### Platforms

Linux, Windows, macOS


## Changelog {#changelog}

### 1.1.0

#### Changed

- Runs in its own process on Termix 26.11.2 and later, with no access to the server beyond what Termix allows it
- Its screens run in a sandboxed frame. In the browser, Termix asks for the serial port and the plugin only gets the port you pick
- In the browser, the serial tab waits for you to click Reconnect before the port picker opens

#### Fixed

- Copy and paste in the serial terminal with Ctrl+Shift+C and Ctrl+Shift+V, or Cmd on macOS

### 1.0.2

#### Changed

- The plugin name and description show in your language

### 1.0.1

#### Changed

- Translated into every supported language

### 1.0.0

#### Added

- First release
- Serial console to a router, switch or other device plugged into your computer
- Set the baud rate, data bits, stop bits and parity
- The desktop app talks to the device directly
- Browsers use the Web Serial API (Chrome, Edge or Firefox 151 and newer)
