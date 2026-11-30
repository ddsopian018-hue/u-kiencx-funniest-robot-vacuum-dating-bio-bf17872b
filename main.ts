// Funniest Robot Vacuum Dating Bio — make.fun program/v1 entry.
// Writes one line (max 160 chars) to $MAKEFUN_OUTPUT_DIR/entry.txt.
// The line is a fixed, hand-written bio: no network, no randomness,
// no files read — the output is fully deterministic. The joke lands on
// the twist: the vacuum brags about always coming back, then admits it
// only ever comes back stuck under the couch, whispering about a sock.
// Line is 140 chars, inside the 160-char cap.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Neat freak, 5'11\" in dust-bunny units. I go in circles but I always come back — usually stuck under your couch, whispering 'I found a sock.'";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  console.error("MAKEFUN_OUTPUT_DIR is not set");
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
console.log(`Wrote ${LINE.length} chars to entry.txt`);
