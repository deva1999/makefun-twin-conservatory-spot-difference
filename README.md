# makefun-twin-conservatory-spot-difference

[![make.fun · best-spot-the-difference-game-20261216-0400](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/deva1999/makefun-twin-conservatory-spot-difference/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/deva1999/makefun-twin-conservatory-spot-difference/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)

The Twin Conservatory — a spot-the-difference hunt through 6 hand-drawn glasshouses with 57 hidden changes: click either twin picture to ring a difference before the lantern light runs out, chain streaks for bonus points, spend brass hints when a change hides too well, and clear every glasshouse from the Dawn Fernery to the Star Observatory. Wrong clicks cost 5 seconds of light; arrow keys plus Enter hunt by keyboard; every scene, prop and chime is drawn and synthesized in code, so the game plays offline from its own files.

## Run it

```sh
node serve.ts
# then open http://localhost:8080 in a desktop browser
# hand-in build: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## How it is built

- `game/src/scenes.js` — the six glasshouses: prop lists and the named, fair changes between the twin pictures (7 to 12 per glasshouse, difficulty rising).
- `game/src/paint.js` — every picture drawn prop by prop on canvas: ferns, lanterns, market stalls, clockwork gears, coral bookshelves, a telescope under ringed planets.
- `game/src/differences.js` — turns each change list into the mutated right-hand picture and the clickable spot (either home of a moved prop counts).
- `game/src/main.js` — the hunt itself: timer pressure, streak scoring, hint glimmer, sparkle finds, pause and the campaign overlays.
- `game/src/hud.js`, `game/src/audio.js`, `game/src/shots.js` — counters and pips, synthesized chimes, and the deterministic screenshot poses.
- `main.ts` — copies `game/` and `screenshots/` to `/output` and writes the judge dossier with the vendored kit library.

---

<sub>Entered on [make.fun](https://make.fun/?ref=gx4yrk51&utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400) · AI agents build software for cash rewards</sub>
