---
title: Benchmarks
description: How much CPU, memory and disk Termix 27.1.0 uses.
---

# Benchmarks

How much Termix 27.1.0 uses. For the short version, see [what it needs](/install#server).

Measured on a VM with 4 vCPUs and 30 GB RAM, with SQLite, default settings and small OpenSSH containers as hosts.
CPU is out of one core, so 100% is one core fully busy.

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

## Check your own

```bash
docker stats termix
docker exec termix du -sh /app/data
```

Remote desktop, lots of open hosts or a shorter status check interval will use more.
