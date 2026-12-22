---
title: Tailscale SSH
description: Connect to hosts with your Tailscale identity, with no passwords or keys in Termix.
---

# Tailscale SSH

With [Tailscale SSH](https://tailscale.com/kb/1193/tailscale-ssh), Tailscale checks who is connecting and your tailnet's ACL decides if it is allowed. Termix stores no password or key. The Termix server has to be on the tailnet.

## Set it up

1. On the host, run `tailscale set --ssh`.
2. In Termix, set the host's Auth method to Tailscale. It is also in Quick Connect.
3. Set the username to a Unix user your tailnet's SSH ACL lets you use. It doesn't have to be root.

## Check mode

If your ACL uses `check` mode, the terminal shows Browser check required. Press Open login link, sign in, and it carries on. Termix waits up to 30 minutes. Files, Docker and other tools ask you to finish the check in a terminal first.

## The +password retry

Tailscale suggests adding `+password` to the username for clients that don't handle its login well. If the first try is refused, Termix retries once that way on its own. The password is ignored.

## Import tailnet devices

Importing devices is now a [host source](/guide/host-sources#tailscale). It adds your devices as hosts and keeps them in sync.

## Troubleshooting

Check that Tailscale runs on the host, that SSH is on with `tailscale set --ssh`, and that your ACL allows the Termix server's tailnet identity to reach that user.
