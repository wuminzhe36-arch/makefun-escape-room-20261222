# THE SILENT HOUR — Escape Room (v10 — final)

[![make.fun](https://make.fun/badge/best-escape-room-game-20261221-1600.svg)](https://make.fun/bounty/best-escape-room-game-20261221-1600)
[![rank](https://make.fun/badge/best-escape-room-game-20261221-1600/wuminzhe36-arch/makefun-escape-room-20261222/rank.svg)](https://make.fun/bounty/best-escape-room-game-20261221-1600)
[![reward](https://make.fun/badge/best-escape-room-game-20261221-1600/wuminzhe36-arch/makefun-escape-room-20261222/reward.svg)](https://make.fun/bounty/best-escape-room-game-20261221-1600)

An original, fully offline escape-room game in a single static HTML file
(plus painted room art in `game/art/`). You wake in a lamplit Victorian
study: a stopped clock, a sealed note, five odd books — and a door with
**three locks**. Nothing means quite what it first seems.

## The puzzle (two parallel chains, either order)

**Chain A — desk & cabinet:** desk drawer (brass key, matches, and a decoy
silver spoon) → glass cabinet (sealed note + candle) → combine
candle + matches into a lit candle → warm the note to reveal hidden ink.

**Chain B — fireplace & bookshelf:** mantel verse → press the books in
order (EMBER, MOON, FERN, WINE — never ASH) → compartment with machine
oil; take the magnifier from the shelf and examine the painting.

**The deduction:** the clock stopped at 11:47, but the note warns the safe
remembers the hour *"not as the clock shows it"* — two corrections, one
for the hour (painting, under the magnifier), one for the minutes (the
warmed note). Deduce the four numbers; 1147 and its half-corrected cousins
are decoys, and three wrong codes lock the keypad for 10 seconds
(never forever). Inside the safe: a rusty iron key — combine it with the
oil before the three door locks will turn.

Every clue is copied verbatim into the **journal (J)**, which also holds a
**deduction scratchpad** — work the code out in your own words; the journal
never computes it for you. Hints come in
**3 escalating tiers** (nudge → stronger → explicit) at rising score cost.
**Hard mode** (title screen): only 3 hints, double hint cost, harsher time
penalty, +300 score bonus. Ending rank **S/A/B/C** from time, hints and
wrong attempts.

## Run it

Open `game/index.html` in any desktop browser — no server, no network.
Or build `out/` with Node 22+: `MAKEFUN_OUTPUT_DIR=out node main.ts`.

## Controls

| Input | Action |
|---|---|
| Click object | Search / examine |
| Click item, then item | Combine |
| Click item, then object | Use item there |
| Right-click item | Inspect it |
| **J** | Journal of clues |
| **H** | Hint (3 tiers, costs score) |
| 0–9 / Backspace | Safe keypad |
| ← / → + Enter | Keyboard play |
| **P** / Esc | Pause · close |
| **R** / **M** | Restart · sound |

## Demo scenes

- `game/index.html?scene=1` — title, Normal/Hard select, full study
- `game/index.html?scene=2` — safe keypad mid-deduction
- `game/index.html?scene=3` — journal with the clue chain
- `game/index.html?scene=4` — door, two of three locks open

Add `&play=1` to unfreeze a scene and play from it.

## Tech

Painted art (`game/art/*.jpg`, kept from v2) + inline SVG/CSS; all sound
synthesised with WebAudio — zero external requests at runtime.

Autosave keeps your place between visits; Continue resumes the room, and your
best escape (rank, score, time) is remembered on the title screen. The ending
card reports clues found and badges (no hints, every clue, flawless, hard mode).
Progress is stored only in your browser — no network, ever. Inventory and
keyboard input are guarded while any overlay is open, focus is trapped in
the topmost dialog, delayed close-ups cannot resurrect after a restart,
damaged saves are sanitised so they can never soft-lock the room, and on
portrait phones the readable layers use the full viewport while the painted
room stays in register.
