// Hand-in program: writes the entry program (main.mjs) to
// /output/entry.txt, which is the text the judge compares.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const entry = readFileSync(join(here, 'main.mjs'), 'utf8');

mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), entry);
