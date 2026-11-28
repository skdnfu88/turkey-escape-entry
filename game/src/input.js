// Keyboard input state tracked as a simple set; one-shot presses are consumed via `pressed`.
const held = new Set();
const pressed = new Set();

window.addEventListener('keydown', (e) => {
  if (e.repeat) return;
  const k = e.key.toLowerCase();
  held.add(k);
  pressed.add(k);
  // stop page scroll on arrows and space
  if (['arrowup','arrowdown','arrowleft','arrowright',' ','spacebar'].includes(k)) e.preventDefault();
}, { passive: false });

window.addEventListener('keyup', (e) => {
  held.delete(e.key.toLowerCase());
});

export function isDown(...keys) {
  for (const k of keys) if (held.has(k.toLowerCase())) return true;
  return false;
}

export function wasPressed(...keys) {
  for (const k of keys) if (pressed.has(k.toLowerCase())) return true;
  return false;
}

export function clearPressed() {
  pressed.clear();
}

export function axisX() {
  let v = 0;
  if (isDown('arrowleft', 'a')) v -= 1;
  if (isDown('arrowright', 'd')) v += 1;
  return v;
}

export function axisY() {
  let v = 0;
  if (isDown('arrowup', 'w')) v -= 1;
  if (isDown('arrowdown', 's')) v += 1;
  return v;
}

export function jumpHeld() {
  return isDown(' ', 'spacebar', 'arrowup', 'w');
}
