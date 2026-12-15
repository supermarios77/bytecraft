import assert from "node:assert/strict";
import test from "node:test";
import { column, COLS, landing, settle } from "./bricks.ts";

const brick = (id, x, y, w) => ({ id, x, y, w, color: "#fff" });

test("a brick lands on whatever is under any of its studs", () => {
  const wall = [brick(1, 2, 0, 2), brick(2, 3, 1, 2)];
  assert.equal(landing(wall, 0, 2), 0);
  assert.equal(landing(wall, 1, 2), 1);
  assert.equal(landing(wall, 4, 2), 2);
  assert.equal(column(-3, 2), 0);
  assert.equal(column(99, 2), COLS - 2);
});

test("pulling out a support brings the rest down", () => {
  assert.deepEqual(settle([brick(2, 0, 3, 2), brick(3, 1, 5, 2)]).map((b) => b.y), [0, 1]);
});
