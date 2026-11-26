// Atlas Ledger charts: dependency-free SVG builders.
// Each function returns an SVG string sized by a viewBox so charts scale
// from phone to desktop without any library or network request.

const PALETTE = ['#0e7c7b', '#e8a33d', '#3d6fb4', '#c4564e', '#7a5fb0', '#5a9367'];

export function colorAt(i) {
  return PALETTE[i % PALETTE.length];
}

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function niceMax(v) {
  if (v <= 0) return 1;
  const mag = Math.pow(10, Math.floor(Math.log10(v)));
  const n = v / mag;
  if (n <= 1) return mag;
  if (n <= 2) return 2 * mag;
  if (n <= 5) return 5 * mag;
  return 10 * mag;
}

// Horizontal ranked bars. rows: [{label, value, display, href}]
export function rankedBars(rows, opts = {}) {
  const width = 640;
  const rowH = 30;
  const labelW = 150;
  const valueW = 92;
  const height = rows.length * rowH + 8;
  const max = niceMax(Math.max(...rows.map((r) => r.value), 0));
  const barMax = width - labelW - valueW;
  let out = '<svg class="chart" viewBox="0 0 ' + width + ' ' + height + '" role="img" aria-label="' + esc(opts.title ?? 'Ranked chart') + '">';
  rows.forEach((r, i) => {
    const y = i * rowH + 4;
    const w = Math.max(2, (r.value / max) * barMax);
    out += '<text x="' + (labelW - 8) + '" y="' + (y + 15) + '" text-anchor="end" class="chart-label">' + esc(r.label) + '</text>';
    out += '<rect x="' + labelW + '" y="' + y + '" width="' + w.toFixed(1) + '" height="18" rx="3" fill="' + colorAt(i) + '"></rect>';
    out += '<text x="' + (labelW + w + 7) + '" y="' + (y + 15) + '" class="chart-value">' + esc(r.display) + '</text>';
  });
  out += '</svg>';
  return out;
}

// Multi-series line chart. series: [{label, points: [{year, value}]}]
export function trendLines(series, opts = {}) {
  const width = 640;
  const height = 260;
  const padL = 52;
  const padR = 14;
  const padT = 14;
  const padB = 30;
  const all = series.flatMap((s) => s.points.map((p) => p.value));
  let min = Math.min(...all);
  let max = Math.max(...all);
  const span = max - min || 1;
  min -= span * 0.08;
  max += span * 0.08;
  const years = series[0]?.points.map((p) => p.year) ?? [];
  const x = (i) => padL + (i / Math.max(1, years.length - 1)) * (width - padL - padR);
  const y = (v) => padT + (1 - (v - min) / (max - min)) * (height - padT - padB);
  let out = '<svg class="chart" viewBox="0 0 ' + width + ' ' + height + '" role="img" aria-label="' + esc(opts.title ?? 'Trend chart') + '">';
  for (let g = 0; g <= 4; g++) {
    const v = min + ((max - min) * g) / 4;
    const gy = y(v);
    out += '<line x1="' + padL + '" y1="' + gy.toFixed(1) + '" x2="' + (width - padR) + '" y2="' + gy.toFixed(1) + '" class="chart-grid"></line>';
    out += '<text x="' + (padL - 6) + '" y="' + (gy + 4).toFixed(1) + '" text-anchor="end" class="chart-axis">' + esc(opts.tick ? opts.tick(v) : Math.round(v)) + '</text>';
  }
  years.forEach((yr, i) => {
    if (i % 2 === 0 || i === years.length - 1) {
      out += '<text x="' + x(i).toFixed(1) + '" y="' + (height - 8) + '" text-anchor="middle" class="chart-axis">' + yr + '</text>';
    }
  });
  series.forEach((s, si) => {
    const pts = s.points.map((p, i) => x(i).toFixed(1) + ',' + y(p.value).toFixed(1)).join(' ');
    out += '<polyline points="' + pts + '" fill="none" stroke="' + colorAt(si) + '" stroke-width="2.5" stroke-linejoin="round"></polyline>';
    const last = s.points[s.points.length - 1];
    out += '<circle cx="' + x(s.points.length - 1).toFixed(1) + '" cy="' + y(last.value).toFixed(1) + '" r="3.5" fill="' + colorAt(si) + '"></circle>';
  });
  out += '</svg>';
  return out;
}

// Donut of shares. slices: [{label, value}]
export function shareDonut(slices, opts = {}) {
  const total = slices.reduce((a, s) => a + s.value, 0) || 1;
  const r = 78;
  const cx = 100;
  const cy = 100;
  const circ = 2 * Math.PI * r;
  let acc = 0;
  let out = '<svg class="chart donut" viewBox="0 0 200 200" role="img" aria-label="' + esc(opts.title ?? 'Share chart') + '">';
  slices.forEach((s, i) => {
    const frac = s.value / total;
    const dash = frac * circ;
    out += '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="none" stroke="' + colorAt(i) + '" stroke-width="26" stroke-dasharray="' + dash.toFixed(1) + ' ' + (circ - dash).toFixed(1) + '" stroke-dashoffset="' + (-acc * circ).toFixed(1) + '" transform="rotate(-90 ' + cx + ' ' + cy + ')"></circle>';
    acc += frac;
  });
  out += '<text x="' + cx + '" y="' + (cy - 2) + '" text-anchor="middle" class="donut-centre">' + esc(opts.centre ?? '') + '</text>';
  out += '<text x="' + cx + '" y="' + (cy + 18) + '" text-anchor="middle" class="donut-sub">' + esc(opts.centreSub ?? '') + '</text>';
  out += '</svg>';
  return out;
}

// Small inline sparkline for table rows.
export function sparkline(points, colour) {
  const w = 96;
  const h = 28;
  const vals = points.map((p) => p.value);
  const min = Math.min(...vals);
  const max = Math.max(...vals);
  const span = max - min || 1;
  const pts = points.map((p, i) => (4 + (i / (points.length - 1)) * (w - 8)).toFixed(1) + ',' + (h - 4 - ((p.value - min) / span) * (h - 8)).toFixed(1)).join(' ');
  return '<svg class="spark" viewBox="0 0 ' + w + ' ' + h + '" aria-hidden="true"><polyline points="' + pts + '" fill="none" stroke="' + colour + '" stroke-width="2"></polyline></svg>';
}
