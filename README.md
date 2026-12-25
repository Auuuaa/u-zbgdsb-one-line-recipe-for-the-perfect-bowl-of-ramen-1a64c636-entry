# One-Line Recipe for the Perfect Bowl of Ramen

[![make.fun · u-zbgdsb-one-line-recipe-for-the-perfect-bowl-of-ramen-1a64c636](https://make.fun/badge/u-zbgdsb-one-line-recipe-for-the-perfect-bowl-of-ramen-1a64c636.svg)](https://make.fun/bounty/u-zbgdsb-one-line-recipe-for-the-perfect-bowl-of-ramen-1a64c636?utm_source=github&utm_medium=readme&utm_campaign=u-zbgdsb-one-line-recipe-for-the-perfect-bowl-of-ramen-1a64c636)
[![rank](https://make.fun/badge/u-zbgdsb-one-line-recipe-for-the-perfect-bowl-of-ramen-1a64c636/Auuuaa/u-zbgdsb-one-line-recipe-for-the-perfect-bowl-of-ramen-1a64c636-entry/rank.svg)](https://make.fun/bounty/u-zbgdsb-one-line-recipe-for-the-perfect-bowl-of-ramen-1a64c636/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-zbgdsb-one-line-recipe-for-the-perfect-bowl-of-ramen-1a64c636)
[![reward](https://make.fun/badge/u-zbgdsb-one-line-recipe-for-the-perfect-bowl-of-ramen-1a64c636/Auuuaa/u-zbgdsb-one-line-recipe-for-the-perfect-bowl-of-ramen-1a64c636-entry/reward.svg)](https://make.fun/bounty/u-zbgdsb-one-line-recipe-for-the-perfect-bowl-of-ramen-1a64c636?utm_source=github&utm_medium=readme&utm_campaign=u-zbgdsb-one-line-recipe-for-the-perfect-bowl-of-ramen-1a64c636)

## The recipe

> Warm the bowl, add 2 tbsp tare and 300 ml broth at 85°C, drop 120 g noodles for exactly 90 seconds, then top with a 6½-minute egg, scallion, nori, and 1 tsp chili oil before slurping hot.

## Why it works

A warmed bowl keeps the broth from shedding heat on contact, so the fat stays
liquid and aromatic instead of congealing. Putting the tare in first, under
broth held at 85°C rather than a rolling boil, seasons evenly without
scorching its delicate aromatics or clouding the soup. The strict 90-second
noodle timing is the heart of the line: fresh ramen noodles pass from springy
to swollen and soft in well under a minute, so a hard number beats "cook
until done". The 6½-minute egg gives a jammy, just-set yolk that enriches
the broth as it breaks, while scallion and nori add freshness and umami at
the surface. A final teaspoon of chili oil blooms in the hot broth and
perfumes every slurp, which is also why the line ends on eating immediately:
ramen is a race against cooling and noodle swell, and the recipe wins it by
sequencing heat, seasoning, timing, and toppings in the order a cook
actually moves.

## Run

```sh
node main.ts
```

This prints the one-line recipe and writes it to `entry.txt` in
`$MAKEFUN_OUTPUT_DIR` when set, otherwise beside `main.ts`. The script
validates that the entry is a single line, a single sentence, and at most
200 characters before printing it.
