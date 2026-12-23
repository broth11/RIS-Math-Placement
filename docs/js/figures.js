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

// Static figures in questions: "plot", "venn", "tree" and "normal". The format is in content/README.md.
const svg = (w, h, say, g) => `<svg class="fg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${say.replace(/"/g, '')}">${g}</svg>`;
const txt = (x, y, s, c = '', a = 'middle') => `<text x="${x}" y="${y}" class="${c}" text-anchor="${a}">${NS(String(s))}</text>`;
const pts = s => s.trim().split(/\s+/).map(p => p.split(',').map(Number));

// "x0 x1 y0 y1 | 1,-2,-3 | 2,0 | @ -1,0 3,0 | box left right height | tri 0,0 5,0 5,15"
// A list of numbers is a polynomial, highest power first. The second one is dashed.
function plot(src) {
  const [win, ...rows] = src.split('|').map(s => s.trim()), [x0, x1, y0, y1] = win.split(/\s+/).map(Number);
  const W = 400, H = 300, X = x => +((x - x0) / (x1 - x0) * W).toFixed(2), Y = y => +(H - (y - y0) / (y1 - y0) * H).toFixed(2);
  const nice = span => [1, 2, 5, 10, 20, 50].find(s => span / s <= 9), sx = nice(x1 - x0), sy = nice(y1 - y0);
  let g = '', top = '', say = [], n = 0;
  for (let v = Math.ceil(x0 / sx) * sx; v <= x1; v += sx) g += `<path class="fg-g" d="M${X(v)} 0V${H}"/>${v && v > x0 && v < x1 ? txt(X(v), Math.min(Y(0) + 15, H - 4), v, 'fg-t') : ''}`;
  for (let v = Math.ceil(y0 / sy) * sy; v <= y1; v += sy) g += `<path class="fg-g" d="M0 ${Y(v)}H${W}"/>${v && v > y0 && v < y1 ? txt(X(0) - 5, Y(v) + 4, v, 'fg-t', 'end') : ''}`;
  g += `<path class="fg-ax" d="M0 ${Y(0)}H${W}M${X(0)} 0V${H}"/>${txt(W - 8, Y(0) - 7, 'x', 'fg-v')}${txt(X(0) + 10, 13, 'y', 'fg-v')}`;
  for (const r of rows) {
    if (r[0] === '@') for (const [a, b] of pts(r.slice(1))) {
      const left = X(a) > W - 70;
      top += `<circle class="fg-p" cx="${X(a)}" cy="${Y(b)}" r="4.5"/>${txt(X(a) + (left ? -8 : 8), Y(b) + (b < 0 ? 20 : -8), `(${a}, ${b})`, 'fg-l', left ? 'end' : 'start')}`;
      say.push(`point (${a}, ${b})`);
    } else if (/^(box|tri)/.test(r)) {
      const b = r.slice(4), P = r[0] === 't' ? pts(b) : (([l, q, h]) => [[l, 0], [q, 0], [q, h], [l, h]])(b.split(/\s+/).map(Number));
      top += `<path class="fg-a" d="M${P.map(([a, c]) => `${X(a)} ${Y(c)}`).join('L')}Z"/>`;
      say.push(r[0] === 't' ? 'a shaded triangle under the curve' : 'a shaded rectangle under the curve');
    } else {
      const c = r.split(',').map(Number), f = x => c.reduce((s, k) => s * x + k, 0);
      let d = '', on = false;
      for (let i = 0; i <= 200; i++) {
        const x = x0 + (x1 - x0) * i / 200, y = f(x), ok = y > y0 - (y1 - y0) && y < y1 + (y1 - y0);
        if (ok) d += `${on ? 'L' : 'M'}${X(x)} ${Y(y)}`;
        on = ok;
      }
      g += `<path class="fg-c${n++ ? ' dash' : ''}" d="${d}"/>`;
      say.push(c.length === 2 ? 'a line' : `a curve of degree ${c.length - 1}`);
    }
  }
  return svg(W, H, `Graph for x from ${x0} to ${x1} and y from ${y0} to ${y1}, showing ${say.join(', ')}.`, g + top);
}
// "T C | 16 | 11 | 15 | 8": names, left only, both, right only, neither
function venn(src) {
  const [names, a, b, c, d] = src.split('|').map(s => s.trim()), [A, B] = names.split(' ');
  return svg(360, 210, `Venn diagram. ${A} only: ${a}. ${A} and ${B}: ${b}. ${B} only: ${c}. Neither: ${d}.`,
    `<rect class="fg-r" x="2" y="2" width="356" height="206" rx="6"/><circle class="fg-o" cx="140" cy="108" r="72"/><circle class="fg-o" cx="220" cy="108" r="72"/>
     ${txt(82, 40, A, 'fg-v')}${txt(278, 40, B, 'fg-v')}${txt(108, 114, a, 'fg-n')}${txt(180, 114, b, 'fg-n')}${txt(252, 114, c, 'fg-n')}${txt(334, 194, d, 'fg-n')}`);
}
// "B 5/9 > B 4/8, G 4/8 | G 4/9 > B 5/8, G 3/8"
function tree(src) {
  const br = s => { const i = s.trim().lastIndexOf(' '); return [s.trim().slice(0, i), s.trim().slice(i + 1)]; };
  const T = src.split('|').map(s => { const [a, b] = s.split('>'); return [br(a), b.split(',').map(br)]; });
  const leaves = T.reduce((n, t) => n + t[1].length, 0), H = leaves * 46 + 14;
  let k = 0, g = '', say = [];
  const mids = T.map(t => { const s = k; k += t[1].length; return (s + k - 1) / 2; }), Y = i => 30 + i * 46;
  k = 0;
  // The probability sits above the middle of its branch.
  const arm = (x, y, X2, y2, p) => `<path class="fg-ax" d="M${x} ${y}L${X2} ${y2}"/>${txt((x + X2) / 2, (y + y2) / 2 + (y2 <= y ? -8 : 18), p, 'fg-l')}`;
  T.forEach(([[n, p], L], i) => {
    const y = Y(mids[i]);
    g += arm(10, H / 2, 140, y, p) + txt(155, y + 5, n, 'fg-n');
    L.forEach(([m, q]) => { g += arm(172, y, 302, Y(k), q) + txt(318, Y(k) + 5, m, 'fg-n'); k++; say.push(`${n} (${p}) then ${m} (${q})`); });
  });
  return svg(345, H, `Tree diagram: ${say.join('; ')}.`, g);
}
// "mean sd | low high", where oo means no limit
function normal(src) {
  const [a, b] = src.split('|').map(s => s.trim()), [m, s] = a.split(' ').map(Number), W = 380, H = 170;
  const [lo, hi] = b.split(' ').map(v => v === 'oo' ? Infinity : v === '-oo' ? -Infinity : +v);
  const X = z => 190 + z * 52, Y = z => 138 - 118 * Math.exp(-z * z / 2);
  const run = (p, q) => { let d = ''; for (let i = 0; i <= 90; i++) { const z = p + (q - p) * i / 90; d += `${i ? 'L' : 'M'}${X(z).toFixed(1)} ${Y(z).toFixed(1)}`; } return d; };
  const p = Math.max((lo - m) / s, -3.4), q = Math.min((hi - m) / s, 3.4);
  let g = `<path class="fg-a" d="${run(p, q)}L${X(q)} 138L${X(p)} 138Z"/><path class="fg-c" d="${run(-3.4, 3.4)}"/><path class="fg-ax" d="M6 138H374M190 138V20"/>${txt(190, 158, m, 'fg-l')}`;
  for (const v of [lo, hi]) if (isFinite(v)) g += txt(X((v - m) / s), 158, v, 'fg-l');
  return svg(W, H, `Normal curve with mean ${m}. The area from ${lo === -Infinity ? 'the left end' : lo} to ${hi === Infinity ? 'the right end' : hi} is shaded.`, g);
}
window.figure = (kind, src) => ({plot, venn, tree, normal})[kind](src);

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
