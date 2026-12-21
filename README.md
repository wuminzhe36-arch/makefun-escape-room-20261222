# makefun-escape-room-20261222

[![make.fun · best-escape-room-game-20261221-1600](https://make.fun/badge/best-escape-room-game-20261221-1600.svg)](https://make.fun/bounty/best-escape-room-game-20261221-1600?utm_source=github&utm_medium=readme&utm_campaign=best-escape-room-game-20261221-1600&ref=dcsr69pc)
[![rank](https://make.fun/badge/best-escape-room-game-20261221-1600/wuminzhe36-arch/makefun-escape-room-20261222/rank.svg)](https://make.fun/bounty/best-escape-room-game-20261221-1600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-escape-room-game-20261221-1600&ref=dcsr69pc)
[![reward](https://make.fun/badge/best-escape-room-game-20261221-1600/wuminzhe36-arch/makefun-escape-room-20261222/reward.svg)](https://make.fun/bounty/best-escape-room-game-20261221-1600?utm_source=github&utm_medium=readme&utm_campaign=best-escape-room-game-20261221-1600&ref=dcsr69pc)

# THE SILENT HOUR — Escape Room

An original, fully offline escape-room game in a single static HTML file.
You wake in a lamplit Victorian study: moonlight at the window, a fire in
the grate, a grandfather clock that stopped at **11:47** — and a door with
**three locks**. Everything you need is hidden in plain sight.

## The puzzle chain

1. Search the **desk drawer** — a small brass key.
2. Unlock the **glass cabinet** under the bookshelf — a sealed note.
3. Read the note: the safe remembers *the hour this house fell silent*.
   The painting **“The Silent Hour”** and the stopped clock tell you when.
4. Enter the four-number code on the **safe keypad** — a heavy iron key.
5. Turn the iron key in all **three door locks** and escape into the dawn.

Along the way: examine the window, books, fireplace, armchair, rug (and the
cat), and fern. Hints are there if you want them — each one costs score.

## Run it

Option A — just open the game:

```
game/index.html
```

in any desktop browser. No server, no network, no external assets.

Option B — build `out/` with Node 22+:

```
MAKEFUN_OUTPUT_DIR=out node main.ts
```

This copies `game/` and `screenshots/` to `out/` and writes
`out/dossier.json`. Or serve locally with `node serve.ts`
(http://localhost:8080).

## Controls

| Input | Action |
|---|---|
| Mouse click | Search objects, use inventory, press the keypad |
| ← / → (or Tab) + Enter | Keyboard play: move between objects, examine |
| 0–9 / Backspace | Type the safe code when the keypad is open |
| **H** | Hint (costs score) |
| **P** / Esc | Pause · close a close-up |
| **R** | Restart |
| **M** | Sound on / off |

## Objective & scoring

Escape as fast as you can. Score starts at 1500, ticking down with time and
each hint; finish with a 1–3 star rating. The HUD shows your current
objective, a six-step progress trail, elapsed time and your inventory bar.

## Demo scenes

Deterministic views for screenshots (real game render, timer frozen):

- `game/index.html?scene=1` — title over the full study: window, bookshelf,
  painting, fireplace, clock, safe, triple-locked door, desk, rug, inventory
- `game/index.html?scene=2` — safe keypad close-up, code half-entered,
  brass key + note in the inventory
- `game/index.html?scene=3` — glass cabinet open, sealed-note clue revealed
- `game/index.html?scene=4` — door close-up, all three locks open, iron key
  in inventory, ready to escape

Add `&play=1` to unfreeze a scene and play from it.

## Tech

Hand-illustrated room in inline SVG + CSS: layered gradients, damask
wallpaper, stone fireplace with animated flames, moonlight shaft, lamp and
fire glow, dust motes, procedural book spines and parquet. All sound is
synthesised with WebAudio (fireplace crackle, keypad, locks, win chime) —
zero external requests at runtime. `main.ts` uses only
`node:fs`/`node:path`/`node:url`.
