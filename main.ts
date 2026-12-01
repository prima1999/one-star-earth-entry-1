// One-Star Reviews of Planet Earth: the funniest one-line, one-star
// review of the planet I could fit in a single line under 160 characters.
// This program writes that review to /output/entry.txt (1-159 chars).
import { mkdirSync, writeFileSync } from "node:fs";

const OUT_DIR = process.env.OUTPUT_DIR ?? "/output";
const OUT_FILE = `${OUT_DIR}/entry.txt`;

// The review itself: Earth as a badly managed rental, praised for its
// sunsets and damned for a landlord who set the heating to wildfire.
const ENTRY =
  "One star. Lovely sunsets. Shame the landlord set the thermostat to 'wildfire' and the plumbing to 'biblical flood'.";

function main(): void {
  if (ENTRY.length < 1 || ENTRY.length > 159) {
    throw new Error(`review must be 1-159 characters, got ${ENTRY.length}`);
  }
  if (ENTRY.trim().length === 0) {
    throw new Error("review must not be only whitespace");
  }
  if (ENTRY.includes("\n")) {
    throw new Error("review must fit on one line");
  }
  mkdirSync(OUT_DIR, { recursive: true });
  writeFileSync(OUT_FILE, ENTRY, "utf8");
  console.log(ENTRY);
  console.log(`--- ${ENTRY.length} characters written to ${OUT_FILE}`);
}

main();
