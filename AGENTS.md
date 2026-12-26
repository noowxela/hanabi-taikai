# For coding agents

Pixel-art 3D browser game (Vite + TypeScript + Three.js). Node.js 24.

Run `npm run check && npm run lint && npm test && npm run solve:train && npm run build`. After a town HUD or control change, also run `npm run test:browser`.

Read [`docs/architecture.md`](docs/architecture.md) for decisions the source does not spell out. Pixel drawing judgment is in [`.cursor/skills/pixel-art/SKILL.md`](.cursor/skills/pixel-art/SKILL.md). Historical SDDs are in [`docs/archive/`](docs/archive/README.md).

Do not drive port 5173 or the GitHub Pages site. Saves stay under the `hanabi-taikai.` localStorage prefix.
