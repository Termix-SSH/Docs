---
title: Benchmarks
description: How much CPU, memory and disk Termix 27.1.0 uses.
---

# Benchmarks

How much Termix 27.1.0 uses. For the short version, see [what it needs](/install#server).

The first two tables were measured on a VM with 4 vCPUs and 30 GB RAM, with SQLite, default settings and small OpenSSH containers as hosts.
CPU is out of one core, so 100% is one core fully busy. The sections after them use different methods, described above each one, so don't compare numbers across them.

## Basics

|                       | 27.1.0 |
| --------------------- | -----: |
| Image download        | 120 MB |
| Memory at idle        |  83 MB |
| Memory with 100 hosts | 102 MB |
| First start           |  3.4 s |
| Restart               |  1.6 s |
| Page load, 100 hosts  | 0.84 s |

## More hosts

With the host list open, so every host gets status checks.

|  Hosts | Memory |   CPU | Host list loads in |
| -----: | -----: | ----: | -----------------: |
|    100 |  98 MB |  1.5% |              41 ms |
|  1,000 | 152 MB |  5.2% |             230 ms |
|  5,000 | 187 MB | 17.7% |              1.2 s |
| 20,000 | 430 MB | 56.8% |              9.0 s |

The data folder grows by about 1.25 KB per host.

## Screens and startup

Measured on a CI runner with 4 cores and SQLite. Times are the middle of 5 runs, from click to the screen being drawn, without GPU drawing in the terminal.

|                            |         27.1.0 |
| -------------------------- | -------------: |
| Code loaded on first visit | 492 KB (gzip)  |
| Dashboard with 100 hosts   |         571 ms |
| First start                |         885 ms |
| Restart                    |         708 ms |
| Hosts page with all hosts  |         330 ms |

On a slowed down phone, measured on a local machine, middle of 3 runs:

|                              | 27.1.0 |
| ---------------------------- | -----: |
| Login page                   |  2.6 s |
| From sign in to first screen |  3.3 s |
| Reload                       |  1.7 s |

With 100 hosts polled every 60 seconds and nobody signed in, CPU went from 1.21% of a core on 26.12.2 to 1.04% on 27.1.0.

## Big installs

With 5,000 hosts, on the same CI runner:

|                                                    |    Time |
| -------------------------------------------------- | ------: |
| Click a host to a terminal prompt                  |  374 ms |
| Key press to screen, 5 terminals with one printing |   25 ms |
| Same, slowest 5 in 100                             |   37 ms |
| Open a folder of 10,000 files                      |  202 ms |
| Hosts page                                         |   65 ms |
| Search on the Hosts page                           |   10 ms |
| Sidebar folder of 1,000 hosts                      |   26 ms |
| 90 days of online history                          |  147 ms |

Updating from 26.12.2 with 5,000 hosts, 50 users, 500,000 metric rows and 200,000 history and audit rows:

| Database   | Time   | Peak memory |
| ---------- | -----: | ----------: |
| SQLite     |  5.1 s |      921 MB |
| PostgreSQL |  2.8 s |      128 MB |
| MySQL      |  5.7 s |      171 MB |

The next start takes 1.5 to 2.1 seconds. With SQLite and data this size, give the first 27.1 start at least 1 GB of memory.

## Check your own

```bash
docker stats termix
docker exec termix du -sh /app/data
```

Remote desktop, lots of open hosts or a shorter status check interval will use more.
