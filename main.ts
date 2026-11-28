// Entry packager for Gobble Dash: A Thanksgiving Escape (make.fun turkey-run-game-01).
// Copies the static game/ bundle and screenshots/ cover shots to the judge's /output directory,
// then writes /output/dossier.json using the vendored make.fun helper. All original code.
//
// Run locally:   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// Serve locally: node serve.ts   (then open http://localhost:8080)

import { cpSync, existsSync, mkdirSync, writeFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError } from './vendor/makefun-game.ts';
import type { DossierCaps } from './vendor/makefun-game.ts';

// --- paths --------------------------------------------------------------------------------------
const rootDir = fileURLToPath(new URL('.', import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const gameSrc = join(rootDir, 'game');
const shotsSrc = join(rootDir, 'screenshots');
const gameDst = join(outDir, 'game');
const shotsDst = join(outDir, 'screenshots');

// --- caps the judge enforces (see reference/gate.json in the kit) -------------------------------
// text_max_bytes shapes the shipped dossier; the others let us fail loudly if we are over gate.
const caps: DossierCaps = {
  text_max_bytes: 160 * 1024,
  screenshots: { max: 4, max_bytes: 256 * 1024 },
  game_max_files: 993,
  game_max_bytes: 48 * 1024 * 1024,
  game_path_max_bytes: 1000,
};

// --- helpers (walk the game tree so we can print a packing summary) ----------------------------
function ensureDir(dir: string): void { mkdirSync(dir, { recursive: true }); }

function copyTree(from: string, to: string): void {
  if (!existsSync(from)) return;
  cpSync(from, to, { recursive: true });
}

function walk(dir: string): string[] {
  const out: string[] = [];
  if (!existsSync(dir)) return out;
  const queue = [dir];
  while (queue.length) {
    const cur = queue.shift()!;
    for (const name of readdirSync(cur)) {
      const full = join(cur, name);
      const s = statSync(full);
      if (s.isDirectory()) queue.push(full);
      else out.push(relative(dir, full));
    }
  }
  return out.sort();
}

function sizeOf(dir: string): number {
  return walk(dir).reduce((sum, rel) => sum + statSync(join(dir, rel)).size, 0);
}

// --- stage 1: lay out /output ------------------------------------------------------------------
ensureDir(outDir);
ensureDir(gameDst);
ensureDir(shotsDst);

copyTree(gameSrc, gameDst);
copyTree(shotsSrc, shotsDst);

const gameFiles = walk(gameDst);
const shotFiles = walk(shotsDst);
console.log(`main.ts: packed ${gameFiles.length} game files (${sizeOf(gameDst)} bytes)`);
console.log(`main.ts: packed ${shotFiles.length} screenshots (${sizeOf(shotsDst)} bytes)`);

// --- stage 2: write dossier.json ---------------------------------------------------------------
try {
  const dossier = buildDossier(outDir, caps);
  writeFileSync(join(outDir, 'dossier.json'), dossier);
  console.log(`main.ts: wrote ${join(outDir, 'dossier.json')}`);
} catch (err) {
  if (err instanceof DossierError) {
    console.error('main.ts: buildDossier refused this entry:');
    console.error(`  ${err.message}`);
    process.exit(1);
  }
  throw err;
}
