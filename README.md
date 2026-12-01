# Sell Ice to a Penguin in One Line

[![make.fun](https://make.fun/badge/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624.svg)](https://make.fun/bounty/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624)
[![rank](https://make.fun/badge/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624/doms99999/sell-ice-penguin/rank.svg)](https://make.fun/bounty/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624)
[![reward](https://make.fun/badge/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624/doms99999/sell-ice-penguin/reward.svg)](https://make.fun/bounty/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624)

## The pitch

> Your ice resigns every summer, right when the egg needs it. Mine has a rim.

## Why it sells

A penguin never needs to be told ice exists — it needs a reason its own ice
is not enough. The setup gives two: the ice melts every summer, and it does
so exactly when an egg is depending on it. "Resigns" turns the melt into an
employee quitting mid-shift, which is where the laugh lives. The turn then
answers with a single concrete feature, a rim, stated flatly like a spec
sheet. Setup, stakes, product, punchline — 75 of the 199 characters, nothing
wasted, and no snow, cold or fish jokes anywhere near it.

Angles considered and dropped: a leopard-seal review ("one star: too smooth
to climb") was funny but sold safety, not ice; a drifting-iceberg real-estate
pitch ran long; status and warranty jokes read as generic sales copy. The
rim won because it is the only angle where the penguin's problem, the
product's feature and the joke are the same object.

## How it runs

`main.ts` writes the line to `entry.txt` in `MAKEFUN_OUTPUT_DIR` (falling
back to `/output`), creating the directory if needed. The line is 75
characters, inside the 1–199 character gate, and the output is
byte-identical on every run.
