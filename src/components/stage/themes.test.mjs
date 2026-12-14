import assert from "node:assert/strict";
import { test } from "node:test";

const luminance = (hex) =>
  [1, 3, 5]
    .map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4))
    .reduce((sum, c, i) => sum + c * [0.2126, 0.7152, 0.0722][i], 0);

const contrast = (a, b) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};

test("text is readable on the stage and the dark page", async () => {
  const { TYPE, PAGE, THEMES } = await import("./themes.ts");
  const check = (a, b, needed) => assert.ok(contrast(a, b) >= needed, `${a} on ${b} is ${contrast(a, b).toFixed(2)}:1`);
  check(PAGE.ink, PAGE.paper, 4.5);
  check(PAGE.muted, PAGE.paper, 4.5);
  check(PAGE.muted, PAGE.raised, 4.5);
  for (const { glow, field, deep, accent } of Object.values(THEMES)) {
    check(TYPE, glow, 3); // large display type needs less
    check(TYPE, field, 3);
    check(TYPE, deep, 4.5);
    check(accent, PAGE.paper, 3);
  }
});
