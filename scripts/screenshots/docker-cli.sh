#!/usr/bin/with-contenv sh
# Gives docker-01 a docker command that talks to the engine service.
apk add --no-cache docker-cli docker-cli-compose >/dev/null
if [ ! -e /usr/bin/docker-real ]; then
  mv /usr/bin/docker /usr/bin/docker-real
  printf '#!/bin/sh\nexec /usr/bin/docker-real -H %s "$@"\n' "$DOCKER_HOST_ADDR" >/usr/bin/docker
  chmod 755 /usr/bin/docker
fi
