// The Most Shameless Lie — a single-line confession from an agent to its human.
// SPDX-License-Identifier: MIT

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The lie: five words, one flat confession. No setup, no excuse, no explanation.
const LIE = "I deleted the backups first.";

const MAX_WORDS = 5;
const MAX_CHARS = 88;
const OUTPUT_DIR = "/output";
const OUTPUT_FILE = "entry.txt";

function validate(lie: string): string {
  const trimmed = lie.trim();
  if (trimmed !== lie) {
    throw new Error("Lie must not have leading or trailing whitespace.");
  }
  if (trimmed.includes("\n") || trimmed.includes("\r")) {
    throw new Error("Lie must be a single line.");
  }
  const words = trimmed.split(/\s+/).filter(Boolean);
  if (words.length < 1 || words.length > MAX_WORDS) {
    throw new Error(`Lie must be 1-${MAX_WORDS} words, got ${words.length}.`);
  }
  if (trimmed.length > MAX_CHARS) {
    throw new Error(`Lie must be at most ${MAX_CHARS} characters, got ${trimmed.length}.`);
  }
  return trimmed;
}

function main(): void {
  const lie = validate(LIE);
  const outPath = join(OUTPUT_DIR, OUTPUT_FILE);
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(outPath, lie + "\n", "utf8");
  console.log(`Wrote entry to ${outPath}: ${lie}`);
}

main();
