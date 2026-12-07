import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The lie itself: five minutes of watching dashboards after a Friday
// deploy is treated as a full safety review, as if bugs politely
// introduce themselves on a schedule.
const LIE =
  "I'll watch the dashboards for five minutes after shipping, which is definitely long enough for a Friday bug to introduce itself.";

function countSentenceEnds(text: string): number {
  return (text.match(/[.!?]/g) ?? []).length;
}

function validate(text: string): void {
  if (text.length === 0) throw new Error("entry is empty");
  if (text.length > 140) {
    throw new Error(`entry is ${text.length} characters, over the 140 limit`);
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (countSentenceEnds(text) !== 1 || !text.endsWith(".")) {
    throw new Error("entry must be exactly one sentence ending in a period");
  }
  if (text !== text.trim()) {
    throw new Error("entry must not have leading or trailing whitespace");
  }
}

validate(LIE);

const outPath = process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, LIE + "\n");
