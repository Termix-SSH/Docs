---
title: "Ansible"
sidebar_label: "Overview"
sidebar_position: 0
slug: "/ansible"
description: "Run Ansible playbooks and ad-hoc commands from a control host, with an inventory made from your Termix hosts."
hide_title: true
custom_edit_url: null
plugin_id: "ansible"
plugin_version: "1.1.1"
plugin_latest: true
---
Ansible runs playbooks and ad-hoc commands from a control host that you already have in Termix. Termix connects to the control host over SSH and runs `ansible-playbook` and `ansible` there. Your playbooks stay as plain files on that host.

## Set up a host

1. Install `ansible-core` on the host you want as the control node. `pipx install ansible-core` or your package manager both work.
2. Open the host in Manage and turn on the Ansible setting.
3. Set the Project folder. It is `~/ansible` by default and holds your playbooks, roles and `ansible.cfg`.
4. Open the host menu and choose Ansible.

If the hosts you manage use password logins, install `sshpass` on the control host too.

## Playbooks

The Playbooks tab lists the files in the project folder, four folders deep. Files with a `hosts:` line are marked as playbooks. Click a file to edit it, or press Run on a playbook. A playbook is syntax checked on a temporary copy before it is saved, and the old file stays if the check fails.

## Running

Pick where the playbook runs:

- Project inventory: uses `ansible.cfg` or an inventory file you name inside the project.
- Termix hosts: pick hosts in Termix and Ansible gets an inventory made from them. Each host is named after its Termix name. Folders become `folder_` groups, tags become `tag_` groups and every host is in the `termix` group.

You can turn on check mode, diff and run as root, limit the hosts, set tags, add extra variables and raise the output detail. A run keeps going on the control host if you close Termix.

## Logins

For Termix hosts, Termix passes the saved login of each host to Ansible: user, port, password or key, and the Sudo Password for run as root. They are written to a private file in the run folder and removed when the run ends. Hosts with a key that has a passphrase are not supported. A host that has a Jump Host or other special route in Termix must also be reachable from the control host directly.

If you pick the control host itself, Ansible runs against it locally.

## Access

Anyone with access to the control host can see the playbook list and the run list. Reading files, reading run output, starting runs and editing need edit access to the control host. Running on Termix hosts needs edit access to each of them, because a playbook can do anything on a host.

## Runs

Each run keeps its output, command and result under `~/.termix-ansible/runs` on the control host for 30 days. Open a run to see the output while it runs, the recap per host, and to stop it.

## Ad-hoc and facts

Ad-hoc runs one module, like `ansible all -m ping`. Facts runs the `setup` module on the Termix hosts you pick and shows system, kernel, CPUs, memory, address and uptime. The full output is in the run.

## Vault

Set the Vault password file in the host settings to a file on the control host. It is passed to every run with `--vault-password-file`.


## Reference {#reference}

### Settings

#### Host

Set per host in the host editor, on the plugin's tab. Host defaults can set them for many hosts at once.

| Setting | Type | Default | What it does |
| --- | --- | --- | --- |
| Ansible | boolean | `false` | Use this host as an Ansible control host. Ansible must be installed on it. |
| Project folder | string | `"~/ansible"` | The folder on this host with your playbooks, roles and ansible.cfg. |
| Vault password file | string |  | A file on this host with the Ansible Vault password. Leave empty if you do not use Vault. |
| Read only | boolean | `false` | Show playbooks and runs but never edit files or start runs on this host. |
| Alert when a run fails | boolean | `true` | Send an alert when a run on this host ends failed or lost. Checked when run state is read. |

### Permissions

Give these to roles in **Settings**, **Roles**.

| Permission | Who has it at first | What it allows |
| --- | --- | --- |
| `ansible.use` | admin, user | See playbooks and runs on control hosts you can reach. Edit files and run Ansible on hosts you can edit. |

### Actions

Run these from Operations Center, Automations, the CLI (`termix ops`), the phone app or the API. See [actions](/develop/operations).

| Action | Runs on | Risk | Inputs |
| --- | --- | --- | --- |
| `ansible.list-playbooks`<br />List playbooks | A host | Read only |  |
| `ansible.list-runs`<br />List runs | A host | Read only |  |
| `ansible.failed`<br />Failed runs | A host | Read only |  |
| `ansible.run-playbook`<br />Run playbook | A host | Changes | `playbook`, `limit`, `tags`, `check` |

### Capabilities

What the plugin's code is allowed to do. Termix shows this list before you install it. See [capabilities](/develop/reference/capabilities) for all of them.

| Capability | Risk | What it means |
| --- | --- | --- |
| `credentials:read` | Critical | See your passwords and keys. It can read the stored secret for any host you can reach. |
| `ssh:connect` | High | Run commands on your servers. Any command, on hosts you connect it to, with your access. |
| `credentials:use` | Medium | Connect to your servers. It cannot see your passwords or keys. |
| `network:serve` | Medium | Accept connections. It opens a port on the Termix server. |
| `operations:provide` | Medium | Offer actions. Its actions can be run from Automations, the CLI, the phone app and other places, by people allowed to use them. |
| `notify:send` | Medium | Send alerts. To you or other users, and through the channels they set up. |
| `hosts:read` | Low | See your host list. Names and addresses for hosts you can already see. |
| `ui:surface` | Low | Add its own screens. Tabs, panels and settings you can hide later. |
| `kv:own` | Low | Remember small settings. Kept separate from other plugins. |

### API

The plugin's HTTP routes are in the [API reference](/api/ansible/ansible-api).

### Platforms

Linux, Windows, macOS


## Changelog {#changelog}

### 1.1.1

#### Fixed

- Read and create project files on FreeBSD and macOS

### 1.1.0

#### Changed

- Runs in its own process on Termix 26.11.2 and later, with no access to the server beyond what Termix allows it

### 1.0.0

#### Added

- Edit the playbooks and other files in a project folder on a control host
- Run playbooks with check mode, diff, tags, limit and extra variables
- Use Termix hosts, folders and tags as the inventory
- Live run output, a recap per host and a run history
- Run ad-hoc modules on any hosts
- Gather facts from hosts
- Run and list playbooks through Termix actions
