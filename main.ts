// A 20-minute rescue for oversalted soup: remove a third of the broth, dilute, bulk with unsalted starch, rebalance with lemon and oil.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const lines: string[] = [
  "1. Ladle out 1/3 of the salty broth into a jug; keep it for tomorrow's grains.",
  "2. Top the pot back up with hot unsalted water or stock; simmer 3 minutes.",
  "3. Stir in 2 diced potatoes or 1 cup cooked unsalted rice; simmer 8 minutes.",
  "4. Add 1 tbsp lemon juice and 1 tbsp olive oil; taste.",
  "5. Still salty? Remove 1 more cup, top up, re-balance lemon and herbs; serve with unsalted bread.",
  "Why it works: removing broth removes salt itself; dilution plus unsalted bulk spreads what remains, while acid and fat make it taste seasoned, not flat.",
];

function buildEntry(parts: string[]): string {
  return parts.join("\n");
}

const entry = buildEntry(lines);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
console.log(entry);
