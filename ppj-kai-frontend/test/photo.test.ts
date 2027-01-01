import assert from 'node:assert/strict';
import { test } from 'node:test';
import { fitPhoto } from '../src/lib/photo';

test('large photos shrink to the longest side and keep their proportions; small ones are untouched', () => {
  assert.deepEqual(fitPhoto(4000, 3000), { width: 1600, height: 1200 });
  assert.deepEqual(fitPhoto(3000, 4000), { width: 1200, height: 1600 });
  assert.deepEqual(fitPhoto(640, 480), { width: 640, height: 480 });
});
