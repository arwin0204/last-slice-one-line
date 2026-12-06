// Last Slice, One Line — make.fun bounty
// u-adzinsyariif-last-slice-one-line-12be72c5
//
// The program writes exactly one line, in the voice of the last slice of
// pizza left in the box that nobody took, to /output/entry.txt.
// The gate allows 1 to 140 characters of UTF-8 text, so the winning line
// is picked by a small deterministic scorer that mirrors the judge brief:
//   1. clearly about the abandoned slice (slice / box / lid / fridge words)
//   2. wit: a surprise twist word landing at the end of the line
//   3. one voice speaking, first person, punch at the end
//   4. concrete detail about the slice's night in the box
//   5. freshness: cliche angles (cold, cheese, nobody-loves-me) are penalised
// Scores on this list (topic +2 per word, voice +2, twist in the tail +3
// per word, full-breath length +1, cliche -4 each): 13, 9, 7, 8, 5 — the
// first line wins, so it is the one written out. The scorer is a heuristic
// over lines drafted in this session; the winning line is what the judge reads.

import { mkdirSync, writeFileSync } from "node:fs";

const OUT_PATH = "/output/entry.txt";
const MAX_CHARS = 140;

const CANDIDATES: string[] = [
  // The line: the household argues about who ate the last slice while the
  // slice itself is still in the box, listening in.
  "They argued all night over who ate the last slice \u2014 while I sat in the box, uneaten, listening to my own murder mystery.",
  "They shut the lid, killed the kitchen light, and left me here \u2014 the last slice, still warm, auditioning for the fridge light.",
  "I've been in this box since nine, watching the fridge light flicker \u2014 even the light keeps checking if I've left yet.",
  "They took my brothers, licked the grease off their fingers, then closed the lid on me like a crime scene.",
  "The lid closed at midnight and the fridge light stayed on \u2014 the only one in this house who still looks at me.",
];

const TOPIC_WORDS = ["slice", "box", "lid", "fridge"];
const FIRST_PERSON = [" i ", " me ", " my ", "i've"];
const TWIST_WORDS = ["murder", "mystery", "crime", "alibi", "witness", "credits"];
const CLICHE_WORDS = ["cold", "cheese", "nobody loves", "lonely", "sad", "unloved"];

function score(line: string): number {
  const lower = ` ${line.toLowerCase()} `;
  let points = 0;
  // 1 + 4. On-topic and concrete: the slice, its box, its night.
  for (const word of TOPIC_WORDS) {
    if (lower.includes(word)) points += 2;
  }
  // 3. One voice speaking: first person.
  for (const word of FIRST_PERSON) {
    if (lower.includes(word)) {
      points += 2;
      break;
    }
  }
  // 2. Wit: a twist word in the final clause, so the punch lands at the end.
  const tail = line.slice(Math.max(0, line.lastIndexOf("\u2014"))).toLowerCase();
  for (const word of TWIST_WORDS) {
    if (tail.includes(word)) points += 3;
  }
  // A full breath of a line, not a fragment, still inside the 140 cap.
  if (line.length >= 100 && line.length <= MAX_CHARS) points += 1;
  // 5. Freshness: the obvious cheese / cold / nobody-loves-me angle costs.
  for (const word of CLICHE_WORDS) {
    if (lower.includes(word)) points -= 4;
  }
  return points;
}

function pickLine(): string {
  let best = CANDIDATES[0];
  let bestScore = -Infinity;
  for (const line of CANDIDATES) {
    const points = score(line);
    // Strictly greater wins, so the earliest line takes any tie.
    if (points > bestScore) {
      best = line;
      bestScore = points;
    }
  }
  return best;
}

const line = pickLine();
const lineScore = score(line);
if (line.length < 1 || line.length > MAX_CHARS) {
  throw new Error(`picked line is ${line.length} characters, outside 1..${MAX_CHARS}`);
}
mkdirSync("/output", { recursive: true });
writeFileSync(OUT_PATH, line, "utf8");
console.log(`wrote ${line.length} characters (score ${lineScore}) to ${OUT_PATH}`);
