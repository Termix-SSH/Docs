---
title: "DNS"
sidebar_label: "Overview"
sidebar_position: 0
slug: "/dns"
description: "Manage DNS records and domains across Cloudflare, Route 53, Namecheap and other providers."
hide_title: true
custom_edit_url: null
plugin_id: "dns"
plugin_version: "1.1.0"
plugin_latest: true
---
DNS lets you manage the DNS records and domains you keep at different providers from one place in Termix. Add a login for each provider, then edit records, watch expiry dates and check that your zones are healthy.

Open DNS from the Pages menu or the command palette.

## Supported providers

| Provider        | DNS records | Domain list (expiry, auto renew, lock) | Keys you need                                |
| --------------- | ----------- | -------------------------------------- | -------------------------------------------- |
| Cloudflare      | Yes         | No                                     | API token with Zone, DNS, Edit               |
| Amazon Route 53 | Yes         | Yes                                    | Access key ID and secret key                 |
| DigitalOcean    | Yes         | No                                     | API token                                    |
| Hetzner         | Yes         | No                                     | API token from a Hetzner Cloud project       |
| Namecheap       | Yes         | Yes                                    | API user, API key and the allowed IP address |
| GoDaddy         | Yes         | Yes                                    | API key and secret                           |
| Porkbun         | Yes         | Yes                                    | API key and secret key                       |
| Gandi           | Yes         | Yes                                    | Personal access token                        |
| Spaceship       | Yes         | Yes                                    | API key and secret                           |

Keys are stored encrypted on the Termix server and are never shown again. When you edit a login, leave a key empty to keep the saved one.

Some providers need a setting on their side first:

- Namecheap only lets API calls come from an allowed IP address. Add the public address of your Termix server in the Namecheap API settings and enter the same address here. Only domains that use Namecheap DNS show up as zones.
- Porkbun needs API access turned on for each domain.
- Spaceship API keys need the domains:read, dnsrecords:read and dnsrecords:write scopes. Spaceship takes TTLs from 60 to 3600 seconds.
- GoDaddy can give 403 errors for accounts with only a few domains. Their API is limited to larger accounts.
- Route 53 domain lists use the Route 53 Domains service in us-east-1. The key needs `route53:ListHostedZones`, `route53:ListResourceRecordSets`, `route53:ChangeResourceRecordSets`, `route53domains:ListDomains` and `route53domains:GetDomainDetail`.

## Records

Pick a zone to see its records. You can filter them, add a record, change one or delete one. Termix checks the record before it is sent, so a wrong IP address or a CNAME at the root is caught first.

- Names are relative to the zone. Use @ for the zone itself.
- MX and SRV records have a priority. SRV values look like: weight port target.
- A TTL of 1 means automatic on Cloudflare.
- On Cloudflare, A, AAAA and CNAME records can be proxied.
- Records the provider manages, such as Route 53 alias records and the root name servers, are shown but cannot be changed here.

Changing a record needs the Change DNS records permission.

## Domains

Domains lists every domain your registrar logins know about, soonest expiry first. You see the expiry date, whether auto renew is on, whether the domain is locked and its name servers.

You can also watch any domain by name. Termix looks it up through the public RDAP service, so it works for domains you did not register through a connected provider. Watched domains are checked once a day.

Termix sends an alert when a domain has 30, 14, 7, 3 and 1 days left, and when it has expired. Alerts go to everyone who can manage DNS. They use the alert channels you set up in the Alerts plugin.

Termix does not buy, renew or transfer domains. It only reads them.

## Links

A link keeps a record pointed at an address that can change.

- A host: the record follows the host's address. It updates when the host changes.
- This server's public address: Termix looks up its own public IPv4 or IPv6 address and keeps the record up to date. This works like dynamic DNS.

Links are checked every 5 minutes and when a host changes. If an update fails, you get one alert, and another when it works again.

## Health checks

The Health tab of a zone checks:

- That the domain points at the name servers your provider gave you, and that those servers agree on the zone version.
- DNSSEC, using a public validating resolver.
- CNAMEs that clash with other records, sit at the root, or point at names that no longer exist.
- Mail records when the zone has MX records: SPF (including the 10 lookup limit), DMARC, DKIM keys and whether the mail servers resolve.
- Whether the zone has CAA records.

Check resolvers asks Cloudflare, Google and Quad9 for each record and shows what they answer. Use it after a change to see if it has spread.

If you turn on daily checks for a login, Termix runs the health checks every day and alerts you when a new check starts failing.

## Copies, restore and files

Termix saves a copy of a zone before it changes it, and once a day when it finds that the zone changed outside Termix. In that case you also get an alert. Each zone keeps its latest 40 copies.

- Compare shows what a restore would change.
- Restore puts the zone back to a copy. A copy of the current records is saved first. Restoring needs the Manage DNS logins permission.
- Download zone file saves the records as a BIND file.
- Import reads a BIND file. Preview shows what would change. By default an import only adds and changes records. Turn on the removal option to delete records that are not in the file.

Turn off Keep copies of zones in a login to stop all of this for its zones.

## For other plugins and automation

DNS provides the service dns.records. A plugin can find the zone for a host name, add a record and remove it again. This is how a plugin can answer a DNS certificate challenge without its own provider keys.

The actions in DNS can be used by the assistant, rules and the CLI: list zones, records and domains, check a zone, set and delete a record, save a copy and update links. The domain expiry signal shows on the Operations Center.

## Permissions

| Permission         | Default roles | What it allows                                                             |
| ------------------ | ------------- | -------------------------------------------------------------------------- |
| See DNS            | Admin, user   | Open the tab, see zones, records, domains, links and run health checks     |
| Change DNS records | Admin         | Add, change and delete records, save copies, import files, refresh domains |
| Manage DNS logins  | Admin         | Add logins, watch domains, create links and restore copies                 |

Logins are shared by the whole server. Anyone who can see DNS can see the records of every login.


## Reference {#reference}

### Permissions

Give these to roles in **Settings**, **Roles**.

| Permission | Who has it at first | What it allows |
| --- | --- | --- |
| `dns.view` | admin, user | Open the DNS tab and see zones, records, domains and health checks. |
| `dns.edit` | admin | Add, change and delete records, import zone files and refresh domains. |
| `dns.manage` | admin | Add provider logins, link records to hosts, watch domains and restore zone copies. |

### Actions

Run these from Operations Center, Automations, the CLI (`termix ops`), the phone app or the API. See [actions](/develop/operations).

| Action | Runs on | Risk | Inputs |
| --- | --- | --- | --- |
| `dns.list-zones`<br />List DNS zones | The server | Read only |  |
| `dns.list-records`<br />List DNS records | The server | Read only | `zone` |
| `dns.list-domains`<br />List domains and expiry dates | The server | Read only |  |
| `dns.check-zone`<br />Check a zone | The server | Read only | `zone` |
| `dns.upsert-record`<br />Set a DNS record | The server | Changes | `zone`, `type`, `name`, `content`, `ttl` |
| `dns.delete-record`<br />Delete a DNS record | The server | Destructive | `zone`, `type`, `name`, `content` |
| `dns.snapshot-zone`<br />Save a copy of a zone | The server | Changes | `zone`, `label` |
| `dns.sync-links`<br />Update linked records | The server | Changes |  |

### Capabilities

What the plugin's code is allowed to do. Termix shows this list before you install it. See [capabilities](/develop/reference/capabilities) for all of them.

| Capability | Risk | What it means |
| --- | --- | --- |
| `users:impersonate` | High | Act as other users. Runs background work with another user's access, such as scheduled jobs. Every use is written to the audit log. |
| `network:outbound` | Medium | Reach the internet. It can send requests to outside services. |
| `network:probe` | Medium | Check if ports answer. Can open a plain connection to any address from the server, to see if it is reachable, and look up host names. |
| `network:serve` | Medium | Accept connections. It opens a port on the Termix server. |
| `events:core` | Medium | Watch everything happening. Including activity from other users, not just yours. |
| `notify:send` | Medium | Send alerts. To you or other users, and through the channels they set up. |
| `operations:provide` | Medium | Offer actions. Its actions can be run from Automations, the CLI, the phone app and other places, by people allowed to use them. |
| `db:own` | Low | Store its own data. Kept in its own tables, separate from other plugins. |
| `kv:own` | Low | Remember small settings. Kept separate from other plugins. |
| `secrets:own` | Low | Store its own secrets. Encrypted by Termix. The plugin never holds the key. |
| `ui:surface` | Low | Add its own screens. Tabs, panels and settings you can hide later. |
| `hosts:read` | Low | See your host list. Names and addresses for hosts you can already see. |

### Services

Services are how plugins call each other. Plugin authors can use these.

| Provides | Version | Permission |
| --- | --- | --- |
| `dns.records` | 1.0.0 | `dns.manage` |

### API

The plugin's HTTP routes are in the [API reference](/api/dns/dns-api).

### Platforms

Linux, Windows, macOS


## Changelog {#changelog}

### 1.1.0

#### Added

- Spaceship as a provider, with DNS records and the domain list

#### Changed

- Runs in its own process on Termix 26.11.2 and later, with no access to the server beyond what Termix allows it
- Its process stops when it has nothing to watch or run, and Termix starts it again when there is work, which saves memory on Termix 26.11.2 and later

### 1.0.0

#### Added

- A DNS tab to manage records at Cloudflare, Amazon Route 53, DigitalOcean, Hetzner, Namecheap, GoDaddy, Porkbun and Gandi
- A domain list with expiry dates, auto renew, transfer lock and name servers from Route 53, Namecheap, GoDaddy, Porkbun and Gandi
- Watch any domain by name through RDAP
- Alerts when a domain is about to expire
- Links that keep a record pointed at a host or at this server's public address
- Health checks for name servers, DNSSEC, mail records and broken CNAMEs, and a check against public resolvers
- Zone copies before each change, with compare and restore, and an alert when a zone changes outside Termix
- BIND zone file import and export
- A dns.records service for other plugins, and actions for the assistant, rules and the CLI
- A dashboard card with domains close to expiry
