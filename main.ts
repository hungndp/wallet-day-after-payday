// Your Wallet the Day After Payday: One Honest Line
// Writes the wallet's one honest line to $MAKEFUN_OUTPUT_DIR/entry.txt
// (fallback /output), after checking it against the 1-200 character gate.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Setup: the overnight arithmetic ($860 - $795 rent - $64 ticket = $1).
// Punch: who pays for it, last, with nothing after it.
const SETUP =
  "I held $860 on payday; by 9:31am Rosa's rent took $795, your $64 concert ticket left $1";
const PUNCH =
  "—so Lily's $40 school trip travels only as far as my coin pocket.";
const LINE = SETUP + PUNCH;

function checkGate(text: string): number {
  const codePoints = [...text].length;
  if (codePoints < 1 || codePoints > 200 || text.trim() === "") {
    throw new Error(`entry.txt gate failed: ${codePoints} code points`);
  }
  return codePoints;
}

const codePoints = checkGate(LINE);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
const outputPath = join(outputDir, "entry.txt");
writeFileSync(outputPath, LINE, "utf8");

function verifyReadBack(path: string, expected: string): void {
  const readBack = readFileSync(path, "utf8");
  if (readBack !== expected) {
    throw new Error("read-back verification failed: entry.txt does not match");
  }
  checkGate(readBack);
}

verifyReadBack(outputPath, LINE);

console.log(`wrote ${codePoints} characters to ${outputPath}`);
