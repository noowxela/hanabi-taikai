import assert from 'node:assert/strict';
import { test } from 'node:test';
import { PALETTE_HEX, paletteOklab, paletteSrgb } from '../src/render/palette.ts';

test('palette has 34 unique sRGB colours', () => {
  assert.equal(PALETTE_HEX.length, 34);
  assert.equal(new Set(PALETTE_HEX).size, 34);
});

test('paletteSrgb and paletteOklab derive one entry per hex', () => {
  assert.equal(paletteSrgb().length, PALETTE_HEX.length);
  assert.equal(paletteOklab().length, PALETTE_HEX.length);
});
