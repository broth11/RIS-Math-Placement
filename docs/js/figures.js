// Number lines (drawn here) and Desmos graphs (loaded from desmos.com).
(() => {
const NS = s => s.replace(/-/g, '−');

// "(-2,5] U {7}" -> [{lo,hi,lc,hc}]
function sets(src) {
  return src.split('U').map(s => s.trim()).filter(Boolean).map(s => {
    if (s === 'none') return null;
    if (s[0] === '{') { const v = +s.slice(1, -1); return {lo: v, hi: v, lc: true, hc: true}; }
    const [a, b] = s.slice(1, -1).split(',').map(x => x.trim());
    const num = x => x === '-oo' ? -Infinity : x === 'oo' ? Infinity : +x;
    return {lo: num(a), hi: num(b), lc: s[0] === '[', hc: s.at(-1) === ']'};
  }).filter(Boolean);
}
const words = L => L.length ? L.map(s => s.lo === s.hi ? `closed circle at ${s.lo}` :
  [s.lo === -Infinity ? 'shaded from the left end' : `${s.lc ? 'closed' : 'open'} circle at ${s.lo}`,
   s.hi === Infinity ? 'shaded to the right end' : `${s.hc ? 'closed' : 'open'} circle at ${s.hi}`].join(', ')).join('; and ') : 'nothing shaded';

// "-6 6 | (-2,5]" or "-6 6 2 | A: (..) | B: (..)". The third number is the tick step.
window.numberLine = src => {
  const [head, ...rows] = src.split('|').map(s => s.trim());
  const [lo, hi, st = 1] = head.split(/\s+/).map(Number);
  const named = rows.some(r => /^[^:({[]+:/.test(r));
  const W = 440, L = named ? 76 : 22, R = 22, RH = 34, H = rows.length * RH + 26;
  const X = v => L + (v - lo) / (hi - lo) * (W - L - R);
  let g = '', said = [];
  rows.forEach((r, i) => {
    const m = r.match(/^([^:({[]+):\s*(.*)$/), S = sets(m ? m[2] : r), y = 20 + i * RH;
    if (m) g += `<text x="2" y="${y + 5}" class="nl-n">${m[1]}</text>`;
    g += `<path class="nl-ax" d="M${L - 14} ${y}H${W - R + 14}"/><path class="nl-ah" d="M${L - 18} ${y}l8 -4.5v9zM${W - R + 18} ${y}l-8 -4.5v9z"/>`;
    for (let v = lo; v <= hi + 1e-9; v += st) g += `<path class="nl-ax" d="M${X(v)} ${y - 5}v10"/>`;
    for (const s of S) {
      const a = s.lo === -Infinity ? L - 12 : X(s.lo), b = s.hi === Infinity ? W - R + 12 : X(s.hi);
      g += `<path class="nl-on" d="M${a} ${y}H${b}"/>`;
      if (s.lo === -Infinity) g += `<path class="nl-oh" d="M${L - 20} ${y}l11 -6v12z"/>`;
      if (s.hi === Infinity) g += `<path class="nl-oh" d="M${W - R + 20} ${y}l-11 -6v12z"/>`;
    }
    for (const s of S) {
      if (isFinite(s.lo)) g += `<circle class="${s.lc ? 'nl-c' : 'nl-o'}" cx="${X(s.lo)}" cy="${y}" r="6"/>`;
      if (isFinite(s.hi) && s.hi !== s.lo) g += `<circle class="${s.hc ? 'nl-c' : 'nl-o'}" cx="${X(s.hi)}" cy="${y}" r="6"/>`;
    }
    said.push((m ? m[1] + ': ' : '') + words(S));
  });
  for (let v = lo; v <= hi + 1e-9; v += st) g += `<text class="nl-t" x="${X(v)}" y="${rows.length * RH + 15}">${NS(String(+v.toFixed(4)))}</text>`;
  return `<svg class="nl" viewBox="0 0 ${W} ${H}" role="img" aria-label="Number line from ${lo} to ${hi}. ${said.join('. ')}.">${g}</svg>`;
};

const COL = {blue: '#1d4f91', orange: '#c2410c', green: '#2e7d32', grey: '#6b7280'};
// In dark mode Desmos inverts every colour, so these are the opposites of the colours we want to see.
const COL_DARK = {blue: '#a73b22', orange: '#0f5faf', green: '#7c3e98', grey: '#5f5a55'};
const color = (it, t) => (t === 'dark' ? COL_DARK : COL)[it.color || 'blue'];
let loading;
const load = () => loading ||= new Promise((ok, no) => {
  if (window.Desmos) return ok();
  const s = document.createElement('script');
  s.src = `https://www.desmos.com/api/v1.11/calculator.js?apiKey=${window.DESMOS_KEY}`;
  s.onload = () => window.Desmos ? ok() : no(); s.onerror = no;
  document.head.append(s);
});
const live = new Set();
window.clearGraphs = () => { live.forEach(c => c.destroy()); live.clear(); };
window.themeGraphs = t => live.forEach(c => {
  c.updateSettings({invertedColors: t === 'dark'});
  c.setExpressions(c.items.map((it, i) => ({id: 'e' + i, color: color(it, t)})));
});

window.drawGraph = async (el, g) => {
  try { await load(); } catch (e) {
    loading = null;
    el.innerHTML = '<p class="nograph">The Desmos graph could not load. Check your connection, then reload the page.</p>';
    return;
  }
  if (!el.isConnected) return;
  el.textContent = '';
  const t = document.documentElement.dataset.theme;
  const c = Desmos.GraphingCalculator(el, {expressionsCollapsed: el.clientWidth < 620, settingsMenu: false, border: false,
    keypad: el.clientWidth >= 620, invertedColors: t === 'dark', autosize: true});
  const [left, right, bottom, top] = g.view;
  c.setMathBounds({left, right, bottom, top});
  c.setExpressions(g.items.map((it, i) => ({id: 'e' + i, latex: it.latex, color: color(it, t), hidden: !!it.hidden,
    ...(it.dashed && {lineStyle: Desmos.Styles.DASHED}),
    ...(it.label && {label: it.label, showLabel: true}),
    ...(it.slider && {sliderBounds: {min: it.slider[0], max: it.slider[1], step: it.slider[2]}})})));
  c.setDefaultState(c.getState());
  c.items = g.items;
  live.add(c);
};
})();
