// One-line grilled cheese recipe entry for the make.fun bounty.
// The whole output is a single cookable sentence: sourdough thickness,
// a weighed cheddar-mozzarella blend sandwiched between the slices,
// mayo spread outside, medium-low timing per side, and a short rest
// before cutting.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_FILE = "/output/entry.txt";
const MAX_CHARACTERS = 200;

const sentence =
  "Spread mayo outside two 15mm sourdough slices, sandwich 60g grated " +
  "cheddar and 40g mozzarella, cover on medium-low heat for 4 min per " +
  "side until golden and gooey, then rest 1 min before cutting.";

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
  if (periods !== 1) {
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
