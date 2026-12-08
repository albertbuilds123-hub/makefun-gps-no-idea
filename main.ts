// Entry for make.fun's "The GPS Has No Idea Where You Are" bounty
// (u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52),
// Node 22, standard library only.
//
// The task: one line, 1 to 200 characters, spoken in the voice of a GPS
// unit to a driver who is lost. The judge weighs, in order: it must be
// a line the GPS itself says when you are lost; it must sound like a
// navigation unit speaking in its calm helpful register, as one spoken
// line; the laugh must come from being lost and the machine's cheerful
// confidence; the punchline must land on a first reading; and it must
// be fresh — not one of the well-worn "recalculating" gags.
//
// The line below dodges the recalculating cliche entirely: the GPS
// announces arrival with total certainty at a place that is plainly
// not a destination — a field. The joke is the machine's serene
// confidence colliding with the driver's situation, in the device's
// own flat helpful voice.
//
// The program writes the line to /output/entry.txt, checking it first
// against the gate (UTF-8 text, 1 to 200 characters, not only
// whitespace). Outside the grader's container, MAKEFUN_OUTPUT_DIR
// stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The line itself, exactly as the judge will read it — the trailing
// newline the program adds is the file's line ending, not part of the line.
const LINE = "You have arrived at your destination. It is a field, and I have never been more certain of anything in my life.";

const MAX_CHARS = 200;
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

function gate(line: string): string[] {
  const bad: string[] = [];
  if (!line.trim()) bad.push('empty: the line is only whitespace');
  if (line.length > MAX_CHARS) {
    bad.push(`too long: the line is ${line.length} chars (max ${MAX_CHARS})`);
  }
  if (line.includes('\n')) bad.push('not one line: the line contains a newline');
  return bad;
}

const failures = gate(LINE);
if (failures.length > 0) {
  for (const f of failures) console.error(f);
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
const target = join(outDir, 'entry.txt');
writeFileSync(target, LINE + '\n', 'utf8');
if (readFileSync(target, 'utf8') !== LINE + '\n') {
  console.error(`mismatch: ${target} is not the line`);
  process.exit(1);
}
console.log(`wrote ${target} (${LINE.length} chars)`);
