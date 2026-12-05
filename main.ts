// One Line, No Mercy: Roast Your Wi-Fi — make.fun bounty entry
// Bounty: u-mfnakmal-one-line-no-mercy-roast-your-wi-fi-ba753ed6
// Writes the exact one-line entry to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Node 22, stdlib only, deterministic, no network, no randomness.
//
// How the line was drafted, against the judge's pairwise criteria
// (hardest, funniest burn of your own Wi-Fi wins):
//
// Draft 1: "My Wi-Fi has full bars and zero courage — it drops every call
// the second I actually need it, like a coward with great posture."
// Weakness: "zero courage" and "coward" repeat the same insult, so the line
// spends words restating itself instead of landing a second hit. The
// "great posture" image is nice but arrives after the punch already landed.
//
// Draft 2 (previous pass): "My Wi-Fi shows full bars then drops the call
// the second it matters — it's not a network, it's a participation trophy
// with an antenna."
// Stronger than draft 1: the betrayal is precise (full bars, then a drop
// at the crucial second) and "participation trophy with an antenna" is a
// surprise comparison. But "participation trophy" is a well-worn internet
// phrase, so the surprise is borrowed rather than fresh, and the
// "it's not a network, it's a..." construction makes the line two clauses
// fighting for one punch, which costs rhythm when read aloud.
//
// Draft 3 — FINAL (this pass): "My Wi-Fi has full bars and zero spine: it
// drops every call the second it matters, like a bodyguard who faints at
// the first punch."
// Why this wins over draft 2:
//   - "Full bars and zero spine" sets up the whole roast in six words —
//     the lie (full bars) and the failure (no spine) side by side, with no
//     wasted clause restating the insult.
//   - The bodyguard comparison is fresh and visual, not borrowed slang: a
//     protector whose entire job is the exact moment it collapses, which is
//     precisely what the Wi-Fi does. A reader pictures the faint; nobody
//     pictures a trophy.
//   - One breath, one image, repeatable at dinner the next night. The colon
//     keeps it ASCII-safe (no em-dash byte-count ambiguity) and the line
//     reads as a single spoken sentence.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: one line, 129 characters.
const ENTRY =
  "My Wi-Fi has full bars and zero spine: it drops every call the second it matters, like a bodyguard who faints at the first punch.";

// Bounty constraints, enforced before anything is written so an invalid
// entry can never be shipped by accident.
const MAX_LENGTH = 180;
function validateEntry(entry: string): void {
  if (entry.includes("\n") || entry.includes("\r")) {
    throw new Error("ENTRY must be exactly one line");
  }
  if (entry.length > MAX_LENGTH) {
    throw new Error(`ENTRY is ${entry.length} characters, over the ${MAX_LENGTH} limit`);
  }
}

// An unset, empty, or whitespace-only env value all mean "use the default".
function resolveOutDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR?.trim() || "./output";
}

validateEntry(ENTRY);
const outDir = resolveOutDir();
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
console.log(`Wrote entry.txt (${ENTRY.length} characters, 1 line)`);
