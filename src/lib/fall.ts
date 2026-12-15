// A letter loose on the floor. x and y are offsets from where it belongs; the floor is y = 0 and up is negative.
export type Loose = { x: number; y: number; vx: number; vy: number; r: number; vr: number };

export function step(b: Loose, dt: number, gravity: number, minX: number, maxX: number) {
  b.vy += gravity * dt;
  b.x += b.vx * dt;
  b.y += b.vy * dt;
  b.r += b.vr * dt;
  if (b.x < minX || b.x > maxX) {
    b.x = Math.min(Math.max(b.x, minX), maxX);
    b.vx *= -0.6;
  }
  if (b.y > 0) {
    b.y = 0;
    b.vy = b.vy > gravity / 12 ? -b.vy * 0.45 : 0;
    b.vx *= 0.8;
    b.vr *= 0.7;
  }
}

/** A letter as a circle: its centre at home, and how much room it takes. */
export type Body = { b: Loose; cx: number; cy: number; r: number };

export function collide(bodies: Body[]) {
  // A few passes, so pushing one pair apart does not leave the next one overlapping.
  for (let pass = 0; pass < 4; pass++) {
    bodies.forEach((one, i) => {
      for (const two of bodies.slice(i + 1)) {
        const dx = two.cx + two.b.x - one.cx - one.b.x;
        const dy = two.cy + two.b.y - one.cy - one.b.y;
        const d = Math.hypot(dx, dy);
        const overlap = one.r + two.r - d;
        if (overlap <= 0) continue;
        const [nx, ny] = d ? [dx / d, dy / d] : [1, 0];
        one.b.x -= (nx * overlap) / 2;
        two.b.x += (nx * overlap) / 2;
        one.b.y = Math.min(one.b.y - (ny * overlap) / 2, 0);
        two.b.y = Math.min(two.b.y + (ny * overlap) / 2, 0);
        const closing = (two.b.vx - one.b.vx) * nx + (two.b.vy - one.b.vy) * ny;
        if (closing >= 0) continue;
        const push = ((closing < -200 ? 1.5 : 1) * closing) / 2; // soft touches do not bounce
        one.b.vx += push * nx;
        one.b.vy += push * ny;
        two.b.vx -= push * nx;
        two.b.vy -= push * ny;
      }
    });
  }
}
