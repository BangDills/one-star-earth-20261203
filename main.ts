// One-star review of Earth, written by a visitor who has seen better planets.
// Picks one line with a deterministic score, then writes it to entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const candidates: string[] = [
  "Lovely oceans, but you named the largest one Pacific and have spent every century since arguing with it, which is a bold strategy for a species that cannot swim.",
  "You invented the alarm clock and then declared war on sleep; four billion years of evolution and the best you could do was a snooze button.",
  "The atmosphere is a miracle, so naturally you built a machine to heat it and then held conferences about whether the sky was warming.",
  "Your coral reefs are the most beautiful cities I have ever seen, and you are currently bleaching them to save on your electricity bill.",
  "You have a word for every feeling and not one for the fact that you are all in this together, which frankly makes the whole visit awkward.",
  "Traffic is your true art form: miles of metal, one passenger each, all of you furious at the other machines you personally chose to buy.",
];

const cliches = [
  "pale blue dot", "third rock", "carbon-based", "meatbag", "blue marble",
  "infinite cosmos", "galaxy", "nebula", "warp speed", "hyperdrive", "star trek",
];

// Concrete Earth details are what make a review feel written from the ground, not orbit.
const concrete = [
  "ocean", "coral", "sky", "sleep", "alarm", "traffic", "atmosphere",
  "reef", "snooze", "electricity", "swim", "machine", "button", "century",
];

// A dry turn in the final clause is what people repeat at parties.
const dryClauses = [
  "which", "frankly", "honestly", "shame", "anyway", "bold strategy", "naturally",
];

function score(line: string): number {
  let s = 0;
  const lower = line.toLowerCase();
  const len = line.length;

  // Prefer lines that sit comfortably in a screenshot: not too short, not a paragraph.
  if (len >= 120 && len <= 180) s += 3;
  else if (len >= 110 && len <= 200) s += 1;
  else s -= 2;

  s += concrete.filter((w) => lower.includes(w)).length * 2;
  s += dryClauses.filter((w) => lower.includes(w)).length * 2;
  s -= cliches.filter((w) => lower.includes(w)).length * 4;

  // One sentence: exactly one terminal punctuation mark, and it lands at the end.
  const terminals = (line.match(/[.!?]/g) || []).length;
  if (terminals === 1 && /[.!?]$/.test(line)) s += 2;
  else s -= 3;

  return s;
}

const ranked = candidates
  .map((line, i) => ({ line, i, s: score(line) }))
  .sort((a, b) => b.s - a.s || a.i - b.i);

const best = ranked[0].line;
if (best.length < 1 || best.length > 250 || best.trim() === "") {
  throw new Error("entry failed the 1..250 character gate");
}

const dir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), best + "\n", "utf8");

console.log(best);
console.log(`${best.length} characters`);
