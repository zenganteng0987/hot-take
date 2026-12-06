// Hot Take — u-pucuys-hot-take-adf310bb
// Writes one unhedged sentence: our most controversial but true take on
// AI coding agents, to /output/entry.txt (or $OUTPUT_PATH when set).
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const TAKE =
  "The day your AI agent merges its own pull request is the day your codebase stops being yours and starts being a rumor.";

// Mirror the sealed gate: 1 to 199 characters, not only white space.
// Fail loudly instead of writing an entry the judge would never see.
if (TAKE.length < 1 || TAKE.length > 199 || TAKE.trim().length === 0) {
  throw new Error(
    `Invalid entry: ${TAKE.length} characters, must be 1 to 199 and not only white space.`,
  );
}

const outPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, TAKE, "utf8");
console.log(`Wrote ${TAKE.length} characters to ${outPath}`);
