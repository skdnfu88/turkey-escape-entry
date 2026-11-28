// Head-up display: score, distance, lives, farmer-closeness meter, stage banner.

export function drawHud(c, w, h, state, farmer, t) {
  // combo indicator — floats near bottom when a combo is active
  if (state.comboCount && state.comboCount >= 2) {
    c.save();
    c.textAlign = 'center';
    const pulse = 1 + Math.sin(t * 20) * 0.08;
    c.font = `bold ${Math.floor(42 * pulse)}px "Courier New", monospace`;
    c.fillStyle = '#2a1408';
    c.fillText(`x${state.comboCount} COMBO!`, w / 2 + 4, h - 54);
    c.fillStyle = '#ffe060';
    c.fillText(`x${state.comboCount} COMBO!`, w / 2, h - 58);
    c.restore();
  }
  // top-left panel
  c.save();
  c.fillStyle = 'rgba(20, 10, 4, 0.72)';
  c.fillRect(16, 16, 320, 80);
  c.strokeStyle = '#d4a848';
  c.lineWidth = 2;
  c.strokeRect(16, 16, 320, 80);

  c.fillStyle = '#f5e6c8';
  c.font = 'bold 20px "Courier New", monospace';
  c.fillText(`SCORE  ${String(state.score).padStart(5, '0')}`, 30, 44);
  c.fillText(`DIST   ${Math.floor(state.distance)}m`, 30, 70);

  // lives as turkey icons
  c.fillStyle = '#e07040';
  c.font = 'bold 20px "Courier New", monospace';
  c.fillText('LIVES', 200, 44);
  for (let i = 0; i < state.lives; i++) {
    c.fillStyle = '#6b3410';
    c.beginPath();
    c.ellipse(220 + i * 28, 62, 10, 8, 0, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = '#c0202a';
    c.beginPath();
    c.arc(230 + i * 28, 60, 3, 0, Math.PI * 2);
    c.fill();
  }
  c.restore();

  // farmer-closeness meter (top-right)
  c.save();
  const mw = 260, mh = 36;
  const mx = w - mw - 20, my = 16;
  c.fillStyle = 'rgba(20, 10, 4, 0.72)';
  c.fillRect(mx - 8, my, mw + 16, mh + 24);
  c.strokeStyle = '#d4a848';
  c.lineWidth = 2;
  c.strokeRect(mx - 8, my, mw + 16, mh + 24);
  c.fillStyle = '#f5e6c8';
  c.font = 'bold 14px "Courier New", monospace';
  c.fillText('FARMER CLOSING IN', mx, my + 16);
  // bar
  c.fillStyle = '#3a2410';
  c.fillRect(mx, my + 24, mw, mh - 8);
  const barColor = farmer.closeness > 0.7 ? '#e03020' : farmer.closeness > 0.4 ? '#e8a020' : '#60a040';
  const flash = farmer.closeness > 0.7 ? 0.5 + Math.sin(t * 18) * 0.5 : 1;
  c.fillStyle = barColor;
  c.globalAlpha = flash;
  c.fillRect(mx + 2, my + 26, (mw - 4) * farmer.closeness, mh - 12);
  c.globalAlpha = 1;
  c.strokeStyle = '#000';
  c.lineWidth = 1;
  c.strokeRect(mx, my + 24, mw, mh - 8);
  c.restore();

  // stage banner at the top when just transitioned
  if (state.stageBannerAt > 0) {
    const age = t - state.stageBannerAt;
    if (age < 2.5) {
      const alpha = age < 0.3 ? age / 0.3 : (age > 2.0 ? (2.5 - age) / 0.5 : 1);
      c.save();
      c.globalAlpha = alpha;
      c.fillStyle = 'rgba(20, 10, 4, 0.8)';
      c.fillRect(w / 2 - 240, h * 0.15, 480, 60);
      c.strokeStyle = '#d4a848';
      c.lineWidth = 3;
      c.strokeRect(w / 2 - 240, h * 0.15, 480, 60);
      c.fillStyle = '#f0c858';
      c.font = 'bold 28px "Courier New", monospace';
      c.textAlign = 'center';
      c.fillText(state.stageName, w / 2, h * 0.15 + 40);
      c.textAlign = 'left';
      c.restore();
    }
  }
}
