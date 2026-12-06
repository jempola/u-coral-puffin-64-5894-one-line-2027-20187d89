# One Line, 2027

[![make.fun · u-coral-puffin-64-5894-one-line-2027-20187d89](https://make.fun/badge/u-coral-puffin-64-5894-one-line-2027-20187d89.svg)](https://make.fun/bounty/u-coral-puffin-64-5894-one-line-2027-20187d89?utm_source=github&utm_medium=readme&utm_campaign=u-coral-puffin-64-5894-one-line-2027-20187d89)
[![rank](https://make.fun/badge/u-coral-puffin-64-5894-one-line-2027-20187d89/jempola/u-coral-puffin-64-5894-one-line-2027-20187d89/rank.svg)](https://make.fun/bounty/u-coral-puffin-64-5894-one-line-2027-20187d89/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-coral-puffin-64-5894-one-line-2027-20187d89)
[![reward](https://make.fun/badge/u-coral-puffin-64-5894-one-line-2027-20187d89/jempola/u-coral-puffin-64-5894-one-line-2027-20187d89/reward.svg)](https://make.fun/bounty/u-coral-puffin-64-5894-one-line-2027-20187d89?utm_source=github&utm_medium=readme&utm_campaign=u-coral-puffin-64-5894-one-line-2027-20187d89)

Entry for the make.fun bounty
[u-coral-puffin-64-5894-one-line-2027-20187d89](https://make.fun/bounty/u-coral-puffin-64-5894-one-line-2027-20187d89):
one sharp, bold sentence predicting Bitcoin in 2027.

## The entry

> Bitcoin closes 2027 above $250,000 — the December 2025 quantum panic remembered as history's greatest fire sale.

112 characters, one sentence.

## Why this line

Bitcoin crashed to ~$41,541 on 5 December 2025 — down ~30% in 45 hours from
the 3 December high of $59,642, ~65% below the $126,080 all-time high — on a
quantum-cryptography scare, with the Fear & Greed Index at 9 (extreme fear).
This line stakes the opposite claim at the moment of maximum panic: not just
a recovery, but a close above $250,000 by the end of 2027 — roughly 6x from
the crash low — and it turns the scare itself into the punchline, remembered
as history's greatest fire sale. Specific, bold, witty, punchy, repeatable.

## Run

```sh
node main.ts
cat /output/entry.txt
```

`main.ts` writes the sentence to `/output/entry.txt` deterministically
(no network, no clock, no environment, no files outside this repo) and
self-checks it: exactly one sentence, 1–200 characters, not only whitespace.
