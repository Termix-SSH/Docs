---
title: Sync
---

# Sync

Link the desktop app to your Termix server to sync your data. The sync.deviceSync permission controls device sync.

## Link the desktop app to a server

1. Open the desktop app and go to Sync.
2. Enter the address of your server. Add proxy headers, basic auth or a client certificate (.pfx or .p12) if a reverse proxy sits in front of it. A certificate in your system store is used on its own. Behind a login proxy like Authelia or Authentik, click Sign in to the login proxy: its page opens, and once you are through, its cookie is kept as a proxy header. When that session ends, sign in again from Settings (Termix 26.12.0 and newer).
3. Sign in to the server. Any sign in method works, including SSO, passkeys and two factor codes.
4. Choose Merge to add this device's data to the account, or Replace to take the account's data and clear this device's.

After the first pass the app syncs on its own: when you change something, when the server changes something, and every few minutes.

What syncs: hosts, host templates, folders, credentials, snippets, sharing, host defaults and the data of plugins that sync. In the Sync settings you can switch off a kind of data so it stays on this device.

### Conflicts

If you edit something offline and someone changes the same thing on the server, the server's version wins on the desktop. Your version is kept in the conflicts list in the Sync settings, where you can put it back.

### Unlinking

Unlinking ends the desktop's session on the server. You can keep the synced data on the device as its own, or delete it. Copies of what other people shared with you are always removed.

## Several servers and accounts

Each server you link is its own account in the desktop app, with its own copy of the data, its own session and its own sync state. Data from two accounts never mixes.

- Use the switcher in the account menu to switch between this device and your servers.
- Choose Add a server to make a new empty account, then link it to a server like the first one.
- Removing an account unlinks it and deletes its copy of the data on this device.

Every linked server keeps syncing in the background, not only the one you are looking at. The app talks to the active account's server for things like proxy headers and remote connections. That server also decides which plugins run.

### In the browser

A browser can be signed in to more than one account of the same server. Choose Add an account in the switcher, sign in with the other account, then switch between them without typing a password again. The browser holds one session cookie for one address, so accounts on different servers need the desktop app.
