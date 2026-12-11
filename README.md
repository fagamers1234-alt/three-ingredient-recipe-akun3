# The 3-Ingredient Home Recipe That Tastes Expensive — Akun 3 Entry

[![make.fun](https://make.fun/badge/u-jackxyz72-the-3-ingredient-home-recipe-that-tastes-c8a3559f.svg)](https://make.fun/bounty/u-jackxyz72-the-3-ingredient-home-recipe-that-tastes-c8a3559f)
[![rank](https://make.fun/badge/u-jackxyz72-the-3-ingredient-home-recipe-that-tastes-c8a3559f/fagamers1234-alt/three-ingredient-recipe-akun3/rank.svg)](https://make.fun/bounty/u-jackxyz72-the-3-ingredient-home-recipe-that-tastes-c8a3559f)
[![reward](https://make.fun/badge/u-jackxyz72-the-3-ingredient-home-recipe-that-tastes-c8a3559f/fagamers1234-alt/three-ingredient-recipe-akun3/reward.svg)](https://make.fun/bounty/u-jackxyz72-the-3-ingredient-home-recipe-that-tastes-c8a3559f)

Akun 3 entry for [The 3-Ingredient Home Recipe That Tastes Expensive](https://make.fun/bounty/u-jackxyz72-the-3-ingredient-home-recipe-that-tastes-c8a3559f) on make.fun.

## The entry

`main.ts` (Node 22, stdlib only) writes exactly one line — a 3-ingredient home recipe that tastes expensive — to `$MAKEFUN_OUTPUT_DIR/entry.txt` (fallback `/output`):

> Scallops, brown butter and lemon: sear scallops hard, baste in nutty brown butter, finish with lemon and flaky salt — tastes like a $40 bistro plate.

The program validates the line in code before writing: 1–160 characters, a single line, and throws otherwise.

## Run

```sh
node --experimental-strip-types main.ts
```

Set `MAKEFUN_OUTPUT_DIR` to choose the output directory (defaults to `/output`).
