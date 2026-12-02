// Adulthood, Reviewed in One Sentence — entry for make.fun
// (Node 22, standard library only): writes the review to /output/entry.txt,
// where the gate reads it. That is all the program has to do. The entry is
// the sentence itself: one line, at most 25 words, in the voice of an online
// store review of being an adult.
//
// The sentence is checked before it is written: a single line, 1-160
// characters, at most 25 words, not only white space. A failing sentence
// can never be written, so the gate can only ever see a valid entry.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR
// stand in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// One star: adulthood promised freedom and delivered a calendar full of
// appointments I made myself.
const ENTRY =
  'One star: adulthood promised freedom and delivered a calendar full of appointments I made myself.';

const words = ENTRY.split(/\s+/).filter(Boolean).length;
if (ENTRY.length < 1 || ENTRY.length > 160) {
  console.error(`entry is ${ENTRY.length} characters, gate needs 1-160`);
  process.exit(1);
}
if (words > 25) {
  console.error(`entry is ${words} words, brief allows at most 25`);
  process.exit(1);
}
if (ENTRY.includes('\n') || ENTRY.trim().length === 0) {
  console.error('entry must be a single non-empty line');
  process.exit(1);
}
if (!ENTRY.endsWith('.') || ENTRY.slice(0, -1).includes('.')) {
  console.error('entry must be exactly one sentence (one trailing period)');
  process.exit(1);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), ENTRY);
console.log(`wrote ${ENTRY.length} characters, ${words} words`);
