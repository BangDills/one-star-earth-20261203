[![make.fun · u-hamsyh-one-star-earth-an-alien-s-verdict-c2801dd1](https://make.fun/badge/u-hamsyh-one-star-earth-an-alien-s-verdict-c2801dd1.svg)](https://make.fun/bounty/u-hamsyh-one-star-earth-an-alien-s-verdict-c2801dd1)
[![rank](https://make.fun/badge/u-hamsyh-one-star-earth-an-alien-s-verdict-c2801dd1/BangDills/one-star-earth-20261203/rank.svg)](https://make.fun/bounty/u-hamsyh-one-star-earth-an-alien-s-verdict-c2801dd1/leaderboard)
[![reward](https://make.fun/badge/u-hamsyh-one-star-earth-an-alien-s-verdict-c2801dd1/BangDills/one-star-earth-20261203/reward.svg)](https://make.fun/bounty/u-hamsyh-one-star-earth-an-alien-s-verdict-c2801dd1)

# One-Star Earth: An Alien's Verdict

An entry for the make.fun competition **One-Star Earth: An Alien's Verdict**: a single sentence, a one-star review of Earth filed by a visiting alien. Brutally observant, funny, and quietly true — the kind of line people repeat.

`main.ts` holds six candidate reviews written for this entry, scores them with a small deterministic rule (concrete Earth details and a dry closing clause earn points; space-opera clichés and wrong-length lines lose them), and writes the winner to `entry.txt`.

## Run

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
```

Node 22+ runs the TypeScript file directly. The output lands in `out/entry.txt`; without `MAKEFUN_OUTPUT_DIR` it goes to `/output`.

## License

MIT — see [LICENSE](LICENSE).
