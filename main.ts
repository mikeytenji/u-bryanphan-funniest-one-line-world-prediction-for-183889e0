// Funniest One-Line World Prediction for 2030
//
// The prediction: connected health tracking will report on the habits we
// lie about. By 2030 the dentist's chart will already know the truth
// before you even sit down in the chair — smart toothbrushes, gum scans,
// and AI-updated charts are nearly here, so the classic panic-floss on
// the morning of the appointment will fool nobody. The one line below
// turns that small, universal fib into the whole joke.
//
// How this program works: it holds the entry line as a constant, runs it
// through a strict validator (length, single line, word count, spacing,
// control characters, the year 2030, and ending punctuation), then writes
// the line to entry.txt in the output directory and prints the line with
// its character and word counts.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ENTRY_LINE =
  "In 2030, your dentist will know you flossed exactly twice since March — both times this morning.";

function validate(line: string): void {
  if (line.length < 1 || line.length > 180) {
    throw new Error(
      "Entry must be between 1 and 180 characters, got " + line.length + ".",
    );
  }
  for (const ch of line) {
    const code = ch.codePointAt(0) as number;
    if (code === 10 || code === 13) {
      throw new Error("Entry must be a single line with no line breaks.");
    }
    if (code === 9) {
      throw new Error("Entry must not contain tab characters.");
    }
    if (code < 32 || code === 127) {
      throw new Error("Entry must not contain control characters.");
    }
  }
  const words = line.split(" ").filter((word) => word.length > 0);
  if (words.length < 5) {
    throw new Error(
      "Entry must contain at least 5 words, got " + words.length + ".",
    );
  }
  if (line.startsWith(" ") || line.endsWith(" ")) {
    throw new Error("Entry must not start or end with a space.");
  }
  if (line.includes("  ")) {
    throw new Error("Entry must not contain double spaces.");
  }
  if (!line.includes("2030")) {
    throw new Error("Entry must mention the year 2030.");
  }
  const last = line.charAt(line.length - 1);
  if (last !== "." && last !== "!" && last !== "?") {
    throw new Error("Entry must end with a period, exclamation mark, or question mark.");
  }
}

validate(ENTRY_LINE);

const here = dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(here, "output");
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY_LINE + String.fromCharCode(10));

console.log(ENTRY_LINE);
console.log("Characters: " + ENTRY_LINE.length);
console.log("Words: " + ENTRY_LINE.split(" ").length);
