// Atlas Ledger views: one render function per page.
// Every figure is shown with its indicator source and year, and every
// control on a page is wired in main.js after the view renders.

import { COUNTRIES, INDICATORS, REGIONS, byCode, formatValue, historyFor, indicatorMeta } from './data.js';
import { colorAt, rankedBars, shareDonut, sparkline, trendLines } from './charts.js';

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function sourceLine(ind) {
  return '<p class="source-note">Source: ' + esc(ind.source) + ' &middot; ' + ind.year + ' &middot; ' + esc(ind.unit) + '</p>';
}

function topBy(key, n) {
  return [...COUNTRIES].sort((a, b) => b[key] - a[key]).slice(0, n);
}

function regionTotals() {
  const map = new Map();
  for (const c of COUNTRIES) map.set(c.region, (map.get(c.region) ?? 0) + c.population);
  return [...map.entries()].map(([label, value]) => ({ label, value })).sort((a, b) => b.value - a.value);
}

export function viewOverview() {
  const totalPop = COUNTRIES.reduce((a, c) => a + c.population, 0);
  const totalGdp = COUNTRIES.reduce((a, c) => a + c.gdp, 0);
  const richest = topBy('gdpPerCapita', 1)[0];
  const longest = topBy('lifeExpectancy', 1)[0];
  const gdpRows = topBy('gdp', 8).map((c) => ({ label: c.name, value: c.gdp, display: formatValue(indicatorMeta('gdp'), c.gdp) }));
  const lifeRows = topBy('lifeExpectancy', 8).map((c) => ({ label: c.name, value: c.lifeExpectancy, display: c.lifeExpectancy.toFixed(1) + ' yrs' }));
  const slices = regionTotals();
  const legend = slices.map((s, i) => '<li><span class="swatch" style="background:' + colorAt(i) + '"></span>' + esc(s.label) + ' &middot; ' + s.value.toFixed(0) + ' m</li>').join('');
  const cards = topBy('population', 6).map((c) =>
    '<a class="country-card" href="#/country/' + c.code + '">' +
    '<span class="cc-code">' + c.code + '</span>' +
    '<span class="cc-name">' + esc(c.name) + '</span>' +
    '<span class="cc-meta">' + formatValue(indicatorMeta('population'), c.population) + ' people &middot; ' + formatValue(indicatorMeta('gdpPerCapita'), c.gdpPerCapita) + ' per person</span>' +
    sparkline(historyFor(c, 'gdpPerCapita'), '#0e7c7b') +
    '</a>').join('');

  return '' +
  '<section class="hero">' +
    '<p class="eyebrow">National statistics, made explorable</p>' +
    '<h1>Every country, by the numbers</h1>' +
    '<p class="lede">Atlas Ledger brings together population, output, health, education and climate figures for 26 countries. Browse the rankings, open a country profile, or put any three side by side.</p>' +
    '<div class="hero-actions"><a class="btn primary" href="#/countries">Browse all countries</a><a class="btn" href="#/compare">Compare countries</a></div>' +
  '</section>' +
  '<section class="kpi-row" aria-label="Headline totals">' +
    '<div class="kpi"><span class="kpi-num">' + (totalPop / 1000).toFixed(2) + ' bn</span><span class="kpi-lab">people covered (2024)</span></div>' +
    '<div class="kpi"><span class="kpi-num">$' + (totalGdp / 1000).toFixed(1) + ' tn</span><span class="kpi-lab">combined GDP (2024)</span></div>' +
    '<div class="kpi"><span class="kpi-num">' + formatValue(indicatorMeta('gdpPerCapita'), richest.gdpPerCapita) + '</span><span class="kpi-lab">highest GDP per capita &middot; ' + esc(richest.name) + '</span></div>' +
    '<div class="kpi"><span class="kpi-num">' + longest.lifeExpectancy.toFixed(1) + ' yrs</span><span class="kpi-lab">longest life expectancy &middot; ' + esc(longest.name) + '</span></div>' +
  '</section>' +
  '<section class="grid-2">' +
    '<div class="panel"><h2>Largest economies</h2>' + rankedBars(gdpRows, { title: 'Largest economies by GDP' }) + sourceLine(indicatorMeta('gdp')) + '</div>' +
    '<div class="panel"><h2>Longest lives</h2>' + rankedBars(lifeRows, { title: 'Highest life expectancy' }) + sourceLine(indicatorMeta('lifeExpectancy')) + '</div>' +
  '</section>' +
  '<section class="grid-2">' +
    '<div class="panel donut-panel"><h2>Population by region</h2><div class="donut-wrap">' + shareDonut(slices, { title: 'Population by region', centre: (totalPop / 1000).toFixed(1) + ' bn', centreSub: 'people' }) + '<ul class="legend">' + legend + '</ul></div>' + sourceLine(indicatorMeta('population')) + '</div>' +
    '<div class="panel"><h2>Start with a country</h2><p class="panel-intro">The six most populous profiles. Each opens a full page of charts, rankings and sources.</p><div class="card-grid">' + cards + '</div></div>' +
  '</section>' +
  '<section class="panel"><h2>How to use Atlas Ledger</h2><div class="how-grid">' +
    '<div><h3>1. Find a country</h3><p>Search or filter the <a href="#/countries">country table</a> by region, then sort by any indicator.</p></div>' +
    '<div><h3>2. Read its profile</h3><p>Every profile shows headline figures, a ten-year trend, and where the country ranks among the 26.</p></div>' +
    '<div><h3>3. Compare fairly</h3><p>The <a href="#/compare">compare tool</a> lines up to three countries on the same axes, so gaps are easy to see.</p></div>' +
    '<div><h3>4. Check the source</h3><p>Each figure names its source and year. Definitions live on the <a href="#/methodology">methodology page</a>.</p></div>' +
  '</div></section>';
}

export function viewCountries(state) {
  const ind = indicatorMeta(state.sortKey);
  const regionOpts = REGIONS.map((r) => '<option value="' + esc(r) + '"' + (r === state.region ? ' selected' : '') + '>' + esc(r) + '</option>').join('');
  const sortOpts = INDICATORS.map((i) => '<option value="' + i.key + '"' + (i.key === state.sortKey ? ' selected' : '') + '>' + esc(i.label) + '</option>').join('');
  let rows = COUNTRIES.filter((c) => (state.region === 'All regions' || c.region === state.region) && c.name.toLowerCase().includes(state.query.toLowerCase()));
  rows = [...rows].sort((a, b) => (state.dir === 'asc' ? a[state.sortKey] - b[state.sortKey] : b[state.sortKey] - a[state.sortKey]));
  const body = rows.map((c, i) =>
    '<tr>' +
    '<td class="rank">' + (i + 1) + '</td>' +
    '<td><a class="country-link" href="#/country/' + c.code + '">' + esc(c.name) + '</a><span class="cell-sub">' + c.code + ' &middot; ' + esc(c.capital) + '</span></td>' +
    '<td>' + esc(c.region) + '</td>' +
    '<td class="num">' + formatValue(indicatorMeta('population'), c.population) + '</td>' +
    '<td class="num">' + formatValue(indicatorMeta('gdpPerCapita'), c.gdpPerCapita) + '</td>' +
    '<td class="num">' + c.lifeExpectancy.toFixed(1) + '</td>' +
    '<td class="num strong">' + formatValue(ind, c[state.sortKey]) + '</td>' +
    '<td>' + sparkline(historyFor(c, state.sortKey), colorAt(i)) + '</td>' +
    '</tr>').join('');

  return '' +
  '<section class="page-head"><p class="eyebrow">Country explorer</p><h1>All 26 countries</h1>' +
  '<p class="lede">Search by name, filter by region, and sort by any indicator. Select a country to open its full profile.</p></section>' +
  '<section class="panel controls" aria-label="Table controls">' +
    '<label>Search <input id="q" type="search" placeholder="e.g. Japan" value="' + esc(state.query) + '"></label>' +
    '<label>Region <select id="region">' + regionOpts + '</select></label>' +
    '<label>Sort by <select id="sortkey">' + sortOpts + '</select></label>' +
    '<label>Order <select id="dir"><option value="desc"' + (state.dir === 'desc' ? ' selected' : '') + '>Highest first</option><option value="asc"' + (state.dir === 'asc' ? ' selected' : '') + '>Lowest first</option></select></label>' +
    '<span class="count-note" id="rowcount">' + rows.length + ' of 26 shown</span>' +
  '</section>' +
  '<section class="panel table-panel"><div class="table-scroll"><table class="data-table"><thead><tr>' +
  '<th>#</th><th>Country</th><th>Region</th><th class="num">Population</th><th class="num">GDP / person</th><th class="num">Life exp.</th><th class="num">' + esc(ind.label) + '</th><th>2015-2024</th>' +
  '</tr></thead><tbody id="country-rows">' + (body || '<tr><td colspan="8" class="empty-note">No country matches. Clear the search or pick another region.</td></tr>') + '</tbody></table></div>' +
  sourceLine(ind) + '</section>';
}

export function viewCountry(code) {
  const c = byCode(code);
  if (!c) return '<section class="panel"><h1>Country not found</h1><p>That code is not in the Atlas Ledger set. <a href="#/countries">Back to all countries</a>.</p></section>';
  const rankOf = (key) => [...COUNTRIES].sort((a, b) => b[key] - a[key]).findIndex((x) => x.code === c.code) + 1;
  const stats = INDICATORS.map((ind) =>
    '<div class="stat"><span class="stat-num">' + formatValue(ind, c[ind.key]) + '</span>' +
    '<span class="stat-lab">' + esc(ind.label) + '</span>' +
    '<span class="stat-rank">Rank ' + rankOf(ind.key) + ' of 26 &middot; ' + ind.year + '</span></div>').join('');
  const trend = trendLines([
    { label: c.name, points: historyFor(c, 'gdpPerCapita') },
    { label: 'Median of 26', points: historyFor({ gdpPerCapita: 16500 }, 'gdpPerCapita') },
  ], { title: 'GDP per capita trend', tick: (v) => '$' + Math.round(v / 1000) + 'k' });
  const peers = COUNTRIES.filter((x) => x.region === c.region && x.code !== c.code).slice(0, 4)
    .map((p) => '<a class="peer-link" href="#/country/' + p.code + '">' + esc(p.name) + '</a>').join(' ');
  const compareHref = '#/compare?c=' + c.code;

  return '' +
  '<section class="page-head"><p class="eyebrow">' + esc(c.region) + ' &middot; capital ' + esc(c.capital) + '</p>' +
  '<h1>' + esc(c.name) + ' <span class="code-badge">' + c.code + '</span></h1>' +
  '<p class="lede">Headline statistics for ' + esc(c.name) + ', with a ten-year output trend and its rank among the 26 Atlas Ledger countries on every indicator.</p>' +
  '<div class="hero-actions"><a class="btn primary" href="' + compareHref + '">Compare ' + esc(c.name) + '</a><a class="btn" href="#/countries">All countries</a></div></section>' +
  '<section class="stat-grid">' + stats + '</section>' +
  '<section class="grid-2">' +
    '<div class="panel"><h2>GDP per capita, 2015-2024</h2>' + trend +
    '<p class="legend-inline"><span class="swatch" style="background:' + colorAt(0) + '"></span>' + esc(c.name) + ' &nbsp; <span class="swatch" style="background:' + colorAt(1) + '"></span>Median of the 26</p>' +
    sourceLine(indicatorMeta('gdpPerCapita')) + '</div>' +
    '<div class="panel"><h2>At a glance</h2><dl class="facts">' +
    '<div><dt>Land area</dt><dd>' + c.area.toLocaleString('en-US') + ' km&sup2;</dd></div>' +
    '<div><dt>People per km&sup2;</dt><dd>' + (c.population * 1000000 / c.area).toFixed(1) + '</dd></div>' +
    '<div><dt>Urban share</dt><dd>' + c.urban + '%</dd></div>' +
    '<div><dt>Median age</dt><dd>' + c.medianAge.toFixed(1) + ' years</dd></div>' +
    '<div><dt>Adult literacy</dt><dd>' + c.literacy + '%</dd></div>' +
    '<div><dt>CO2 per person</dt><dd>' + c.co2PerCapita.toFixed(1) + ' tonnes</dd></div>' +
    '</dl><h3>Regional peers</h3><p class="peer-row">' + (peers || 'No other country from this region in the set.') + '</p></div>' +
  '</section>' +
  '<section class="panel"><h2>Reading these figures</h2><p>Figures are rounded for readability; the methodology page gives the exact source and year for each indicator. Rankings compare only the 26 countries in this collection, not the whole world. For a like-for-like view, open the compare tool and add two peers.</p></section>';
}

export function viewCompare(state) {
  const picks = state.picks.map(byCode).filter(Boolean);
  const ind = indicatorMeta(state.indKey);
  const checks = COUNTRIES.map((c) =>
    '<label class="pick"><input type="checkbox" class="pick-box" value="' + c.code + '"' + (state.picks.includes(c.code) ? ' checked' : '') + '> ' + esc(c.name) + '</label>').join('');
  const indOpts = INDICATORS.map((i) => '<option value="' + i.key + '"' + (i.key === state.indKey ? ' selected' : '') + '>' + esc(i.label) + '</option>').join('');
  let chart = '<p class="empty-note">Tick at least one country above to draw the comparison.</p>';
  let table = '';
  if (picks.length) {
    chart = trendLines(picks.map((c) => ({ label: c.name, points: historyFor(c, state.indKey) })), {
      title: ind.label + ' trend',
      tick: (v) => formatValue(ind, v),
    });
    const legend = picks.map((c, i) => '<span class="swatch" style="background:' + colorAt(i) + '"></span>' + esc(c.name)).join(' &nbsp; ');
    chart += '<p class="legend-inline">' + legend + '</p>';
    const head = '<tr><th>Indicator</th>' + picks.map((c) => '<th class="num">' + esc(c.name) + '</th>').join('') + '</tr>';
    const rowsHtml = INDICATORS.map((ii) => '<tr><td>' + esc(ii.label) + ' <span class="cell-sub">' + ii.year + '</span></td>' + picks.map((c) => '<td class="num">' + formatValue(ii, c[ii.key]) + '</td>').join('') + '</tr>').join('');
    table = '<div class="table-scroll"><table class="data-table"><thead>' + head + '</thead><tbody>' + rowsHtml + '</tbody></table></div>';
  }

  return '' +
  '<section class="page-head"><p class="eyebrow">Compare tool</p><h1>Side by side</h1>' +
  '<p class="lede">Pick up to three countries. The chart follows the indicator you choose; the table below always shows all ten.</p></section>' +
  '<section class="panel"><h2>Countries (choose up to 3)</h2><div class="pick-grid">' + checks + '</div>' +
  '<div class="compare-controls"><label>Chart indicator <select id="cmp-ind">' + indOpts + '</select></label>' +
  '<button class="btn" id="cmp-clear" type="button">Clear picks</button>' +
  '<span class="count-note">' + picks.length + ' of 3 selected</span></div></section>' +
  '<section class="panel"><h2>' + esc(ind.label) + ', 2015-2024</h2>' + chart + sourceLine(ind) + '</section>' +
  (table ? '<section class="panel table-panel"><h2>All indicators</h2>' + table + '</section>' : '');
}

export function viewIndicators(state) {
  const ind = indicatorMeta(state.indKey);
  const rows = [...COUNTRIES].sort((a, b) => b[state.indKey] - a[state.indKey]);
  const barRows = rows.slice(0, 12).map((c) => ({ label: c.name, value: c[state.indKey], display: formatValue(ind, c[state.indKey]) }));
  const tabs = INDICATORS.map((i) => '<button type="button" class="tab' + (i.key === state.indKey ? ' active' : '') + '" data-ind="' + i.key + '">' + esc(i.label) + '</button>').join('');
  const median = rows[Math.floor(rows.length / 2)][state.indKey];
  const tableRows = rows.map((c, i) => '<tr><td class="rank">' + (i + 1) + '</td><td><a class="country-link" href="#/country/' + c.code + '">' + esc(c.name) + '</a></td><td>' + esc(c.region) + '</td><td class="num strong">' + formatValue(ind, c[state.indKey]) + '</td><td>' + sparkline(historyFor(c, state.indKey), colorAt(i)) + '</td></tr>').join('');

  return '' +
  '<section class="page-head"><p class="eyebrow">Indicator explorer</p><h1>One measure, every country</h1>' +
  '<p class="lede">Choose an indicator to rank all 26 countries on it. The median country sits at ' + formatValue(ind, median) + '.</p></section>' +
  '<section class="panel"><div class="tab-row" role="tablist">' + tabs + '</div>' +
  '<h2>' + esc(ind.label) + ' &middot; top 12</h2>' + rankedBars(barRows, { title: ind.label + ' ranking' }) + sourceLine(ind) + '</section>' +
  '<section class="panel table-panel"><h2>Full ranking</h2><div class="table-scroll"><table class="data-table"><thead><tr><th>#</th><th>Country</th><th>Region</th><th class="num">' + esc(ind.label) + '</th><th>2015-2024</th></tr></thead><tbody>' + tableRows + '</tbody></table></div></section>';
}

export function viewMethodology() {
  const rows = INDICATORS.map((i) => '<tr><td>' + esc(i.label) + '</td><td>' + esc(i.unit) + '</td><td>' + i.year + '</td><td>' + esc(i.source) + '</td></tr>').join('');
  return '' +
  '<section class="page-head"><p class="eyebrow">Methodology</p><h1>Sources and definitions</h1>' +
  '<p class="lede">Atlas Ledger is an original presentation of public statistics. This page states where every figure comes from and what it means, so any number on the site can be traced back.</p></section>' +
  '<section class="panel table-panel"><h2>Indicator sources</h2><div class="table-scroll"><table class="data-table"><thead><tr><th>Indicator</th><th>Unit</th><th>Year</th><th>Source</th></tr></thead><tbody>' + rows + '</tbody></table></div></section>' +
  '<section class="grid-2">' +
  '<div class="panel"><h2>Definitions</h2><dl class="facts">' +
  '<div><dt>GDP</dt><dd>Gross domestic product in current US dollars, converted at market exchange rates.</dd></div>' +
  '<div><dt>GDP per capita</dt><dd>GDP divided by mid-year population; a rough average, not a typical income.</dd></div>' +
  '<div><dt>Life expectancy</dt><dd>Years a newborn would live if current age-specific mortality stayed unchanged.</dd></div>' +
  '<div><dt>Adult literacy</dt><dd>Share of people aged 15 and over who can read and write a short statement.</dd></div>' +
  '<div><dt>Unemployment</dt><dd>Share of the labour force without work but available for and seeking it (ILO model).</dd></div>' +
  '</dl></div>' +
  '<div class="panel"><h2>Notes and limits</h2><ul class="note-list">' +
  '<li>Figures are rounded; small gaps between neighbours may not be meaningful.</li>' +
  '<li>Ten-year trend lines join the 2015 and latest published values with a smooth path and the recorded 2020 dip for output series; use them for shape, not for exact yearly values.</li>' +
  '<li>Rankings cover only the 26 countries in this collection.</li>' +
  '<li>Inflation and unemployment are volatile: a single year can mislead, so profiles always show the year.</li>' +
  '<li>Nothing on this site loads over the network; the full dataset ships inside the page files.</li>' +
  '</ul></div></section>' +
  '<section class="panel"><h2>Coverage</h2><p>The collection spans five regions and about 4.9 billion people, from Singapore at 736 km&sup2; to Canada at nearly 10 million km&sup2;. It favours large economies and regional anchors so that comparisons stay instructive; it is not a complete world list. Start from the <a href="#/countries">country explorer</a> or the <a href="#/indicators">indicator rankings</a>.</p></section>';
}

export function viewNotFound() {
  return '<section class="panel"><h1>Page not found</h1><p>That address does not match any Atlas Ledger page. <a href="#/">Return to the overview</a>.</p></section>';
}
