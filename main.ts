// One-Line Tech Roast — a one-line writing entry (Node 22, standard library
// only). The whole entry is the line below: the cloud, roasted as someone
// else's computer that bills you for losing your files faster, in 125 of the
// allowed 160 characters. The program writes the line to /output/entry.txt;
// outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE = "The cloud is just someone else's computer — one that charges you by the minute for the privilege of losing your files faster.";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), LINE + '\n', 'utf8');
console.log(`wrote entry.txt (${LINE.length} characters)`);
