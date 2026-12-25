import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const line =
  "Warm bowl; whisk 2 tbsp miso, 1 tbsp soy, 1 tsp sesame oil, grated garlic; add 2 cups chicken stock simmered 10 min with ginger, fresh ramen boiled 90 sec, a 6 1/2-min egg, scallion, nori, chili oil.";

if (line.includes("\n") || line.includes("\r")) {
  throw new Error("Entry must be exactly one line");
}
if (line.length > 200) {
  throw new Error(`Entry is ${line.length} characters; limit is 200`);
}
// One sentence only: a single full stop, and it must be the final character.
const periods = [...line].filter((ch) => ch === ".").length;
if (periods !== 1 || !line.endsWith(".")) {
  throw new Error("Entry must be one sentence ending in a single period");
}
if (line !== line.trim() || line.length === 0) {
  throw new Error("Entry must be non-empty with no surrounding whitespace");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR;
try {
  if (outputDir) {
    mkdirSync(outputDir, { recursive: true });
    writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
  } else {
    const scriptDir = dirname(fileURLToPath(import.meta.url));
    writeFileSync(join(scriptDir, "entry.txt"), line + "\n", "utf8");
  }
} catch (error) {
  if (outputDir) {
    // Fall back to the script directory if the requested output dir fails.
    const scriptDir = dirname(fileURLToPath(import.meta.url));
    writeFileSync(join(scriptDir, "entry.txt"), line + "\n", "utf8");
  } else {
    throw error;
  }
}

console.log(line);
