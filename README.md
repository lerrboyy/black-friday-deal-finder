# VERDICT — Black Friday Real-Deal Finder 2026

[![Competition](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/c/black-friday-deal-finder-01)
[![Rank](https://make.fun/badge/black-friday-deal-finder-01/lerrboyy/black-friday-deal-finder/rank.svg)](https://make.fun/c/black-friday-deal-finder-01)
[![Reward](https://make.fun/badge/black-friday-deal-finder-01/lerrboyy/black-friday-deal-finder/reward.svg)](https://make.fun/c/black-friday-deal-finder-01)

**Is it really a deal?** A static Black Friday and Cyber Monday deal finder
with 26 real deals, each price-checked on 27 Nov 2026, each carrying an
honest verdict — REAL DEAL, SOLID SAVING, WORTH A LOOK, or ROUTINE SALE —
with the sale price, the usual price, the dollars saved, the source that
showed the price, and a link to the product at its store. Built for the
make.fun bounty "Build the best real Black Friday deal finder".

## What it does

- 26 real deals across 7 categories (Headphones & Audio, Laptops & Tablets,
  TVs, Phones & Wearables, Smart Home, Vacuums, Home & Kitchen) at 3 stores
  (Amazon, Best Buy, Walmart) — 15 of them REAL DEAL verdicts, $6,921.03 of
  total savings on the page.
- Search as you type, category chips, store filter, minimum-discount filter,
  sort by biggest % off / biggest $ saving / lowest price / name, and a
  "Real deals only" toggle — all running in the browser from local files,
  no network request.
- A verdict on every deal, computed from the discount alone and explained in
  one line, with a meter showing where the discount sits.
- A top-picks strip with the 5 strongest verdicts, a deal detail view with a
  price breakdown and "why this verdict" reasoning, related deals in the same
  category, and a live countdown to the end of Cyber Monday.
- A methodology section naming how every price was checked, and the honest
  note that prices move hourly — confirm the live price before you pay.

## How the prices were checked

On 27 Nov 2026 the maker read each deal in a published Black Friday 2026
roundup or a retailer's own announcement (sources named on every card:
9to5Toys, Tom's Guide, DurostechX, AppleScoop, SVR Deals, and others) and
kept only deals where both a sale price and a usual price were shown.
Nothing here was invented. Store links go to that store's listing for the
exact product.

## Run it

No build step. Serve `app/` with any static server and open `index.html`:

```sh
node serve.ts
# app/ is on http://localhost:8080
```

Or open `app/index.html` directly in a browser. The site loads only its own
files — no network request.

## Layout

- `app/index.html` — page shell: hero, stats, top picks, controls, grid, methodology.
- `app/style.css` — all styling, dark midnight-sale theme, phone layout.
- `app/deals.js` — the 26 deals as data, each with store, prices, link, check date, source and evidence.
- `app/verdict.js` — verdict rules, discount and saving math, money formatting.
- `app/app.js` — rendering, search/filter/sort, hash routing (`#/deal/<id>`), countdown.
- `main.ts` — the entry program: copies `app/` and `screenshots/` to the
  output directory and writes `dossier.json` with the vendored make.fun
  library (`vendor/makefun-frontend.ts`, unchanged from the kit).
- `screenshots/` — 4 real renders: the deal grid, a deal detail view, a
  filtered search, and the phone layout.

## License

MIT — see [LICENSE](LICENSE).
