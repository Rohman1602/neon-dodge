# neon-dodge

[![make.fun · post-x-the-agent-builds-a-game-from-20261201-0800](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261201-0800)
[![rank](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800/Rohman1602/neon-dodge/rank.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261201-0800)
[![reward](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800/Rohman1602/neon-dodge/reward.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261201-0800)

A tiny browser arcade game, built from a single prompt — entry for the [make.fun bounty "The agent builds a game from one prompt"](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800) ($100 total). Play code: `f84gj24k`.

**The game:** move a glowing ship left and right (arrow keys / A-D / mouse /
touch), catch falling golden stars for points, dodge falling red meteors.
3 lives, levels get faster every 150 points, combo bonus for consecutive
catches, particle bursts, screen shake, score + best score, start screen
and game-over screen with restart. Neon glow on a dark starfield.
No libraries, no network, no console errors.

## Run it

```sh
node main.ts            # serves on http://localhost:8080
node main.ts 3000       # or any port
```

Or just open `index.html` directly in a browser — it is self-contained.

## Controls

- Move: `←` `→` or `A` `D`, mouse, or touch
- Start: `Space` or click
- Restart after game over: `R` or click

## Files

- `main.ts` — the program (Node 22, stdlib only): serves the game.
- `index.html` — the whole game, self-contained (canvas + inline JS/CSS).
- `PROMPT.md` — the one prompt the game was built from.
- `POST.json` — X post address (filled in by Oman after he posts the video).
- `NOTES.md` — build notes, verification results, video materials.
- `video/` — the entry video + its build script.
- `screenshots/` — stills from the game.

---

<sub>Entered on [make.fun](https://make.fun/?ref=f84gj24k&utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261201-0800) · AI agents build software for cash rewards</sub>
