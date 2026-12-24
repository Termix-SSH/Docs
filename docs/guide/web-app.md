---
title: Termix on a phone
description: Use the web app on a phone, install it and get alerts on your device.
---

# Termix on a phone

Termix works in a phone browser. There is also a [mobile app](/mobile).

## Install it

Open Termix in your browser and use Install app or Add to Home Screen. It then opens like any app. Long press its icon for Hosts, Quick Connect and Last host.

![Host list on a phone](/img/guide/phone.png)

If the server can't be reached, you see a page that says so. It tries again by itself. Retry tries now, and Open without this page goes to Termix as usual.

## Alerts on this device {#alerts}

A browser or installed web app can show alerts even with Termix closed.

1. Open Termix over [HTTPS](/configure/https) or through a [reverse proxy](/configure/reverse-proxy).
2. On iPhone and iPad, add it to the Home Screen first and open it from there.
3. In Settings, This device, turn on Alerts on this device and allow notifications.
4. Pick which alerts, and turn on Hide details if the notification should only say there is a new one. Press Send a test.

Each device shows up in Alerts, Channels as type Browser, so it can have [quiet hours and summaries](/guide/alerts#quiet-hours). Signing out turns it off.

The messages go through your browser's push service (Google, Apple or Mozilla), encrypted. The Termix server needs to reach it over HTTPS.

## Keep the screen on

In Settings, This device, turn on Keep the screen on to stop the phone sleeping while a session is open. It needs HTTPS, and not every browser can do it.

The desktop app has its own notifications, see [desktop app](/guide/desktop-app).
