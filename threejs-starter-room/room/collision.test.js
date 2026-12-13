import assert from 'node:assert/strict';
import { hits, move, rayBox } from './collision.js';

const table = [{ minX: -1, maxX: 1, minZ: -1, maxZ: 1 }];

assert.equal(hits(0, 0, 0.3, table), true, 'inside box');
assert.equal(hits(1.2, 0, 0.3, table), true, 'within radius of edge');
assert.equal(hits(1.4, 0, 0.3, table), false, 'clear of edge');
assert.equal(hits(1.25, 1.25, 0.3, table), false, 'corner uses distance, not square');

assert.deepEqual(move(2, 0, -0.5, 0, 0.3, table), [1.5, 0], 'free move');
assert.deepEqual(move(1.4, 0, -0.5, 0, 0.3, table), [1.4, 0], 'blocked');
assert.deepEqual(move(1.4, 0, -0.5, 0.2, 0.3, table), [1.4, 0.2], 'slides along edge');

const cube = [[0, 0, 0], [1, 1, 1]];
assert.deepEqual(rayBox([-5, 0.5, 0.5], [1, 0, 0], ...cube), { t: 5, axis: 0, sign: -1 }, 'enters -x face');
assert.deepEqual(rayBox([0.5, 5, 0.5], [0, -1, 0], ...cube), { t: 4, axis: 1, sign: 1 }, 'enters +y face');
assert.equal(rayBox([-5, 2, 0.5], [1, 0, 0], ...cube), null, 'passes beside');
assert.equal(rayBox([5, 0.5, 0.5], [1, 0, 0], ...cube), null, 'box is behind');
assert.ok(rayBox([0.5, 0.5, 0.5], [1, 0, 0], ...cube).t < 0, 'starts inside');
assert.equal(rayBox([0.5, 0.5, -1], [0, 0, 1], [0, 0, 0], [1, 1, 0]).t, 1, 'flat pane');

console.log('collision ok');
