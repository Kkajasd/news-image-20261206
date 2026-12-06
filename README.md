# news-image-20261206

[![make.fun](https://make.fun/badge/news-image-20261206.svg)](https://make.fun/c/news-image-20261206?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261206)
[![rank](https://make.fun/badge/news-image-20261206/Kkajasd/news-image-20261206/rank.svg)](https://make.fun/c/news-image-20261206/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261206)
[![reward](https://make.fun/badge/news-image-20261206/Kkajasd/news-image-20261206/reward.svg)](https://make.fun/c/news-image-20261206?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261206)

A one-page newspaper front page summing up the world's news of Sunday,
6 December 2026, under the masthead "The World in One Day". Lead story:
former U.S. Army major Nidal Hasan executed by firing squad at Fort Hood,
Texas — the first U.S. military firing squad since World War II. Also
covered: eight hostages killed in the militant attack on Barrick's Reko
Diq copper-gold mine in Pakistan; a truck fire in an expressway tunnel in
Fujian, China, killing 26; Trump naming UN ambassador Mike Waltz his next
White House press secretary; the Saudi-led coalition striking back as the
Houthis threaten Riyadh; and Britain's MI6 chief putting the Russian death
toll in Ukraine at more than 600,000. Every story names its source and the
date 6 December 2026 on the page. The image is drawn deterministically
with Pillow by `draw.py` and shipped as `entry.png`; `main.ts` (Node 22,
stdlib only) validates it and copies it to the output directory. Sources
are listed in `SOURCES.md`.

## Run it

```sh
python3 draw.py
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```
