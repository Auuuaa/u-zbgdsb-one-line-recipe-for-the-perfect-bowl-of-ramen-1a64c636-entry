// One-Line Recipe for the Perfect Bowl of Ramen
// A single sentence that still carries measurements, temperature,
// timing, and finishing technique — because ramen rewards precision.

import { writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const line =
  "Warm the bowl, add 2 tbsp tare and 300 ml broth at 85°C, drop 120 g noodles for exactly 90 seconds, then top with a 6½-minute egg, scallion, nori, and 1 tsp chili oil before slurping hot.";

// --- Validation: the bounty rules are one line, one sentence, <= 200 chars.
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("Entry must be exactly one line.");
}
if (line.length > 200) {
  throw new Error(`Entry is ${line.length} characters; the limit is 200.`);
}
const sentenceEnders = line.match(/[.!?]/g) ?? [];
if (sentenceEnders.length !== 1 || !line.endsWith(".")) {
  throw new Error("Entry must be exactly one sentence ending in a period.");
}
if (line.trim() !== line || line.length === 0) {
  throw new Error("Entry must not have leading or trailing whitespace.");
}
if (line.includes("  ")) {
  throw new Error("Entry must use single spaces so its length stays honest.");
}
if (!/^[A-Z]/.test(line)) {
  throw new Error("Entry sentence must start with a capital letter.");
}

// Print the entry so graders and humans see the same single line.
console.log(line);

// Persist entry.txt where the runner asks for output. The grader may run
// with a read-only cwd, so never write to process.cwd() first: prefer
// MAKEFUN_OUTPUT_DIR, otherwise fall back to this script's own directory.
const scriptDir = dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || scriptDir;

try {
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
} catch (error) {
  // Output persistence is best-effort; the printed line is the entry.
  console.error(`Warning: could not write entry.txt: ${String(error)}`);
}
