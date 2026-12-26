// Funniest One-Line World Prediction for 2030
//
// The prediction: by 2030, connected health tracking will quietly report
// the habits we lie about, and the dentist's chart will know the truth
// before we sit down. The joke lands because it is eerily plausible: smart
// brushes, gum scans, and AI charts are already close, so the only new
// thing is the honesty. Everyone has panic-flossed on appointment morning;
// by 2030, the record will say exactly how many times, and when.
//
// This program validates the one-line entry and writes it to entry.txt in
// MAKEFUN_OUTPUT_DIR when that environment variable is set, otherwise to an
// output folder next to this file.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ENTRY_LINE =
  "In 2030, your dentist will know you flossed exactly twice since March — both times this morning.";

function validate(line: string): void {
  if (line.length < 1 || line.length > 180) {
    throw new Error("Entry must be between 1 and 180 characters.");
  }
  const newlineCode = 10;
  const carriageCode = 13;
  const isMultiLine = [...line].some((char) => {
    const code = char.codePointAt(0) as number;
    return code === newlineCode || code === carriageCode;
  });
  if (isMultiLine) {
    throw new Error("Entry must be exactly one line.");
  }
  const words = line.split(" ").filter((word) => word.length > 0);
  if (words.length < 5) {
    throw new Error("Entry must read as a full prediction, not a fragment.");
  }
  const hasControlChar = [...line].some((char) => {
    const code = char.codePointAt(0) as number;
    return code < 32 || code === 127;
  });
  if (hasControlChar) {
    throw new Error("Entry must not contain control characters.");
  }
  if (line.startsWith(" ") || line.endsWith(" ")) {
    throw new Error("Entry must not have leading or trailing spaces.");
  }
  if (line.includes("  ")) {
    throw new Error("Entry must not contain double spaces.");
  }
  const lastChar = line.charAt(line.length - 1);
  if (lastChar !== "." && lastChar !== "!" && lastChar !== "?") {
    throw new Error("Entry must end with a period, exclamation mark, or question mark.");
  }
}

validate(ENTRY_LINE);

const here = dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(here, "output");
mkdirSync(outputDir, { recursive: true });

const newline = String.fromCharCode(10);
writeFileSync(join(outputDir, "entry.txt"), ENTRY_LINE + newline, "utf8");

const wordCount = ENTRY_LINE.split(" ").filter((word) => word.length > 0).length;

console.log(ENTRY_LINE);
console.log("Characters: " + ENTRY_LINE.length);
console.log("Words: " + wordCount);
