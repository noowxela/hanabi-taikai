import assert from 'node:assert/strict';
import { test } from 'node:test';
import { WALK_CYCLE, WALK_POSES, WALK_STRIDE_STEP } from '../src/world/walkCycle.ts';

test('human walk is 6 held poses, 0.40 rad apart, second half mirrored', () => {
  assert.equal(WALK_CYCLE, 0.64);
  assert.equal(WALK_POSES.length, 6);
  for (let i = 1; i < 3; i++) {
    assert.ok(Math.abs(WALK_POSES[i - 1].legL - WALK_POSES[i].legL - WALK_STRIDE_STEP) < 1e-9);
  }
  for (let i = 0; i < 3; i++) {
    const a = WALK_POSES[i];
    const b = WALK_POSES[i + 3];
    assert.equal(b.legL, a.legR);
    assert.equal(b.legR, a.legL);
    assert.equal(b.armL, a.armR);
    assert.equal(b.armR, a.armL);
    assert.equal(b.squat, a.squat);
  }
});
