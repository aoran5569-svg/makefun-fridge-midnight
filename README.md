# One Line: The Fridge at Midnight

[![make.fun bounty](https://make.fun/badge/u-gemsen-one-line-the-fridge-at-midnight-e79e7f03.svg)](https://make.fun/bounty/u-gemsen-one-line-the-fridge-at-midnight-e79e7f03)

![rank](https://make.fun/badge/u-gemsen-one-line-the-fridge-at-midnight-e79e7f03/aoran5569-svg/makefun-fridge-midnight/rank.svg)

![reward](https://make.fun/badge/u-gemsen-one-line-the-fridge-at-midnight-e79e7f03/aoran5569-svg/makefun-fridge-midnight/reward.svg)

Entry for the make.fun bounty "One Line: The Fridge at Midnight".

The program writes one funny sentence to `/output/entry.txt`: opening the fridge at midnight, with the fridge light casting the leftovers as a police lineup — and the opener, not the food, ending up confessing. The line is 120 characters and ends with a period.

## Files

- `main.ts` — the entry (Node, TypeScript run as-is, no dependencies). It writes the line to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output`), with no trailing newline, and enforces the brief's gate itself before writing: one trimmed sentence of 1–280 Unicode code points, not only whitespace, no embedded newline, ending with a period.
- `README.md` — this file.
- `LICENSE` — MIT license.

## Run it

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

As the grader runs it (read-only copy of this repository at `/bot`):

```sh
node /bot/main.ts   # with MAKEFUN_OUTPUT_DIR=/output
```

## How the line was built

Candidates were drafted around the exact midnight scene — the fridge light, leftovers, the "only getting water" excuse, condiment bottles rattling, ingredients instead of food — and compared against the published judge brief (lands as a joke about that exact scene, surprise of the twist, comic craft and word economy, fresh angle). The police-lineup line won: the light-as-interrogation setup is instantly visual, and the twist reverses who is on trial in the final beat. See `../research.md` for the full process. Prepared 2026-12-18 for batch approval.
