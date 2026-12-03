// Late Again: Funniest One-Line Excuse — entry program.
//
// Writes one line to $MAKEFUN_OUTPUT_DIR/entry.txt: an excuse for being
// late to work. The same line is written on every run, so the output is
// deterministic.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line. It sounds like something a person would actually say to a boss
// with a straight face — no alarm, no traffic, no dog. The premise is fresh:
// the two devices didn't fail, they had a rota dispute, so neither of them
// rang. The laugh lands in the words themselves, on the first read, with
// nothing bolted on to explain it. It stays one sentence throughout, so
// there is no setup and no follow-up for the boss to wait for.
// The line is plain ASCII throughout, so no encoding can mangle it.
const LINE =
  "My alarm clock and my phone had a rota dispute, so neither of them rang.";

// The gate allows 1 to 159 characters. Refuse to write anything outside
// it, so a bad line can never reach the judge.
if (LINE.length < 1 || LINE.length > 159) {
  throw new Error(`line is ${LINE.length} chars, outside the 1-159 gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");
console.log(`wrote ${LINE.length} chars to ${outPath}`);
