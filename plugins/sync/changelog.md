---
title: "Changelog"
sidebar_label: "Changelog"
sidebar_position: 99
slug: "/sync/changelog"
custom_edit_url: null
toc_max_heading_level: 2
plugin_id: "sync"
plugin_version: "1.3.2"
plugin_latest: true
---
## 1.3.2

### Added

- Sign in to a login proxy like Authelia or Authentik in front of the server, from the proxy settings. Its cookie is kept as a proxy header. Needs Termix 26.12.0

### Fixed

- Linking again after a failed try forgot the proxy headers, so a server behind a login proxy sent its login page instead of answering
- Right after linking, hosts set to connect from the server connected straight from the desktop for up to half a minute

## 1.3.1

### Fixed

- Rows a server no longer has, like after it was restored or reset, now leave a linked desktop too. Sync now checks the whole list, and the desktop does it on its own every few hours

## 1.3.0

### Changed

- Runs in its own process on Termix 26.11.2 and later, with no access to the server beyond what Termix allows it
- The web account switcher starts with an empty list once after this update. Sign in to your other accounts again to add them back
- The status dot on hosts mirrored from another site is a plain value the host list draws (needs Termix 26.11.2)
- The account switcher sits flush against the app rail, has cleaner spacing and always lists the account you are signed in to

## 1.2.0

### Added

- Refresh a remote site through Termix actions and see unreachable sites as a status tile
- A dashboard card with reachable sites and their hosts
- An alert when a remote site stops answering and when it is back, with an admin setting to turn it off

### Changed

- Needs Termix 26.11.1 or newer
- Toolbars, loading screens, back buttons and Save bars match the rest of Termix

## 1.1.0

### Added

- POST /sync/v2/ids maps many sync ids to the server's host and snippet ids in one request
- A dot on the Sync icon shows if the desktop is connected to its server (needs Classic Layout 1.1.0)

### Fixed

- On the desktop, plugins like File Manager, Host Metrics and Tmux Monitor now connect through the server for hosts set to start connections on the server (needs Termix 26.10.6)
- A lost answer to a session refresh no longer signs the desktop or phone out, the old session keeps working for five minutes
- A row the server lost (after a restore) is sent again as new instead of retried forever
- Linking to a Termix server that has the Sync plugin turned off says so, instead of saying there is no Termix server at that address

## 1.0.1

### Added

- Keep all mine or keep all server settles every sync conflict at once, after a confirm

## 1.0.0

### Added

- Sync the desktop app with a server, with an offline copy of its data
- The Sync screen, the link wizard and the first run step for the desktop app
- Link several servers and accounts, each with its own copy, and switch between them from the profile row in the rail
- Add other Termix servers as remote sites with an API key. Their SSH hosts appear as real, read only hosts in a managed folder of your own list, with their logins, so the terminal, files, Docker and tunnels all work
- Open a session on a mirrored host like on any host, connecting through the remote server
- Link to a server that asks for a client certificate (mutual TLS), with a .pfx or .p12 file or a certificate from the system store
- Client type and device id in the sync handshake, and documented sync endpoints
