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

Send a test checks a channel works.

## Delivery rules

A rule picks which alerts go to which channels. Under Delivery rules, set:

- Alerts to send: `*` for everything, `automations.*` for everything from Automations, or one exact kind.
- At least: the lowest severity to send.
- Send to: one or more of your channels.

Without rules, alerts only show in the inbox.

### Alert on SSH logins

In [Log Search](/plugins/log-search), select the hosts to check and search for `Accepted publickey` or `Accepted password` in the journal or authentication logs. To match both, turn on Regex and use `Accepted (publickey|password) for `. Run the search first to confirm the wording on your hosts.

Save the search, turn on Alert me when it finds lines, and set Lines needed to 1. Pick an alert channel under Also send to, or add an Alerts delivery rule for `log-search.match`. Log Search sends one alert when matches start and can alert again after a check with no matches.
