// Canvas-drawn art: every sprite built from primitives, no external image files.
// Original art for Gobble Dash — a chubby brown turkey, a red-faced farmer with a carving knife,
// cast-iron ovens that bite, falling knives, autumn hay bales and pumpkins.

export function drawTurkey(c, x, y, w, h, t, running, hurt) {
  c.save();
  c.translate(x, y);
  // bobbing when running
  const bob = running ? Math.sin(t * 20) * h * 0.04 : 0;
  c.translate(0, bob);

  // tail feathers fanned behind the body
  const feathers = ['#d2691e', '#b85818', '#8b4513', '#a0522d', '#cd853f'];
  const cx = -w * 0.28, cy = h * 0.05;
  for (let i = 0; i < 5; i++) {
    const ang = (i - 2) * 0.35;
    c.save();
    c.translate(cx, cy);
    c.rotate(ang - 0.3);
    c.fillStyle = feathers[i];
    c.beginPath();
    c.ellipse(-w * 0.2, 0, w * 0.26, h * 0.12, 0, 0, Math.PI * 2);
    c.fill();
    c.strokeStyle = '#4a2818';
    c.lineWidth = 2;
    c.stroke();
    c.restore();
  }

  // body (round, plump)
  c.fillStyle = hurt ? '#e85c3a' : '#6b3410';
  c.beginPath();
  c.ellipse(0, h * 0.08, w * 0.38, h * 0.36, 0, 0, Math.PI * 2);
  c.fill();
  c.strokeStyle = '#2a1408';
  c.lineWidth = 2.5;
  c.stroke();

  // wing
  c.fillStyle = hurt ? '#c84830' : '#4a2408';
  c.beginPath();
  c.ellipse(w * 0.08, h * 0.08, w * 0.22, h * 0.2, -0.3, 0, Math.PI * 2);
  c.fill();
  c.stroke();

  // belly highlight
  c.fillStyle = '#d4a870';
  c.beginPath();
  c.ellipse(-w * 0.08, h * 0.2, w * 0.18, h * 0.14, 0, 0, Math.PI * 2);
  c.fill();

  // legs — two skinny orange sticks
  const legSwing = running ? Math.sin(t * 20) * h * 0.1 : 0;
  c.strokeStyle = '#e88020';
  c.lineWidth = 4;
  c.lineCap = 'round';
  c.beginPath();
  c.moveTo(-w * 0.1, h * 0.4);
  c.lineTo(-w * 0.1 + legSwing, h * 0.5);
  c.moveTo(w * 0.05, h * 0.4);
  c.lineTo(w * 0.05 - legSwing, h * 0.5);
  c.stroke();
  // feet
  c.fillStyle = '#e88020';
  c.beginPath();
  c.ellipse(-w * 0.1 + legSwing, h * 0.5, w * 0.06, h * 0.03, 0, 0, Math.PI * 2);
  c.ellipse(w * 0.05 - legSwing, h * 0.5, w * 0.06, h * 0.03, 0, 0, Math.PI * 2);
  c.fill();

  // head (slightly forward)
  c.fillStyle = hurt ? '#e85c3a' : '#6b3410';
  c.beginPath();
  c.ellipse(w * 0.3, -h * 0.15, w * 0.18, h * 0.2, 0, 0, Math.PI * 2);
  c.fill();
  c.stroke();

  // neck
  c.beginPath();
  c.moveTo(w * 0.15, -h * 0.1);
  c.lineTo(w * 0.25, h * 0.05);
  c.lineWidth = w * 0.18;
  c.strokeStyle = hurt ? '#e85c3a' : '#6b3410';
  c.stroke();

  // red wattle under beak
  c.fillStyle = '#c0202a';
  c.beginPath();
  c.ellipse(w * 0.4, -h * 0.05, w * 0.05, h * 0.09, 0, 0, Math.PI * 2);
  c.fill();

  // beak
  c.fillStyle = '#f0b040';
  c.beginPath();
  c.moveTo(w * 0.42, -h * 0.17);
  c.lineTo(w * 0.52, -h * 0.13);
  c.lineTo(w * 0.42, -h * 0.1);
  c.closePath();
  c.fill();
  c.strokeStyle = '#2a1408';
  c.lineWidth = 1.5;
  c.stroke();

  // eye — big and worried
  c.fillStyle = '#ffffff';
  c.beginPath();
  c.arc(w * 0.36, -h * 0.2, w * 0.045, 0, Math.PI * 2);
  c.fill();
  c.fillStyle = '#000';
  c.beginPath();
  c.arc(w * 0.38, -h * 0.2, w * 0.022, 0, Math.PI * 2);
  c.fill();
  // eyebrow raised (fear)
  c.strokeStyle = '#2a1408';
  c.lineWidth = 2;
  c.beginPath();
  c.moveTo(w * 0.33, -h * 0.28);
  c.lineTo(w * 0.42, -h * 0.26);
  c.stroke();

  c.restore();
}

export function drawFarmer(c, x, y, w, h, t, chasing) {
  c.save();
  c.translate(x, y);
  const bob = chasing ? Math.sin(t * 16) * h * 0.04 : 0;
  c.translate(0, bob);

  // legs — overalls stride
  const stride = chasing ? Math.sin(t * 16) * h * 0.12 : 0;
  c.fillStyle = '#2c4e7c';
  c.fillRect(-w * 0.15, h * 0.15, w * 0.14, h * 0.35);
  c.fillRect(w * 0.01, h * 0.15, w * 0.14, h * 0.35);
  // boots
  c.fillStyle = '#3a2008';
  c.beginPath();
  c.ellipse(-w * 0.08 + stride, h * 0.5, w * 0.1, h * 0.05, 0, 0, Math.PI * 2);
  c.ellipse(w * 0.08 - stride, h * 0.5, w * 0.1, h * 0.05, 0, 0, Math.PI * 2);
  c.fill();

  // overall body
  c.fillStyle = '#3660a0';
  c.fillRect(-w * 0.22, -h * 0.1, w * 0.44, h * 0.3);
  c.strokeStyle = '#1a2838';
  c.lineWidth = 2;
  c.strokeRect(-w * 0.22, -h * 0.1, w * 0.44, h * 0.3);
  // straps
  c.fillStyle = '#2c4e7c';
  c.fillRect(-w * 0.16, -h * 0.1, w * 0.06, h * 0.16);
  c.fillRect(w * 0.1, -h * 0.1, w * 0.06, h * 0.16);
  // button
  c.fillStyle = '#d4a04a';
  c.beginPath(); c.arc(-w * 0.13, -h * 0.02, w * 0.025, 0, Math.PI * 2); c.fill();
  c.beginPath(); c.arc(w * 0.13, -h * 0.02, w * 0.025, 0, Math.PI * 2); c.fill();

  // arms — one holds a big carving knife
  c.strokeStyle = '#e8b890';
  c.lineWidth = w * 0.09;
  c.lineCap = 'round';
  c.beginPath();
  c.moveTo(-w * 0.2, -h * 0.05);
  c.lineTo(-w * 0.32, h * 0.1 + stride * 0.3);
  c.stroke();
  // knife arm raised
  const knifeAngle = chasing ? -0.5 + Math.sin(t * 16) * 0.3 : -0.3;
  c.save();
  c.translate(w * 0.2, -h * 0.05);
  c.rotate(knifeAngle);
  c.beginPath();
  c.moveTo(0, 0);
  c.lineTo(w * 0.22, 0);
  c.stroke();
  // knife
  c.translate(w * 0.22, 0);
  c.fillStyle = '#4a2810';
  c.fillRect(0, -h * 0.03, w * 0.06, h * 0.06);
  c.fillStyle = '#d8dce0';
  c.beginPath();
  c.moveTo(w * 0.06, -h * 0.025);
  c.lineTo(w * 0.28, -h * 0.015);
  c.lineTo(w * 0.28, h * 0.015);
  c.lineTo(w * 0.06, h * 0.025);
  c.closePath();
  c.fill();
  c.strokeStyle = '#6a7278';
  c.lineWidth = 1.5;
  c.stroke();
  // shine on blade
  c.strokeStyle = '#ffffff';
  c.lineWidth = 1;
  c.beginPath();
  c.moveTo(w * 0.1, -h * 0.01);
  c.lineTo(w * 0.24, -h * 0.005);
  c.stroke();
  c.restore();

  // head
  c.fillStyle = '#e8b890';
  c.beginPath();
  c.arc(0, -h * 0.25, w * 0.17, 0, Math.PI * 2);
  c.fill();
  c.strokeStyle = '#2a1408';
  c.lineWidth = 2;
  c.stroke();

  // angry eyebrows + eyes
  c.fillStyle = '#000';
  c.beginPath(); c.arc(-w * 0.06, -h * 0.26, w * 0.02, 0, Math.PI * 2); c.fill();
  c.beginPath(); c.arc(w * 0.06, -h * 0.26, w * 0.02, 0, Math.PI * 2); c.fill();
  c.strokeStyle = '#2a1408';
  c.lineWidth = 3;
  c.beginPath();
  c.moveTo(-w * 0.1, -h * 0.32); c.lineTo(-w * 0.02, -h * 0.29);
  c.moveTo(w * 0.02, -h * 0.29); c.lineTo(w * 0.1, -h * 0.32);
  c.stroke();
  // red angry cheeks
  c.fillStyle = 'rgba(220,80,60,0.6)';
  c.beginPath(); c.arc(-w * 0.1, -h * 0.2, w * 0.03, 0, Math.PI * 2); c.fill();
  c.beginPath(); c.arc(w * 0.1, -h * 0.2, w * 0.03, 0, Math.PI * 2); c.fill();
  // mustache
  c.fillStyle = '#5a3818';
  c.beginPath();
  c.ellipse(0, -h * 0.17, w * 0.08, h * 0.02, 0, 0, Math.PI * 2);
  c.fill();
  // red cap
  c.fillStyle = '#c02820';
  c.beginPath();
  c.arc(0, -h * 0.3, w * 0.18, Math.PI, 0);
  c.fill();
  c.strokeStyle = '#2a1408';
  c.stroke();
  // cap brim
  c.fillStyle = '#a01818';
  c.fillRect(-w * 0.2, -h * 0.3, w * 0.4, h * 0.03);

  c.restore();
}

export function drawOven(c, x, y, w, h, t) {
  c.save();
  c.translate(x, y);
  // body
  c.fillStyle = '#2a2420';
  c.fillRect(-w / 2, -h / 2, w, h);
  c.strokeStyle = '#1a1612';
  c.lineWidth = 3;
  c.strokeRect(-w / 2, -h / 2, w, h);
  // door frame
  c.fillStyle = '#3a3430';
  c.fillRect(-w / 2 + 6, -h / 2 + 10, w - 12, h - 20);
  // fire window — glowing orange, flickering
  const flicker = 0.7 + Math.sin(t * 12) * 0.15 + Math.random() * 0.15;
  const grad = c.createRadialGradient(0, 0, w * 0.05, 0, 0, w * 0.45);
  grad.addColorStop(0, `rgba(255, 240, 120, ${flicker})`);
  grad.addColorStop(0.5, `rgba(255, 140, 40, ${flicker * 0.9})`);
  grad.addColorStop(1, 'rgba(120, 30, 10, 0.95)');
  c.fillStyle = grad;
  c.fillRect(-w / 2 + 14, -h / 2 + 18, w - 28, h - 36);
  // teeth (sharp bite effect at the door opening)
  c.fillStyle = '#f0e8d0';
  for (let i = 0; i < 6; i++) {
    const tx = -w / 2 + 16 + i * ((w - 32) / 5);
    c.beginPath();
    c.moveTo(tx, -h / 2 + 18);
    c.lineTo(tx + (w - 32) / 10, -h / 2 + 30);
    c.lineTo(tx + (w - 32) / 5, -h / 2 + 18);
    c.closePath();
    c.fill();
  }
  // handle
  c.fillStyle = '#b89060';
  c.fillRect(-w / 2 + 4, 0, 6, h / 3);
  c.strokeStyle = '#000';
  c.lineWidth = 1;
  c.strokeRect(-w / 2 + 4, 0, 6, h / 3);
  // knobs on top
  c.fillStyle = '#d4a060';
  for (let i = 0; i < 3; i++) {
    c.beginPath();
    c.arc(-w / 4 + i * (w / 4), -h / 2 - 6, 4, 0, Math.PI * 2);
    c.fill();
  }
  c.restore();
}

export function drawKnife(c, x, y, w, h, angle) {
  c.save();
  c.translate(x, y);
  c.rotate(angle);
  // handle
  c.fillStyle = '#4a2810';
  c.fillRect(-w * 0.15, -h * 0.5, w * 0.3, h * 0.4);
  c.strokeStyle = '#000'; c.lineWidth = 1.5;
  c.strokeRect(-w * 0.15, -h * 0.5, w * 0.3, h * 0.4);
  // rivets
  c.fillStyle = '#b89060';
  c.beginPath(); c.arc(0, -h * 0.4, 2, 0, Math.PI * 2); c.fill();
  c.beginPath(); c.arc(0, -h * 0.2, 2, 0, Math.PI * 2); c.fill();
  // blade
  c.fillStyle = '#d8dce0';
  c.beginPath();
  c.moveTo(-w * 0.18, -h * 0.1);
  c.lineTo(w * 0.18, -h * 0.1);
  c.lineTo(w * 0.1, h * 0.5);
  c.lineTo(-w * 0.1, h * 0.5);
  c.closePath();
  c.fill();
  c.strokeStyle = '#6a7278';
  c.lineWidth = 1.5;
  c.stroke();
  // shine
  c.strokeStyle = '#ffffff';
  c.lineWidth = 1;
  c.beginPath();
  c.moveTo(-w * 0.04, 0);
  c.lineTo(-w * 0.02, h * 0.4);
  c.stroke();
  c.restore();
}

export function drawCorn(c, x, y, s, t) {
  c.save();
  c.translate(x, y);
  const bob = Math.sin(t * 6 + x) * s * 0.1;
  c.translate(0, bob);
  // husks
  c.fillStyle = '#7a9a3a';
  c.beginPath();
  c.ellipse(-s * 0.35, 0, s * 0.3, s * 0.5, -0.3, 0, Math.PI * 2);
  c.fill();
  c.beginPath();
  c.ellipse(s * 0.35, 0, s * 0.3, s * 0.5, 0.3, 0, Math.PI * 2);
  c.fill();
  c.strokeStyle = '#3a5018';
  c.lineWidth = 1.5;
  c.stroke();
  // cob
  c.fillStyle = '#f5d848';
  c.beginPath();
  c.ellipse(0, 0, s * 0.3, s * 0.55, 0, 0, Math.PI * 2);
  c.fill();
  c.strokeStyle = '#a07818';
  c.stroke();
  // kernels pattern
  c.fillStyle = '#d8a820';
  for (let r = -2; r <= 2; r++) {
    for (let cc = -1; cc <= 1; cc++) {
      c.beginPath();
      c.arc(cc * s * 0.14, r * s * 0.18, s * 0.06, 0, Math.PI * 2);
      c.fill();
    }
  }
  c.restore();
}

export function drawPumpkin(c, x, y, s) {
  c.save();
  c.translate(x, y);
  c.fillStyle = '#e07020';
  c.beginPath();
  c.ellipse(0, 0, s * 0.5, s * 0.4, 0, 0, Math.PI * 2);
  c.fill();
  c.strokeStyle = '#8a3a10';
  c.lineWidth = 2;
  c.stroke();
  // ridges
  c.strokeStyle = '#c05810';
  c.lineWidth = 1.5;
  for (let i = -1; i <= 1; i++) {
    c.beginPath();
    c.moveTo(i * s * 0.15, -s * 0.38);
    c.quadraticCurveTo(i * s * 0.2, 0, i * s * 0.15, s * 0.38);
    c.stroke();
  }
  // stem
  c.fillStyle = '#4a7020';
  c.fillRect(-s * 0.05, -s * 0.5, s * 0.1, s * 0.12);
  c.restore();
}

export function drawHayBale(c, x, y, w, h) {
  c.save();
  c.translate(x, y);
  c.fillStyle = '#d4a848';
  c.fillRect(-w / 2, -h / 2, w, h);
  c.strokeStyle = '#8a6020';
  c.lineWidth = 2;
  c.strokeRect(-w / 2, -h / 2, w, h);
  // hay lines
  c.strokeStyle = '#a07828';
  c.lineWidth = 1;
  for (let i = 1; i < 5; i++) {
    c.beginPath();
    c.moveTo(-w / 2, -h / 2 + (h / 5) * i);
    c.lineTo(w / 2, -h / 2 + (h / 5) * i);
    c.stroke();
  }
  // stray straws
  c.strokeStyle = '#f0c858';
  for (let i = 0; i < 8; i++) {
    const sx = -w / 2 + Math.random() * w;
    c.beginPath();
    c.moveTo(sx, -h / 2);
    c.lineTo(sx + (Math.random() - 0.5) * 4, -h / 2 - 3 - Math.random() * 4);
    c.stroke();
  }
  c.restore();
}

export function drawBackground(c, w, h, scroll, stage) {
  // stage 0: farmyard (dawn), stage 1: barn interior, stage 2: kitchen
  if (stage === 2) {
    // kitchen walls
    const g = c.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, '#6a4830');
    g.addColorStop(1, '#2a1808');
    c.fillStyle = g;
    c.fillRect(0, 0, w, h);
    // tile floor
    c.fillStyle = '#4a2818';
    c.fillRect(0, h * 0.75, w, h * 0.25);
    c.strokeStyle = '#2a1408';
    c.lineWidth = 2;
    for (let i = 0; i < 20; i++) {
      const tx = ((i * 80) - (scroll * 0.7) % 80);
      c.beginPath();
      c.moveTo(tx, h * 0.75);
      c.lineTo(tx + 20, h);
      c.stroke();
    }
  } else if (stage === 1) {
    // barn
    const g = c.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, '#7a4020');
    g.addColorStop(1, '#3a1808');
    c.fillStyle = g;
    c.fillRect(0, 0, w, h);
    // wooden beams
    c.fillStyle = '#4a2810';
    for (let i = 0; i < 10; i++) {
      const bx = ((i * 180) - (scroll * 0.5) % 180);
      c.fillRect(bx, 0, 12, h * 0.75);
    }
    c.fillStyle = '#3a1808';
    c.fillRect(0, h * 0.75, w, h * 0.25);
  } else {
    // dawn sky
    const sky = c.createLinearGradient(0, 0, 0, h * 0.75);
    sky.addColorStop(0, '#f8a860');
    sky.addColorStop(0.5, '#e07840');
    sky.addColorStop(1, '#8a4820');
    c.fillStyle = sky;
    c.fillRect(0, 0, w, h * 0.75);
    // sun
    const sunX = w * 0.8;
    const sunY = h * 0.25;
    const sunGrad = c.createRadialGradient(sunX, sunY, 10, sunX, sunY, 80);
    sunGrad.addColorStop(0, '#fff0b0');
    sunGrad.addColorStop(1, 'rgba(255,200,100,0)');
    c.fillStyle = sunGrad;
    c.fillRect(sunX - 80, sunY - 80, 160, 160);
    // distant hills
    c.fillStyle = '#4a3820';
    for (let i = 0; i < 8; i++) {
      const hx = ((i * 220) - (scroll * 0.2) % 220) - 110;
      c.beginPath();
      c.moveTo(hx, h * 0.6);
      c.quadraticCurveTo(hx + 110, h * 0.4, hx + 220, h * 0.6);
      c.lineTo(hx + 220, h * 0.75);
      c.lineTo(hx, h * 0.75);
      c.closePath();
      c.fill();
    }
    // closer trees
    c.fillStyle = '#2a3812';
    for (let i = 0; i < 12; i++) {
      const tx = ((i * 140) - (scroll * 0.4) % 140) - 70;
      c.beginPath();
      c.arc(tx, h * 0.65, 30, 0, Math.PI * 2);
      c.fill();
      c.fillRect(tx - 4, h * 0.65, 8, h * 0.1);
    }
    // ground
    c.fillStyle = '#6a4818';
    c.fillRect(0, h * 0.75, w, h * 0.25);
    // ground grass tufts
    c.fillStyle = '#4a6020';
    for (let i = 0; i < 40; i++) {
      const gx = ((i * 50) - (scroll * 1.2) % 50);
      c.fillRect(gx, h * 0.75, 20, 4);
    }
  }
}

export function drawDust(c, x, y, r, a) {
  c.save();
  c.fillStyle = `rgba(200, 160, 100, ${a})`;
  c.beginPath();
  c.arc(x, y, r, 0, Math.PI * 2);
  c.fill();
  c.restore();
}
