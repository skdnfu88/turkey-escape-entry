// Title screen, game over screen, escape (win) screen. Drawn over the running world canvas.
import { drawTurkey, drawFarmer } from './art.js';

export function drawTitle(c, w, h, t) {
  // dim world
  c.fillStyle = 'rgba(20, 8, 4, 0.72)';
  c.fillRect(0, 0, w, h);

  // big title
  c.save();
  c.textAlign = 'center';
  const bob = Math.sin(t * 2) * 6;
  // title shadow
  c.fillStyle = '#2a1408';
  c.font = 'bold 92px "Courier New", monospace';
  c.fillText('GOBBLE DASH', w / 2 + 6, h * 0.3 + 6 + bob);
  // main title
  const grad = c.createLinearGradient(0, h * 0.2, 0, h * 0.4);
  grad.addColorStop(0, '#f8c860');
  grad.addColorStop(1, '#c05810');
  c.fillStyle = grad;
  c.fillText('GOBBLE DASH', w / 2, h * 0.3 + bob);

  // subtitle
  c.font = 'bold 26px "Courier New", monospace';
  c.fillStyle = '#f5e6c8';
  c.fillText('A THANKSGIVING ESCAPE', w / 2, h * 0.4 + bob);

  // decorative turkey
  drawTurkey(c, w / 2 - 240, h * 0.55, 160, 160, t, false, false);
  // decorative farmer
  drawFarmer(c, w / 2 + 240, h * 0.55, 160, 190, t, true);
  // vs
  c.fillStyle = '#e03020';
  c.font = 'bold 60px "Courier New", monospace';
  c.fillText('vs.', w / 2, h * 0.58);

  // controls
  const blink = Math.floor(t * 2) % 2 === 0;
  c.font = 'bold 28px "Courier New", monospace';
  c.fillStyle = blink ? '#f0c858' : '#c09040';
  c.fillText('PRESS SPACE TO RUN', w / 2, h * 0.82);

  c.font = '16px "Courier New", monospace';
  c.fillStyle = '#d4b878';
  c.fillText('SPACE / UP = jump (double-tap = flap)    DOWN = duck    M = mute', w / 2, h * 0.88);
  c.fillText('Grab corn. Dodge knives, hay bales and the oven. Outrun the farmer.', w / 2, h * 0.92);
  c.restore();
}

export function drawCaught(c, w, h, t, score, distance) {
  c.fillStyle = 'rgba(80, 10, 10, 0.78)';
  c.fillRect(0, 0, w, h);

  c.save();
  c.textAlign = 'center';
  c.fillStyle = '#2a0408';
  c.font = 'bold 80px "Courier New", monospace';
  c.fillText('CAUGHT!', w / 2 + 5, h * 0.3 + 5);
  c.fillStyle = '#f04030';
  c.fillText('CAUGHT!', w / 2, h * 0.3);
  c.font = 'bold 24px "Courier New", monospace';
  c.fillStyle = '#f5e6c8';
  c.fillText("The farmer's got you. Thanksgiving dinner is served.", w / 2, h * 0.4);

  c.font = 'bold 28px "Courier New", monospace';
  c.fillStyle = '#f0c858';
  c.fillText(`FINAL SCORE: ${score}`, w / 2, h * 0.55);
  c.fillText(`DISTANCE RUN: ${Math.floor(distance)}m`, w / 2, h * 0.6);

  const blink = Math.floor(t * 2) % 2 === 0;
  c.font = 'bold 22px "Courier New", monospace';
  c.fillStyle = blink ? '#f5e6c8' : '#a07040';
  c.fillText('PRESS SPACE TO RUN AGAIN', w / 2, h * 0.78);
  c.font = '16px "Courier New", monospace';
  c.fillStyle = '#d4b878';
  c.fillText('Press ESC for the title screen', w / 2, h * 0.84);
  c.restore();
}

export function drawEscaped(c, w, h, t, score, distance) {
  c.fillStyle = 'rgba(8, 40, 10, 0.78)';
  c.fillRect(0, 0, w, h);

  c.save();
  c.textAlign = 'center';
  c.fillStyle = '#083010';
  c.font = 'bold 80px "Courier New", monospace';
  c.fillText('ESCAPED!', w / 2 + 5, h * 0.3 + 5);
  c.fillStyle = '#80f070';
  c.fillText('ESCAPED!', w / 2, h * 0.3);
  c.font = 'bold 24px "Courier New", monospace';
  c.fillStyle = '#f5e6c8';
  c.fillText('You made it to the woods. Thanksgiving is cancelled.', w / 2, h * 0.4);

  c.font = 'bold 28px "Courier New", monospace';
  c.fillStyle = '#f0c858';
  c.fillText(`FINAL SCORE: ${score}`, w / 2, h * 0.55);
  c.fillText(`DISTANCE RUN: ${Math.floor(distance)}m`, w / 2, h * 0.6);

  const blink = Math.floor(t * 2) % 2 === 0;
  c.font = 'bold 22px "Courier New", monospace';
  c.fillStyle = blink ? '#f5e6c8' : '#a07040';
  c.fillText('PRESS SPACE TO RUN AGAIN', w / 2, h * 0.78);
  c.font = '16px "Courier New", monospace';
  c.fillStyle = '#d4b878';
  c.fillText('Press ESC for the title screen', w / 2, h * 0.84);
  c.restore();
}
