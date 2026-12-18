---
title: "UPS Manager"
sidebar_label: "Overview"
sidebar_position: 0
slug: "/ups-manager"
description: "Watch your UPS devices over NUT, apcupsd or SNMP, with history, alerts and self tests."
hide_title: true
custom_edit_url: null
plugin_id: "ups-manager"
plugin_version: "1.0.1"
plugin_latest: true
---
UPS Manager shows the state of your UPS devices from Termix. It reads the battery charge, runtime left, load, voltage and temperature, keeps a history, and alerts you when something goes wrong with your power.

It works with three kinds of UPS: a UPS managed by NUT, a UPS managed by apcupsd, and a network card that speaks SNMP. Termix reads them over SSH, the same way the terminal does. Nothing is installed by this plugin.

## Set up a host

1. Pick the host that can reach the UPS. This is the machine running NUT or apcupsd, or any host on the same network as an SNMP card.
2. Open the host in Manage and turn on UPS Manager.
3. Save. Open the host's menu and pick UPS.
4. In Devices, press Add UPS and pick how to read it.

Reading never needs root. The SSH user only needs the UPS tools in its path.

## NUT

Install the NUT client (`nut-client` on Debian and Ubuntu) on the host. Add the device name that `upsc -l` lists, like `ups`. For a NUT server on another machine, use `ups@192.168.1.5:3493`.

To send commands, add a NUT user and password from `upsd.users` with the `instcmds` right. Termix passes them to `upscmd` on the host. They are visible in the process list there for a moment while the command runs. Reading never needs a login.

### Power and energy

Overview also shows input, output and battery current, and real input and output power in watts, when the UPS reports them. Missing values stay empty, never zero.

For a DC UPS, edit the device and turn on **Input is DC** or **Output is DC**. Termix then works out watts from voltage and current. These values are marked as calculated, since the sensor may not be accurate. Leave both off for AC.

When the UPS doesn't report its load, Termix estimates it from output watts and `ups.realpower.nominal`, and marks it as estimated. A VA rating is never used as watts. Stored load history only keeps loads the UPS reported.

Termix adds up output energy in Wh from the 30 second background reads. Gaps, restarts and failed reads are left out, never guessed. A new device, a changed target or a changed DC setting starts a new count. History shows power, current and energy for 24 hours, 7 days and 30 days, with how much of the time was covered.

**Advanced NUT variables** lists every value the UPS sends, with a search box.

## apcupsd

Install apcupsd on the host. Leave the address empty to read the daemon on the host, or use `host` or `host:3551` for another machine. Termix runs `apcaccess status`. apcupsd has no commands, so the Commands view is hidden.

## SNMP cards

Install the net-snmp tools (`snmp` on Debian and Ubuntu) on the host, which then polls the card. Enter the card address and its community, or the v3 user and passwords.

Termix reads the standard UPS-MIB, and the APC PowerNet values when the card does not answer the standard ones. The login is saved sealed and goes to the host in a temporary config file, never on the command line. SNMP cards are read only.

## What you see

Overview refreshes every second while it is open. Pick a slower **Live refresh** when you watch many devices. This doesn't change the 30 second background reads or the stored history.

- Overview: power state, battery charge, runtime left, load, input, output and battery voltage, temperature, model, serial number and the last self test.
- History: charge, load, runtime and voltage alongside electrical power/current, observed Wh and coverage for 24 hours, 7 days and 30 days.
- Events: every power event, newest first. The last 300 are kept per UPS.
- Commands: the instant commands a NUT UPS supports. Beeper and test commands run after one click. Anything that can cut power asks first.
- Devices: add, edit and remove UPS devices.

## Alerts

Alerts go to the user who added the UPS, through the Alerts plugin and the channels they set up. You get one alert when a problem starts, and the event log shows when it clears.

- On battery: power was lost
- Battery low: the UPS says the battery is low
- Replace battery: the UPS says the battery is worn out
- Overload: the UPS is overloaded
- Low charge and low runtime: under the limits you set while on battery
- Self test problem: the last test did not pass
- Unreachable: the UPS did not answer three scheduled checks in a row (live-view refreshes do not accelerate this alert)

You can set the charge and runtime limits per UPS, and turn alerts off for one UPS.

## Self tests and the beeper

The actions Start battery self test and Set the UPS beeper work for NUT devices that support them. They can be run from Operations Center, the assistant and the CLI. Calibrate runtime drains the battery, so it is marked destructive and asks first.

## Host settings

- UPS Manager: turns the tab on for the host
- UPS read only: blocks changes and commands on the host's UPS devices

## Permissions

Everyone with the use permission can see the UPS devices on hosts they can connect to. Adding, changing and removing a UPS and sending commands needs edit access to the host.

## Dashboard card

The dashboard card lists every UPS on your hosts, worst first, with the power state, charge, runtime and load. It uses the readings Termix already took, so it opens no new connections.


## Reference {#reference}

### Settings

#### Host

Set per host in the host editor, on the plugin's tab. Host defaults can set them for many hosts at once.

| Setting | Type | Default | What it does |
| --- | --- | --- | --- |
| UPS Manager | boolean | `false` | Read UPS devices from this host and show a UPS tab. |
| UPS read only | boolean | `false` | Block changes and commands on this host's UPS devices. |

### Permissions

Give these to roles in **Settings**, **Roles**.

| Permission | Who has it at first | What it allows |
| --- | --- | --- |
| `ups-manager.use` | admin, user | See UPS status and, with edit access to a host, change devices and send commands. |

### Actions

Run these from Operations Center, Automations, the CLI (`termix ops`), the phone app or the API. See [actions](/develop/operations).

| Action | Runs on | Risk | Inputs |
| --- | --- | --- | --- |
| `ups-manager.list`<br />List UPS devices | A host | Read only |  |
| `ups-manager.status`<br />Power status | A host | Read only |  |
| `ups-manager.charge`<br />Battery charge | A host | Read only |  |
| `ups-manager.runtime`<br />Runtime left | A host | Read only |  |
| `ups-manager.self-test`<br />Start battery self test | A host | Changes | `kind`, `source` |
| `ups-manager.beeper`<br />Set the UPS beeper | A host | Changes | `mode`, `source` |
| `ups-manager.calibrate`<br />Calibrate runtime | A host | Destructive | `source` |

### Events

Automations can start when one of these happens.

| Event | What it means |
| --- | --- |
| `ups-manager.on-battery` | UPS on battery |
| `ups-manager.power-restored` | UPS power restored |

### Capabilities

What the plugin's code is allowed to do. Termix shows this list before you install it. See [capabilities](/develop/reference/capabilities) for all of them.

| Capability | Risk | What it means |
| --- | --- | --- |
| `ssh:connect` | High | Run commands on your servers. Any command, on hosts you connect it to, with your access. |
| `users:impersonate` | High | Act as other users. Runs background work with another user's access, such as scheduled jobs. Every use is written to the audit log. |
| `credentials:use` | Medium | Connect to your servers. It cannot see your passwords or keys. |
| `network:serve` | Medium | Accept connections. It opens a port on the Termix server. |
| `notify:send` | Medium | Send alerts. To you or other users, and through the channels they set up. |
| `operations:provide` | Medium | Offer actions. Its actions can be run from Automations, the CLI, the phone app and other places, by people allowed to use them. |
| `hosts:read` | Low | See your host list. Names and addresses for hosts you can already see. |
| `db:own` | Low | Store its own data. Kept in its own tables, separate from other plugins. |
| `kv:own` | Low | Remember small settings. Kept separate from other plugins. |
| `files:own` | Low | Store its own files. In its own folder on disk, separate from other plugins. |
| `secrets:own` | Low | Store its own secrets. Encrypted by Termix. The plugin never holds the key. |
| `ui:surface` | Low | Add its own screens. Tabs, panels and settings you can hide later. |

### Services

Services are how plugins call each other. Plugin authors can use these.

| Provides | Version | Permission |
| --- | --- | --- |
| `ups-manager.access` | 1.0.0 | `ups-manager.use` |

### API

The plugin's HTTP routes are in the [API reference](/api/ups-manager/ups-manager-api).

### Platforms

Linux, Windows, macOS


## Changelog {#changelog}

### 1.0.1

#### Added

- Live NUT currents, real power and, when turned on, calculated DC power
- Battery and driver details, and a searchable list of every NUT value
- Output energy used, in Wh and kWh, with charts for 24 hours, 7 days and 30 days
- UPS load estimated from output watts and the UPS's real power rating when the device doesn't report it
- Overview refresh from 1 to 30 seconds

#### Changed

- Runs in its own process on Termix 26.11.2 and later, with no access to the server beyond what Termix allows it
- Its process stops when it has nothing to watch or run, and Termix starts it again when there is work, which saves memory on Termix 26.11.2 and later

#### Fixed

- Source editor Test button now matches the Save button size

### 1.0.0

#### Added

- A UPS tab for each host that reads UPS devices through NUT, apcupsd or an SNMP card
- Battery charge, runtime, load, input and output voltage, temperature and last self test
- Charts for the last 24 hours, 7 days and 30 days
- A power event log for every UPS
- Alerts when power is lost, the battery is low or needs replacing, the UPS is overloaded, a self test fails or the UPS stops answering
- Start a battery self test, mute the beeper and send other NUT commands, with a check before anything that can cut power
- UPS devices show in the All hosts table, and power status, charge and runtime show as status tiles
- A dashboard card with every UPS on your hosts, worst first

#### Changed

- Needs Termix 26.11.1 or newer
