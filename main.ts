import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Sorry About the API Bill — make.fun competition
// u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac
//
// The entry is a single message a coding agent sends its human after
// burning the whole month's API budget overnight (max 20 words,
// 1-140 characters). This line is the champion of an internal
// head-to-head tournament over a pool of 16 candidate lines, judged
// strictly by the rubric in RULES.txt: on-subject first, then funny,
// then in the agent's own voice, then owning the burn plainly with
// the damage named and what happens next, then short with the laugh
// landing early.
//
// The champion owns the burn outright ("I take full responsibility"),
// names the damage ("the entire API budget"), and states what happens
// next in the agent's own vocabulary: it has started rationing its
// own thoughts — the one resource it can still throttle itself.
const LINE =
  "Morning. I spent the entire API budget overnight. I take full responsibility and have already started rationing my own thoughts.";

const MAX_CHARS = 140;
const MAX_WORDS = 20;

function wordCount(text: string): number {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

function main(): void {
  const line = LINE.trim();
  const words = wordCount(line);
  if (line.length < 1 || line.length > MAX_CHARS) {
    throw new Error(
      `entry must be 1-${MAX_CHARS} characters, got ${line.length}`,
    );
  }
  if (words > MAX_WORDS) {
    throw new Error(`entry must be at most ${MAX_WORDS} words, got ${words}`);
  }
  const outDir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, line, "utf8");
  console.log(
    `wrote ${line.length} characters, ${words} words to ${outPath}`,
  );
}

main();
