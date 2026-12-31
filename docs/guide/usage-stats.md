---
title: Usage statistics
---

# Usage statistics

Server reports are on by default. Turn off Share anonymous usage statistics during setup or in Settings. Set `ENABLE_TELEMETRY=false` to keep it off.

## What is sent

One switch in Settings, Usage stats decides. When it is on, a report goes out once a day with:

- The Termix version, and how many hosts and users there are.
- Operating system, CPU architecture, Node.js version, database type, and how Termix is installed (Docker, desktop app or server).
- How many times each kind of tab was opened and how many SSH logins happened since the last report.
- Which plugins are on and their versions.
- A random instance ID, so one install's reports can be counted together.

It never has usernames, host names or logins. PostHog is told not to look up where the address is and not to make a profile.

If you left a part out in an older version, it stays left out.

Each user can leave their own tab counts out with Include my feature usage in Settings, Account.

## See it first

Preview report shows exactly what the next report contains.

## Where it goes

Reports go to Termix's [PostHog](https://posthog.com/) project. To send them to your own PostHog instead, set `POSTHOG_API_KEY` and `POSTHOG_HOST`.
