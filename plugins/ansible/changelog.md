---
title: "Changelog"
sidebar_label: "Changelog"
sidebar_position: 99
slug: "/ansible/changelog"
custom_edit_url: null
toc_max_heading_level: 2
plugin_id: "ansible"
plugin_version: "1.1.1"
plugin_latest: true
---
## 1.1.1

### Fixed

- Read and create project files on FreeBSD and macOS

## 1.1.0

### Changed

- Runs in its own process on Termix 26.11.2 and later, with no access to the server beyond what Termix allows it

## 1.0.0

### Added

- Edit the playbooks and other files in a project folder on a control host
- Run playbooks with check mode, diff, tags, limit and extra variables
- Use Termix hosts, folders and tags as the inventory
- Live run output, a recap per host and a run history
- Run ad-hoc modules on any hosts
- Gather facts from hosts
- Run and list playbooks through Termix actions
