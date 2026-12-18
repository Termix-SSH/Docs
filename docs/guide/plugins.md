---
title: Plugins
---

# Plugins

Open Settings, Plugins as an admin or use the Plugins pin in the sidebar. Browse a registry, choose a plugin and press Install. Review its capabilities before you accept. Disable stops it and keeps its data. Uninstall can also remove its data.

## Registries

Under Registries, turn on the community registry to see plugins from other maintainers. A plugin updates from the registry it came from. An update that asks for more capabilities waits for approval.

## No longer maintained

A community plugin built for plugin API 1 shows as needing an update. Its maintainer must update it to run.

These are the last versions of the old official plugins. You can still install them. They receive no new features. A plugin with a serious security problem can be pulled. See the [old plugin catalog](/plugins).

When a community maintainer takes one over, its page shows New maintainer. Review the changes and press Switch to keep using it with the same data. Switch back returns to the old copy unless the new one has applied a newer database migration.

## Safe mode

Set `TERMIX_SAFE_MODE=1` and restart to keep installed plugins off while you repair the server. Built-in features including host status, authenticator login and passkeys stay available. Remove the variable and restart when you are done.

## Install from a file

An admin can use Install from file for a downloaded package. Pick the `.tmxplug` and its matching `.tmxplug.sig` together for a signed old plugin. For an unsigned development build, first turn on plugin developer mode in Settings.
