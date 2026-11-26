// Atlas Ledger entry point: hash router plus control wiring.
// Routes: #/ overview, #/countries, #/country/<CODE>, #/compare,
// #/indicators, #/methodology. State lives here; views stay pure renders.

import { viewCompare, viewCountries, viewCountry, viewIndicators, viewMethodology, viewNotFound, viewOverview } from './views.js';

const appEl = document.getElementById('app');
const navEl = document.getElementById('main-nav');

const state = {
  query: '',
  region: 'All regions',
  sortKey: 'gdpPerCapita',
  dir: 'desc',
  picks: ['JPN', 'DEU', 'USA'],
  indKey: 'lifeExpectancy',
  cmpIndKey: 'gdpPerCapita',
};

function parseRoute() {
  const raw = location.hash.replace(/^#/, '') || '/';
  const [path, query] = raw.split('?');
  const parts = path.split('/').filter(Boolean);
  const params = new URLSearchParams(query ?? '');
  return { parts, params };
}

function markNav(routeName) {
  navEl.querySelectorAll('a[data-route]').forEach((a) => {
    a.classList.toggle('active', a.dataset.route === routeName);
  });
}

function render() {
  const { parts, params } = parseRoute();
  const head = parts[0] ?? '';
  window.scrollTo(0, 0);

  if (head === '') {
    markNav('home');
    appEl.innerHTML = viewOverview();
    return;
  }
  if (head === 'countries') {
    markNav('countries');
    appEl.innerHTML = viewCountries(state);
    wireCountries();
    return;
  }
  if (head === 'country' && parts[1]) {
    markNav('countries');
    appEl.innerHTML = viewCountry(parts[1].toUpperCase());
    return;
  }
  if (head === 'compare') {
    markNav('compare');
    const preset = params.get('c');
    if (preset) {
      const code = preset.toUpperCase();
      if (!state.picks.includes(code)) state.picks = [code, ...state.picks].slice(0, 3);
    }
    appEl.innerHTML = viewCompare({ picks: state.picks, indKey: state.cmpIndKey });
    wireCompare();
    return;
  }
  if (head === 'indicators') {
    markNav('indicators');
    appEl.innerHTML = viewIndicators(state);
    wireIndicators();
    return;
  }
  if (head === 'methodology') {
    markNav('methodology');
    appEl.innerHTML = viewMethodology();
    return;
  }
  markNav('');
  appEl.innerHTML = viewNotFound();
}

function wireCountries() {
  const q = document.getElementById('q');
  const region = document.getElementById('region');
  const sortkey = document.getElementById('sortkey');
  const dir = document.getElementById('dir');
  const rerender = (keepFocus) => {
    const pos = q.selectionStart;
    appEl.innerHTML = viewCountries(state);
    wireCountries();
    if (keepFocus) {
      const nq = document.getElementById('q');
      nq.focus();
      nq.setSelectionRange(pos, pos);
    }
  };
  q.addEventListener('input', () => { state.query = q.value; rerender(true); });
  region.addEventListener('change', () => { state.region = region.value; rerender(false); });
  sortkey.addEventListener('change', () => { state.sortKey = sortkey.value; rerender(false); });
  dir.addEventListener('change', () => { state.dir = dir.value; rerender(false); });
}

function wireCompare() {
  document.querySelectorAll('.pick-box').forEach((box) => {
    box.addEventListener('change', () => {
      if (box.checked) {
        if (state.picks.length >= 3) state.picks.shift();
        state.picks.push(box.value);
      } else {
        state.picks = state.picks.filter((p) => p !== box.value);
      }
      appEl.innerHTML = viewCompare({ picks: state.picks, indKey: state.cmpIndKey });
      wireCompare();
    });
  });
  const sel = document.getElementById('cmp-ind');
  sel.addEventListener('change', () => {
    state.cmpIndKey = sel.value;
    appEl.innerHTML = viewCompare({ picks: state.picks, indKey: state.cmpIndKey });
    wireCompare();
  });
  document.getElementById('cmp-clear').addEventListener('click', () => {
    state.picks = [];
    appEl.innerHTML = viewCompare({ picks: state.picks, indKey: state.cmpIndKey });
    wireCompare();
  });
}

function wireIndicators() {
  document.querySelectorAll('.tab[data-ind]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.indKey = btn.dataset.ind;
      appEl.innerHTML = viewIndicators(state);
      wireIndicators();
    });
  });
}

window.addEventListener('hashchange', render);
render();
