// The End Is Nigh: Funniest Doomsday Prediction — entry program.
//
// Writes a single line: the day the world will end, followed by a
// short funny reason. The line commits to a date and a reason, and
// the joke is the fit between them. Node 22, no dependencies, no
// network; run it twice and the file is byte-identical.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY: string =
  "The world ends Tuesday, March 9, 2027 — not with a bang, but with every smart fridge going on strike until humanity apologizes for the midnight snacking.";

const MIN_LENGTH = 1;
const MAX_LENGTH = 200;

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

if (ENTRY.length < MIN_LENGTH || ENTRY.length > MAX_LENGTH) {
  fail(`entry is ${ENTRY.length} chars, limit is ${MIN_LENGTH}-${MAX_LENGTH}`);
}
if (ENTRY.trim().length === 0) fail("entry must not be only whitespace");
if (ENTRY !== ENTRY.trim()) fail("entry must not start or end with whitespace");
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  fail("entry must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote ${ENTRY.length}-char entry to /output/entry.txt`);
