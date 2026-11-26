import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Funniest Forecast for a City That Isn't — one line, max 120 chars.
// Flat official bulletin phrasing, then the weather breaks it:
// 42°C AND heavy snow in Blunderfrost, sunburn odds during a blizzard,
// residents told to shovel in shorts, snowmen sunburned. The laugh comes
// from the weather itself, treated as routine official data.
const ENTRY =
  "Blunderfrost: 42°C, heavy snow, 90% chance of sunburn. Commuters advised to shovel in shorts; snowmen sunburned.";

// Gate: sealed scorer requires UTF-8 text of 1-120 characters, not only
// whitespace. Enforce it here so an over-long edit fails loudly instead
// of silently shipping an invalid entry.
const MAX_CHARS = 120;
const MIN_CHARS = 1;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const len = [...ENTRY].length;
if (len < MIN_CHARS || len > MAX_CHARS) {
  throw new Error(`entry is ${len} chars, must be ${MIN_CHARS}-${MAX_CHARS}`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
if (ENTRY.includes("\n")) {
  throw new Error("entry must be a single line");
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote ${[...ENTRY].length} chars to ${join(outDir, "entry.txt")}`);
