---
name: verify-hanabi-taikai
description: "Drives the 营火会小镇 browser game through its real HUD and canvas. Use when proving town controls: the opening zoom, the 64/普通 pixel toggle, fox henshin, or mute."
---

# Verify 营火会小镇

Prefer `npm run test:browser`. That Playwright suite covers the opening zoom, `64` / `普通`, `变` / `F`, and mute, including reload.

If you must drive by hand:

1. Never open `http://localhost:5173` or https://noowxela.github.io/hanabi-taikai/. Those may be the user's session.
2. Start a private server with `scripts/verify-server.sh start`. It refuses port 5173 and runs `doctor.sh`.
3. `window.__game` exists only in `npm run dev`. After a real click or key, use `__game.step(seconds)` because a background tab pauses `requestAnimationFrame`. Do not call `go`, `setPixelDetail`, or `henshin`.
4. Click the visible button name. `变` and `F` are different entry points. A HUD click does not start the opening zoom.
5. Stop with `scripts/verify-server.sh stop`. Kill only the doctor-accepted pid.

Node.js 24 is required.
