# Opening view

Each load of the town shows the festival inside the trees. Movement waits until the player clicks or taps the picture, which zooms in.

## Sub-features

- `opening-wide` shows the tree ring and ignores walking.
- `opening-zoom` zooms in after a click on the picture.
- `opening-play` allows walking only after the zoom finishes.

## How to get to it (user POV)

- Open or reload the town page.
- Click or tap the picture, not a HUD button.
- After the zoom, walk with WASD or the arrow keys.

## Driving it with browser CDP

Preconditions:

- Doctor accepted the verification URL.
- The page was just loaded. Evaluate shows `intro` of `"wide"` and a spawn near `[0, 0, 13]`.

- **Wide shot ignores walking.** Press `W`. Dispatch `keydown` with `code: 'KeyW'` on `window`, call `window.__game.step(0.5)`, then dispatch `keyup`. Evaluate: `intro` is still `"wide"` and the spawn z is still about `13`.
- **Zoom from the picture.** Click the canvas. Run `browser_click` on `#game`, or dispatch `pointerdown` on the canvas element `#game` with `bubbles: true`. The handler ignores the event unless `target` is the canvas. Call `window.__game.step(0.8)`. Evaluate: `intro` is `"play"`.
- **Walking after the zoom.** Press `W` the same way for `0.5` seconds. Evaluate: spawn z is less than `13`.
- **Proof.** Save the wide-shot snapshot before the canvas click, the post-zoom screenshot, and both evaluate results to `/tmp/hanabi-taikai-verify/evidence/opening-view/`. The post-zoom `state.json` has `"intro": "play"`.

## Gotchas

- A click on `64`, `变`, or `静音` does not start the zoom. The pointer target must be the canvas.
- The zoom takes about 0.7 seconds. Without `step`, a background tab never finishes it, and `intro` stays `"zoom"`.
- Returning from a location in the same visit stays zoomed. Only a fresh load of the page is wide. Prove `opening-wide` on a reload, not after `go`.
- Do not assign `intro` yourself.
