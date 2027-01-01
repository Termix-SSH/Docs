---
title: Login and SSO
---

# Login and SSO

Sign in with your local account or choose a provider below the sign-in form. Notices such as an expired session appear as toasts. Under account security you can enroll an authenticator or passkey. Admins can require two-step login, see [login rules](#login-rules). For local recovery use `npm run recover` on the server.

## Authenticator codes and passkeys

In Settings, Account, press Enable under Two-step login. Scan the QR code and enter the six-digit code from your app. Save the backup codes. Each backup code works once if you lose the authenticator.

Choose Add Passkey to enroll a device or security key. Name it and follow the browser prompt. Pick Sign in with passkey at login. SSO-only accounts still use their identity provider.

## Add a provider

1. Open Settings, Login and press Add Provider.
2. Pick a Provider Type: OIDC, SAML, GitHub or Google.
3. Copy the Redirect URI shown in the form, like `https://termix.example.com/plugin-api/sso/callback`. Register it as the redirect or callback URL in your identity provider when you make the client there.
4. Fill in the fields below, turn on Enabled and press Save Provider.

Test settings checks the saved provider configuration locally. It does not sign in or contact the provider.

GitHub and Google only need a Client ID and Client Secret. Termix knows their URLs.

For SAML, see [SAML fields](#saml-fields).

## OIDC fields

| Field                        | What it is                                                                                                                                 |
| ---------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| Display Name                 | The button label.                                                                                                                          |
| Client ID, Client Secret     | From the client you made in your identity provider.                                                                                        |
| Issuer URL                   | The provider's issuer, like `https://auth.example.com/realms/main`.                                                                        |
| Authorization URL, Token URL | The provider's endpoints. Most providers list them at `<issuer>/.well-known/openid-configuration`.                                         |
| Override Userinfo URL        | Only if the provider's userinfo endpoint is somewhere unusual.                                                                             |
| User Identifier Path         | The claim that identifies a user. `sub` by default.                                                                                        |
| Username Path                | The claim used as their Termix username. `preferred_username` by default, then `name` if it is missing.                                    |
| Scopes                       | `openid email profile` by default. Add `groups` if your provider needs it for groups.                                                      |
| Group Claim                  | The claim with the user's groups, if it isn't `groups`, `roles` or `group`.                                                                |
| Allowed Users                | One email per line. Empty allows everyone the provider accepts.                                                                            |
| Admin Group                  | Members of this group are Termix admins. Checked on every sign in.                                                                         |
| Group roles                  | One `group:role` per line. The role is added at sign in and removed at the next sign in without the group. `OIDC_ROLE_MAP` wins over this. |
| Custom CA Certificate        | A PEM certificate, if your provider uses a private CA.                                                                                     |

## SAML fields

A SAML provider shows an ACS URL, like `https://termix.example.com/plugin-api/sso/saml/acs`, instead of a Redirect URI. In your identity provider, make a SAML app (also called a relying party trust or service provider) with:

- ACS or reply URL: the ACS URL from the form, with the HTTP-POST binding.
- Entity ID, audience or identifier: the Entity ID from the form, `https://termix.example.com/plugin-api/sso/saml/metadata` by default.
- Signed assertions. Termix refuses an assertion that is not signed.

Once saved, the form also shows a Metadata URL. Identity providers that can read SP metadata, like ADFS, can take the setup from it.

| Field                             | What it is                                                                                                |
| --------------------------------- | --------------------------------------------------------------------------------------------------------- |
| IdP Metadata URL                  | Optional. Press Fill from metadata to fill in the next three fields from it.                              |
| Sign In URL                       | The identity provider's SAML sign in URL for the HTTP-Redirect binding.                                   |
| IdP Entity ID                     | Optional. Answers from any other issuer are refused.                                                      |
| IdP Signing Certificate           | The PEM certificate the identity provider signs with. Paste the old and new one together during a change. |
| Entity ID                         | Termix's own entity ID. Leave empty for the default.                                                      |
| NameID Format                     | Optional, like `urn:oasis:names:tc:SAML:1.1:nameid-format:emailAddress`. Empty lets the provider pick.    |
| Need the whole answer signed      | Off by default: only the assertion has to be signed.                                                      |
| Request Signing Key, Certificate  | Optional. Only for providers that want signed sign in requests.                                           |
| User Identifier Attribute         | The attribute that identifies a user. Empty uses the NameID, or the email when the NameID is transient.   |
| Email, Username, Groups Attribute | Empty tries the usual names, like `email`, `mail`, `uid`, `groups`, `memberOf` and the ADFS claim URIs.   |

Allowed Users, Admin Group and Group roles work the same as for OIDC, with the groups from the Groups attribute.

Sign in has to start from Termix. Logins started from the identity provider's portal are refused. Signing out of Termix does not sign people out of the SAML provider.

## LDAP and Active Directory {#ldap}

LDAP and Active Directory are provider types in the same list as single sign-on. People sign in with their directory username and password. Nobody needs a separate Termix password.

Open Settings, Login, press Add provider and pick LDAP or Active Directory. Each enabled directory gets its own button on the sign in page. Test connection says whether the connection, TLS, the bind or the search failed.

| Field                                  | What it is                                                                                                               |
| -------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| Display name                           | Shown on the sign in button.                                                                                             |
| LDAP server, Port                      | Usually `389`, or `636` for LDAPS.                                                                                       |
| Encryption                             | LDAPS or StartTLS. None sends passwords in plain text, so use it only on a network you trust.                            |
| Bind DN, Bind password                 | The account Termix uses to look people up. Read access is enough. Type the password again if you change server settings. |
| User search base                       | Where to look for people, like `ou=users,dc=example,dc=com`.                                                             |
| User search filter                     | How to find a person, like `(uid={{username}})`, or `(sAMAccountName={{username}})` for Active Directory.                |
| Username attribute                     | Its value becomes the Termix username, like `uid` or `sAMAccountName`.                                                   |
| Group search base, Group filter        | Where and how to find groups. Only needed for an admin group or group roles.                                             |
| Admin group                            | Members are Termix admins, checked at every sign in. Use the group's `cn` or full DN.                                    |
| Allowed users                          | One username per line. Empty lets in everyone the search finds.                                                          |
| Default roles, Group roles             | Roles given on sign in, and `group:role` lines for roles that follow a group.                                            |
| CA certificate, Skip certificate check | For a private CA. Certificates are checked unless you skip the check, which is only for test directories.                |

If Auto-create external accounts is off, only people who already have an account can sign in this way. An admin can link an LDAP account to a local one in Settings, Users and roles. Use `$external.username` as a host's username to fill in the name someone signed in with.

If the filter matches more than one entry, the sign in is refused. An unknown name and a wrong password give the same answer. Directories and linked accounts from 26.12 keep working.

## Login rules {#login-rules}

Admins set these in Settings, Login. All are off until you turn them on. Rare ones are under Advanced.

| Rule                                      | What it does                                                                                                               |
| ----------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| Sign out after idle minutes               | Ends a session after that long without activity. The server ends it too, so a copied token stops working. 0 is off.        |
| Allow remember me                         | Off hides remember me and ignores devices remembered before.                                                               |
| End remembered sessions too               | Applies the session timeout to remember me sessions. Otherwise they last 30 days.                                          |
| Alert on a new device                     | Alerts people when their account signs in from a device not seen before. Each person can turn it off.                      |
| Require two-step login                    | Off, On a new device or At every login. People without a second factor set one up right after they sign in.                |
| Ask for a second factor before connecting | Off, Hosts marked for it (a switch in the host form) or Every host. Applies to terminal, remote desktop, files and Docker. |
| Minutes before asking again               | How long one entry of the second factor lasts for every host.                                                              |

How long a session lasts is the one session timeout setting. SSO and LDAP logins only need a second factor when Ask for a second factor after external logins is on. A passkey sign in with a PIN or fingerprint counts. The rules reach the web, desktop and mobile apps, but not a desktop app linked to a server for sync.

Rules saved in the Login Security plugin keep applying. If it had its own session length, the shorter one is used.

## Sign in page message {#sign-in-message}

An admin can show a short plain text message under the sign in form, like "Authorized use only", with Sign in page message in Settings, Login, under Advanced.

## Setting it with environment variables

You can set one OIDC provider with [environment variables](/configure/environment-variables) instead of the form, for config managed deployments. It is used when no providers are set up in the app. With `OIDC_ENV_OVERRIDE=true` it is the only one, even when others exist.
