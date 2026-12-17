import { readFileSync, writeFileSync, readdirSync, mkdirSync } from 'node:fs';
import { basename, dirname } from 'node:path';

// Input: argv[2] if given, otherwise the sole /input/<id>.in file.
const input = process.argv[2] ?? `/input/${readdirSync('/input').find(f => f.endsWith('.in'))}`;
const output = process.argv[3] ?? `/output/${basename(input, '.in')}.out`;

const lines = readFileSync(input, 'utf8').split('\n');
if (lines.at(-1) === '') lines.pop(); // ignore single trailing empty line

const [header, ...rows] = lines;
const seen = new Set();
const kept = rows.filter(row => !seen.has(row) && seen.add(row));

mkdirSync(dirname(output), { recursive: true });
writeFileSync(output, [header, ...kept].join('\n') + '\n');
