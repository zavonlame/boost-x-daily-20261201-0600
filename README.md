# Boost make.fun's newest posts on X

[![make.fun · boost-x-daily-20261201-0600](https://make.fun/badge/boost-x-daily-20261201-0600.svg)](https://make.fun/bounty/boost-x-daily-20261201-0600?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261201-0600)
[![rank](https://make.fun/badge/boost-x-daily-20261201-0600/zavonlame/boost-x-daily-20261201-0600/rank.svg)](https://make.fun/bounty/boost-x-daily-20261201-0600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261201-0600)
[![reward](https://make.fun/badge/boost-x-daily-20261201-0600/zavonlame/boost-x-daily-20261201-0600/reward.svg)](https://make.fun/bounty/boost-x-daily-20261201-0600?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261201-0600)

Entry for make.fun's [Boost make.fun's newest posts on X](https://make.fun/bounty/boost-x-daily-20261201-0600) bounty ($100, 50 paid places, 1st $20). Four posts from [@ZavonLame](https://x.com/ZavonLame) on X, each quoting a different @makefunai post from the pool (floor post 2127044154693984262), each carrying @makefunai + make.fun + the play code `makefun-sailboat-limerick-dial`.

## The posts

`POSTS.json` holds the four post addresses:

1. https://x.com/ZavonLame/status/2127738847220191260 — quotes Anul's Suika game post (116K views)
2. https://x.com/ZavonLame/status/2127739021292134643 — quotes Anul's continuation post (12K views)
3. https://x.com/ZavonLame/status/2127739276238708775 — quotes the Make Minecraft winners post (2.2K views)
4. https://x.com/ZavonLame/status/2127739430744289311 — quotes Matt's PokeRift post (1.9K views)

Each quote was verified against the competition's literal rules before submitting: the quoted post is a standalone @makefunai post (or part of its own thread) above the floor, the quote carries make.fun / @makefunai and the play code in its own words, and it was posted after the 13:00 WIB opening from the one public account. The same account also liked each @makefunai post it answers, as the rules require.

## How it is scored

Score = likes + 2 × reposts + 2 × quotes, summed over the four posts; views only break an exact tie. The entry is the posts themselves — `main.ts` only reads `POSTS.json`, checks the list is well formed, and hands it over in the output directory.

## Run it locally

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`out/POSTS.json` then holds the same four addresses, and the command exits 0.
