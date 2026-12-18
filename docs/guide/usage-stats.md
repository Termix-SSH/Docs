---
title: Usage statistics
---

# Usage statistics

Server reports are on by default. Turn off Share anonymous usage statistics during setup or in Settings. Set `ENABLE_TELEMETRY=false` to keep it off.

## What is sent

Admins choose in Settings, Usage stats:

| Setting                    | Sends                                                                                                                            |
| -------------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| Include platform info      | Operating system, CPU architecture, Node.js version, database type, and how Termix is installed (Docker, desktop app or server). |
| Include feature usage      | How many times each kind of tab was opened and how many SSH logins happened since the last report.                               |
| Include installed features | Which plugins are on and their versions.                                                                                         |

Each report also carries the Termix version, host and user counts, and a random instance ID, so one install's reports can be counted together. Reset instance ID makes a new one.

Each user can leave their own tab counts out with Include my feature usage in their settings.

## See it first

Preview report shows exactly what the next report contains. Send now sends one straight away.

## Where it goes

Reports go to Termix's [PostHog](https://posthog.com/) project. To send them to your own PostHog instead, set `POSTHOG_API_KEY` and `POSTHOG_HOST`.
