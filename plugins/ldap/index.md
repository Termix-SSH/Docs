---
title: "LDAP"
sidebar_label: "Overview"
sidebar_position: 0
slug: "/ldap"
description: "Sign in with your LDAP or Active Directory username and password."
hide_title: true
custom_edit_url: null
plugin_id: "ldap"
plugin_version: "1.1.0"
plugin_latest: true
---
LDAP lets people sign in to Termix with their LDAP or Active Directory username and password. Termix checks the password against your directory. Nobody needs a separate Termix password.

You can add more than one directory. Each gets its own button on the sign in page.

## Add a directory

1. Install the plugin from the Plugins tab.
2. Open Settings, LDAP and press Add Directory.
3. Fill in the fields below, turn on Enabled and press Save Directory.

The sign in page now shows a button for the directory. Pressing it asks for an LDAP username and password.

## Fields

| Field                  | What it is                                                                                                                                               |
| ---------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Display Name           | The button label, like `Company directory`.                                                                                                              |
| LDAP Host, Port        | Your server. Usually port `389`, or `636` for LDAPS.                                                                                                     |
| Use TLS (LDAPS)        | Connect over LDAPS. Use it unless the directory is on the same trusted network.                                                                          |
| CA certificate         | The PEM certificate that signed your directory's certificate, if it isn't from a public CA.                                                              |
| Skip certificate check | Accept any certificate. Only for a test directory.                                                                                                       |
| Bind DN, Bind Password | The account Termix signs in as to look users up.                                                                                                         |
| User Search Base       | Where users live, like `ou=users,dc=example,dc=com`.                                                                                                     |
| User Search Filter     | How to find a user. `{{username}}` is replaced with what they typed, like `(uid={{username}})`, or `(sAMAccountName={{username}})` for Active Directory. |
| Username Attribute     | The attribute with the username. It becomes the Termix username. Usually `uid`, or `sAMAccountName` in Active Directory.                                 |
| Group Search Base      | Where groups live, for the admin check and group roles.                                                                                                  |
| Admin Group            | Members of this group are Termix admins. Its `cn` or full DN; case and spaces in a DN don't matter.                                                      |
| Allowed Users          | A comma separated list of usernames allowed to sign in. Empty allows anyone the directory accepts.                                                       |
| Default roles          | Termix roles every user from this directory gets when they sign in, separated by commas.                                                                 |
| Group roles            | One `group:role` per line, the group as its `cn` or full DN.                                                                                             |

## How sign in works

1. Termix binds with the bind DN and searches for the user with your filter.
2. It checks their password by binding as them.
3. It finds or makes their Termix account.

If Auto-create external accounts is off in Settings, General, only people who already have an account can sign in this way. An admin can link an LDAP account to an existing local one in Settings, Users.

If you set Group Search Base and Admin Group, admin rights follow the group on every sign in. Add someone to the group and they are an admin next time they sign in. Remove them and they lose it.

Group roles work the same way for custom roles: a user gets each mapped role while they are in its group, from their first sign in on, so new people can reach shared hosts right away. Default roles are given on every sign in and never taken away. Create the roles in Settings, Roles first; a role name that does not exist is skipped.

## With other sign in options

LDAP works next to passwords, [Single sign-on](/guide/login), [TOTP](/guide/login) and [Passkeys](/guide/login). To ask for a second factor after an LDAP sign in too, turn on Ask for a second factor after external logins in Settings, General.

Use `$external.username` as a host's username to fill in the name someone signed in with.

## Troubleshooting

- Invalid credentials for everyone: Check the bind DN and password first, then the search base and filter. The server log shows why a sign in was refused.
- Refused even with the right password: The filter has to match exactly one entry. If it matches several, Termix refuses the sign in rather than guess, so make the filter stricter.
- Certificate errors with LDAPS: Paste your CA under CA certificate.
- Too many attempts: Sign ins are rate limited per user to stop guessing. Wait a few minutes.

Who can add and change directories is set by `ldap.manage`. Only admins have it at first.


## Reference {#reference}

### Permissions

Give these to roles in **Settings**, **Roles**.

| Permission | Who has it at first | What it allows |
| --- | --- | --- |
| `ldap.manage` | admin | Add, change and remove the LDAP directories people can sign in with. |

### Capabilities

What the plugin's code is allowed to do. Termix shows this list before you install it. See [capabilities](/develop/reference/capabilities) for all of them.

| Capability | Risk | What it means |
| --- | --- | --- |
| `auth:provide` | High | Handle sign in. It can add a login method, a second factor or an SSH sign-in type. |
| `network:sockets` | High | Open its own network connections. It can listen on ports and connect to any address directly, without Termix checking each connection. |
| `network:serve` | Medium | Accept connections. It opens a port on the Termix server. |
| `db:own` | Low | Store its own data. Kept in its own tables, separate from other plugins. |
| `secrets:own` | Low | Store its own secrets. Encrypted by Termix. The plugin never holds the key. |
| `ui:surface` | Low | Add its own screens. Tabs, panels and settings you can hide later. |

### API

The plugin's HTTP routes are in the [API reference](/api/ldap/ldap-api).

### Platforms

Linux, Windows, macOS


## Changelog {#changelog}

### 1.1.0

#### Changed

- Runs in its own process on Termix 26.11.2 and later, with no access to the server beyond what Termix allows it
- On Termix 26.11.2 and later the sign in form is drawn by Termix itself, and the settings screen runs in a sandboxed frame

### 1.0.3

#### Fixed

- Password fields with the show button are the same height as the other fields next to them

### 1.0.2

#### Added

- Default roles and group roles per LDAP directory, so new users get their custom roles at their first sign in

#### Changed

- The plugin name and description show in your language

### 1.0.1

#### Changed

- Translated into every supported language

### 1.0.0

#### Added

- First release
- Sign in against LDAP or Active Directory
- More than one directory, each with its own login button
- LDAPS checks the server certificate, with a CA field and a skip check switch
- Make members of an admin group Termix admins
