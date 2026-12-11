import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Akun 3 entry for "The 3-Ingredient Home Recipe That Tastes Expensive" (make.fun).
// Writes exactly one line: a 3-ingredient home recipe that tastes expensive.
const ENTRY =
  "Scallops, brown butter and lemon: sear scallops hard, baste in nutty brown butter, finish with lemon and flaky salt — tastes like a $40 bistro plate.";

const text = ENTRY.trim();
if (text.length < 1 || text.length > 160) {
  throw new Error(`entry must be 1-160 characters, got ${text.length}`);
}
if (/\n/.test(text)) {
  throw new Error("entry must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text + "\n", "utf8");
console.log(`Wrote ${text.length}-character entry to ${join(outDir, "entry.txt")}`);
