---
title: Known hosts
description: See and manage the SSH host keys Termix trusts.
---

# Known hosts

Termix saves the key of every SSH server you trust. Known hosts shows all of them in one place. Open it from the Credentials page or from [Find anything](/guide/command-palette).

For each key you see the host, address and port, key type, SHA-256 fingerprint, when it was first trusted, when it last changed and who trusted it. Filter to Changed keys to see only keys that changed.

![Known hosts](/img/guide/known-hosts.png)

## Forget a key

Press Forget key. The next connection asks you to check the key again. You need edit access to the host.

## Import and export

Under More:

- Import reads a `known_hosts` file, including hashed lines and `[host]:port` entries. You see what is new, what is already saved and what is different. A saved key is only replaced when you tick it. Certificate authority, revoked and wildcard lines are skipped.
- Export writes the saved keys as a standard `known_hosts` file. A key saved by an older version can't be exported until you connect to the host again.

## See what a session uses

For a live session, open the connection menu in the bottom bar. It shows the server version, key exchange, cipher, MAC, host key, compression, how you signed in and the path through jump hosts. Weak algorithms are called out in words. The host's Overview has the same in the Open connections card. You only see your own sessions.

If you have saved your own Overview layout, add the card with Add a card, or press Reset.
