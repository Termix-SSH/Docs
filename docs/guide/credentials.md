---
title: Credentials
description: Save a password or key once and use it on many hosts.
---

# Credentials

A credential is a username with a password, an SSH key, or both. Save it once and pick it on as many hosts as you like. Change it and every host that uses it changes too.

## Add one

Open Credentials from the sidebar or the Pages menu and press Add credential.

- Password, Key, or both. Termix can make a key pair for you, or a password.
- Key Password if the key has a passphrase.
- CA Certificate: a `-cert.pub` file, for servers that use SSH certificates.

A saved login can also hold just a user name. Termix then asks for the password each time you connect, and the list marks it Asks you. Host stats and background checks skip hosts that use it. A host's own login with no password works the same way.

You can also turn a host's own login into a credential with Create Credential in the host editor.

## Make a password {#generator}

Use Generate a password next to the password field. Pick characters or words, set the length and leave out look alike characters if you like.

## Use it

In a host's Authentication section, pick Stored credential under Auth method and choose it. To use the host's username instead of the credential's, turn on Override Credential Username.

A folder can have a credential too. Hosts in the folder that use Stored Credential without picking one get the folder's.

## Deploy a key

Copy deploy command gives you a command that adds the public key to a server's `authorized_keys`. Or use Deploy key to host to do it over an existing connection.

## Check your credentials {#health}

The Attention column marks credentials that need work, and Needs attention lists them:

- DSA keys, RSA keys under 2048 bits and certificates signed with SHA-1, which current servers refuse
- the same password on three or more of your hosts
- certificates that have ended
- reminders that are due

Set a Reminder to be told when to change a secret: every 90, 180 or 365 days, or on a date. You get one alert when it is due, then one a month. Secret changed shows when it last changed.

A saved SSH certificate needs no reminder. Termix warns you before it ends, as it does for [web page certificates](/guide/web-pages#certificate-warnings).

Test against a host signs in to one of your SSH hosts with the credential, without changing anything.

## Change a login on your hosts {#rotation}

Change on hosts, in the credential's menu, puts a new password or key on every host that uses the credential. Only the owner can do it.

1. Type or make a new password, or a new Ed25519 key, or paste a key.
2. Pick the hosts. Press Check to sign in to each one and look for problems. Nothing changes yet.
3. Press Change and enter your Termix password or second factor.

One host goes first, alone. The rest only start when it worked, up to four at a time, with jump hosts last. Termix signs in with the new login before it removes the old one, so a host where that fails keeps its old login. Hosts left on the old login get a credential named with `(Old)`, and if something else still uses the credential, the changed hosts get one named with `(new)`. After a restart in the middle, press Try the rest again.

This does not work for logins from a secret manager, certificates, LDAP, hosts that ask for a second step, hosts you don't own or hosts with no saved login. On Windows OpenSSH servers it works, including accounts that use `administrators_authorized_keys`.

## Trash

Deleted credentials stay in the trash on the Credentials page for 30 days. See [trash](/guide/hosts#trash).

## Share

Share a credential with users or roles from its menu.

| Level  | What they can do                                               |
| ------ | -------------------------------------------------------------- |
| Use    | Pick it on their hosts and connect. They never see the secret. |
| Manage | Also edit it and share it on.                                  |

Each person gets their own encrypted copy. It updates when you change the credential and is removed when you stop sharing.

With Use, the server signs in for them. Quick Connect, copying a password and host export never show the secret, and the desktop app gets the credential without it, so those hosts connect through the server.

The credential list shows the login type, user and host count. To create a key pair, choose Ed25519, RSA or ECDSA.
