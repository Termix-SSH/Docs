---
title: "Cloud Providers"
sidebar_label: "Overview"
sidebar_position: 0
slug: "/cloud-providers"
description: "Add hosts from AWS, Azure, Google Cloud, DigitalOcean, Hetzner and other clouds, and keep them in sync."
hide_title: true
custom_edit_url: null
plugin_id: "cloud-providers"
plugin_version: "1.3.0"
plugin_latest: true
---
Cloud Providers turns the servers in your cloud accounts into Termix hosts. You can import the ones you pick, or sync a whole account on a timer.

## Supported clouds

AWS (EC2 and Lightsail), Microsoft Azure, Google Cloud, DigitalOcean, Hetzner Cloud, Linode (Akamai), Vultr, Oracle Cloud, Scaleway and UpCloud.

## Add an account

1. Open the Cloud tab from the sidebar and press Add account.
2. Pick the provider and give the account a name.
3. Fill in the keys for that cloud (see below). Use read only keys.
4. Choose how hosts are made, then save.
5. Press Test keys on the account to check them.

Keys are stored encrypted on the server and are never shown again. To replace them, edit the account and fill in the fields.

## Keys for each cloud

| Cloud        | What you need                                                                                                                               |
| ------------ | ------------------------------------------------------------------------------------------------------------------------------------------- |
| AWS          | An IAM access key with `ec2:DescribeInstances` and `ec2:DescribeRegions`, or `lightsail:GetInstances`. Leave regions empty for all of them. |
| Azure        | A service principal (tenant ID, client ID, client secret) with the Reader role on the subscription, and the subscription ID.                |
| Google Cloud | A service account JSON key with the Compute Viewer role.                                                                                    |
| DigitalOcean | A personal access token with read access.                                                                                                   |
| Hetzner      | A read only API token from the project.                                                                                                     |
| Linode       | A personal access token with read only access to Linodes.                                                                                   |
| Vultr        | An API key.                                                                                                                                 |
| Oracle Cloud | Tenancy and user OCIDs, the API key fingerprint and private key, and the regions to scan.                                                   |
| Scaleway     | A secret key. Zones are optional.                                                                                                           |
| UpCloud      | A user name and password for an API user.                                                                                                   |

## Import servers

Press Import servers on an account. Termix lists the servers it finds and which are already hosts. Tick the ones you want and press Import. Servers with no address are shown but cannot be chosen.

## Sync

Each account is either Manual or Automatic.

- Manual accounts only change when you press Import servers or Sync now.
- Automatic accounts sync on their own every few minutes. If a sync fails you get an alert.

A sync adds hosts for new servers and follows name and IP changes. Hosts are matched by the cloud's instance ID, so a host keeps its login, tags and settings when its IP changes. Sync never changes the SSH user, login, folder or port of a host after it is made. Tags that start with `cloud:` are managed by the plugin and your own tags are kept.

When a server is gone from the cloud, the account decides what happens to its host:

- Keep the host. This is the default.
- Tag the host as `cloud:missing`.
- Delete the host.

Deleting an account does not delete its hosts.

## On the dashboard

Add the Cloud accounts card in the dashboard's edit mode. It lists each account with when it last synced, or the error when a sync failed, and a Sync now button for users who can manage accounts.

## Logins

New hosts use the account's default SSH user and default login. If the cloud knows the user (Azure and Lightsail do) that is used instead. To use another user for one server, add the tag `termix-user:name` to it in the cloud, or the label `termix-user` with the value `name` where the cloud uses key and value tags.

Hosts are made with the folder set on the account, or a folder named after the account.

## Address

Choose which address is used: public first then private, public only, or private only. Stopped servers often have no public address. The host keeps its last address until the server has one again.


## Reference {#reference}

### Permissions

Give these to roles in **Settings**, **Roles**.

| Permission | Who has it at first | What it allows |
| --- | --- | --- |
| `cloud-providers.view` | admin, user | Open the Cloud tab and see your cloud accounts. |
| `cloud-providers.manage` | admin, user | Add cloud accounts, import instances as hosts and run syncs. |

### Actions

Run these from Operations Center, Automations, the CLI (`termix ops`), the phone app or the API. See [actions](/develop/operations).

| Action | Runs on | Risk | Inputs |
| --- | --- | --- | --- |
| `cloud-providers.list-accounts`<br />List cloud accounts | The server | Read only |  |
| `cloud-providers.sync-account`<br />Sync cloud account | The server | Changes | `account` |

### Capabilities

What the plugin's code is allowed to do. Termix shows this list before you install it. See [capabilities](/develop/reference/capabilities) for all of them.

| Capability | Risk | What it means |
| --- | --- | --- |
| `users:impersonate` | High | Act as other users. Runs background work with another user's access, such as scheduled jobs. Every use is written to the audit log. |
| `network:outbound` | Medium | Reach the internet. It can send requests to outside services. |
| `network:serve` | Medium | Accept connections. It opens a port on the Termix server. |
| `hosts:write` | Medium | Create and change hosts. It can add hosts and edit the ones you already have. |
| `credentials:use` | Medium | Connect to your servers. It cannot see your passwords or keys. |
| `notify:send` | Medium | Send alerts. To you or other users, and through the channels they set up. |
| `operations:provide` | Medium | Offer actions. Its actions can be run from Automations, the CLI, the phone app and other places, by people allowed to use them. |
| `db:own` | Low | Store its own data. Kept in its own tables, separate from other plugins. |
| `secrets:own` | Low | Store its own secrets. Encrypted by Termix. The plugin never holds the key. |
| `ui:surface` | Low | Add its own screens. Tabs, panels and settings you can hide later. |
| `hosts:read` | Low | See your host list. Names and addresses for hosts you can already see. |

### API

The plugin's HTTP routes are in the [API reference](/api/cloud-providers/cloud-providers-api).

### Platforms

Linux, Windows, macOS


## Changelog {#changelog}

### 1.3.0

#### Changed

- Runs in its own process on Termix 26.11.2 and later, with no access to the server beyond what Termix allows it
- Its process stops when it has nothing to watch or run, and Termix starts it again when there is work, which saves memory on Termix 26.11.2 and later

### 1.2.0

#### Added

- Sync a cloud account through Termix actions, so a rule, rollout or the CLI can run it, and see failing syncs as a status tile
- A homepage widget with your cloud accounts and any that fail

#### Changed

- Needs Termix 26.11.1 or newer
- The accounts page and its forms use the Termix page header and tile look
- Toolbars, loading screens, back buttons and Save bars match the rest of Termix

#### Fixed

- Password fields with the show button are the same height as the other fields next to them

### 1.1.0

#### Added

- Cloud accounts dashboard card: each account with when it last synced or why it failed, and Sync now

### 1.0.0

#### Added

- Cloud accounts for AWS (EC2 and Lightsail), Azure, Google Cloud, DigitalOcean, Hetzner, Linode, Vultr, Oracle Cloud, Scaleway and UpCloud
- Import chosen servers as hosts, or sync a whole account by hand or on a timer
- Hosts follow name and IP changes, with an option to keep, tag or delete hosts whose server is gone
