// Turkey player: run right, jump with space/up, double-jump with wing flap, duck with down.
import { GROUND_Y, WORLD_HEIGHT } from './world.js';
import { drawTurkey } from './art.js';
import { axisY, wasPressed } from './input.js';
import * as sfx from './audio.js';

const GRAVITY = 2200;
const JUMP_V = -820;
const FLAP_V = -620;

export function createPlayer() {
  return {
    x: 240,
    y: WORLD_HEIGHT * GROUND_Y - 60,
    vx: 0,
    vy: 0,
    w: 90,
    h: 100,
    onGround: true,
    jumps: 2,
    ducking: false,
    lives: 3,
    invuln: 0,
    hurt: 0,
  };
}

export function updatePlayer(p, dt) {
  // jump / flap
  if (wasPressed(' ', 'spacebar', 'arrowup', 'w')) {
    if (p.onGround) {
      p.vy = JUMP_V;
      p.onGround = false;
      p.jumps = 1;
      sfx.jump();
    } else if (p.jumps > 0) {
      p.vy = FLAP_V;
      p.jumps -= 1;
      sfx.jump();
    }
  }
  // duck
  p.ducking = axisY() > 0 && p.onGround;
  const effH = p.ducking ? p.h * 0.6 : p.h;

  // gravity
  p.vy += GRAVITY * dt;
  p.y += p.vy * dt;

  const groundY = WORLD_HEIGHT * GROUND_Y - effH;
  if (p.y >= groundY) {
    p.y = groundY;
    p.vy = 0;
    if (!p.onGround) p.jumps = 2;
    p.onGround = true;
  }

  if (p.invuln > 0) p.invuln -= dt;
  if (p.hurt > 0) p.hurt -= dt;
}

export function playerBox(p) {
  const effH = p.ducking ? p.h * 0.6 : p.h;
  // tighter hitbox than visual
  return { x: p.x - p.w * 0.25, y: p.y + (p.h - effH) + 10, w: p.w * 0.5, h: effH - 20 };
}

export function drawPlayer(c, p, t) {
  const effH = p.ducking ? p.h * 0.6 : p.h;
  const blink = p.invuln > 0 && Math.floor(t * 20) % 2 === 0;
  if (blink) return;
  drawTurkey(c, p.x, p.y + (p.h - effH) + effH / 2, p.w, effH, t, p.onGround, p.hurt > 0);
}

export function hurtPlayer(p) {
  if (p.invuln > 0) return false;
  p.lives -= 1;
  p.invuln = 1.6;
  p.hurt = 0.4;
  sfx.hit();
  return true;
}
