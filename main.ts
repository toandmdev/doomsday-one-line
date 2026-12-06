// The End Is Nigh: Funniest Doomsday Prediction. Writes one line to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "The world ends April 14, 2029, when someone finally clicks Remind Me Tomorrow on the universe's last update and tomorrow politely declines.";

// The gate: UTF-8 text of 1 to 200 characters, not only white space.
const chars = [...line].length;
if (chars < 1 || chars > 200 || line.trim() === "") {
  throw new Error(`entry must be 1-200 non-blank characters, got ${chars}`);
}

const outDir = process.argv[2] ?? process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
console.log(`wrote ${chars} chars`);
