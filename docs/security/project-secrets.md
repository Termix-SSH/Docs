---
title: Project secrets
description: How the Termix project stores, limits and rotates its own keys and tokens.
---

# Project secrets

This is about the secrets of the project itself. For the keys on your server see [Data and keys](data-and-keys.md).

## Where they are kept

- No secret is ever committed. Secret scanning with push protection is on for every public repo.
- CI secrets are kept in GitHub environments that only set branches can use. Release signing needs an approval.
- Workflows push and release with a short lived GitHub App token, not with personal tokens.
- The root signing keys are offline and never touch a server or a build machine. See [Signing keys](signing-keys.md).
- npm publishing uses trusted publishing, so there is no npm token.

## Who can reach them

Only the people listed in [governance](https://github.com/Termix-SSH/.github/blob/main/GOVERNANCE.md#who-has-access), each with the least access that does the job.

## Rotating

- Online signing keys are replaced about once a year, before their certificates run out.
- Other tokens are replaced when they expire, when someone who knew them loses access, and at once if there is any sign of a leak.
- A leaked key or token is revoked first, then replaced. Releases and plugins signed with a leaked key go on the revocation list.
