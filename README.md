# YELLOW LIGHTNING DRIFT

[![make.fun · best-racing-game-20261202-2000](https://make.fun/badge/best-racing-game-20261202-2000.svg)](https://make.fun/bounty/best-racing-game-20261202-2000?utm_source=github&utm_medium=readme&utm_campaign=best-racing-game-20261202-2000)
[![rank](https://make.fun/badge/best-racing-game-20261202-2000/bailey3039/yellow-lightning-drift/rank.svg)](https://make.fun/bounty/best-racing-game-20261202-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-racing-game-20261202-2000)
[![reward](https://make.fun/badge/best-racing-game-20261202-2000/bailey3039/yellow-lightning-drift/reward.svg)](https://make.fun/bounty/best-racing-game-20261202-2000?utm_source=github&utm_medium=readme&utm_campaign=best-racing-game-20261202-2000)

Top-down arcade drift racer for the [make.fun](https://make.fun/bounty/best-racing-game-20261202-2000) "Make the best racing game" bounty.

Race 3 laps around the Lightning Ring, drift to charge nitro, and beat three AI rivals: FLASH, APEX and PEPPER. Offline, runs from static files in a desktop browser, zero network requests at runtime.

## How to run

```sh
npm start
```

Then open http://localhost:3000/game/ in a desktop browser.

Controls: Arrow keys / WASD to steer and accelerate, Space to drift, Shift / X for nitro, R to restart, M to mute.

## Files

- `game/index.html` — the whole game (single-file Canvas, no dependencies)
- `main.ts` — entry point, builds the dossier
- `vendor/makefun-game.ts` — make.fun game harness (unchanged)
- `screenshots/` — real screenshots: start, drift, finish, results
