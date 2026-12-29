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

// Static figures in questions and solutions. The format is in content/DIAGRAMS.md.
// They follow the house style of the IB past paper site: serif labels, italic variables, thin ink outlines, arrowheads on axes.
let uid = 0;
const svg = (w, h, say, g, x = 0, y = 0) => `<svg class="fg${/class="m[ri]"/.test(g) ? ' tex' : ''}" viewBox="${x} ${y} ${w} ${h}" style="--w:${Math.round(w)}px" role="img" aria-label="${(/\$/.test(say) ? plainly(say) : say).replace(/"/g, '').replace(/&/g, '&amp;').replace(/</g, '&lt;')}">${g}</svg>`;
// A letter on its own is a variable, so it is italic. "5 m" is a unit and "a line" is a word, so those stay upright.
const plain = s => NS(String(s)).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/(^|[^A-Za-z&])([a-zθπ])(?![A-Za-z;])/g, (m, b, c, i, all) => {
  const before = all.slice(0, i + b.length), after = all.slice(i + m.length);
  if (c === 'π' || (/ \($/.test(before) && 'mghsl'.includes(c) && /^[²³]?\)/.test(after)) || (/[\d)½¼¾⅓⅔²³] $/.test(before) && 'mghsl'.includes(c) && !/^ [=+−]/.test(after)) || (/[a-z]\/$/.test(before) && 'hs'.includes(c)) || (c === 'a' && /^ [A-Za-z]/.test(after)) || (c === 's' && /['’]$/.test(before))) return m;
  return `${b}<tspan font-style="italic">${c}</tspan>`;
}).replace(/(^|[^A-Za-z])(ab|ax|bx|kx|xy)(?![A-Za-z])/g, '$1<tspan font-style="italic">$2</tspan>');
// Maths between dollar signs, set in the KaTeX fonts like the maths in the text: letters italic, everything else upright.
// It knows letters, numbers, signs, the commands in SIGN, \bar and \hat on a letter, and one level of _ and ^.
const SIGN = {mu: 'μ', sigma: 'σ', theta: 'θ', ge: '≥', le: '≤', ne: '≠', approx: '≈', times: '×', cdot: '⋅', mid: '∣', pm: '±', infty: '∞'};
const tex = src => {
  let out = '', gap = 0, last = '';
  const put = (t, c, a = '') => { out += `<tspan class="${c}"${gap ? ` dx="${gap}em"` : ''}${a}>${t}</tspan>`; gap = 0; last = t; };
  const run = (s, small) => {
    for (const [all, cmd, arg, letter, num, script, group, one, sign] of s.matchAll(/\\([a-z]+|%)(?:\{([^}]*)\})?|([A-Za-z])|(\d[\d.,]*%?)|([_^])(?:\{([^}]*)\}|(\\[a-z]+|.))|(\S)/g)) {
      if (cmd === 'text') { gap ||= /^ /.test(arg) ? .25 : 0; put(arg.trim(), 'mr'); if (/ $/.test(arg)) gap = .25; }
      else if (cmd === 'bar' || cmd === 'hat') { put(arg, 'mi'); gap = -.54; put(cmd === 'bar' ? 'ˉ' : '^', 'mr', ` dy="${cmd === 'bar' ? 0 : -.02}em"`); gap = .04; }
      else if (script) {
        const d = script === '_' ? .22 : -.38;
        out += `<tspan dy="${d}em" class="ms">`; run(group ?? one, true); out += `</tspan><tspan dy="${-d * .72}em">\u200b</tspan>`;
      } else if (letter || cmd === 'mu' || cmd === 'sigma' || cmd === 'theta') put(letter || SIGN[cmd], 'mi');
      else if (num) put(num, 'mr');
      else {
        const t = cmd ? SIGN[cmd] || cmd : sign === '-' || sign === '−' ? '−' : sign.replace('&', '&amp;').replace('<', '&lt;');
        const w = small || !out ? 0 : /[=<>≥≤≠≈∣]|&lt;/.test(t) ? .28 : /[+−×±⋅]/.test(t) && last && !/[(=<>≥≤,∣]$/.test(last) ? .2 : 0;
        gap = w; put(t, 'mr'); gap = t === ',' ? .16 : w;
      }
    }
  };
  run(src); return out;
};
const isTex = s => /\$[^$]+\$/.test(s);
const rich = s => isTex(String(s)) ? String(s).split(/(\$[^$]+\$)/).map(b => b[0] === '$' && b.length > 1 ? tex(b.slice(1, -1)) : b && plain(b.replace(/^-(?=[a-z])/i, '\u2010'))).join('') : plain(s);
const plainly = s => String(s).replace(/\\(?:bar|hat|text)\{([^}]*)\}/g, '$1').replace(/\\([a-z]+)/g, (m, c) => SIGN[c] || c).replace(/[${}\\_^]/g, '');
const ISNUM = /^[−-]?[\d.,]+%?$/;
const txt = (x, y, s, c = '', a = 'middle') => {
  const at = `x="${+x.toFixed(1)}" y="${+y.toFixed(1)}"`, end = `text-anchor="${a}"`, t = rich(s);
  // Each piece of a LaTeX label would paint its clear edge over the piece before it, so the edge is drawn first, as its own layer.
  if (isTex(String(s)) && c) return `<text ${at} class="${c} halo" ${end} aria-hidden="true">${t}</text><text ${at} class="${c} flat" ${end}>${t}</text>`;
  return `<text ${at} class="${c}${ISNUM.test(s) ? ' num' : ''}" ${end}>${t}</text>`;
};
const pts = s => s.trim().split(/\s+/).map(p => p.split(',').map(Number));
const wide = s => (isTex(String(s)) ? plainly(s) : String(s)).length * 7.4;      // about how wide a label is
const f1 = v => +v.toFixed(2);
// An arrowhead at (x, y) pointing along (dx, dy).
const head = (x, y, dx, dy, c = 'fg-ah', r = 8) => {
  const n = Math.hypot(dx, dy) || 1, u = dx / n, v = dy / n;
  return `<path class="${c}" d="M${f1(x)} ${f1(y)}L${f1(x - u * r - v * r * .42)} ${f1(y - v * r + u * r * .42)}L${f1(x - u * r + v * r * .42)} ${f1(y - v * r - u * r * .42)}Z"/>`;
};
const ln = (x1, y1, x2, y2, c = 'fg-ax') => `<path class="${c}" d="M${f1(x1)} ${f1(y1)}L${f1(x2)} ${f1(y2)}"/>`;
const dimension = (x1, y1, x2, y2) => ln(x1, y1, x2, y2, 'fg-d') + head(x1, y1, x1 - x2, y1 - y2, 'fg-ah', 7) + head(x2, y2, x2 - x1, y2 - y1, 'fg-ah', 7);
// Where a label goes beside a point: n, ne, e, se, s, sw, w, nw.
const DIR = {n: [0, -1], ne: [.75, -.75], e: [1, 0], se: [.75, .75], s: [0, 1], sw: [-.75, .75], w: [-1, 0], nw: [-.75, -.75]};
const beside = (x, y, s, dir = 'ne', gap = 9) => {
  const [a, b] = DIR[dir];
  return txt(x + a * gap, y + b * gap + (b < 0 ? 0 : b ? 10 : 5), s, 'fg-l', a > .1 ? 'start' : a < -.1 ? 'end' : 'middle');
};

// A formula in x, such as "3*2^x - 1" or "sqrt(x + 4)", turned into a function. Multiplication signs may be left out: "2x".
function formula(src) {
  const T = src.match(/\d+\.?\d*|\.\d+|[a-z]+|[-+*/^()]/g) || [], F = {sqrt: Math.sqrt, abs: Math.abs, sin: Math.sin, cos: Math.cos, tan: Math.tan, asin: Math.asin, acos: Math.acos, atan: Math.atan, ln: Math.log, log: Math.log10, cbrt: Math.cbrt};
  let i = 0;
  const sum = () => { let a = prod(); while (T[i] === '+' || T[i] === '-') { const o = T[i++], l = a, r = prod(); a = o === '+' ? x => l(x) + r(x) : x => l(x) - r(x); } return a; };
  const prod = () => { let a = sign(); while (i < T.length && !'+-)'.includes(T[i])) { const o = '*/'.includes(T[i]) ? T[i++] : '*', l = a, r = sign(); a = o === '*' ? x => l(x) * r(x) : x => l(x) / r(x); } return a; };
  const sign = () => { if (T[i] === '-') { i++; const r = sign(); return x => -r(x); } return power(); };
  const power = () => { const l = atom(); if (T[i] !== '^') return l; i++; const r = sign(); return x => l(x) ** r(x); };
  const atom = () => {
    const t = T[i++];
    if (t === '(') { const r = sum(); i++; return r; }
    if (t === 'x') return x => x;
    if (t === 'e') return () => Math.E;
    if (t === 'pi') return () => Math.PI;
    if (F[t]) { i++; const r = sum(); i++; return x => F[t](r(x)); }
    if (isNaN(t)) throw Error(`figure: cannot read "${src}"`);
    return () => +t;
  };
  return sum();
}

// Leaves out the numbers on the axes that a point's label would cover.
const box = (x, y, a, s, size) => { const w = s.replace(/<[^>]*>/g, '').length * size * .5; return [a === 'start' ? +x : a === 'end' ? x - w : x - w / 2, y - size * .75, w, size]; };
const clear = (ticks, top) => {
  const all = s => [...s.matchAll(/<text x="([^"]+)" y="([^"]+)" class="(fg-[lt])(?: num| flat)?" text-anchor="(\w+)">(.*?)<\/text>/g)];
  const labels = all(top).filter(m => m[3] === 'fg-l').map(m => box(m[1], m[2], m[4], m[5], 16));
  return all(ticks).reduce((s, m) => {
    const [x, y, w, h] = box(m[1], m[2], m[4], m[5], 13);
    return labels.some(([a, b, c, d]) => x < a + c + 1 && a < x + w + 1 && y < b + d && b < y + h) ? s.replace(m[0], '') : s;
  }, ticks);
};

// "x0 x1 y0 y1 | item | item". The items are listed in content/README.md.
function plot(src) {
  const [win, ...rows] = src.split('|').map(s => s.trim()), [x0, x1, y0, y1] = win.split(/\s+/).map(Number);
  const get = k => rows.find(r => r.startsWith(k + ' '))?.slice(k.length + 1);
  const W = 400, H = 300, X = x => f1((x - x0) / (x1 - x0) * W), Y = y => f1(H - (y - y0) / (y1 - y0) * H);
  const nice = span => [.1, .2, .5, 1, 2, 5, 10, 20, 50, 100, 200, 500, 1e3, 2e3, 5e3, 1e4, 2e4, 5e4, 1e5].find(s => span / s <= 9);
  const pi = +get('pix') || 0;      // "pix 2": mark the x-axis every π/2
  let [sx, sy] = get('step') ? get('step').split(' ').map(Number) : [nice(x1 - x0), nice(y1 - y0)];
  if (pi) sx = Math.PI / pi;
  const piLabel = k => { let a = Math.abs(k), b = pi; for (let i = b; i > 1; i--) if (a % i === 0 && b % i === 0) { a /= i; b /= i; } return `${k < 0 ? '-' : ''}${a === 1 ? '' : a}π${b === 1 ? '' : '/' + b}`; };
  const bare = rows.includes('bare'), id = 'fc' + ++uid;      // bare: a geometry diagram, with no axes or grid
  const ox = X(Math.min(Math.max(0, x0), x1)), oy = Y(Math.min(Math.max(0, y0), y1)), num = v => String(+v.toFixed(4));
  let back = '', g = '', ticks = '', top = '', say = [], n = 0;
  if (!bare) {
    const every = rows.includes('grid'), gx = every && (x1 - x0) < 31 ? Math.min(1, sx) : sx, gy = every && (y1 - y0) < 31 ? Math.min(1, sy) : sy;
    for (let k = Math.ceil(x0 / gx - 1e-9); k * gx <= x1 + 1e-9; k++) back += `<path class="fg-g" d="M${X(k * gx)} 0V${H}"/>`;
    for (let k = Math.ceil(y0 / gy - 1e-9); k * gy <= y1 + 1e-9; k++) back += `<path class="fg-g" d="M0 ${Y(k * gy)}H${W}"/>`;
    const nox = rows.includes('noxt'), noy = rows.includes('noyt');
    for (let k = Math.ceil(x0 / sx - 1e-9); k * sx <= x1 + 1e-9; k++) if (k && !nox) ticks += ln(X(k * sx), oy - 3, X(k * sx), oy + 3) + txt(X(k * sx), oy + 17, pi ? piLabel(k) : num(k * sx), 'fg-t');
    for (let k = Math.ceil(y0 / sy - 1e-9); k * sy <= y1 + 1e-9; k++) if (k && !noy) ticks += ln(ox - 3, Y(k * sy), ox + 3, Y(k * sy)) + txt(ox - 7, Y(k * sy) + 4.5, num(k * sy), 'fg-t', 'end');
    if (!nox && !noy && x0 <= 0 && y0 <= 0 && !rows.some(r => /^(@|pt|dots|open).*(^|\s)0,0(\s|$)/.test(r))) ticks += txt(ox - 6, oy + 16, 0, 'fg-t', 'end');
    const xl = get('xl'), yl = get('yl');
    top += ln(0, oy, W + 8, oy) + head(W + 14, oy, 1, 0) + ln(ox, H, ox, -8) + head(ox, -14, 0, -1);
    if (!xl) top += txt(W + 21, oy + 5, 'x', 'fg-v');
    if (!yl) top += txt(ox + 13, -6, 'y', 'fg-v');
  }
  for (const r of rows) {
    const [, word, rest] = r.match(/^([a-z]+) ?(.*)$/) || [];
    const curve = (fx, fy, a, b, c = '') => {
      let d = '';
      for (let i = 0; i <= 200; i++) { const t = a + (b - a) * i / 200; d += `${i ? 'L' : 'M'}${X(fx(t))} ${Y(fy(t))}`; }
      g += `<path class="fg-c${c}" d="${d}"/>`;
    };
    // y as a function of x, broken wherever it leaves the window or has no value
    const trace = (f, a, b, c = '') => {
      let d = '', on = false;
      for (let i = 0; i <= 400; i++) {
        const x = a + (b - a) * i / 400, y = f(x), ok = y > y0 - (y1 - y0) * 2 && y < y1 + (y1 - y0) * 2;
        if (ok) d += `${on ? 'L' : 'M'}${X(x)} ${Y(y)}`;
        on = ok;
      }
      g += `<path class="fg-c${c}" d="${d}"/>`;
    };
    const poly = c => t => c.split(',').reduce((s, k) => s * t + +k, 0);
    if (['grid', 'bare', 'step', 'pix', 'xl', 'yl', 'noxt', 'noyt'].includes(word)) continue;
    else if (word === 'fn' || word === 'fd') {      // "fn 3*2^x" or "fn sqrt(x) ; 0 9", and "fd" for a dashed curve
      const [e, lim] = rest.split(';').map(v => v.trim()), [a, b] = lim ? lim.split(/\s+/).map(Number) : [x0, x1];
      trace(formula(e), a, b, word === 'fd' ? ' dash' : ''); say.push(`the ${word === 'fd' ? 'dashed ' : ''}graph of y = ${e}`);
    }
    else if (word === 'polar' || word === 'polard') {      // "polar 2+2*cos(x) ; 0 6.2832": r as a formula in x, the angle in radians
      const [e, lim] = rest.split(';').map(v => v.trim()), [a, b] = lim ? lim.split(/\s+/).map(Number) : [0, 2 * Math.PI], f = formula(e);
      curve(t => f(t) * Math.cos(t), t => f(t) * Math.sin(t), a, b, word === 'polard' ? ' dash' : ''); say.push(`the ${word === 'polard' ? 'dashed ' : ''}polar graph of r = ${e}, x being the angle`);
    }
    else if (word === 'under') {      // "under -x^2+4 ; 0 2": the area between a curve and the x-axis
      const [e, lim] = rest.split(';').map(v => v.trim()), f = formula(e), [a, b] = lim.split(/\s+/).map(Number);
      let d = `M${X(a)} ${Y(0)}`;
      for (let i = 0; i <= 120; i++) { const x = a + (b - a) * i / 120; d += `L${X(x)} ${Y(f(x))}`; }
      g += `<path class="fg-h" d="${d}L${X(b)} ${Y(0)}Z"/>`; say.push(`the area under the curve from ${a} to ${b} shaded`);
    }
    else if (word === 'root') {   // "root a,h,k,n": y = a times the nth root of (x - h), plus k
      const [a, h, k, n = 2] = rest.split(',').map(Number);
      // step in u, where x - h = u^n, so that the curve stays smooth where it is steep
      const u = t => Math.sign(t - h) * Math.abs(t - h) ** (1 / n), from = n % 2 ? u(x0) : 0;
      curve(v => h + v ** n, v => a * v + k, from, u(x1)); say.push(`a ${n % 2 ? 'cube' : 'square'} root curve`);
    }
    else if (word === 'rat') {    // "rat a,h,k": y = a / (x - h) + k, with its two asymptotes dashed
      const [a, h, k] = rest.split(',').map(Number), gap = Math.abs(a) / (3 * (y1 - y0)), f = t => a / (t - h) + k;
      g += `<path class="fg-s" d="M${X(h)} 0V${H}M0 ${Y(k)}H${W}"/>`;
      if (h > x0) curve(t => t, f, x0, h - gap);
      if (h < x1) curve(t => t, f, h + gap, x1);
      say.push(`a curve with two branches and asymptotes x = ${h} and y = ${k}`);
    }
    else if (word === 'line' || word === 'dash') { curve(t => t, poly(rest), x0, x1, word === 'dash' ? ' dash' : ''); say.push(word === 'dash' ? 'a dashed line' : 'a line'); }
    else if (word === 'vl' || word === 'vd') { curve(() => +rest, t => t, y0, y1, word === 'vd' ? ' dash' : ''); say.push(`a ${word === 'vd' ? 'dashed ' : ''}vertical line`); }
    else if (word === 'va' || word === 'ha') { g += word === 'va' ? `<path class="fg-s" d="M${X(+rest)} 0V${H}"/>` : `<path class="fg-s" d="M0 ${Y(+rest)}H${W}"/>`; say.push(`the dashed guide line ${word === 'va' ? 'x' : 'y'} = ${rest}`); }
    else if (word === 'abs') { const [a, h, k] = rest.split(',').map(Number), f = t => a * Math.abs(t - h) + k; curve(t => t, f, x0, h); curve(t => t, f, h, x1); say.push('a V-shaped graph'); }
    else if (word === 'par') { const [a, b, t] = rest.split(';').map(v => v.trim()), [lo, hi] = t.split(' ').map(Number); curve(poly(a), poly(b), lo, hi); say.push('a curve'); }
    else if (word === 'seg' || word === 'segd' || word === 'guide') {      // "segd" is a dashed piece of a graph, "guide" a thin dashed helper line
      const [a, b, ends = '--'] = rest.split(' '), P = pts(`${a} ${b}`);
      g += `<path class="${word === 'guide' ? 'fg-s' : word === 'seg' ? 'fg-c' : 'fg-c dash'}" d="M${P.map(([u, v]) => `${X(u)} ${Y(v)}`).join('L')}"/>`;
      P.forEach(([u, v], i) => { if (ends[i] !== '-') top += `<circle class="${ends[i] === 'o' ? 'nl-o' : 'nl-c'}" cx="${X(u)}" cy="${Y(v)}" r="5"/>`; });
      say.push(`a ${word === 'seg' ? '' : 'dashed '}segment from ${P[0].join(', ')} to ${P[1].join(', ')}`);
    }
    else if (word === 'arr') { const [[a, b], [c, d]] = pts(rest); top += ln(X(a), Y(b), X(c), Y(d), 'fg-k') + head(X(c), Y(d), X(c) - X(a), Y(d) - Y(b)); say.push(`an arrow from ${a}, ${b} to ${c}, ${d}`); }
    else if (word === 'slope') {      // "slope 0,1 2,5": the run and the rise between two points, each with its length
      const [[a, b], [c, d]] = pts(rest);
      g += `<path class="fg-s" d="M${X(a)} ${Y(b)}H${X(c)}V${Y(d)}"/>`;
      top += txt((X(a) + X(c)) / 2, Y(b) + (d > b ? 18 : -8), num(c - a), 'fg-l') + txt(X(c) + 7, (Y(b) + Y(d)) / 2 + 5, num(d - b), 'fg-l', 'start');
      say.push(`a run of ${num(c - a)} and a rise of ${num(d - b)}`);
    }
    else if (word === 'dots' || word === 'open') { for (const [a, b] of pts(rest)) top += `<circle class="${word === 'open' ? 'fg-po' : 'fg-p'}" cx="${X(a)}" cy="${Y(b)}" r="${word === 'open' ? 4.5 : 5}"/>`; say.push(`${word === 'open' ? 'open circles' : 'points'} at ` + rest.split(' ').map(v => `(${v.replace(',', ', ')})`).join(' ')); }
    else if (word === 'pt' || word === 'tag') {      // "pt 2,5 nw A": a point with a label on the side given. "tag" is the label alone.
      const [p, dir, ...s] = rest.split(' '), [[a, b]] = pts(p);
      if (word === 'pt') top += `<circle class="fg-p" cx="${X(a)}" cy="${Y(b)}" r="4.5"/>`;
      if (s.length) top += beside(X(a), Y(b), s.join(' '), dir);
      say.push(word === 'pt' ? `the point (${a}, ${b})${s.length ? ` labeled ${s.join(' ')}` : ''}` : `the label ${s.join(' ')}`);
    }
    else if (word === 'name') { const [p, ...n] = rest.split(' '), [[a, b]] = pts(p); top += txt(X(a), Y(b), n.join(' '), 'fg-l'); say.push(`the label ${n.join(' ')}`); }
    else if (word === 'poly' || word === 'image') {      // a shaded shape, or its image after a move (dashed)
      g += `<path class="${word === 'poly' ? 'fg-a' : 'fg-i'}" d="M${pts(rest).map(([a, c]) => `${X(a)} ${Y(c)}`).join('L')}Z"/>`;
      say.push(`a ${word === 'poly' ? 'shaded' : 'dashed'} shape with corners ${rest.split(' ').map(v => `(${v.replace(',', ', ')})`).join(' ')}`);
    }
    else if (word === 'half' || word === 'halfx') {
      const [c, op] = rest.split(' '), d = op.length > 1 ? '' : ' dash', up = op[0] === '>';
      if (word === 'half') {
        const f = poly(c), e = up ? y1 : y0;
        const far = up ? Math.max(e, f(x0), f(x1)) : Math.min(e, f(x0), f(x1));   // past the edge, where it is cut off
        g += `<path class="fg-h" d="M${X(x0)} ${Y(f(x0))}L${X(x1)} ${Y(f(x1))}V${Y(far)}H${X(x0)}Z"/>`;
        curve(t => t, f, x0, x1, d);
      } else { g += `<path class="fg-h" d="M${X(+c)} 0H${up ? W : 0}V${H}H${X(+c)}Z"/>`; curve(() => +c, t => t, y0, y1, d); }
      say.push(`a ${d ? 'dashed' : 'solid'} line with the side ${word === 'half' ? (up ? 'above' : 'below') : (up ? 'to the right' : 'to the left')} shaded`);
    }
    else if (r[0] === '@') for (const [a, b] of pts(r.slice(1))) {
      const left = X(a) > W - 60;
      top += `<circle class="fg-p" cx="${X(a)}" cy="${Y(b)}" r="4.5"/>${txt(X(a) + (left ? -8 : 8), Y(b) + (b < 0 ? 20 : -8), `(${a}, ${b})`, 'fg-l', left ? 'end' : 'start')}`;
      say.push(`point (${a}, ${b})`);
    } else if (/^(box|tri)/.test(r)) {
      const b = r.slice(4), P = r[0] === 't' ? pts(b) : (([l, q, h]) => [[l, 0], [q, 0], [q, h], [l, h]])(b.split(/\s+/).map(Number));
      g += `<path class="fg-a" d="M${P.map(([a, c]) => `${X(a)} ${Y(c)}`).join('L')}Z"/>`;
      say.push(r[0] !== 't' ? 'a shaded rectangle under the curve' : bare || P.length > 3 ? 'a shaded shape' : 'a shaded triangle');
    } else {
      const c = r.split(',').map(Number);
      if (c.some(isNaN)) throw Error(`figure: cannot read "${r}" in "${src}"`);
      trace(x => c.reduce((s, k) => s * x + k, 0), x0, x1, n++ ? ' dash' : '');
      say.push(c.length === 2 ? 'a line' : `a curve of degree ${c.length - 1}`);
    }
  }
  if (bare) return svg(W, H, `Diagram showing ${say.join(', ')}.`, g + top);
  const xl = get('xl'), yl = get('yl'), yw = ox < 34 ? 46 - ox : 12, low = oy > H - 24 ? 22 : 6;      // room for numbers outside the grid
  if (xl) top += txt(W / 2, H + low + 14, xl, 'fg-x');
  if (yl) top += `<text class="fg-x" text-anchor="middle" transform="translate(${f1(-yw - 6)} ${H / 2}) rotate(-90)">${rich(yl)}</text>`;
  const L = yw + (yl ? 22 : 0), B = low + (xl ? 22 : 0);
  return svg(W + L + 32, H + B + 26, `Graph for x from ${x0} to ${x1} and y from ${y0} to ${y1}${xl ? `, with ${xl} across` : ''}${yl ? ` and ${yl} up` : ''}, showing ${say.join(', ')}.`,
    `<clipPath id="${id}"><path d="M0 0H${W}V${H}H0Z"/></clipPath>${back}<g clip-path="url(#${id})">${g}</g>${clear(ticks, top)}${top}`, -L, -26);
}

// A drawing without axes, for geometry: "x0 x1 y0 y1 | item | item". Write "auto" for the window to fit it to the drawing.
// The items are listed in content/README.md.
function geo(src) {
  const [win, ...rows] = src.split('|').map(s => s.trim());
  const items = rows.map(r => { const m = r.match(/^([a-z]+) (.*)$/); if (!m) throw Error(`figure: cannot read "${r}" in "${src}"`); return m.slice(1); });
  let x0, x1, y0, y1, k, W = 400, P = 0;
  if (win.startsWith('auto')) {
    const all = items.flatMap(([w, r]) => {
      if (w === 'circ') { const [c, q] = r.split(' '), [[a, b]] = pts(c); return [[a - +q, b - +q], [a + +q, b + +q]]; }
      if (w === 'north') { const [c, q] = r.split(' '), [[a, b]] = pts(c); return [[a, b], [a, b + +q]]; }
      return (r.match(/(^|\s)-?[\d.]+,-?[\d.]+/g) || []).map(s => s.trim().split(',').map(Number));
    });
    const xs = all.map(p => p[0]), ys = all.map(p => p[1]), [, mw = 300, mh = 200] = win.split(' ').map(Number);
    x0 = Math.min(...xs); x1 = Math.max(...xs); y0 = Math.min(...ys); y1 = Math.max(...ys);
    k = Math.min(mw / (x1 - x0 || 1), mh / (y1 - y0 || 1)); P = 34;
  } else { [x0, x1, y0, y1] = win.split(/\s+/).map(Number); k = W / (x1 - x0); }
  const X = x => f1((x - x0) * k), Y = y => f1((y1 - y) * k);
  const path = P => 'M' + P.map(([a, b]) => `${X(a)} ${Y(b)}`).join('L');
  const toward = ([a, b], [c, d], r) => { const n = Math.hypot(c - a, d - b); return [a + (c - a) / n * r / k, b + (d - b) / n * r / k]; };
  let g = '', top = '', say = [], lo = 0, hi = (x1 - x0) * k;
  const put = (x, y, s, a) => { const w = wide(s); lo = Math.min(lo, x - (a === 'end' ? w : a === 'start' ? 0 : w / 2)); hi = Math.max(hi, x + (a === 'start' ? w : a === 'end' ? 0 : w / 2)); say.push(s); return txt(x, y, s, 'fg-l', a); };
  for (const [word, rest] of items) {
    if (word === 'poly') g += `<path class="fg-o" d="${path(pts(rest))}Z"/>`;
    else if (word === 'plain') g += `<path class="fg-ax" d="${path(pts(rest))}Z"/>`;
    else if (word === 'part') g += `<path class="fg-a" d="${path(pts(rest))}Z"/>`;
    else if (word === 'seg' || word === 'dash') g += `<path class="${word === 'seg' ? 'fg-ax' : 'fg-s'}" d="${path(pts(rest))}"/>`;
    else if (word === 'bold') g += `<path class="fg-c" d="${path(pts(rest))}"/>`;
    else if (word === 'arr') { const Q = pts(rest), [a, b] = Q.slice(-2); g += `<path class="fg-ax" d="${path(Q)}"/>` + head(X(b[0]), Y(b[1]), b[0] - a[0], a[1] - b[1]); }
    else if (word === 'circ') { const [c, q] = rest.split(' '), [[a, b]] = pts(c); g += `<circle class="fg-o" cx="${X(a)}" cy="${Y(b)}" r="${f1(+q * k)}"/>`; }
    else if (word === 'dot') for (const [a, b] of pts(rest)) top += `<circle class="fg-pk" cx="${X(a)}" cy="${Y(b)}" r="3.2"/>`;
    else if (word === 'north') { const [c, q] = rest.split(' '), [[a, b]] = pts(c), y = Y(b + +q); g += ln(X(a), Y(b), X(a), y + 4) + head(X(a), y, 0, -1); top += put(X(a), y - 6, 'N'); }
    else if (word === 'rt') {
      const [v, a, b] = pts(rest), p = toward(v, a, 11), q = toward(v, b, 11);
      g += `<path class="fg-ax" d="${path([p, [p[0] + q[0] - v[0], p[1] + q[1] - v[1]], q])}"/>`;
    } else if (word === 'arc' || word === 'ang') {      // "ang v a b 35°": an angle mark at v with its size
      const [A, B, C, ...s] = rest.split(' '), [v, a, b] = pts(`${A} ${B} ${C}`), t = s.join(' ');
      const p = toward(v, a, 1), q = toward(v, b, 1), open = Math.acos(Math.max(-1, Math.min(1, ((p[0] - v[0]) * (q[0] - v[0]) + (p[1] - v[1]) * (q[1] - v[1])) * k * k)));
      const R = word === 'arc' ? 26 : Math.min(24, .42 * k * Math.min(Math.hypot(a[0] - v[0], a[1] - v[1]), Math.hypot(b[0] - v[0], b[1] - v[1])));
      const P1 = toward(v, a, R), Q1 = toward(v, b, R), turn = (P1[0] - v[0]) * (Q1[1] - v[1]) - (P1[1] - v[1]) * (Q1[0] - v[0]);
      g += `<path class="fg-ax" d="M${X(P1[0])} ${Y(P1[1])}A${f1(R)} ${f1(R)} 0 0 ${turn > 0 ? 0 : 1} ${X(Q1[0])} ${Y(Q1[1])}"/>`;
      if (t) {      // far enough along the middle of the angle for the label to fit between the sides
        const m = [(p[0] + q[0]) / 2 - v[0], (p[1] + q[1]) / 2 - v[1]], n = Math.hypot(...m) || 1, ux = m[0] / n, uy = -m[1] / n, w = wide(t);
        const need = (Math.abs(uy) * w / 2 + Math.abs(ux) * 7 + 3) / Math.max(.12, Math.sin(open / 2)) , far = Math.max(R + 4 + Math.abs(ux) * w / 2 + Math.abs(uy) * 7, Math.min(need, R + 62));
        top += put(X(v[0]) + ux * far, Y(v[1]) + uy * far + 5, t);
      }
    } else if (word === 'bear') {      // "bear 0,0 62 062°": a bearing, turning clockwise from north
      const [c, d, ...s] = rest.split(' '), [[a, b]] = pts(c), t = +d * Math.PI / 180, R = 22, cx = X(a), cy = Y(b);
      g += `<path class="fg-ax" d="M${cx} ${f1(cy - R)}A${R} ${R} 0 ${+d > 180 ? 1 : 0} 1 ${f1(cx + R * Math.sin(t))} ${f1(cy - R * Math.cos(t))}"/>`;
      if (s.length) { const m = t / 2, w = wide(s.join(' ')), far = R + 5 + Math.abs(Math.sin(m)) * w / 2 + Math.abs(Math.cos(m)) * 8; top += put(cx + far * Math.sin(m), cy - far * Math.cos(m) + 5, s.join(' ')); }
    } else if (word === 'side' || word === 'dim') {      // "side a b text": a label to the left of the way from a to b. "dim" also draws a measuring line there.
      const [A, B, ...s] = rest.split(' '), [a, b] = pts(`${A} ${B}`), t = s.join(' '), dx = X(b[0]) - X(a[0]), dy = Y(b[1]) - Y(a[1]), n = Math.hypot(dx, dy), nx = dy / n, ny = -dx / n, o = word === 'dim' ? 15 : 0;
      if (o) g += dimension(X(a[0]) + nx * o, Y(a[1]) + ny * o, X(b[0]) + nx * o, Y(b[1]) + ny * o);
      const an = Math.abs(nx) > .35 ? (nx > 0 ? 'start' : 'end') : 'middle', gap = o + 7;
      top += put((X(a[0]) + X(b[0])) / 2 + nx * gap, (Y(a[1]) + Y(b[1])) / 2 + ny * gap + 5 + ny * 6, t, an);
    } else if (word === 'tick' || word === 'para') {      // "tick a b 2": equal-length marks. "para a b": an arrow for parallel lines.
      const [A, B, c = 1] = rest.split(' '), [a, b] = pts(`${A} ${B}`), dx = X(b[0]) - X(a[0]), dy = Y(b[1]) - Y(a[1]), n = Math.hypot(dx, dy), u = dx / n, v = dy / n;
      for (let i = 0; i < +c; i++) {
        const s = n / 2 + (i - (c - 1) / 2) * 5, x = X(a[0]) + u * s, y = Y(a[1]) + v * s;
        g += word === 'tick' ? ln(x - v * 6, y + u * 6, x + v * 6, y - u * 6) : `<path class="fg-ax" d="M${f1(x - u * 5 - v * 5)} ${f1(y - v * 5 + u * 5)}L${f1(x)} ${f1(y)}L${f1(x - u * 5 + v * 5)} ${f1(y - v * 5 - u * 5)}"/>`;
      }
    } else if (word === 'tag' || word === 'pt') {      // "tag 0,0 sw A": a label beside a point. "pt" also draws the point.
      const [p, dir, ...s] = rest.split(' '), [[a, b]] = pts(p), [u, v] = DIR[dir], t = s.join(' ');
      if (word === 'pt') top += `<circle class="fg-pk" cx="${X(a)}" cy="${Y(b)}" r="3.2"/>`;
      top += put(X(a) + u * 8, Y(b) + v * 8 + (v < 0 ? 0 : v ? 10 : 5), t, u > .1 ? 'start' : u < -.1 ? 'end' : 'middle');
    } else if (word === 'name') {
      const [p, ...n] = rest.split(' '), [[a, b]] = pts(p);
      top += put(X(a), Y(b) + 5, n.join(' '));
    } else throw Error(`figure: no item "${word}" in "${src}"`);
  }
  const hgt = f1((y1 - y0) * k), what = `Diagram labeled ${say.join(', ')}.`;
  if (!P) return svg(W, hgt, what, g + top);
  lo = Math.min(lo - 6, -12); hi = Math.max(hi + 6, (x1 - x0) * k + 12);
  return svg(f1(hi - lo), hgt + 2 * P - 8, what, g + top, f1(lo), 4 - P);
}

// Solids: "cyl 4 9 | r 4 cm | h 9 cm". Another solid in the list starts a new drawing beside the first, on the same scale.
// The solids and their labels are listed in content/DIAGRAMS.md.
const SOLIDS = {cyl: 2, cone: 2, sph: 1, hemi: 1, caps: 2, pipe: 3, box: 3, pyr: 2};
function solid(src) {
  const all = [];
  for (const r of src.split('|').map(s => s.trim())) {
    const [w, ...a] = r.split(/\s+/);
    if (SOLIDS[w]) all.push({k: w, a: a.map(Number), t: {}}); else all.at(-1).t[w] = a.join(' ');
  }
  const flat = .26, sl = .42, up = .3;      // how much a circle is flattened, and how far a box leans back
  const size = ({k, a}) => k === 'box' ? [a[0] + a[1] * sl, a[2] + a[1] * up] : k === 'pyr' ? [a[0] * (1 + sl), a[1] + a[0] * up / 2]
    : k === 'sph' ? [2 * a[0], 2 * a[0]] : k === 'hemi' ? [2 * a[0], a[0] * (1 + flat)] : k === 'caps' ? [2 * a[0], a[1]] : k === 'pipe' ? [2 * a[0], a[2] + 2 * a[0] * flat]
    : k === 'cone' ? [2 * a[0], a[1] + a[0] * flat] : [2 * a[0], a[1] + 2 * a[0] * flat];
  const S = all.map(size), room = 400 - 74 * (all.length - 1), k = Math.min(172 / Math.max(...S.map(s => s[1])), (all.length > 1 ? room : 230) / S.reduce((t, s) => t + s[0], 0));
  const under = all.some(o => o.t.d || (o.k === 'cone' && o.t.r) || o.t.w) ? 44 : 24;      // where captions go
  const base = Math.max(...S.map(s => s[1])) * k, id = 'sg' + ++uid;
  let g = `<defs><linearGradient id="${id}"><stop class="fg-g1" offset="0"/><stop class="fg-g2" offset=".45"/><stop class="fg-g1" offset="1"/></linearGradient><radialGradient id="${id}r" cx=".36" cy=".32" r=".75"><stop class="fg-g2" offset="0"/><stop class="fg-g1" offset="1"/></radialGradient></defs>`;
  let x = 0, lo = 0, hi = 0, topY = 0, low = base, say = [];
  const F = `fill="url(#${id})"`, FR = `fill="url(#${id}r)"`;
  const L = (px, py, s, a = 'middle') => { const w = wide(s); lo = Math.min(lo, px - (a === 'end' ? w : a === 'start' ? 0 : w / 2)); hi = Math.max(hi, px + (a === 'start' ? w : a === 'end' ? 0 : w / 2)); topY = Math.min(topY, py - 14); low = Math.max(low, py + 5); return txt(px, py, s, 'fg-l', a); };
  const across = (a, b, y, s, below) => dimension(a, y, b, y) + L((a + b) / 2, y + (below ? 18 : -8), s);
  const down = (px, a, b, s, right = 1) => dimension(px, a, px, b) + L(px + 8 * right, (a + b) / 2 + 5, s, right > 0 ? 'start' : 'end');
  const stem = (px, a, b) => ln(px, a, px, b, 'fg-d');
  const edge = (px, a, b) => ln(px, a, px, b, 'fg-d');
  const E = (cx, cy, rx, ry, dashed) => dashed      // an ellipse whose back half is hidden
    ? `<path class="fg-e" d="M${f1(cx - rx)} ${f1(cy)}A${f1(rx)} ${f1(ry)} 0 0 0 ${f1(cx + rx)} ${f1(cy)}"/><path class="fg-e dash" d="M${f1(cx - rx)} ${f1(cy)}A${f1(rx)} ${f1(ry)} 0 0 1 ${f1(cx + rx)} ${f1(cy)}"/>`
    : `<ellipse class="fg-e" cx="${f1(cx)}" cy="${f1(cy)}" rx="${f1(rx)}" ry="${f1(ry)}"/>`;
  const dot = (px, py) => `<circle class="fg-pk" cx="${f1(px)}" cy="${f1(py)}" r="2.8"/>`;
  all.forEach((o, i) => {
    const {k: w, a, t} = o, [sw, sh] = S[i].map(v => v * k), b = base, name = {cyl: 'cylinder', cone: 'cone', sph: 'sphere', hemi: 'half sphere', caps: 'cylinder with a half sphere on each end', pipe: 'pipe', box: 'box', pyr: 'square pyramid'}[w];
    say.push(`a ${name}${Object.keys(t).length ? ` labeled ${Object.entries(t).filter(([q]) => q !== 'fill').map(([, v]) => v).join(', ')}` : ''}`);
    hi = Math.max(hi, x + sw);
    if (w === 'cyl' || w === 'pipe') {
      const r = a[0] * k, q = r * flat, h = a[w === 'pipe' ? 2 : 1] * k, cx = x + r, y2 = b - q, y1 = y2 - h;
      g += `<path class="fg-w" ${F} d="M${f1(x)} ${f1(y1)}V${f1(y2)}A${f1(r)} ${f1(q)} 0 0 0 ${f1(x + 2 * r)} ${f1(y2)}V${f1(y1)}A${f1(r)} ${f1(q)} 0 0 1 ${f1(x)} ${f1(y1)}Z"/>`;
      if (t.fill) { const yf = y2 - h * +t.fill; g += `<path class="fg-wt" d="M${f1(x)} ${f1(yf)}V${f1(y2)}A${f1(r)} ${f1(q)} 0 0 0 ${f1(x + 2 * r)} ${f1(y2)}V${f1(yf)}A${f1(r)} ${f1(q)} 0 0 0 ${f1(x)} ${f1(yf)}"/>` + E(cx, yf, r, q); }
      g += `<ellipse class="fg-lid" cx="${f1(cx)}" cy="${f1(y1)}" rx="${f1(r)}" ry="${f1(q)}"/><path class="fg-e dash" d="M${f1(x)} ${f1(y2)}A${f1(r)} ${f1(q)} 0 0 1 ${f1(x + 2 * r)} ${f1(y2)}"/>`;
      if (w === 'pipe') {
        const n = a[1] * k, m = n * flat;
        g += `<ellipse class="fg-hole" cx="${f1(cx)}" cy="${f1(y1)}" rx="${f1(n)}" ry="${f1(m)}"/><path class="fg-e dash" d="M${f1(cx - n)} ${f1(y1)}V${f1(y2)}A${f1(n)} ${f1(m)} 0 0 0 ${f1(cx + n)} ${f1(y2)}V${f1(y1)}M${f1(cx - n)} ${f1(y2)}A${f1(n)} ${f1(m)} 0 0 1 ${f1(cx + n)} ${f1(y2)}"/>`;
        if (t.r) g += dot(cx, y1) + stem(cx, y1, y1 - q - 20) + edge(cx - n, y1, y1 - q - 20) + across(cx - n, cx, y1 - q - 14, t.r);
        if (t.R) g += dot(cx, y1) + stem(cx, y1, y1 - q - 20) + edge(cx + r, y1, y1 - q - 20) + across(cx, cx + r, y1 - q - 14, t.R);
      } else if (t.r) g += dot(cx, y1) + stem(cx, y1, y1 - q - 18) + edge(cx + r, y1, y1 - q - 18) + across(cx, cx + r, y1 - q - 12, t.r);
      if (t.d) g += edge(x, y2, b + 18) + edge(x + 2 * r, y2, b + 18) + across(x, x + 2 * r, b + 12, t.d, true);
      if (t.h) g += ln(x + 2 * r + 4, y1, x + 2 * r + 22, y1, 'fg-d') + ln(x + 2 * r + 4, y2, x + 2 * r + 22, y2, 'fg-d') + down(x + 2 * r + 16, y1, y2, t.h);
    } else if (w === 'cone') {
      const r = a[0] * k, q = r * flat, h = a[1] * k, cx = x + r, y2 = b - q, y1 = y2 - h, s = h > q ? Math.sqrt(1 - (q / h) ** 2) : 1, ty = y2 - q * q / h;   // where the edges touch the base
      const flip = t.tip === 'down', M = v => flip ? y1 + y2 - v : v, sy = M(ty), yb = M(y2), ya = M(y1), sweep = flip ? 0 : 1;
      if (flip) {
        g += `<path class="fg-w" ${F} d="M${f1(cx - r * s)} ${f1(sy)}L${f1(cx)} ${f1(ya)}L${f1(cx + r * s)} ${f1(sy)}A${f1(r)} ${f1(q)} 0 0 1 ${f1(cx - r * s)} ${f1(sy)}"/><ellipse class="fg-lid" cx="${f1(cx)}" cy="${f1(yb)}" rx="${f1(r)}" ry="${f1(q)}"/>`;
        if (t.r) g += dot(cx, yb) + stem(cx, yb, yb - q - 18) + edge(cx + r, yb, yb - q - 18) + across(cx, cx + r, yb - q - 12, t.r);
      } else {
        g += `<path class="fg-w" ${F} d="M${f1(cx - r * s)} ${f1(sy)}L${f1(cx)} ${f1(ya)}L${f1(cx + r * s)} ${f1(sy)}A${f1(r)} ${f1(q)} 0 1 1 ${f1(cx - r * s)} ${f1(sy)}"/><path class="fg-e dash" d="M${f1(cx - r * s)} ${f1(sy)}A${f1(r)} ${f1(q)} 0 0 1 ${f1(cx + r * s)} ${f1(sy)}"/>`;
        g += ln(cx, ya, cx, yb, 'fg-s') + dot(cx, yb);
        if (t.r) g += stem(cx, yb + 4, b + 18) + edge(cx + r, yb, b + 18) + across(cx, cx + r, b + 12, t.r, true);
        if (t.d) g += edge(x, yb, b + 18) + edge(x + 2 * r, yb, b + 18) + across(x, x + 2 * r, b + 12, t.d, true);
      }
      if (t.s) g += L(cx + r / 2 + 10, (ya + yb) / 2, t.s, 'start');
      if (t.h) g += t.s ? L(cx - 6, yb - h * .3, t.h, 'end') : ln(cx + (flip ? r + 4 : 4), y1, x + 2 * r + 22, y1, 'fg-d') + ln(flip ? cx + 4 : x + 2 * r + 4, y2, x + 2 * r + 22, y2, 'fg-d') + down(x + 2 * r + 16, y1, y2, t.h);
    } else if (w === 'sph') {
      const r = a[0] * k, cx = x + r, cy = b - r;
      g += `<circle class="fg-w" ${FR} cx="${f1(cx)}" cy="${f1(cy)}" r="${f1(r)}"/>` + E(cx, cy, r, r * flat * .8, true);
      if (t.r) g += dot(cx, cy) + ln(cx, cy, cx + r * .77, cy - r * .64, 'fg-k') + L(cx + r * .3 - 4, cy - r * .32 - 8, t.r, 'end');
      if (t.d) g += edge(x, cy, b + 18) + edge(x + 2 * r, cy, b + 18) + across(x, x + 2 * r, b + 12, t.d, true);
    } else if (w === 'hemi') {
      const r = a[0] * k, q = r * flat, cx = x + r, y1 = b - r;
      g += `<path class="fg-w" ${FR} d="M${f1(x)} ${f1(y1)}A${f1(r)} ${f1(r)} 0 0 0 ${f1(x + 2 * r)} ${f1(y1)}A${f1(r)} ${f1(q)} 0 0 1 ${f1(x)} ${f1(y1)}Z"/><ellipse class="fg-lid" cx="${f1(cx)}" cy="${f1(y1)}" rx="${f1(r)}" ry="${f1(q)}"/>`;
      if (t.r) g += dot(cx, y1) + stem(cx, y1, y1 - q - 18) + edge(cx + r, y1, y1 - q - 18) + across(cx, cx + r, y1 - q - 12, t.r);
    } else if (w === 'caps') {
      const r = a[0] * k, q = r * flat, cx = x + r, y1 = b - a[1] * k + r, y2 = b - r;
      g += `<path class="fg-w" ${F} d="M${f1(x)} ${f1(y1)}A${f1(r)} ${f1(r)} 0 0 1 ${f1(x + 2 * r)} ${f1(y1)}V${f1(y2)}A${f1(r)} ${f1(r)} 0 0 1 ${f1(x)} ${f1(y2)}Z"/>` + E(cx, y1, r, q, true) + E(cx, y2, r, q, true);
      if (t.r) g += dot(cx, y2) + stem(cx, y2, b + 18) + edge(cx + r, y2, b + 18) + across(cx, cx + r, b + 12, t.r, true);
      if (t.l) g += ln(x - 22, y1 - r, cx - 4, y1 - r, 'fg-d') + ln(x - 22, y2 + r, cx - 4, y2 + r, 'fg-d') + down(x - 16, y1 - r, y2 + r, t.l, -1);
      if (t.h) g += ln(x + 2 * r + 4, y1, x + 2 * r + 22, y1, 'fg-d') + ln(x + 2 * r + 4, y2, x + 2 * r + 22, y2, 'fg-d') + down(x + 2 * r + 16, y1, y2, t.h);
    } else if (w === 'box' || w === 'pyr') {
      const wd = a[0] * k, dx = (w === 'box' ? a[1] : a[0]) * k * sl, dy = (w === 'box' ? a[1] : a[0]) * k * up, h = a[w === 'box' ? 2 : 1] * k;
      const A = [x, b], B = [x + wd, b], C = [x + wd + dx, b - dy], D = [x + dx, b - dy], P = L => L.map(p => p.map(f1).join(' ')).join('L');
      if (w === 'box') {
        const [a1, b1, c1, d1] = [A, B, C, D].map(([u, v]) => [u, v - h]);
        g += `<path class="fg-w" ${F} d="M${P([A, B, b1, a1])}Z"/><path class="fg-lid" d="M${P([a1, b1, c1, d1])}Z"/><path class="fg-sd" d="M${P([B, C, c1, b1])}Z"/><path class="fg-e dash" d="M${P([A, D, C])}M${P([D, d1])}"/>`;
        if (t.bd) g += ln(...A, ...C, 'fg-k') + L((A[0] + C[0]) / 2 + 2, (A[1] + C[1]) / 2 - 7, t.bd);
        if (t.sd) g += ln(...A, ...c1, 'fg-c thin') + L((A[0] + c1[0]) / 2 - 6, (A[1] + c1[1]) / 2 - 6, t.sd, 'end');
        if (t.h) g += t.bd || t.sd ? L(c1[0] + 7, (c1[1] + C[1]) / 2 + 5, t.h, 'start') : L(x - 7, b - h / 2 + 5, t.h, 'end');
      } else {
        const T = [(A[0] + C[0]) / 2, (A[1] + C[1]) / 2 - h], O = [T[0], T[1] + h];
        g += `<path class="fg-w" ${F} d="M${P([A, B, T])}Z"/><path class="fg-sd" d="M${P([B, C, T])}Z"/><path class="fg-e dash" d="M${P([A, D, C])}M${P([D, T])}"/>`;
        if (t.h) g += ln(...T, ...O, 'fg-s') + dot(...O) + L(O[0] - 6, O[1] - h * .3, t.h, 'end');
        if (t.bd) g += ln(...O, ...C, 'fg-s');
        if (t.s) g += L((C[0] + T[0]) / 2 + 9, (C[1] + T[1]) / 2, t.s, 'start');
      }
      if (t.w) g += L(x + wd / 2, b + 18, t.w);
      if (t.d) g += L((B[0] + C[0]) / 2 + 8, (B[1] + C[1]) / 2 + 13, t.d, 'start');
    }
    if (t.cap) g += txt(x + sw / 2, base + under, t.cap, 'fg-x');
    x += sw + 74;
    if (i < all.length - 1) hi = Math.max(hi, x);
  });
  if (all.some(o => o.t.cap)) low = Math.max(low, base + under + 4);
  return svg(f1(hi - lo + 16), f1(low - topY + 12), `Diagram of ${say.join(' and ')}.`, g, f1(lo - 8), f1(topY - 6));
}

// Box-and-whisker plots over one number line: "0 20 2 | 3 5 8 12 18 | label", with more plots after more bars.
function boxplot(src) {
  const [a, ...rows] = src.split('|').map(s => s.trim()), [lo, hi, st] = a.split(/\s+/).map(Number), xl = rows.find(r => r.startsWith('xl '))?.slice(3);
  const P = [];
  for (const r of rows) if (/^-?[\d.]+( -?[\d.]+){4}$/.test(r)) P.push([r.split(' ').map(Number), '', []]); else if (r.startsWith('out ')) P.at(-1)[2] = r.slice(4).split(/\s+/).map(Number); else if (!r.startsWith('xl ')) P.at(-1)[1] = r;
  const lab = Math.max(0, ...P.map(p => wide(p[1]))) + 10, W = 400, X = v => lab + 12 + (v - lo) / (hi - lo) * (W - 24), H = P.length * 50 + 8;
  let g = '', say = [];
  P.forEach(([[m, q, d, u, x], n, far], i) => {
    const y = 26 + i * 50;
    g += ln(X(m), y, X(q), y) + ln(X(u), y, X(x), y) + ln(X(m), y - 8, X(m), y + 8) + ln(X(x), y - 8, X(x), y + 8) + `<path class="fg-o" d="M${f1(X(q))} ${y - 15}H${f1(X(u))}V${y + 15}H${f1(X(q))}Z"/>` + ln(X(d), y - 15, X(d), y + 15, 'fg-c thin') + far.map(v => `<circle class="fg-po" cx="${f1(X(v))}" cy="${y}" r="4"/>`).join('') + (n ? txt(lab - 2, y + 5, n, 'fg-l', 'end') : '');
    say.push(`${n || 'box plot'}: least ${m}, lower quartile ${q}, median ${d}, upper quartile ${u}, greatest ${x}${far.length ? `, outliers ${far.join(' and ')}` : ''}`);
  });
  g += ln(lab, H, lab + W, H);
  for (let v = lo; v <= hi + 1e-9; v += st) g += ln(X(v), H - 4, X(v), H + 4) + txt(X(v), H + 19, +v.toFixed(4), 'fg-t');
  if (xl) g += txt(lab + W / 2, H + 40, xl, 'fg-x');
  return svg(lab + W + 6, H + (xl ? 48 : 26), `${say.join('. ')}.`, g);
}
// Bars: "bars 8 5 3 | Red Blue Green | xl Color | yl Students". Write "hist" first for bars that touch, with one more label than bars.
// "hl 2,3" fills those bars more strongly (counted from 1), and "vals" writes each height above its bar.
function bars(src) {
  const [v, n, ...rows] = src.split('|').map(s => s.trim()), hist = v.startsWith('hist'), V = v.replace('hist ', '').split(/\s+/).map(Number), N = n.split(/\s+/).map(s => isTex(s) ? s : s.replace(/_/g, ' '));
  const get = k => rows.find(r => r.startsWith(k + ' '))?.slice(k.length + 1), hl = (get('hl') || '').split(',').map(Number), xl = get('xl'), yl = get('yl'), base = +(get('from') || 0);
  const W = 380, H = 210, max = +(get('top') || Math.max(...V)), span = max - base, st = +(get('ystep') || [.02, .05, .1, .2, .5, 1, 2, 5, 10, 20, 50, 100, 200, 500, 1000, 2000].find(s => span / s <= 6)), high = Math.ceil((max + 1e-9 - base) / st - 1e-6) * st + base;
  const Y = y => H - (y - base) / (high - base) * H, w = W / V.length, gap = hist ? 0 : Math.min(w * .28, 24);
  let g = '';
  for (let k = 0; base + k * st <= high + 1e-9; k++) { const y = Y(base + k * st); g += `<path class="fg-g" d="M0 ${f1(y)}H${W}"/>` + txt(-7, y + 4.5, +(base + k * st).toFixed(4), 'fg-t', 'end'); }
  V.forEach((q, i) => {
    g += `<path class="fg-a${hl.includes(i + 1) ? ' hl' : ''}" d="M${f1(i * w + gap / 2)} ${H}V${f1(Y(q))}H${f1((i + 1) * w - gap / 2)}V${H}Z"/>`;
    if (rows.includes('vals')) g += txt((i + .5) * w, Y(q) - 6, q, 'fg-l');
  });
  N.forEach((s, i) => { g += txt(hist ? i * w : (i + .5) * w, H + 18, s, 'fg-t'); });
  g += ln(0, H, W, H) + ln(0, H, 0, -6);
  if (xl) g += txt(W / 2, H + 40, xl, 'fg-x');
  if (yl) g += `<text class="fg-x" text-anchor="middle" transform="translate(-42 ${H / 2}) rotate(-90)">${rich(yl)}</text>`;
  const L = yl ? 62 : 44;
  return svg(W + L + 14, H + (xl ? 48 : 26) + 22, `${hist ? 'Histogram' : 'Bar chart'}${yl ? ` of ${yl}` : ''}${xl ? ` against ${xl}` : ''}: ${V.map((q, i) => `${hist ? `${N[i]} to ${N[i + 1]}` : N[i]}: ${q}`).join(', ')}.`, g, -L, -22);
}
// A mapping diagram: "1 2 3 | 4 6 8 | 1>4 2>6 3>8", then the two headings if wanted: "| Input ; Output".
function mapping(src) {
  const [a, b, c, h] = src.split('|').map(s => s.trim()), A = a.split(/\s+/), B = b.split(/\s+/), n = Math.max(A.length, B.length), H = n * 32 + 24, Y = (L, i) => H / 2 + (i - (L.length - 1) / 2) * 32;
  let g = `<rect class="fg-o" x="20" y="4" width="84" height="${H - 8}" rx="40"/><rect class="fg-o" x="216" y="4" width="84" height="${H - 8}" rx="40"/>`;
  for (const p of c.split(/\s+/)) { const [u, v] = p.split('>'), y1 = Y(A, A.indexOf(u)), y2 = Y(B, B.indexOf(v)); g += ln(78, y1, 238, y2) + head(240, y2, 162, y2 - y1); }
  A.forEach((s, i) => g += txt(62, Y(A, i) + 5, s, 'fg-n')); B.forEach((s, i) => g += txt(258, Y(B, i) + 5, s, 'fg-n'));
  if (h) { const [p, q] = h.split(';'); g += txt(62, -8, p.trim(), 'fg-x') + txt(258, -8, q.trim(), 'fg-x'); }
  return svg(320, H + (h ? 28 : 0), `Mapping diagram: ${c.split(/\s+/).map(p => p.replace('>', ' to ')).join(', ')}.`, g, 0, h ? -28 : 0);
}
// An area model for a product: "2w 5 | 6w -7 | 12w² 30w ; -14w -35". The first two lists are the parts of each factor (across, then down),
// then one row of cells at a time. Write ~ for an empty cell.
function areaModel(src) {
  const [a, b, c] = src.split('|').map(s => s.trim()), A = a.split(/\s+/), B = b.split(/\s+/), C = (c || '').split(';').map(r => r.trim().split(/\s+/));
  const share = L => L.length === 1 ? [1] : L.map((s, i) => i ? 1 : 1.5), wx = share(A), wy = share(B), tx = 250 / wx.reduce((p, q) => p + q), ty = (B.length > 1 ? 140 : 62) / wy.reduce((p, q) => p + q);
  let g = '', y = 0;
  B.forEach((s, j) => {
    let x = 0; const h = wy[j] * ty;
    A.forEach((r, i) => {
      const w = wx[i] * tx, cell = C[j]?.[i];
      g += `<path class="${(i + j) % 2 ? 'fg-a' : 'fg-o'}" d="M${f1(x)} ${f1(y)}h${f1(w)}v${f1(h)}h${f1(-w)}Z"/>` + (cell && cell !== '~' ? txt(x + w / 2, y + h / 2 + 6, cell, 'fg-n') : '') + (j ? '' : txt(x + w / 2, -9, r, 'fg-l'));
      x += w;
    });
    g += txt(-9, y + h / 2 + 5, s, 'fg-l', 'end'); y += h;
  });
  const L = Math.max(...B.map(wide)) + 16;
  return svg(L + 262, y + 34, `Rectangle split into parts: ${A.join(' and ')} across, ${B.join(' and ')} down${c ? `, with areas ${C.flat().filter(s => s !== '~').join(', ')}` : ''}.`, g, -L, -26);
}
// The boundary of one region of overlapping circles. The code has a 1 for each circle the region is inside, such as 101.
function region(C, code) {
  const at = (c, t) => [c.x + c.r * Math.cos(t), c.y + c.r * Math.sin(t)], inside = (p, c) => Math.hypot(p[0] - c.x, p[1] - c.y) < c.r, P = [];
  C.forEach((c, i) => {
    const cuts = C.flatMap((o, j) => {
      const d = Math.hypot(o.x - c.x, o.y - c.y);
      if (j === i || d >= c.r + o.r || d <= Math.abs(c.r - o.r)) return [];
      const m = Math.atan2(o.y - c.y, o.x - c.x), w = Math.acos((c.r ** 2 + d ** 2 - o.r ** 2) / (2 * c.r * d));
      return [m - w, m + w].map(t => (t + 4 * Math.PI) % (2 * Math.PI));
    }).sort((p, q) => p - q);
    if (!cuts.length) cuts.push(0, Math.PI);
    cuts.forEach((s, k) => {
      const e = k + 1 < cuts.length ? cuts[k + 1] : cuts[0] + 2 * Math.PI, mid = at(c, (s + e) / 2);
      if (C.every((o, j) => j === i || inside(mid, o) === (code[j] === '1'))) P.push({a: at(c, s), b: at(c, e), r: c.r, big: e - s > Math.PI ? 1 : 0});
    });
  });
  const near = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]) < .5, xy = p => p.map(f1).join(' ');
  let d = '';
  while (P.length) {
    const first = P.shift(); let end = first.b;
    d += `M${xy(first.a)}A${first.r} ${first.r} 0 ${first.big} 1 ${xy(first.b)}`;
    for (let k; (k = P.findIndex(p => near(p.a, end) || near(p.b, end))) >= 0;) {
      const [p] = P.splice(k, 1), on = near(p.a, end); end = on ? p.b : p.a;
      d += `A${p.r} ${p.r} 0 ${p.big} ${on ? 1 : 0} ${xy(end)}`;
    }
    d += 'Z';
  }
  return d;
}
// "T C | 16 | 11 | 15 | 8": names, left only, both, right only, neither. "inside" draws the second set in the first, "apart" draws no overlap.
// "M S A | M only | S only | A only | M and S | M and A | S and A | all three | none": three sets
// "shade 10 11" shades regions: one digit for each set, 1 for inside and 0 for outside
function venn(src) {
  const all = src.split('|').map(s => s.trim()), N = all[0].split(' ').map(n => n.replace(/_/g, ' ')), [A, B, D] = N;
  const shade = all.find(r => r.startsWith('shade '))?.slice(6).split(/\s+/) || [], how = all.find(r => r === 'inside' || r === 'apart'), V = all.slice(1).filter(r => !r.startsWith('shade ') && r !== how);
  const out = n => Math.min(30, Math.max(0, wide(n) * .6 - 22));      // a long name moves out, away from its circle
  const c = (x, y, r) => ({x, y, r}), H = D ? 268 : 210;
  const [C, names, spots] = D ? [[c(138, 100, 74), c(222, 100, 74), c(180, 172, 74)], [[72 - out(A), 38], [288 + out(B), 38], [264 + out(D), 232]], [[102, 92], [258, 92], [180, 220], [180, 72], [130, 150], [230, 150], [180, 128]]]
    : how === 'inside' ? [[c(180, 108, 92), c(206, 122, 46)], [[96 - out(A), 40], [206, 106]], [[122, 114], [206, 134]]]
    : how === 'apart' ? [[c(104, 108, 66), c(256, 108, 66)], [[46, 40], [314, 40]], [[104, 114], [180, 114], [256, 114]]]
    : [[c(140, 108, 72), c(220, 108, 72)], [[82 - out(A), 40], [278 + out(B), 40]], [[108, 114], [180, 114], [252, 114]]];
  const where = D ? [`${A} only`, `${B} only`, `${D} only`, `${A} and ${B} only`, `${A} and ${D} only`, `${B} and ${D} only`, 'All three'] : how === 'inside' ? [`${A} only`, `${B}, inside ${A}`] : [`${A} only`, `${A} and ${B}`, `${B} only`];
  const last = V[spots.length] || '', none = '0'.repeat(C.length), frame = 'M2 2H358V' + (H - 2) + 'H2Z';
  const fill = shade.map(s => `<path class="fg-h" fill-rule="evenodd" d="${s === none ? frame + region(C, none) : region(C, s)}"/>`).join('');
  const said = where.map((w, i) => V[i] ? `${w}: ${V[i]}. ` : '').join('') + (last ? `Neither: ${last}.` : '');
  return stat(360, H, `Venn diagram of ${N.join(', ')}. ${said}${shade.length ? ` Shaded: ${shade.map(s => N.map((n, i) => (s[i] === '1' ? 'in ' : 'not in ') + n).join(' and ')).join('; ')}.` : ''}`,
    `${fill}<rect class="fg-r" x="2" y="2" width="356" height="${H - 4}" rx="6"/>${C.map(o => `<circle class="${shade.length ? 'fg-k' : 'fg-o'}" cx="${o.x}" cy="${o.y}" r="${o.r}"/>`).join('')}
     ${names.map((p, i) => txt(p[0], p[1], N[i], 'fg-v')).join('')}${spots.map((p, i) => V[i] ? txt(p[0], p[1], V[i], 'fg-n') : '').join('')}${last ? txt(Math.min(334, 350 - wide(last) * .6), H - 16, last, 'fg-n') : ''}`);
}
// "R Q Z N | π √5 | ½ | −2 | 3": sets inside one another, largest first, then what is in each ring
function nest(src) {
  const [names, ...V] = src.split('|').map(s => s.trim()), N = names.split(/\s+/), H = 70 + N.length * 42;
  let g = '';
  N.forEach((n, i) => { const x = 2 + i * 16, y = 2 + i * 42, w = 396 - i * 32, h = H - 4 - i * 52; g += `<rect class="fg-o" x="${x}" y="${y}" width="${w}" height="${h}" rx="10"/>${txt(x + 22, y + 27, n, 'fg-v')}${V[i] ? txt(x + 44 + (w - 44) / 2, y + 27, V[i], 'fg-n') : ''}`; });
  return stat(400, H, `Sets inside one another: ${N.map((n, i) => `${n}${V[i] ? ` with ${V[i]}` : ''}`).join('; then ')}.`, g);
}
// "B 5/9 > B 4/8, G 4/8 | G 4/9 > B 5/8, G 3/8"
function tree(src) {
  const br = s => { const i = s.trim().lastIndexOf(' '); return [s.trim().slice(0, i), s.trim().slice(i + 1)]; };
  const rows = src.split('|').map(s => s.trim()), ends = rows.find(r => r.startsWith('ends '))?.slice(5).split(/\s+/);      // what each whole path is worth
  const T = rows.filter(r => !r.startsWith('ends ')).map(s => { const [a, b] = s.split('>'); return [br(a), b.split(',').map(br)]; });
  const leaves = T.reduce((n, t) => n + t[1].length, 0), H = leaves * 46 + 14;
  let k = 0, g = '', say = [];
  const mids = T.map(t => { const s = k; k += t[1].length; return (s + k - 1) / 2; }), Y = i => 30 + i * 46;
  k = 0;
  // The probability sits above the middle of its branch.
  const arm = (x, y, X2, y2, p) => `<path class="fg-ax" d="M${x} ${y}L${X2} ${y2}"/>${txt((x + X2) / 2, (y + y2) / 2 + (y2 <= y ? -8 : 18), p, 'fg-l')}`;
  const name = s => s.split(/(\$[^$]+\$)/).map((b, i) => i % 2 ? b : b.replace(/_/g, ' ')).join(''), room = L => Math.max(18, ...L.map(s => s.length > 1 ? wide(name(s)) * 1.12 : 0));
  const w1 = room(T.map(t => t[0][0])), w2 = room(T.flatMap(t => t[1].map(l => l[0]))), x1 = f1(154 + w1), x2 = f1(x1 + 130), right = x2 + 7 + w2;
  T.forEach(([[n, p], L], i) => {
    const y = Y(mids[i]);
    g += arm(10, H / 2, 140, y, p) + txt(146 + w1 / 2, y + 5, name(n), 'fg-n');
    L.forEach(([m, q]) => { g += arm(x1, y, x2, Y(k), q) + txt(x2 + 7 + w2 / 2, Y(k) + 5, name(m), 'fg-n') + (ends ? txt(right + 16, Y(k) + 5, name(ends[k]), 'fg-l', 'start') : ''); k++; say.push(`${name(n)} (${p}) then ${name(m)} (${q})`); });
  });
  return stat(f1(right + 18 + (ends ? Math.max(...ends.map(wide)) + 12 : 0)), H, `Tree diagram: ${say.join('; ')}.`, g);
}
// "mean sd | low high", where oo means no limit
function normal(src) {
  const [a, b, ...rows] = src.split('|').map(s => s.trim()), [m, s] = a.split(' ').map(Number), W = 380;
  const get = k => rows.find(r => r.startsWith(k + ' '))?.slice(k.length + 1), lab = get('lab')?.split(/\s+/).map(t => isTex(t) ? t : t.replace(/_/g, ' ')), inside = get('in'), xl = get('xl'), mean = get('mean') || String(m);
  const [lo, hi] = b.split(' ').map(v => v === 'oo' ? Infinity : v === '-oo' ? -Infinity : +v), H = xl ? 194 : 170;
  const X = z => 190 + z * 52, Y = z => 138 - 118 * Math.exp(-z * z / 2);
  const run = (p, q) => { let d = ''; for (let i = 0; i <= 90; i++) { const z = p + (q - p) * i / 90; d += `${i ? 'L' : 'M'}${X(z).toFixed(1)} ${Y(z).toFixed(1)}`; } return d; };
  const p = Math.max((lo - m) / s, -3.4), q = Math.min((hi - m) / s, 3.4);
  let g = `<path class="fg-a" d="${run(p, q)}L${X(q)} 138L${X(p)} 138Z"/><path class="fg-c" d="${run(-3.4, 3.4)}"/><path class="fg-ax" d="M6 138H374M190 138V20"/>`;
  const ends = [lo, hi].filter(isFinite).map((v, i) => ({x: X((v - m) / s), t: lab ? lab[i] : String(v)}));
  // The mean gives way when a label at the edge of the shaded part would touch it.
  const room = e => Math.abs(e.x - 190) > (wide(e.t) + wide(mean)) / 2 + 6;
  if (ends.every(room)) g += txt(190, 158, mean, 'fg-l');
  ends.forEach(e => { g += ln(e.x, 134, e.x, 142) + txt(e.x, 158, e.t, 'fg-l'); });
  if (inside) {
    // A wide area holds its label. A thin one gets the label above the curve, on the outer side.
    const c = p < 0 && q > 0 ? (Math.abs(p) > 3 || Math.abs(q) > 3 ? 0 : (p + q) / 2) : (Math.max(p, -2.6) + Math.min(q, 2.6)) / 2, w = X(Math.min(q, 2.2)) - X(Math.max(p, -2.2));
    if (w > wide(inside) + 14 && 138 - Y(c) > 40) g += txt(X(c), 112, inside, 'fg-l');
    else { const side = c < 0 ? -1 : 1, z = Math.max(Math.abs(c), 1.1) + .25; g += txt(X(side * z) + side * 8, Y(z) - 10, inside, 'fg-l', side < 0 ? 'end' : 'start'); }
  }
  if (xl) g += txt(190, 184, xl, 'fg-x');
  return svg(W, H, `Normal curve with mean ${mean}. The area from ${lo === -Infinity ? 'the left end' : lab ? lab[0] : lo} to ${hi === Infinity ? 'the right end' : lab ? lab.at(-1) : hi} is shaded.`, g);
}
// The statistics diagrams. Their numbers are always set in the KaTeX fonts, as are labels between dollar signs.
const stat = (...a) => svg(...a).replace('class="fg"', 'class="fg tex"');
const options = rows => k => rows.find(r => r.startsWith(k + ' '))?.slice(k.length + 1);
const steps = (lo, hi, st) => Array.from({length: Math.round((hi - lo) / st) + 1}, (_, i) => +(lo + i * st).toFixed(6));
const niceStep = span => [.01, .02, .05, .1, .2, .5, 1, 2, 5, 10, 20, 50, 100, 200, 500, 1000, 2000, 5000].find(s => span / s <= 6);
const sideways = (x, y, s) => `<text class="fg-x" text-anchor="middle" transform="translate(${f1(x)} ${f1(y)}) rotate(-90)">${rich(s)}</text>`;
// Dotplots on one shared scale: "lo hi step | 3 4x3 5 | name | ... | xl title". "4x3" is three dots at 4.
function dotplot(src) {
  const [a, ...rows] = src.split('|').map(s => s.trim()), [lo, hi, st] = a.split(/\s+/).map(Number), xl = options(rows)('xl'), P = [];
  for (const r of rows) if (/^-?[\d.]+(x\d+)?( -?[\d.]+(x\d+)?)*$/.test(r)) P.push([r.split(' ').map(v => v.split('x').map(Number)), '']); else if (!r.startsWith('xl ')) P.at(-1)[1] = r;
  const L = Math.max(0, ...P.map(p => p[1] ? wide(p[1]) + 14 : 0)), W = 400, X = v => 14 + (v - lo) / (hi - lo) * (W - 28), r = 4.6;
  let g = '', y = 0, say = [];
  for (const [V, n] of P) {
    const at = {}, h = Math.max(...V.map(([v, k = 1]) => { at[v] = (at[v] || 0) + k; return at[v]; })) * 11 + 12;
    y += h;
    for (const v of steps(lo, hi, st)) g += ln(X(v), y - h + 4, X(v), y, 'fg-g');
    g += ln(0, y, W, y);
    for (const v in at) for (let i = 0; i < at[v]; i++) g += `<circle class="fg-p" cx="${f1(X(+v))}" cy="${f1(y - 7 - i * 11)}" r="${r}"/>`;
    if (n) g += txt(-10, y - 6, n, 'fg-l', 'end');
    say.push(`${n || 'Dotplot'}: ${Object.keys(at).map(Number).sort((p, q) => p - q).map(v => `${v}${at[v] > 1 ? ` (${at[v]} dots)` : ''}`).join(', ')}`);
    y += 10;
  }
  y -= 10;
  for (const v of steps(lo, hi, st)) g += ln(X(v), y - 3, X(v), y + 4) + txt(X(v), y + 19, v, 'fg-t');
  if (xl) g += txt(W / 2, y + 40, xl, 'fg-x');
  return stat(W + L + 4, y + (xl ? 50 : 26), `Dotplot. ${say.join('. ')}.`, g, -L, 0);
}
const FILL = ['fg-a3', 'fg-a', 'fg-a2', 'fg-o'];
const legend = (names, x, y) => names.map((n, i) => { const g = `<rect class="${FILL[i]}" x="${f1(x)}" y="${y - 11}" width="13" height="13"/>` + txt(x + 19, y, n, 'fg-t', 'start'); x += wide(n) * .95 + 42; return g; }).join('');
// Segmented bars, each 100% long: "Yes No | Grade_9 60 40 | Grade_10 35 65 | xl Percent of students"
function segbar(src) {
  const [a, ...rows] = src.split('|').map(s => s.trim()), N = a.split(/\s+/).map(s => s.replace(/_/g, ' ')), xl = options(rows)('xl'), R = rows.filter(r => !r.startsWith('xl ')).map(r => r.split(/\s+/)), hide = rows.includes('novals');
  const B = R.filter(r => r.length > 1), W = 360, L = Math.max(...B.map(r => wide(r[0]))) + 14, H = B.length * 44 + 4;
  let g = legend(N, 0, 0);
  B.forEach(([n, ...V], i) => {
    const t = V.reduce((s, v) => s + +v, 0), y = 16 + i * 44; let x = 0;
    g += txt(-9, y + 20, n.replace(/_/g, ' '), 'fg-l', 'end');
    V.forEach((v, j) => { const w = v / t * W; g += `<rect class="${FILL[j]}" x="${f1(x)}" y="${y}" width="${f1(w)}" height="30"/>` + (w > 30 && !hide ? txt(x + w / 2, y + 20.5, `${v}%`, 'fg-l') : ''); x += w; });
  });
  for (const v of steps(0, 100, 20)) g += ln(v / 100 * W, 16 + H - 6, v / 100 * W, 16 + H) + txt(v / 100 * W, H + 32, v, 'fg-t');
  g += ln(0, 10 + H, W, 10 + H);
  if (xl) g += txt(W / 2, H + 53, xl, 'fg-x');
  return stat(L + W + 14, H + (xl ? 78 : 54), `Segmented bar graph. ${B.map(([n, ...V]) => `${n}: ${V.map((v, j) => `${N[j]} ${v}%`).join(', ')}`).join('. ')}.`, g, -L, -18);
}
// Bars side by side: "A B C | Boys 3 4 5 | Girls 2 6 1 | yl Students"
function gbars(src) {
  const [a, ...rows] = src.split('|').map(s => s.trim()), N = a.split(/\s+/).map(s => s.replace(/_/g, ' ')), get = options(rows), xl = get('xl'), yl = get('yl');
  const S = rows.filter(r => !/^(xl|yl|vals|top)\b/.test(r)).map(r => r.split(/\s+/)), max = +(get('top') || Math.max(...S.flatMap(s => s.slice(1).map(Number)))), st = niceStep(max), top = Math.ceil(max / st - 1e-9) * st, W = 380, H = 190, w = W / N.length, b = w * .74 / S.length, Y = v => H - v / top * H;
  let g = legend(S.map(s => s[0].replace(/_/g, ' ')), 0, -18);
  for (const v of steps(0, top, st)) g += ln(0, Y(v), W, Y(v), 'fg-g') + txt(-7, Y(v) + 4.5, v, 'fg-t', 'end');
  S.forEach(([, ...V], j) => V.forEach((v, i) => { const x = i * w + w * .13 + j * b; g += `<rect class="${FILL[j]}" x="${f1(x)}" y="${f1(Y(v))}" width="${f1(b)}" height="${f1(H - Y(v))}"/>` + (rows.includes('vals') ? txt(x + b / 2, Y(v) - 5, v, 'fg-l') : ''); }));
  N.forEach((n, i) => { g += txt((i + .5) * w, H + 18, n, 'fg-t'); });
  g += ln(0, H, W, H) + ln(0, H, 0, -4);
  if (xl) g += txt(W / 2, H + 40, xl, 'fg-x');
  if (yl) g += sideways(-42, H / 2, yl);
  const L = yl ? 62 : 44;
  return stat(W + L + 10, H + (xl ? 48 : 26) + 38, `Bar graph with side-by-side bars. ${S.map(([n, ...V]) => `${n}: ${V.map((v, i) => `${N[i]} ${v}`).join(', ')}`).join('. ')}.`, g, -L, -38);
}
// "Bus 40 | Car 25 | Walk 35", in percents or counts. "count" writes the counts, "novals" writes only the names.
function pie(src) {
  const rows = src.split('|').map(s => s.trim()), P = rows.filter(r => / [\d.]+$/.test(r)).map(r => { const i = r.lastIndexOf(' '); return [r.slice(0, i), +r.slice(i + 1)]; }), t = P.reduce((s, p) => s + p[1], 0), r = 88;
  const at = (q, k) => { const a = 2 * Math.PI * q - Math.PI / 2; return [k * Math.cos(a), k * Math.sin(a)]; };
  let g = '', q = 0;
  P.forEach(([n, v], i) => {
    const s = v / t, [x1, y1] = at(q, r), [x2, y2] = at(q + s, r), [mx, my] = at(q + s / 2, r + 12), [ix, iy] = at(q + s / 2, r * .62);
    g += `<path class="${FILL[i % 4]}" style="stroke:var(--ink)" d="M0 0L${f1(x1)} ${f1(y1)}A${r} ${r} 0 ${s > .5 ? 1 : 0} 1 ${f1(x2)} ${f1(y2)}Z"/>`;
    g += txt(mx, my + (my > 0 ? 10 : 0), n, 'fg-l', mx > 12 ? 'start' : mx < -12 ? 'end' : 'middle');
    if (!rows.includes('novals')) g += txt(ix, iy + 5, rows.includes('count') ? v : `${v}%`, 'fg-l');
    q += s;
  });
  const w = Math.max(...P.map(p => wide(p[0]))) + r + 22;
  return stat(2 * w, 2 * r + 60, `Pie chart: ${P.map(p => `${p[0]} ${p[1]}`).join(', ')}.`, g, -w, -r - 30);
}
// The plan of an experiment: "60 volunteers | 30 | New app | 30 | Usual notes | Compare test scores", with more groups as more pairs.
function flow(src) {
  const B = src.split('|').map(s => s.trim()), G = B.slice(1, -1).reduce((o, s, i) => (i % 2 ? o.at(-1).push(s) : o.push([s]), o), []), W = 420, n = G.length, bw = Math.min(180, (W - 6 - 18 * (n - 1)) / n), cx = i => W / 2 + (i - (n - 1) / 2) * (n === 2 ? 214 : bw + 18);
  const box = (x, y, w, L) => `<rect class="fg-o" x="${f1(x - w / 2)}" y="${y}" width="${f1(w)}" height="${L.length * 19 + 15}" rx="6"/>` + L.map((s, i) => txt(x, y + 22 + i * 19, s, 'fg-l')).join('');
  const arrow = (x1, y1, x2, y2) => ln(x1, y1, x2, y2) + head(x2, y2, x2 - x1, y2 - y1);
  let g = box(W / 2, 2, wide(B[0]) + 44, [B[0]]) + txt(W / 2, 74, 'Random assignment', 'fg-x') + ln(W / 2, 37, W / 2, 56) + ln(W / 2, 82, W / 2, 92);
  G.forEach(([k, t], i) => { const x = cx(i); g += arrow(W / 2, 92, x, 114) + box(x, 116, Math.min(bw, 130), [`Group ${i + 1}: ${k}`]) + arrow(x, 151, x, 172) + box(x, 174, bw, t.split(';').map(s => s.trim())); });
  const low = 174 + Math.max(...G.map(([, t]) => t.split(';').length)) * 19 + 15, last = B.at(-1);
  G.forEach(([, t], i) => { g += arrow(cx(i), 174 + t.split(';').length * 19 + 15, W / 2 + (i - (n - 1) / 2) * 50, low + 26); });
  return stat(W, low + 66, `Plan of an experiment: ${B[0]} are randomly assigned. ${G.map(([k, t], i) => `Group ${i + 1}, ${k}: ${t}`).join('. ')}. Then: ${last}.`, g + box(W / 2, low + 28, Math.max(150, wide(last) + 36), [last]));
}
// Binomial probabilities as bars: "8 0.4 | hl 5 8 | br $P(X \ge 5) = 0.174$ | xl title". "from 2 | to 14" cuts the tails, "normal" draws the normal curve over it.
function binom(src) {
  const [a, ...rows] = src.split('|').map(s => s.trim()), [n, p] = a.split(/\s+/).map(Number), get = options(rows), lo = +(get('from') || 0), hi = +(get('to') || n), [h1, h2] = (get('hl') || '-1 -1').split(' ').map(Number), xl = get('xl') || '$x$', br = get('br');
  const P = []; for (let k = 0, q = (1 - p) ** n; k <= n; k++) { P.push(q); q *= (n - k) / (k + 1) * p / (1 - p); }
  const V = P.slice(lo, hi + 1), W = 380, H = 180, max = Math.max(...V), st = niceStep(max), top = Math.ceil(max / st) * st, w = W / V.length, Y = v => H - v / top * H, sk = Math.ceil(V.length / 13);
  let g = '';
  for (const v of steps(0, top, st)) g += ln(0, Y(v), W, Y(v), 'fg-g') + txt(-7, Y(v) + 4.5, v, 'fg-t', 'end');
  V.forEach((v, i) => { const k = lo + i, on = k >= h1 && k <= h2; g += `<rect class="${on ? 'fg-a3' : 'fg-a'}" x="${f1(i * w + w * .08)}" y="${f1(Y(v))}" width="${f1(w * .84)}" height="${f1(H - Y(v))}"/>` + (k % sk ? '' : txt((i + .5) * w, H + 18, k, 'fg-t')); });
  g += ln(0, H, W, H) + ln(0, H, 0, -4);
  if (rows.includes('normal')) { const m = n * p, s = Math.sqrt(m * (1 - p)); let d = ''; for (let i = 0; i <= 120; i++) { const x = lo - .5 + V.length * i / 120; d += `${i ? 'L' : 'M'}${f1(i / 120 * W)} ${f1(Y(Math.exp(-((x - m) ** 2) / 2 / s / s) / s / Math.sqrt(2 * Math.PI)))}`; } g += `<path class="fg-c" d="${d}"/>`; }
  let up = 14;
  if (br) {
    const x1 = Math.max(0, h1 - lo) * w + 2, x2 = (Math.min(h2, hi) - lo + 1) * w - 2, y = Y(Math.max(...V.slice(Math.max(0, h1 - lo), h2 - lo + 1))) - 9, c = Math.min(W - wide(br) / 2 - 2, Math.max(wide(br) / 2 + 2, (x1 + x2) / 2));
    g += `<path class="fg-d" d="M${f1(x1)} ${f1(y + 5)}V${f1(y)}H${f1(x2)}V${f1(y + 5)}"/>` + txt(c, y - 8, br, 'fg-l'); up = Math.max(up, 28 - y);
  }
  g += txt(W / 2, H + 40, xl, 'fg-x') + sideways(-46, H / 2, get('yl') || 'Probability');
  return stat(W + 72, H + 48 + up, `Bar graph of the binomial probabilities for n = ${n} and p = ${p}${h1 >= 0 ? `, with ${h1} to ${h2} highlighted` : ''}.`, g, -62, -up);
}
// Density curves on one axis: "lo hi step | n mean sd name | u a b name | skew r | skew l | poly x,y x,y | under a b label | mark x label | br a b level text | z mean sd | xl title".
// Shading belongs to the first curve. "noticks" hides the numbers, "br" draws a measuring line above the curve, "z" adds a row of z-scores.
function density(src) {
  const [a, ...rows] = src.split('|').map(s => s.trim()), [lo, hi, st] = a.split(/\s+/).map(Number), get = options(rows), xl = get('xl'), W = 400, H = 150, X = v => (v - lo) / (hi - lo) * W, F = [];
  const all = k => rows.filter(r => r.startsWith(k + ' ')).map(r => r.slice(k.length + 1).split(/\s+/));
  for (const r of rows) {
    const [k, ...w] = r.split(/\s+/);
    if (k === 'n') { const [m, s] = w.map(Number); F.push({f: x => Math.exp(-((x - m) ** 2) / 2 / s / s) / s, n: w.slice(2).join(' '), at: m}); }
    if (k === 'u') { const [p, q] = w.map(Number); F.push({p: [[p, 0], [p, 1 / (q - p)], [q, 1 / (q - p)], [q, 0]], n: w.slice(2).join(' '), at: q}); }
    if (k === 'poly') F.push({p: w.map(t => t.split(',').map(Number)), n: '', at: 0});
    if (k === 'skew') { const s = (hi - lo) / 9, f = t => t > 0 ? t ** 1.6 * Math.exp(-t * 1.05) : 0; F.push({f: w[0] === 'r' ? x => f((x - lo) / s) : x => f((hi - x) / s), n: '', at: 0}); }
  }
  for (const c of F) if (c.p) c.f = x => { for (let i = 1; i < c.p.length; i++) { const [p, u] = c.p[i - 1], [q, v] = c.p[i]; if (q > p && x >= p - 1e-9 && x <= q + 1e-9) return u + (v - u) * (x - p) / (q - p); } return 0; };
  const max = Math.max(...F.flatMap(c => steps(0, 300, 1).map(i => c.f(lo + (hi - lo) * i / 300)))), B = all('br'), up = B.length ? Math.max(...B.map(b => +b[2])) * 24 + 12 : F.some(c => c.n) ? 20 : 8, Y = v => H - v / max * (H - 8);
  const line = (c, p, q) => c.p && p === lo && q === hi ? c.p.map(([x, y]) => `${f1(X(x))} ${f1(Y(y))}`).join('L') : steps(0, 140, 1).map(i => { const x = p + (q - p) * i / 140; return `${f1(X(x))} ${f1(Y(c.f(x)))}`; }).join('L');
  let g = '', say = [];
  for (const [p, q, ...t] of all('under')) {
    const u = p === '-oo' ? lo : +p, v = q === 'oo' ? hi : +q, s = t.join(' ');
    g += `<path class="fg-h" d="M${f1(X(u))} ${H}L${line(F[0], u, v)}L${f1(X(v))} ${H}Z"/>`; say.push(`shaded from ${u} to ${v}`);
    if (s) { const m = (u + v) / 2; g += H - Y(F[0].f(m)) < 34 ? txt(X(m) + (m > (lo + hi) / 2 ? 14 : -14), Y(F[0].f(m)) - 14, s, 'fg-l') : txt(X(m), Math.max(Y(F[0].f(m)) + 24, Math.min(H - 12, (H + Y(F[0].f(m))) / 2 + 8)), s, 'fg-l'); }
  }
  F.forEach((c, i) => { g += `<path class="fg-c${i ? ' two' : ''}" d="M${line(c, lo, hi)}"/>` + (c.n ? txt(X(c.at), Y(c.f(c.at)) - 7, c.n, 'fg-l') : ''); });
  for (const [x, ...t] of all('mark')) g += ln(X(+x), Y(Math.max(...F.map(c => c.f(+x)))), X(+x), H, 'fg-s') + txt(X(+x), H + 19, t.join(' '), 'fg-l');
  for (const [p, q, k, ...t] of B) { const y = -k * 24 + 12, m = X((+p + +q) / 2), w = wide(t.join(' ')) / 2 + 5; g += ln(X(+p), y - 5, X(+p), H, 'fg-g') + ln(X(+q), y - 5, X(+q), H, 'fg-g') + dimension(X(+p), y, m - w, y).replace(/<path class="fg-ah"[^>]*>$/, '') + dimension(m + w, y, X(+q), y).replace(/<path class="fg-ah"[^>]*>/, '') + txt(m, y + 5, t.join(' '), 'fg-l'); }
  let y = H;
  if (st) for (const v of steps(lo, hi, st)) g += ln(X(v), H - 3, X(v), H + 4) + (rows.includes('noticks') ? '' : txt(X(v), H + 19, v, 'fg-t'));
  g += ln(0, H, W, H); y += rows.includes('noticks') && !all('mark').length ? 6 : 24;
  if (xl) { g += txt(W / 2, y + 16, xl, 'fg-x'); y += 24; }
  if (get('z')) { const [m, s] = get('z').split(' ').map(Number); y += 8; g += ln(0, y, W, y); for (let k = -4; k <= 4; k++) if (m + k * s >= lo - 1e-9 && m + k * s <= hi + 1e-9) g += ln(X(m + k * s), y - 3, X(m + k * s), y + 4) + txt(X(m + k * s), y + 19, k, 'fg-t'); g += txt(W / 2, y + 38, '$z$-score', 'fg-x'); y += 44; }
  return stat(W + 32, y + up + 4, `Density curve${F.length > 1 ? 's' : ''} from ${lo} to ${hi}${say.length ? `, ${say.join(', ')}` : ''}${B.length ? `. ${B.map(([p, q, , ...t]) => `From ${p} to ${q}: ${t.join(' ')}`).join('. ')}` : ''}.`, g, -16, -up);
}
// A scatterplot or residual plot: "xlo xhi xstep ylo yhi ystep | dots x,y x,y | open x,y | line slope,intercept | dash m,b | exp a,b | res x,y m,b text | tag x,y dir text | zero | xl | yl".
function scatter(src) {
  const [a, ...rows] = src.split('|').map(s => s.trim()), [x0, x1, xs, y0, y1, ys] = a.split(/\s+/).map(Number), get = options(rows), xl = get('xl'), yl = get('yl'), W = 380, H = 230, X = x => (x - x0) / (x1 - x0) * W, Y = y => H - (y - y0) / (y1 - y0) * H;
  const all = k => rows.filter(r => r.startsWith(k + ' ')).map(r => r.slice(k.length + 1).split(/\s+/)), id = 'sc' + ++uid;
  let g = `<defs><clipPath id="${id}"><rect width="${W}" height="${H}"/></clipPath></defs>`, say = [];
  for (const v of steps(x0, x1, xs)) g += ln(X(v), 0, X(v), H, 'fg-g') + (rows.includes('noxt') ? '' : txt(X(v), H + 18, v, 'fg-t'));
  for (const v of steps(y0, y1, ys)) g += ln(0, Y(v), W, Y(v), 'fg-g') + (rows.includes('noyt') ? '' : txt(-7, Y(v) + 4.5, v, 'fg-t', 'end'));
  g += ln(0, H, W, H) + ln(0, H, 0, 0);
  if (rows.includes('zero')) g += ln(0, Y(0), W, Y(0));
  let c = '';
  for (const [k, cls] of [['line', 'fg-c thin'], ['dash', 'fg-c thin dash']]) for (const [t] of all(k)) { const [m, b] = t.split(',').map(Number); c += ln(0, Y(m * x0 + b), W, Y(m * x1 + b), cls); }
  for (const [t] of all('exp')) { const [p, b] = t.split(',').map(Number); c += `<path class="fg-c thin" d="M${steps(0, 100, 1).map(i => { const x = x0 + (x1 - x0) * i / 100; return `${f1(X(x))} ${f1(Y(p * b ** x))}`; }).join('L')}"/>`; }
  g += `<g clip-path="url(#${id})">${c}</g>`;
  for (const [p, l, ...t] of all('res')) { const [x, y] = p.split(',').map(Number), [m, b] = l.split(',').map(Number), q = m * x + b; g += ln(X(x), Y(y), X(x), Y(q), 'fg-s') + txt(X(x) + 8, (Y(y) + Y(q)) / 2 + 5, t.join(' '), 'fg-l', 'start'); }
  for (const [k, cls] of [['dots', 'fg-p'], ['open', 'fg-po']]) for (const L of all(k)) for (const t of L) { const [x, y] = t.split(',').map(Number); g += `<circle class="${cls}" cx="${f1(X(x))}" cy="${f1(Y(y))}" r="4.4"/>`; say.push(t.replace(',', ', ')); }
  for (const [p, d, ...t] of all('tag')) { const [x, y] = p.split(',').map(Number); g += beside(X(x), Y(y), t.join(' '), d); }
  if (xl) g += txt(W / 2, H + 40, xl, 'fg-x');
  const far = rows.includes('noyt') ? 14 : Math.max(...steps(y0, y1, ys).map(v => String(v).length)) * 7 + 22;
  if (yl) g += sideways(-far, H / 2, yl);
  const L = (yl ? far + 18 : far);
  return stat(W + L + 14, H + (xl ? 48 : 26) + 10, `${rows.includes('zero') ? 'Residual plot' : 'Scatterplot'}${yl ? ` of ${yl}` : ''}${xl ? ` against ${xl}` : ''}, with points ${say.map(s => `(${s})`).join(', ')}.`, g, -L, -10);
}
const KINDS = {plot, geo, solid, venn, nest, tree, normal, bars, boxplot, map: mapping, area: areaModel, dotplot, segbar, gbars, pie, flow, binom, density, scatter,
  // The calculator: one screen, or a step-by-step guide with the keys. See gdc.js.
  lcd: n => `<cg-lcd n="${n.trim()}"></cg-lcd>`, gdc: n => `<cg-player n="${n.trim()}"></cg-player>`};
window.FIGURES = Object.keys(KINDS).join('|');
window.figure = (kind, src) => KINDS[kind](src);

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
