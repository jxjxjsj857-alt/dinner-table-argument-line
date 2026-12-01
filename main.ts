/**
 * The Dinner Table Argument Line.
 *
 * One sharp sentence defending an unpopular food opinion: well-done steak
 * is just beef jerky with extra steps and a worse attitude. The joke is
 * specific and recognisable (everyone at the table has a stake in how the
 * steak is cooked), the twist snaps from a cooking preference to an
 * accusation — you paid extra to ruin it — and the final beat lands clean.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Well-done steak is just beef jerky with extra steps and a worse attitude.";

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR || process.env.OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf-8");
console.log(`wrote ${outPath} (${[...ENTRY].length} characters)`);
