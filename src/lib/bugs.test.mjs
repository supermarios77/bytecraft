import assert from "node:assert/strict";
import test from "node:test";
import { crawl, exit, LIMIT, offspring, spread } from "./bugs.ts";

test("bugs stay on the screen", () => {
  const b = { x: 40, y: 40, angle: 3.5, speed: 500 };
  for (let i = 0; i < 600; i++) {
    crawl(b, 1 / 30, Math.sin(i), 375, 700, 28);
    assert.ok(b.x >= 28 && b.x <= 347 && b.y >= 28 && b.y <= 690);
  }
});

test("the infestation ends", () => {
  let spawned = 1;
  let alive = 1;
  while (alive) {
    const born = offspring(spawned);
    spawned += born;
    alive += born - 1;
  }
  assert.equal(spawned, LIMIT);
});

test("a bug under a rising floor walks up without jumping or jittering", () => {
  const b = { x: 100, y: 600, angle: 1.2, speed: 100 };
  let last = b.y;
  for (let i = 0; i < 120; i++) {
    crawl(b, 1 / 60, 0, 800, 400, 28);
    assert.ok(b.y < last + 2 && last - b.y < 60);
    last = b.y;
  }
  assert.ok(b.y <= 373);
});

test("stacked bugs move apart", () => {
  const bugs = [0, 1].map(() => ({ x: 100, y: 100, angle: 0, speed: 0 }));
  for (let i = 0; i < 120; i++) spread(bugs, 1 / 60, 44);
  assert.ok(Math.abs(bugs[1].x - bugs[0].x) > 43);
});

test("the way out starts where the bug is and ends at the top", () => {
  assert.deepEqual(exit(0, 100, 600, 90, 1).map(Math.round), [100, 600]);
  assert.deepEqual(exit(1, 100, 600, 90, -1).map(Math.round), [10, 90]);
});
