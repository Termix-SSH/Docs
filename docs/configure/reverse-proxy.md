---
title: Reverse proxy
description: Put Termix behind nginx, Caddy or Traefik.
---

# Reverse proxy

A reverse proxy puts Termix on a domain with HTTPS. Point it at port `8080` of the Termix container.

Every proxy needs three things for Termix:

- WebSockets: Terminals, remote desktop and live updates all use them.
- Long timeouts: A terminal can sit idle for hours. Short timeouts drop it.
- Big uploads: The file manager sends large files. Don't cap the body size.

## nginx

```nginx
server {
    listen 443 ssl;
    server_name termix.example.com;

    ssl_certificate     /etc/ssl/termix.crt;
    ssl_certificate_key /etc/ssl/termix.key;

    client_max_body_size 0;

    location / {
        proxy_pass http://127.0.0.1:8080;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection "upgrade";
        proxy_set_header Host $http_host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_read_timeout 86400s;
        proxy_send_timeout 86400s;
    }
}
```

Use `$http_host`, not `$host`, so the port stays in the Host header when Termix is on a port other than 443. Plugin pages check it and stay blank when it is wrong.

## Caddy

Caddy passes WebSockets and has no body limit, so this is all you need:

```
termix.example.com {
    reverse_proxy 127.0.0.1:8080
}
```

## Traefik

```yaml
services:
  termix:
    labels:
      - traefik.enable=true
      - traefik.http.routers.termix.rule=Host(`termix.example.com`)
      - traefik.http.routers.termix.entrypoints=websecure
      - traefik.http.routers.termix.tls.certresolver=letsencrypt
      - traefik.http.services.termix.loadbalancer.server.port=8080
```

Traefik gives up on a request that takes longer than 60 seconds to send. If uploads fail on a slow line, raise that limit on the entry point in Traefik's own settings:

```yaml
command:
  - --entrypoints.websecure.transport.respondingTimeouts.readTimeout=1h
```

## Real client IPs

Behind a proxy, Termix sees the proxy's IP for every request. That makes rate limits and the audit log less useful. Tell Termix which proxies to trust, and it takes the client IP from `X-Forwarded-For`:

```yaml
environment:
  TRUSTED_PROXIES: "172.16.0.0/12"
```

Use your proxy's IP or network. Only list proxies you control. Anyone listed can claim to be any IP.

## Sub path

To serve Termix at `https://example.com/termix/`, set `BASE_PATH` and have the proxy strip the path before it passes the request on:

```yaml
environment:
  BASE_PATH: "/termix"
```

```nginx
location /termix/ {
    proxy_pass http://127.0.0.1:8080/;
    # plus the same headers and timeouts as above
}
```

## Sign in through the proxy

Authelia, Authentik and similar tools can sign people in to Termix for you. See [trusted proxy login](/configure/trusted-proxy-login).

## Login proxies

You only need this if you use plugins. Everything built into Termix works behind a login proxy as is.

If a login proxy like Authelia, Authentik, Cloudflare Access or basic auth sits in front of Termix, let these three paths through without its login:

- `/plugin-assets/`
- `/plugin-api/`
- `/plugin-ws/`

Plugins run in sandboxed frames. The browser sends no cookies and no saved basic auth login with anything a frame loads, so the proxy sends those requests to its login page and plugins never start. You see "Getting plugins ready" on every load, plugin pages stay empty, and Termix says "Plugins can't load their files". A [diagnostics report](/guide/diagnostics) shows it at the top, under Detected problems.

### Is it safe

Yes. Only these three paths skip the proxy, and each is still protected:

- `/plugin-assets/` only serves plugin code. It is the same for every server and holds nothing about you, your hosts or your keys.
- `/plugin-api/` and `/plugin-ws/` still need a Termix login. Every request from a plugin carries a short token tied to your session, and without one Termix answers 401 or closes the socket. The few routes there that answer without a login are sign in steps, like single sign-on callbacks, and the list of plugins the sign in and guest pages load, which have to be reachable to sign in anyway.
- The app itself, `/users/` and every other path stay behind the proxy.

There is no way around the bypass. A sandboxed frame can't send the proxy's cookie, and the browser does not let a page add headers to the scripts it loads, so nothing the proxy checks can reach it. Termix keeps the frames sandboxed so a plugin can't read your login or other plugins' data.

### Authelia

Put this rule before the one that protects Termix:

```yaml
access_control:
  rules:
    - domain: termix.example.com
      resources:
        - "^/plugin-assets/"
        - "^/plugin-api/"
        - "^/plugin-ws/"
      policy: bypass
```

### Traefik

With Authelia, Authentik or another forward auth middleware, add a second router for the three paths without the middleware. It needs the higher priority:

```yaml
http:
  routers:
    termix-plugins:
      rule: "Host(`termix.example.com`) && (PathPrefix(`/plugin-assets/`) || PathPrefix(`/plugin-api/`) || PathPrefix(`/plugin-ws/`))"
      entryPoints: [websecure]
      priority: 100
      service: termix
      tls: {}
    termix:
      rule: "Host(`termix.example.com`)"
      entryPoints: [websecure]
      middlewares: [authelia]
      service: termix
      tls: {}
```

### Caddy

With `basic_auth` or `forward_auth`, skip the three paths:

```
termix.example.com {
    @protected {
        not path /plugin-assets/* /plugin-api/* /plugin-ws/*
    }
    basic_auth @protected {
        admin <hash from caddy hash-password>
    }
    reverse_proxy 127.0.0.1:8080
}
```

### Nginx Proxy Manager

Add this to the proxy host's Advanced tab, next to the Authelia or Authentik block. Locations without `auth_request` skip the login:

```nginx
location ~ ^/plugin-(assets|api|ws)/ {
    proxy_pass $forward_scheme://$server:$port;
    proxy_http_version 1.1;
    proxy_set_header Host $http_host;
    proxy_set_header Upgrade $http_upgrade;
    proxy_set_header Connection "upgrade";
    proxy_set_header X-Forwarded-Proto $scheme;
    proxy_read_timeout 86400s;
}
```

The same block works in plain nginx with `proxy_pass http://127.0.0.1:8080;`.

### Authentik

In the Termix proxy provider, open Advanced protocol settings and add the paths under Unauthenticated Paths:

```
^/plugin-assets/.*
^/plugin-api/.*
^/plugin-ws/.*
```

### Cloudflare Access

Add a second self-hosted application on the same hostname with the paths `plugin-assets`, `plugin-api` and `plugin-ws`, and give it a policy with the Bypass action that includes Everyone. Cloudflare uses the more specific path, so the rest of Termix stays behind Access.

The Authelia, Traefik and Caddy setups and the nginx block above were tested with Termix 26.11.3. The Authentik and Cloudflare Access ones come from people running them.

## Callback URLs

Sign in plugins like [Single sign-on](/guide/login) build callback URLs from the request. If they come out as `http://` behind an HTTPS proxy, make sure the proxy sends `X-Forwarded-Proto`, or set `EXTERNAL_FORCE_HTTPS=true`.
