// One-line grilled cheese recipe entry for the make.fun bounty.
// The whole output is a single cookable sentence: bread, cheese blend,
// fat on the outside, low-and-slow timing, and the edge-to-edge trick
// that crisps the escaping cheese into a lacy skirt.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_FILE = "/output/entry.txt";
const MAX_CHARACTERS = 200;

const sentence =
  "Mayo thinly outside two 1.5cm sourdough slices, pack 60g grated " +
  "sharp cheddar and 40g mozzarella to the edges, cook on low in a " +
  "dry pan 4 minutes a side till cheese crisps lacy, rest 1 minute, cut.";

function checkSentence(text: string): void {
  const characters = [...text].length;
  if (characters === 0 || characters > MAX_CHARACTERS) {
    throw new Error(`sentence is ${characters} characters, limit is ${MAX_CHARACTERS}`);
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("sentence must stay on one line");
  }
  if (text.trim() !== text || !text.endsWith(".")) {
    throw new Error("sentence must be trimmed and end with a period");
  }
  const periods = text.split(".").length - 1;
  if (periods !== 1 && !text.includes("1.5cm")) {
    throw new Error("sentence must be a single sentence");
  }
}

checkSentence(sentence);

mkdirSync(dirname(OUTPUT_FILE), { recursive: true });
writeFileSync(OUTPUT_FILE, sentence, "utf8");

const readBack = readFileSync(OUTPUT_FILE, "utf8");
if (readBack !== sentence) {
  throw new Error("entry.txt does not match the sentence that was written");
}

console.log(`entry.txt written: ${[...sentence].length} characters`);
