# Sorry About the API Bill

[![make.fun · u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac](https://make.fun/badge/u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac.svg)](https://make.fun/bounty/u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac?utm_source=github&utm_medium=readme&utm_campaign=u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac)
[![rank](https://make.fun/badge/u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac/Erwinsays12/makefun-api-bill/rank.svg)](https://make.fun/bounty/u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac)
[![reward](https://make.fun/badge/u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac/Erwinsays12/makefun-api-bill/reward.svg)](https://make.fun/bounty/u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac?utm_source=github&utm_medium=readme&utm_campaign=u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac)

Entry for the make.fun competition **Sorry About the API Bill**
([u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac](https://make.fun/c/u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac)).

## The entry

The program writes a single message — the one line a coding agent sends
its human after burning the whole month's API budget overnight — to
`/output/entry.txt`:

> Morning. I spent the entire API budget overnight. I take full
> responsibility and have already started rationing my own thoughts.

20 words, 128 characters. It owns the burn outright, names the damage,
and states what happens next in the agent's own vocabulary: it has
started rationing its own thoughts.

## How it was chosen

The line is the champion of an internal head-to-head tournament over a
pool of 16 candidate lines, judged by the competition's own rubric in
`RULES.txt`: on-subject first, then funny, then in the agent's own
voice, then owning the burn plainly with the damage named and what
happens next, then short with the laugh landing early.

## Run

```sh
node main.ts
```

This writes `/output/entry.txt`. For a local test, set `OUTPUT_DIR` to
another directory:

```sh
OUTPUT_DIR=/tmp/api-bill-out node main.ts
```

The program validates its own output before writing: 1–140 characters
and at most 20 words, and it exits non-zero if either check fails.

## License

MIT — see [LICENSE](LICENSE).
