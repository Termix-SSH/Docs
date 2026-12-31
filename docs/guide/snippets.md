---
title: Snippets
---

# Snippets

Open the snippets list beside a terminal. Click a command to send it to that terminal without leaving the session. Running a snippet over a new connection needs edit access on a shared host.

## Make a snippet {#make-one}

Add or edit commands right in the terminal side list. To send one to several terminals, select those terminals first. A run on several hosts appears as a job in the bottom bar. Open it to see Runs.

Open Snippets from the sidebar and add one with a name and the command. Put snippets in folders and drag them into the order you want.

A snippet can also be a Note: text that is pasted into the terminal without running, like a config block.

## History {#history}

History keeps the last 50 versions of a snippet. Compare one with the current text and restore it. Only people who can edit the snippet can restore.

## Schedules {#schedules}

A snippet can run on its own. Open its menu, pick Schedule, then Add schedule.

1. Pick how often: every few minutes (5 or more), hourly, daily, weekly or a cron line.
2. Pick where: chosen hosts, a folder or a tag. A folder or tag is looked up each time, and only hosts you can edit are used.
3. Fill in every input, and set a time limit. The default is 10 minutes and the most is 720.

Results are in Runs, under the Scheduled filter. Termix alerts you when a scheduled run fails, and again when it works. A run missed while Termix was off is skipped, and a run that would need approval fails with a reason. You can have 25 schedules. An API key limited to some hosts can't make one.

A schedule of your own snippet follows its current text. A schedule of a snippet someone shared with you keeps the text it had when you made it. When the owner changes it you see Newer version available, and you choose when to use it.

## Variables

Snippets can fill in parts of the command when they run:

| Variable           | Becomes                                                                      |
| ------------------ | ---------------------------------------------------------------------------- |
| `$HOST`            | The host's address.                                                          |
| `$USER`            | The SSH username.                                                            |
| `$PORT`            | The SSH port.                                                                |
| `$NAME`            | The host's name in Termix.                                                   |
| `${INPUT_1:Label}` | Something you type in before it runs. `Label` is the question you are asked. |

```bash
journalctl -u ${INPUT_1:Service} --since "${INPUT_2:Since}" -n 200
```

When a snippet has inputs, Termix asks for them and shows a preview before running.

## Secrets

Keep keys and passwords out of your snippets. Open the snippet settings, add a secret under Secrets, then use it
in any command as `{{NAME}}`:

```bash
SOPS_AGE_KEY={{SOPS_AGE_KEY}} sops -d secrets.enc.yaml
```

Secrets are stored encrypted on the server, belong to you only and are never shown again after you save them. They
are not synced to the desktop app. When a snippet runs, Termix fills in your own value, so a shared snippet uses the
secret of whoever runs it. Every use is written to the audit log with the names, never the values.

A run on hosts fills the secret on the server and hides the value in the output it shows you. A run in a terminal
types the value into the terminal, so the shell and its history can see it there, and a session recording keeps it
if the terminal shows it. Termix leaves the line out of its own command history. If a secret is missing, the snippet
does not run.

## On connect

Set a Startup Snippet on a host and it runs in the terminal every time you connect. A snippet that asks for inputs is skipped.

## Share

Share a snippet or a whole folder with users or roles. They can run it but not change it. Handy for a team's standard commands.
