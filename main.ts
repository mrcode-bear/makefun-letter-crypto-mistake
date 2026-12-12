// Write the Letter a Friend Needs After Their First Crypto Mistake
// Entry for make.fun bounty u-anhtan7d123-write-the-letter-a-friend-needs-after-db90778b.
// Writes exactly one text (at most 700 characters) to /output/entry.txt.
// The text is the whole entry: no trailing newline, so the file's
// character count is exactly the text's length.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Hey — I heard about the trade. It stings, I know; I've stared at a red portfolio too and felt exactly that sick, sinking feeling. Here's the one thing worth keeping: never put in money you need back this month, and never chase a loss to make it disappear — that's how a small mistake becomes a big one. You didn't lose your judgement, you just paid for a lesson early, cheaply, while you could still afford it. Take a breath, write down what you'd do differently, and keep going. You've got this. — A friend";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
