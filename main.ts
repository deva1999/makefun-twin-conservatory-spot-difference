// The Twin Conservatory hand-in (Node 22, standard library only).
// Copies game/ and screenshots/ beside this file into /output and writes
// /output/dossier.json with the kit's vendored buildDossier, so the judge
// reads exactly the screenshots and source outline the gate rebuilds.
// Locally: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-game.ts";

const root = fileURLToPath(new URL(".", import.meta.url));
const output = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(output, { recursive: true });
cpSync(join(root, "game"), join(output, "game"), { recursive: true });

const shots = join(root, "screenshots");
mkdirSync(join(output, "screenshots"), { recursive: true });
if (existsSync(shots)) {
  cpSync(shots, join(output, "screenshots"), { recursive: true });
}

const dossier = buildDossier(output, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
});
writeFileSync(join(output, "dossier.json"), dossier);
console.log(`dossier.json written (${dossier.length} bytes)`);
