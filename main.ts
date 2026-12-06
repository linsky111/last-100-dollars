// What You'd Do With Your Last $100 — a make.fun program/v1 entry.
//
// The program writes the entry line to entry.txt in the output
// directory. It uses only the Node.js standard library, takes no
// input and touches no network, so every run writes the same bytes.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const ANSWER =
  "The last $100 goes $58 to the power company before they cut us off and $42 on rice, eggs, cooking oil and my daughter's school shoes: broke is survivable, but she still has to eat tonight and walk into class tomorrow like nothing happened.";

// The gate accepts 1 to 280 characters; fail loudly rather than
// write a line the scorer would mark invalid.
const LIMIT = 280;

function main(): void {
  if (ANSWER.length < 1 || ANSWER.length > LIMIT) {
    throw new Error(`entry line is ${ANSWER.length} characters, outside 1-${LIMIT}`);
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, 'entry.txt');
  writeFileSync(target, ANSWER, 'utf8');
  console.log(`main.ts: wrote entry.txt (${ANSWER.length} characters)`);
}

main();
