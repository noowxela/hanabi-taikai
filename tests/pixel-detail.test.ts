import assert from 'node:assert/strict';
import { test } from 'node:test';
import { SHORT_SIDE, TOWN_PPU } from '../src/render/pixelMetrics.ts';
import { pixelScale } from '../src/render/pixelScale.ts';

test('64 look keeps the same town framing as the current look', () => {
  const current = SHORT_SIDE.current / TOWN_PPU.current;
  const detail = SHORT_SIDE.detail / TOWN_PPU.detail;
  assert.ok(Math.abs(detail - current) / current < 0.01);
});

test('pixel scale is an integer of at least 2', () => {
  for (const shortSide of [SHORT_SIDE.current, SHORT_SIDE.detail]) {
    for (const drawMin of [320, 390, 768, 844, 1080, 1440]) {
      const scale = pixelScale(drawMin, shortSide);
      assert.equal(scale, Math.max(2, Math.round(drawMin / shortSide)));
      assert.ok(Number.isInteger(scale) && scale >= 2);
    }
  }
});
