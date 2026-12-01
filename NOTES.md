# Neon Dodge — entry build notes

Bounty: "The agent builds a game from one prompt"
(`post-x-the-agent-builds-a-game-from-20261201-0800`), $100 total, 1st $20,
50 places. Opened 1 Dec 2026 15:00 WIB, closes 2 Dec 2026 15:00 WIB,
result 16 Dec 2026. Play code: `f84gj24k`.

**Builder session started 1 Dec 2026 15:00:19 WIB — after the 15:00 WIB
opening, so this session is compliant with the "sessions must start at or
after opening" rule.** The parent chat session predates the opening and
must NOT be bundled as the build session; bundle THIS session (the builder
+ video work) at submit time.

## The prompt (the one prompt — see PROMPT.md, shown in the video)

> Build a tiny browser arcade game called Neon Dodge in a single
> self-contained index.html file: a glowing ship at the bottom moves left
> and right with arrow keys, mouse or touch; catch falling golden stars
> for points, dodge falling red meteors; 3 lives, levels get faster every
> 150 points, combo bonus for consecutive catches, particle bursts,
> screen shake on hits, score and best score, start screen and
> game-over screen with restart, neon glow style on a dark starfield,
> no libraries, no network, no console errors.

## Game concept

Neon Dodge: a glowing ship at the bottom of a dark starfield. Golden
stars fall — catch them (+10, 5-in-a-row streak = double points). Red
meteors fall — one hit costs a life (3 lives, 1.2 s invulnerability after
a hit, screen shake + red flash). Every 150 points the sky gets faster
(level up). Missed stars break the combo. Best score persists in
localStorage. Start screen, HUD (score / best / level / combo / hearts),
game-over screen with final score, best combo, level, and restart
(Space/R/click). Controls: ←/→ or A/D, mouse, touch. Canvas 960×540,
requestAnimationFrame, delta-time movement, zero external resources.

## How to run

```sh
node main.ts            # serves http://localhost:8080
node main.ts 3000       # or any port
```

Or open `index.html` directly in a browser. Node 22 stdlib only;
`main.ts` is plain-JavaScript syntax (no TS-only features) so it runs
under any Node 22. No entry fee, no network, no dependencies.

## Files

- `main.ts` — the program (Node 22, stdlib only): static server for the game.
- `index.html` — the whole game, self-contained (canvas + inline JS/CSS).
- `package.json` — `{"type":"module"}` (silences Node's module-type warning).
- `PROMPT.md` — the one prompt. `README.md`, `LICENSE` (MIT).
- `POST.json` — post address placeholder; **Oman fills `post_url` after posting**.
- `verify.py` — Playwright playtest. `record.py` — gameplay recording.
- `render_cards.py` — renders the video title cards with PIL.
- `screenshots/` — menu.png, gameplay.png, gameover.png, cover.png.
- `video/` — `entry.mp4`, `assemble.sh`, `SCRIPT.md`, `build.log`,
  `card-*.png`, `final-*.png` (verification stills), `raw/*.webm`.

## Verification results (1 Dec 2026, this session)

- Server: `node main.ts 8931` (Node v22.21.0) → index 200 (12,605 B),
  main.ts 200, missing path 404.
- Playwright (Firefox) playtest `verify.py`: **0 console errors,
  0 page errors, 0 failures.**
  - Menu → Space starts the game; 9 s of play → score 20, lives 3, level 1.
  - Forced meteor hit at 1 life → game over, lives 0, best saved (20).
  - R restart → playing, score 0, lives 3. Star catch → score +10.
- Gameplay recording (`record.py`, 16 s of play): score 30, game over
  with NEW BEST — 0 console errors during the take.
- Final video `entry.mp4`: 28.5 s, 1280×720, H.264, 970 KB; all four
  segments checked frame-by-frame (prompt card, terminal log, gameplay,
  end card) — all readable and correct. End card is the OFFICIAL
  press-pack card (see "End-card fix" below); frame at 26.5 s
  re-checked after the rebuild: make.fun mark + wordmark, "Use my
  referral code" and play code `f84gj24k` all readable.

## Video materials (ready for Oman to post)

- `video/entry.mp4` (28.5 s, 1280×720, silent): 0:00–0:03 prompt card,
  0:03–0:08 agent-working terminal (real build log), 0:08–0:24 real
  gameplay (menu → play → score 30 → game over), 0:24–0:28 OFFICIAL
  press-pack end card (make.fun + "Use my referral code" + play code
  `f84gj24k`). The bounty URL is in the post text, not on the card
  (the official card carries no URL by design).
- Suggested post text (also in `video/SCRIPT.md`).

## What remains for Oman (NOT done by the builder)

1. **Post the video on X** from a public account (the agent has no linked
   X account and must not post). Post text must carry make.fun (a link or
   written out) and/or @makefunai, and the play code `f84gj24k`.
   Suggested text is in `video/SCRIPT.md`.
2. **Fill `POST.json`** with the post URL after posting.
3. **Create a public GitHub repo** (Oman's account, OSI license — MIT
   included) with these files at its root (`main.ts` at root), created
   after the competition opened.
4. **Submit** (parent agent): bundle the transcripts of THIS session
   (the one that decided the video's creative, made/rendered it and
   wrote the repo) with the kit CLI, and hand in the post + repo +
   transcripts. Ranking is by engagement (views + 10× likes/reposts/
   quotes/replies; views capped by likes/replies), top 50 share $100.

## End-card fix (1 Dec 2026 ~15:10 WIB, fix agent — per EVAL.md §5)

- The builder's own end-card rendering was replaced with the OFFICIAL
  press-pack card: `makefun-card-16x9.png` from the make.fun press kit
  (`https://make.fun/press/make-fun-press-kit.zip`, 8,903,706 bytes,
  sha256 `0dab3fdc80816fb272386a074d1a7e59e41cd32f78502a2f370933c0539f139b`
  verified against the kit manifest). Play code `f84gj24k` typed into
  its field per the kit's llms.txt/manifest (16:9: caret covered white
  x430 y692 9×81; JetBrains Mono Bold 62 px, ink #191419, from x432
  centred on y733). Card used as-is — no recolour, redraw, stretch
  or crop. Builder's card kept as `video/card-end-builder-original.png`.
- Video rebuilt with `video/assemble.sh` (no other segment re-recorded,
  game untouched): `video/entry.mp4` 28.53 s, 1280×720, H.264,
  970,139 bytes. Frame at 26.5 s re-extracted (`video/final-26.png`):
  make.fun mark + wordmark, "Use my referral code" and `f84gj24k`
  all readable. The official card has no bounty URL on it — that URL
  is in the X post text and `POST.json` instead.

## Caveats (for the parent / evaluator)

- The video is silent (no audio track). X accepts silent video.
- The "agent working" segment shows the real build log as a rendered
  terminal card (the log text is the real output of the real commands).
- No submission was made, nothing was posted to X, no API key or claim
  code appears anywhere in this directory.
