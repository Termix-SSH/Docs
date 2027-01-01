---
title: "IP-KVM"
sidebar_label: "Overview"
sidebar_position: 0
slug: "/ip-kvm"
description: "See and control machines through PiKVM, NanoKVM and JetKVM devices."
hide_title: true
custom_edit_url: null
plugin_id: "ip-kvm"
plugin_version: "1.2.0"
plugin_latest: true
---
IP-KVM lets you see and control the machines behind your IP-KVM devices from Termix. You get the screen, keyboard and mouse in the browser, power control, virtual media and shortcuts, even when the machine's operating system is down.

## Supported KVMs

| Type                  | Screen and keys                            | Power                        | Virtual media                             |
| --------------------- | ------------------------------------------ | ---------------------------- | ----------------------------------------- |
| PiKVM                 | Through Termix (MJPEG video, HID socket)   | ATX on, off, hard off, reset | Mount images, download from a web address |
| GL.iNet Comet (GLKVM) | Through Termix (MJPEG video, HID socket)   | ATX on, off, hard off, reset | Mount images, download from a web address |
| NanoKVM               | Through Termix (MJPEG video, HID socket)   | Power button and reset       | Mount images already on the device        |
| JetKVM                | Direct WebRTC from your browser to the KVM | Through the screen toolbar   | Not yet                                   |

The GL.iNet Comet runs PiKVM's software with a fixed admin user, so it only asks for the password. The PiKVM, NanoKVM and JetKVM drivers were written from each project's public API and have only been tested against fake devices so far. If one does not work on your hardware, please open an issue with the model and software version.

## Add a KVM

1. Open the KVM tab from the sidebar and press Add KVM.
2. Pick the type, give it a name and enter the KVM address.
3. Optionally pick the Termix host the machine belongs to. The KVM then follows that host's sharing and shows in its host menu.
4. Enter the login and press Test connection. A KVM with its own self signed certificate needs Trust this certificate first: Termix shows the certificate's fingerprint, and once you trust it, only talks to the KVM while it shows that exact certificate.
5. Optionally fill in the MAC address of the machine to use Wake-on-LAN.
6. Save. Termix checks the KVM right away and then every minute, or whatever you set.

The login is stored encrypted on the server and is never shown again. To replace it, edit the KVM and fill in the fields. Leave them empty to keep the saved one.

## Certificates

Most KVMs use a self signed certificate. Paste the certificate (or the authority that signed it) in PEM form under Certificate. Termix then trusts it for this KVM only. Without it, https fails. You can also pick http for KVMs that offer it on a trusted network.

## Screen

Termix connects to the KVM, reads its video and passes it to your browser, so the screen works even when your browser cannot reach the KVM. Click the screen to type. Your keys go to the machine, so browser shortcuts do not work while the screen has focus. Click outside the screen to get them back.

The toolbar has shortcuts like Ctrl+Alt+Del, Paste text (PiKVM only), Screenshot, Full screen and Reconnect. A session ends after the time set by the admin (4 hours by default).

Your browser decodes the video, so a 1080p stream needs a decent connection. Frames are dropped when your browser falls behind.

### JetKVM

A JetKVM sends its video over WebRTC, which Termix cannot decode on the server. Termix only passes the offer and the answer, so the video then goes straight from the JetKVM to your browser. Your browser must be able to reach the JetKVM on the network. The power buttons are in the screen toolbar and need the power permission.

## Power

The Power tab has Power on, Shut down (asks the OS to stop), Reset and Power off (cuts the power). Reset and Power off do not shut the system down cleanly, so Termix asks first. Wake on LAN sends a magic packet from the Termix server, so the server must be on the same network as the machine. You need the power permission.

Termix does not alert you about a power change it made itself. It does alert you when the power changes any other way, and when a KVM goes offline or comes back.

## Virtual media

The Virtual media tab lists the images on the KVM and mounts one as a CD drive or a USB drive. PiKVM can also download an image from a web address. The KVM downloads it, so the address must be reachable from the KVM. Pair it with the boot menu of the machine to install an operating system.

## GPIO and KVM switches

A PiKVM (or GL.iNet Comet) can drive GPIO channels: the buttons and LEDs of a multiport KVM switch, relays, or anything else set up in the `gpio` section of kvmd's `/etc/kvmd/override.yaml` (see PiKVM's [GPIO](https://docs.pikvm.org/gpio/) and [multiport](https://docs.pikvm.org/multiport/) docs). Termix reads the same menu the PiKVM web UI shows and draws it the same way, so a 4 port switch shows Input 1 to Input 4 with the active input lit, an 8 port switch shows 8 rows, and so on.

The GPIO tab shows the menu and keeps it current every 2 seconds while you look at it. When you have the screen open, the menu is also in the toolbar, named after the title set on the KVM (like KVM Switcher). Click presses a button for the time set on the KVM. A switch turns a channel on or off. Channels the KVM marks with confirm ask first, and those marked hide close the toolbar menu after use. Channels the KVM reports offline are grayed out.

A KVM with no GPIO table says so in the GPIO tab, and the toolbar menu stays hidden. You need the GPIO permission, and to use a channel, edit access to the linked host.

## For other plugins

The `ip-kvm.power` service lets other plugins read and set the power of the machine behind a KVM linked to a host. It is not offered for JetKVM, which has no power control on the server side.

## Permissions

| Permission | Default roles | What it allows                    |
| ---------- | ------------- | --------------------------------- |
| view       | admin, user   | See KVMs and their state          |
| power      | admin         | Power changes and Wake-on-LAN     |
| console    | admin         | Screen, keyboard, mouse and paste |
| media      | admin         | Virtual media                     |
| gpio       | admin         | GPIO menu and KVM switch ports    |
| manage     | admin         | Add, change and remove KVMs       |

A KVM linked to a host also needs the right access to that host: connect to see it and edit to use the screen or change anything.


## Reference {#reference}

### Settings

#### Admin

Set by an admin in **Settings**, under the plugin's name. It applies to everyone.

| Setting | Type | Default | What it does |
| --- | --- | --- | --- |
| Longest screen session (minutes) | number | `240` | A screen session ends after this long. Use 0 for no limit. |

### Permissions

Give these to roles in **Settings**, **Roles**.

| Permission | Who has it at first | What it allows |
| --- | --- | --- |
| `ip-kvm.view` | admin, user | Open the KVM tab and see which KVMs are online and what power state they report. |
| `ip-kvm.power` | admin | Turn machines on and off and reset them through their KVM, or wake them with Wake-on-LAN. |
| `ip-kvm.console` | admin | See the screen of a machine and use its keyboard and mouse. |
| `ip-kvm.media` | admin | Mount and eject ISO images on a machine. |
| `ip-kvm.manage` | admin | Add, change and remove KVMs. |

### Actions

Run these from Operations Center, Automations, the CLI (`termix ops`), the phone app or the API. See [actions](/develop/operations).

| Action | Runs on | Risk | Inputs |
| --- | --- | --- | --- |
| `ip-kvm.list-devices`<br />List KVMs | The server | Read only |  |
| `ip-kvm.poll`<br />Read a KVM now | The server | Read only | `device` |
| `ip-kvm.power-state`<br />Get power state | The server | Read only | `device` |
| `ip-kvm.power-on`<br />Power on | The server | Changes | `device` |
| `ip-kvm.graceful-shutdown`<br />Shut down | The server | Destructive | `device` |
| `ip-kvm.power-off`<br />Power off | The server | Destructive | `device` |
| `ip-kvm.reset`<br />Reset | The server | Destructive | `device` |
| `ip-kvm.wake`<br />Wake on LAN | The server | Changes | `device` |
| `ip-kvm.eject-media`<br />Eject image | The server | Changes | `device` |

### Capabilities

What the plugin's code is allowed to do. Termix shows this list before you install it. See [capabilities](/develop/reference/capabilities) for all of them.

| Capability | Risk | What it means |
| --- | --- | --- |
| `network:sockets` | High | Open its own network connections. It can listen on ports and connect to any address directly, without Termix checking each connection. |
| `users:impersonate` | High | Act as other users. Runs background work with another user's access, such as scheduled jobs. Every use is written to the audit log. |
| `events:core` | Medium | Watch everything happening. Including activity from other users, not just yours. |
| `network:outbound` | Medium | Reach the internet. It can send requests to outside services. |
| `network:serve` | Medium | Accept connections. It opens a port on the Termix server. |
| `notify:send` | Medium | Send alerts. To you or other users, and through the channels they set up. |
| `operations:provide` | Medium | Offer actions. Its actions can be run from Automations, the CLI, the phone app and other places, by people allowed to use them. |
| `db:own` | Low | Store its own data. Kept in its own tables, separate from other plugins. |
| `hosts:read` | Low | See your host list. Names and addresses for hosts you can already see. |
| `secrets:own` | Low | Store its own secrets. Encrypted by Termix. The plugin never holds the key. |
| `ui:surface` | Low | Add its own screens. Tabs, panels and settings you can hide later. |

### Services

Services are how plugins call each other. Plugin authors can use these.

| Provides | Version | Permission |
| --- | --- | --- |
| `ip-kvm.power` | 1.0.0 | `ip-kvm.power` |

### Platforms

Linux, Windows, macOS


## Changelog {#changelog}

### 1.1.0

#### Changed

- Runs in its own process on Termix 26.11.2 and later, with no access to the server beyond what Termix allows it
- Its process stops when it has nothing to watch or run, and Termix starts it again when there is work, which saves memory on Termix 26.11.2 and later
- Its page part no longer keeps running in the background just to refresh the device list, which saves memory in the browser

#### Fixed

- JetKVM screen shows again on firmware 0.5.9 and later, which only takes the connection over a WebSocket. The Info tab shows its version again
- Refuses private addresses written in IPv4-compatible (`::10.0.0.1`) or NAT64 (`64:ff9b::10.0.0.1`) form

### 1.0.0

#### Added

- Manage PiKVM, GL.iNet Comet (GLKVM), NanoKVM and JetKVM devices
- Screen, keyboard and mouse in the browser through the Termix server
- JetKVM screen over WebRTC straight from the browser
- Power on, shut down, power off and reset
- Wake-on-LAN, shortcuts, paste text and screenshots
- Virtual media for PiKVM and NanoKVM
- Link a KVM to a host, offline and power change alerts
- Dashboard card, host menu button, operations and the `ip-kvm.power` service
