---
title: "Automations"
sidebar_label: "Overview"
sidebar_position: 0
slug: "/automations"
description: "Run steps on your hosts on a schedule or when something happens."
hide_title: true
custom_edit_url: null
plugin_id: "automations"
plugin_version: "1.4.1"
plugin_latest: true
---
Automations run steps on your hosts when something happens. Restart a service when it stops answering, clean up a disk when it fills, wake machines in the morning, or send yourself an alert when a container dies.

An automation is one trigger and a list of steps. The trigger says when it runs. The steps say what it does.

## Make one

1. Open Automations from the sidebar and press New Automation.
2. Give it a name and pick a [trigger](#triggers).
3. Add [steps](#steps) with Add step.
4. Press Test run to try it. A test run goes through every step but doesn't touch anything outside Termix.
5. Turn on Enabled and save.

You can build an automation with the form, see it as a graph, or edit the JSON directly.

## Runs

The Runs list shows every run: what started it, how long it took, whether it worked, and each step's output. Run now starts one by hand.

If it is already running decides what happens when the trigger fires again before the last run is done: skip the new run, wait and run after, or run both at once.

### On the dashboard and beside a terminal

Add the Upcoming automations and Automation runs cards in the dashboard's edit mode. The first lists scheduled automations by when they run next, the second the latest runs.

The Automations panel beside an SSH terminal shows that host's maintenance state, the automations that use the host, and their latest runs. Open it from the terminal edge or its tab menu. Turn it off for a host with Panel beside the terminal.

## Maintenance

Doing work on a host? Open its Maintenance settings and press Start now, or schedule a window once, weekly or monthly. While a host is in maintenance, automations that watch its status, health checks, metrics, containers and tunnels don't fire for it. Scheduled automations and manual runs still work.

An estimate doesn't end maintenance on its own. Press End maintenance when you are done. Turn on the notice to get one alert if the host is still down after the estimate and a grace period.

## What it needs

Automations works on its own for schedules, webhooks, commands and alerts. Other triggers and steps need their plugin:

| Trigger or step                      | Needs                                 |
| ------------------------------------ | ------------------------------------- |
| Metric threshold, health check       | [Host Metrics](/guide/stats) |
| Container event, control a container | [Docker](/guide/docker)             |
| An alert comes in                    | [Alerts](/guide/alerts) 1.4.0       |
| Control a tunnel                     | [Tunnels](/guide/tunnels)           |
| Wake a host                          | [Wake-on-LAN](/plugins/wake-on-lan)   |
| A fleet as the target                | [Fleets](/plugins/fleets)             |
| Run a snippet                        | [Snippets](/guide/snippets)         |
| Ask AI                               | [AI Assistant](/plugins/ai)           |

The editor only offers what is available. If a plugin an automation needs is turned off later, the automation shows Needs and its runs are skipped until the plugin is back.

Alerts go to your [Alerts](/guide/alerts) inbox, and on to any channels you pick.

## Permissions

| Permission                                                     | What it allows                  |
| -------------------------------------------------------------- | ------------------------------- |
| `automations.view`                                             | See automations and their runs. |
| `automations.create`, `automations.edit`, `automations.delete` | Change them.                    |
| `automations.run`                                              | Start one by hand.              |

Each automation runs as the person who owns it, with their permissions. It can only touch hosts they can.


## Steps {#steps}

Steps are what an automation does. They run in order, top to bottom.

### Step types

| Step                   | What it does                                                                                                                          |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| Send an alert          | Puts an alert in your [Alerts](/guide/alerts) inbox, with a title, message and severity. Also send to picks channels too.           |
| Run a command          | Runs a command on hosts. Run with sudo to elevate.                                                                                    |
| Run a snippet          | Runs a saved [snippet](/guide/snippets) and fills in its inputs. Better than pasting a long command, since you fix it in one place. |
| Control a container    | Starts, stops or restarts a container by name.                                                                                        |
| Control a tunnel       | Connects or disconnects a saved tunnel.                                                                                               |
| Wake a host            | Sends a Wake-on-LAN packet.                                                                                                           |
| Call a URL             | Sends an HTTP request with a method, headers and body.                                                                                |
| Ask AI                 | Has the [AI Assistant](/plugins/ai) look into a problem on hosts and report back. See [Ask AI](#ask-ai).                              |
| Wait                   | Pauses for some seconds, like after a restart.                                                                                        |
| Set a variable         | Saves a value for later steps, as `{{vars.name}}`.                                                                                    |
| If / otherwise         | Runs steps when a condition is true, and others when it isn't. Conditions can nest.                                                   |
| Run another automation | Runs another one. Up to 5 levels deep.                                                                                                |
| Stop                   | Ends the run as a success or a failure.                                                                                               |

Call a URL blocks addresses on your private network by default. Turn on Allow local network addresses for a step that calls something on your LAN, and an admin has to allow the host first.

### Ask AI

Ask AI hands a runbook to the [AI Assistant](/plugins/ai). It looks into the problem on the hosts you pick and writes a report you can open in the assistant.

- Runbook says what to look at and what a good answer looks like, in plain words. It can use templates, like `{{host.name}}`.
- What the AI may do is Report only, or Propose a fix for approval. A proposed fix waits for someone to approve it in the AI Assistant, so the run doesn't wait for it.
- Title names the report. It defaults to the automation name and the host.

The AI gets what set the run off, like the metric, its value and the threshold, and your variables. It only reaches hosts you can, and only runs read-only commands while it looks.

When it is done, later steps can use:

| Template                | Gives you                                      |
| ----------------------- | ---------------------------------------------- |
| `{{vars.ai.status}}`    | `reported`, `proposed`, `skipped` or `failed`. |
| `{{vars.ai.severity}}`  | `info`, `warning` or `critical`.               |
| `{{vars.ai.summary}}`   | A sentence or two on what it found.            |
| `{{vars.ai.taskRunId}}` | The task's id in the AI Assistant.             |

The AI Assistant can skip a run, like when it is already looking into the same host. The step still succeeds and says why. A test run only reports and sends nothing.

### Picking hosts

Steps that touch hosts pick them like triggers do: one host, a fleet, or all hosts. They have one more choice:

Triggering host acts on whichever host set the automation off. It is usually what you want. One automation that says "when any host's disk fills, clean up that host" covers every host.

### Templates

Steps can use values from the run with `{{ }}`:

| Template                                                                | Gives you                               |
| ----------------------------------------------------------------------- | --------------------------------------- |
| `{{host.name}}`, `{{host.ip}}`, `{{host.username}}`                     | The host being acted on.                |
| `{{trigger.value}}`                                                     | The value that set the trigger off.     |
| `{{steps.<id>.stdout}}`, `{{steps.<id>.stderr}}`, `{{steps.<id>.code}}` | An earlier step's output and exit code. |
| `{{vars.name}}`                                                         | A variable you set.                     |
| `{{run.id}}`                                                            | This run's id.                          |

```
Disk on {{host.name}} hit {{trigger.value}} percent.
```

A template that doesn't match anything is left as it is, so a typo like `{{host.nmae}}` shows up in the message instead of disappearing.

### Conditions

A condition compares two values. Either side can be a template.

Operators: `>`, `<`, `>=`, `<=`, `==`, `!=`, `contains`, `not contains`, `changed`.

When both sides look like numbers they are compared as numbers, so `10` is more than `9`.

### When a step fails

Each step has an on error setting:

- Stop ends the run. The default.
- Continue moves on to the next step.
- Branch follows the otherwise path of the condition around it.

Each step has a timeout, 60 seconds by default, and the whole run stops after 300 seconds.

### Example

Restart nginx when it stops, and only tell someone if that didn't fix it:

1. Run a command `systemctl is-active nginx` on the triggering host, on error Continue. Id `check`.
2. If `{{steps.check.stdout}}` `!=` `active`
   - Run a command `systemctl restart nginx`, with sudo
   - Wait 10 seconds
   - Run a command `systemctl is-active nginx`. Id `verify`.
   - If `{{steps.verify.stdout}}` `!=` `active`
     - Send an alert: `nginx on {{host.name}} won't come back up`

The first step continues on error because a stopped service exits with a non-zero code, which is exactly the case you are looking for.


## Triggers {#triggers}

The trigger decides when an automation runs. Every automation has one.

### Picking hosts

Most triggers watch hosts. Pick one host, a [fleet](/plugins/fleets), or all hosts.

A fleet is usually best. Tag a new server and it is covered without editing the automation.

### Metric threshold

Runs when a number crosses a line, like memory used over 90 percent. Needs [Host Metrics](/guide/stats).

| Metric                                                                         | What it measures               |
| ------------------------------------------------------------------------------ | ------------------------------ |
| `cpu.percent`                                                                  | CPU use, percent.              |
| `cpu.load1`, `cpu.load5`, `cpu.load15`                                         | Load average.                  |
| `memory.percent`, `memory.usedGiB`                                             | Memory used.                   |
| `disk.percent`, `disk.availableBytes`                                          | Disk used, for one mount.      |
| `temperature.highestCelsius`                                                   | The hottest sensor.            |
| `uptime.seconds`                                                               | How long the host has been up. |
| `processes.total`                                                              | Running processes.             |
| `network.rxBytes`, `network.txBytes`, `network.rxRateBps`, `network.txRateBps` | Traffic, for one interface.    |

Sustained for stops false alarms. The value has to stay over the line that long before anything runs. CPU at 100 percent for two seconds is normal. For five minutes it isn't.

Cooldown is how long to wait before it can fire again for the same host. 15 minutes by default, so a value that wobbles around the line doesn't message you over and over.

### Host goes up or down

Runs when a host goes offline or comes back. When Termix first sees a host it only records its state, so a restart of Termix doesn't make every host look like it just came online.

### Health check changes

Runs when a health check from [Host Metrics](/guide/stats) starts failing or recovers. Watch one check or all of them.

### On a schedule

Runs on a clock, with a cron expression like `0 3 * * *` (3am every day) or an interval in seconds. Pick a Time zone so daily runs land at the right local time, through daylight saving changes too.

Schedules are checked every 15 seconds, so a run can start a few seconds late.

### Container event

Runs when a container is `exited`, `started`, `unhealthy` or `restarting`. Watch one container by name or all of them. Needs [Docker](/guide/docker).

### Termix event

Runs when something happens in Termix:

| Event                        | When                                               |
| ---------------------------- | -------------------------------------------------- |
| `user_login`                 | Someone signs in.                                  |
| `host_added`, `host_deleted` | A host is made or deleted.                         |
| `tunnel_disconnected`        | A tunnel drops. Needs [Tunnels](/guide/tunnels). |
| `automation_failed`          | Another automation fails.                          |

Set up one automation on `automation_failed` early. Then you hear when any other automation breaks.

### An alert comes in

Runs when the [Alerts](/guide/alerts) plugin gets an alert for you. Use it to react to what other plugins notice, like restarting a service when its [Uptime](/plugins/uptime) monitor goes down.

| Field          | What it does                                                                                      |
| -------------- | ------------------------------------------------------------------------------------------------- |
| Alert category | The kind of alert, like `uptime.down`. `uptime.*` matches every Uptime alert and `*` every alert. |
| At least       | Only alerts at warning or critical and up. Any severity by default.                               |
| Title contains | Only alerts whose title has this text, ignoring case.                                             |
| Host           | Only alerts about these hosts. Alerts that are not about a host are skipped when you pick hosts.  |
| Cooldown       | Minutes to wait before it can run again for the same host and category.                           |

Steps can pick The trigger's host to work on the host the alert is about. Alerts that automations send never start an automation, so one can't set off another in a loop. Needs Alerts 1.4.0.

#### Example: restart nginx when its monitor goes down

1. Trigger: An alert comes in, category `uptime.down`, title contains `nginx`, host your web server.
2. Step: Run command `systemctl restart nginx` on The trigger's host, as root.
3. Step: Send an alert saying nginx was restarted.

### Incoming webhook

Runs when something outside Termix calls a URL: CI, a monitor, a script.

When you save the trigger, Termix shows the webhook URL once. Copy it then. Only a hash is kept, so it can't be shown again. Lost it? Make a new trigger.

```bash
curl -X POST https://termix.example.com/plugin-api/automations/webhook/YOUR_TOKEN
```

Anyone with the URL can start the automation. Treat it like a password.

### After a restart

Hold timers and cooldowns are saved, so restarting Termix doesn't reset them.


## Reference {#reference}

### Settings

#### User

Each person sets these for themselves in **Settings**.

| Setting | Type | Default | What it does |
| --- | --- | --- | --- |
| Always show buttons | boolean | `false` | Keep the test, run and delete buttons under each automation visible. Turn off to show them only on hover. |
| Open the automations panel with a terminal | boolean | `false` | Show the automations panel when a terminal opens on a host that has it. |
| Automations panel side | select | `"right"` | Where the panel sits next to the terminal. |
| Automations panel size | number | `320` | Width, or height at the bottom, in pixels. |
| Automations panel edge button | boolean | `true` | Show a small button on the terminal edge to open the panel. |

#### Host

Set per host in the host editor, on the plugin's tab. Host defaults can set them for many hosts at once.

| Setting | Type | Default | What it does |
| --- | --- | --- | --- |
| Enable maintenance | boolean | `false` | Show maintenance mode for this host. |
| Panel beside the terminal | boolean | `true` | Offer a automations panel next to this host's SSH terminal. |

### Permissions

Give these to roles in **Settings**, **Roles**.

| Permission | Who has it at first | What it allows |
| --- | --- | --- |
| `automations.view` | user | See the automations and their history. |
| `automations.create` | user | Add new automations. |
| `automations.edit` | user | Change existing automations. |
| `automations.delete` | user | Remove automations. |
| `automations.run` | user | Trigger an automation by hand. |

### Actions

Run these from Operations Center, Automations, the CLI (`termix ops`), the phone app or the API. See [actions](/develop/operations).

| Action | Runs on | Risk | Inputs |
| --- | --- | --- | --- |
| `automations.list`<br />List automations | The server | Read only |  |
| `automations.run`<br />Run an automation | The server | Changes | `automation` |
| `automations.failed-runs`<br />Failed automation runs | The server | Read only |  |

### Capabilities

What the plugin's code is allowed to do. Termix shows this list before you install it. See [capabilities](/develop/reference/capabilities) for all of them.

| Capability | Risk | What it means |
| --- | --- | --- |
| `credentials:read` | Critical | See your passwords and keys. It can read the stored secret for any host you can reach. |
| `ssh:connect` | High | Run commands on your servers. Any command, on hosts you connect it to, with your access. |
| `users:impersonate` | High | Act as other users. Runs background work with another user's access, such as scheduled jobs. Every use is written to the audit log. |
| `operations:invoke` | High | Run other plugins' actions. Acts for the signed-in user on the actions its manifest lists. Approval rules still apply. |
| `credentials:use` | Medium | Connect to your servers. It cannot see your passwords or keys. |
| `events:core` | Medium | Watch everything happening. Including activity from other users, not just yours. |
| `notify:send` | Medium | Send alerts. To you or other users, and through the channels they set up. |
| `network:outbound` | Medium | Reach the internet. It can send requests to outside services. |
| `network:serve` | Medium | Accept connections. It opens a port on the Termix server. |
| `operations:provide` | Medium | Offer actions. Its actions can be run from Automations, the CLI, the phone app and other places, by people allowed to use them. |
| `hosts:read` | Low | See your host list. Names and addresses for hosts you can already see. |
| `db:own` | Low | Store its own data. Kept in its own tables, separate from other plugins. |
| `settings:read-core` | Low | Read Termix settings. Server settings, not your hosts or credentials. |
| `ui:surface` | Low | Add its own screens. Tabs, panels and settings you can hide later. |

### Works with other plugins

Needs: [snippets](/guide/snippets) ^1.0.0.

Works better with: [fleets](/plugins/fleets) ^1.0.0, [tunnels](/guide/tunnels) ^1.0.0, [docker](/guide/docker) ^1.0.0, [host-metrics](/guide/stats) ^1.0.0, [wake-on-lan](/plugins/wake-on-lan) ^1.0.0.

### Services

Services are how plugins call each other. Plugin authors can use these.

| Provides | Version | Permission |
| --- | --- | --- |
| `automations.access` | 1.0.0 | `automations.view` |

| Uses | Version | Optional |
| --- | --- | --- |
| `snippets.access` | ^1.0.0 | no |
| `fleets.access` | ^1.0.0 | yes |
| `tunnels.access` | ^1.0.0 | yes |
| `docker.containers` | ^1.0.0 | yes |
| `docker.events` | ^1.0.0 | yes |
| `host-metrics.viewers` | ^1.0.0 | yes |
| `wake-on-lan.send` | ^1.0.0 | yes |
| `ai.tasks` | ^1.0.0 | yes |

### API

The plugin's HTTP routes are in the [API reference](/api/automations/automations-api).

### Platforms

Linux, Windows, macOS


## Changelog {#changelog}

### 1.4.1

#### Fixed

- Copy buttons work on servers opened over plain HTTP

### 1.4.0

#### Added

- An alert comes in: a trigger that runs when the Alerts plugin gets an alert, picked by category, severity, title and host, so an automation can restart a service when its Uptime monitor goes down (needs Alerts 1.4.0)

### 1.3.0

#### Changed

- The automations panel puts search and the add button on one row on Termix 26.11.2 and later
- Runs in its own process on Termix 26.11.2 and later, with no access to the server beyond what Termix allows it
- Hosts in a maintenance window show a dot on their row instead of a badge
- Its process stops when it has nothing to watch or run, and Termix starts it again when there is work, which saves memory on Termix 26.11.2 and later
- The settings button in the Automations panel opens the Automations page in Settings

### 1.2.1

#### Added

- Run an automation as a Termix action, from the command palette, the CLI, the phone app or another automation
- Run an action step: any action a plugin offers, with its own form, on the trigger host, picked hosts or a fleet
- An event happens trigger: start an automation when a plugin reports an event or an action fails
- A failed runs status tile and a homepage widget with the latest runs

#### Fixed

- The automations dashboard card scrolls as one list instead of squeezing your automations and runs into two small boxes

#### Changed

- Needs Termix 26.11.1 or newer
- The maintenance page and the Automations tab use the Termix page header and tile look
- Form labels match the rest of Termix
- Toolbars, loading screens, back buttons and Save bars match the rest of Termix

### 1.2.0

#### Added

- Automations panel beside an SSH terminal: the host's maintenance state, the automations that use the host with Run now, and their latest runs
- Upcoming automations dashboard card: scheduled automations in the order they run next
- Automation runs dashboard card: the latest runs and how they went

### 1.1.0

#### Added

- A per host Enable maintenance switch in the host editor, off by default

#### Changed

- The Maintenance button only shows on hosts that have the switch on

### 1.0.3

#### Fixed

- The run limit (`maxRunSeconds`) can be set when creating an automation over HTTP and changed afterwards; before, only the service could set it, once

### 1.0.2

#### Added

- `automations.access` `create` takes `concurrencyPolicy` and `maxRunSeconds`, so plugins can create automations with a longer run limit
- Set a timeout per step for commands, snippets and HTTP calls (60 seconds by default)
- Ask AI step, which has the AI Assistant look into a problem on your hosts and report back or propose a fix for approval

#### Changed

- The plugin name and description show in your language

#### Fixed

- Metric triggers kept their hosts' metrics alive every 15 seconds and filled the audit log; they now check in once a minute
- A step that timed out with Carry on set left the run marked as successful

### 1.0.1

#### Changed

- Translated into every supported language

### 1.0.0

#### Added

- First release
- Triggers for metrics, hosts going up or down, health checks, schedules, container events and webhooks
- Steps that run commands and snippets, control containers and tunnels, wake hosts, call URLs and send alerts, with values from triggers and variables always passed safely into shell commands
- Conditions, waits and variables for more complex flows, and nested steps that only run automations you own
- Run on one host, a fleet or every host
- Test runs and a history of every run
- Maintenance windows that pause automations while you work on a host
