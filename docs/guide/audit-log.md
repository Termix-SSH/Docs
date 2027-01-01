---
title: Audit log
description: See who did what, and send it to a SIEM.
---

# Audit log

The audit log records sign ins, changes to hosts, credentials, users and roles, plugin installs, what plugins do with sensitive access, every time a saved secret is shown or exported, and sign ins or API keys refused because of their address. Admins read it in Settings, Security, under Audit log, and so does any [role](/guide/roles) with `admin.audit.view`, like the ready made Auditor role.

## Search it

Filter by User, Action, Resource Type, Status and a date range. Each entry shows the time, user, action, IP and the resource it touched.

Behind a reverse proxy, set `TRUSTED_PROXIES` so the IPs are real. See [reverse proxy](/configure/reverse-proxy#real-client-ips).

## Checked for changes

Each entry stores a hash of the one before it, so a changed, added or removed entry breaks the chain. Termix checks it every hour and alerts every admin when it breaks. Removing the oldest entries to stay within the limits below keeps the chain valid.

Press Check log to run the check now, and Download newest hash to keep a copy somewhere else. Someone who can change the database could rewrite the whole chain, and a saved hash catches that. To compare one later, press Compare saved hash and pick the file. From a script, send it to the API:

```bash
curl -X POST https://termix.example.com/plugin-api/audit-tools/chain/check-head \
  -H "Authorization: Bearer $TERMIX_API_KEY" \
  -H "Content-Type: application/json" \
  -d @audit-head.json
```

## Export {#export}

Export CSV and Export NDJSON are in Settings, Security. They use the filters you set and stream the whole result, oldest first. In CSV, values that start with `=`, `+`, `-` or `@` get a leading quote so a spreadsheet does not run them. Exporting needs the export permission, which admins have at first, and each export is written to the log.

## How long it is kept

By default Termix keeps the newest 10,000 entries. Change it with:

| Variable                   | What it does                         |
| -------------------------- | ------------------------------------ |
| `AUDIT_LOG_MAX_ENTRIES`    | Most entries kept.                   |
| `AUDIT_LOG_RETENTION_DAYS` | Also delete entries older than this. |

## Send to a SIEM {#forwarding}

In Settings, Security, Audit log forwarding, enter the address of an HTTP collector and, if it wants one, a bearer token. Press Send test, then Save. Termix posts each new entry as one line of JSON and shows whether entries are arriving, with the last error in plain words. When the collector is down, entries are kept and sent when it is back, even after a restart. Entries older than your retention can't be sent. The local log stays the source of truth.

Private addresses are refused unless you turn on Allow a private address under Advanced. Cloud metadata addresses are always refused. Alert when it fails, also under Advanced, tells admins when the collector stops and when it works again. A saved token is only sent to the address it was saved for, so type it again for a new address.

`AUDIT_LOG_FORWARD_URL` and `AUDIT_LOG_FORWARD_TOKEN` set the same thing. An address saved in Settings wins. Forwarding set up in 26.12 goes on where it stopped.
