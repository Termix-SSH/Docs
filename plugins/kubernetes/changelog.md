---
title: "Changelog"
sidebar_label: "Changelog"
sidebar_position: 99
slug: "/kubernetes/changelog"
custom_edit_url: null
toc_max_heading_level: 2
plugin_id: "kubernetes"
plugin_version: "1.2.1"
plugin_latest: true
---
## 1.2.1

### Fixed

- Copy buttons work on servers opened over plain HTTP

## 1.2.0

### Added

- Custom resources: pick any CRD in the cluster to list its objects with their status, view and edit their YAML, and delete them
- Port forwards: forward a pod, service or deployment port to the host from its row, see which forwards run, copy their address and stop them. Forwards keep running in the background on the host

## 1.1.1

### Changed

- Runs in its own process on Termix 26.11.2 and later, with no access to the server beyond what Termix allows it
- Its process stops when it has nothing to watch or run, and Termix starts it again when there is work, which saves memory on Termix 26.11.2 and later

### Fixed

- Says to open a terminal and trust the host when its key is not trusted yet, instead of a plain error (Termix 26.11.2)
- Opening a console on a shared host you have no login for says so, instead of saying the host is not on the sync server (needs Termix 26.11.2)

## 1.1.0

### Added

- Cluster health tile on the host page and a Kubernetes entry in the host command palette
- Optional alerts for nodes that are not ready and failing pods, set per host
- Pods and workloads can be listed, restarted, scaled and deleted from Automations, the CLI, the phone app and the command palette through Termix actions
- Failing pods show as a status tile on the dashboard and host page

### Changed

- Changing a cluster now needs edit access to the host, not just connect
- Needs Termix 26.11.1 or newer
- Resources, Helm, details and pod metrics use the Termix tile look, with lines between sections instead of separate boxes
- Toolbars, loading screens, back buttons and Save bars match the rest of Termix

## 1.0.1

### Added

- Kubernetes clusters dashboard card: ready nodes and running and failing pods on each cluster

### Changed

- The resource and Helm grids fit as many cards as the tab has room for, or pick how many per row next to the grid and list switch

## 1.0.0

### Added

- Browse pods, deployments, statefulsets, daemonsets, replicasets, jobs and cronjobs on a host's cluster over SSH
- Services, ingresses, configmaps, secrets, volume claims, persistent volumes, nodes, namespaces and events
- Scale, restart, roll back and change the image of workloads, with their rollout history
- Suspend, resume and run cronjobs now
- Cordon, uncordon and drain nodes
- Pod logs with a container picker, the previous run, follow mode and download, plus logs for a whole workload
- A shell inside a running pod
- CPU and memory per pod, node and container from metrics-server
- View, edit and apply YAML with a server side dry run and a diff first
- Reveal secret values with the new Reveal Kubernetes secrets permission, written to the audit log
- Helm releases with history, values, manifest, rollback and uninstall
- kubectl, k3s, MicroK8s and OpenShift, with a kubeconfig path, context, namespace and sudo per host
- A read only switch per host that blocks every change
- A Kubernetes panel beside any SSH terminal and a homepage widget
- kubernetes.workloads and kubernetes.events services for other plugins
