// Atlas Ledger hand-in program (Node 22, standard library only).
// The site lives in app/ as plain static files. This program copies app/ and
// screenshots/ into the grader output folder and writes dossier.json there
// with the vendored dossier library, so the judge reads the same summary the
// scorer rebuilds. Locally, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { chmodSync, cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const root = fileURLToPath(new URL('.', import.meta.url));
const dest = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

function copyTree(from: string, to: string): void {
  mkdirSync(to, { recursive: true });
  cpSync(from, to, { recursive: true });
}

// The grader collects /output as a different user, so leave every handed-in
// file world-readable before exiting.
function makeReadable(dir: string): void {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    const st = statSync(p);
    if (st.isDirectory()) {
      chmodSync(p, 0o755);
      makeReadable(p);
    } else {
      chmodSync(p, 0o644);
    }
  }
}

mkdirSync(dest, { recursive: true });
copyTree(join(root, 'app'), join(dest, 'app'));
if (existsSync(join(root, 'screenshots'))) {
  copyTree(join(root, 'screenshots'), join(dest, 'screenshots'));
}

const dossier = buildDossier(dest, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
});
writeFileSync(join(dest, 'dossier.json'), dossier);
makeReadable(dest);
console.log('dossier.json written:', dossier.length, 'bytes');
