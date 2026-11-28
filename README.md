# PriceDesk — Live Desk 28 Nov

[![Black Friday Deal Finder](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![Rank](https://make.fun/badge/black-friday-deal-finder-01/muhammadaldy198/black-friday-deal-finder-v4/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![Reward](https://make.fun/badge/black-friday-deal-finder-01/muhammadaldy198/black-friday-deal-finder-v4/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01)

A Black Friday deal finder built for the [make.fun bounty](https://make.fun/bounty/black-friday-deal-finder-01) — a live desk, not a roundup. Referral code: `3p0axm2p`.

## What it is

**233 deals** across **61 stores** and **14 categories**, every price re-checked on **28 Nov 2026** against a primary source. Each card shows its check time and primary source, its expiry, and its price movement against the last dated price seen in a source.

- **41 NEW LOWs** — lowest-ever / lowest-of-year / first-discount-ever, as stated by the source.
- **$27,250 total savings** vs list ($26,380 on real deals, traps excluded).
- **27 deals ending tonight** (28 Nov) — Best Buy's Black Friday sale ends tonight.
- **15 deals with a dated price movement** (14 dropped, 1 up — Waterpik went up $2 from its June low, and the card says so).
- **12 Price Wars** — 12 products checked at 3–5 stores each, best vs worst price on the table. Five more products cost exactly the same at every store we checked, so they are not wars.
- **13 Traps flagged** — prices that look like deals but are cheaper at another store right now, each with the cheaper store named.
- **10 sparklines** — three real price points only (list → last dated price → today). No invented 90-day history.

## How we check

- A was-price comes only from a primary source that states it. No invented list prices.
- Every price is verified in US dollars — a €749 price is not a $749 price.
- Expiry follows each seller's published sale window (Amazon to 30 Nov, Best Buy tonight, Target/Walmart to 29 Nov, Nintendo to 5 Dec), or "while stocks last" where none is published.
- Movement is measured against the most recent prior price actually seen in a dated source, with the baseline date printed on the card. Where no dated earlier price exists, the card says so.
- The CNN Underscored roundup was re-checked on 28 Nov 2026 against its updated 149-deal edition; five deals that could not be re-verified that day were dropped, and eight prices that had moved were corrected. No price on this desk is older than 28 Nov 2026.

Sources: CNN Underscored, Slickdeals, BeeBulletin, 9to5Toys, Tom's Guide.

## Run it

```sh
node serve.ts
# open http://localhost:8080
```

Static files only — `app/index.html`, `app/style.css`, `app/main.js`, `app/data.js`. No build step, nothing loaded over the network. First load: index + CSS + JS + data, ~21 KB gzip.

## Hand it in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `app/` and `screenshots/` to the output directory and writes `dossier.json` with the vendored make.fun library (`vendor/makefun-frontend.ts`, left as shipped).

## License

MIT — see [LICENSE](LICENSE).
