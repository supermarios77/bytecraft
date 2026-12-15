import assert from "node:assert/strict";
import test from "node:test";
import { burst, BURST, HOLD } from "./burst.ts";

test("pieces fly out and end exactly where they started", () => {
  assert.equal(burst(0), 0);
  assert.equal(burst(BURST), 0);
  assert.ok(burst(HOLD - 0.01) > 0.99 && burst(HOLD) > 0.99);
});
