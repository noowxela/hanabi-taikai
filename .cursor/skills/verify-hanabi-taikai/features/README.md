# 营火会小镇 verification map

This directory is the maintained source for verifying the user-facing town controls. Read the index before driving the app, then use the matching feature file as the recipe.

## Baseline preconditions

- Launch a private dev server with the Launch steps in [../SKILL.md](../SKILL.md). The URL is whatever `/tmp/hanabi-taikai-verify/url` contains, normally `http://127.0.0.1:5198`.
- Run `doctor.sh` and require the printed URL and listener pid.
- Never drive an instance that doctor did not accept. In particular, do not drive port 5173 or the GitHub Pages site.
- A fresh port has empty `localStorage`. The town button then reads `64`, mute reads `静音`, and the player is a fox in the wide shot.

## Driving conventions

- Start every recipe from a fresh load of that URL unless its preconditions say otherwise.
- Prefer button accessible names from the snapshot over CSS selectors or coordinates.
- Click `#game` only when the recipe says to zoom. HUD clicks do not zoom.
- After a gesture that starts a timer, call `window.__game.step(seconds)`. Do not set game fields yourself.
- Keep proof files under `/tmp/hanabi-taikai-verify/evidence/<feature-id>/`.

## Proof and skip reporting

- Capture the user action and the resulting state, not only the final screen.
- UI proof includes an accessibility snapshot and a screenshot that shows the HUD title `营火会小镇`.
- Side-effect proof includes the `state.json` object from the skill's evaluate snippet.
- Record the feature ID and the entry point used with every artifact.
- Report an unreachable path with the attempted action and the unmet precondition.
- Do not report a skipped entry point as verified through a different path.

## Feature entry contract

Each feature file starts with an H1 title and one paragraph describing the user-visible behavior. It then uses exactly four H2 sections in this order.

1. `Sub-features` lists short IDs with one line for each behavior.
2. `How to get to it (user POV)` lists every user entry point.
3. `Driving it with browser CDP` starts with `Preconditions:` and uses labeled bullets that pair each user action with an exact command and observable result.
4. `Gotchas` lists traps that can waste or invalidate a verification run.

## Features

- [Opening view](./opening-view.md) covers the wide shot, the canvas zoom, and movement staying locked until the zoom finishes.
- [Pixel detail](./pixel-detail.md) covers the town `64` / `普通` toggle and the saved choice.
- [Henshin](./henshin.md) covers `变` and `F`, in both directions, with the smoke puff.
- [Mute](./mute.md) covers `静音` / `声音` and the saved mute flag.
