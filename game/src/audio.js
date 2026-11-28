// Tiny Web Audio synth: no sample files, every sound built from oscillators and noise.
// All sounds are triggered on first user input so autoplay rules stay happy.

let ctx = null;
let master = null;
let muted = false;

function ensure() {
  if (ctx) return ctx;
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return null;
  ctx = new AC();
  master = ctx.createGain();
  master.gain.value = 0.35;
  master.connect(ctx.destination);
  return ctx;
}

function env(node, t0, attack, decay, sustain, release, peak) {
  node.gain.cancelScheduledValues(t0);
  node.gain.setValueAtTime(0.0001, t0);
  node.gain.exponentialRampToValueAtTime(peak, t0 + attack);
  node.gain.exponentialRampToValueAtTime(Math.max(peak * sustain, 0.0001), t0 + attack + decay);
  node.gain.exponentialRampToValueAtTime(0.0001, t0 + attack + decay + release);
}

export function unlock() {
  const c = ensure();
  if (c && c.state === 'suspended') c.resume();
}

export function setMuted(v) { muted = v; }
export function isMuted() { return muted; }

export function gobble() {
  if (muted) return;
  const c = ensure(); if (!c) return;
  const t = c.currentTime;
  const o = c.createOscillator(); o.type = 'sawtooth';
  const g = c.createGain(); g.gain.value = 0.0001;
  o.frequency.setValueAtTime(420, t);
  o.frequency.exponentialRampToValueAtTime(260, t + 0.08);
  o.frequency.exponentialRampToValueAtTime(380, t + 0.16);
  env(g, t, 0.01, 0.05, 0.4, 0.1, 0.3);
  o.connect(g).connect(master);
  o.start(t); o.stop(t + 0.3);
}

export function jump() {
  if (muted) return;
  const c = ensure(); if (!c) return;
  const t = c.currentTime;
  const o = c.createOscillator(); o.type = 'triangle';
  const g = c.createGain();
  o.frequency.setValueAtTime(300, t);
  o.frequency.exponentialRampToValueAtTime(700, t + 0.12);
  env(g, t, 0.005, 0.04, 0.3, 0.08, 0.25);
  o.connect(g).connect(master);
  o.start(t); o.stop(t + 0.25);
}

export function corn() {
  if (muted) return;
  const c = ensure(); if (!c) return;
  const t = c.currentTime;
  for (let i = 0; i < 2; i++) {
    const o = c.createOscillator(); o.type = 'square';
    const g = c.createGain();
    o.frequency.setValueAtTime(600 + i * 400, t + i * 0.06);
    env(g, t + i * 0.06, 0.005, 0.03, 0.2, 0.08, 0.15);
    o.connect(g).connect(master);
    o.start(t + i * 0.06); o.stop(t + i * 0.06 + 0.2);
  }
}

export function hit() {
  if (muted) return;
  const c = ensure(); if (!c) return;
  const t = c.currentTime;
  const o = c.createOscillator(); o.type = 'sawtooth';
  const g = c.createGain();
  o.frequency.setValueAtTime(220, t);
  o.frequency.exponentialRampToValueAtTime(60, t + 0.3);
  env(g, t, 0.005, 0.1, 0.5, 0.3, 0.4);
  o.connect(g).connect(master);
  o.start(t); o.stop(t + 0.5);
  // noise burst
  const buf = c.createBuffer(1, c.sampleRate * 0.2, c.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / data.length);
  const src = c.createBufferSource(); src.buffer = buf;
  const ng = c.createGain(); ng.gain.value = 0.3;
  src.connect(ng).connect(master);
  src.start(t);
}

export function caught() {
  if (muted) return;
  const c = ensure(); if (!c) return;
  const t = c.currentTime;
  const notes = [440, 349, 261, 196];
  notes.forEach((f, i) => {
    const o = c.createOscillator(); o.type = 'square';
    const g = c.createGain();
    o.frequency.setValueAtTime(f, t + i * 0.15);
    env(g, t + i * 0.15, 0.01, 0.08, 0.3, 0.15, 0.3);
    o.connect(g).connect(master);
    o.start(t + i * 0.15); o.stop(t + i * 0.15 + 0.3);
  });
}

// Golden drumstick power-up: upward arpeggio with shimmer
export function powerup() {
  if (muted) return;
  const c = ensure(); if (!c) return;
  const t = c.currentTime;
  const notes = [523, 659, 784, 1047, 1319];
  notes.forEach((f, i) => {
    const o = c.createOscillator(); o.type = 'triangle';
    const g = c.createGain();
    o.frequency.setValueAtTime(f, t + i * 0.06);
    env(g, t + i * 0.06, 0.005, 0.04, 0.3, 0.1, 0.35);
    o.connect(g).connect(master);
    o.start(t + i * 0.06); o.stop(t + i * 0.06 + 0.2);
  });
}

// Background music: simple looping bass + arpeggio in A minor, Thanksgiving-ish folk feel
let musicInterval = null;
let musicStep = 0;
export function startMusic() {
  if (musicInterval) return;
  const c = ensure(); if (!c) return;
  const bass = [110, 110, 146.83, 130.81]; // A2, A2, D3, C3
  const arp = [
    [440, 523, 659, 523], // Am
    [440, 523, 659, 523],
    [587, 698, 880, 698], // Dm
    [523, 659, 784, 659], // C
  ];
  const tick = () => {
    if (muted || !ctx) return;
    const t = ctx.currentTime;
    const bar = Math.floor(musicStep / 4) % bass.length;
    const beat = musicStep % 4;
    // bass note on every beat
    const bo = ctx.createOscillator(); bo.type = 'sine';
    const bg = ctx.createGain();
    bo.frequency.setValueAtTime(bass[bar], t);
    env(bg, t, 0.01, 0.15, 0.4, 0.15, 0.2);
    bo.connect(bg).connect(master);
    bo.start(t); bo.stop(t + 0.5);
    // arp on top
    const ao = ctx.createOscillator(); ao.type = 'triangle';
    const ag = ctx.createGain();
    ao.frequency.setValueAtTime(arp[bar][beat], t);
    env(ag, t, 0.005, 0.08, 0.3, 0.1, 0.08);
    ao.connect(ag).connect(master);
    ao.start(t); ao.stop(t + 0.25);
    musicStep++;
  };
  musicInterval = setInterval(tick, 220);
}
export function stopMusic() {
  if (musicInterval) { clearInterval(musicInterval); musicInterval = null; }
}

export function escape() {
  if (muted) return;
  const c = ensure(); if (!c) return;
  const t = c.currentTime;
  const notes = [392, 494, 587, 784];
  notes.forEach((f, i) => {
    const o = c.createOscillator(); o.type = 'triangle';
    const g = c.createGain();
    o.frequency.setValueAtTime(f, t + i * 0.1);
    env(g, t + i * 0.1, 0.01, 0.06, 0.4, 0.15, 0.35);
    o.connect(g).connect(master);
    o.start(t + i * 0.1); o.stop(t + i * 0.1 + 0.3);
  });
}
