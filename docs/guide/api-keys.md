---
title: API keys
description: Use the Termix API from scripts.
---

# API keys

An API key lets a script use Termix as you. The [API](/api) lists every call.

## Make an API key {#make-one}

In Settings, Account, under Access, press New key. Give it a name, pick what it may do and, if you want, an expiry date. Copy the key right away. It is only shown once. Only from limits the key to the addresses you list, one address or range per line.

| Access             | What the key can do                                                 |
| ------------------ | ------------------------------------------------------------------- |
| Read only          | Read anything its user can read. It can't change anything.          |
| Actions, read only | List and run read only [actions](/develop/operations), and use MCP. |
| Actions            | Run any action its user may run, and use MCP.                       |
| Full access        | Everything its user can do.                                         |

A key made without picking is read only and works for 90 days. Pick full access and never expires on purpose when a script needs it. Keys made before Termix 26.11.2 keep the access they had.

Admins can also make keys for other users and revoke any key in Settings, Security.

## Use it

Send it as a bearer token:

```bash
curl -H "Authorization: Bearer tmx_your_key" https://termix.example.com/host/db/host
```

A key never has more permissions than the user who owns it. It can't act as anyone else.

See the [API reference](/api) for every route. Each plugin's routes are listed under that plugin.

## Revoke

Press Revoke next to a key. It stops working at once.
