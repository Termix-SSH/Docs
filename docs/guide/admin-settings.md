---
title: Admin settings
description: Server-wide settings for admins.
---

# Admin settings

Open Settings and search for the setting by name. Under Server, Users and roles holds accounts, sessions, roles and access reviews. Login holds SSO providers and login rules. Connections holds server defaults for terminals, Docker stacks, metrics and remote desktop. Security has sessions, API keys, allowed addresses, the audit log and certificates. Use Alerts and email for delivery, Usage stats for the report preview and Data for backups, the trash and the database.

## Login

| Setting                                       | What it does                                                                                                      |
| --------------------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| Allow user registration                       | Let people make their own account on the sign in page.                                                            |
| Allow password login                          | Sign in with a username and password. Termix keeps it on if no other way in is set up, so nobody gets locked out. |
| Auto-create external accounts                 | Make an account the first time someone signs in with SSO or LDAP, even with registration off.                     |
| Ask for a second factor after external logins | Also ask for TOTP or a passkey after SSO and LDAP sign ins.                                                       |
| Allow password reset                          | Allow the reset code flow on the sign in page.                                                                    |
| Session timeout                               | How long a sign in lasts, from 1 to 720 hours.                                                                    |

More in [login rules](/guide/login#login-rules).

## Other places

| Setting                                        | What it does                                                                                                                                                             |
| ---------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Connections, Host status                       | How often hosts are checked, unless a host sets its own interval.                                                                                                        |
| Security, Trust new host keys without a prompt | When a schedule, a plugin or the API connects to a host whose key was never checked, save that key and connect. Off by default. See [host keys](/guide/hosts#host-keys). |
| Plugins, Plugin developer mode                 | Lets admins install plugins from a `.tmxplug` file. See [managing plugins](/guide/plugins#install-from-a-file).                                                          |
| About and diagnostics, Log level               | How much the server logs.                                                                                                                                                |

Some of these can be set with [environment variables](/configure/environment-variables) instead. When one is set, it wins.

## Accounts and access {#accounts-and-access}

| Setting                            | What it does                                                                                                                                                                                                                                                                                                                                             |
| ---------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Admins can open every user's hosts | On by default. Admins see every user's hosts, can connect to them and can open other users' hosts and credentials from their user page. Each use is in the audit log. Turn it off so admins only see what is shared with them, like on a family server. Turning it back on waits out the [admin wait](/security/your-server#admin-wait) when one is set. |
| Approve new SSO accounts           | Someone who signs in through SSO or LDAP for the first time waits until an admin approves the account. See [users](/guide/users#approval).                                                                                                                                                                                                               |

## Branding {#branding}

Replace "Termix" on the sign in page and browser tab with your own name, a tagline and a logo (PNG, JPEG or WEBP, up to 750 KB).

## Data

- A line warns when the disk that holds the data is running low. Below 10% or 1 GB free, admins also get an alert.
- Full backup makes a copy of the whole server, now or on a schedule. See [backup](/install/backup).
- Keep deleted items for sets how long the [trash](/guide/hosts#trash) holds deleted hosts, credentials and folders. The default is 30 days.

### Database {#database}

Shows which database the server uses and the command to move to another one. See [moving the database](/configure/database#move-an-existing-install).
