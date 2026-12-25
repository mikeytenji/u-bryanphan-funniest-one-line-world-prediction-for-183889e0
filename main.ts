// Funniest One-Line World Prediction for 2030
//
// The prediction: by 2030, AI will draft every apology for us, polished and
// perfect. So the only proof a human actually meant it will be the mistakes
// they deliberately leave in — a typo becomes the new signature of sincerity.
// The joke lands because it is eerily plausible: the more flawless our words
// get, the more we will trust the flaws.
//
// This program validates the one-line entry and writes it to entry.txt in
// MAKEFUN_OUTPUT_DIR when that environment variable is set, otherwise to an
// output folder next to this file.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ENTRY_LINE =
  "In 2030, every apology will be AI-drafted, so sincerity will be measured by the typos you deliberately leave in.";

function validate(line: string): void {
  if (line.length < 1 || line.length > 180) {
    throw new Error("Entry must be between 1 and 180 characters.");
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

console.log(ENTRY_LINE);
console.log("Characters: " + ENTRY_LINE.length);
