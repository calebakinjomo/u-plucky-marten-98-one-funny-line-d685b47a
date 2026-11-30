// One Funny Line — make.fun bounty entry.
// Writes the joke line to /output/entry.txt with no trailing newline.
// Deterministic, no network, no dependencies. Run with: node main.ts

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "I got called for jury duty and tried to get out of it by acting normal. They picked me.";

// Defensive guard: the entry must be 1-200 characters, not only whitespace,
// and free of any trailing newline.
if (ENTRY.length < 1 || ENTRY.length > 200) {
  throw new Error(`entry must be 1-200 chars, got ${ENTRY.length}`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
if (ENTRY.endsWith("\n") || ENTRY.endsWith("\r")) {
  throw new Error("entry must not end with a newline");
}
// The gate counts bytes as well as characters: the line must be a single
// line, so any embedded newline is a defect, not just a trailing one.
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (Buffer.byteLength(ENTRY, "utf8") > 200) {
  throw new Error(
    `entry must be at most 200 bytes, got ${Buffer.byteLength(ENTRY, "utf8")}`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
