# Neon Dodge — the agent builds a game from one prompt

A tiny browser arcade game, built from a single prompt (see `PROMPT.md`).

**The game:** move a glowing ship left and right (arrow keys / A-D / mouse /
touch), catch falling golden stars for points, dodge falling red meteors.
3 lives, levels get faster every 150 points, combo bonus for consecutive
catches, particle bursts, screen shake, score + best score, start screen
and game-over screen with restart. Neon glow on a dark starfield.
No libraries, no network, no console errors.

**Entry:** make.fun bounty "The agent builds a game from one prompt"
(`post-x-the-agent-builds-a-game-from-20261201-0800`), $100 total.
Play code: `f84gj24k`.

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
