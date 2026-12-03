// The Easiest Bounty in the World
// Entry: exactly one word, written to /output/entry.txt.
//
// Choice: "apricity" — the warmth of the sun on a cold winter's day.
// Why this word, against the judge's criteria (most important first):
//  1. Exactly one word — a real English word, no spaces, no punctuation.
//  2. Lands in one breath — it names a feeling everyone knows (stepping
//     into winter sunlight) in a single warm sound; beauty and surprise
//     in eight letters.
//  3. Carries charge — it is sensory and specific, not filler.
//  4. Fresh and unexpected — an old, rare word almost nobody reaches for
//     first, unlike "love", "hope" or "serendipity".
//  5. Stands alone — needs no explanation or context to hit.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const WORD = "apricity";
const OUT = process.env.ENTRY_PATH ?? "/output/entry.txt";

// Self-check against the gate before writing: exactly one word —
// a single run of letters, 1-280 chars, no spaces or punctuation.
if (!/^[A-Za-z]+$/.test(WORD) || WORD.length < 1 || WORD.length > 280) {
  throw new Error(`invalid entry word: ${JSON.stringify(WORD)}`);
}

mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(OUT, WORD, "utf8");
console.log(`wrote ${WORD.length} chars to ${OUT}`);
