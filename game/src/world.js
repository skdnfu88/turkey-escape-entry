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
    nextDrumstickAt: 1200, // golden drumstick power-up — rare, +250 points + 2s invuln
    drumsticks: [], // {x, y, s, taken, bob}
    particles: [], // {x, y, vx, vy, life, color, size}
    shake: 0, // screen-shake magnitude in pixels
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
    } else if (w.stage >= 2 && kind < 0.75) {
      // boss kitchen: twin knives falling together
      w.hazards.push({
        kind: 'knife', x: WORLD_WIDTH + 60, y: -80,
        w: 36, h: 90, vx: 0, vy: 300 + Math.random() * 120,
        angle: Math.PI,
      });
      w.hazards.push({
        kind: 'knife', x: WORLD_WIDTH + 200, y: -140,
        w: 36, h: 90, vx: 0, vy: 280 + Math.random() * 140,
        angle: Math.PI,
      });
      w.nextHazardAt = w.scroll + 320 + Math.random() * 180;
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
  for (const d of w.drumsticks) { d.x -= w.speed * dt; d.bob = (d.bob || 0) + dt; }

  // spawn drumstick power-up (rare)
  if (w.scroll > w.nextDrumstickAt) {
    w.drumsticks.push({ x: WORLD_WIDTH + 80, y: WORLD_HEIGHT * GROUND_Y - 120, s: 50, taken: false, bob: 0 });
    w.nextDrumstickAt = w.scroll + 1600 + Math.random() * 1200;
  }
  w.drumsticks = w.drumsticks.filter((d) => d.x > -60 && !d.taken);

  // update particles
  for (const p of w.particles) {
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    p.vy += 400 * dt; // gravity
    p.life -= dt;
  }
  w.particles = w.particles.filter((p) => p.life > 0);

  // decay shake
  if (w.shake > 0) w.shake = Math.max(0, w.shake - dt * 60);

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
  // drumsticks (golden power-up)
  for (const d of w.drumsticks) drawDrumstick(c, d.x, d.y + Math.sin(d.bob * 4) * 8, d.s, t);
  // particles on top
  for (const p of w.particles) {
    c.save();
    c.globalAlpha = Math.max(0, Math.min(1, p.life / p.maxLife));
    c.fillStyle = p.color;
    c.beginPath();
    c.arc(p.x, p.y, p.size, 0, Math.PI * 2);
    c.fill();
    c.restore();
  }
}

function drawDrumstick(c, x, y, s, t) {
  c.save();
  c.translate(x, y);
  // golden aura
  const aura = c.createRadialGradient(0, 0, 4, 0, 0, s);
  aura.addColorStop(0, 'rgba(255, 240, 140, 0.6)');
  aura.addColorStop(1, 'rgba(255, 200, 40, 0)');
  c.fillStyle = aura;
  c.beginPath(); c.arc(0, 0, s, 0, Math.PI * 2); c.fill();
  // meat (oval, roasted golden)
  c.fillStyle = '#c4782a';
  c.beginPath();
  c.ellipse(5, -2, s * 0.4, s * 0.3, -0.3, 0, Math.PI * 2);
  c.fill();
  c.strokeStyle = '#7a4010'; c.lineWidth = 2;
  c.stroke();
  // bone
  c.strokeStyle = '#f0e8d0'; c.lineWidth = 6; c.lineCap = 'round';
  c.beginPath();
  c.moveTo(-s * 0.35, s * 0.2);
  c.lineTo(-s * 0.1, 0);
  c.stroke();
  // bone knob
  c.fillStyle = '#f0e8d0';
  c.beginPath(); c.arc(-s * 0.4, s * 0.22, 5, 0, Math.PI * 2); c.fill();
  c.beginPath(); c.arc(-s * 0.4, s * 0.15, 5, 0, Math.PI * 2); c.fill();
  // sparkle
  const sp = (t * 3) % (Math.PI * 2);
  c.strokeStyle = '#fff8c0';
  c.lineWidth = 2;
  c.beginPath();
  c.moveTo(Math.cos(sp) * s * 0.5, Math.sin(sp) * s * 0.5);
  c.lineTo(Math.cos(sp) * s * 0.3, Math.sin(sp) * s * 0.3);
  c.stroke();
  c.restore();
}

export function spawnBurst(w, x, y, color, count = 10, speed = 180) {
  for (let i = 0; i < count; i++) {
    const a = Math.random() * Math.PI * 2;
    const v = speed * (0.5 + Math.random());
    const life = 0.4 + Math.random() * 0.4;
    w.particles.push({
      x, y,
      vx: Math.cos(a) * v,
      vy: Math.sin(a) * v - 80,
      life, maxLife: life,
      color,
      size: 2 + Math.random() * 3,
    });
  }
}

export function collideBox(ax, ay, aw, ah, bx, by, bw, bh) {
  return ax < bx + bw && ax + aw > bx && ay < by + bh && ay + ah > by;
}
