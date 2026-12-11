[![Boost make.fun's newest posts on X](https://make.fun/badge/boost-x-daily-20261211-2000.svg)](https://make.fun/bounty/boost-x-daily-20261211-2000)
[![Rank](https://make.fun/badge/boost-x-daily-20261211-2000/adzinsyariif/boost-x-1211/rank.svg)](https://make.fun/bounty/boost-x-daily-20261211-2000)
[![Reward](https://make.fun/badge/boost-x-daily-20261211-2000/adzinsyariif/boost-x-1211/reward.svg)](https://make.fun/bounty/boost-x-daily-20261211-2000)

# Boost-X 1211: four quote posts

Entry for [Boost make.fun's newest posts on X](https://make.fun/bounty/boost-x-daily-20261211-2000) — $100 shared across the top 50 entries, scored on the reposts, quotes and likes the entry's own posts draw.

Four quote posts from [@adzinsyariif](https://x.com/adzinsyariif), each answering a different post from [@makefunai](https://x.com/makefunai), each in its own words and carrying @makefunai plus a play code. The posts are listed in [POSTS.json](POSTS.json); `main.ts` carries that list into the grader's output directory and does nothing else.

## Run

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
```

It reads `POSTS.json` from its own folder, checks the list holds one to four X status addresses, and writes the same bytes to `$MAKEFUN_OUTPUT_DIR/POSTS.json` (default `/output`). Standard library only, no network, exit code 0.
