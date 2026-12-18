---
title: Benchmarks
description: Termix 27.1 CPU, RAM, disk and start times next to 26.12.1, measured the same way on the same machine.
---

# Benchmarks

These numbers put Termix 27.1 next to 26.12.1. Both ran on the same machine, one after the other, measured the same way. 27.1 is still in beta: it was measured from the `dev-27.1.0` image (core commit `19ea355f`) on December 18, 2026. For the short version, see [what it needs](/install#server).

## Test setup

- A cloud VM with 4 vCPUs (AMD EPYC 7R13), 30 GB RAM, Docker 29
- SQLite, starting empty, telemetry off
- 26.12.1 with the recommended plugins turned on at first run. 27.1 as it comes, since everything is built in
- Small OpenSSH containers as the hosts
- Default settings for status checks and metrics

Memory is the working set: what the container uses, not counting file cache the kernel can drop. CPU is out of one core, so 100% is one core fully busy.

## Image

|                    | 26.12.1 |   27.1 |
| ------------------ | ------: | -----: |
| Download           |  224 MB | 120 MB |
| Files in the image |  864 MB | 333 MB |
| Docker disk use    | 1.19 GB | 513 MB |

## Server usage

|                                        |             26.12.1 |        27.1 |
| -------------------------------------- | ------------------: | ----------: |
| Memory at idle, median                 |              345 MB |       83 MB |
| Memory in use, 100 hosts, median       |              665 MB |      102 MB |
| Disk writes over 10 idle minutes       | 1.98 MB in 8 writes |        none |
| First start                            |              16.3 s |       3.4 s |
| Restart                                |        1.7 to 2.4 s | about 1.6 s |
| Data folder after setup with 100 hosts |              5.5 MB |      2.1 MB |

Idle is a fresh server with nobody signed in, after 10 minutes. In use is the app open in a browser on the host list with 100 hosts.

## In the browser

With 100 hosts, from reload to the first host row on the screen:

|                                      | 26.12.1 |   27.1 |
| ------------------------------------ | ------: | -----: |
| Reload, median of 5                  |   2.0 s | 0.84 s |
| Sign in to the host list, cold cache |   2.5 s |  1.6 s |

## More hosts

Hosts were added in steps up to 20,000, spread over 12 SSH servers, with the app open on the host list the whole time so every host gets status checks. Each step settled for 2 minutes and was then measured for 3 minutes.

|    Hosts | 26.12.1 memory | 26.12.1 CPU | 27.1 memory | 27.1 CPU |
| -------: | -------------: | ----------: | ----------: | -------: |
| 0 (idle) |         320 MB |       0.65% |       79 MB |    0.47% |
|      100 |         719 MB |        5.9% |       98 MB |     1.5% |
|      500 |         948 MB |       22.7% |      132 MB |     3.0% |
|    1,000 |        1.22 GB |       45.1% |      152 MB |     5.2% |
|    2,000 |        1.36 GB |       19.7% |      158 MB |     8.6% |
|    5,000 |      see below |   see below |      187 MB |    17.7% |
|   10,000 |                |             |      226 MB |    30.0% |
|   20,000 |                |             |      430 MB |    56.8% |

Memory is the median for each step. On 26.12.1 the 1,000 step was busier than the 2,000 one. Those are the numbers as measured.

At 5,000 hosts 26.12.1 used about 3 GB and more than a full core, the host list timed out after 60 seconds, and sign in stopped answering, so the run ended there. On a larger machine it gets further: on an 8 core VM, 26.11.2 got to 20,000 hosts.

27.1 kept every host online at every step. At 20,000 hosts its memory moved between 270 and 511 MB and CPU went up to 72% for short spells. That many hosts in one list is slow to load in the browser (see below), so split them over users or folders if you can.

The data folder grows by about 1.25 KB per host on 27.1: 2.9 MB with no hosts, 5.4 MB at 100 and 27.6 MB at 20,000.

## The host list

The host list is sent in one response, about 5.7 KB per host before compression.

|  Hosts |   Size |   26.12.1 |   27.1 |
| -----: | -----: | --------: | -----: |
|    100 | 0.6 MB |     80 ms |  41 ms |
|    500 | 2.8 MB |    322 ms | 157 ms |
|  1,000 | 5.7 MB |     5.0 s | 230 ms |
|  2,000 |  11 MB |     2.3 s | 536 ms |
|  5,000 |  28 MB | timed out |  1.2 s |
| 10,000 |  57 MB |           |  2.9 s |
| 20,000 | 113 MB |           |  9.0 s |

## Check your own numbers

```bash
# CPU and memory
docker stats termix

# Data folder size
docker exec termix du -sh /app/data
```

If your numbers look higher, it is usually remote desktop running, many hosts open at once, a shorter status check interval or a longer history.
