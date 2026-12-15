// How far apart the pieces are, 0 to 1, t seconds after an object is spun too hard.
export const HOLD = 1.6;
export const BURST = 2.7;

export function burst(t: number) {
  if (t <= 0 || t >= BURST) return 0;
  if (t < HOLD) return 1 - 2 ** ((-9 * t) / HOLD);
  const p = (t - HOLD) / (BURST - HOLD);
  return 1 - p * p * (3 - 2 * p);
}
