#!/usr/bin/with-contenv bash
# Fills the made up hosts with tools and files, so the pictures have something
# to show. Runs once when the container starts.
apk add --no-cache htop nginx >/dev/null
printf '' >/etc/motd
home=/config

write() {
  mkdir -p "$(dirname "$home/$1")"
  cat >"$home/$1"
}

case "$(hostname)" in
  web-*)
    write site/index.html <<'HTML'
<!doctype html>
<title>home.lan</title>
<h1>It works</h1>
HTML
    write site/nginx.conf <<'CONF'
server {
    listen 80;
    server_name web-01.home.lan;
    root /config/site;

    access_log /config/logs/access.log;

    location / {
        try_files $uri $uri/ =404;
    }

    location /health {
        return 200 "ok\n";
    }

    location /api/ {
        proxy_pass http://db-01.home.lan:8000/;
        proxy_set_header Host $host;
        proxy_set_header X-Forwarded-For $remote_addr;
    }
}
CONF
    write site/deploy.sh <<'SH'
#!/bin/sh
set -e
git -C /config/site pull --ff-only
nginx -t && nginx -s reload
SH
    write site/assets/style.css <<'CSS'
body { font-family: sans-serif; }
CSS
    write site/README.md <<'MD'
# web-01

The public site. Run deploy.sh after a change.
MD
    mkdir -p /run/nginx && nginx
    ;;
  db-01)
    for day in 21 22 23; do
      write "backups/app-2026-12-$day.sql.gz" </dev/null
      head -c $((day * 90000)) /dev/urandom >"$home/backups/app-2026-12-$day.sql.gz"
    done
    write backups/rotate.sh <<'SH'
#!/bin/sh
find /config/backups -name '*.sql.gz' -mtime +14 -delete
SH
    ;;
  nas | backup)
    write data/notes.txt <<'TXT'
Photos and documents. Copied to backup.home.lan every night.
TXT
    ;;
esac

find "$home" -path "$home/.ssh" -prune -o -newer /etc/os-release -exec touch -d "2026-12-18 09:30:00" {} +
chmod 755 "$home"/site/deploy.sh "$home"/backups/rotate.sh 2>/dev/null
chown -R alex:users "$home"/site "$home"/backups "$home"/data 2>/dev/null
true
