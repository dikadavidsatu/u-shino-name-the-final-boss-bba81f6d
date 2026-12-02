// Name the Final Boss — make.fun entry
// u-shino-name-the-final-boss-bba81f6d
//
// The program writes one line to /output/entry.txt: the name of a video
// game's final boss. The name is a fixed constant — fully deterministic,
// no randomness, no clock, no network, no input besides the output
// directory. It self-checks the competition gate (UTF-8 text, 1 to 60
// characters, one to three words, a single non-blank line) and fails
// loudly instead of shipping an invalid artifact.
//
// The name: "The Hollow Choir" — a boss that is not one creature but a
// chorus of every voice the world has lost, singing from an empty chest.
// It lands when spoken aloud (the hollow / choir alliteration), it is
// easy to repeat days later, and it fits the last encounter: the final
// fight is against everything that is already gone.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The boss name, chosen as a fixed constant so every run writes the
// same bytes.
const BOSS_NAME = "The Hollow Choir";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Gate limits, named so the rule is visible at the top of the file.
const MIN_CHARS = 1;
const MAX_CHARS = 60;
const MIN_WORDS = 1;
const MAX_WORDS = 3;

// Gate check, kept separate from the write so the rule reads on its own:
// the name must be 1-60 characters, one to three words, non-blank, and
// a single line.
function checkGate(name: string): number {
  const n = [...name].length;
  if (n < MIN_CHARS || n > MAX_CHARS) {
    throw new Error(`entry is ${n} characters, must be ${MIN_CHARS}-${MAX_CHARS}`);
  }
  const words = name.trim().split(/\s+/);
  if (words.length < MIN_WORDS || words.length > MAX_WORDS) {
    throw new Error(`entry is ${words.length} words, must be ${MIN_WORDS}-${MAX_WORDS}`);
  }
  if (name.trim() === "" || name.includes("\n")) {
    throw new Error("entry must be a single non-blank line");
  }
  return n;
}

const chars = checkGate(BOSS_NAME);

mkdirSync(outDir, { recursive: true });
// Write exactly the name and nothing else: no trailing newline, so the
// file's character count is the name's character count (16, gate is 1-60).
writeFileSync(join(outDir, "entry.txt"), BOSS_NAME, "utf8");
// Read back and confirm the file holds exactly the checked name.
const written = readFileSync(join(outDir, "entry.txt"), "utf8");
if (written !== BOSS_NAME) {
  throw new Error("entry.txt does not match the checked name");
}
console.log(`wrote ${chars}-character entry to ${join(outDir, "entry.txt")}`);
