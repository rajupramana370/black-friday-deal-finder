// Entry point for the Black Friday Deal Finder hand-in.
//
// The deliverable is the static site in app/ (a browser opens
// app/index.html; there is no build step and nothing is fetched from the
// network) plus the captures in screenshots/. This program publishes
// both into the output directory and writes dossier.json there using the
// vendored make.fun library, so the scorer reads exactly the bytes its
// own copy of that library produces.
//
// Run it locally before submitting:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// With MAKEFUN_OUTPUT_DIR unset, the output directory is /output.

import { cpSync, existsSync, mkdirSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-frontend.ts';

const entryDir = fileURLToPath(new URL('.', import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The scorer's ceilings, mirrored here so an oversized entry fails at
// this desk with a readable message instead of failing in the grader.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
};

mkdirSync(outputDir, { recursive: true });
cpSync(join(entryDir, 'app'), join(outputDir, 'app'), { recursive: true });

const shotsSource = join(entryDir, 'screenshots');
if (existsSync(shotsSource)) {
  cpSync(shotsSource, join(outputDir, 'screenshots'), { recursive: true });
}

try {
  const dossier = buildDossier(outputDir, caps);
  writeFileSync(join(outputDir, 'dossier.json'), dossier);
  const shotCount = readdirSync(join(outputDir, 'screenshots')).filter((name) => !name.startsWith('.')).length;
  console.log(`handed in: site and ${shotCount} screenshots copied to ${outputDir}; dossier.json written (${dossier.length} bytes)`);
} catch (err) {
  if (err instanceof DossierError) {
    console.error(`hand-in refused: ${err.message}`);
    console.error('fix the file named above and run this again; nothing has been sent anywhere');
    process.exitCode = 1;
  } else {
    throw err;
  }
}
