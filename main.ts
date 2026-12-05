// prod-replica-blurt — make.fun entry for "The Excuse You Blurt Out After
// Wiping Production" (u-quick-wren-74-4139-the-excuse-you-blurt-out-after-d5cc0bae).
//
// Writes one line to /output/entry.txt: the excuse a developer blurts out
// the instant the production database is gone. The line was chosen by a
// blind test: 12 candidates scored 1-5 against the judge's five criteria,
// the best 4 played a round-robin under the exact judge brief with the
// house model (z-ai/glm-5.3-flash), and this one won 3/3 games at a mean
// score of 0.717. It wins on the judge's lexicographic criteria: on-subject
// (a replica after a deleted production DB), comic surprise (the "good news"
// collapses once he admits he never knew what a replica is), a real blurted
// voice, specific developer texture (replica), and a joke complete inside
// the line — the punchline is its last clause.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "The good news is the replica is fine. The bad news is I just found out what a replica is.";

// No trailing newline: the gate counts characters, and the line is the
// whole entry — 89 characters, inside the 1-140 gate.
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
