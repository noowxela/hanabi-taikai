# Pixel detail

Pixel detail lets a player switch the town between the chunky look and the finer 64 look. The choice stays on this origin.

## Sub-features

- `pixel-finer` switches from the chunky look to 64 and saves that choice.
- `pixel-chunky` switches back to the chunky look and saves that choice.
- `pixel-persist` shows the saved choice again after a reload.

## How to get to it (user POV)

- On the town HUD, choose the button named `64` to turn the fine look on.
- On the town HUD, choose the button named `普通` to turn the fine look off.
- Reload the town page. The button name shows the saved choice.

## Driving it with browser CDP

Preconditions:

- Doctor accepted the verification URL.
- The page was just loaded, so `localStorage` has no `hanabi-taikai.pixel.v1` and the button is named `64`.
- The HUD title is `营火会小镇`.

- **Turn 64 on.** Choose `64`. Run `browser_click` with the accessible name `64`. The button is now named `普通`. `Runtime.evaluate` of `localStorage.getItem('hanabi-taikai.pixel.v1')` is `{"detail":true}`.
- **Turn 64 off.** Choose `普通`. Run `browser_click` with the accessible name `普通`. The button is named `64` again. The same key is `{"detail":false}`.
- **Reload.** Load the verification URL again. Run `browser_navigate` to that URL. The button is still named `64` and the key is still `{"detail":false}`.
- **Proof.** Save the post-reload snapshot, screenshot, and evaluate result to `/tmp/hanabi-taikai-verify/evidence/pixel-detail/`. The snapshot lists `64` and `营火会小镇`. `state.json` contains `"pixel": "{\"detail\":false}"`.

## Gotchas

- The button name is the action's result, not a fixed label. Click the name that is on screen.
- A click also plays the UI click. That sound is not the proof.
- The GitHub Pages origin and port 5173 have their own saved value. Do not read those.
- `普通` and `64` only appear on the town HUD. Other scenes do not show this button.
