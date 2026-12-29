---
title: Common problems
description: What to check when something does not work.
---

# Common problems

If your problem is not here, press Ctrl+Alt+Shift+D to make a [diagnostics report](/guide/diagnostics). It lists problems Termix found by itself.

## A host does not connect {#check-connection}

Press Check connection on the screen of the failed connection. You also find it in the host's menu under More. It checks from where Termix connects, the server or your computer, and ends with the likely cause and what to try.

| It shows                            | What it means                                                                 |
| ----------------------------------- | ----------------------------------------------------------------------------- |
| The name is not known               | The name is misspelled, or the name server where Termix runs does not know it |
| The port is refused                 | The machine is up, but nothing listens on that port                           |
| The port does not answer, ping does | Mostly a firewall                                                             |
| Nothing answers                     | The machine is off, has a new address, or a firewall drops everything         |
| Open, but another service answers   | The port number is wrong                                                      |
| Open, and the right service answers | The network is fine. Check the username, password or key                      |

Many hosts never answer a ping, so no answer to a ping alone is not an error.

- With jump hosts, it checks the first one. Press Check from the jump hosts to go on from there. That signs in to the jump hosts.
- With a proxy, it checks the proxy. The rest goes through the proxy and is not checked.
- With port knocking, a closed SSH port is normal. The check does not knock.
- Show the path lists the stops on the way to the host.

The check never signs in to the host itself. Copy result copies it as text without your username, but it does have the host's name and address. If you may use a shared host but not see its address, addresses are left out.

## Terminals do not connect behind a proxy

Terminals, remote desktop and live updates use WebSockets. If Termix works on `http://your-server:8080` but not through your domain, the proxy is the cause.

- Pass the `Upgrade` and `Connection` headers, and use HTTP/1.1 to Termix.
- Give the proxy long timeouts, or idle terminals drop.
- On Cloudflare and other services in front of your proxy, turn WebSockets on.

See the examples in [reverse proxy](/configure/reverse-proxy).

## Plugin pages stay blank

This only affects plugins. Two things cause it:

- A login proxy such as Authelia, Authentik or Cloudflare Access sits in front of Termix. Let [the three plugin paths](/configure/reverse-proxy#login-proxies) through.
- The proxy changes the `Host` header. In nginx use `proxy_set_header Host $http_host;`.

## Termix asks you to make an admin account again

Termix found an empty data folder. Your data is usually still there, in another place.

- In Docker, check that the same volume is mounted on `/app/data`. Compose names volumes after the folder of the compose file, so moving the folder gives you a new, empty volume.
- From source, check `DATA_DIR` and that your `.env` file is loaded.

## The database does not open

The log says `Database decryption authentication failed`. The `DATABASE_KEY` does not match the database.

The keys are in the `.env` file in the data folder, unless you set them yourself. Put back the `.env` or the environment variable you used before. If you have a [full backup](/install/backup), restore it on an empty server.

Nothing can recover a lost key. Without `ENCRYPTION_KEY`, saved passwords and keys can't be opened.

## A host key changed

Termix remembers each server's host key. When the key is different, it stops and shows both fingerprints.

A reinstalled server gets a new key. If you did not expect a change, find out why before you accept it.

To accept it, open a terminal to the host and press Accept new key. You can also remove the old key on the [Known hosts](/guide/known-hosts) page.

## Updating from an old version

Termix 27.1.0 updates straight from 26.10.0 or newer. From anything older it refuses to start and changes nothing.

| You have       | Do this first                        |
| -------------- | ------------------------------------ |
| 26.10 or newer | Nothing. Update straight away.       |
| 2.9.x          | Start 26.12.2 once.                  |
| 2.8 or older   | Start 2.9.1 once, then 26.12.2 once. |

The 26.12.2 image is `ghcr.io/termix-ssh/termix:26.12.2`. Desktop installers are on the [26.12.2 release](https://github.com/Termix-SSH/Termix/releases/tag/v26.12.2). See [updating](/install/updating).

## A second server waits, then stops

Termix runs as one instance only. Two servers on the same database or data folder would break each other.

The second one says `Another Termix server is using this database` and waits up to two minutes for the first to stop. Stop the old one. After a crash, give it a moment: the old server's hold ends after 20 seconds.

If you are sure no other server runs and it still waits, `TERMIX_ALLOW_MULTIPLE_INSTANCES=true` skips the check. Use it only to get out of trouble, then remove it.

## Alerts on this device can't be turned on

Push notifications in a browser need HTTPS. Open Termix on an `https://` address, or see [HTTPS](/configure/https).

On an iPhone or iPad, add Termix to the Home Screen first. See [Termix on a phone](/guide/web-app).

## You still run guacd

Remote desktop is built into Termix now. It does not use guacd any more, so you can remove the guacd container and any `GUACD_` settings from your compose file.

## The address list locked you out

If you saved an [allowed address list](/security/your-server) that does not include you, run this on the server:

```bash
docker exec termix termix-recover allow-all-addresses
```

Or set `ALLOWED_ADDRESSES_OFF=true` and restart.

## You can't sign in

See [recovery](/security/recovery).
