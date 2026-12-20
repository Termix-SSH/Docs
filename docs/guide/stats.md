---
title: Host metrics and status
---

# Host metrics and status

Open Host Metrics from a host. Status shows whether the host responds. The metrics tab shows how busy the machine is.

## Host status

The dot beside a host shows whether its port responds. Termix checks through jump hosts without logging in. An open session also counts as online. Change the interval in Host Status settings or override it for a host.

## Layout

Choose Live, 1h, 6h, 24h or 7d to set the time range for all charts. Press Edit to arrange cards and Done to finish. The page is made of cards on a 12 column grid. Drag them to move them, resize them, and turn cards on or off. The layout is saved per host.

In Edit mode, move cards and resize them by their left, right or bottom edge or the bottom right corner. A dashed outline shows where a card will land, and only the cards in its way move down. Widths are whole columns and heights snap to nearby cards. You can also move and resize with the arrow keys, change each card's presentation settings, and undo or redo changes with Ctrl+Z and Ctrl+Y.

In the dashboard's edit mode, Layout templates saves your current layout as one of up to 50 private templates and copies it once to up to 100 hosts you can access. It replaces only your own layouts on those hosts; later template changes or deletion do not affect them. On hosts you own, applying a template also updates the enabled widgets used by the mobile view; shared-host settings and sampling intervals stay unchanged.

## Processes and ports

Search the Processes card. Switch between List and Tree, or sort by a column. Use a process row menu to copy its name or PID, or send it a signal after confirming. The Ports card has search and a protocol filter.

## History

The clock button on a card opens its history chart: the last 1 hour, 6 hours, 24 hours, 7 days, 30 days, or a range you pick.

Samples are taken while someone is looking at a host, every 30 seconds by default. Admins set Metrics interval and History retention, 7 days by default, in Settings, Host Metrics. A host can set its own interval.

## Health checks

Health checks test a URL or a TCP port from the host, and show when one fails. [Automations](/plugins/automations) can act on a check changing.

Checks run in the background on their own schedule, every 5 minutes by default. Set Check every (minutes) when you edit the checks, down to 1 minute. They also run when you open the card or press Run. Scheduled checks run as the user who saved them, and are skipped while metrics are off for the host, while that user can no longer reach it, or when the host's login needs a code typed in.

When a check starts failing or comes back, the user who saved it gets an alert in [Alerts](/guide/alerts).

### Script checks

A Script check runs your own command on the host and shows what it returns. Pick how to read it:

- Pass on exit code 0: passes when the command succeeds, for example `systemctl is-active auditd`.
- Number: reads the last number the command prints. Set Warn at and Fail at to color it, and Low is bad when a low
  value is the problem, like free space. For example `df --output=pcent /var/log/audit | tail -1` with unit `%`.
- Show output: shows the first line the command prints, and fails on a non zero exit code.

Turn on Show on dashboard for a check to see its latest result in the host's row of the dashboard's host list, next to CPU, RAM and disk. If any of those checks warns or fails, the host's status badge shows Warning or Failing instead of Online. The dashboard only reads results that were already stored, so checks run on their own schedule or when you press Run. Each user picks their own dashboard checks.

The command runs as the SSH user, with a 15 second limit. A number check fails only past Fail at, so an alert is
sent when it crosses that line.

![Host metrics and status](/img/guide/stats.png)
