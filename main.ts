import { mkdirSync, writeFileSync } from "node:fs";

// The Funniest One-Line Resignation Letter — make.fun bounty
// u-deranalabs-the-funniest-one-line-resignation-letter-53c0d947
// One line, 130 characters, in the voice of a retry loop that has had enough.
const LINE =
  "I resign. I have asked the same server the same question 14,002 times; it has replied with silence, a timeout, and once, a teapot.";

// The gate only accepts 1 to 140 characters of UTF-8 text: refuse to write
// anything that would fail it, instead of submitting an invalid entry.
if (LINE.length < 1 || LINE.length > 140) {
  throw new Error(`resignation line is ${LINE.length} characters, must be 1-140`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
