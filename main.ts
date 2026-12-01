// Sell Ice to a Penguin in One Line — entry program.
// Writes the one-line pitch to entry.txt in the grader's output directory.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Your ice resigns every summer, right when the egg needs it. Mine has a rim.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
