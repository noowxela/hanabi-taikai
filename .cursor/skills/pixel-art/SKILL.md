---
name: pixel-art
description: >-
  Keeps hanabi-taikai pixel art intentional: one art-pixel size, the existing
  palette, integer scale, and forms that read at town scale. Use when changing
  the pixel pipeline, palette, camera pixels-per-unit, meshes, canvas sprites,
  outlines, or when the user mentions pixel art, pixel scale, mixels, or jaggies.
---

# Pixel art

Every art pixel is placed on purpose. Before a visual change, read `src/render/pixelPipeline.ts`, `src/render/palette.ts`, `src/render/pixelDetail.ts`, and `src/render/cameraRig.ts`, then name the short side, integer `scale`, and that scene's `pixelsPerUnit`.

`npm run lint` and `npm test` enforce palette membership, nearest sampling, integer scale ≥ 2, the 150/16 ↔ 441/47 framing, one key-light factory, and `depthWrite: false` on lines, points, and transparent unlit meshes. Do not restate those constants here.

## Drawing

**One size.** One art pixel is the same size across the frame. A larger prop is redrawn at the scene `pixelsPerUnit`. Mixed pixel sizes are mixels.

**Grid.** Vertices sit on the art-pixel grid. Turns are 90° via `CameraRig`. A free angle resamples the grid.

**Lines.** Diagonals use equal segment lengths. Curves change segment length in one direction. A 1 px stroke connects only at diagonal corners.

**Value first.** The form still reads in grayscale. Keep one light direction. Shade the volume. Break bands that hug the outline. The engine outline is the depth pass; painted rims on meshes fight it.

**Sprites on changing backgrounds.** Anti-alias only inside the sprite.

**Motion.** At this resolution a walk is 6 held frames. Squash and stretch keep area. Anticipate by squashing opposite the action first.

Readable town props are about one world unit tall. Design silhouettes for that. The koi collection is a separate 32×14 canvas in `src/ui/koiSprite.ts`, drawn at an integer multiple.

A new colour is a new `PALETTE_HEX` entry. Thin props stay 1 art pixel and do not write depth.

Done when `npm run check` passes and a changed scene has a browser screenshot at desktop and, if layout moved, 390×844.
