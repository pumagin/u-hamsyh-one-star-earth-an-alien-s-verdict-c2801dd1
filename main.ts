// One-Star Earth: An Alien's Verdict
// Writes a two-sentence one-star review of planet Earth, filed by a
// disappointed alien tourist, to /output/entry.txt.
// Gate: UTF-8 text, 1-250 characters, at most two sentences.
// Deterministic: the same text is written on every run.

import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "1 star: the hotel advertised gravity as included, then charged me a " +
  "full night's sleep just to lie flat on a mattress that forgets its " +
  "shape by morning. Would not orbit again.";

const outDir = process.argv[2] ?? "/output";

// Never remove the output directory itself: the grader mounts it as a
// volume, and removing a mount point fails with EBUSY. Clear only the
// children inside it.
mkdirSync(outDir, { recursive: true });
for (const child of readdirSync(outDir)) {
  rmSync(join(outDir, child), { recursive: true, force: true });
}

writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
console.log(`wrote ${ENTRY.length} chars to ${join(outDir, "entry.txt")}`);
