---
title: Host sources
description: Import hosts from Proxmox, cloud accounts or Tailscale and keep them in sync.
---

# Host sources

A source is a place that lists machines, like a Proxmox node, a cloud account or your tailnet. Termix adds the machines as hosts and can keep them in sync.

Open Hosts, then Import and export, then Sources, and press Add source. On a desktop app linked to a server, sources run on the server, so open Termix there to change them.

## Add a source

1. Pick the type and fill in its fields.
2. Press Find machines and pick the ones to import.
3. Pick the login and folder for new hosts. With no login, each host asks when you connect. An empty folder uses one named after the source.
4. Choose how it syncs, then import.

| Setting                | What it does                                                                                                                        |
| ---------------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| Keep in sync           | On adds new machines. Off only updates the machines it already knows.                                                               |
| Check                  | How often the source is read.                                                                                                       |
| When a machine is gone | Keep the host (the default), keep and tag it, or delete the host. Deleting removes the host, its settings and its history for good. |

A renamed or moved machine updates its host instead of adding a second one. Anything you change on a host yourself stays as you set it. If a sync fails three times in a row, you get one alert. A partial or failed answer never marks machines as gone. Removing a source keeps its hosts, which then stop syncing.

The host Overview shows where a host came from.

## Proxmox VE {#proxmox}

Add the Proxmox host to Termix first, with SSH. Then add a source of type Proxmox VE and pick that host. The whole cluster is read through it. Preferred networks picks the address when a guest has several, like `10.0.0.` or `192.168.`.

Termix runs `pvesh` over the host's SSH login. That user needs root, sudo, or the Proxmox rights for what you do.

The Proxmox host also gets a Guests tool where you can start, shut down, reboot and stop guests and open their console. Stop now is like pulling the plug, so Termix asks first. A linked guest also has Start guest and Stop guest in its host menu.

Proxmox stats, node cards, snapshots, alerts and creating guests are not part of it.

## Cloud accounts {#cloud-accounts}

Each provider is its own source type. Use a login that can only read. All regions and zones are read in full, or the sync fails and nothing is changed. Windows machines come in as RDP hosts. Termix uses the public address, or the private one when there is none. You can pick public only or private only.

| Type                                    | What the login needs                                                                                                             |
| --------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| Amazon Web Services (EC2 and Lightsail) | An IAM key with `ec2:DescribeInstances`, `ec2:DescribeRegions` and, for Lightsail, `lightsail:GetInstances`.                     |
| Microsoft Azure                         | An app registration with only the Reader role on the subscription.                                                               |
| Google Cloud                            | The key file of a service account with only the Compute Viewer role.                                                             |
| DigitalOcean                            | A read only token with the `droplet:read` scope.                                                                                 |
| Hetzner Cloud                           | A token with Read permission. It sees one project.                                                                               |
| Linode (Akamai)                         | A token with read only access to Linodes.                                                                                        |
| Vultr                                   | An API key. Vultr has no read only keys, so allow it only from your Termix server's address.                                     |
| Oracle Cloud                            | The API key of a user whose group may only read `instance-family` and `virtual-network-family`. The key must have no passphrase. |
| Scaleway                                | An API key with only the `InstancesReadOnly` permission.                                                                         |
| UpCloud                                 | A subaccount with API access that can only see your servers.                                                                     |

Regions and zones left empty read all of them. Scaleway reads Paris, Amsterdam and Warsaw when zones are empty. Oracle reads only the top level of the tenancy unless you list compartments.

## Tailscale and Headscale {#tailscale}

Tailscale and [Headscale](https://headscale.net/) are two source types. A device that goes offline keeps its host. New hosts use the Tailscale address or the MagicDNS name, whichever you pick.

- Tailscale: paste an OAuth client secret with only the `devices:core:read` scope, which keeps working, or an API access token, which stops after at most 90 days.
- Headscale: fill in your server's address and an API key.

Devices with Tailscale SSH on get the [Tailscale SSH](/guide/tailscale-ssh) login, unless you turn that off. Other devices use the login you pick. Phones and devices not yet approved are only added when you pick them. Headscale does not report a device's system or Tailscale SSH.

Admins may add their own private Headscale server. Others need it listed under Allowed private Headscale servers in Settings, Connections, Tailscale and Headscale, under Advanced.

## After updating from 26.12

Proxmox nodes and guests, cloud accounts and a saved Tailscale API key move into sources on their own, and the hosts they added stay the same hosts. The Tailscale key becomes a source of an admin that is not kept in sync. Old Tailscale hosts are linked at the first find or sync.
