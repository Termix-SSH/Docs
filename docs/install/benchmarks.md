---
title: Benchmarks
description: Termix CPU, RAM and disk usage from scale tests and a 26.12.0 development build.
---

# Benchmarks

The scale tests below used Termix 26.11.2, where every plugin runs in its own process. For the short version, see [what it needs](/install#server).

## Test setup

- Termix 26.11.2 Docker image with the default plugins from the first run
- A VM with 8 cores (AMD Ryzen 9 9955HX), 14 GB RAM, Docker 29.9.2
- SQLite, starting empty
- No remote desktop sessions
- Default settings: status checks every 30s, metrics every 30s, history kept 7 days, idle plugins stop after 10 minutes
- 12 SSH servers, with hosts added from 100 up to 20,000 spread across them
- The app open in a browser the whole time, so every host gets status checks

## Image

Measured on 26.12.1:

| Image    | Download | On disk |
| -------- | -------: | ------: |
| minimal  |   201 MB | 1.02 GB |
| standard |   228 MB | 1.18 GB |
| full     |   252 MB | 1.35 GB |

The bundled plugins are about 150 MB in the standard image and 300 MB in the full one. 26.12.1 stores them twice, so they take double that on disk.

## Server usage

|    Hosts |   CPU |     RAM | Database |
| -------: | ----: | ------: | -------: |
| 0 (idle) |  0.9% |  452 MB |  1.38 MB |
|      100 |  1.4% |  693 MB |  1.49 MB |
|      500 |  3.1% |  726 MB |  1.86 MB |
|    1,000 |  4.0% |  708 MB |  2.35 MB |
|    2,000 |  5.5% |  723 MB |  3.32 MB |
|    5,000 | 10.0% |  780 MB |  6.20 MB |
|   10,000 | 19.9% |  863 MB | 11.03 MB |
|   20,000 | 33.3% | 1061 MB | 20.64 MB |

CPU is the average out of one core, so 100% is one core fully busy. Short spikes went up to about one and a half times the average. RAM is the highest seen while measuring, for the whole container with every plugin process in it.

Idle is a fresh server with nobody signed in, after idle plugins stopped. Once someone opens the app, the plugins that page uses start, which adds about 250 MB. Right after a start every plugin that is turned on runs once, so the first few minutes use about 600 MB.

Every host stayed online at every step.

## Cost per host

- Disk: about 1 KB per saved host
- RAM: about 20 KB per host on top of the plugin processes
- CPU: about 0.2% of a core per 100 hosts, for status checks

Status checks for a user's hosts start once that user opens the app. They only open a TCP connection to the host's port and never log in.

## Plugin processes

Each plugin runs in its own process, about 70 to 110 MB each. With the default plugins:

| When                    | Running plugins |    RAM |
| ----------------------- | --------------: | -----: |
| Right after a start     |              17 | 614 MB |
| Idle, nobody signed in  |               9 | 452 MB |
| The app open, 100 hosts |              16 | 693 MB |

The ones that stay up at idle are the sign in plugins, the terminal, status checks, alerts, action approvals, the look, and plugins with work on a timer like Docker's health alerts. A plugin that only serves pages stops after 10 idle minutes (`TERMIX_PLUGIN_IDLE_MINUTES`) and starts again when a request needs it. The plugins page lists each running plugin's memory and warns admins when the server gets close to its memory limit.

With every plugin turned on and nothing set up, measured on a 4 core GitHub runner:

|                                     |         |
| ----------------------------------- | ------: |
| Server memory at rest               | 2296 MB |
| Server memory right after a login   | 3588 MB |
| Plugin frames in the page           |      22 |
| Browser JavaScript memory           |  229 MB |
| Time to the dashboard (second load) |   2.3 s |

## Host Metrics

Host Metrics only collects while someone is looking at a host. Otherwise it uses nothing.

Watching hosts, out of 100 saved:

| Watched hosts |  CPU |
| ------------: | ---: |
|             0 | 1.3% |
|            12 | 1.3% |
|            50 | 1.5% |
|           100 | 1.7% |

That is about 0.004% CPU per watched host. RAM stayed within the normal swing as idle plugins stopped, so watching hosts adds almost nothing.

Every check saves one history row while the host is watched, and rows older than the history setting are deleted on their own. To use less disk, raise the metrics interval or lower the history retention in the plugin's admin settings.

## The host list

The host list is sent in one response, about 5.5 KB per host before compression.

|  Hosts |   Size |   Time |
| -----: | -----: | -----: |
|    100 | 0.5 MB |  36 ms |
|  1,000 | 5.5 MB | 260 ms |
|  5,000 |  27 MB |  1.4 s |
| 10,000 |  55 MB |  2.7 s |
| 20,000 | 110 MB |  5.3 s |

## 26.12.0 development build

### Baseline and candidate soak

Each run lasted 3 hours 7 minutes on the same 4 vCPU Linux VM. Both used a 2 GiB Docker memory limit with swap disabled, SQLite, the recommended plugins, and three SSH fixture hosts. The workload started idle, then polled host status and metrics and repeatedly opened and closed the Alerts event stream. The last phase stopped the HTTP polling.

The memory and CPU rows use samples from before heap profiling and before the File Manager download requests started. Working set is cgroup memory usage minus inactive file cache. CPU is measured in five-second intervals as a percentage of one core.

| Measurement                         | 26.11.3 | 26.12.0 development |
| ----------------------------------- | ------: | ------------------: |
| Settled idle working set, median    | 420 MiB |             378 MiB |
| Host polling working set, median    | 483 MiB |             440 MiB |
| Settled idle CPU, peak              |   1.70% |               1.78% |
| Host polling CPU, 95th percentile   |   4.62% |               5.49% |
| Host polling CPU, peak              |   5.75% |               7.22% |
| Plugin starts after initial startup |       6 |                   6 |
| Plugin idle stops                   |      12 |                  12 |
| Unexpected plugin restarts          |       0 |                   0 |
| Container OOM kills                 |       0 |                   0 |

The CPU peak during the first polling wake-up was 24.67% on 26.11.3 and 18.21% on the development build in a five-second sample. The reported ten-minute CPU spike did not recur during the soak.

The development build completed 141 downloads of 8 MiB each and handled 423 client closes after reading 64 KiB, with no failed attempts. The same requests returned HTTP 404 on 26.11.3 because that build lacks the streaming route. During this portion of the run, CPU peaked at 35.51% on 26.11.3 and 73.74% on the development build.

Heap snapshots were taken at several points in each run. Between the two polling snapshots, File Manager's stream-map entries rose from 1,157 to 2,497 on 26.11.3 and held at 1 on the development build. Host Metrics rose from 1,352 to 2,514 on 26.11.3 and held at 3 on the development build. Core's stream map held at 4 on the development build, while its StreamPort objects rose from 343 to 749 between the midpoint and final snapshots. Core's snapshot heap size grew from 65.6 to 72.4 MiB over that interval.

Heap profiling added substantial memory overhead. Before the first snapshot, while the download probes ran, median working-set memory moved from 551 to 529 MiB on 26.11.3 and from 679 to 640 MiB on the development build. The multi-gigabyte growth reported in production did not recur in these runs. After the soak, an integration test reproduced the retained core requests on client disconnect and passed after the request cleanup fix. The full memory plateau remains unverified.

### Browser smoke test

The browser smoke test used a 1 GiB Docker memory limit with swap disabled, SQLite, and three SSH fixture hosts. AI, Host Layout, and Network Topology were enabled alongside the recommended plugins. Chromium connected directly to the test container through an SSH port forward.

| Browser check     |    First pass | After 10 min with the browser closed | After File Manager idle stop |
| ----------------- | ------------: | -----------------------------------: | ---------------------------: |
| Hosts with Files  |           3/3 |                                  3/3 |                          3/3 |
| Open File Manager |        292 ms |                               299 ms |                       314 ms |
| Open a host page  | 437 to 536 ms |                        438 to 557 ms |                496 to 526 ms |

Host-page time runs from clicking the action to seeing the host name on the page. In the last pass, File Manager took 420 ms to start during sign-in, before its open time was measured. The test did not reproduce missing Files buttons or host pages taking several seconds to open.

An active Remote Desktop display stayed connected for 65 minutes and closed cleanly. The plugin stopped after about 10 minutes of idle time. Through the display test, the container peaked at 973 MiB of working-set memory and recorded zero OOM kills.

In a separate check, File Manager copied an 8 MiB file between two SSH servers and matched the destination checksum. It also completed an 8 MiB HTTP download after three downloads closed early.

## Check your own numbers

```bash
# CPU and memory
docker stats termix

# Database size
docker exec termix ls -l /app/data/db.sqlite.encrypted
```

If your numbers look higher, it is usually remote desktop running, many hosts open in Host Metrics, a shorter interval or a longer retention.
