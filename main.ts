// The Last Projectionist — entrypoint for the make.fun escape-room bounty.
//
// The booth itself lives in game/index.html: one static file, no network,
// no build step, open it in a desktop browser and start clicking. This
// program is the usher with the torch: it copies the game and screenshots
// into the output folder, then writes dossier.json with the vendored
// make.fun library so the judge reads exactly what the gate rebuilds.

import { cpSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-game.ts";

const here = dirname(fileURLToPath(import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(out, { recursive: true });
cpSync(join(here, "game"), join(out, "game"), { recursive: true });
cpSync(join(here, "screenshots"), join(out, "screenshots"), { recursive: true });

const dossier = buildDossier(out, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
});
writeFileSync(join(out, "dossier.json"), dossier);
console.log(`The Last Projectionist: booth, screenshots and dossier (${dossier.length} bytes) handed in.`);
