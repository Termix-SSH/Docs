---
title: Metrics
description: Read server metrics with Prometheus.
---

# Metrics

Termix can give its own numbers to [Prometheus](https://prometheus.io) at `/metrics`. It is off until you turn it on. This is about the Termix server itself. For your hosts, see [host metrics](/guide/stats).

## Turn it on

Set one of these on the server, or both:

- `METRICS_TOKEN` (or `METRICS_TOKEN_FILE`): at least 16 characters. Scrapes send it as a Bearer token. This is the safer choice.
- `METRICS_ALLOWED_ADDRESSES`: addresses or ranges that may read it, comma separated. Behind a proxy, set `TRUSTED_PROXIES` too.

With both set, both are checked. A reverse proxy in front of Termix has to pass `/metrics` through.

## Add it to Prometheus

```yaml
scrape_configs:
  - job_name: termix
    scheme: https
    authorization:
      credentials: your-metrics-token
    static_configs:
      - targets: ["termix.example.com"]
```

## What you get

| Metric                                                                         | What it is                                 |
| ------------------------------------------------------------------------------ | ------------------------------------------ |
| `termix_build_info`                                                            | The version.                               |
| `termix_open_sessions`                                                         | Open terminals and other sessions.         |
| `termix_open_websockets`                                                       | Open WebSocket connections.                |
| `termix_jobs`                                                                  | Long running jobs.                         |
| `termix_alerts_sent_total`                                                     | Alerts sent.                               |
| `termix_http_requests_total`, `termix_http_request_duration_seconds`           | Requests and how long they took, by route. |
| `termix_database_query_duration_seconds`, `termix_database_slow_queries_total` | Database query time and slow queries.      |
| `termix_data_disk_free_bytes`, `termix_data_disk_size_bytes`                   | Space on the disk that holds the data.     |

The usual process and Node.js numbers, like memory and event loop delay, are there too.

To log slow database queries, set `DATABASE_SLOW_QUERY_MS`. The default is 500, and 0 turns it off. See [environment variables](/configure/environment-variables).
