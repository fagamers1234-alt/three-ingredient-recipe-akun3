import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Akun 3 entry for "The 3-Ingredient Home Recipe That Tastes Expensive" (make.fun).
// Writes exactly one line: a 3-ingredient home recipe that tastes expensive.
//
// Why this line, over the other candidates:
// - Chicken thighs + honey + lemon (168 chars) was cut: over the 160 cap, and
//   honey-glazed chicken reads as weeknight dinner, not fine dining.
// - Eggs + butter + sourdough (154 chars) was cut: cookable and cheap, but a
//   fried-egg plate does not sound like a restaurant dish the way seared
//   scallops do.
// - Chosen: scallops + brown butter + lemon. Three supermarket ingredients,
//   one exact technique (sear hard, baste in nutty brown butter, lemon and
//   flaky salt at the end) and a concrete fine-dining payoff ("$40 bistro
//   plate"). It is the classic bistro trio, specific enough to cook tonight
//   and vivid enough to make a judge hungry.
const ENTRY =
  "Scallops, brown butter and lemon: sear scallops hard, baste in nutty brown butter, finish with lemon and flaky salt — tastes like a $40 bistro plate.";

// Vague food-poetry cliches the judge brief says to avoid: a line leaning on
// one of these instead of exact ingredients and an exact trick would lose.
const CLICHES = ["just add love", "tastes like heaven", "chef's kiss", "made with love"];

const text = ENTRY.trim();
if (text.length < 1 || text.length > 160) {
  throw new Error(`entry must be 1-160 characters, got ${text.length}`);
}
if (/\n/.test(text)) {
  throw new Error("entry must be a single line");
}
if (CLICHES.some((c) => text.toLowerCase().includes(c))) {
  throw new Error("entry uses a vague food-poetry cliche");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text + "\n", "utf8");
console.log(`Wrote ${text.length}-character entry to ${join(outDir, "entry.txt")}`);
