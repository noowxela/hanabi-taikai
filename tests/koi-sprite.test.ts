import assert from 'node:assert/strict';
import { test } from 'node:test';
import { KOI_SPRITE_HEIGHT, KOI_SPRITE_WIDTH } from '../src/ui/koiSprite.ts';

test('koi collection sprite stays 32×14', () => {
  assert.equal(KOI_SPRITE_WIDTH, 32);
  assert.equal(KOI_SPRITE_HEIGHT, 14);
});
