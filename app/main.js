// Bargain Beacon: routes and live filters. Every control on the list page
// re-renders the deals in place, with no network request.
//
//   #/                                   the deal list
//   #/?category=TVs&minDiscount=50       the list, pre-filtered (for shots)
//   #/deal/<id>                          one deal, with its store comparison
//   #/about                              how deals are checked
//
// window.__shotReady is false while a page renders and true once it is on
// screen, so a screenshot script knows when to capture.

import { deals } from './data.js';
import { filterDeals } from './store.js';
import { about, deal, list, missing } from './views.js';

const app = document.getElementById('app');

function readState() {
  const raw = location.hash.replace(/^#\/\??/, '');
  const params = new URLSearchParams(raw);
  return {
    query: params.get('q') || '',
    category: params.get('category') || '',
    store: params.get('store') || '',
    minDiscount: Number(params.get('minDiscount') || 0),
    sort: params.get('sort') || 'best',
  };
}

function writeState(state) {
  const params = new URLSearchParams();
  if (state.query) params.set('q', state.query);
  if (state.category) params.set('category', state.category);
  if (state.store) params.set('store', state.store);
  if (state.minDiscount) params.set('minDiscount', String(state.minDiscount));
  if (state.sort !== 'best') params.set('sort', state.sort);
  const hash = params.toString();
  const next = hash === '' ? '#/' : `#/?${hash}`;
  if (location.hash !== next) history.replaceState(null, '', next);
}

function renderList(state) {
  const shown = filterDeals(state);
  app.innerHTML = list(state, shown);
  const form = app.querySelector('#filters');
  form.addEventListener('input', () => {
    const next = {
      query: form.querySelector('#q').value,
      category: form.querySelector('#category').value,
      store: form.querySelector('#store').value,
      minDiscount: Number(form.querySelector('#minDiscount').value),
      sort: form.querySelector('#sort').value,
    };
    writeState(next);
    renderList(next);
    const q = app.querySelector('#q');
    if (document.activeElement === null || next.query !== '') {
      q.focus();
      q.setSelectionRange(q.value.length, q.value.length);
    }
  });
}

function render() {
  window.__shotReady = false;
  const match = location.hash.match(/^#\/deal\/([^/?]+)/);
  if (match) {
    const found = deals.find((d) => d.id === decodeURIComponent(match[1]));
    document.title = `${found ? found.title : 'Not found'} | Bargain Beacon`;
    app.innerHTML = found ? deal(found) : missing();
  } else if (location.hash.startsWith('#/about')) {
    document.title = 'How we check deals | Bargain Beacon';
    app.innerHTML = about();
  } else {
    document.title = 'Bargain Beacon — Black Friday Deal Finder';
    renderList(readState());
  }
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener('hashchange', render);
render();
