---
title: Secure your server
description: What to turn on in your own Termix, and how sessions, alerts and the audit log help you.
---

# Secure your server

## Do these first

- Serve Termix over HTTPS. See [reverse proxy](/configure/reverse-proxy) or [HTTPS](/configure/https).
- Turn off Allow User Registration unless you want strangers to make accounts. Use [invite links](/guide/users#invites) instead.
- Give people the least they need. Use a [role](/guide/roles) like Helpdesk or Auditor instead of making them an admin, and [turn off accounts](/guide/users#disable) of people who leave.
- Check [access review](/guide/access-review) now and then for shares nobody needs any more.
- Turn on a second factor with the [TOTP](/guide/login) or [Passkeys](/guide/login) settings, or require it with [login rules](/guide/login#login-rules).
- Set up a scheduled [full backup](/install/backup#back-up-on-a-schedule) and keep its passphrase somewhere safe.
- Only install plugins you trust. Read what a plugin can do before you install it.
- Keep the server keys out of the data folder if you can. See [Data and keys](/security/data-and-keys#keys).

## Sessions

Every sign in makes a session. Admins see all of them in Settings, Security, under Sessions, and can sign any of them out. How long a session lasts is Session timeout in Settings, Login, under Advanced.

The database only keeps a hash of each session token, so a stolen copy of it holds no working sign ins. Ending a session also closes its open terminals and other live connections within a few seconds.

Idle sign out, two-step login and alerts for new devices are [login rules](/guide/login#login-rules) in Settings, Login.

API keys act as the user who owns them. A new key is read only and lasts 90 days unless you pick more. See [API keys](/guide/api-keys).

## Passwords {#passwords}

New passwords need at least 8 characters. An admin can raise that to as many as 64 in Settings, Login, and turn on Refuse breached passwords. That checks new passwords with haveibeenpwned.com. Only the first 5 characters of a hash leave your server, and a password is not blocked when the service is down. Passwords people already have keep working.

A forgotten password needs a 6 digit reset code. It is sent by email when the server has SMTP set up, and otherwise written to the server log. It works once, for 15 minutes. If resetting would delete the account's saved data, the screen says so first.

Each person sees their last sign ins in Settings, Account, and admins see them on the user's page. They show the address, so set `TRUSTED_PROXIES` if Termix is behind a proxy.

## Allowed addresses {#allowed-addresses}

Under Settings, Security, in Advanced, you can list the addresses that may use Termix, one address or range per line. It can apply to everyone or only to admin accounts. Termix warns you before you lock yourself out. The health check and Let's Encrypt checks stay open, and the desktop app's own server ignores the list.

Behind a reverse proxy, set `TRUSTED_PROXIES` to your proxy only. Otherwise someone on your local network can pretend to have another address.

Locked out? Run `docker exec termix termix-recover allow-all-addresses`, or set `ALLOWED_ADDRESSES_OFF=true` and restart.

An API key can have its own list under Only from. The key then works from those addresses only.

## Admin alerts

Every admin gets an alert for changes that matter when an admin account is taken over:

- a new admin, or a role change
- a plugin installed, updated, turned on or given access
- a new plugin registry
- a change to how people sign in
- a new API key
- a plugin revocation list that could not be checked

Alerts go through [Alerts](/guide/alerts). Set up a channel like email or ntfy, so they reach you outside Termix.

## Admin wait {#admin-wait}

On a server with two or more admins, dangerous changes can wait before they apply. The other admins get an alert and can cancel. This covers:

- making someone an admin
- turning off password login or a sign in plugin
- turning on, or giving access to, a plugin that can read saved logins or server secrets, run programs, act as other users or change sign in

It is off by default and does nothing with one admin. Turn it on in Settings, Security, in the Server block under Advanced, or set `TERMIX_ADMIN_HOLD_MINUTES` on the server. With the variable set, nobody can change it from inside Termix. Turning it off or making it shorter waits too. While a change waits, it is listed in Settings, Security, where other admins can cancel it.

## Audit log

Sign ins, changes to hosts, users and roles, plugin installs and more are written to the [audit log](/guide/audit-log). Each entry carries a hash of the one before it, so a changed or removed entry shows up. Termix checks the chain every hour and alerts every admin when it breaks. The log can also be sent to a SIEM.

## Web protections

These need Termix 26.11.2 or later.

- Headers. The server sends a strict Content-Security-Policy, `Referrer-Policy`, `Permissions-Policy`, `Cross-Origin-Opener-Policy` and `X-Content-Type-Options`, with or without the bundled nginx. Over HTTPS it also sends HSTS for one year. A reverse proxy in front should pass these through and not add its own CSP.
- Cookies. The login cookie is HttpOnly and SameSite=Lax. Over HTTPS it is Secure and named `__Host-jwt`, so a site on another subdomain can't set or replace it.
- Rate limits. Sign ins, second factor checks, password resets, sign ups, API key creation, exports and imports are limited per address and per account. Too many tries answer `429` with a `Retry-After` header. The counts live in memory, so they start over when Termix restarts. Behind a reverse proxy, set `TRUSTED_PROXIES` so Termix sees the real client address.
- Errors and logs. Error answers never include internal error text, stack traces or file paths. Logs mask API keys, tokens, passwords and private keys.

## Saved logins

Admins can turn off Allow saving passwords and keys in Settings, Security, under Advanced. Nobody can then save a password or private key on a host or credential, and Termix asks for them when connecting. Logins from a [secret manager](/guide/secret-manager) still work, because Termix only saves where the secret is. Hosts can still be shared. Logins already saved stay until someone removes them.

## Host keys

Termix saves each host's SSH key the first time you connect in a terminal and confirm it. Later connections must match. You can see, remove and import saved keys on the [Known hosts](/guide/known-hosts) page. When a plugin, a schedule or the API connects to a host with no saved key and nobody is there to confirm, the connection is refused. Open a terminal to the host once to trust it.

An admin can turn on Trust new host keys without a prompt in [admin settings](/guide/admin-settings) to save the first key in that case instead. Each key trusted that way is written to the audit log. See [hosts](/guide/hosts).

## If something goes wrong

See [Recovery](/security/recovery) for a locked out admin or a taken over account. To report a problem in Termix itself, see [Advisories](/security/advisories#report-a-problem).
