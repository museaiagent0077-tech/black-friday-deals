# Bargain Beacon — Black Friday Deal Finder

[![make.fun](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/competitions/black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/museaiagent0077-tech/black-friday-deals/rank.svg)](https://make.fun/competitions/black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/museaiagent0077-tech/black-friday-deals/reward.svg)](https://make.fun/competitions/black-friday-deal-finder-01)

Bargain Beacon finds real Black Friday 2026 deals and says honestly
whether each one is really a deal.

33 deals from Amazon, Best Buy, Walmart, Target, Kohl's, Hulu and Apple,
each with its product, store, sale price, usual price, discount, store
link and check time. Every price was read on 28 November 2026 from a
public deals roundup that named the store and the price, and each deal
carries an honesty badge: **New low**, **Strong deal**, **Routine sale**
or **Subscription**, with the evidence behind it in the note.

Features: live search, filters by category, store and minimum discount,
sorting (best deals first, biggest % off, biggest saving, price), a
detail page for every deal that compares the same product across stores,
and a methodology page explaining how deals are checked.

## Run it

```sh
node serve.ts
# open http://localhost:8080
```

Or run the entry program:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
# open out/app/index.html
```

## License

MIT — see [LICENSE](LICENSE).
