import assert from 'node:assert/strict';
import test from 'node:test';

import { restoreHintBudget } from './hint-budget.mjs';

test('restores earlier slots first within each cap and the shared limit', () => {
  const caps = [1, 4, 4, 4];
  const saved = [4, 2, 8, 4];
  const restored = restoreHintBudget({ limit: 5, caps, saved });

  assert.deepEqual(restored, { used: [1, 2, 2, 0], remaining: 0 });
  assert.deepEqual(saved, [4, 2, 8, 4]);
  assert.deepEqual(restoreHintBudget({ limit: 5, caps, saved: restored.used }), restored);
});

test('invalid saved counts use zero and leave capacity for valid later slots', () => {
  const restored = restoreHintBudget({
    limit: 5,
    caps: [8, 8, 8, 8, 8, 2, 4, 4],
    saved: [NaN, Infinity, -2, 1.5, '2', 3],
  });

  assert.deepEqual(restored.used, [0, 0, 0, 0, 0, 2, 0, 0]);
  assert.equal(restored.remaining, 3);
  assert.equal(restored.used.reduce((total, count) => total + count, 0) + restored.remaining, 5);
});

test('ignores saved values outside the current slot list and accepts a zero limit', () => {
  assert.deepEqual(restoreHintBudget({ limit: 3, caps: [1], saved: [1, 9] }), {
    used: [1], remaining: 2,
  });
  assert.deepEqual(restoreHintBudget({ limit: 0, caps: [1], saved: [1] }), {
    used: [0], remaining: 0,
  });
});

test('rejects invalid configured limits and capacities', () => {
  assert.throws(() => restoreHintBudget({ limit: -1, caps: [], saved: [] }), RangeError);
  assert.throws(() => restoreHintBudget({ limit: 3, caps: [Infinity], saved: [1] }), RangeError);
});
