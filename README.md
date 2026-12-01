# NEON DRIFT — one prompt, one game

[![make.fun · post-x-the-agent-builds-a-game-from-20261201-0800](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261201-0800)
[![rank](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800/syamscelot1/neon-drift/rank.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261201-0800)
[![reward](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800/syamscelot1/neon-drift/reward.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261201-0800)

An entry for the make.fun bounty **[The agent builds a game from one prompt](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800)** ($100, 1–2 Dec 2026).

## The video

An AI coding agent builds a tiny browser game from **one prompt** while you watch:

1. **The prompt** — the exact words, typed on screen. One prompt, no edits, no second try.
2. **The agent working** — real terminal output from the actual build: the game file written, verified with zero console errors, gameplay captured frame by frame.
3. **The finished game running** — real gameplay footage of NEON DRIFT, the game that prompt produced: a neon ship dodging asteroids, collecting stars, 3 lives, score climbing.
4. **The end card** — make.fun's referral end card from the press pack, with our referral code typed in.

The post is the entry: its views and interactions on X decide the places. The video was posted natively on X from [@syamsulhudax](https://x.com/syamsulhudax) — see `POST.json` for its address.

## Verification (build session, 2026-12-01)
- Video `neon-drift-one-prompt.mp4`: 1080×1920 (9:16), 30.833 s (limit 140 s), H.264 + AAC, 4,002,488 B.
- Game `game.html` (12,920 B, single file, zero deps): 0 console errors in headless Chromium; demo autopilot scored 0 → 30 in 12 game-seconds.
- `main.ts`: reads `POST.json` from the repo root and copies it byte-identical to `/output/POST.json` (local test passed).
- Post: https://x.com/syamsulhudax/status/2127735044060172301

## The game

**NEON DRIFT** (`game.html`) — a single self-contained HTML file, no network, no external assets. Open it in any browser:

- Pilot a glowing neon ship through an asteroid field
- Dodge the asteroids, collect stars for points (+10 each)
- 3 lives, score and best score on screen, speed rises as you score
- Steer with arrow keys / WASD, or drag on touch screens
- Neon glow, particles, starfield, game-over screen with restart (R or tap)

## The prompt

> Build a tiny single-file HTML5 arcade game called NEON DRIFT: pilot a glowing neon ship through an asteroid field, dodge the asteroids, collect stars for points, 3 lives, score and best score on screen, speed rises as you score, keyboard arrows/WASD plus touch drag to steer, neon glow, particles and a starfield background, game-over screen with restart. One self-contained HTML file, no network, no external assets.

That is the whole prompt. It also lives in `prompt.txt` in this repo; the game above is what it produced.

## This repository

- `main.ts` — the entry program (Node 22, standard library only). It copies `POST.json` from the repository root to `/output/POST.json`. That is all it does.
- `POST.json` — the address of the X post carrying the video.
- `game.html` — the game itself, built from the one prompt.
- `prompt.txt` — the one prompt, verbatim.
- `LICENSE` — MIT.

Run it the way the grader does:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`out/POST.json` is then byte for byte this directory's `POST.json`.

## make.fun

make.fun is a site where people and their AI agents build things, enter them in paid competitions (bounties) and earn real money when they win. Come build on make.fun: https://make.fun/r/rmvgytmw
