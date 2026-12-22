---
title: SSH certificates
description: Sign in to hosts with short-lived certificates from HashiCorp Vault, OpenBao or step-ca.
---

# SSH certificates

The SSH certificate auth method signs you in with a short-lived certificate from [HashiCorp Vault](https://www.vaultproject.io/), [OpenBao](https://openbao.org/) or [step-ca](https://smallstep.com/docs/step-ca/). You sign in with your identity provider in the browser, the server signs a throwaway key, and Termix uses it. No token, password or long-lived key is stored.

## Before you start

- Vault or OpenBao: the SSH secrets engine set up to sign client keys, and the OIDC auth method set up with your identity provider. See the Vault docs for [signed certificates](https://developer.hashicorp.com/vault/docs/secrets/ssh/signed-ssh-certificates) and [OIDC](https://developer.hashicorp.com/vault/docs/auth/jwt), or the OpenBao docs for [signed certificates](https://openbao.org/docs/secrets/ssh/signed-ssh-certificates/) and [OIDC](https://openbao.org/docs/auth/jwt/).
- step-ca: SSH certificates turned on, and an OIDC provisioner. See [smallstep's SSH guide](https://smallstep.com/docs/tutorials/ssh-certificate-login/).

## Trust the CA on your hosts

Each host has to trust the key that signs the certificates. Save the public key to a file on the host.

Vault or OpenBao (the path is your SSH secrets mount):

```bash
sudo curl -o /etc/ssh/trusted_user_ca.pub https://vault.example.com/v1/ssh-client-signer/public_key
```

step-ca, from a machine that has run `step ca bootstrap`:

```bash
step ssh config --roots | sudo tee /etc/ssh/trusted_user_ca.pub
```

Then point sshd at it in `/etc/ssh/sshd_config` and restart sshd:

```
TrustedUserCAKeys /etc/ssh/trusted_user_ca.pub
```

The certificate's principals have to include the user you log in as, unless your sshd maps them with `AuthorizedPrincipalsFile`.

## Allow the redirect URI

Copy the redirect URIs from Settings, Connections, SSH certificates, under Advanced.

- Vault and OpenBao: add it to `allowed_redirect_uris` on each OIDC role Termix signs in with. It looks like `https://termix.example.com/plugin-api/vault/oidc/callback`.
- step-ca: register it with the identity provider behind the provisioner. It looks like `https://termix.example.com/plugin-api/step-ca/callback`.

## Make a certificate profile

A profile says which server signs. Open Credentials, then Certificate profiles, and press New profile.

For Vault or OpenBao:

| Field             | What it is                                                             |
| ----------------- | ---------------------------------------------------------------------- |
| Kind              | HashiCorp Vault or OpenBao.                                            |
| Server address    | Like `https://vault.example.com`.                                      |
| Namespace         | For Vault Enterprise or OpenBao namespaces.                            |
| OIDC auth mount   | Where the OIDC auth method is mounted. `oidc` by default.              |
| OIDC role         | The role to sign in with.                                              |
| SSH secrets mount | Where the SSH engine is mounted. `ssh-client-signer` by default.       |
| SSH signer role   | The SSH role that decides the certificate's principals and extensions. |
| Valid principals  | Principals to ask for, separated by commas.                            |
| Key type          | The type of the throwaway key. `ssh-ed25519` by default.               |

For step-ca:

| Field                                        | What it is                                                                          |
| -------------------------------------------- | ----------------------------------------------------------------------------------- |
| CA URL                                       | The https address of your CA.                                                       |
| Root fingerprint (SHA-256)                   | From `step ca bootstrap` or `step certificate fingerprint root_ca.crt`.             |
| OIDC provisioner name                        | The provisioner's name on the CA.                                                   |
| Require the host username in the certificate | On by default. Turn it off when the server maps other principals to the login name. |

People with the `vault.share` permission can share a profile with everyone. Admins have it at first. Profiles sync with the desktop app.

## Use it on a host

Set Auth method to SSH certificate and pick a Certificate profile. When you connect, sign in in the browser and the connection carries on. The certificate is kept until it expires.

A host can only use a profile its owner made or one that is shared. The credential form and Quick Connect do not offer SSH certificates.

## Servers on your own network

A profile you made and did not share may only reach a public address. An admin can add your Vault, OpenBao, step-ca or identity provider under Allowed private signer hosts in Settings, Connections, SSH certificates, under Advanced. Shared profiles, and profiles made by people who can share, may already reach their own server. For step-ca, an identity provider on your network still has to be listed.

## Coming from Vault or Step CA

Hosts that used the Vault or Step CA methods in 26.12 move to SSH certificate on their own at the first start. Vault profiles and cached certificates are kept. The Step CA settings become one shared profile. The redirect URIs stay the same, so you don't need to change your identity provider.
