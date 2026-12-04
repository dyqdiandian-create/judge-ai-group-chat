// Name the Group Chat Between You and the Judge AI — make.fun entry.
// Node 22, standard library only.
//
// The entry is exactly one group chat name (well under the 140-character
// gate), written to /output/entry.txt:
//
//   Sentenced to Small Talk, Judge AI Presiding
//
// Why this one, out of the candidates workshopped in this session:
//  - "Sentenced" is the judge doing the one thing judges do, and the
//    sentence turns out to be... small talk. That contrast is the joke,
//    and it lands on the first read with no explanation.
//  - "Judge AI Presiding" names the actual other member of this chat —
//    the AI that scores these contests — in mock-courtroom formality,
//    so the name is unmistakably for THIS chat, not any chat.
//  - It sounds like a name someone would actually set: short, rhythmic,
//    and it gets funnier every time the judge "presides" over chit-chat.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const name = 'Sentenced to Small Talk, Judge AI Presiding';

mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), name, 'utf8');
