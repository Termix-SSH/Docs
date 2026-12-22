---
title: Secret manager
description: Keep passwords and keys in a password manager and let Termix read them when you connect.
---

# Secret manager

With the Secret manager choice, a host or credential holds a reference instead of the password or key. Termix asks your password manager for the real value each time you connect. It is never stored in Termix.

## Sources

| Source                                        | Reference                                      |
| --------------------------------------------- | ---------------------------------------------- |
| 1Password Connect                             | `op://<vault>/<item>/<field>`                  |
| Bitwarden or Vaultwarden, each user signs in  | `bw://<item name or id>/<field>`               |
| Bitwarden or Vaultwarden through `bw serve`   | `bw://<item name or id>/<field>`               |
| Bitwarden Secrets Manager                     | `bws://<secret id>`                            |
| HashiCorp Vault or OpenBao, KV version 1 or 2 | `vault://<mount>/<path>#<key>`                 |
| Infisical, cloud or self-hosted               | `infisical://<project id>/<env>/<path>/<NAME>` |
| KeePass file (.kdbx)                          | `kdbx://<group>/<entry>#<field>`               |
| AWS Secrets Manager                           | `aws-sm://<name or ARN>#<json key>`            |
| Azure Key Vault                               | `azkv://<secret name>/<version>`               |
| Google Cloud Secret Manager                   | `gcpsm://<project>/<secret>/<version>`         |

For `bw://`, the field is `username`, `password`, `totp`, `notes`, `uri`, `privatekey` (SSH key items, with each user sign in only) or the name of a custom field. KeePass reads Password unless you add `#UserName`, `#URL`, `#Notes` or a custom field. AWS gives the whole secret unless you add `#key` for a JSON secret. Azure and Google read the latest version unless you add one.

## Add a source

Open Credentials, then Secret sources, and press New source. Pick the type, fill in a name, the address and the login, then press Test.

Make a login that can read only what you need:

- 1Password: run a [1Password Connect](https://developer.1password.com/docs/connect/get-started/) server and make an access token with read access to the vaults.
- Infisical: a machine identity with Universal Auth and access to the project.
- Bitwarden Secrets Manager: a machine account with access to the projects and an access token for it.
- Vault or OpenBao: a token, or an AppRole role ID and secret ID, with a policy that can read the KV paths. Add a namespace on Vault Enterprise or HCP.
- Bitwarden or Vaultwarden with `bw serve`: run the Bitwarden CLI as `bw serve` somewhere Termix can reach, log in and unlock the vault. Keep it on a private network. Everyone who uses a shared source reads that one vault.
- KeePass: put the .kdbx file where Termix can download it over http or https, like a WebDAV share or a Nextcloud link. Termix never reads a file from the server's disk. Add the web login if the address needs one, and the master password, a key file or both.
- AWS: an access key of an IAM user or role that may call `secretsmanager:GetSecretValue` and `secretsmanager:ListSecrets`. The address is your region's endpoint, like `https://secretsmanager.eu-west-1.amazonaws.com`. Add a session token for temporary keys.
- Azure: an app registration with a client secret, with Get and List on secrets in the vault. The address is the vault, like `https://my-vault.vault.azure.net`.
- Google Cloud: a service account with the Secret Manager Secret Accessor role and its JSON key file.

Login details are encrypted on the server and never shown again. To change part of a login, type the whole login again. Admins can share a source with all users.

## Use it on a host or credential

Pick Secret manager in the Authentication section, choose whether it is used as a password or an SSH key, then browse a source or type a reference. Test reads the secret and tells you if it works, without showing it. Many Vault tokens can only list under some paths, so type a start path like `secret/myapp` if browsing is refused. You can also type a reference in the username field.

The value is cached for a minute. Your own source is used first. If you have none of that type, a shared one is. When a host is shared with you, it uses the owner's source.

## Each user's own Bitwarden vault

An admin adds a source of type Bitwarden or Vaultwarden (each user signs in) with the server address, and shares it. Unlock lasts sets how many hours a user stays unlocked (8 if empty). The SSO identifier is your organization identifier, if your server asks for one.

Each user unlocks their own vault once per session, from the source or from Unlock vault in Find anything. They only see what their own account can see. Pick a way to sign in and add your master password:

- SSO: press Open sign in and log in with your identity provider. The window ends on a `localhost:8065` page that can't load. Copy its address, paste it in and unlock. Vaultwarden needs `SSO_ENABLED`.
- Email: your account email and master password. Termix asks for a two-step login code when needed.
- API key: your personal API key from Account settings, Security, Keys. This skips two-step login.

Your vault key is kept encrypted until the session ends. Lock ends it early.

## KeePass limits

A file may be up to 10 MB, 32 MB when unpacked. It may use up to 256 MiB of Argon2 memory or 200 million AES rounds, and open within 30 seconds. An opened file is kept in memory for 5 minutes, so a change shows up after that.

## Private addresses

A source on your own network has to be listed first. An admin adds its host under Private endpoint allowlist in Settings, Connections, Secret sources, under Advanced, one per line. `localhost`, `127.0.0.1`, `::1` and `host.docker.internal` are on the list at first.

## Troubleshooting

- No secret source is set up: add one of that type, or ask an admin to share one.
- Blocked address: add the server to the private endpoint allowlist.
- The vault is locked: with `bw serve`, unlock it there. With each user sign in, unlock your own vault in Termix.
- Too many failed attempts: wait 15 minutes.
