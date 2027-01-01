---
title: Your account
description: Password, second factors and your data.
---

# Your account

Open Account from your account menu, or choose Account in Settings.

## Profile {#account}

Your display name and email. Password reset codes go to this email when the server can send email. Changing the email asks for your password.

If you sign in with OpenID Connect, Google or GitHub, your picture from there shows in the sidebar, the user list and sharing lists. Termix fetches it when you sign in. Turn off Profile picture to show the person icon instead.

## Security {#security}

- Change your password. New ones need at least 8 characters, see [passwords](/security/your-server#passwords).
- Add a second factor: an authenticator app with [TOTP](/guide/login), or a passkey or security key with [Passkeys](/guide/login).
- Make [API keys](/guide/api-keys) under Access.
- Under Access, Advanced: your open sessions and your sign in history, with the last 50 sign ins and the last 50 failed tries.

Delete account removes your account and everything in it, for good.

## Sign in methods

Other sign-in options include [Single sign-on](/guide/login) (OpenID Connect, GitHub, Google), [LDAP](/guide/login#ldap) and [Termix Identity](/plugins/termix-identity). Admins turn these on. An admin can also link an SSO or LDAP account to a local one, so both work.

If you sign in with SSO or LDAP, use `$external.username` as a host's username to fill in the name you signed in with.

## Your data {#your-data}

Under Your data:

- Export downloads your hosts, credentials and settings, only what you own.
- Import loads such a file, on this server or another.

The passwords in the file can be read by anyone who has it. Keep it safe. To copy a whole server, use a [full backup](/install/backup).

In the desktop app this page also has [desktop sync](/configure/desktop-sync).

## Forgot your password

If Allow Password Reset is on, use Forgot password on the sign in page. The code is emailed to you when the server can send email and your account has an address. Otherwise it is written to the server log, so you need the logs or an admin who has them. An admin can also reset your password in Settings, Users and roles.
