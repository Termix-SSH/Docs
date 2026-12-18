---
title: Snippets
---

# Snippets

Open the snippets list beside a terminal. Click a command to send it to that terminal without leaving the session. Running a snippet over a new connection needs edit access on a shared host.

## Make one

Add or edit commands right in the terminal side list. To send one to several terminals, select those terminals first. A run on several hosts appears as a job in the bottom bar. Open it to see Runs.

Open Snippets from the sidebar and add one with a name and the command. Put snippets in folders and drag them into the order you want.

A snippet can also be a Note: text that is pasted into the terminal without running, like a config block.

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
types the value into the terminal, so the shell and its history can see it there. If a secret is missing, the
snippet does not run.

## On connect

Set a Startup Snippet on a host and it runs in the terminal every time you connect. A snippet that asks for inputs is skipped.

## Share

Share a snippet or a whole folder with users or roles. They can run it but not change it. Handy for a team's standard commands.
