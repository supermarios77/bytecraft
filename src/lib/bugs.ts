export type Bug = { x: number; y: number; angle: number; speed: number };

// Squashing one brings two more, until this many have turned up. Then you can win.
export const LIMIT = 15;
export const offspring = (spawned: number) => Math.min(2, LIMIT - spawned);

const clamp = (v: number, low: number, high: number) => Math.min(Math.max(v, low), high);

/** One step. `floor` moves as you scroll, so a bug caught below it walks back up instead of jumping. */
export function crawl(b: Bug, dt: number, turn: number, width: number, floor: number, margin: number) {
  b.angle += turn * dt;
  let [dx, dy] = [Math.cos(b.angle), Math.sin(b.angle)];
  // Turn away from an edge once; flipping every frame while past it is what stutters.
  if ((b.x <= margin && dx < 0) || (b.x >= width - margin && dx > 0)) dx = -dx;
  if ((b.y <= margin && dy < 0) || (b.y >= floor - margin && dy > 0)) dy = -dy;
  b.angle = Math.atan2(dy, dx);
  b.x = clamp(b.x + dx * b.speed * dt, margin, width - margin);
  b.y = Math.max(b.y + dy * b.speed * dt, margin);
  const over = b.y - (floor - margin);
  if (over > 0) b.y -= over * Math.min(dt * 12, 1);
}

/** Nudges bugs that sit on each other apart, so the crowd stays countable. */
export function spread(bugs: Bug[], dt: number, gap: number) {
  bugs.forEach((a, i) => {
    for (const b of bugs.slice(i + 1)) {
      const [dx, dy] = [b.x - a.x, b.y - a.y];
      const d = Math.hypot(dx, dy);
      if (d >= gap) continue;
      const push = ((gap - d) / 2) * Math.min(dt * 8, 1);
      const [ux, uy] = d ? [dx / d, dy / d] : [1, 0];
      a.x -= ux * push;
      a.y -= uy * push;
      b.x += ux * push;
      b.y += uy * push;
    }
  });
}

/** The way out, u from 0 to 1: one loop-the-loop while climbing from where it stood to `top`. */
export function exit(u: number, x: number, y: number, top: number, side: number) {
  const turn = u * Math.PI * 2;
  return [x + side * (70 * Math.sin(turn) + 90 * u), y + (top - y) * u - 50 * (1 - Math.cos(turn))];
}
