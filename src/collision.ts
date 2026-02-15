export interface Collider {
  x1: number; z1: number; x2: number; z2: number;
  isDoor?: boolean;
}

const PLAYER_RADIUS = 0.35;

export const colliders: Collider[] = [];

// Tower base walls (floor 0: w=14, hw=7)
colliders.push({ x1: -7.3, z1: 6.7, x2: -1.5, z2: 7.5 });
colliders.push({ x1: 1.5, z1: 6.7, x2: 7.3, z2: 7.5 });
colliders.push({ x1: -7.3, z1: -7.5, x2: 7.3, z2: -6.7 });
colliders.push({ x1: -7.5, z1: -7.3, x2: -6.7, z2: 7.3 });
colliders.push({ x1: 6.7, z1: -7.3, x2: 7.5, z2: 7.3 });

// Door collider (skipped when open)
export const doorCollider: Collider = { x1: -1.5, z1: 6.7, x2: 1.5, z2: 7.5, isDoor: true };
colliders.push(doorCollider);

// Corner quoins
colliders.push({ x1: -7.8, z1: 6.7, x2: -6.7, z2: 7.8 });
colliders.push({ x1: 6.7, z1: 6.7, x2: 7.8, z2: 7.8 });
colliders.push({ x1: -7.8, z1: -7.8, x2: -6.7, z2: -6.7 });
colliders.push({ x1: 6.7, z1: -7.8, x2: 7.8, z2: -6.7 });

// Foundation steps
colliders.push({ x1: -3.5, z1: 8.5, x2: 3.5, z2: 12.5 });

// Flanking columns
colliders.push({ x1: -2.5, z1: 7, x2: -1.9, z2: 7.7 });
colliders.push({ x1: 1.9, z1: 7, x2: 2.5, z2: 7.7 });

// Fountain at (0,22) - tighter fit
colliders.push({ x1: -3.5, z1: 19, x2: 3.5, z2: 25 });

// Hedges (gap at center for path)
colliders.push({ x1: -12.8, z1: 15, x2: -11.2, z2: 29 });
colliders.push({ x1: 11.2, z1: 15, x2: 12.8, z2: 29 });
colliders.push({ x1: -11, z1: 14, x2: -2, z2: 15.5 });
colliders.push({ x1: 2, z1: 14, x2: 11, z2: 15.5 });
colliders.push({ x1: -11, z1: 29.5, x2: -2, z2: 31 });
colliders.push({ x1: 2, z1: 29.5, x2: 11, z2: 31 });

// Lion statues
colliders.push({ x1: -5.8, z1: 14.2, x2: -4.2, z2: 15.8 });
colliders.push({ x1: 4.2, z1: 14.2, x2: 5.8, z2: 15.8 });

// Benches
colliders.push({ x1: -9, z1: 21.4, x2: -7, z2: 22.6 });
colliders.push({ x1: 7, z1: 21.4, x2: 9, z2: 22.6 });
colliders.push({ x1: -1, z1: 27.4, x2: 1, z2: 28.6 });

// Trees (matching updated environment.ts positions)
[
  [-10, 12], [12, 8], [-12, -12], [-28, -2], [12, -12],
  [-10, -8], [10, -8], [0, -12],
  [-12, -8], [12, -10], [-15, 6], [-8, 35], [8, 35],
].forEach(p => {
  colliders.push({ x1: p[0] - .5, z1: p[1] - .5, x2: p[0] + .5, z2: p[1] + .5 });
});

// Lamp posts
[[-6, 14], [6, 14], [-10, 22], [10, 22], [0, -16]].forEach(p => {
  colliders.push({ x1: p[0] - .15, z1: p[1] - .15, x2: p[0] + .15, z2: p[1] + .15 });
});

// Plane at airport runway (65, .8, -86) — scaled 3x, fuselage ~10 long along Z, wings ~14 along X
colliders.push({ x1: 58, z1: -93, x2: 72, z2: -79 });

export function checkCollision(nx: number, nz: number, doorAngle: number): boolean {
  for (let i = 0; i < colliders.length; i++) {
    const c = colliders[i];
    if (c.isDoor && doorAngle > .3) continue;
    const cx = Math.max(c.x1, Math.min(nx, c.x2));
    const cz = Math.max(c.z1, Math.min(nz, c.z2));
    const dx = nx - cx, dz = nz - cz;
    if (dx * dx + dz * dz < PLAYER_RADIUS * PLAYER_RADIUS) return true;
  }
  return false;
}
