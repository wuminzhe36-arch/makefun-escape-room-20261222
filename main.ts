// Silent Hour entrypoint: stage the static room and its stills,
// then ask the vendored builder to seal them into a dossier.
import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError } from './vendor/makefun-game.ts';

const rootDir = dirname(fileURLToPath(import.meta.url));
const targetDir = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? '/output');

function stageFolder(name: string): void {
  const source = join(rootDir, name);
  if (!existsSync(source)) throw new Error(`missing required folder: ${name}`);
  cpSync(source, join(targetDir, name), { recursive: true });
}

mkdirSync(targetDir, { recursive: true });
stageFolder('game');
stageFolder('screenshots');

const limits = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

try {
  const sealed = buildDossier(targetDir, limits);
  writeFileSync(join(targetDir, 'dossier.json'), sealed);
  console.log(`Silent Hour dossier ready in ${targetDir}`);
} catch (problem) {
  if (!(problem instanceof DossierError)) throw problem;
  console.error(`Silent Hour dossier failed: ${problem.message}`);
  process.exitCode = 1;
}
