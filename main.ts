// PriceDesk entry for black-friday-deal-finder-01 (Node 22, standard library only).
// The site is app/ beside this file: plain static files (index.html, style.css,
// main.js, data.js), no build step, nothing loaded over the network. This program
// hands it in: it copies app/ and screenshots/ to /output and writes
// /output/dossier.json — the summary the judge reads (screenshots, first-load
// files and bytes, source) — with the vendored make.fun library.
// vendor/makefun-frontend.ts must stay exactly as shipped: the scorer requires
// dossier.json to be byte for byte what its own copy writes.
//
// v5 also drops the "New Today" chip: every deal on the desk was verified 28 Nov, so the chip filtered nothing.
// PriceDesk v5: 233 deals, 41 new lows, 12 price wars, 13 traps —
// D1 re-check 28 Nov 2026 07:50 WIB: 76 CNN-108 deals re-checked vs the updated
// 149-deal edition, 5 dropped (unverifiable today), 8 prices corrected, 1 new low lost;
// 23 evidence % rounded to the computed pct; hero table 19 -> 12 (5 same-price, 2 lost spread).
// Fix session 28 Nov 2026: masthead 07:30 WIB, hero All-Clad index 82, spark gap, phone stats span.
// Serve locally with `node serve.ts`, then open http://localhost:8080.
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
cpSync(join(here, 'app'), join(out, 'app'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });

// The scorer's own caps (reference/gate.json): only text_max_bytes shapes the
// bytes; the others refuse an entry the scorer would refuse (more than 4
// screenshots or one over 256 KiB; more than 993 files and directories in app/
// or 16 MiB of app files: app/ counts beside /output's own 1000-entry cap, its
// screenshots/ and dossier.json).
writeFileSync(
  join(out, 'dossier.json'),
  buildDossier(out, { text_max_bytes: 163840, screenshots: { max: 4, max_bytes: 262144 }, app_max_files: 993, app_max_bytes: 16777216 }),
);
