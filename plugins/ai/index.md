---
title: "AI Assistant"
sidebar_label: "Overview"
sidebar_position: 0
slug: "/ai"
description: "An AI assistant that reads your setup and proposes changes for you to approve."
hide_title: true
custom_edit_url: null
plugin_id: "ai"
plugin_version: "1.4.6"
plugin_latest: true
---
AI Assistant brings an assistant that knows your Termix setup. Ask it about your hosts, snippets, fleets, alerts and more, or ask it to change them. It works as you, with your permissions, through the Termix CLI that ships inside the plugin. See [AI assistant](#assistant).

It works with a model you bring: Ollama on your own network, Anthropic, OpenAI, Google Gemini, or anything with an OpenAI compatible API. Nothing is sent anywhere until you add a provider and send a message.

## Turn it on

The assistant is off for everyone until an admin allows it, and then off for each person until they turn it on.

1. An admin opens Settings, AI Assistant and turns on AI assistant.
2. Each user turns on Enable the AI assistant on the same page, or just opens the assistant.
3. Add a provider under Providers: pick the type, give it a name, and fill in the address, API key and default model.
4. Open AI from the sidebar, or press Ctrl+J on any page, and ask something.

### Self-hosted models

Termix blocks requests to private addresses by default. To use Ollama or another model on your own network, an admin lists its host under Allowed private AI hosts, one per line. `localhost`, `127.0.0.1`, `::1` and `host.docker.internal` are allowed out of the box.

## The assistant

One assistant, in two views that share their conversations: a floating panel on every page, and the full-screen AI tab. It changes things without asking first, and with the `ai.ops.use` permission it can also run shell commands across hosts you select. See [AI assistant](#assistant).

## Auto-ops

With the Automations plugin, automations can start the assistant on their own: on a schedule, when a disk fills up, when a host goes down. It investigates read-only and writes a report, or proposes a plan that runs only after someone approves it. Presets for a daily patrol, disk cleanup and host down triage get you started. See [Auto-ops](#auto-ops).

## Asset inventory

Assets, in the AI tab, collects every host you can connect to with one read-only script: listening ports, connections, services, containers, Proxmox guests and cloud metadata. It sorts assets into zones by built-in and your own CIDR rules, marks hosts that sit in more than one zone, and links guests and containers to where they run. See [Asset inventory](#assets).

## In the terminal

Turn on Enable AI Assistant in a host's settings to get an assistant panel next to its terminal. It knows which host you are on and reads your setup through a fixed set of tools.

Open it from the terminal toolbar button, which also hands it what is on screen, from the tab menu, or from the edge of the terminal. On Termix 26.10.3 and later it sits in the panel bar with the other panels, so you can resize it, move it to either side or the bottom, and turn it off for a host with Panel beside the terminal.

| It can read                                 |                                                         |
| ------------------------------------------- | ------------------------------------------------------- |
| Hosts                                       | Names, addresses and settings. Never passwords or keys. |
| Snippets, fleets, automations               | If those plugins are on.                                |
| Workspaces, homepage items, the network map | If those plugins are on.                                |
| Notification channels                       | Names and types only.                                   |
| Your command history                        | From the SSH terminal.                                  |

To change something, it proposes it. A card shows exactly what would happen, and nothing runs until you press Approve; commands it suggests can run in your open session. Approving needs the Apply proposals permission.

Turn on Allow read-only diagnostic commands and it can run safe commands without asking each time, to answer things like "how full is the disk". Only a fixed list runs this way: `df`, `du`, `free`, `uptime`, `uname`, `ps`, `top`, `ip`, `ss`, `lsblk`, `cat` (only system files under `/proc` and `/sys`), `ls`, `systemctl status`, `journalctl`, `docker ps` and `docker logs`, and a few more. Anything else is proposed first.

## Coding agents

The plugin can also start a coding agent, like Claude Code, Codex, OpenCode or Pi, on an SSH host and drive it from Termix. See [coding agents](#agents).

## Permissions

| Permission            | What it allows                                                                           |
| --------------------- | ---------------------------------------------------------------------------------------- |
| `ai.use`              | Use the assistant, in the AI tab, the floating panel and the terminal.                   |
| `ai.manage_providers` | Add, edit and remove providers and their keys.                                           |
| `ai.apply_proposals`  | Approve the changes the terminal assistant proposes.                                     |
| `ai.agents`           | Start coding agents on hosts. Admins only by default.                                    |
| `ai.ops.use`          | Let the assistant run shell commands on hosts, and use auto-ops. Admins only by default. |
| `ai.usage.view_all`   | See every user's token usage. Admins only by default.                                    |
| `ai.assets.view`      | See the asset inventory. Admins only by default.                                         |
| `ai.assets.manage`    | Collect assets, edit zone rules and the schedule. Admins only by default.                |


## Coding agents {#agents}

A coding agent is a tool like Claude Code that reads and changes code. AI Assistant can start one on an SSH host, in a folder you pick, and let you talk to it from Termix. It uses an AI provider you already added, so the host doesn't need its own API key.

Supported agents: Pi, OpenCode, Claude Code and Codex.

The agent runs as the SSH user and can run commands and change files in that folder. Only start one where you would let that user work.

### What the host needs

- Node.js 22.19 or newer.
- The agent installed.
- SSH remote loopback forwarding allowed, so the agent can reach your provider through Termix.

Termix can set this up for you:

- Install selected agent and Node.js installs both for the SSH user, in `~/.local/share/termix-agent`. It only downloads from nodejs.org and registry.npmjs.org and checks what it gets.
- Enable Agent forwarding turns on loopback forwarding in the SSH server config. It needs root or passwordless sudo, backs up the config and checks it before reloading.

Your existing agent config on the host is never overwritten.

### Start one

1. Right-click a host and open AI Agent.
2. Press New session, pick the agent, a compatible provider, a model and the working directory.
3. Press Start agent and type what you want done.

Claude Code needs an Anthropic provider. Codex needs an OpenAI provider with the Responses API.

### While it works

- When the agent wants to do something that needs your say, it asks. Allow once or Deny.
- Interrupt turn stops what it is doing now. Stop session ends it.
- Queue more messages while it works.
- Attach files or paste images, up to 4 at 1 MB each.
- See its Git changes, diffs and branches from the review panel.

Sessions are kept per host. Resume picks one back up. Archive and stop puts it away.

### Who can use it

Starting agents needs the `ai.agents` permission. Only admins have it at first.


## assets {#assets}

## Asset inventory

Assets, in the AI tab next to Auto-ops, is an inventory of what runs where. It collects facts from your hosts with one read-only script, works out zones and relations from them, and shows the result as a table and as a graph. Every fact comes from a command, so a collection can be repeated and checked. A model only reads those facts afterwards, to say what each asset is for, how much depends on it and which business system it belongs to.

### What it collects

Once per host, one script over SSH with the same watchdog, timeout and parallel host limit as the assistant's commands (Settings, AI Assistant). Each part is optional; a host without `ip -j`, `ss`, systemd or Docker simply has less to show.

| Part           | Command                                                                                 |
| -------------- | --------------------------------------------------------------------------------------- |
| System         | `/etc/os-release`, `hostname`, `/proc/uptime`                                           |
| Network        | `ip -j addr`, `ip -j route`                                                             |
| Listening      | `ss -H -tulnp`                                                                          |
| Connections    | `ss -H -tnp state established`, grouped by peer and service port                        |
| Services       | `systemctl list-units --type=service --state=running`                                   |
| Containers     | `docker ps`                                                                             |
| Kubernetes     | `systemctl is-active k3s k3s-agent kubelet`                                             |
| Proxmox        | `pvesh get /cluster/resources --type vm`                                                |
| Cloud metadata | GETs with a 1 second limit to AWS, Alibaba Cloud, Tencent Cloud, Google Cloud and Azure |

What is kept is cut down on purpose: a process is only its executable name (never its arguments or environment), a container is its name, image, state, ports and networks (never its command, labels or mounts), and cloud metadata is only the provider, instance id and region. Google Cloud and Azure are asked for those single values, not the instance document, so tags, keys and user data never leave the host. Lists are capped at 300 entries per host.

### Assets

| Kind      | Key                         | What it is                                                                 |
| --------- | --------------------------- | -------------------------------------------------------------------------- |
| Host      | `host:<id>`                 | A Termix host. Every host is listed, also one that could not be collected. |
| Guest     | `guest:<node>/<vmid>`       | A Proxmox VM or LXC that is not a Termix host.                             |
| Container | `container:<hostId>/<name>` | A running Docker container.                                                |
| External  | `external:<ip>`             | An address outside the inventory that a host connects to.                  |

A host's addresses are the one Termix connects to, then those on its interfaces, without loopback, link-local and container or VM bridges (`docker0`, `br-*`, `veth*`, `cni*`, `virbr*` and similar). A guest or container that disappears, and a host deleted in Termix, is marked removed rather than deleted; Show removed lists them.

#### Proxmox guests and Termix hosts

`pvesh` names guests but does not give their addresses, so a guest is matched to a Termix host by name: a guest whose name equals a host's Termix name or its collected hostname, ignoring case, is that host. It gets no asset of its own, and the host gets a `runs_on` edge to the Proxmox node. A name two hosts share matches neither. Nodes are found the same way. Every node of a cluster lists the whole cluster, so a guest reported twice is still one asset.

#### Relations

| Edge          | From                                                                                                                                         |
| ------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| `runs_on`     | A guest, or a host matched to a guest, to its Proxmox node; a container to its host.                                                         |
| `connects_to` | A host's outbound connections, to the asset that owns the peer address, with ports, processes and a count. Its evidence is the `ss` summary. |

Only outbound connections count: the local port is not one the host listens on and the peer's port is a service port (below 32768). Inbound clients appear from their own side once they are collected, and the public clients of a web server would otherwise flood the inventory. An address no asset owns becomes an external asset, at most 25 per host, busiest first. An address two assets claim is skipped. An edge not seen again keeps its last seen time and shows as stale; edges are never deleted.

### Zones

Built-in rules, in order:

| Addresses                                          | Zone                                     |
| -------------------------------------------------- | ---------------------------------------- |
| Loopback, link-local                               | None                                     |
| `100.64.0.0/10`, Tailscale's `fd7a:115c:a1e0::/48` | Overlay                                  |
| A host whose cloud metadata answered               | Cloud (provider and region in its facts) |
| RFC 1918, IPv6 ULA                                 | Internal                                 |
| Anything else                                      | External                                 |

Zone rules come first: a CIDR mapped to a named zone of kind internal, DMZ, external, cloud or overlay, such as `10.1.1.0/24` as "Data center LAN". The most specific prefix wins, then the higher priority. Saving a rule zones every asset again at once.

An asset's zone is that of its first address that has one, so a host's is decided by the address Termix connects to. An asset with addresses in more than one zone is marked multi-zone: it can reach both sides, which makes it a potential pivot. A container or guest without addresses takes the zone of what it runs on.

A manager can pin an asset's zone in its detail view. Collections and rule changes never overwrite a pinned zone; Decided by the rules hands it back.

### When it collects

- Every day at 03:00 UTC, or the time set under Zones and schedule (also in Settings, AI Assistant).
- When a host is added or changed in Termix, for that host only. Adding needs a Termix version that sends `host.created`; older ones pick new hosts up in the daily run.
- On Collect now.

One collection runs at a time. What arrives during one waits: a host change becomes a run for that host afterwards, or is part of the next full run. Automatic collections need the AI assistant turned on for the server.

Collection runs as one user, the collector, so it reaches exactly the hosts that user can connect to. The first manager to press Collect now becomes the collector; another manager can take over with Collect as me. Nobody can name another user. Automatic runs stop while the collector does not hold `ai.assets.manage`, and the run list says so.

### AI annotations

After each collection, a model annotates the assets that changed. For each host, Proxmox guest and container it writes:

| Field      | What it is                                                                                           |
| ---------- | ---------------------------------------------------------------------------------------------------- |
| Role       | What it does, in a short phrase: "k3s control plane + etcd", "DNS (AdGuard)".                        |
| Importance | Critical, high, medium or low, by blast radius, with one sentence on who or what depends on it.      |
| System     | The business system or product it belongs to, or nothing when it serves the infrastructure at large. |

Role and the reason are written in the collector's Termix language, falling back like auto-ops reports do: the language the AI tab saved, then English.

#### What the model sees

One compact summary per asset, built the same way every time: Termix name, folder and tags; OS; listening ports with the process (marked when only on loopback); running systemd services without the units every machine has; containers with image, state and published ports; the Kubernetes agent; the Proxmox node and its guests, or the node a host runs on; zone; and its `connects_to` neighbours with ports and processes. A container or guest is listed after the host it runs on and annotated in that host's call, never on its own. External addresses are never sent, only how many a host talks to and on which ports, and there is no environment, command line, uptime or connection count in a summary.

Several hosts go in one call, as many as fit in 40% of what the model's context window leaves for a prompt (at most 24,000 tokens) and as many assets as the reply can hold (at most 40). The window is the one the assistant uses for that model.

#### Only what changed

Each asset keeps a fingerprint, a hash of the summary its last annotation saw. A run sends the assets whose summary hash differs, the ones never annotated, and their neighbours one edge away, each with the rest of its host's unit. A collection where nothing changed sends nothing. Annotate everything again, under Zones and schedule, sends every asset.

#### Relations the model suggests

The model may suggest `depends_on` between assets it knows, from an asset of the call. Each suggestion has to cite something the collector saw, and it is checked before anything is written:

| Evidence       | Holds when                                                                                                        |
| -------------- | ----------------------------------------------------------------------------------------------------------------- |
| `connects_to`  | The dependent asset, or the host it runs on, has a `connects_to` to the other one or its host, on the port given. |
| `port_mapping` | The other asset is a container publishing that port, and the dependent one connects to it on its host.            |
| `runs_on`      | The dependent asset runs on the other one.                                                                        |

A suggestion with an unknown key, an external address, no evidence or evidence that does not hold is rejected, and the model is told why. Accepted ones become `depends_on` edges with source AI. An asset annotated again loses the AI edges the model did not suggest again; edges a user made are never touched.

#### Your edits win

Editing role, importance or system in the asset's panel locks that field: it shows Locked, and annotation runs leave it alone. Unlock hands it back; the value stays until the next run, which picks the asset up and fills it in. Fields the model wrote show AI.

#### When and with what

- After each collection, unless Annotate after each collection is off (Zones and schedule, or Settings, AI Assistant). It is on by default.
- On Annotate now.

One run at a time; one asked for during a run waits. A run uses the collector, and needs the AI assistant on for the server, auto-ops not paused, the collector to hold `ai.assets.manage` and to have turned the assistant on. The model is the provider and model picked under Zones and schedule, by default the one the collector's auto-ops tasks use (their saved choice, else their first enabled provider with a default model). Without one, the run fails and says so.

Every call is counted in the usage view as Asset annotation. A run stops at its token budget (Settings, AI Assistant, 200,000 by default), when auto-ops is paused or when the assistant is turned off; what it wrote by then stays. A failed run tells the collector in Alerts. The run list shows each run's assets, errors and tokens.

### Graph

Graph, next to Table, draws the inventory as a force-directed graph. Each zone is a labelled area; a node's size and shade show its importance, grey when it has none. Containers are folded into their host, which shows how many it holds, until Show containers; external addresses appear with Show external addresses. Edge types can be turned off one by one: `runs_on` solid, `depends_on` with an arrow, `connects_to` dashed. Drag to pan, scroll to zoom.

Click a node for its panel: the annotations (editable for managers, with AI and Locked marks), a summary of its facts, and its edges, each peer one click away.

### Impact

Impact, in a node's panel, shows what fails when that asset does, worked out from the edges alone:

- **Directly** and **Through others**: whatever runs on it or depends on it, and on, transitively. A Proxmox node takes its guests, a guest the containers on it, and each of those what depends on them.
- **Only connect to them**: assets with just a `connects_to` to one of those, one hop. A connection is a hint, not proof.

Each comes with the chain of edges down to the failing asset, and the counts by importance. The graph dims everything else. The search stops at 6 hops and 300 assets per class and says when it did. `GET /plugin-api/ai/assets/{id}/impact` returns the same.

### Permissions

| Permission         | What it allows                                                                                                                                                                     |
| ------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `ai.assets.view`   | See the inventory, zones, relations, annotations, the graph, impact and runs. Admins only by default.                                                                              |
| `ai.assets.manage` | Collect now, Annotate now, edit and unlock annotations, edit zone rules, pin zones, change the schedule and annotation settings, and become the collector. Admins only by default. |

Both also need the AI assistant turned on for the server and the user, like the rest of the AI tab.

### Not yet

Attack surface (exposed entry points, DNAT and reverse proxies, cross-zone paths) comes next, then cloud APIs. Adding or removing `depends_on` edges by hand is not in the UI yet.


## AI assistant {#assistant}

The AI assistant works on all of Termix for you: it reads and changes hosts, credentials, snippets, fleets and alerts, opens views, and, if an admin allows it, runs shell commands on the hosts you pick.

There is one assistant with two views, sharing the same conversations. A run started in one shows in the other.

- Floating: a panel over any page. Press Ctrl+J (Cmd+J on a Mac), or use Floating panel in the AI tab.
- Full screen: AI in the sidebar opens the AI tab.

Changes run without asking you first. Only use it for requests you would trust a person signed in as you with.

### Open it

- Press Ctrl+J on any page, or use Floating panel in the AI tab. Change the key under Settings, Keybindings, Toggle the AI assistant.
- Drag the panel's header to move it and its edges to resize it. The dock button pins it to the right as a full-height drawer that moves the page over, and the expand button opens the AI tab.
- The assistant works on the server. Closing the panel, switching pages, reloading or closing the browser does not stop it, and neither does a dropped connection. Come back to see how it went, or to watch it carry on. One message at a time per conversation.

Pick a provider at the top. With none set up yet, Add provider takes you to Settings, AI Assistant, Providers. Manage models at the bottom of the list opens the same page.

Conversations shows past conversations, with the tokens each has used. Plus starts a new one.

A reply shows in the order it happened: some text, a tool call, more text, the next tool call. When the model thinks before answering, its thinking shows as a collapsed Thinking block above the text it led to; click it to read it. It is never mixed into the answer.

### What it can do

- Manage Termix with the Termix CLI, which ships inside the plugin: list, add, change and delete hosts, credentials, snippets and fleets, list and revoke API keys, read alerts, sessions and the audit log, and call any route with `termix api`. It works as you, with your permissions.
- Open a terminal on a host, a tab, a settings page or a sidebar view.
- With the `ai.ops.use` permission, run shell commands on target hosts. See [run commands on hosts](#run-commands-on-hosts).

It also knows which tab you are on, and the host when that tab is a terminal or file manager.

The CLI cannot open an interactive terminal, log in or out, keep a tunnel running, or read and write files on the Termix server's own disk. It also cannot run `hosts export`, create API keys, or call export routes through `termix api`, because those print decrypted credentials or new tokens, which would be sent to the model provider.

Every CLI call is kept with its arguments, exit code and output, and written to the audit log as `ai_cli_command`. Passwords, keys, tokens and similar values in the arguments are masked.

### Run commands on hosts

With the `ai.ops.use` permission, the assistant can work on many hosts at once: you pick the hosts, describe what you want, and it runs shell commands on them over SSH and reports back per host. Without it, the target picker and chips are not shown, and the assistant cannot run `termix exec`, `termix fleets exec`, `termix snippets run` or call an execute route through `termix api`.

#### Targets

Targets are the hosts the assistant may run commands on.

- In the AI tab, check them on the left: fleets (if the Fleets plugin is on), folders including every folder under them, tags, or hosts one at a time. Search filters every list. Hosts without SSH are not listed.
- In either view, type `@` and part of a name to add a host, fleet, folder or tag. A fleet, folder or tag adds all of its hosts. They show as chips above the input; click the x on a chip to remove it.
- The assistant can also choose targets itself, for example "check disk space on everything tagged prod". The chips and the picker update as it does.

The targets go with every message, and the conversation remembers them. The assistant can still manage Termix with no targets.

#### Commands

- It can list its targets, run a command on some or all of them, several hosts at a time, and read each host's OS, kernel, CPU count, memory and uptime, once per conversation. A host that is not a target is refused.
- Each command shows as a card with the command, how many hosts it ran on and how many succeeded or failed. Hosts appear as they finish, with their exit code, how long it took and the first line of output. Click a host to see its full output.
- Commands run without a terminal, so anything that waits for input fails or times out. Long output keeps its start and end.
- Stop ends the assistant's run and closes any command still running.

Every command on every host is kept with its exit code, duration and output, and written to the audit log. Your own SSH access to each host still applies.

### Context and compaction

A model can only read so much at once, its context window. The header shows how much of it the latest call took, for example `42k / 524k`. A `~` means the number is an estimate. Hover the meter for details.

The window is read from the provider when it reports one. Otherwise it is guessed from the model's name, or set to 128k. To set it yourself, edit the provider under Settings, AI Assistant, Providers and use Context window per model.

When a conversation gets close to the window, the assistant makes room on its own. It first shortens older tool results, then summarises the earlier part of the conversation if that is not enough. A "Context compacted" line marks the spot, and the conversation carries on from the summary after a reload. The compact button in the header does the same on request.

### Usage

Every model call is counted: the assistant, the terminal assistant and compaction. The chart button in the header shows today's tokens; click it for the usage view, which is also under Settings, AI Assistant, Token usage. It shows today, the last 7 and 30 days, tokens per day, per model and per feature. Someone with `ai.usage.view_all`, admins by default, can switch to all users and see a breakdown per user.

Tokens come from the provider's own counts. When a provider reports none, they are estimated and marked as such.

The dashboard can show an AI token usage card with today's and the last 30 days' tokens, your own, or the whole server's if you can see everyone's.

### Limits

The assistant keeps going until it is done or you press Stop; there is no step limit. It does stop on its own when it calls the same tool with the same arguments and gets the same result five times in a row, since it is then going nowhere.

An admin can change how many hosts run at once, the command timeout and how much output is kept per host, under Settings, AI Assistant. The assistant can ask for a longer timeout on one command, up to 600 seconds.

### Who can use it

Anyone with the `ai.use` permission, once an admin has turned the assistant on. Opening it turns it on for you. Running commands on hosts also needs `ai.ops.use`, which only admins have at first. Seeing every user's token usage needs `ai.usage.view_all`, also admins only at first.


## Auto-ops {#auto-ops}

Auto-ops lets the assistant work when nobody is at the keyboard. An automation from the Automations plugin starts it, on a schedule, when a metric crosses a threshold, when a host goes down, or on any other trigger. The assistant follows a runbook, looks into the hosts and writes a report. It can also propose a fix, which runs only after someone approves it.

It needs the Automations plugin, the `ai.ops.use` permission and a provider. Admins have `ai.ops.use` by default.

### Get started

1. Open AI from the sidebar and switch to Auto-ops at the top.
2. Optionally pick the provider and model your tasks use. Left as they are, tasks use your default provider and model.
3. Under Presets, press Enable on a preset, check the hosts, trigger, what the assistant may do and the time limit, and press Enable again.

This creates an automation you can change further in Automations. You can also add an Ask AI step to any automation yourself.

### What it may do

| Level          | What the assistant does                                                                                 |
| -------------- | ------------------------------------------------------------------------------------------------------- |
| Report only    | Runs read-only commands and writes a report. It changes nothing.                                        |
| Propose a plan | Looks into it the same way, then proposes exact commands per host. Nothing runs until someone approves. |

While it looks into a problem, the assistant can only run commands from a fixed list of read-only ones, like `df`, `free`, `systemctl status`, `journalctl` and `docker ps`. Anything else is refused, and so are commands that would print secrets or never finish.

On Termix 26.10.2 and later it can also read Termix itself through the CLI, signed in as the task's owner. Only read-only commands run there too.

### Presets

| Preset                    | When                                          | Level          |
| ------------------------- | --------------------------------------------- | -------------- |
| Daily patrol              | Every day at 09:00                            | Report only    |
| Disk space cleanup        | A disk at 85% or more for 5 minutes           | Propose a plan |
| Host down triage          | A host goes offline                           | Report only    |
| Service failure           | A health check starts failing                 | Propose a plan |
| Container anomaly         | A container exits or turns unhealthy          | Propose a plan |
| CPU overload              | CPU at 95% or more for 15 minutes             | Report only    |
| Memory overload           | Memory at 95% or more for 10 minutes          | Report only    |
| Weekly security updates   | Mondays at 09:30                              | Report only    |
| Weekly certificate expiry | Mondays at 09:45                              | Report only    |
| Failing drive             | Storage Health finds a drive or array problem | Report only    |

The enable form shows each preset's runbook. Change it there, and press Save as preset to keep it as your own. Turn on Share when saved as a preset to offer it to everyone who may use auto-ops.

When a newer version of a preset ships, its card shows Update available. Your automation is not changed; enable the preset again to get the new version.

### Tasks and reports

Every run is listed under Tasks with its status, severity, summary, how long it took and the tokens it used. Open one to read its report. Open in assistant shows the whole run as a conversation, where you can ask follow-up questions.

You get an alert when a report is ready, a plan is waiting, a plan has run or a task failed. Test runs from the Automations editor never send alerts and are always report only.

### Approving a plan

Plans waiting for a decision are under Approvals. Each host shows its commands, why, the risk, how to roll back and how to check the result.

- The automation's owner, or anyone with `ai.ops.use` who can reach every host in the plan, can approve or reject it.
- Approve and run runs each command exactly as shown, in order. A host stops at its first failed command. The result is added to the task's report.
- A plan nobody decides on expires after 24 hours.

### Limits

An admin sets these under Settings, AI Assistant.

| Setting                          | Default   | What it does                                                   |
| -------------------------------- | --------- | -------------------------------------------------------------- |
| Pause AI auto-ops                | Off       | Stops every running task and plan and skips new ones.          |
| AI tasks per automation per hour | 6         | More triggers in the same hour are skipped.                    |
| Token budget per AI task         | 200,000   | A task that reaches it stops and reports what it found.        |
| Daily AI token budget per user   | 2,000,000 | Counted per UTC day across all AI use. After that, tasks stop. |

A trigger is also skipped while a task for the same automation and host is still running or waiting for approval. Every command a task runs is in the audit log.


## internet exposure {#internet-exposure}

## Internet exposure inventory

The Assets view includes **Internet entries**: a read-only inventory of listener bindings and configured forwarding, proxy and tunnel relationships. A public address, an open local socket or a complete configuration association is not proof of internet reachability. This release performs no external probes, cloud API discovery, vulnerability exploitation or network changes.

### Collection and supported formats

Collection follows the existing asset collector identity, host permissions, schedule and manual collection action. Basic metadata collection uses fixed POSIX shell commands and is independent of Python: `ss` (or BusyBox `netstat`), narrowly formatted `docker ps`, `nft -j`, `iptables -S`, and a field-filtered `uci show firewall`. These outputs are parsed and projected immediately in server memory; raw command output is never persisted, logged, notified or sent to a model. Firewall metadata can contain arbitrary comments, so it is not considered inherently secret-free; comments and unknown fields are discarded by the server projection. UCI removes non-routing fields on the host.

Credential-bearing configuration projection runs on the host under Python 3. It discards headers, authentication material and credential references before crossing SSH. Without Python only those adapters are unavailable; the basic collectors still run. Fixed read-only commands are invoked without shell interpolation of discovered arguments. No container is started, no privilege is escalated, and no package is installed.

| Adapter       | Supported evidence                                                                                                          | Unresolved cases                                                                                                                                                               |
| ------------- | --------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `listen`      | TCP/UDP bindings from `ss -H -tuln`; IPv4 and IPv6 are separate                                                             | Wildcards without current interface evidence; service identity and external reachability                                                                                       |
| `docker`      | Explicit scalar published ports from `docker ps`                                                                            | Port ranges and container destination IPs remain incomplete                                                                                                                    |
| `nft`         | Scalar DNAT rules with equality destination-port matches, optional source CIDR                                              | Dynamic maps, ranges, chain/filter acceptance and rule reachability                                                                                                            |
| `iptables`    | Simple IPv4 DNAT rules from the NAT table with explicit TCP/UDP port and destination                                        | Negation, ranges, custom jumps and filter acceptance                                                                                                                           |
| `uci`         | Enabled OpenWrt `redirect` objects with scalar source/destination ports                                                     | Configured rules are not evidence that the runtime firewall accepted them                                                                                                      |
| `nginx`       | Static server/listen/location/proxy_pass relationships, declared TLS listeners                                              | Dynamic upstreams, Unix sockets, rewrite effects and access policy                                                                                                             |
| `ingress`     | Kubernetes v1 Ingress HTTP rules with numeric backend ports and declared TLS hosts                                          | Named ports, default backends, controller realization, DNS and access policy                                                                                                   |
| `tailscale`   | Web proxy handlers explicitly enabled in `AllowFunnel`                                                                      | Serve alone is not public; foreground/TCP configurations are incomplete                                                                                                        |
| `frp`         | TCP/UDP proxies in `/etc/frp/frpc.toml`                                                                                     | Uses `tomllib` where available, with a conservative scalar TOML fallback on older Python; includes and plugins are incomplete; server binding and runtime state are unverified |
| `cloudflared` | Static ingress hostname/service rules in `/etc/cloudflared/config.yml`, `.yaml`, or `/usr/local/etc/cloudflared/config.yml` | Uses PyYAML where available, with a conservative scalar ingress fallback; remotely managed tunnels, DNS, edge TLS/access policy and runtime state are unverified               |

frp parsing follows its [configuration format](https://gofrp.org/en/docs/features/common/configure/) and [TCP/UDP proxy fields](https://gofrp.org/en/docs/features/tcp-udp/). Cloudflared projection follows the [locally managed tunnel configuration format](https://developers.cloudflare.com/tunnel/features/locally-managed-tunnels/configuration-file/). frp/cloudflared configuration locations are also discovered from the running executable's `--config`/`-c` argument through `/proc`; other arguments (including tokens) never leave the host. Relative paths resolve against that process's working directory. Only regular files are read, with at most 16 paths per adapter. Credential files and frp include files are not followed. Legacy frp INI, complex fallback TOML/YAML syntax, cloud-managed tunnel configuration, WireGuard routing and arbitrary socat process command lines are not covered.

Host Caddy collection first uses a fixed loopback [`GET /config/`](https://caddyserver.com/docs/api#get-configpath) on port 2019 (IPv4, then IPv6). The HTTP client ignores proxy settings, does not resolve external names or follow redirects, limits each attempt to two seconds and the response to two million bytes, and projects only routing evidence inside the host process. Runtime DNS API tokens and other credentials never cross SSH. This avoids needing systemd environment variables to adapt the Caddyfile. Entries carry an explicit runtime-config provenance constraint. Custom admin addresses and Unix sockets are not queried.

If the local admin interface is unavailable or invalid, Caddy HTTP reverse proxies fall back to native JSON or [`caddy adapt --config ... --adapter caddyfile`](https://caddyserver.com/docs/command-line), without `--validate`, reload, mutating API calls or configuration writes. Custom paths use the running Caddy process's config argument. Dynamic upstreams, effective access policies, automatic TLS realization and non-HTTP apps remain unverified.

`container_proxy` inspects up to 32 running Docker containers using only command identity, network mode and port bindings. Recognized nginx/Caddy processes use fixed `docker exec` read commands. Published ports are projected onto host bindings; unpublished ports retain a synthetic container endpoint. Host networking is explicit; other container loopback backends never link to host loopback. CRI-only workloads, unusual wrapper entrypoints and container-managed cloudflared configurations are not covered by this adapter.

A host takes at most two SSH sessions per collection. The first runs the five portable sources and checks for `python3`, each source in its own section with a five-second limit (where `timeout` exists), a two-million-byte output limit and its own exit status; it stays small enough for dropbear, which refuses exec commands over about 9000 bytes. The second runs the secure Python projection, only where `python3` exists, with a sixty-second limit and a fifty-second subprocess budget. A source whose tool is missing (exit 127) is `unsupported`, as are the Python sources when `python3` is missing; other failures, and a section cut short, remain `failed`. No more than four hosts run concurrently. Each source keeps at most 300 projected records. Missing Python, unavailable tools/libraries, denied access, failure, invalid data, truncation and incomplete parsing are coverage gaps, not evidence that there are no entries. No software is installed automatically and privileges are never escalated.

### Evidence and paths

The new `exposure_observations`, `exposure_entries` and `exposure_changes` tables store immutable observations, current entries, and a durable change/notification outbox. Migrations are supplied for SQLite, PostgreSQL and MySQL. Snapshot updates and change events commit in one transaction.

Each source object has one stable rule identity per owner and host. Wildcards collect same-family observed interface bindings into a `bindings` list instead of producing a row per interface. `reachedVia` is not used to guess a NAT mapping. Private/local listeners stay visible as backend evidence. Every entry displays its binding scope and **external reachability: not tested**.

Paths follow exact explicit endpoint mappings, never `depends_on` or established connections. Localhost endpoints are scoped to their source host. Unresolved names, ambiguous endpoints, stale evidence, cycles and paths exceeding eight hops remain incomplete. Constraints, route hostname/path conditions and observation IDs remain attached to each hop. Proxy routes at one endpoint form conditional branches, including multiple upstreams for the same route. A listener at that endpoint supports the forwarding evidence instead of creating a competing route. Hop endpoints show the explicit matched binding. Expansion stops at a second ambiguous branch selection rather than inventing a Cartesian product of possible HTTP requests. Each entry is limited to 128 paths and eight hops, with truncation explicit. Complete configuration association does not imply firewall acceptance or exploitability.

A complete successful source collection is required before an old entry can be marked no longer observed. Failed collections preserve old entries as stale. Partial collections keep successfully parsed records fresh and mark only missing previous records stale; an incomplete snapshot never proves disappearance. Unsupported rules have bounded per-rule coverage issues. Unknown wildcard address families remain explicit record constraints, and Docker interface negation is represented rather than failing the source. Evidence older than 48 hours is also shown as stale. The first snapshot is a baseline; notices are grouped per collection/owner and retried using a stable batch deduplication key.

### Review, permissions and interpretation

`assets.view` is required to read entries. Every response, historical change and notice is additionally filtered by current connection access to the source and known target hosts. A path involving a hidden host is omitted rather than leaking its address through a partial diagram. Counts and pagination are calculated after this filtering. Permission revocation affects already stored evidence as well.

`assets.manage` is required to set or unlock a review priority and request AI interpretation. Rule priorities are review hints, not vulnerability verdicts. A user override is preserved by subsequent collection. AI interpretation is an optional single bounded call with no tools, no execution capabilities and only the selected authorized evidence. Its output is labeled separately, is not persisted as a fact, and cannot update an entry's priority or verification state. Access and evidence are checked again before the interpretation is returned.

The UI defaults to **Internet entry candidates**: observed public bindings, OpenWrt DNAT with the explicit `wan` source-zone hint, and configured cloudflared/Funnel public tunnels. WAN is a configuration hint, not proof of a routable address or firewall acceptance. Hostnames alone and Kubernetes Ingress alone do not establish public exposure. Loopback/internal/bridge evidence is available under **All evidence**, and unknown bindings have a separate view; these records are not deleted. Counts and search include authorized grouped bindings and route branches. High-priority entries sort first.

High review priority applies to internet candidates exposing sensitive entry/backend service ports (including SSH, PostgreSQL, DNS and management services), or a critical asset. Known internal-only evidence is low; unknown exposure stays medium. Every priority has an explanation, and none is a vulnerability verdict. Manual choices are preserved. The UI offers address, zone, source, priority and freshness filters, paginated entries, evidence details and recent changes. A failed refresh clears previously displayed data rather than leaving inaccessible rows visible. Notifications contain only counts and a link to the authorized view.

History retention defaults to 90 days and is configurable from 7 to 365 days in the plugin admin settings. Pending notices, the latest coverage record per source and observations referenced by current entries are retained. Existing asset collection times are interpreted in UTC; this feature does not silently change the scheduler's timezone.

### Validation and rollout

Seven anonymized audit snapshots reconstruct 193 listener records for parser replay (not a new live-host acceptance). A shell test runs OpenWrt collection with no Python on PATH. Dependency-free fallbacks, Caddy nested routes and container port projection have dedicated fixtures. Fixture tests exercise parser projections, credential exclusion, partial results, exact paths, loopback isolation, transactional rollback, change deduplication, manual priority locks, permission revocation, notification retry and the UI's uncertainty labels. Provider interpretation tests use a mocked model and account for the usage supplied by it.

Database migration tests exercise SQLite; PostgreSQL/MySQL migrations are generated and validated but require their own runtime acceptance. Real-host output, host Python/library availability and externally observed reachability have not been validated by these local tests. Deploying this branch and collecting authorized host samples is a separate rollout step.

Kube-proxy DNAT records inherit the original port/address only through explicit `KUBE-*` chain jumps from a matching TCP/UDP port rule. Multiple backends remain separate conditional candidates, with load-balancing and chain acceptance unverified. Missing parents and negated entry conditions remain coverage gaps; cycles, more than 16 hops, 10,000 traversal steps or 300 expanded bindings prevent a complete snapshot. Backend ports are never substituted for unknown original ports.

### Compatibility and inventory replay

Legacy interface-expanded rows are grouped on read, so deployment does not require waiting for a full collection. The next write replaces only that owner/host/source's current rows inside the existing snapshot transaction; immutable observations and historical changes remain intact. Equivalent regrouping does not generate add/remove events. First-seen times and manual overrides survive; if old bindings have conflicting manual overrides, the highest manual priority wins. Partial snapshots retain missing binding evidence as stale and pin its observation IDs for retention. No new schema migration is required.

AI interpretation stays within the existing input budget; oversized inventories select a bounded subset of paths and report omitted path/binding counts explicitly. Authorization and current evidence are checked before returning an interpretation.

`scripts/replay-exposure.ts` reads a local export and prints only aggregate diagnostics. It does not connect to any host. Replaying the supplied 11,025-row export yielded 2,098 grouped rules and 42 internet candidates (17 high, 25 medium); Caddy collapsed from 456 rows to 76 routes. WAN TCP/443 linked to 69 conditional branches, while UDP/443 remained partial without matching proxy evidence. These are offline replay results, not a new production acceptance.


## Reference {#reference}

### Settings

#### Admin

Set by an admin in **Settings**, under the plugin's name. It applies to everyone.

| Setting | Type | Default | What it does |
| --- | --- | --- | --- |
| AI assistant | boolean | `false` | Let users turn on the AI assistant. While this is off, the assistant is hidden and blocked for everyone. |
| Allowed private AI hosts | textarea | `"localhost\n127.0.0.1\n::1\nhost.docker.internal"` | Hosts on your private network that users may point a provider at, such as a self-hosted Ollama. Put one host on each line. |
| AI assistant parallel hosts | number | `8` | How many hosts an assistant command runs on at the same time. |
| AI assistant command timeout (seconds) | number | `120` | How long a command may run on a host before it is stopped. The assistant can ask for up to 600. |
| AI assistant output per host (characters) | number | `4000` | How much of each host's output is kept. Longer output keeps its start and end. |
| Pause AI auto-ops | boolean | `false` | Stops every AI task and approved plan that is running and refuses new ones, until turned off again. |
| AI tasks per automation per hour | number | `6` | More triggers in the same hour are skipped. |
| Token budget per AI task | number | `200000` | A task that uses this many tokens is stopped and reports what it found. |
| Daily AI token budget per user | number | `2000000` | Once a user has used this many tokens today (UTC), their AI tasks are skipped or stopped. |
| Collect the asset inventory daily | boolean | `true` | Reads every host the collector can connect to once a day with one read-only script. |
| Asset collection time (UTC) | string | `"03:00"` | HH:MM, for example 03:00. |
| Annotate assets after each collection | boolean | `true` | A model writes each changed asset's role, importance and business system, and the dependencies the facts show. |
| Token budget per asset annotation run | number | `200000` | A run stops once its model calls have used this many tokens; what it wrote stays. |
| Exposure history retention (days) | number | `90` | Keeps pending notices and evidence referenced by current entries regardless of age. |

#### User

Each person sets these for themselves in **Settings**.

| Setting | Type | Default | What it does |
| --- | --- | --- | --- |
| Enable the AI assistant | boolean | `false` | Let the assistant read your setup and suggest changes for you to approve. |
| Allow read-only diagnostic commands | boolean | `false` | The assistant may run a short list of safe commands like df and uptime without asking each time. Anything that changes a server is always proposed first. |
| Open the assistant panel with a terminal | boolean | `false` | Show the assistant panel when a terminal opens on a host that has it. |
| Assistant panel side | select | `"right"` | Where the panel sits next to the terminal. |
| Assistant panel size | number | `400` | Width, or height at the bottom, in pixels. |
| Assistant panel edge button | boolean | `true` | Show a small button on the terminal edge to open the panel. |

#### Host

Set per host in the host editor, on the plugin's tab. Host defaults can set them for many hosts at once.

| Setting | Type | Default | What it does |
| --- | --- | --- | --- |
| Enable AI Assistant | boolean | `false` | Allow the AI assistant to help in this host's terminal. Off by default, and still needs AI enabled for your account. |
| Panel beside the terminal | boolean | `true` | Offer a assistant panel next to this host's SSH terminal. |

### Permissions

Give these to roles in **Settings**, **Roles**.

| Permission | Who has it at first | What it allows |
| --- | --- | --- |
| `ai.use` | user | Open the assistant and ask it things. |
| `ai.manage_providers` | user | Add, edit and remove the AI providers and their API keys. |
| `ai.apply_proposals` | user | Let the assistant carry out the changes it suggests. |
| `ai.services.use` | user |  |
| `ai.secrets.share` | user |  |
| `ai.agents` | admin | Start coding agents on SSH hosts using configured AI providers. Agents can execute commands and change files as the SSH user. |
| `ai.ops.use` | admin | Let the assistant run any shell command on the hosts you select. Admins only by default. |
| `ai.usage.view_all` | admin | See the tokens every user's AI calls used, not only your own. Admins only by default. |
| `ai.assets.view` | admin | See the collected hosts, guests, containers, zones and connections. Admins only by default. |
| `ai.assets.manage` | admin | Start collections, edit zone rules, pin zones and change the schedule. Collection reads hosts read-only. Admins only by default. |

### Capabilities

What the plugin's code is allowed to do. Termix shows this list before you install it. See [capabilities](/develop/reference/capabilities) for all of them.

| Capability | Risk | What it means |
| --- | --- | --- |
| `ssh:connect` | High | Run commands on your servers. Any command, on hosts you connect it to, with your access. |
| `users:impersonate` | High | Act as other users. Runs background work with another user's access, such as scheduled jobs. Every use is written to the audit log. |
| `process:spawn` | High | Run programs on this machine. Programs run on the Termix server itself, not on your hosts. |
| `operations:invoke` | High | Run other plugins' actions. Acts for the signed-in user on the actions its manifest lists. Approval rules still apply. |
| `network:sockets` | High | Open its own network connections. It can listen on ports and connect to any address directly, without Termix checking each connection. |
| `hosts:write` | Medium | Create and change hosts. It can add hosts and edit the ones you already have. |
| `credentials:use` | Medium | Connect to your servers. It cannot see your passwords or keys. |
| `network:outbound` | Medium | Reach the internet. It can send requests to outside services. |
| `notify:send` | Medium | Send alerts. To you or other users, and through the channels they set up. |
| `network:serve` | Medium | Accept connections. It opens a port on the Termix server. |
| `users:read` | Medium | See usernames and roles. Never password hashes, never two factor state. |
| `events:core` | Medium | Watch everything happening. Including activity from other users, not just yours. |
| `hosts:read` | Low | See your host list. Names and addresses for hosts you can already see. |
| `db:own` | Low | Store its own data. Kept in its own tables, separate from other plugins. |
| `secrets:own` | Low | Store its own secrets. Encrypted by Termix. The plugin never holds the key. |
| `ui:surface` | Low | Add its own screens. Tabs, panels and settings you can hide later. |
| `files:own` | Low | Store its own files. In its own folder on disk, separate from other plugins. |

### Works with other plugins

Works better with: [workspaces](/plugins/workspaces) ^1.0.0, [network-topology](/plugins/network-topology) ^1.0.0, [snippets](/guide/snippets) ^1.0.0, [fleets](/plugins/fleets) ^1.0.0, [ssh-terminal](/guide/terminal) ^1.0.0, [automations](/plugins/automations) ^1.0.0, [homepage](/guide/dashboard) ^1.0.0.

### Services

Services are how plugins call each other. Plugin authors can use these.

| Provides | Version | Permission |
| --- | --- | --- |
| `ai.tasks` | 1.0.0 | `ai.ops.use` |

| Uses | Version | Optional |
| --- | --- | --- |
| `workspaces.saved` | ^1.0.0 | yes |
| `network-topology.graph` | ^1.0.0 | yes |
| `snippets.access` | ^1.0.0 | yes |
| `fleets.access` | ^1.0.0 | yes |
| `terminal.history` | ^1.0.0 | yes |
| `automations.access` | ^1.0.0 | yes |
| `homepage.items` | ^1.0.0 | yes |

### API

The plugin's HTTP routes are in the [API reference](/api/ai/ai-assistant-api).

### Platforms

Linux, Windows, macOS


## Changelog {#changelog}

### 1.4.6

#### Fixed

- Exposure history cleanup runs when AI starts so daily restarts do not skip it

### 1.4.5

#### Changed

- The assistant's Termix CLI is 1.4.0

#### Fixed

- Updated minimatch, glob and the plugin SDK for security advisories

### 1.4.4

#### Fixed

- The assistant's Termix CLI is 1.3.2, so running commands works on Windows hosts

### 1.4.3

#### Fixed

- With the assistant on, the tabs and other plugins no longer disappear on Termix 26.11.2. The docked assistant now sits over the page instead of pushing it over
- The AI tab no longer closes right after it opens, such as from the mobile app, before the AI settings have loaded

### 1.4.2

#### Fixed

- The bundled Termix CLI is 1.3.1, which drops an old zod with a known security problem

### 1.4.1

#### Changed

- Runs in its own process with only the access it needs (plugin API 2, needs Termix 26.11.2)
- The assistant beside a terminal fills the box the terminal gives it, so it shows in the right place when it draws in its own frame (needs Termix 26.11.2)
- Form fields use the same background as the rest of Termix

#### Fixed

- Save as preset button now matches the Save button size
- Termix CLI tool calls now work in the desktop app, where they run in a worker thread

### 1.4.0

#### Added

- The assistant can find and run actions other plugins offer, such as restarting a container or service or waking a machine. Changes wait for your approval in Operations by default
- Read only commands for drive and array health: smartctl, nvme, mdadm, btrfs, lvs, vgs and pvs
- A Failing drive task preset: when Storage Health finds a failing or worn drive or a degraded pool or array, the assistant reads SMART and array state and reports what to do
- A homepage widget with recent auto-ops tasks and plans waiting for approval

#### Changed

- Needs Termix 26.11.1 or newer
- Toolbars, loading screens, back buttons and Save bars match the rest of Termix

#### Fixed

- Buttons next to fields in the assets and exposure settings are as tall as the fields

### 1.3.1

#### Fixed

- The assistant no longer offers to open the SSH Tools panel, which Plugin SSH Terminal 1.3.0 removes

### 1.3.0

#### Added

- The assistant starts on the model you used last
- Advanced settings for OpenAI and OpenAI compatible providers: endpoint (Auto, Responses API or Chat Completions), reasoning effort, reasoning summary, verbosity, max output tokens and temperature. Left on Default, nothing extra is sent

#### Changed

- The terminal assistant lives in the panel bar beside the SSH terminal on Termix 26.10.3 and later, so it can be resized, moved to a side or the bottom, and ordered with the other panels
- Panel beside the terminal host setting and panel settings for where it opens and how big it is
- OpenAI providers on api.openai.com use the Responses API, so reasoning models such as GPT-5.6 and GPT-6 keep their reasoning while calling tools. OpenAI compatible providers and custom base URLs still use Chat Completions
- The Thinking block shows markdown, and images in model text are never loaded

#### Fixed

- OpenAI models that refuse tools with their default reasoning now work, by asking again with reasoning off

### 1.2.1

#### Fixed

- The AI Agents button no longer shows on hosts where the AI assistant is turned off

### 1.2.0

#### Added

- Asset inventory: an Assets view in the AI tab lists hosts, Proxmox guests, containers and the external addresses they talk to, collected daily, on host changes or on request by one read-only script per host; zones come from built-in and your own CIDR rules, hosts in more than one zone are marked, and the new `ai.assets.view` and `ai.assets.manage` permissions are admins only by default
- Asset annotations: after each collection a model writes each changed asset's role, importance (with who depends on it) and business system in the collector's language, a host and its containers in one call and several hosts per call; only assets whose summary changed and their neighbours are sent, never external addresses, environments or command lines
- The model can suggest `depends_on` relations, kept only when they cite a connection, a container port or a `runs_on` the collector saw
- Edit role, importance and system yourself to lock them against later runs, and unlock them to hand them back; the table shows each with an AI or Locked mark
- A Graph view of the inventory, grouped by zone and sized by importance, with containers folded into their host and edge type filters; a node's panel shows its annotations, facts and edges
- Impact analysis: what fails with an asset, through `runs_on` and `depends_on` and, weaker, `connects_to`, with the path to each and counts by importance, highlighted on the graph
- Annotation runs are recorded with their tokens, counted as Asset annotation usage, stop at their own token budget and when auto-ops is paused, and use a provider and model you can pick for assets, by default the collector's auto-ops choice
- Internet entries in the Assets view: a read-only list, for hosts you manage, of services that may be reachable from the internet, found from listening ports, Docker published ports, port forwards and reverse proxies or tunnels. Each entry shows its evidence path and a review priority with the reasons, nothing is probed from outside

### 1.1.0

#### Added

- One AI assistant with two views that share their conversations: a floating panel on every page, opened with Ctrl+J or from the AI tab, and the full-screen AI tab
- The assistant manages Termix through the Termix CLI, which ships inside the plugin and runs as the signed-in user, and can open terminals, tabs, settings and sidebar views
- With the new `ai.ops.use` permission (admins only by default), the assistant runs shell commands on target hosts in parallel, with live results per host; pick targets by fleet, folder, tag or host, type `@` to add them, or let the assistant choose
- Every command on a host and every Termix CLI call is recorded and written to the audit log, with secret arguments masked
- Admin settings for the assistant's parallel hosts, command timeout and output kept per host
- Pick up past conversations from Conversations, with the tokens each has used
- The assistant shows its replies in the order they happened, text and tool calls interleaved, with the model's thinking in a collapsed Thinking block of its own
- A context meter in the assistant's header, with the window read from the provider: `max_model_len` and the other fields of OpenAI-compatible model lists (vLLM, OpenRouter, Groq and more), Ollama's `num_ctx` and trained length, Gemini's and Anthropic's model limits; a guess from the model name only when the provider says nothing, marked with `~`
- A context window override per model in the provider settings, which list each model's window and where it came from, with Refresh to ask the provider again
- The assistant loads Ollama models with the conversation's window as `num_ctx`, and uses prompt caching on Anthropic
- Automatic compaction: as a conversation nears what the context window leaves after the reply's tokens, older tool results are trimmed and then the earlier part is summarised, marked with "Context compacted"; a header button compacts on request
- Token usage for every AI call, with a usage view in the assistant and in settings, a dashboard card, and every user's usage for those with the new `ai.usage.view_all` permission (admins only by default)
- Auto-ops: the `ai.tasks` service lets an automation start the assistant unattended, to investigate read-only and report, or to propose a plan per host that runs verbatim only after the owner or someone with `ai.ops.use` approves it; plans expire after 24 hours
- An Auto-ops view in the AI tab with tasks and their reports, plans waiting for approval with live progress, and presets for a daily patrol, disk space cleanup and host down triage that become automations in one step; save your own presets, privately or shared
- More auto-ops presets: service failure and container anomaly (propose a single restart or start for approval), CPU and memory overload, weekly security updates and weekly certificate expiry (report only); the enable form lets you pick the container event
- Auto-ops guardrails under Settings, AI Assistant: Pause AI auto-ops, AI tasks per automation per hour, a token budget per task and a daily token budget per user; duplicate triggers for a host with an open task are skipped
- Alerts when an auto-ops report is ready, a plan waits for approval, a plan has run or a task failed, linking to the AI tab
- The read-only command list also allows `docker system df`, `find` without writing actions, `ping -c`, `nc -z`, `qm` and `pct` status and list, `timedatectl`, `openssl x509 -noout`, update checks and reboot checks
- The read-only command list also allows `docker inspect` with a `--format` limited to a container's state, memory limits and restart policy, `dnf` and `yum` `updateinfo summary` and `list`, `needs-restarting -r`, and reading `/var/run/reboot-required.pkgs`
- The read-only command list also allows `kubectl` and `k3s kubectl` `get`, `describe`, `top`, `logs --tail`, `events`, `version`, `cluster-info`, `api-resources` and `auth can-i`, without secrets and with full objects only for kinds that hold no pod template or data; `crictl` `ps`, `pods`, `images`, `stats`, `version` and `logs --tail`; `nvidia-smi` queries and `topo -m`; `zpool status`, `list` and `iostat` with a count, `zfs list` and `zfs get` of native properties; `pvesm status` and `list`, `pvecm status` and `nodes`, `pveversion`, `pvesh get` of listed status, task, storage and log paths; and `systemctl list-timers`
- The daily patrol and overload presets (version 2) no longer take an LXC container's load for its own when lxcfs passes through the hypervisor's, and `systemd-detect-virt` is on the read-only list
- With Termix 26.10.2+ auto-ops tasks can read Termix through the Termix CLI as the task's owner, limited to read-only commands, with a five-minute session per call that is never stored; plans still hold only shell commands
- With Termix 26.10.2+ auto-ops reports are written in the owner's Termix language, falling back to the language the AI tab saved, then English; the plugin now asks for `users:read` for this, which an admin approves on update
- Assistant runs go on on the server: closing the panel, switching pages, reloading, closing the browser or losing the connection no longer stops them, and coming back shows the conversation with the run continuing live; only Stop ends a run early
- Manage models at the bottom of the assistant's provider list opens the provider settings
- With Termix 26.10.2+ the assistant docked on the right moves the page over instead of covering it

#### Changed

- The plugin name and description show in your language
- AI in the sidebar now opens the assistant full screen, replacing the old chat; the terminal assistant still proposes changes for you to approve
- Without `ai.ops.use`, the assistant has no target hosts and cannot run commands on hosts through the CLI, including `exec`, `fleets exec`, `snippets run` and execute routes
- The assistant has no step limit any more and runs until it is done or stopped; it only stops itself when it repeats the same call with the same result five times
- A tool result sent back to the model is capped at 12,000 characters, keeping its start and end

#### Fixed

- Change proposals showed a host id instead of the host name
- Anthropic providers failed every chat with "signal: Extra inputs are not permitted"
- Thinking from reasoning models, sent as `reasoning_content`, `<think>` tags, Gemini thought parts or Ollama's thinking field, no longer runs into the answer
- Read-only commands no longer allow `journalctl --vacuum-*` and `--rotate`, `ip` changes such as `ip link set`, `date -s` or setting the hostname
- Read-only `docker logs` needs `--tail` (up to 1000 lines) and cannot follow, and `docker stats` needs `--no-stream`, so neither runs until the command times out

### 1.0.1

#### Changed

- Translated into every supported language

### 1.0.0

#### Added

- First release
- Ask about your hosts, snippets, fleets, alerts, automations and more, or about one host right from its terminal
- Proposes changes instead of making them, and nothing runs until you approve it
- Can run safe read-only commands like `df` and `uptime` if you allow it
- Works with Ollama, Anthropic, OpenAI, Google Gemini and any OpenAI compatible endpoint
- AI Agents: run Pi, OpenCode, Claude Code or Codex on an SSH host using one of your Termix providers, with tool approvals, queued messages, attachments, Git diffs and worktrees
- One-click install of the selected agent and Node.js, and a button to set up SSH loopback forwarding
