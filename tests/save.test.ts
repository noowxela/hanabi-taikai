import assert from 'node:assert/strict';
import { test } from 'node:test';
import { SAVE_PREFIX, isRecord, loadJson, saveJson } from '../src/save.ts';
import { rawStorage, resetStorage } from './setup-storage.ts';

const isMuted = (value: unknown): value is { muted: boolean } =>
  isRecord(value) && typeof value.muted === 'boolean';

test('saves use the hanabi-taikai prefix and fall back on bad JSON', () => {
  resetStorage();
  assert.equal(SAVE_PREFIX, 'hanabi-taikai.');
  assert.deepEqual(loadJson('audio.v1', { muted: false }, isMuted), { muted: false });

  saveJson('audio.v1', { muted: true });
  assert.equal(rawStorage().get('hanabi-taikai.audio.v1'), '{"muted":true}');
  assert.deepEqual(loadJson('audio.v1', { muted: false }, isMuted), { muted: true });

  rawStorage().set('hanabi-taikai.audio.v1', '{');
  assert.deepEqual(loadJson('audio.v1', { muted: false }, isMuted), { muted: false });

  rawStorage().set('hanabi-taikai.audio.v1', '{"muted":"yes"}');
  assert.deepEqual(loadJson('audio.v1', { muted: false }, isMuted), { muted: false });
});
