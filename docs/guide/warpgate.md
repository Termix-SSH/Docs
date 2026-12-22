---
title: Warpgate
description: Connect through a Warpgate SSH bastion and approve sign ins in the browser.
---

# Warpgate

[Warpgate](https://github.com/warp-tech/warpgate) is an SSH bastion. It can ask you to approve a sign in in the browser. Termix spots that step on any SSH host and shows a dialog with the link and security key. Open it, approve, and the connection carries on.

## Set up a host

1. Add the host with Warpgate's address and port.
2. Set the username in the form Warpgate expects, like `you:target-name`. See the [Warpgate docs](https://warpgate.null.page/).
3. Set the login you use with Warpgate, like a password.
4. To have Termix send the saved password for you, turn on Warpgate bastion under Advanced authentication.

With the switch on, only the browser approval is left. With it off, you answer Warpgate's password question yourself. Switches saved in 26.12 are kept.
