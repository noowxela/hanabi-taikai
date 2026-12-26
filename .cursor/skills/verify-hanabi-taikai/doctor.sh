#!/bin/sh
# Read-only check that the verification server is the one this run started.
# Usage: doctor.sh URL PIDFILE
# Uses lsof when available, otherwise ss (lsof is not installed everywhere).
set -eu
url=${1:?usage: doctor.sh URL PIDFILE}
pidfile=${2:?usage: doctor.sh URL PIDFILE}
port=$(printf '%s\n' "$url" | sed -n 's#.*:\([0-9][0-9]*\).*#\1#p')
[ -n "$port" ] || { echo "doctor: no port in $url"; exit 1; }
html=$(curl -fsS --max-time 5 "$url/")
printf '%s' "$html" | grep -q '营火会小镇' || { echo "doctor: page is not 营火会小镇"; exit 1; }
if command -v lsof >/dev/null 2>&1; then
  listen=$(lsof -nP -iTCP:"$port" -sTCP:LISTEN -t 2>/dev/null | head -1)
else
  listen=$(ss -ltnpH "sport = :$port" 2>/dev/null | sed -n 's/.*pid=\([0-9][0-9]*\).*/\1/p' | head -1)
fi
[ -n "$listen" ] || { echo "doctor: nothing is listening on $port"; exit 1; }
recorded=$(cat "$pidfile")
pid=$listen
ok=0
while [ -n "$pid" ] && [ "$pid" != "0" ] && [ "$pid" != "1" ]; do
  if [ "$pid" = "$recorded" ]; then
    ok=1
    break
  fi
  pid=$(ps -o ppid= -p "$pid" 2>/dev/null | tr -d ' ')
done
[ "$ok" = 1 ] || { echo "doctor: port $port is owned by $listen, not pid $recorded"; exit 1; }
echo "doctor: ok $url pid $recorded listener $listen"
