---
title: Dashboard
---

# Dashboard

Open Dashboard from the sidebar. Service links and widgets share the same grid.

## Edit it

1. Press Edit.
2. Add a card and pick its type. Drag it where you want and drag its corner to resize.
3. Click a widget's settings to configure it.
4. Use Undo or Redo while editing. Press Done to lock the grid.

Use a Folder widget as a background card to group widgets together.

## Widgets

| Widget                                           | Shows                                                              |
| ------------------------------------------------ | ------------------------------------------------------------------ |
| Host Status, Host Grid                           | Live status and metrics for one host, or all of them.              |
| Quick Connect                                    | Buttons to open a terminal, files, Docker and more for your hosts. |
| SSH Terminal                                     | A live terminal to a host.                                         |
| Ping Status                                      | Whether URLs or services answer.                                   |
| Service Link, Service Grid, Link Tree, Bookmarks | Links to your services.                                            |
| Dashboard Links                                  | Your dashboard service links.                                      |
| Search Bar, Search Shortcuts                     | Search Google, DuckDuckGo, Bing or your own engine.                |
| Clock, Calendar, Countdown                       | Time and dates.                                                    |
| Weather                                          | The weather for a place.                                           |
| RSS Feed                                         | Items from an RSS or Atom feed.                                    |
| Notes, Markdown Notes, Text Banner               | Text and headings.                                                 |
| Image, iFrame Embed                              | An image or any web page.                                          |
| Custom API                                       | Data from any JSON API.                                            |
| Recent Activity, System Overview, Termix Uptime  | What is happening in Termix.                                       |

You can also add Docker Manager, File Manager, Tunnel Manager, Metrics Chart and Alert Feed.

## Private addresses

Ping Status and Custom API run from the Termix server. To keep them from poking around your internal network, private and loopback addresses are blocked unless an admin allows them. In Settings, Homepage, list exact hostnames or IPs under Allowed private hosts, without schemes, ports or paths.

If those hosts use a certificate from your own CA, paste it under Private certificate authority. Certificates are still checked.

![Dashboard](/img/guide/dashboard.png)
