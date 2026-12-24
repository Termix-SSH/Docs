---
title: OPKSSH
description: Sign in to hosts with short-lived OpenPubkey SSH certificates from your identity provider.
---

# OPKSSH

[OPKSSH](https://github.com/openpubkey/opkssh) lets you sign in to a host with your identity provider, like Google, Microsoft or your own Keycloak. Termix gets an SSH certificate that lasts 24 hours. There are no passwords or long-lived keys on your hosts.

## Before you start

- Each host needs OPKSSH installed and set up to trust your identity provider and your user. Follow the [OPKSSH install guide](https://github.com/openpubkey/opkssh#getting-started). Then allow yourself on the host, for example `sudo opkssh add root you@example.com google`.
- An OAuth client at your identity provider, with a client ID and secret.

## Set up the provider

1. Copy the Redirect URI from Settings, Connections, OPKSSH, under Advanced. It looks like `https://termix.example.com/plugin-api/opkssh/callback`. Register it as an allowed redirect URI with every identity provider you use.
2. Connect to an OPKSSH host once. Termix writes a starter config file the first time.
3. Edit the config file. In Docker it is `/app/data/plugin-data/opkssh/config.yml`. Add your provider:

   ```yaml
   providers:
     - alias: google
       issuer: https://accounts.google.com
       client_id: YOUR_CLIENT_ID
       client_secret: YOUR_CLIENT_SECRET
       scopes: openid email profile
       access_type: offline
       prompt: consent
   ```

   See the [OPKSSH config docs](https://github.com/openpubkey/opkssh/blob/main/docs/config.md) for other providers.

Leave `redirect_uris` out. In OPKSSH it only lists localhost ports for its own listener. Termix gives your identity provider the public Redirect URI itself.

## Use it on a host

1. Open the host and set Auth method to OPKSSH.
2. Connect. Sign in in the dialog that opens. The connection then carries on.

Finish within five minutes, or the sign in times out and you can try again. The certificate is kept for 24 hours, so you sign in about once a day. Files, Docker and other tools use the same certificate. Open a terminal first if they ask you to. To sign in again sooner, pick Forget OPKSSH sign-in from the host's menu.

## The opkssh program

Termix uses the opkssh program. It downloads its pinned version the first time you sign in and checks the checksum. For a server without internet, put the matching release file in the folder named by `OPKSSH_BUNDLED_DIR` before you start Termix. Keep its release file name. See [environment variables](/configure/environment-variables).

## Troubleshooting

- The config file can't be written: In Docker, make sure the user in the container can write to `/app/data`.
- The provider says the redirect URI is wrong: Register the exact Redirect URI, including `https`. Behind a reverse proxy, make sure it sends `X-Forwarded-Proto`.
- The host refuses the certificate: Check that the OPKSSH policy on the host lists your email and provider.
