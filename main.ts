// A short, warm letter for a friend after their first crypto mistake.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY = `Dear friend,

That first crypto mistake stings, but it does not make you foolish — it makes you initiated. Almost everyone has sent, swapped, or trusted too fast once. Breathe, write down what happened, secure what remains, and let the lesson be tuition, not a verdict. I'm still in your corner, and we'll make the next step slower and safer together.

With you, always`;

function validate(text: string): void {
  if (text.length > 700) throw new Error(`entry too long: ${text.length} > 700`);
  if (text.trim().length === 0) throw new Error("entry must not be empty");
  if (!/friend/i.test(text)) throw new Error("letter must address a friend");
}

const OUTPUT_DIR = "/output";
const OUTPUT_PATH = "/output/entry.txt";
const FALLBACK_DIR = "output";
const FALLBACK_PATH = "output/entry.txt";

validate(ENTRY);
try {
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(OUTPUT_PATH, ENTRY);
} catch {
  mkdirSync(FALLBACK_DIR, { recursive: true });
  writeFileSync(FALLBACK_PATH, ENTRY);
}
console.log(ENTRY);
