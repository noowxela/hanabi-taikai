# Henshin

Henshin turns the player from the fox into the kid in the yukata, and back. A short smoke puff plays around the player. The form is not saved.

## Sub-features

- `henshin-button` changes form from the `变` button, both directions.
- `henshin-key` changes form with `F`, both directions.
- `henshin-smoke` shows the puff while the form swaps.
- `henshin-fresh` starts as the fox again after a reload.

## How to get to it (user POV)

- Choose the town button named `变`.
- Press `F` while no dialog is open.

## Driving it with browser CDP

Preconditions:

- Doctor accepted the verification URL.
- The page was just loaded. Evaluate shows `isFox: true`.
- The HUD title is `营火会小镇`.

- **Button to human.** Choose `变`. Run `browser_click` with the accessible name `变`. Immediately evaluate: `isFox` is `false`. Call `window.__game.step(0.5)` and evaluate again: `isFox` is still `false`.
- **Button back to fox.** Choose `变` again. Run `browser_click` with the accessible name `变`. Evaluate: `isFox` is `true`.
- **Key to human.** Press `F`. Dispatch `new KeyboardEvent('keydown', { code: 'KeyF', bubbles: true })` on `window`, then the matching `keyup`. Evaluate: `isFox` is `false`.
- **Key back to fox.** Press `F` again the same way. Evaluate: `isFox` is `true`.
- **Reload.** Load the verification URL again. Evaluate: `isFox` is `true` even if the last form was human.
- **Proof.** Save the snapshot and screenshot taken just after the first `变` click, plus `state.json`, to `/tmp/hanabi-taikai-verify/evidence/henshin/`. The snapshot still shows a button named `变`. `state.json` has `"isFox": false`.

## Gotchas

- The `变` button and `F` both change form. Driving one does not prove the other.
- `F` is ignored as a repeat while the key is held. Dispatch one keydown, then keyup.
- Smoke lasts about 0.45 seconds. A screenshot taken after `step(0.5)` shows the new form with the puff already gone. To catch the puff, screenshot before stepping.
- A reload always starts as the fox. The form is not in `localStorage`.
- Do not call `player.henshin()` or `swapForm()`.
