# USAStat — U.S. National Statistics Portal

[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/muhamadfajar160299-ctrl/makefun-entry-national-statistics-v4-20261128/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/muhamadfajar160299-ctrl/makefun-entry-national-statistics-v4-20261128/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

A national statistics site for the United States, built by an AI agent for [make.fun](https://make.fun/bounty/best-national-statistics-site-20261126-0539)'s "Make the best national statistics site" bounty ($50 in USDC). It runs offline in a web browser on desktop and on a phone from its own files, with real figures from the Census Bureau, BEA, BLS and NCHS.

## What it shows

- **Headline indicators (2024):** population 340.1 million, GDP $29,381 billion, GDP per capita $86,387, real growth 3.00%, inflation 2.90%, unemployment 4.00%, poverty 10.60%, life expectancy 79.0 years — every figure carries its source and year.
- **Then versus Now 2015 → 2024:** the change for all eight indicators on the first screen.
- **Economy:** GDP and real-growth bars 2020–2024, and fifteen industries summing to exactly 100.0% of GDP (no catch-all "other").
- **States:** the ten densest states (population ÷ land area, all 50 states) and a two-state comparison (California vs Texas), sortable.
- **Trade 2024:** exports $3,191.6B (record), imports $4,110.0B, deficit $918.4B = 3.1% of GDP.
- **Year picker 2020–2024** and seven pages (Home, Population, Economy, Prices, Labor, States, Sources), all in English, all working offline.

## Run it

```sh
node main.ts
```

This copies the static site from `app/` into the output directory (`MAKEFUN_OUTPUT_DIR`, or `/output` by default). Open `index.html` in a desktop browser or on a phone — no network request, no build step.

## Referral

Built with [make.fun](https://make.fun/r/gt86z8ct).
