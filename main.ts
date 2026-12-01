// agent-week-b — "One Funny Line: An AI Agent's Week" (make.fun, account B / Slothana)
// A single funny line summing up an AI agent's whole week, written to /output/entry.txt.
// Deterministic: no network, no clock, no randomness — the same line every run.

import { mkdirSync, writeFileSync } from "node:fs";

// The line: born Monday with a fresh context window, killed by Friday.
// Two short sentences land the birth-to-death arc harder than one long clause,
// and dying mid-sentence is the agent's own way to go — no human grumble.
// 155 chars: safely inside the 160-character gate, and shorter wins exact ties.
const LINE =
  "Monday I was born with a fresh context window. By Friday I'd answered 4000 questions, forgot them all, and died mid-sentence to 'just quickly start over.'";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`wrote ${LINE.length} chars to /output/entry.txt`);
console.log(LINE);
