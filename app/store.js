// Derived figures for the deals: every number the site shows is computed
// here from data.js, never typed by hand, so the discount always matches
// the two prices.

import { deals } from './data.js';

export const SIGNAL_RANK = { 'new-low': 0, strong: 1, routine: 2, subscription: 3 };

export const SIGNAL_LABEL = {
  'new-low': 'New low',
  strong: 'Strong deal',
  routine: 'Routine sale',
  subscription: 'Subscription',
};

export function discountPct(d) {
  return Math.round((1 - d.price / d.was) * 100);
}

export function saving(d) {
  return Math.round((d.was - d.price) * 100) / 100;
}

export function dealScore(d) {
  // Best first: signal rank, then discount, then dollars saved.
  return SIGNAL_RANK[d.signal] * 10000 - discountPct(d) * 100 - Math.min(saving(d), 999);
}

export function categories() {
  return [...new Set(deals.map((d) => d.category))];
}

export function stores() {
  return [...new Set(deals.map((d) => d.store))];
}

export function sameProduct(d) {
  return deals
    .filter((x) => x.group === d.group && x.id !== d.id)
    .sort((a, b) => a.price - b.price);
}

export function stats() {
  const total = deals.length;
  const best = [...deals].sort((a, b) => saving(b) - saving(a))[0];
  const avg = Math.round(deals.reduce((s, d) => s + discountPct(d), 0) / total);
  const newLows = deals.filter((d) => d.signal === 'new-low').length;
  return { total, stores: stores().length, best, avg, newLows };
}

export function filterDeals({ query = '', category = '', store = '', minDiscount = 0, sort = 'best' }) {
  const q = query.trim().toLowerCase();
  let shown = deals.filter(
    (d) =>
      (q === '' || `${d.title} ${d.store} ${d.category}`.toLowerCase().includes(q)) &&
      (category === '' || d.category === category) &&
      (store === '' || d.store === store) &&
      discountPct(d) >= minDiscount,
  );
  const by = {
    best: (a, b) => dealScore(a) - dealScore(b),
    discount: (a, b) => discountPct(b) - discountPct(a) || saving(b) - saving(a),
    saving: (a, b) => saving(b) - saving(a),
    priceAsc: (a, b) => a.price - b.price,
    priceDesc: (a, b) => b.price - a.price,
  };
  shown = [...shown].sort(by[sort] || by.best);
  return shown;
}
