// The rules of the toy bricks on the Hire us page: a flat wall of studs, gravity, nothing floating.
export const COLS = 8;
export const ROWS = 6;

export type Brick = { id: number; x: number; y: number; w: number; color: string };

/** The row a brick `w` studs wide would land on if dropped at column x. */
export const landing = (bricks: Brick[], x: number, w: number) =>
  Math.max(0, ...bricks.filter((b) => b.x < x + w && x < b.x + b.w).map((b) => b.y + 1));

export const column = (x: number, w: number) => Math.min(Math.max(Math.round(x), 0), COLS - w);

/** Drops everything that has lost its support, lowest first. */
export function settle(bricks: Brick[]) {
  const done: Brick[] = [];
  for (const b of [...bricks].sort((a, z) => a.y - z.y)) done.push({ ...b, y: landing(done, b.x, b.w) });
  return done;
}
