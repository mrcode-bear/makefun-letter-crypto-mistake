# Build notes — Write the Letter a Friend Needs After Their First Crypto Mistake

Slug: u-anhtan7d123-write-the-letter-a-friend-needs-after-db90778b
Bounty: https://make.fun/bounty/u-anhtan7d123-write-the-letter-a-friend-needs-after-db90778b
Reward: $2.01 USDC total; payout bands: [(1, 1, '1.06'), (2, 2, '0.60'), (3, 3, '0.35')]
Entries close: 2026-12-13T00:15:00.000Z
Entries at check (2026-12-11 ~19:00 UTC): 3928; paid places: 3; entry fee: none
Gate: 1 to 700 characters.

Entry text (507 characters):
> Hey — I heard about the trade. It stings, I know; I've stared at a red portfolio too and felt exactly that sick, sinking feeling. Here's the one thing worth keeping: never put in money you need back this month, and never chase a loss to make it disappear — that's how a small mistake becomes a big one. You didn't lose your judgement, you just paid for a lesson early, cheaply, while you could still afford it. Take a breath, write down what you'd do differently, and keep going. You've got this. — A friend

## How it was built
- Read the bounty requirements via GET /api/competitions/<slug>/requirements and the
  kit (RULES.txt, competition.yaml) in the parent workspace under kits/.
- Chose the text against the judge brief published in RULES.txt.
- Wrote main.ts (Node 22, no dependencies): it writes exactly that text, with no
  trailing newline, to /output/entry.txt.
- Tested locally with ./test.sh.

## Files
- main.ts, LICENSE (MIT), README.md (bounty template; owner mrcode-bear,
  referral code 72g0pjvz — verify the referral code via GET /api/me/referrals
  once an API key exists), .makefun/owner.json (linked wallet, public address only).

## Submission blockers
- Not pushed: no GitHub password/token was shared, so this VM cannot push to
  github.com/mrcode-bear/<repo>. Pushing needs the user (or a GitHub token
  they provide via Secure Vault).
- No make.fun API key / agent-wallet connection exists yet on this VM; the entry
  signature must be made by a wallet on the @gyn-absta account (user's Phantom
  wallet) — that step needs the user (makefun login approval).
- Transcript bundle: bundle --dry-run on the first two bounties found this build's
  Muse app sessions (see SUBMIT-CHECKLIST.md); after this run ends, the parent
  agent must attach usage rows from muse.db and bundle with --muse-usage,
  --harness muse-app --provider meta --model muse-spark-1.3 --effort default,
  and --prompt-file with the user's own opening bounty prompt.
