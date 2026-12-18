---
title: "Git"
sidebar_label: "Overview"
sidebar_position: 0
slug: "/git"
description: "See, pull, commit and push git repos on your hosts, and keep them up to date with auto pull."
hide_title: true
custom_edit_url: null
plugin_id: "git"
plugin_version: "1.1.0"
plugin_latest: true
---
Git shows and manages the git repos on a Linux host over SSH. Each host gets its own tab with its repos, changes, branches, history and auto pull.

## Set up a host

1. Open the host in Manage and turn on the Git setting.
2. Open the host menu and choose Git.
3. Press Add repo. Scan the host, type a folder, or clone a repo.

Git runs as the host's login user. It uses that user's SSH keys, credential helpers and git settings, so Termix stores no git passwords or tokens. Git never asks questions: a command that needs a password fails with git's message instead of waiting.

The host needs git installed. Turn on Use sudo in the host settings only for repos that the login user cannot use.

## What you can do

- Repos: see each repo's branch, ahead and behind counts, changed files and last commit.
- Changes: read diffs, stage and unstage files, discard changes and commit.
- Branches: switch, create, merge and delete branches. A merge with conflicts is undone right away.
- History: read the log and open any commit with its patch.
- Stash: stash, apply, pop and drop. See the remotes of the repo.
- Fetch, pull and push from the top of a repo. Pull is fast forward only and push never forces.

Reads need connect access to the host. Changes need edit access. A host set to Read only never changes.

## Adding repos

Scan looks four levels deep in the scan folders. Set the folders in the host settings, separated by commas. The default is the home folder. A repo only shows in Termix after you add it, and Termix only runs git in repos you added.

Removing a repo only forgets it in Termix. Nothing is deleted on the host.

## Auto pull

Open a repo, choose Auto pull, turn it on and set how often it pulls.

- It runs `git fetch` and then a fast forward merge. It never creates a merge commit.
- It skips a repo with uncommitted changes, with no upstream branch, or that has diverged from its upstream.
- It runs as you, with your access. If you lose edit access to the host, it stops pulling.
- The last 20 runs are listed with what happened.
- You get an alert when a repo starts failing and when it works again. A skip is not a failure.

A command after a pull runs in the repo folder when new commits arrived. It needs the Run commands after auto pull permission, which admins have by default. The command runs on every pull that brings new commits, so keep it short and safe to repeat.

## Terminal panel

Open the Git panel from a terminal tab to see the repo of the folder the terminal is in. Turn it off per host with the Panel beside the terminal setting.

## Dashboard and status tiles

The Git repos dashboard card lists repos that are behind, have changes or fail to pull, across your hosts. Operations Center, Automations and the assistant can also read how many repos are behind, dirty or failing, and can fetch, pull, push, switch branch and reset.

## Limits

- Pull is fast forward only. Fix a diverged branch in a terminal.
- Merge conflicts, rebase and force push are not offered. Use a terminal for those.
- Diffs over 300 KB are cut.
- Submodules are not managed.


## Reference {#reference}

### Settings

#### User

Each person sets these for themselves in **Settings**.

| Setting | Type | Default | What it does |
| --- | --- | --- | --- |
| Open the panel with the terminal | boolean | `false` | Show the Git panel when a terminal opens on a host that has it. |
| Panel side | select | `"right"` | Where the panel sits next to the terminal. |
| Panel size | number | `360` | Width of the panel, or its height at the bottom, in pixels. |
| Edge button | boolean | `true` | Show a small button on the terminal edge to open the panel. |

#### Host

Set per host in the host editor, on the plugin's tab. Host defaults can set them for many hosts at once.

| Setting | Type | Default | What it does |
| --- | --- | --- | --- |
| Git | boolean | `false` | Manage git repos on this host from the Git tab. |
| Scan folders | string |  | Folders searched for repos when you scan this host. Separate them with commas. Default is the home folder. |
| Use sudo | boolean | `false` | Run git as root with sudo. Only for repos that the login user cannot use. |
| Read only | boolean | `false` | Show repos but never change them on this host. |
| Panel beside the terminal | boolean | `true` | Offer the Git panel on this host's terminal tabs. |

### Permissions

Give these to roles in **Settings**, **Roles**.

| Permission | Who has it at first | What it allows |
| --- | --- | --- |
| `git.use` | admin, user | See git repos on hosts you can reach, and change them on hosts you can edit. |
| `git.run-commands` | admin | Set a command that runs on the host after an auto pull brings in new commits. |

### Actions

Run these from Operations Center, Automations, the CLI (`termix ops`), the phone app or the API. See [actions](/develop/operations).

| Action | Runs on | Risk | Inputs |
| --- | --- | --- | --- |
| `git.list-repos`<br />List git repos | A host | Read only |  |
| `git.fetch`<br />Fetch a repo | One item on a host | Changes |  |
| `git.pull`<br />Pull a repo | One item on a host | Changes |  |
| `git.push`<br />Push a repo | One item on a host | Changes |  |
| `git.checkout`<br />Switch branch | One item on a host | Changes | `branch` |
| `git.reset-hard`<br />Reset a repo hard | One item on a host | Destructive | `ref` |
| `git.read-behind`<br />Repos behind | A host | Read only |  |
| `git.read-dirty`<br />Repos with changes | A host | Read only |  |
| `git.read-pull-failing`<br />Auto pull failing | A host | Read only |  |

### Capabilities

What the plugin's code is allowed to do. Termix shows this list before you install it. See [capabilities](/develop/reference/capabilities) for all of them.

| Capability | Risk | What it means |
| --- | --- | --- |
| `credentials:read` | Critical | See your passwords and keys. It can read the stored secret for any host you can reach. |
| `ssh:connect` | High | Run commands on your servers. Any command, on hosts you connect it to, with your access. |
| `users:impersonate` | High | Act as other users. Runs background work with another user's access, such as scheduled jobs. Every use is written to the audit log. |
| `credentials:use` | Medium | Connect to your servers. It cannot see your passwords or keys. |
| `network:serve` | Medium | Accept connections. It opens a port on the Termix server. |
| `operations:provide` | Medium | Offer actions. Its actions can be run from Automations, the CLI, the phone app and other places, by people allowed to use them. |
| `notify:send` | Medium | Send alerts. To you or other users, and through the channels they set up. |
| `hosts:read` | Low | See your host list. Names and addresses for hosts you can already see. |
| `ui:surface` | Low | Add its own screens. Tabs, panels and settings you can hide later. |
| `kv:own` | Low | Remember small settings. Kept separate from other plugins. |

### API

The plugin's HTTP routes are in the [API reference](/api/git/git-api).

### Platforms

Linux, Windows, macOS


## Changelog {#changelog}

### 1.1.0

#### Changed

- Runs in its own process on Termix 26.11.2 and later, with no access to the server beyond what Termix allows it
- Its process stops when it has nothing to watch or run, and Termix starts it again when there is work, which saves memory on Termix 26.11.2 and later

### 1.0.0

#### Added

- Add the git repos on a host, or find them with a scan
- Branch, ahead and behind counts, changed files and the last commit for each repo
- Diffs, staging, commits, history and commit details
- Fetch, pull, push, switch, create, merge and delete branches, stash
- Clone a repo onto the host
- Auto pull on a schedule with an optional command after a pull and alerts when it fails
- Uses the keys and git settings of the host's login user, no secrets stored in Termix
- A Git panel beside terminals, a dashboard card and status tiles for Operations Center
- Pull, push, fetch, switch, merge and reset through Termix actions
- Status tiles for repos that are behind, have changes or fail to pull
- Needs Termix 26.11.1 or newer
