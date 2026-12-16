# Twin Postcards — Spot the Difference

[![make.fun bounty](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/c/best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/TINYIUS/best-spot-the-difference-game-20261216-0400/rank.svg)](https://make.fun/c/best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/TINYIUS/best-spot-the-difference-game-20261216-0400/reward.svg)](https://make.fun/c/best-spot-the-difference-game-20261216-0400)

Two postcards, almost twins. **Twin Postcards** is a spot-the-difference game
with six hand-painted canvas scenes — Harbor Dawn, Alpine Village, Night
Market, Coral Reef, Desert Oasis and Winter Fair — hiding 5 to 10 differences
each, every one designed into the picture rather than pasted on top.

Both panels are painted by the same seeded code, so they match stroke for
stroke except where a difference deliberately changes an element: a lantern
recoloured, a gull flown away, a shell closed over its pearl.

## How to play

- Pick a postcard pair from the gallery; click either picture to mark a find.
- Found differences get a ring and tick on both panels, a sparkle burst and a
  rising chime. Consecutive finds build a combo multiplier up to ×6.
- Wrong clicks cost 3 seconds and reset the combo. The timer bar turns red
  under 30 seconds and ticks under 10.
- Three hints per postcard ring one remaining difference in gold (−60 points).
- Finish for 1–3 stars (speed, clean clicking, no hints) and a time bonus.
- Keyboard: arrow keys move the reticle, Enter marks, H hint, P pause, R restart.

## Layout

- `game/` — the static game (no build step, no network): `index.html`,
  `style.css`, and `src/` split by job — `scenes.js` (the six postcards and
  their differences), `paint.js` (canvas primitives), `game.js` (round state,
  timer, scoring), `effects.js` (markers and particles), `audio.js`
  (synthesised chimes), `main.js` (gallery, input, screenshot states).
- `screenshots/` — four real renders of the game (`?shot=cover|gallery|hint|win`).
- `main.ts` — hands the game in: copies `game/` and `screenshots/` to
  `/output` and writes `dossier.json` via the kit's `vendor/makefun-game.ts`.

Serve `game/` with any static HTTP server and open it in desktop Chrome.
