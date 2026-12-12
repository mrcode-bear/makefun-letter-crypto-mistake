#!/bin/sh
set -eu
cd "$(dirname "$0")"
node main.ts > /tmp/entry-letter-crypto.txt
python3 - <<'PY'
text = open("/tmp/entry-letter-crypto.txt").read().rstrip("\n")
assert len(text) <= 700, f"letter too long: {len(text)}"
assert "friend" in text.lower(), "letter must address a friend"
assert text.strip(), "letter must not be empty"
print(f"ok: {len(text)} chars, warm letter present")
PY
