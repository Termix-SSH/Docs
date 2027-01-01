---
title: Plugins
---

# Plugins

Open Plugins from the Pages menu. In Browse, choose a plugin and press Install. Review its capabilities before you accept. In Installed, disable a plugin to stop it and keep its data, or uninstall it and choose whether to remove its data.

## Registries

The first time an admin opens Plugins, Termix asks whether to turn on Community. You can change your answer under Registries. Community is the only built-in registry with a switch. Custom registries and plugin developer mode are under Advanced.

Plugins update from the registry they came from. An update that asks for more capabilities waits for approval.

## No longer maintained

Turn on No longer maintained in Browse to see the last versions of the old official plugins. You can still install them. They receive no new features. A plugin with a serious security problem can be pulled. See the [old plugin catalog](/plugins).

When a community maintainer takes one over, its page shows New maintainer. Review the changes and press Switch to keep using it with the same data. Switch back returns to the old copy unless the new one has applied a newer database migration.

A community plugin built for plugin API 1 shows as needing an update. Its maintainer must update it to run.

## After an upgrade

After the update, next to Installed and Browse, shows what is built in now, what came back and what was left off. Use it to turn a plugin back on, retry a failed download or choose the offline file. See [Updating](/install/updating#after).

## Safe mode

Set `TERMIX_SAFE_MODE=1` and restart to keep installed plugins off while you repair the server. Built-in features including host status, authenticator login and passkeys stay available. Remove the variable and restart when you are done.

## Install from a file

An admin can use Install from file for a downloaded package. Pick the `.tmxplug` and its matching `.tmxplug.sig` together for a signed old plugin. For an unsigned development build, first turn on plugin developer mode under Registries, Advanced.
