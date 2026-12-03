// One-star review of Earth, written by a visitor who has seen better planets.
// Picks one line with a deterministic score, then writes it to entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const candidates: string[] = [
  "Lovely oceans, but you named the largest one Pacific and have spent every century since arguing with it, which is a bold strategy for a species that cannot swim.",
  "You invented the alarm clock, then declared war on sleep, then built a button whose only job is to postpone both, which is the most honest thing on the planet.",
  "The atmosphere is a miracle, so naturally you built a machine to heat it and then held conferences about whether the sky was warming.",
  "The coral reefs are the best architecture on this planet, and you are boiling them because someone told you the water was free.",
  "You have a word for every feeling and not one for the fact that you are all in this together, which frankly makes the whole visit awkward.",
  "You built machines that cross a continent in hours and use them to sit still on a freeway, furious at the stranger in front of you.",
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

// Generic praise is filler; a review needs a fact, not a mood.
const vague = ["very", "really", "literally", "amazing", "incredible", "awesome"];

function score(line: string): number {
  let s = 0;
  const lower = line.toLowerCase();
  const len = line.length;

  // Prefer lines that sit comfortably in a screenshot: not too short, not a paragraph.
  if (len >= 120 && len <= 175) s += 3;
  else if (len >= 110 && len <= 200) s += 1;
  else s -= 2;

  s += concrete.filter((w) => lower.includes(w)).length * 2;
  s += dryClauses.filter((w) => lower.includes(w)).length * 2;
  s -= cliches.filter((w) => lower.includes(w)).length * 4;
  s -= vague.filter((w) => lower.includes(w)).length * 2;

  // The reviewer should be talking to Earth, not about it.
  if (/\byou\b|\byour\b/.test(lower)) s += 2;
  // A number or a unit is a receipt for a real observation.
  s += Math.min(2, (line.match(/\b\d+\b|billion|century|hours/g) || []).length);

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
