---
title: "Changelog"
sidebar_label: "Changelog"
sidebar_position: 99
slug: "/web-endpoint/changelog"
custom_edit_url: null
toc_max_heading_level: 2
plugin_id: "web-endpoint"
plugin_version: "1.3.1"
plugin_latest: true
---
## 1.3.1

### Fixed

- Open Through Termix endpoints in a new tab from the plugin page
- Check endpoint status on Windows OpenSSH hosts

## 1.3.0

### Added

- Through Termix endpoints can pick how the server connects: Auto, SSH tunnel or Direct. Direct still needs the admin setting that lets Termix reach hosts directly

## 1.2.1

### Changed

- Runs in its own process on Termix 26.11.2 and later, with no access to the server beyond what Termix allows it
- Its screens run in a sandboxed frame on Termix 26.11.2 and later. The server picks the page a tab shows and Termix draws it, so the tab can't point it anywhere else or trust a bad certificate on its own
- Its process stops when it has nothing to watch or run, and Termix starts it again when there is work, which saves memory on Termix 26.11.2 and later

### Fixed

- A very long mount path no longer keeps the server busy for a long time

## 1.2.0

### Added

- Through Termix: open a host's web page in a new browser tab through this server, with no route to it from your browser. Full apps work, with WebSockets and cookies. Needs Reverse Proxy 1.2.0 with a web endpoint domain (#7)
- Check that a host's web endpoints answer through Termix actions, with a status tile on the host page
- Permission Check web endpoints

### Changed

- Needs Termix 26.11.1 or newer
- The host editor section uses the Termix tile look
- Toolbars, loading screens, back buttons and Save bars match the rest of Termix

## 1.1.0

### Added

- Web UI panel beside an SSH terminal: the host's web UI next to its shell, with a picker when it has several
- Web UIs dashboard card: every web UI on your hosts, one click to open

### Fixed

- Needs Termix 26.10.3 or later, since the desktop web view it uses is not in older versions and the plugin failed to load there

## 1.0.3

### Changed

- In the desktop app, pages open in a native view instead of a sandboxed iframe, so sites that need storage, sign-in popups or their own cookies work

### Fixed

- The port field in the host editor can be cleared and retyped, so ports like 8006 can be set

## 1.0.2

### Changed

- In the browser, tunnel endpoints now open through Termix itself, behind your login, and the tunnel only listens on 127.0.0.1
- Bind Host is ignored unless an admin turns on Allow tunnels on other addresses
- The plugin name and description show in your language

### Fixed

- Setting Bind Host to an address like 0.0.0.0 published the endpoint's web UI to anyone who could reach the port, with no Termix login (GHSA-ccmp-2wpj-x458)

## 1.0.1

### Changed

- Translated into every supported language

## 1.0.0

### Added

- First release
- Open a web UI in a Termix tab or its own desktop window
- Connect directly, or over an SSH tunnel through the host
- Embedded pages never see your Termix login
