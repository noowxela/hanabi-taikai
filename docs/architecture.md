# Architecture

Vite + TypeScript + vanilla Three.js. No backend, accounts, asset files, React, or `EffectComposer`. Geometry, music, and effects are generated in code. `src/main.ts` owns the scene map and `go(id)`. Each location is a `GameScene` reached from a town `Zone`.

## Decisions that the code does not fully explain

- One custom low-res pass is enough. Extra composer targets were rejected.
- Seats are not zones. A location entrance wins over a nearby log bench.
- Facing snaps to 90°. A free camera yaw would resample the art-pixel grid.
- The fox/human form is not saved. A reload always starts as the fox.
- Bayer dither was removed because large planes stayed noisy. Flat palette bands stayed.
- Light tints and scene backgrounds are not palette entries. The post pass snaps the final pixels.
- Town `64` / `普通` changes short side and town pixels-per-unit together so the stretch of town on screen stays the same. Other scenes keep fit-to-board cameras.

## Where the live numbers live

Read the source, then run the checks:

| Concern | Source | Check |
| --- | --- | --- |
| Palette, nearest sampling, integer scale | `src/render/` | `npm run lint`, `npm test` |
| Town framing 150/16 and 441/47 | `src/render/pixelMetrics.ts` | `npm test` |
| Loop tempos and pentatonic lines | `src/audio/loops.ts` | `npm test` |
| Walk poses | `src/world/walkCycle.ts` | `npm test` |
| Saves | `src/save.ts` prefix `hanabi-taikai.` | `npm test`, `npm run lint` |
| Train pars | `src/scenes/train/levels.ts` | `npm run solve:train` |
| Town HUD controls | `src/world/town.ts`, `src/ui/overlay.ts` | `npm run test:browser` |

Historical SDDs are in [`docs/archive/`](archive/README.md).
