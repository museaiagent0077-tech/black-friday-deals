// HTML for every page, built from the deal data. Every value is escaped
// before it goes into the page, and every price shown is computed in
// store.js from the deal's own sale and usual prices.

import { SIGNAL_LABEL, categories, discountPct, sameProduct, saving, stats, stores } from './store.js';
import { day, escape, usd } from './format.js';

function signalBadge(d) {
  return `<span class="signal ${d.signal}">${escape(SIGNAL_LABEL[d.signal])}</span>`;
}

function priceLine(d) {
  const per = d.per ? `<span class="per">/${escape(d.per)}</span>` : '';
  return `<span class="price">${usd(d.price)}${per}</span> <s class="was">${usd(d.was)}${per}</s> <span class="pct">${discountPct(d)}% off</span>`;
}

export function card(d) {
  return `<article class="card">
  <h3><a href="#/deal/${encodeURIComponent(d.id)}">${escape(d.title)}</a></h3>
  <p class="meta">${escape(d.store)} &middot; ${escape(d.category)}</p>
  <p>${priceLine(d)}</p>
  <p class="save">You save ${usd(saving(d))} ${signalBadge(d)}</p>
  <p class="checked">Checked ${day(d.checked)}</p>
  <p><a class="store-link" href="${escape(d.url)}" rel="noopener">Shop at ${escape(d.store)} &rarr;</a></p>
</article>`;
}

function options(values, current, label) {
  return `<option value="">${label}</option>` + values.map((v) => `<option value="${escape(v)}"${v === current ? ' selected' : ''}>${escape(v)}</option>`).join('');
}

function discountOptions(current) {
  return [0, 25, 40, 50, 60]
    .map(
      (n) =>
        `<option value="${n}"${n === current ? ' selected' : ''}>${n === 0 ? 'Any discount' : `${n}% off or more`}</option>`,
    )
    .join('');
}

function sortOptions(current) {
  const sorts = [
    ['best', 'Best deals first'],
    ['discount', 'Biggest % off'],
    ['saving', 'Biggest saving ($)'],
    ['priceAsc', 'Price: low to high'],
    ['priceDesc', 'Price: high to low'],
  ];
  return sorts.map(([v, l]) => `<option value="${v}"${v === current ? ' selected' : ''}>${l}</option>`).join('');
}

export function list(state, shown) {
  const s = stats();
  const controls = `<form id="filters" class="filters">
  <label>Search <input type="search" id="q" value="${escape(state.query)}" placeholder="TV, AirPods, LEGO&hellip;"></label>
  <label>Category <select id="category">${options(categories(), state.category, 'All categories')}</select></label>
  <label>Store <select id="store">${options(stores(), state.store, 'All stores')}</select></label>
  <label>Discount <select id="minDiscount">${discountOptions(state.minDiscount)}</select></label>
  <label>Sort <select id="sort">${sortOptions(state.sort)}</select></label>
</form>`;
  const summary = `<p class="summary"><strong>${shown.length}</strong> of ${s.total} deals &middot; ${s.newLows} at a new low &middot; average ${s.avg}% off &middot; biggest saving ${usd(saving(s.best))} on the ${escape(s.best.title)}</p>`;
  const grid = shown.length === 0
    ? '<p class="empty">No deal matches those filters. Try clearing the search or lowering the discount.</p>'
    : `<div class="grid">${shown.map(card).join('')}</div>`;
  return `<h1>Black Friday deals worth your money</h1>
<p class="lede">Every deal below was checked on 28 November 2026 against the store or a deals roundup that named the store and the price. The badge on each deal says honestly whether it is a new low, a strong deal, or just a routine sale.</p>
${controls}
${summary}
${grid}
<p class="method"><a href="#/about">How we check deals &amp; where prices come from</a></p>`;
}

export function deal(d) {
  const others = sameProduct(d);
  const compare =
    others.length === 0
      ? ''
      : `<h2>Same product at other stores</h2>
<table class="compare">
<tr><th>Store</th><th>Price</th><th>Usual</th><th>Off</th><th></th></tr>
${[d, ...others]
  .sort((a, b) => a.price - b.price)
  .map(
    (x) =>
      `<tr${x.id === d.id ? ' class="here"' : ''}><td>${escape(x.store)}</td><td>${usd(x.price)}</td><td>${usd(x.was)}</td><td>${discountPct(x)}%</td><td>${x.id === d.id ? 'This deal' : `<a href="#/deal/${encodeURIComponent(x.id)}">View</a>`}</td></tr>`,
  )
  .join('')}
</table>`;
  return `<p><a href="#/">&larr; All deals</a></p>
<h1>${escape(d.title)}</h1>
<p class="meta">${escape(d.store)} &middot; ${escape(d.category)}</p>
<p class="big-price">${priceLine(d)}</p>
<p class="save">You save ${usd(saving(d))} ${signalBadge(d)}</p>
<p class="note">${escape(d.note)}</p>
<dl>
  <dt>Store</dt><dd>${escape(d.store)}</dd>
  <dt>Category</dt><dd>${escape(d.category)}</dd>
  <dt>Checked</dt><dd>${day(d.checked)}</dd>
  <dt>Price read in</dt><dd>${escape(d.source)}</dd>
</dl>
<p><a class="store-link big" href="${escape(d.url)}" rel="noopener">Shop at ${escape(d.store)} &rarr;</a></p>
${compare}
<p class="fine">Prices can change at the store. If the store shows a different price, the store’s price is the one that counts.</p>`;
}

export function about() {
  return `<p><a href="#/">&larr; All deals</a></p>
<h1>How we check deals</h1>
<p>Bargain Beacon is a deal finder built for Black Friday 2026 (27–30 November). Every deal on this site was read on 28 November 2026 from a public deals roundup that named the store and the price — The Shortcut, CNN Underscored, The Verge, TradingView, 9to5Toys, Topsave and others — and checked against a second source wherever one is named in the deal’s note.</p>
<h2>The honesty badge</h2>
<ul>
  <li><strong>New low</strong> — the lowest price tracked this year, or the first time this low.</li>
  <li><strong>Strong deal</strong> — a big, real cut on the list price.</li>
  <li><strong>Routine sale</strong> — a small cut, or the same price everywhere: worth knowing, not worth rushing for.</li>
  <li><strong>Subscription</strong> — a monthly price that renews at full price after the promo ends.</li>
</ul>
<h2>What we never do</h2>
<p>We never invent a product, a store, a price or a link. Every store link goes to that store’s own search for the product, so you can see the price yourself. Discounts are always computed from the sale price and the usual price shown — never typed in.</p>
<p>All prices are in US dollars and were current on 28 November 2026. Stores change prices through Cyber Monday (30 November), so check the store before you buy.</p>`;
}

export function missing() {
  return `<h1>Not found</h1>
<p>There is no deal at this address. <a href="#/">See all deals</a>.</p>`;
}
