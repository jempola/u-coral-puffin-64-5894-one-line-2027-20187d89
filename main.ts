// One Line, 2027 — writes a single bold Bitcoin prediction for 2027 to /output/entry.txt.
// Deterministic: no network, no clock, no environment, no files outside the repo.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const ENTRY =
  "Bitcoin closes 2027 above $250,000 — the December 2025 quantum panic remembered as history's greatest fire sale.";

// The gate counts characters, so count code points, not UTF-16 units.
const charCount = [...ENTRY].length;

if (!ENTRY || ENTRY.trim().length === 0) {
  throw new Error("entry must not be empty");
}
if (charCount > 200) {
  throw new Error(`entry is ${charCount} chars, over the 200-char cap`);
}
if (ENTRY.split(/[.!?]+/).filter((s) => s.trim().length > 0).length !== 1) {
  throw new Error("entry must be exactly one sentence");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");

// Read back and confirm the file holds exactly the entry — no extra newline,
// no truncation — so a grader run can never silently write something else.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== ENTRY) {
  throw new Error("entry.txt does not match the entry exactly");
}
