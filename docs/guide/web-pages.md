---
title: Web pages on hosts
description: Open a router, NAS or iDRAC page in a Termix tab through SSH.
---

# Web pages on hosts

Many machines have a web page of their own, like a router, a NAS, an iDRAC or Proxmox. Termix can open it in a tab through the host's SSH connection, so the port can stay closed to everyone else.

## Add a page

Open the host form and go to Web pages. Turn it on, press Add page, and fill in a name, http or https, the port and the path. How it connects is under Advanced.

| Connect                | What it does                                                                                       |
| ---------------------- | -------------------------------------------------------------------------------------------------- |
| Automatic              | Over SSH, or from the Termix server when the host has no SSH.                                      |
| Over SSH               | The page opens through the host.                                                                   |
| From the Termix server | The server connects to the host's address. An admin has to allow it.                               |
| From this browser      | Not sent through Termix, so your device has to reach the host. Some pages refuse to load this way. |

For hosts without SSH, like firewalls, an admin turns on Let Termix reach hosts directly in Settings, Connections, Web pages, under Advanced. It is off by default, because anyone who can edit a host could then point it at addresses the server can reach.

## Open it

Open the page from the host tools or the host menu. One page opens straight away, several show a short list. The tab has back, reload and open in a new window.

Opening needs connect access to the host and the `web-endpoint.use` permission. Changing pages needs edit access. Opening is written to the audit log. If the certificate is not trusted, Termix asks once and remembers that certificate only.

The page runs apart from Termix and can't read your Termix login.

## Certificate warnings {#certificate-warnings}

Termix tells the owner of a host before the certificate of one of its https pages runs out. You get an alert when less than 14 days are left, or less than a quarter of the certificate's life if that is shorter, so short certificates that renew on their own stay quiet. Another one follows at 3 days, for certificates that last longer than 14 days, and one when it is over. A new certificate closes the alert. These alerts follow your quiet hours, maintenance windows and channels like any other.

The Web pages card on the host's Overview shows when each certificate ends.

How Termix learns the date depends on how the page connects:

- If the server may connect to it without SSH, it checks once a day. It only does the TLS handshake and sends no request. This needs Let Termix reach hosts directly, except in the desktop app.
- Otherwise the date is the one seen when someone last opened the page. Termix never opens an SSH connection for this check.

A From this browser page is never opened through Termix, so it is only checked when the server may reach it. A page that does not answer raises no alert and keeps the last date.

The same warnings cover SSH certificates saved in your [credentials](/guide/credentials). Admins can turn all of them off with Warn before certificates run out in Settings, Connections, Host status.

## What does not work in a browser

Use the desktop app for these. It loads the page as a normal browser would, so it works with more sites.

- Single sign on that checks its own address, like the Keycloak admin console
- Apps that need service workers or IndexedDB
- Scripts, fonts or files from other sites or CDNs
- Popup windows, and frames that script each other
- Digest or NTLM login
- Apps that insist on https but are saved as http, like Vaultwarden
- Pages that build their addresses in unusual ways

## After updating from 26.12

Saved pages work again with no edit. The terminal side panel, dashboard card, down alerts and wildcard address mode are not part of it. Old Bind Host, Local Port, certificate and exposed bind settings are kept but no longer used.
