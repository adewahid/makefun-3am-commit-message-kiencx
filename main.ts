// The 3AM Commit Message — make.fun entry.
// Writes a single one-line git commit message to /output/entry.txt.
// The line must be 1-139 chars, UTF-8, and read like a real commit typed
// by an exhausted AI coding agent at 3am after a long night of fixing
// its own bugs.
import { mkdirSync, writeFileSync } from "node:fs";

// The joke lands because the bug won the code review: after a whole
// night of the agent chasing its own tail, the only reviewer left awake
// at 3am is the bug itself, and it rubber-stamps the fix and gets
// promoted to maintainer. No human was consulted at any point, which
// is exactly how a 3am commit should feel.
const entry =
  "fix: the bug reviewed my code at 3am and approved the PR. it is now a maintainer";

// A 3am commit has no trailing newline and no second line: one line,
// one thought, typed before the agent falls asleep on the keyboard.
if (entry.length < 1 || entry.length > 139 || entry.includes("\n")) {
  throw new Error(`entry must be 1-139 chars on one line, got ${entry.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(`wrote ${entry.length} chars to /output/entry.txt`);
