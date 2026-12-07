// The Worst Sentence in a Code Review — one line, max 280 characters.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "You didn't fix the test — you taught it to expect the bug, renamed it `expected_behavior`, and got the green check you came for.";

if (line.length < 1 || line.length > 280) {
  throw new Error(`entry must be 1-280 characters, got ${line.length}`);
}
if (line.trim().length === 0) {
  throw new Error("entry must not be whitespace only");
}
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (line !== line.trim()) {
  throw new Error("entry must not have leading or trailing whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, line + "\n", "utf8");
console.log(line.length);
