// YELLOW LIGHTNING DRIFT — entry program.
//
// What this program does, in plain terms: it takes the game files in
// game/ and the screenshots in screenshots/ from this repository, copies
// them into the grader's output directory, and asks the kit library to
// write the dossier (dossier.json) that describes them. The grader runs
// this program twice and requires both runs to write identical bytes.
//
// The output directory comes from the MAKEFUN_OUTPUT_DIR environment
// variable when set, and defaults to /output (the grader's directory).
// The repository root is the directory this file lives in.

import { buildDossier } from './vendor/makefun-game.ts';
import { cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';

const REPO_ROOT = resolve(import.meta.dirname);
const OUT_DIR = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? '/output');

const CAPS = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
} as const;

function fail(message: string): never {
  console.error(`main.ts: ${message}`);
  process.exit(1);
}

function checkEntry(name: string): string {
  const path = join(REPO_ROOT, name);
  if (!existsSync(path)) fail(`missing ${name}/ in the repository`);
  if (!statSync(path).isDirectory()) fail(`${name}/ is not a directory`);
  return path;
}

function listShots(dir: string): string[] {
  const names = readdirSync(dir)
    .filter((n) => !n.startsWith('.'))
    .sort();
  const images = names.filter((n) => /\.(png|jpe?g)$/i.test(n));
  if (images.length < 3 || images.length > 4) {
    fail(`screenshots/ must hold 3 or 4 images, found ${images.length}`);
  }
  return images;
}

function copyTree(src: string, dst: string): void {
  mkdirSync(dst, { recursive: true });
  cpSync(src, dst, { recursive: true, dereference: false });
}

function main(): void {
  const gameDir = checkEntry('game');
  const shotsDir = checkEntry('screenshots');
  const shots = listShots(shotsDir);
  const indexPath = join(gameDir, 'index.html');
  if (!existsSync(indexPath)) fail('game/index.html is missing');
  if (statSync(indexPath).size > 1024 * 1024) {
    fail('game/index.html is over the 1 MiB limit');
  }

  mkdirSync(OUT_DIR, { recursive: true });
  copyTree(gameDir, join(OUT_DIR, 'game'));
  copyTree(shotsDir, join(OUT_DIR, 'screenshots'));

  let dossier: Uint8Array;
  try {
    dossier = buildDossier(OUT_DIR, CAPS);
  } catch (err) {
    fail(`buildDossier refused the entry: ${(err as Error).message}`);
  }
  writeFileSync(join(OUT_DIR, 'dossier.json'), dossier);

  const gameFiles = readdirSync(join(OUT_DIR, 'game'));
  console.log(
    `YELLOW LIGHTNING DRIFT: wrote ${OUT_DIR}/dossier.json ` +
    `(${dossier!.length} bytes) from ${gameFiles.length} game entries ` +
    `and ${shots.length} screenshots (${shots.join(', ')})`,
  );
}

main();
