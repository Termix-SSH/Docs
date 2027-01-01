---
title: Threat model
description: Who and what takes part in Termix, its interfaces, and the main risks with what stops them.
---

# Threat model

This page is a security assessment of Termix: who acts in it, where it can be reached, what could go wrong and what stops it. [Security](index.md) is the short version.

## Actors

| Actor                                                                                    | What it can do                                                         | How much Termix trusts it             |
| ---------------------------------------------------------------------------------------- | ---------------------------------------------------------------------- | ------------------------------------- |
| Server admin                                                                             | Everything on their server                                             | Fully                                 |
| User                                                                                     | What their role and the sharing level of each host or credential allow | Only that much                        |
| Share or status page visitor                                                             | What that one link shows                                               | Only that link                        |
| Caller with an API key                                                                   | What the key's owner allows the key                                    | Only that much                        |
| Desktop or phone app                                                                     | Acts as the signed in user, and syncs                                  | As that user                          |
| Community plugin                                                                         | The capabilities an admin granted it                                   | Not trusted                           |
| Managed host (SSH, RDP, VNC, Telnet, files)                                              | Answers Termix's connections                                           | Not trusted                           |
| Outside services (sign in providers, secret managers, notification services, registries) | Answer requests Termix makes                                           | Only for the job they were set up for |
| Someone on the network or internet                                                       | Sends traffic                                                          | Not trusted                           |

## Actions

- Sign in: a password, a passkey, a second factor or an outside provider gives a session.
- Manage hosts and credentials: create, share, import, export and delete. Secrets are encrypted before they are stored.
- Connect: Termix opens the connection from the server (or from the desktop or phone app) and passes the screen or terminal to the browser.
- Run: commands, snippets, file transfers, tunnels, containers and stats on a host, as the user of the saved login.
- Sync: desktop and phone apps copy hosts and settings to and from the server.
- Alert: Termix sends alerts to channels, including browser push through the browser's push service, encrypted.
- Extend: an admin installs a plugin and grants it capabilities.
- Update: servers and apps check for new versions, signing keys and revoked plugins.

## Interfaces

| Interface                                                                         | Who uses it                        | Described in                                                                                                 |
| --------------------------------------------------------------------------------- | ---------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| Web app                                                                           | Users in a browser                 | [User guides](/)                                                                                             |
| HTTP API, sign in by session or API key                                           | The apps, scripts and integrations | [API reference](/api)                                                                                        |
| WebSockets for terminals, desktops, files and events                              | The apps                           | [HTTP and WebSockets](/develop/http-and-websockets)                                                          |
| Plugin routes and sockets under `/plugin-api/` and `/plugin-ws/`                  | The apps and plugins               | [HTTP and WebSockets](/develop/http-and-websockets)                                                          |
| Sync                                                                              | Desktop and phone apps             | [Sync](/guide/sync)                                                                                          |
| Share links, status pages and `/health`                                           | Anyone with the address            | [Sharing](/guide/sharing)                                                                                    |
| `/metrics`, off until an admin turns it on                                        | Monitoring with a token or address | [Metrics](/configure/metrics)                                                                                |
| Desktop app links: `termix://`, `ssh://`, `rdp://` and `vnc://`, and `.rdp` files | The operating system               | [Apps](/install)                                                                                             |
| Plugin SDK                                                                        | Plugin authors                     | [Develop](/develop)                                                                                          |
| Environment variables and the hosts config file                                   | The admin                          | [Environment variables](/configure/environment-variables), [hosts config file](/configure/hosts-config-file) |
| Outgoing connections to hosts and outside services                                | Termix                             | [Data and keys](data-and-keys.md)                                                                            |

## Main risks

Likelihood and impact are our own estimate for a server reachable from the internet.

| Risk                                               | Likelihood | Impact | What stops it                                                                                                                                |
| -------------------------------------------------- | ---------- | ------ | -------------------------------------------------------------------------------------------------------------------------------------------- |
| Guessed or stolen password                         | High       | High   | Rate limits, second factor, passkeys, outside sign in, session list and alerts                                                               |
| A route or socket that forgets to check permission | Medium     | High   | Every route and socket has a written answer for 17 kinds of caller, and CI calls each one                                                    |
| Command injection through a value sent to a host   | Medium     | High   | Shared quoting helpers, values on stdin, no secrets on command lines                                                                         |
| Making the server reach private addresses          | Medium     | Medium | One outbound guard that checks the address it connects to                                                                                    |
| Script injection in the web app                    | Low        | High   | Strict Content-Security-Policy, no raw HTML, plugin screens in sandboxed frames                                                              |
| A hostile host attacking the protocol code         | Low        | High   | Remote desktop and file protocol parsing in workers with memory limits, size caps on input                                                   |
| A malicious or broken plugin                       | Medium     | High   | Own process, only granted capabilities, sandboxed frames, signing and review, [tests that attack the sandbox](plugin-sandbox.md)             |
| A poisoned dependency                              | Medium     | High   | Lockfiles, a waiting period, install scripts off, scans in CI, see [dependencies](dependencies.md)                                           |
| A tampered release or update                       | Low        | High   | Signatures, build provenance and immutable releases, see [verify your download](verify.md)                                                   |
| A stolen maintainer account or CI secret           | Low        | High   | Two factor sign in, secrets in limited environments, approval for release runs, root keys offline, see [project secrets](project-secrets.md) |
| A copy of the server's disk or backups             | Low        | High   | Encrypted database and fields, keys can be kept outside the data folder                                                                      |

## Attack surface and critical paths

The code where a mistake costs the most, and where new changes get the closest reading:

- Sign in, sessions, API keys and second factors.
- The permission check in front of every host, credential and folder.
- Building and running commands on hosts.
- Encrypting and decrypting stored secrets.
- Parsing what remote hosts and servers send back.
- The plugin bridge, the only way a plugin reaches Termix.
- Signature checks for plugins and updates, and the release workflows.

## Limits

The server admin, root on the server and your own user on a desktop are not defended against. A plugin can use what it was granted. Details are in [Security](index.md#what-it-does-not-protect-against) and [Plugin sandbox](plugin-sandbox.md).

This page is checked again with each release that adds an interface or changes who can do what.
