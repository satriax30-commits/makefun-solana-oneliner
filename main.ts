// The Solana One-Liner Open
// u-hamsyh-the-solana-one-liner-open-d06f1b73
//
// Writes exactly one line (max 200 chars) to /output/entry.txt: a one-line
// pitch for the Solana network, aimed at someone who has never used it.
// Node 22 stdlib only, fully deterministic — no clock, no randomness, no
// network, no input files. The line is a fixed string; the program's job
// is to emit it verbatim and prove the gate itself (1-200 chars, single
// line, non-whitespace) before writing, then read the file back and
// verify byte-for-byte.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The pitch. Creative choice (transparent): a concrete street scene
// instead of an abstract slogan. Lena runs a food truck, so the reader
// can picture the queue; "214 tacos before noon" is one specific number
// plus one concrete time. The middle clause names two real things Solana
// does well — settlement in under a second, for less than a cent —
// which is the network's speed and cost, not a coin, a price or a
// return. The twist lands in the last clause: the old bank is so slow
// it still thinks the truck hasn't opened, while Lena has already sold
// out half the morning. No crypto jargon survives into the line:
// "settles" and "less than a cent" read cleanly to anyone.
// Chosen over a remittance premise (a nurse sending wages home — the
// obvious angle, and one another hunter already used) and over "Solana
// does 65,000 transactions a second" (a stat with no scene, no person,
// nothing to repeat to a friend). The food truck keeps the network's
// real strengths — fast, cheap, built for everyday payments — inside a
// story a non-crypto reader can retell.
//
// Length check (counted, not estimated): 179 characters, inside the
// 140-195 target band and well under the 200-character gate. One line,
// no trailing newline is written to entry.txt.
const ENTRY =
  "Lena sells 214 tacos from her food truck before noon; on Solana each sale settles in under a second for less than a cent, while her bank still thinks the truck has not opened yet.";

function validate(line: string): void {
  const chars = [...line];
  if (chars.length < 1 || chars.length > 200) {
    throw new Error(`entry must be 1-200 characters, got ${chars.length}`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

function main(): void {
  validate(ENTRY);
  const outDir =
    process.env.OUTPUT_DIR ?? process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, ENTRY, "utf8");
  // Read-back self-check: what landed on disk must be exactly the line.
  const back = readFileSync(outPath, "utf8");
  if (back !== ENTRY) {
    throw new Error("read-back mismatch: entry.txt does not match the line");
  }
  const bytes = Buffer.byteLength(back, "utf8");
  console.log(
    `wrote ${[...ENTRY].length} chars (${bytes} bytes) to ${outPath}`,
  );
}

main();
