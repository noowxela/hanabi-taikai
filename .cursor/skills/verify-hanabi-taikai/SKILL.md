---
name: verify-hanabi-taikai
description: "Drives the 营火会小镇 browser game (hanabi-taikai) through its real HUD and canvas. Use when proving town controls: the opening zoom, the 64/普通 pixel toggle, fox henshin, or mute."
---

# Verify 营火会小镇

The primary surface is the browser game. There is no CLI, no login, and no backend. Music is generated in the page. Saves live in `localStorage` under the prefix `hanabi-taikai.` and are scoped to the origin, so a different port is a different save.

Do not drive `http://localhost:5173` or https://noowxela.github.io/hanabi-taikai/. Those may be the user's own session. `window.__game` exists only while `import.meta.env.DEV` is true, so `npm run preview` and GitHub Pages cannot complete a timed zoom.

Read [features/README.md](features/README.md) before driving. One convenient button is not proof of the other entry points listed there.

## Launch

From the repo root (`hanabi-taikai`):

```bash
mkdir -p /tmp/hanabi-taikai-verify/evidence
PORT=5198
if ss -ltnH "sport = :$PORT" | grep -q .; then   # or: lsof -nP -iTCP:"$PORT" -sTCP:LISTEN
  echo "port $PORT is already taken; pick another free port above 5173"
  exit 1
fi
npm run dev -- --host 127.0.0.1 --port "$PORT" --strictPort \
  > /tmp/hanabi-taikai-verify/server.log 2>&1 &
echo $! > /tmp/hanabi-taikai-verify/server.pid
echo "http://127.0.0.1:$PORT" > /tmp/hanabi-taikai-verify/url
```

Ready when `server.log` contains `Local:` and this succeeds:

```bash
.cursor/skills/verify-hanabi-taikai/doctor.sh \
  "$(cat /tmp/hanabi-taikai-verify/url)" \
  /tmp/hanabi-taikai-verify/server.pid
```

`npm run dev` is `vite --host`. `--host 127.0.0.1` keeps this instance off the LAN. Node 20.19+ or 22.12+ is required.

## Doctor

```bash
.cursor/skills/verify-hanabi-taikai/doctor.sh \
  "$(cat /tmp/hanabi-taikai-verify/url)" \
  /tmp/hanabi-taikai-verify/server.pid
```

The script is read-only. It uses `lsof` when installed and `ss` otherwise. It exits 0 only when all of these are true:

- `curl` of the URL returns HTML containing `营火会小镇`
- something is listening on that port
- the listener pid is the recorded pid, or a child of it

Run doctor again before any drive if the page looks stale. If it fails, do not click the user's other server. Start a new port.

## Drive

Harness: the Cursor browser (`cursor-ide-browser`). Open the URL from `/tmp/hanabi-taikai-verify/url`. Lock the tab before clicks. Prefer the accessibility snapshot and button names over coordinates.

Stable handles on the town HUD:

| Name | What it is |
| --- | --- |
| `营火会小镇` | document title and HUD title |
| `64` or `普通` | pixel-detail button; the visible name is the one to click |
| `变` | henshin |
| `静音` or `声音` | mute |
| `#game` | the canvas. A pointerdown whose target is this canvas starts the opening zoom |
| `WASD 移动 · Shift 跑 · F 变身 · Q/E 转视角 · 空格 互动` | desktop hint |

`跑`, `⟲`, and `⟳` are `only-touch`. On a desktop viewport they are not shown. Do not treat a missing touch control as a failure.

`window.__game` on the dev page is `{ scenes, go, step, pipeline, overlay, audio, current }`. Use `step(seconds)` only to advance time after a real gesture, because a background tab pauses `requestAnimationFrame`. Do not call `go`, `setPixelDetail`, or `henshin` yourself. Read state after the gesture:

```js
(() => {
  const town = window.__game.current;
  return {
    title: document.title,
    buttons: [...document.querySelectorAll('#ui button')].filter((b) => b.offsetParent).map((b) => b.textContent),
    pixel: localStorage.getItem('hanabi-taikai.pixel.v1'),
    audio: localStorage.getItem('hanabi-taikai.audio.v1'),
    isFox: town.player ? town.player.isFox : null,
    intro: town.intro ?? null,
    spawn: town.player ? town.player.position.toArray() : null,
  };
})()
```

Dispatch keyboard with `code` on `window` (`KeyW`, `KeyF`, `ShiftLeft`). The game listens on `window`, not on the canvas. Hold a key by dispatching `keydown`, calling `__game.step`, then dispatching `keyup`.

## Evidence

Write proof under `/tmp/hanabi-taikai-verify/evidence/<feature-id>/`. Cleanup must not delete that directory.

For each driven sub-feature record:

- the entry point used (button name or key)
- an accessibility snapshot taken after the action, not only the final screen
- the `Runtime.evaluate` object above, saved as `state.json`
- a screenshot of the page after the action, copied into this evidence directory if the screenshot tool stored it somewhere else

A HUD label change is not enough. Also read the matching `localStorage` key, or the player form, or `intro`. The pixel key is `hanabi-taikai.pixel.v1` with shape `{ "detail": true|false }`. The mute key is `hanabi-taikai.audio.v1` with shape `{ "muted": true|false }`.

Do not claim a skipped entry point was verified through a different one. `变` and `F` are both listed; driving one does not cover the other.

## Cleanup

Kill only the listener that doctor accepted. Never kill by process name.

```bash
PORT=$(sed -n 's#.*:\([0-9][0-9]*\).*#\1#p' /tmp/hanabi-taikai-verify/url)
PID=$(ss -ltnpH "sport = :$PORT" | sed -n 's/.*pid=\([0-9][0-9]*\).*/\1/p' | head -1)   # or: lsof -nP -iTCP:"$PORT" -sTCP:LISTEN -t
# Confirm doctor still ties this PID to server.pid, then:
kill "$PID"
```

Leave `/tmp/hanabi-taikai-verify/evidence/` in place. After cleanup, `test -f` the `state.json` you wrote. A missing proof file means cleanup was wrong.

## Helpers

[doctor.sh](doctor.sh) is the only helper. Invoke it as shown under Doctor.
