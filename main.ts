// Twenty minutes to guests: pull the salt out of the pot, then rebalance.
import { mkdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const rescueLines = [
  "1. Ladle out 1/3 of the salty broth into a jug; keep it for tomorrow's grains.",
  "2. Top the pot back up with hot unsalted water or stock; simmer 3 minutes.",
  "3. Stir in 2 diced potatoes or 1 cup cooked unsalted rice; simmer 8 minutes.",
  "4. Add 1 tbsp lemon juice and 1 tbsp olive oil; taste.",
  "5. Still salty? Remove 1 more cup, top up, re-balance lemon and herbs; serve with unsalted bread.",
  "Why it works: removing broth removes salt itself; dilution plus unsalted bulk spreads what remains, while acid and fat make it taste seasoned, not flat.",
];

function serveRescue(rows: string[]): string {
  const folder = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(folder, { recursive: true });
  const destination = resolve(folder, "entry.txt");
  writeFileSync(destination, rows.join("\n") + "\n", "utf8");
  return destination;
}

const servedTo = serveRescue(rescueLines);
console.log(rescueLines.join("\n"));
console.error(`rescue written to ${servedTo}`);
