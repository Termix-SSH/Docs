---
title: Host metrics and status
---

# Host metrics and status

Open Host Metrics from a host. Status shows whether the host responds. The metrics tab shows how busy the machine is.

## Host status

The dot beside a host shows whether its port responds. Termix checks through jump hosts without logging in. An open session also counts as online. Change the interval in Host Status settings or override it for a host.

### Online history {#online-history}

With status checks on, Termix records when a host goes down and comes back. The Online history card on the host's Overview (you can add it to Host metrics too) shows the share of time online over 7, 30 or 90 days, a bar per day and a list of outages. Time when Termix was off, checks were paused or the host was in [maintenance](/guide/alerts#maintenance) is not counted. History is kept for 90 days, and an admin can change that in Host Status settings. The host list has an Online 30 days column.

## Supported systems

Metrics work on Linux, Windows with OpenSSH, macOS and FreeBSD. On Windows, an administrator account sees everything. A normal user doesn't see temperature or page file use, and reading logins needs rights to the event log. TCP, HTTP and disk health checks need Linux, macOS or FreeBSD, so Windows has script checks only. The disk breakdown and top memory cards are not on Windows. Temperature is often missing on Windows, and macOS needs extra tools for it.

## Layout

Choose Live, 1h, 6h, 24h or 7d to set the time range for all charts. Press Edit to arrange cards and Done to finish. The page is made of cards on a 12 column grid. Drag them to move them, resize them, and turn cards on or off. The layout is saved per host.

In Edit mode, move cards and resize them by their left, right or bottom edge or the bottom right corner. A dashed outline shows where a card will land, and only the cards in its way move down. Widths are whole columns and heights snap to nearby cards. You can also move and resize with the arrow keys, change each card's presentation settings, and undo or redo changes with Ctrl+Z and Ctrl+Y.

In the dashboard's edit mode, Layout templates saves your current layout as one of up to 50 private templates and copies it once to up to 100 hosts you can access. It replaces only your own layouts on those hosts; later template changes or deletion do not affect them. On hosts you own, applying a template also updates the enabled widgets used by the mobile view; shared-host settings and sampling intervals stay unchanged.

## Processes and ports

Search the Processes card. Switch between List and Tree, or sort by a column. Use a process row menu to copy its name or PID, or send it a signal after confirming. The Ports card has search and a protocol filter.

## Updates and restarts

Termix shows how many updates are waiting, how many are security updates and whether the machine needs a restart. It reads this from apt, dnf or yum, apk, pacman and zypper, at most every 6 hours, and never refreshes the package lists itself. Filter the host list with Only hosts with updates waiting in its View menu.

### Install updates {#install-updates}

Pick Install updates from the host's menu, under More, from the menu on Host metrics, or for the hosts you selected on the Hosts page. Termix refreshes the package lists and shows what will change before anything is installed. It warns when the list has a new kernel, and when Termix itself runs on that host.

It works with apt, dnf, yum, zypper, pacman, apk, FreeBSD pkg and Windows Update, where the first search can take several minutes. Only security updates is there for apt, dnf, yum, zypper and Windows. Termix keeps your changed config files, never removes packages you no longer need and never moves a host to a new release of its system. Systems that update as a whole image, like Fedora Silverblue, are not supported.

A job in the bottom bar follows the update. The update runs on the host itself, so it goes on when the connection drops or Termix restarts, and the job picks it up again. Open the job to see the result and the output of each host. With many hosts, Termix updates a few at a time and goes on when one fails.

### Restart and shut down {#restart}

Restart host and Shut down host are in the same menus and always ask first. The restart job waits until the host answers again and shows how long it took. If the host is not back in time, the job fails and you get an alert.

Termix counts the time as planned, so [Alerts](/guide/alerts) sends nothing about the host being offline. After Shut down it stays quiet until the host is on again. Termix can only turn it on again with Wake-on-LAN, if that is set up.

### Who can do this

You need to own the host or have edit access to it, and it needs SSH. The login must be root, an administrator, or allowed to use sudo. If sudo needs a password Termix doesn't know, it asks and forgets it when the run ends. The audit log records each update, restart and shut down with the host and the result.

## History

The clock button on a card opens its history chart: the last 1 hour, 6 hours, 24 hours, 7 days, 30 days, or a range you pick.

To compare hosts, open a chart menu and pick Compare with other hosts, or select hosts on the Hosts page. You can compare up to 8, over 1 hour to 7 days. Export CSV in the chart menu downloads the numbers, with network in bytes per second. View access to a host is enough for both.

Samples are taken while someone is looking at a host, every 30 seconds by default. Admins set Metrics interval and History retention, 7 days by default, in Settings, Connections, under Host metrics. A host can set its own interval.

## Health checks

Health checks test a URL, a TCP port or the health of the disks from the host, and show when one fails. [Automations](/plugins/automations) can act on a check changing.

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
