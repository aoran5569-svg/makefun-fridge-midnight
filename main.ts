// make.fun entry — "One Line: The Fridge at Midnight"
// (competition u-gemsen-one-line-the-fridge-at-midnight-e79e7f03)
//
// Writes one funny sentence about opening the fridge at midnight to
// entry.txt in $MAKEFUN_OUTPUT_DIR (fallback /output).
// Node standard library only; no network, randomness, or clock, so two
// runs produce byte-identical output.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// 120 characters, one sentence, ends with a period, no trailing newline.
const TEXT: string =
  "Opening the fridge at midnight turns the leftovers into a police lineup, and somehow I'm the one who ends up confessing.";

const outDir: string = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const outFile: string = join(outDir, "entry.txt");

// Gate from the published brief, enforced before writing: one sentence
// of at most 280 characters. Reject blank text, embedded newlines, stray
// edge whitespace, and any internal sentence-ending punctuation, so the
// output stays a single trimmed line ending with a period. Count Unicode
// code points, not UTF-16 code units, so the limit means characters even
// if the line gains an astral glyph.
// Reject control characters too: one clean printable line only.
if (/[\u0000-\u001f\u007f]/.test(TEXT)) throw new Error('entry text must not contain control characters');
const charCount: number = [...TEXT].length;
if (
  charCount < 1 ||
  charCount > 280 ||
  TEXT.trim().length === 0 ||
  TEXT !== TEXT.trim() ||
  /[\r\n]/.test(TEXT) ||
  !TEXT.endsWith(".") ||
  /[.!?]["')\]]?\s/.test(TEXT)
) {
  throw new Error(
    `entry text must be one trimmed sentence of 1-280 non-blank characters ending with a period, got ${charCount}`,
  );
}

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, TEXT, "utf8");
chmodSync(outFile, 0o644);
