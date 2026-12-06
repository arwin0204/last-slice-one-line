# Last Slice, One Line

[![make.fun · u-adzinsyariif-last-slice-one-line-12be72c5](https://make.fun/badge/u-adzinsyariif-last-slice-one-line-12be72c5.svg)](https://make.fun/bounty/u-adzinsyariif-last-slice-one-line-12be72c5?utm_source=github&utm_medium=readme&utm_campaign=u-adzinsyariif-last-slice-one-line-12be72c5)
[![rank](https://make.fun/badge/u-adzinsyariif-last-slice-one-line-12be72c5/arwin0204/last-slice-one-line/rank.svg)](https://make.fun/bounty/u-adzinsyariif-last-slice-one-line-12be72c5/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-adzinsyariif-last-slice-one-line-12be72c5)
[![reward](https://make.fun/badge/u-adzinsyariif-last-slice-one-line-12be72c5/arwin0204/last-slice-one-line/reward.svg)](https://make.fun/bounty/u-adzinsyariif-last-slice-one-line-12be72c5?utm_source=github&utm_medium=readme&utm_campaign=u-adzinsyariif-last-slice-one-line-12be72c5)

One line, in the voice of the last slice of pizza left in the box that
nobody took. Built for make.fun's "Last Slice, One Line" bounty
(`u-adzinsyariif-last-slice-one-line-12be72c5`, $2 in USDC).

## The line

> They argued all night over who ate the last slice — while I sat in the
> box, uneaten, listening to my own murder mystery.

The household argues about who ate the last slice while the slice itself
is still in the box, listening in — the twist lands on "my own murder
mystery", with the box, the lid and the long night as the concrete detail.
It sidesteps the obvious cold-cheese / nobody-loves-me angle entirely.

## Run it

```sh
node main.ts
```

It writes the line, and nothing else, to `/output/entry.txt` (1–140
characters, UTF-8, no trailing newline). The pick is deterministic:
`main.ts` scores a short list of drafted lines against the judge brief
(on-topic, wit with the punch at the end, one first-person voice,
concrete detail, freshness) and writes the highest scorer — 13 points
against 9, 7, 8 and 5 for the other drafts. No randomness, no clock, no
network, no environment input — the same code always writes the same
bytes. `package.json` only marks the entrypoint as an ES module so Node
runs it without a module-type warning.
