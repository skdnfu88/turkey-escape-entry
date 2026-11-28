// The farmer chases from the left, closing in when the turkey is hit and falling behind on good runs.
// If his distance reaches zero, the turkey is caught.

import { WORLD_HEIGHT, GROUND_Y } from './world.js';
import { drawFarmer } from './art.js';

export function createFarmer() {
  return {
    x: -120, // follows player from offscreen left
    y: WORLD_HEIGHT * GROUND_Y - 65,
    closeness: 0, // 0..1, when 1 the turkey is caught
    w: 90,
    h: 130,
  };
}

// closeness grows when the player is hit, shrinks over distance.
export function updateFarmer(f, p, dt, worldSpeed, hitFlash) {
  if (hitFlash) f.closeness = Math.min(1, f.closeness + 0.28);
  // natural recovery scaled by speed (running faster = pulling away)
  f.closeness = Math.max(0, f.closeness - dt * 0.02 * (worldSpeed / 320));
  // visual position: farmer slides onscreen behind turkey as closeness grows
  const targetX = p.x - 220 + f.closeness * 300;
  f.x += (targetX - f.x) * Math.min(1, dt * 4);
}

export function drawFarmerSprite(c, f, t) {
  drawFarmer(c, f.x, f.y + f.h / 2, f.w, f.h, t, true);
}
