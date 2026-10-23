# Mute

Mute silences the town music and the effects. The choice stays on this origin. The button name is the state the player can switch to.

## Sub-features

- `mute-on` silences sound and saves that choice.
- `mute-off` restores sound and saves that choice.
- `mute-persist` shows the saved choice again after a reload, before any other click.

## How to get to it (user POV)

- Choose the button named `静音` to turn sound off.
- Choose the button named `声音` to turn sound on.
- Reload the page. The button shows the saved choice before the picture is clicked.

## Driving it with browser CDP

Preconditions:

- Doctor accepted the verification URL.
- The page was just loaded, so there is no `hanabi-taikai.audio.v1` and the button is named `静音`.

- **Mute.** Choose `静音`. Run `browser_click` with the accessible name `静音`. The button is now named `声音`. `localStorage.getItem('hanabi-taikai.audio.v1')` is `{"muted":true}`.
- **Unmute.** Choose `声音`. Run `browser_click` with the accessible name `声音`. The button is named `静音`. The same key is `{"muted":false}`.
- **Reload.** Load the verification URL again. Before clicking the picture, the button is still named `静音` and the key is still `{"muted":false}`.
- **Proof.** Save the post-reload snapshot, screenshot, and evaluate result to `/tmp/hanabi-taikai-verify/evidence/mute/`. The snapshot lists `静音`. `state.json` contains `"audio": "{\"muted\":false}"`.

## Gotchas

- The first `静音` click also unlocks the audio context. The label change and the saved key are the proof, not a sound you hear.
- This browser session cannot hear the speakers. Do not treat silence in the tool as proof, and do not treat a running `AudioContext` as proof of unmute.
- `静音` and `声音` are one button. Click the name that is on screen.
