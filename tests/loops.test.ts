import assert from 'node:assert/strict';
import { test } from 'node:test';
import { LOOP_BEATS, LOOPS } from '../src/audio/loops.ts';

const PENTATONIC = new Set([0, 2, 4, 7, 9]); // C D E G A

test('location loops keep the published tempos and 32-beat pentatonic lines', () => {
  assert.equal(LOOPS.town.bpm, 108);
  assert.equal(LOOPS.pond.bpm, 96);
  assert.equal(LOOPS.watch.bpm, 108);
  assert.equal(LOOPS.train.bpm, 104);
  assert.equal(LOOPS.arcade.bpm, 128);
  assert.equal(LOOP_BEATS, 32);

  for (const [id, loop] of Object.entries(LOOPS)) {
    assert.equal(loop.melody.length, LOOP_BEATS, id);
    for (const note of loop.melody) {
      if (note === 0) continue;
      assert.ok(PENTATONIC.has(note % 12), `${id} note ${note} is not C D E G A`);
    }
  }
});
