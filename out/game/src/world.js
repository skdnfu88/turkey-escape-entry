// World simulation: side-scrolling endless runner where the turkey runs right away from the farmer.
// Lanes (ground + jumping), hazards (knives, ovens), pickups (corn), stage progression.

import { drawBackground, drawCorn, drawKnife, drawOven, drawPumpkin, drawHayBale, drawDust } from './art.js';

export const GROUND_Y = 0.78; // relative to canvas height
export const WORLD_WIDTH = 1280;
export const WORLD_HEIGHT = 720;

export function createWorld() {
  return {
    scroll: 0,
    speed: 320, // px/s baseline
    baseSpeed: 320,
    distance: 0,
    stage: 0,
    stageDistance: [0, 1500, 3500], // meters-ish to reach stage
    hazards: [], // {kind: 'oven'|'knife'|'hay', x, y, w, h, vx, vy, angle, caught}
    pickups: [], // corn
    pumpkins: [], // decor
    dust: [],
    nextHazardAt: 300,
    nextPickupAt: 150,
    nextPumpkinAt: 500,
    knifeTimer: 0,
  };
}

export function updateWorld(w, dt) {
  // ramp speed over distance
  w.speed = w.baseSpeed + Math.min(w.distance / 20, 220);
  w.scroll += w.speed * dt;
  w.distance += w.speed * dt * 0.01; // "meters"

  // stage transitions
  for (let i = w.stageDistance.length - 1; i >= 0; i--) {
    if (w.distance >= w.stageDistance[i]) { w.stage = i; break; }
  }

  // spawn hazards
  if (w.scroll > w.nextHazardAt) {
    const kind = Math.random();
    const gy = WORLD_HEIGHT * GROUND_Y;
    if (w.stage >= 2 && kind < 0.55) {
      // oven on the ground
      w.hazards.push({
        kind: 'oven', x: WORLD_WIDTH + 80, y: gy - 40,
        w: 90, h: 100, vx: 0, vy: 0, angle: 0,
      });
      w.nextHazardAt = w.scroll + 420 + Math.random() * 260;
    } else if (kind < 0.35) {
      // hay bale obstacle
      w.hazards.push({
        kind: 'hay', x: WORLD_WIDTH + 80, y: gy - 30,
        w: 80, h: 70, vx: 0, vy: 0, angle: 0,
      });
      w.nextHazardAt = w.scroll + 360 + Math.random() * 300;
    } else {
      // falling knife
      w.hazards.push({
        kind: 'knife', x: WORLD_WIDTH + 100, y: -60,
        w: 36, h: 90, vx: 0, vy: 240 + Math.random() * 160,
        angle: Math.PI,
      });
      w.nextHazardAt = w.scroll + 260 + Math.random() * 220;
    }
  }

  // spawn corn pickups
  if (w.scroll > w.nextPickupAt) {
    const gy = WORLD_HEIGHT * GROUND_Y;
    const low = Math.random() < 0.5;
    w.pickups.push({
      x: WORLD_WIDTH + 60,
      y: low ? gy - 40 : gy - 160,
      s: 44,
      taken: false,
    });
    w.nextPickupAt = w.scroll + 180 + Math.random() * 220;
  }

  // decorative pumpkins
  if (w.scroll > w.nextPumpkinAt && w.stage === 0) {
    w.pumpkins.push({ x: WORLD_WIDTH + 100, y: WORLD_HEIGHT * GROUND_Y - 10, s: 50 });
    w.nextPumpkinAt = w.scroll + 320 + Math.random() * 300;
  }

  // update hazards
  for (const h of w.hazards) {
    h.x -= w.speed * dt;
    h.y += h.vy * dt;
    if (h.kind === 'knife') {
      h.angle += dt * 6;
    }
  }
  for (const p of w.pickups) p.x -= w.speed * dt;
  for (const p of w.pumpkins) p.x -= w.speed * dt;

  // cull offscreen / ground-hit knives
  w.hazards = w.hazards.filter((h) => {
    if (h.x < -200) return false;
    if (h.kind === 'knife' && h.y > WORLD_HEIGHT * GROUND_Y - 10) {
      // leave a dust puff
      w.dust.push({ x: h.x, y: WORLD_HEIGHT * GROUND_Y, r: 6, a: 0.6, vr: 24, va: 0.9 });
      return false;
    }
    return true;
  });
  w.pickups = w.pickups.filter((p) => p.x > -60 && !p.taken);
  w.pumpkins = w.pumpkins.filter((p) => p.x > -60);

  // dust puffs
  for (const d of w.dust) { d.r += d.vr * dt; d.a -= d.va * dt; }
  w.dust = w.dust.filter((d) => d.a > 0);
}

export function drawWorld(c, w, t) {
  drawBackground(c, WORLD_WIDTH, WORLD_HEIGHT, w.scroll, w.stage);
  for (const p of w.pumpkins) drawPumpkin(c, p.x, p.y, p.s);
  for (const h of w.hazards) {
    if (h.kind === 'oven') drawOven(c, h.x, h.y, h.w, h.h, t);
    else if (h.kind === 'knife') drawKnife(c, h.x, h.y, h.w, h.h, h.angle);
    else if (h.kind === 'hay') drawHayBale(c, h.x, h.y, h.w, h.h);
  }
  for (const p of w.pickups) drawCorn(c, p.x, p.y, p.s, t);
  for (const d of w.dust) drawDust(c, d.x, d.y, d.r, d.a);
}

export function collideBox(ax, ay, aw, ah, bx, by, bw, bh) {
  return ax < bx + bw && ax + aw > bx && ay < by + bh && ay + ah > by;
}
