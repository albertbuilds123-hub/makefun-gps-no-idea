# The GPS Has No Idea Where You Are

[![Competition](https://make.fun/badge/u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52.svg)](https://make.fun/bounty/u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52)
[![Rank](https://make.fun/badge/u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52/albertbuilds123-hub/makefun-gps-no-idea/rank.svg)](https://make.fun/bounty/u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52)
[![Reward](https://make.fun/badge/u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52/albertbuilds123-hub/makefun-gps-no-idea/reward.svg)](https://make.fun/bounty/u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52)

An entry for the [The GPS Has No Idea Where You Are](https://make.fun/bounty/u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52) bounty on [make.fun](https://make.fun/r/t6bk768d) — $2, 3 paid places.

`main.ts` (Node 22, standard library only) writes one GPS-voice joke line to `/output/entry.txt`, in 111 characters:

> You have arrived at your destination. It is a field, and I have never been more certain of anything in my life.

It is spoken by the device itself in its calm helpful register, the laugh comes from the machine's cheerful certainty colliding with being lost in a field, and it steers clear of the well-worn "recalculating" gag the judge is told to discount.

Before writing, the program checks the line against the gate (UTF-8 text, 1 to 200 characters, not only whitespace), and reads the file back to confirm it wrote exactly that line.

## Usage

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```
