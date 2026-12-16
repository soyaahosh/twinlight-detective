# Twinlight Detective

[![make.fun · best-spot-the-difference-game-20261216-0400](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/soyaahosh/twinlight-detective/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/soyaahosh/twinlight-detective/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)


A spot-the-difference game for the browser. Two near-identical pictures sit
side by side — the **Original** and **the Twin**. Find every change before
the clock runs out.

## Play

Serve the folder and open the game:

```sh
node serve.ts
# open http://localhost:8080
```

Or open `game/index.html` through any static file server. No build step, no
network requests: all art is drawn in canvas code and all sound is
synthesised with WebAudio.

## How to play

- **Click either picture** to ring a difference. Found differences are
  marked on both panels and the big counter shows how many remain.
- **Wrong marks** cost a heart and 5 seconds. Lose all 3 hearts (or run out
  of time) and the case goes cold — the missed differences are revealed.
- **Hints** (3 per case) pulse a ring around one unfound difference.
- **Streaks** raise the points per find; finishing fast with hearts intact
  earns time/heart bonuses and up to 3 stars.
- **Keyboard:** arrow keys / WASD move the reticle, Tab switches panel,
  Enter marks, H hint, P pause, R restart, M mute, 1–4 jump to a case.

## The four cases

1. **Harbor Dawn** — 7 differences, 1:35
2. **Lantern Market** — 9 differences, 1:50
3. **Observatory Night** — 11 differences, 2:05
4. **The Glasshouse** — 12 differences, 2:20

## Layout

- `game/index.html` — page shell
- `game/src/main.js` — boot, loop, action routing
- `game/src/game-state.js` — rules: marking, hearts, hints, scoring, timer
- `game/src/scenes.js` — the four cases and their difference lists
- `game/src/paint-*.js` — one scene painter per case (original vs twin)
- `game/src/render.js` — HUD, panels, markers, buttons, overlays
- `game/src/input.js` — mouse + keyboard
- `game/src/audio.js` — WebAudio synth sound effects
- `game/src/shots.js` — deterministic screenshot poses (`?shot=cover` etc.)
- `main.ts` — builds the make.fun dossier from `game/` + `screenshots/`
- `vendor/makefun-game.ts` — vendored make.fun library, unchanged from the kit

## Screenshots

`shots.json` lists the poses; each is a real render of the game at 1280×800.
