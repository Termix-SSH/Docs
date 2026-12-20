---
title: Login and SSO
---

# Login and SSO

Sign in with your local account or choose a provider below the sign-in form. Notices such as an expired session appear as toasts. Under account security you can enroll an authenticator or passkey. Admins can require two-step login for local accounts. The `requireSecondFactor` rule accepts Off, New device or Always. SSO and LDAP logins are exempt unless second factors are also required after external login. For local recovery use `npm run recover` on the server.

## Authenticator codes and passkeys

In Settings, Security, choose Enable under TOTP Authenticator. Scan the QR code and enter the six-digit code from your app. Save the backup codes. Each backup code works once if you lose the authenticator.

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

| Field                        | What it is                                                                                              |
| ---------------------------- | ------------------------------------------------------------------------------------------------------- |
| Display Name                 | The button label.                                                                                       |
| Client ID, Client Secret     | From the client you made in your identity provider.                                                     |
| Issuer URL                   | The provider's issuer, like `https://auth.example.com/realms/main`.                                     |
| Authorization URL, Token URL | The provider's endpoints. Most providers list them at `<issuer>/.well-known/openid-configuration`.      |
| Override Userinfo URL        | Only if the provider's userinfo endpoint is somewhere unusual.                                          |
| User Identifier Path         | The claim that identifies a user. `sub` by default.                                                     |
| Username Path                | The claim used as their Termix username. `preferred_username` by default, then `name` if it is missing. |
| Scopes                       | `openid email profile` by default. Add `groups` if your provider needs it for groups.                   |
| Group Claim                  | The claim with the user's groups, if it isn't `groups`, `roles` or `group`.                             |
| Allowed Users                | One email per line. Empty allows everyone the provider accepts.                                         |
| Admin Group                  | Members of this group are Termix admins. Checked on every sign in.                                      |
| Custom CA Certificate        | A PEM certificate, if your provider uses a private CA.                                                  |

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

Allowed Users, Admin Group and group to role mappings work the same as for OIDC, with the groups from the Groups attribute.

Sign in has to start from Termix. Logins started from the identity provider's portal are refused. Signing out of Termix does not sign people out of the SAML provider.

## Setting it with environment variables

You can set one OIDC provider with [environment variables](/configure/environment-variables) instead of the form, for config managed deployments. It is used when no providers are set up in the app. With `OIDC_ENV_OVERRIDE=true` it is the only one, even when others exist.
