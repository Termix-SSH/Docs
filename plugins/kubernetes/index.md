---
title: "Kubernetes"
sidebar_label: "Overview"
sidebar_position: 0
slug: "/kubernetes"
description: "Manage Kubernetes clusters from your hosts over SSH, with logs, metrics, YAML and a shell."
hide_title: true
custom_edit_url: null
plugin_id: "kubernetes"
plugin_version: "1.2.1"
plugin_latest: true
---
Kubernetes lets you manage your clusters from Termix: browse workloads, read logs, open a shell in a pod, scale and restart deployments, edit YAML, drain nodes and roll back Helm releases.

It talks to a host over SSH, the same way the terminal does, and runs `kubectl` there. Pick a host that can already reach the cluster, like a control plane node, a bastion or a k3s box. The cluster API never needs to be exposed to Termix, and nothing new is stored in Termix.

## Set up a host

1. Make sure `kubectl get nodes` works as the SSH user in a terminal on the host.
2. Open the host in Manage and turn on Enable Kubernetes in the Kubernetes section.
3. Pick the Kubernetes flavor: kubectl, k3s, MicroK8s or OpenShift.
4. Save. Open the host's menu and pick Kubernetes.

Optional settings:

- Kubeconfig path: a kubeconfig other than the SSH user's default.
- Default context: the context to open with. You can switch contexts in the tab when the kubeconfig has more than one.
- Default namespace: the namespace the tab opens with.
- Run with sudo: runs `sudo -n kubectl`. Use it when only root can read the cluster config, which is the default on k3s and MicroK8s. The SSH user needs passwordless sudo for it.
- Read only: blocks every change on this host for everyone, including pod shells.

## What you can do

- Workloads: Pods, Deployments, StatefulSets, DaemonSets, ReplicaSets, Jobs and CronJobs with their state, readiness and restarts.
- Actions: Scale, restart, roll back, change the image of a workload, suspend or resume a CronJob or Job, run a CronJob now, and delete anything.
- Logs: Read a pod's logs, pick a container, see the previous run after a crash, follow them live and download them. A workload's logs show every pod at once.
- Shell: Open a shell inside a running pod.
- Metrics: CPU and memory per pod, node and container, with a live chart for a pod.
- YAML: View and edit any resource's YAML, or apply new manifests. Check runs a server side dry run and Diff shows what would change before you save.
- Network and config: Services, Ingresses, ConfigMaps, Secrets and volume claims.
- Cluster: Nodes, Namespaces, persistent volumes and Events. Cordon, uncordon and drain nodes.
- Helm: Releases with their history, values and manifest. Roll back to a revision or uninstall.
- Custom resources: Any CRD in the cluster, like cert-manager Certificates or Traefik IngressRoutes.
- Port forwards: Forward a pod, service or deployment port to the host.

## Secrets

The list shows a secret's keys, never its values. People with the `kubernetes.secrets` permission can reveal the values on the Data tab. Only admins have it at first, and every reveal is written to the audit log.

## Metrics

CPU and memory come from `kubectl top`, so the cluster needs [metrics-server](https://github.com/kubernetes-sigs/metrics-server). Without it, everything else still works and the metrics columns stay hidden.

## Helm

The Helm section shows up when `helm` is installed on the host. On MicroK8s it uses `microk8s helm`. On k3s it reads `/etc/rancher/k3s/k3s.yaml` unless you set a kubeconfig path.

## Custom resources

Open the Custom section and pick a type. Its objects show with their status, taken from the Ready condition or the status phase when they have one. Click one to see and edit its YAML, or delete it.

## Port forwards

Use the port forward button on a pod, service or deployment, or New port forward in the Port forwards section. Termix runs `kubectl port-forward` in the background on the host, so it keeps running after you close Termix, until you stop it or the pod goes away.

By default it only listens on the host itself (127.0.0.1). To reach it from your computer, use a tunnel to that port, or pick Every network interface to listen on the host's address. Anyone who can reach the host can then reach the port, so keep a firewall in front of it. Starting and stopping forwards needs edit access to the host.

## Kubernetes panel beside a terminal

Open the Kubernetes button on the right edge of an SSH terminal, or Kubernetes panel in the tab's menu, to see the host's pods next to your shell. Click a pod to open its logs, metrics and shell.

In Settings, Kubernetes you can open the panel with every new terminal, pick its side and size, and hide the edge button. Turn off Show Kubernetes panel in terminals on a host to keep it from opening there.

## Kubernetes clusters card

Add the Kubernetes clusters card in the dashboard's edit mode. It shows ready nodes and running and failing pods on each host with Kubernetes on. Termix checks a few clusters at a time with read only kubectl calls and keeps the result for a minute while the card is on screen. Use the refresh button to check again now.

## With other plugins

Other plugins can list pods, restart and scale workloads through the `kubernetes.workloads` service, and follow pod changes (started, restarted, crash looping, failed, removed) through `kubernetes.events`.

## Troubleshooting

- kubectl is not installed: Run `kubectl version --client` as the SSH user. For k3s and MicroK8s pick the matching flavor.
- Permission denied: The SSH user can't read the kubeconfig. Turn on Run with sudo, or copy the config to `~/.kube/config` and fix its owner.
- Unable to connect to the server: The host can't reach the cluster API, or the kubeconfig points at the wrong address.
- Forbidden: The cluster's own RBAC refused the request. Termix can only do what the kubeconfig's user may do.
- Diff fails: `kubectl diff` needs the `diff` program on the host.

Who can use it is set by the `kubernetes.use` permission. Admins and users have it at first.


## Reference {#reference}

### Settings

#### User

Each person sets these for themselves in **Settings**.

| Setting | Type | Default | What it does |
| --- | --- | --- | --- |
| Open the Kubernetes panel with new terminals | boolean | `false` | Show the Kubernetes panel beside every SSH terminal that has Kubernetes on. You can still open and close it from the button on the right edge. |
| Kubernetes panel side | select | `"right"` | Where the Kubernetes panel sits next to a terminal. |
| Kubernetes panel size | number | `380` | Width in pixels, or height when it is at the bottom. You can also drag its edge. |
| Show the panel button | boolean | `true` | Show a small button on the right edge of a terminal that opens the Kubernetes panel. |

#### Host

Set per host in the host editor, on the plugin's tab. Host defaults can set them for many hosts at once.

| Setting | Type | Default | What it does |
| --- | --- | --- | --- |
| Enable Kubernetes | boolean | `false` | Run kubectl on this host over SSH to manage the cluster it can reach. |
| Kubernetes flavor | select | `"kubectl"` | Which command runs kubectl on this host. |
| Kubeconfig path | string |  | Leave empty to use the default for the SSH user (~/.kube/config or KUBECONFIG). |
| Default context | string |  | Leave empty to use the current context in the kubeconfig. You can switch contexts in the Kubernetes tab. |
| Default namespace | string |  | The namespace the Kubernetes tab opens with. |
| Run with sudo | boolean | `false` | Run kubectl with sudo -n, for k3s and MicroK8s setups where only root can read the cluster config. The SSH user needs passwordless sudo. |
| Alert on cluster problems | boolean | `false` | Send an alert when a node is not ready or a pod is failing. |
| Read only | boolean | `false` | Only look. Blocks scaling, restarts, deletes, YAML changes, Helm changes and pod shells for everyone on this host. |
| Show Kubernetes panel in terminals | boolean | `true` | Allow the Kubernetes panel to open beside SSH terminals on this host. |

### Permissions

Give these to roles in **Settings**, **Roles**.

| Permission | Who has it at first | What it allows |
| --- | --- | --- |
| `kubernetes.use` | admin, user | Open the Kubernetes view and pod shells on hosts with Kubernetes turned on. |
| `kubernetes.secrets` | admin | Show the decoded values of Kubernetes secrets. Every reveal is written to the audit log. |

### Actions

Run these from Operations Center, Automations, the CLI (`termix ops`), the phone app or the API. See [actions](/develop/operations).

| Action | Runs on | Risk | Inputs |
| --- | --- | --- | --- |
| `kubernetes.list-pods`<br />List pods | A host | Read only |  |
| `kubernetes.list-workloads`<br />List workloads | A host | Read only |  |
| `kubernetes.summary`<br />Failing pods | A host | Read only |  |
| `kubernetes.restart-workload`<br />Restart workload | One item on a host | Changes |  |
| `kubernetes.scale-workload`<br />Scale workload | One item on a host | Changes | `replicas` |
| `kubernetes.delete-pod`<br />Delete pod | One item on a host | Destructive |  |

### Capabilities

What the plugin's code is allowed to do. Termix shows this list before you install it. See [capabilities](/develop/reference/capabilities) for all of them.

| Capability | Risk | What it means |
| --- | --- | --- |
| `ssh:connect` | High | Run commands on your servers. Any command, on hosts you connect it to, with your access. |
| `users:impersonate` | High | Act as other users. Runs background work with another user's access, such as scheduled jobs. Every use is written to the audit log. |
| `credentials:use` | Medium | Connect to your servers. It cannot see your passwords or keys. |
| `network:serve` | Medium | Accept connections. It opens a port on the Termix server. |
| `events:core` | Medium | Watch everything happening. Including activity from other users, not just yours. |
| `notify:send` | Medium | Send alerts. To you or other users, and through the channels they set up. |
| `operations:provide` | Medium | Offer actions. Its actions can be run from Automations, the CLI, the phone app and other places, by people allowed to use them. |
| `hosts:read` | Low | See your host list. Names and addresses for hosts you can already see. |
| `ui:surface` | Low | Add its own screens. Tabs, panels and settings you can hide later. |
| `kv:own` | Low | Remember small settings. Kept separate from other plugins. |

### Services

Services are how plugins call each other. Plugin authors can use these.

| Provides | Version | Permission |
| --- | --- | --- |
| `kubernetes.workloads` | 1.0.0 | `kubernetes.use` |
| `kubernetes.events` | 1.0.0 | `kubernetes.use` |

### API

The plugin's HTTP routes are in the [API reference](/api/kubernetes/kubernetes-api).

### Platforms

Linux, Windows, macOS


## Changelog {#changelog}

### 1.2.1

#### Fixed

- Copy buttons work on servers opened over plain HTTP

### 1.2.0

#### Added

- Custom resources: pick any CRD in the cluster to list its objects with their status, view and edit their YAML, and delete them
- Port forwards: forward a pod, service or deployment port to the host from its row, see which forwards run, copy their address and stop them. Forwards keep running in the background on the host

### 1.1.1

#### Changed

- Runs in its own process on Termix 26.11.2 and later, with no access to the server beyond what Termix allows it
- Its process stops when it has nothing to watch or run, and Termix starts it again when there is work, which saves memory on Termix 26.11.2 and later

#### Fixed

- Says to open a terminal and trust the host when its key is not trusted yet, instead of a plain error (Termix 26.11.2)
- Opening a console on a shared host you have no login for says so, instead of saying the host is not on the sync server (needs Termix 26.11.2)

### 1.1.0

#### Added

- Cluster health tile on the host page and a Kubernetes entry in the host command palette
- Optional alerts for nodes that are not ready and failing pods, set per host
- Pods and workloads can be listed, restarted, scaled and deleted from Automations, the CLI, the phone app and the command palette through Termix actions
- Failing pods show as a status tile on the dashboard and host page

#### Changed

- Changing a cluster now needs edit access to the host, not just connect
- Needs Termix 26.11.1 or newer
- Resources, Helm, details and pod metrics use the Termix tile look, with lines between sections instead of separate boxes
- Toolbars, loading screens, back buttons and Save bars match the rest of Termix

### 1.0.1

#### Added

- Kubernetes clusters dashboard card: ready nodes and running and failing pods on each cluster

#### Changed

- The resource and Helm grids fit as many cards as the tab has room for, or pick how many per row next to the grid and list switch

### 1.0.0

#### Added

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
