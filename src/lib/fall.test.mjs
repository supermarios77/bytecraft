import assert from "node:assert/strict";
import test from "node:test";
import { collide, step } from "./fall.ts";

test("a thrown letter comes to rest on the floor, inside the walls", () => {
  const b = { x: 0, y: 0, vx: 900, vy: -900, r: 0, vr: 200 };
  for (let i = 0; i < 600; i++) {
    step(b, 1 / 60, 2000, -100, 100);
    assert.ok(b.y <= 0 && b.x >= -100 && b.x <= 100);
  }
  assert.equal(b.y, 0);
  assert.ok(Math.abs(b.vx) < 1 && Math.abs(b.vr) < 1);
});

test("letters thrown onto the same spot end up side by side", () => {
  const bodies = [0, 100, 200].map((cx, i) => ({ b: { x: 100 - cx, y: -i, vx: 0, vy: 0, r: 0, vr: 0 }, cx, cy: 0, r: 30 }));
  for (let i = 0; i < 600; i++) {
    for (const { b } of bodies) step(b, 1 / 60, 2000, -400, 400);
    collide(bodies);
  }
  bodies.forEach((one, i) => {
    for (const two of bodies.slice(i + 1)) assert.ok(Math.hypot(two.cx + two.b.x - one.cx - one.b.x, two.b.y - one.b.y) > 55);
  });
});
