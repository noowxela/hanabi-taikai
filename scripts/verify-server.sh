#!/bin/sh
# Start, doctor, or stop a private verification server. Refuses port 5173.
set -eu
cmd=${1:?usage: verify-server.sh start|doctor|stop [port]}
port=${2:-5198}
root=/tmp/hanabi-taikai-verify
skill_doctor=.cursor/skills/verify-hanabi-taikai/doctor.sh

if [ "$port" = 5173 ]; then
  echo "verify-server: refuse port 5173"
  exit 1
fi

case "$cmd" in
  start)
    mkdir -p "$root/evidence"
    if ss -ltnH "sport = :$port" | grep -q .; then
      echo "verify-server: port $port is already taken"
      exit 1
    fi
    npm run dev -- --host 127.0.0.1 --port "$port" --strictPort \
      > "$root/server.log" 2>&1 &
    echo $! > "$root/server.pid"
    echo "http://127.0.0.1:$port" > "$root/url"
    i=0
    while [ "$i" -lt 40 ]; do
      if grep -q 'Local:' "$root/server.log" 2>/dev/null; then
        "$skill_doctor" "$(cat "$root/url")" "$root/server.pid"
        exit 0
      fi
      i=$((i + 1))
      sleep 0.25
    done
    echo "verify-server: server did not become ready"
    exit 1
    ;;
  doctor)
    "$skill_doctor" "$(cat "$root/url")" "$root/server.pid"
    ;;
  stop)
    pid=$(cat "$root/server.pid")
    "$skill_doctor" "$(cat "$root/url")" "$root/server.pid" >/dev/null
    kill "$pid"
    ;;
  *)
    echo "usage: verify-server.sh start|doctor|stop [port]"
    exit 1
    ;;
esac
