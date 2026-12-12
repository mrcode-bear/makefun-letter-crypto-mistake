# Build notes

Fresh repair build for makefun-letter-crypto-mistake, authored directly in this directory.

- Gate: short warm letter after a first crypto mistake, at most 700 characters, multi-line allowed.
- Approach: normalised the mistake as initiation rather than foolishness, gave three gentle next steps (breathe, write it down, secure what remains), and closed with steady support.
- `main.ts` validates the length limit before writing the exact letter text to `/output/entry.txt` (falling back to `output/entry.txt` locally), with no trailing newline added.
- `test.sh` runs the program and re-checks the length gate with Python.
- Node.js standard library only; no dependencies, no network, no spending.
