---
title: Kubernetes
description: Run Termix on Kubernetes with plain manifests.
---

# Kubernetes

Termix runs as one pod.

Termix runs as one instance only. Keep replicas at 1. A second server on the same database waits for the first to stop, then exits, so more replicas don't add anything.

## Manifests

Save this as `termix.yaml`, change the storage size and image tag if you want, then apply it.

```yaml
apiVersion: v1
kind: Namespace
metadata:
  name: termix
---
apiVersion: v1
kind: PersistentVolumeClaim
metadata:
  name: termix-data
  namespace: termix
spec:
  accessModes: [ReadWriteOnce]
  resources:
    requests:
      storage: 5Gi
---
apiVersion: apps/v1
kind: Deployment
metadata:
  name: termix
  namespace: termix
spec:
  replicas: 1
  strategy:
    type: Recreate
  selector:
    matchLabels:
      app: termix
  template:
    metadata:
      labels:
        app: termix
    spec:
      containers:
        - name: termix
          image: ghcr.io/termix-ssh/termix:latest
          ports:
            - containerPort: 8080
          env:
            - name: PORT
              value: "8080"
          volumeMounts:
            - name: data
              mountPath: /app/data
          readinessProbe:
            httpGet:
              path: /health/ready
              port: 8080
            initialDelaySeconds: 20
          livenessProbe:
            httpGet:
              path: /health/live
              port: 8080
            initialDelaySeconds: 60
      volumes:
        - name: data
          persistentVolumeClaim:
            claimName: termix-data
---
apiVersion: v1
kind: Service
metadata:
  name: termix
  namespace: termix
spec:
  selector:
    app: termix
  ports:
    - port: 8080
      targetPort: 8080
```

`/health/ready` answers 503 while Termix shuts down, so traffic moves off a pod before it stops. Both probe paths are in 26.12.0 and later; on older versions use `/health` for both.

```bash
kubectl apply -f termix.yaml
kubectl -n termix port-forward svc/termix 8080:8080
```

Open `http://localhost:8080` and do the [first run](/install/first-run).

## Expose it

Nothing is reachable from outside the cluster yet. Add an Ingress in front of the Service. This one is for Traefik, which k3s ships with:

```yaml
apiVersion: networking.k8s.io/v1
kind: Ingress
metadata:
  name: termix
  namespace: termix
spec:
  ingressClassName: traefik
  rules:
    - host: termix.example.com
      http:
        paths:
          - path: /
            pathType: Prefix
            backend:
              service:
                name: termix
                port:
                  number: 8080
```

With another controller, change `ingressClassName` and make sure it passes WebSockets, keeps idle connections open and allows big uploads. The community ingress-nginx controller is retired, so don't start a new cluster on it.

Traefik gives up on a request that takes longer than 60 seconds to send. If uploads fail on a slow line, raise `respondingTimeouts.readTimeout` on its entry point.

Set `TRUSTED_PROXIES` to your ingress controller's pod range so logs and the audit log show real client IPs. See [reverse proxy](/configure/reverse-proxy).

## Secrets

By default Termix makes its keys on first boot and keeps them in the data volume. To keep them in Kubernetes Secrets instead, mount them as files and point `JWT_SECRET_FILE`, `DATABASE_KEY_FILE` and `ENCRYPTION_KEY_FILE` at them. See [security](/security/data-and-keys#keys).

## Harden the pod

From Termix 26.11.2 the pod can run as a fixed user with every capability dropped and a read-only root filesystem. Add this to the `termix` container and give it a writable `/tmp`:

```yaml
          securityContext:
            runAsUser: 1000
            runAsGroup: 1000
            readOnlyRootFilesystem: true
            allowPrivilegeEscalation: false
            capabilities:
              drop: ["ALL"]
          volumeMounts:
            - name: data
              mountPath: /app/data
            - name: tmp
              mountPath: /tmp
      securityContext:
        fsGroup: 1000
        sysctls:
          - name: net.ipv4.ping_group_range
            value: "0 2147483647"
      volumes:
        - name: tmp
          emptyDir: {}
```

`fsGroup` makes the data volume writable for that user. The `ping_group_range` sysctl lets the Uptime plugin ping without a capability; it is a safe sysctl, so no cluster setting is needed. See [harden the container](/install/server/docker#harden-the-container) for what each part does.
