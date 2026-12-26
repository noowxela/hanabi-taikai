# For coding agents

Pixel-art 3D browser game (Vite + TypeScript + Three.js). `npm run build` type-checks and builds `dist/`; a push to `main` publishes GitHub Pages.

After changing the game, prove the town controls still work with [`.cursor/skills/verify-hanabi-taikai/SKILL.md`](.cursor/skills/verify-hanabi-taikai/SKILL.md).

| Rule | Enforced by |
| --- | --- |
| Type errors and build failures do not reach `main` | `npm run build` (`tsc --noEmit && vite build`) in CI `.github/workflows/ci.yml` |
| The Pages build uses base `/hanabi-taikai/`, local dev and preview use `/` | `vite.config.ts` (`GITHUB_ACTIONS`) |
| Saves stay under the `hanabi-taikai.` localStorage prefix | review only |
