---
title: Alerts
---

# Alerts

Open Alerts to see what needs attention across your hosts.

## The inbox

Open Alerts from the sidebar. Each alert has a severity (info, success, warning or critical), where it came from and when. Filter by unread, severity or source, and search.

New alerts also pop up while you use Termix. Pick which ones under Alert popups in Settings, Alerts: all, warnings and critical (the default), critical only, or none. They always land in the inbox either way.

Add the Alert Feed widget to your homepage to see the latest ones there.

## Channels

A channel is somewhere outside Termix an alert can go. Add them under Channels:

| Type     | You need                                                                                               |
| -------- | ------------------------------------------------------------------------------------------------------ |
| Webhook  | A URL. Termix sends a JSON body for each alert. You can set the method and headers.                    |
| ntfy     | A server URL and topic, plus a token if the topic is protected.                                        |
| Discord  | A webhook URL, from the Discord channel's settings under Integrations.                                 |
| Telegram | A bot token from BotFather and the chat ID to post in.                                                 |
| Slack    | An incoming webhook URL from the Incoming Webhooks app.                                                |
| Teams    | A workflow URL. In the channel, add the workflow Post to a channel when a webhook request is received. |
| Gotify   | The server URL and an app token.                                                                       |
| Pushover | An application token and your user or group key.                                                       |
| Matrix   | The homeserver URL, a room ID like `!abc:matrix.org`, and the access token of an account in the room.  |
| Email    | One or more addresses. An admin has to set up SMTP first.                                              |
| Browser  | Made for you when you turn on [alerts on a device](/guide/web-app#alerts).                             |

Send a test checks a channel works. A webhook or server on a private address needs Allow a private network address on the channel, and an admin has to allow that address.

If a channel is busy or cannot be reached, Termix tries again after 1, 5 and 30 minutes. A wrong token or address is not retried. Long alerts are cut to what the service takes.

### Quiet hours and summaries {#quiet-hours}

Each channel can have quiet hours. Only critical alerts come through then, and the rest arrive as one summary after. A channel can also send one daily or weekly summary in place of one message per alert. Critical alerts still go right away unless you turn that off, and an empty summary is not sent unless you ask for it.

## Maintenance {#maintenance}

To stop alerts while you work on something, open a host's menu, More, Mute alerts, or the same on a folder. Alerts, Maintenance lists what is muted. Mute for 1 hour, 4 hours, until a time, or every week. You need edit access to the host.

Muted alerts are not sent or popped up, but they stay in History. Time in maintenance does not count against [online history](/guide/stats#online-history). If the trouble is still there when the mute ends, you hear about it then.

## Delivery rules

A rule picks which alerts go to which channels. Under Delivery rules, set:

- Alerts to send: `*` for everything, `automations.*` for everything from Automations, or one exact kind.
- At least: the lowest severity to send.
- Send to: one or more of your channels.

Without rules, alerts only show in the inbox.

When the trouble ends, the message saying so goes to the channels that heard about the problem.

A rule can repeat an alert every so many minutes, up to a number of times, until it is read or the trouble ends. If nobody reads it, it can then go to a second channel. Reading it on the web, the phone or from the link in the message stops the repeats. The link works for 7 days. If the message has no link, set the Termix address in the Alerts settings.

## Alerts from hosts

Termix raises a critical alert when a host's SSH key changes, once for each change. It can also alert you when many logins to a host fail. Turn on Failed logins in the host's Host Metrics settings and set how many within how many minutes. The SSH user needs to read the login log (the `adm` group), or the host needs a saved sudo password.

### Hosts going offline {#hosts-offline}

With status checks on, a host's owner gets an alert when it goes offline and another when it is back. An admin can turn this off under Alert when a host goes offline in Host Status settings.

- When 5 or more hosts drop together, or all of your checked hosts, you get one alert for them. The network Termix runs on is the likely cause.
- A host that goes offline 4 times in an hour gets one alert saying it keeps going up and down. The next one comes once it has stayed the same for 15 minutes.
- After a restart, or after the computer Termix runs on slept, an offline host gets 90 seconds before you hear about it.
- A restart does not repeat alerts, and a change that happened while Termix was off is still told.

### Alert on SSH logins

In [Log Search](/plugins/log-search), select the hosts to check and search for `Accepted publickey` or `Accepted password` in the journal or authentication logs. To match both, turn on Regex and use `Accepted (publickey|password) for `. Run the search first to confirm the wording on your hosts.

Save the search, turn on Alert me when it finds lines, and set Lines needed to 1. Pick an alert channel under Also send to, or add an Alerts delivery rule for `log-search.match`. Log Search sends one alert when matches start and can alert again after a check with no matches.
