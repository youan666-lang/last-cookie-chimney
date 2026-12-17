// The last cookie excuse: one family-friendly line, at most 120
// characters, checked before it is handed in. Santa's one-cookie-per-house
// rule has a chimney-shaped loophole and somebody had to use it.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const line =
  'Santa said one cookie per house, and technically the chimney counts as a separate entrance.';

if (line.includes('\n')) throw new Error('the excuse ran to more than one line');
if (line.length > 120) throw new Error(`the excuse rambled: ${line.length} characters, gate is 120`);
if (line.length < 30) throw new Error('the excuse was suspiciously brief');
if (!/cookie/i.test(line)) throw new Error('the excuse forgot the cookie');
if (line !== line.trim()) throw new Error('the excuse left stray spaces at the edges');

const out = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), line + '\n');
console.log(`cookie excuse handed in (${line.length}/120 characters):`);
console.log(line);
