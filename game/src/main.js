// Gobble Dash: A Thanksgiving Escape — entry for make.fun's turkey-run-game-01.
// A 2D side-scrolling runner. Turkey (player) dashes right, farmer chases from behind,
// hazards are falling carving knives, cast-iron ovens with teeth and hay bales.
// Collect corn for score. Run 5000m to escape to the woods, or get caught and try again.

import { updateWorld, drawWorld, createWorld, collideBox, spawnBurst, WORLD_WIDTH, WORLD_HEIGHT, GROUND_Y } from './world.js';
import { createPlayer, updatePlayer, drawPlayer, playerBox, hurtPlayer } from './player.js';
import { createFarmer, updateFarmer, drawFarmerSprite } from './farmer.js';
import { drawHud } from './hud.js';
import { drawTitle, drawCaught, drawEscaped } from './screens.js';
import { wasPressed, clearPressed, isDown } from './input.js';
import * as sfx from './audio.js';

const canvas = document.getElementById('screen');
const c = canvas.getContext('2d');
c.imageSmoothingEnabled = false;

const STATE = {
  mode: 'title', // title | play | caught | escaped
  score: 0,
  distance: 0,
  lives: 3,
  stage: 0,
  stageName: 'THE FARMYARD',
  stageBannerAt: 0,
};
const STAGE_NAMES = ['THE FARMYARD', 'THE BARN', 'THE KITCHEN'];
const WIN_DISTANCE = 4500; // slightly shorter so a skilled run can actually finish before fatigue
const COMBO_WINDOW = 1.2; // seconds between corn pickups to keep the combo alive
let comboCount = 0;
let comboTimer = 0;

let world = createWorld();
let player = createPlayer();
let farmer = createFarmer();
let last = performance.now();
let t = 0;

function resetGame() {
  world = createWorld();
  player = createPlayer();
  farmer = createFarmer();
  STATE.score = 0;
  STATE.distance = 0;
  STATE.lives = player.lives;
  STATE.stage = 0;
  STATE.stageName = STAGE_NAMES[0];
  STATE.stageBannerAt = t;
}

function startGame() {
  resetGame();
  STATE.mode = 'play';
  sfx.unlock();
  sfx.gobble();
  sfx.startMusic();
}

function loop(now) {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  t += dt;

  // global input
  if (wasPressed('m')) sfx.setMuted(!sfx.isMuted());
  if (wasPressed('escape')) STATE.mode = 'title';

  if (STATE.mode === 'title') {
    if (wasPressed(' ', 'spacebar', 'enter')) startGame();
  } else if (STATE.mode === 'play') {
    updateWorld(world, dt);
    updatePlayer(player, dt);
    if (comboTimer > 0) { comboTimer -= dt; if (comboTimer <= 0) comboCount = 0; }

    let hitThisFrame = false;

    // collisions with hazards
    const pb = playerBox(player);
    for (const h of world.hazards) {
      let hb;
      if (h.kind === 'knife') hb = { x: h.x - h.w * 0.3, y: h.y - h.h * 0.1, w: h.w * 0.6, h: h.h * 0.8 };
      else if (h.kind === 'oven') hb = { x: h.x - h.w * 0.45, y: h.y - h.h * 0.4, w: h.w * 0.9, h: h.h * 0.8 };
      else hb = { x: h.x - h.w * 0.45, y: h.y - h.h * 0.45, w: h.w * 0.9, h: h.h * 0.9 };
      if (collideBox(pb.x, pb.y, pb.w, pb.h, hb.x, hb.y, hb.w, hb.h)) {
        if (hurtPlayer(player)) {
          hitThisFrame = true;
          world.shake = 14;
          spawnBurst(world, player.x, player.y + 20, '#e04030', 16, 260);
        }
      }
    }

    // collect golden drumstick power-up
    for (const d of world.drumsticks) {
      if (d.taken) continue;
      const db = { x: d.x - d.s * 0.5, y: d.y - d.s * 0.5, w: d.s, h: d.s };
      if (collideBox(pb.x, pb.y, pb.w, pb.h, db.x, db.y, db.w, db.h)) {
        d.taken = true;
        STATE.score += 250;
        player.invuln = Math.max(player.invuln, 2.0);
        farmer.closeness = Math.max(0, farmer.closeness - 0.25);
        spawnBurst(world, d.x, d.y, '#ffe060', 24, 320);
        sfx.powerup();
      }
    }

    // collect corn
    for (const p of world.pickups) {
      if (p.taken) continue;
      const cb = { x: p.x - p.s * 0.5, y: p.y - p.s * 0.5, w: p.s, h: p.s };
      if (collideBox(pb.x, pb.y, pb.w, pb.h, cb.x, cb.y, cb.w, cb.h)) {
        p.taken = true;
        // combo: pick up another corn within COMBO_WINDOW seconds and the bonus stacks
        if (comboTimer > 0) comboCount += 1; else comboCount = 1;
        comboTimer = COMBO_WINDOW;
        STATE.score += 50 + comboCount * 10;
        spawnBurst(world, p.x, p.y, '#f5d848', 8, 160);
        sfx.corn();
      }
    }

    // farmer
    updateFarmer(farmer, player, dt, world.speed, hitThisFrame);

    // sync state
    STATE.score += Math.floor(world.speed * dt * 0.1);
    STATE.distance = world.distance;
    STATE.lives = player.lives;
    STATE.comboCount = comboCount;
    if (STATE.stage !== world.stage) {
      STATE.stage = world.stage;
      STATE.stageName = STAGE_NAMES[world.stage] || STATE.stageName;
      STATE.stageBannerAt = t;
    }

    // lose
    if (player.lives <= 0 || farmer.closeness >= 1) {
      STATE.mode = 'caught';
      sfx.stopMusic();
      sfx.caught();
    }
    // win
    if (STATE.distance >= WIN_DISTANCE) {
      STATE.mode = 'escaped';
      sfx.stopMusic();
      sfx.escape();
    }
  } else if (STATE.mode === 'caught' || STATE.mode === 'escaped') {
    // keep world softly scrolling for ambience
    updateWorld(world, dt * 0.2);
    if (wasPressed(' ', 'spacebar', 'enter')) startGame();
  }

  // ----- draw -----
  c.save();
  if (world.shake > 0) {
    c.translate((Math.random() - 0.5) * world.shake, (Math.random() - 0.5) * world.shake);
  }
  drawWorld(c, world, t);
  drawFarmerSprite(c, farmer, t);
  if (STATE.mode === 'play' || STATE.mode === 'caught' || STATE.mode === 'escaped') {
    drawPlayer(c, player, t);
  }
  c.restore();

  if (STATE.mode === 'play') {
    drawHud(c, WORLD_WIDTH, WORLD_HEIGHT, STATE, farmer, t);
  } else if (STATE.mode === 'title') {
    drawTitle(c, WORLD_WIDTH, WORLD_HEIGHT, t);
  } else if (STATE.mode === 'caught') {
    drawHud(c, WORLD_WIDTH, WORLD_HEIGHT, STATE, farmer, t);
    drawCaught(c, WORLD_WIDTH, WORLD_HEIGHT, t, STATE.score, STATE.distance);
  } else if (STATE.mode === 'escaped') {
    drawHud(c, WORLD_WIDTH, WORLD_HEIGHT, STATE, farmer, t);
    drawEscaped(c, WORLD_WIDTH, WORLD_HEIGHT, t, STATE.score, STATE.distance);
  }

  clearPressed();
  requestAnimationFrame(loop);
}

requestAnimationFrame(loop);
