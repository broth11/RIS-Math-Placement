/* The fx-CG50 on the page: <cg-player n="guide"> steps through a guide with the screen and the lit keys, and
   <cg-lcd n="name"> shows one screen. The data is docs/data/gdc.js, made by tools/build_gdc.py. The screens, the keypad
   and their styles come from the fx-CG50 Skill Finder. Each element has its own shadow root, so no style leaks in or out. */
(() => {
'use strict';
const G = window.GDC, ICONS = G.icons;
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
// Physical keys of the fx-CG50. m = printed label, s = SHIFT (yellow), a = ALPHA (red).
const K = {
  F1: { m: 'F1', s: 'TRACE', t: 'f' }, F2: { m: 'F2', s: 'ZOOM', t: 'f' }, F3: { m: 'F3', s: 'V-WIN', t: 'f' },
  F4: { m: 'F4', s: 'SKETCH', t: 'f' }, F5: { m: 'F5', s: 'G-SOLV', t: 'f' }, F6: { m: 'F6', s: 'G↔T', t: 'f' },
  SHIFT: { m: 'SHIFT', t: 'shift' }, OPTN: { m: 'OPTN' }, VARS: { m: 'VARS', s: 'PRGM' }, MENU: { m: 'MENU', s: 'SET UP' },
  ALPHA: { m: 'ALPHA', s: 'A-LOCK', t: 'alpha' }, SQR: { m: 'x²', s: '√', a: 'r' }, POW: { m: '^', s: 'ˣ√', a: 'θ' }, EXIT: { m: 'EXIT', s: 'QUIT' },
  XTT: { m: 'X,θ,T', s: '∠', a: 'A' }, LOG: { m: 'log', s: '10ˣ', a: 'B' }, LN: { m: 'ln', s: 'eˣ', a: 'C' },
  SIN: { m: 'sin', s: 'sin⁻¹', a: 'D' }, COS: { m: 'cos', s: 'cos⁻¹', a: 'E' }, TAN: { m: 'tan', s: 'tan⁻¹', a: 'F' },
  FRAC: { m: '▫⁄▫', a: 'G' }, SD: { m: 'S⇔D', a: 'H' }, LP: { m: '(', s: '∛', a: 'I' }, RP: { m: ')', s: 'x⁻¹', a: 'J' },
  COMMA: { m: ',', a: 'K' }, STO: { m: '→', a: 'L' },
  7: { m: '7', s: 'CAPTURE', a: 'M', t: 'num' }, 8: { m: '8', s: 'CLIP', a: 'N', t: 'num' }, 9: { m: '9', s: 'PASTE', a: 'O', t: 'num' },
  DEL: { m: 'DEL', t: 'del' }, AC: { m: 'AC/ON', s: 'OFF', t: 'ac' },
  4: { m: '4', s: 'CATALOG', a: 'P', t: 'num' }, 5: { m: '5', s: 'FORMAT', a: 'Q', t: 'num' }, 6: { m: '6', a: 'R', t: 'num' },
  MUL: { m: '×', s: '{', a: 'S', t: 'num op' }, DIV: { m: '÷', s: '}', a: 'T', t: 'num op' },
  1: { m: '1', s: 'List', a: 'U', t: 'num' }, 2: { m: '2', s: 'Mat', a: 'V', t: 'num' }, 3: { m: '3', a: 'W', t: 'num' },
  ADD: { m: '+', s: '[', a: 'X', t: 'num op' }, SUB: { m: '−', s: ']', a: 'Y', t: 'num op' },
  0: { m: '0', s: 'i', a: 'Z', t: 'num' }, DOT: { m: '.', s: '=', a: '␣', t: 'num' }, EXP: { m: '×10ˣ', s: 'π', a: '"', t: 'num' },
  NEG: { m: '(−)', s: 'Ans', t: 'num' }, EXE: { m: 'EXE', t: 'num exe' },
  UP: { m: '▲' }, DOWN: { m: '▼' }, LEFT: { m: '◀' }, RIGHT: { m: '▶' },
};
// Main Menu in the order the fx-CG50 (OS 3.80) shows it. Icons are cut from real screen captures.
const MENU_ITEMS = [
  ['RUN', 'Run-Matrix', '1'], ['STAT', 'Statistics', '2'], ['EACT', 'eActivity', '3'], ['SSHT', 'Spreadsheet', '4'],
  ['GRAPH', 'Graph', '5'], ['DYNA', 'Dyna Graph', '6'], ['TABLE', 'Table', '7'], ['RECUR', 'Recursion', '8'],
  ['CONIC', 'Conic Graphs', '9'], ['EQUA', 'Equation', 'A'], ['PRGM', 'Program', 'B'], ['FIN', 'Financial', 'C'],
  ['ECON', 'E-CON4', 'D'], ['LINK', 'Link', 'E'], ['MEM', 'Memory', 'F'], ['SYS', 'System', 'G'],
  ['PY', 'Python', 'H'], ['DIST', 'Distribution', 'I'], ['GEOM', 'Geometry', 'J'], ['PICT', 'Picture Plot', 'K'],
  ['3D', '3D Graph', 'L'], ['PHYS', 'Physium', 'M'], ['PSIM', 'Prob Sim', 'N'],
];

function chip(id) {
  const k = K[id]; if (!k) return esc(id);
  const t = (k.t || '').split(' ');
  const cls = t.includes('exe') ? 'exe' : t.includes('shift') ? 'shift' : t.includes('alpha') ? 'alpha' : t.includes('num') ? 'num' : '';
  return `<span class="kc ${cls}" title="${esc(k.m)} key">${esc(k.m)}</span>`;
}
function entryKeys(s) {
  const out = [];
  [...s].forEach((ch, i) => {
    if (/[0-9]/.test(ch)) out.push(ch);
    else if (ch === '.') out.push('DOT');
    else if (ch === '-' || ch === '−') out.push(i === 0 ? 'NEG' : 'SUB');
  });
  return out;
}
// Turn step markup into HTML and the ordered list of keys to light.
function parseStep(text) {
  const keys = [];
  const html = text.replace(/\[([A-Z0-9]+)\]|\{([^}]+)\}/g, (m, key, ent) => {
    if (key) { keys.push(key); return chip(key); }
    keys.push(...entryKeys(ent));
    return `<span class="entry">${esc(ent.replace(/^-/, '−'))}</span>`;
  });
  return { html, keys };
}
const rich = (t) => parseStep(t).html;


// 6.1E−03 -> 6.1×10^−03, the way the calculator shows small numbers
const sci = (v) => esc(v).replace(/E([−+-]?\d+)$/, (m, e) => `×10<sup>${e.replace('+', '')}</sup>`);
// White boxed tabs run a command straight away; every other tab is black (it opens a submenu or a choice).
const FK_CMD = new Set(['SELECT', 'MODIFY', 'DRAW', 'EDIT', 'INSERT', '▷', 'SOLVE', 'CLEAR', 'GPH-CON', 'GPH-PLT', 'G-CON', 'G-PLT', 'SET', 'TABLE', 'SEL+S', 'EXE', 'REPEAT', 'TRACE', 'V-WIN', 'SKETCH']);
function fkBar(fk, type) {
  const cmd = (f) => FK_CMD.has(f) || (f === 'DELETE' && (type === 'list' || type === 'yeq'));
  return `<div class="fk">${(fk || []).concat(Array(6).fill('')).slice(0, 6).map((f) => `<span class="${f && cmd(f) ? 'cmd' : ''}">${esc(f)}</span>`).join('')}</div>`;
}
// Status line: battery, then [Math][Deg][Norm1], a gap, then [d/c][Real], each in its own box.
function sbBar(sb) {
  const t = String(sb || '').split(/\s+/).filter(Boolean);
  const cut = t.findIndex((x) => x === 'd/c' || x === 'Real');
  const box = (a) => a.map((x) => `<span class="ind">${esc(x)}</span>`).join('');
  const g1 = cut < 0 ? t : t.slice(0, cut), g2 = cut < 0 ? [] : t.slice(cut);
  return `<div class="sb"><span class="bat"></span>${box(g1)}${g2.length ? `<span class="gap"></span>${box(g2)}` : ''}</div>`;
}
function windowRows(rows, sel, n) {
  const start = Math.max(0, Math.min((sel ?? 0) - n + 2, rows.length - n));
  return { start: Math.max(0, start), rows: rows.slice(Math.max(0, start), Math.max(0, start) + n) };
}
const SCREENS = {
  menu(s) {
    const idx = Math.max(0, MENU_ITEMS.findIndex((m) => m[0] === s.sel));
    const page = Math.floor(idx / 12);
    const items = MENU_ITEMS.slice(page * 12, page * 12 + 12);
    return `<div class="menu">${items.map((m) => `<div class="ic ${m[0] === s.sel ? 'sel' : ''}"><img src="${ICONS[m[0]] || ''}" alt="">` +
      `<span>${esc(m[1])}</span></div>`).join('')}</div><div class="mscroll ${page ? '' : 'dn'}">${page ? '▲' : '▼'}</div>`;
  },
  run(s) {
    const hist = (s.lines || []).map((l) => `<div class="in">${l.in}</div><div class="out">${l.out}</div>`).join('');
    const inp = s.input ? `<div class="in">${s.input}<span class="cur"></span></div>` : (s.lines && s.lines.length ? '' : '<div class="in"><span class="cur"></span></div>');
    return `<div class="hist">${hist}${inp}</div>`;
  },
  form(s) {
    const n = s.title ? 5 : 6;
    const w = windowRows(s.rows, s.sel, n);
    return (s.title ? `<div class="ttl mode">${esc(s.title)}</div>` : '') + w.rows.map((r, i) => {
      const on = w.start + i === s.sel;
      const sep = r[0] === 'Execute' ? '' : ' :';
      return `<div class="row ${on ? 'sel' : ''}"><span>${esc(r[0])}${sep}</span><span class="v">${/<(span|sup|sub|i|b)[ >]/.test(r[1]) ? r[1] : esc(r[1])}</span></div>`;
    }).join('') + (s.note ? `<div class="note">${esc(s.note)}</div>` : '');
  },
  result(s) {
    const st = s.start || 0, n = 5;
    const rows = s.rows.slice(st, st + n);
    const more = `${st > 0 ? '▲' : ''}${st + n < s.rows.length ? '▼' : ''}`;
    return `<div class="ttl mode">${esc(s.title)}${more ? `<span style="float:right;font-size:3.2cqw">${more}</span>` : ''}</div><div class="res">${rows.map((r) =>
      `<span class="rk">${esc(r[0])}</span><span>${r[1] === '' ? '' : '=' + sci(r[1])}</span>`).join('')}</div>`;
  },
  sbox(s) {
    const [x0, x1] = s.win, W = 384, H = 150, X = (v) => ((v - x0) / (x1 - x0)) * W;
    const [mn, q1, md, q3, mx] = s.five, y = 70, h = 34;
    const g = `<line x1="${X(mn)}" x2="${X(q1)}" y1="${y}" y2="${y}" stroke="#1f5fd6" stroke-width="2"/><line x1="${X(q3)}" x2="${X(mx)}" y1="${y}" y2="${y}" stroke="#1f5fd6" stroke-width="2"/>
      <rect x="${X(q1)}" y="${y - h / 2}" width="${X(q3) - X(q1)}" height="${h}" fill="#fff" stroke="#1f5fd6" stroke-width="2"/>
      <line x1="${X(md)}" x2="${X(md)}" y1="${y - h / 2}" y2="${y + h / 2}" stroke="#1f5fd6" stroke-width="2"/>
      <line x1="${X(mn)}" x2="${X(mn)}" y1="${y - 8}" y2="${y + 8}" stroke="#1f5fd6" stroke-width="2"/><line x1="${X(mx)}" x2="${X(mx)}" y1="${y - 8}" y2="${y + 8}" stroke="#1f5fd6" stroke-width="2"/>`;
    return `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" aria-hidden="true">${g}</svg><div class="gtext" style="top:1cqw">MedBox</div>`;
  },
  tmenu(s) {
    return (s.title ? `<div class="ttl mode">${esc(s.title)}</div>` : '') + s.items.map((t) => `<div>${esc(t)}</div>`).join('');
  },
  list(s) {
    const cols = s.cols; const rowsN = 5;
    const sr = s.sel ? s.sel[1] : 0;
    const start = Math.max(0, sr - rowsN + 1);
    let h = '<table><colgroup><col style="width:13%"></colgroup><tr><th>SUB</th>' + cols.map((c) => `<th>${esc(c[0])}</th>`).join('') + '</tr>';
    for (let r = start; r < start + rowsN; r++) {
      h += `<tr><th>${r + 1}</th>` + cols.map((c, ci) => {
        const v = c[1][r] ?? '';
        const on = s.sel && s.sel[0] === ci && s.sel[1] === r;
        return `<td class="${on ? 'sel' : ''}">${esc(v)}</td>`;
      }).join('') + '</tr>';
    }
    return h + '</table>';
  },
  matrix(s) {
    const cols = s.m[0].length;
    let h = `<div class="ttl">Mat ${esc(s.name)}</div><table><colgroup><col style="width:9%"></colgroup><tr><th></th>` + Array.from({ length: cols }, (_, i) => `<th>${i + 1}</th>`).join('') + '</tr>';
    s.m.forEach((row, r) => {
      h += `<tr><th>${r + 1}</th>` + row.map((v, c) => `<td class="${s.sel && s.sel[0] === r && s.sel[1] === c ? 'sel' : ''}">${esc(v)}</td>`).join('') + '</tr>';
    });
    return h + '</table>';
  },
  mlist(s) {
    return '<div class="ttl">Matrix</div>' + s.items.map((it, i) => `<div class="row ${i === s.sel ? 'sel' : ''}"><span>${esc(it[0])}</span><span>:${esc(it[1])}</span></div>`).join('');
  },
  yeq(s) {
    const cols = ['#1a2bd8', '#c8231a', '#14a03c', '#d01fb4', '#000', '#1a2bd8'];
    return '<div class="ttl">Graph Func :Y=</div><div class="yeq">' + s.items.map((it, i) =>
      `<div class="row ${i === s.sel ? 'sel' : ''}"><span class="yn" style="color:${cols[i % 6]}">${esc(it[0])}${it[1] ? '=' : ':'}</span><span class="v">${it[1]}</span><span class="ls" style="color:${cols[i % 6]}">[—]</span></div>`).join('') + '</div>';
  },
  tbl(s) {
    // Mirrors the real fx-CG50 TABLE screen: no grid lines, short underlined headers,
    // bracket rails down the sides, X in black, Y columns in blue, 4 rows, and the
    // selected cell's full value shown large at the bottom right.
    const n = 4, sr = s.sel ? s.sel[0] : 0, start = Math.max(0, Math.min(sr - n + 1, s.rows.length - n));
    const tmpl = `grid-template-columns:repeat(${s.cols.length},var(--tbw))`;
    let h = (s.title ? `<div class="ttl">${esc(s.title)}</div>` : '') + `<div class="tbx"><div class="tbh" style="${tmpl}">` + s.cols.map((c) => `<span>${esc(c)}</span>`).join('') + `</div><div class="tbb" style="${tmpl}">`;
    s.rows.slice(start, start + n).forEach((row, i) => {
      h += row.map((v, c) => `<span class="${c ? 'y' : ''}${s.sel && s.sel[0] === start + i && s.sel[1] === c ? ' on' : ''}">${esc(v)}</span>`).join('');
    });
    const cur = s.sel ? (s.rows[s.sel[0]] || [])[s.sel[1]] : '';
    return h + `</div></div><div class="tbv">${esc(cur ?? '')}</div>`;
  },
  equa(s) {
    let h = `<div class="ttl mode">${esc(s.head)}</div><table><colgroup><col style="width:9%"></colgroup><tr><th></th>` + s.cols.map((c) => `<th>${esc(c)}</th>`).join('') + '</tr>';
    s.vals.forEach((row, r) => {
      h += `<tr><th>${r + 1}</th>` + row.map((v, c) => `<td class="${s.sel && s.sel[0] === r && s.sel[1] === c ? 'sel' : ''}">${esc(v)}</td>`).join('') + '</tr>';
    });
    return h + '</table>';
  },
  graph(s) {
    const [x0, x1, y0, y1] = s.win, W = 384, H = 150;
    const X = (x) => ((x - x0) / (x1 - x0)) * W, Y = (y) => H - ((y - y0) / (y1 - y0)) * H;
    const cols = ['var(--plot1)', 'var(--plot2)'];
    let g = `<line x1="0" x2="${W}" y1="${Y(0)}" y2="${Y(0)}" stroke="#111" stroke-width="1"/><line y1="0" y2="${H}" x1="${X(0)}" x2="${X(0)}" stroke="#111" stroke-width="1"/>`;
    const nice = (span) => { const r = span / 10, p = 10 ** Math.floor(Math.log10(r)); return [1, 2, 5, 10].map((m) => m * p).find((v) => v >= r); };
    const sx = nice(x1 - x0), sy = nice(y1 - y0);
    for (let i = Math.ceil(x0 / sx) * sx; i <= x1; i += sx) if (Math.abs(i) > 1e-9) g += `<line x1="${X(i)}" x2="${X(i)}" y1="${Y(0) - 2.5}" y2="${Y(0) + 2.5}" stroke="#111"/>`;
    for (let i = Math.ceil(y0 / sy) * sy; i <= y1; i += sy) if (Math.abs(i) > 1e-9) g += `<line y1="${Y(i)}" y2="${Y(i)}" x1="${X(0) - 2.5}" x2="${X(0) + 2.5}" stroke="#111"/>`;
    if (s.shade) { // [from, to, upper curve index, lower curve index or -1 for the x-axis]
      const [a, b2, ui, li] = s.shade;
      const up = s.curves[ui].filter(([x, y]) => x >= a && x <= b2 && y !== null);
      const lo = li >= 0 ? s.curves[li].filter(([x, y]) => x >= a && x <= b2 && y !== null).reverse() : [[b2, 0], [a, 0]];
      g += `<path d="M${up.concat(lo).map(([x, y]) => `${X(x).toFixed(1)} ${Y(y).toFixed(1)}`).join('L')}Z" fill="#8ed9f8" fill-opacity=".7" stroke="none"/>`;
    }
    s.curves.forEach((pts, i) => {
      let d = '', pen = false;
      pts.forEach(([x, y]) => {
        if (y === null || y < y0 - 2 || y > y1 + 2) { pen = false; return; }
        d += `${pen ? 'L' : 'M'}${X(x).toFixed(1)} ${Y(y).toFixed(1)}`; pen = true;
      });
      g += `<path d="${d}" fill="none" stroke="${cols[i % 2]}" stroke-width="2"/>`;
    });
    if (s.box) { const [bx1, by1, bx2, by2] = s.box; g += `<rect x="${Math.min(X(bx1), X(bx2))}" y="${Math.min(Y(by1), Y(by2))}" width="${Math.abs(X(bx2) - X(bx1))}" height="${Math.abs(Y(by2) - Y(by1))}" fill="none" stroke="#111" stroke-width="1.4" stroke-dasharray="5 3"/>`; }
    (s.dots || []).forEach(([x, y]) => { g += `<rect x="${X(x) - 3}" y="${Y(y) - 3}" width="6" height="6" fill="#1f5fd6"/>`; });
    if (s.mark) {
      const mx = X(s.mark[0]), my = Y(s.mark[1]);
      g += `<line x1="${mx - 7}" x2="${mx + 7}" y1="${my}" y2="${my}" stroke="#111" stroke-width="1.4"/><line y1="${my - 7}" y2="${my + 7}" x1="${mx}" x2="${mx}" stroke="#111" stroke-width="1.4"/><circle cx="${mx}" cy="${my}" r="3.2" fill="#111"/>`;
    }
    let h = `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" aria-hidden="true"><defs><clipPath id="gc"><rect width="${W}" height="${H}"/></clipPath></defs><g clip-path="url(#gc)">${g}</g></svg>`;
    if (s.head) h += `<div class="gtext" style="top:1cqw">${esc(s.head)}</div>`;
    if (s.foot) h += `<div class="gtext" style="bottom:.6cqw">${s.foot.map(esc).join('&ensp;&ensp;')}</div>`;
    return h;
  },
};
function lcdHTML(s) {
  if (!s) return '';
  const body = (SCREENS[s.type] || (() => ''))(s);
  if (s.type === 'menu') return `<div class="sb mm"><span class="bat"></span><b>MAIN MENU</b></div><div class="scr mm">${body}</div>`;
  const pad = s.type === 'graph' ? ' style="padding:0"' : '';
  return `${sbBar(s.sb)}<div class="scr"${pad}>${body}</div>${fkBar(s.fk, s.type)}`;
}


function keyBtn(id) {
  const k = K[id];
  const t = (k.t || '').split(' ').join(' ');
  const lb = (k.s || k.a) ? `<span class="lb">${k.s ? `<span class="s">${esc(k.s)}</span>` : ''}${k.a ? `<span class="a">${esc(k.a)}</span>` : ''}</span>` : '';
  return `<span class="k ${t}" data-k="${id}" role="img" aria-label="${esc(k.m)}">${lb}<span class="kl">${esc(k.m)}</span></span>`;
}
function keypadHTML() {
  const row = (ids, cls) => `<div class="krow ${cls}">${ids.map(keyBtn).join('')}</div>`;
  return row(['F1', 'F2', 'F3', 'F4', 'F5', 'F6'], 'c6 frow') +
    `<div class="krow top2">${['SHIFT', 'OPTN', 'VARS', 'MENU'].map(keyBtn).join('')}<div class="dpad">${keyBtn('UP')}${keyBtn('LEFT')}<span class="hub">REPLAY</span>${keyBtn('RIGHT')}${keyBtn('DOWN')}</div>${['ALPHA', 'SQR', 'POW', 'EXIT'].map(keyBtn).join('')}</div>` +
    row(['XTT', 'LOG', 'LN', 'SIN', 'COS', 'TAN'], 'c6') +
    row(['FRAC', 'SD', 'LP', 'RP', 'COMMA', 'STO'], 'c6') +
    row(['7', '8', '9', 'DEL', 'AC'], 'c5') + row(['4', '5', '6', 'MUL', 'DIV'], 'c5') +
    row(['1', '2', '3', 'ADD', 'SUB'], 'c5') + row(['0', 'DOT', 'EXP', 'NEG', 'EXE'], 'c5');
}

const CSS = `.kc { display: inline-flex; align-items: center; justify-content: center; min-width: 1.9em; height: 1.55em; padding: 0 .45em; border-radius: 6px; font-family: var(--f-mono); font-weight: 600; font-size: .78em; line-height: 1; vertical-align: .08em; background: var(--key-fn); color: var(--key-fn-ink); box-shadow: 0 2px 0 #0a0f1c; white-space: nowrap; margin: 0 .08em; } .kc.num { background: var(--key-num); color: var(--key-num-ink); box-shadow: 0 2px 0 #9aa3b4; } .kc.shift { background: var(--shift); color: #1a1405; box-shadow: 0 2px 0 #8a6a08; } .kc.alpha { background: var(--alpha); color: #2b0507; box-shadow: 0 2px 0 #92282c; } .kc.exe { background: var(--key-num); color: #2448d4; box-shadow: 0 2px 0 #9aa3b4; } .entry { font-family: var(--f-mono); font-weight: 600; background: var(--accent-soft); color: var(--ink); padding: 1px 6px; border-radius: 6px; white-space: nowrap; } .lcd { position: relative; aspect-ratio: 384 / 216; width: 100%; background: var(--lcd); color: var(--lcd-ink); border-radius: 3px; container-type: inline-size; display: flex; flex-direction: column; overflow: hidden; font-family: var(--f-mono); } .lcd .sb { height: 8.4cqw; flex: none; background: var(--lcd-sb); display: flex; align-items: center; gap: 1cqw; padding: 0 2cqw 0 1.6cqw; margin: 0 1.2cqw; font-family: var(--f-display); font-size: 3.3cqw; color: #000; font-weight: 700; border-bottom: .3cqw solid #000; } .lcd .sb .bat { flex: none; width: 2.5cqw; height: 4.6cqw; border: .4cqw solid #000; border-radius: .3cqw; margin-right: 6.5cqw; position: relative; background: repeating-linear-gradient(to top, #1a3df0 0 .85cqw, #fff .85cqw 1.15cqw); background-clip: content-box; padding: .25cqw; } .lcd .sb .bat::before { content: ""; position: absolute; top: -.9cqw; left: 25%; right: 25%; height: .5cqw; background: #000; } .lcd .sb .ind { border: .3cqw solid #000; border-radius: .5cqw; padding: 0 .45cqw; line-height: 1.15; letter-spacing: -.01em; } .lcd .sb .gap { width: 7cqw; flex: none; } .lcd .sb.mm { justify-content: center; position: relative; } .lcd .sb.mm .bat { position: absolute; left: 1.6cqw; top: 1.6cqw; margin: 0; } .lcd .sb.mm b { font-family: var(--f-mono); font-weight: 500; font-size: 4.3cqw; letter-spacing: .06em; color: #4a4a4a; } .lcd .scr { flex: 1; min-height: 0; padding: 1.2cqw 2.2cqw; font-size: 4.5cqw; line-height: 6.2cqw; position: relative; overflow: hidden; } .lcd .fk { height: 8cqw; flex: none; display: grid; grid-template-columns: repeat(6, 1fr); gap: .8cqw; padding: .9cqw .8cqw; background: var(--lcd-fk); } .lcd .fk span { background: #000; color: #fff; font-family: var(--f-display); font-size: 3.1cqw; font-weight: 700; display: grid; place-items: center; overflow: hidden; white-space: nowrap; letter-spacing: -.02em; clip-path: polygon(0 0, 100% 0, 100% 52%, 90% 100%, 0 100%); } .lcd .fk span.cmd { background: #fff; color: #000; box-shadow: inset 0 0 0 .35cqw #000; clip-path: none; border-radius: .3cqw; } .lcd .fk span:empty { background: transparent; box-shadow: none; } .lcd .row { display: grid; grid-template-columns: 44% 1fr; white-space: nowrap; } .lcd .row .v { overflow: hidden; text-overflow: ellipsis; } .lcd .sel { background: var(--lcd-sel); color: #fff; } .lcd .ttl { font-weight: 600; } .lcd .ttl.mode { color: var(--lcd-blue); } .lcd .res { display: grid; grid-template-columns: auto 1fr; gap: 0 1.4cqw; } .lcd .res .rk { padding-left: 4cqw; } .lcd table { border-collapse: collapse; width: 100%; font-size: 3.9cqw; line-height: 5.7cqw; table-layout: fixed; } .lcd th { background: #fff; font-weight: 600; text-align: center; border-bottom: .3cqw solid #000; } .lcd td, .lcd th { border-left: .25cqw solid #9a9a9a; padding: 0 1cqw; text-align: right; overflow: hidden; white-space: nowrap; } .lcd tr > :first-child { border-left: 0; } .lcd tr:not(:first-child) > th { border-bottom: 0; text-align: right; } .lcd td.sel { background: #000; color: #fff; }    .lcd .tbx { --tbw: 20cqw; margin: 2.2cqw 0 0 9.5cqw; font-size: 4.1cqw; line-height: 5.6cqw; } .lcd .tbh, .lcd .tbb { display: grid; column-gap: 3.4cqw; width: max-content; } .lcd .tbh { padding-left: 2cqw; margin-bottom: 1.6cqw; } .lcd .tbh span { text-align: center; font-weight: 600; border-bottom: .35cqw solid var(--lcd-blue); padding-bottom: .4cqw; } .lcd .tbb { position: relative; padding: 0 2cqw; border-left: .35cqw solid #111; border-right: .35cqw solid #111; } .lcd .tbb::before, .lcd .tbb::after { content: ""; position: absolute; width: 1.2cqw; height: 0; border-top: .35cqw solid #111; top: 0; } .lcd .tbb::before { left: 0; } .lcd .tbb::after { right: 0; } .lcd .tbb span { text-align: right; white-space: nowrap; overflow: hidden; padding: 0 .6cqw; } .lcd .tbb span.y { color: var(--lcd-blue); } .lcd .tbb span.on { background: #000; color: #fff; } .lcd .tbv { position: absolute; right: 2.2cqw; bottom: .4cqw; font-size: 6cqw; line-height: 1; } .lcd .hist { display: flex; flex-direction: column; } .lcd .hist .in { text-align: left; } .lcd .hist .out { text-align: right; } .lcd .cur { display: inline-block; width: .55cqw; height: 4.6cqw; background: #111; vertical-align: -.8cqw; margin-left: .3cqw; animation: blink 1s steps(1) infinite; } @keyframes blink { 50% { opacity: 0; } } @media (prefers-reduced-motion: reduce) { .lcd .cur { animation: none; } } .lcd .int { display: inline-flex; align-items: center; font-size: 6cqw; line-height: 1; } .lcd .fr { display: inline-flex; flex-direction: column; align-items: center; vertical-align: middle; line-height: 1.05; font-size: .85em; margin: 0 .4cqw; } .lcd .fr > span:first-child { border-bottom: .35cqw solid currentColor; padding: 0 .6cqw; } .lcd .sig { display: inline-flex; flex-direction: column; align-items: center; vertical-align: middle; line-height: 1; margin-right: .6cqw; } .lcd .sig b { font-size: 6.4cqw; font-weight: 400; line-height: .95; } .lcd .sig small { font-size: 2.6cqw; line-height: 1.1; } .lcd .lim { display: inline-flex; flex-direction: column; font-size: 2.6cqw; line-height: 1.15; margin: 0 .6cqw 0 -.4cqw; } .lcd .mcol { display: inline-flex; flex-direction: column; border-left: .35cqw solid #111; border-right: .35cqw solid #111; padding: 0 1.2cqw; line-height: 5.6cqw; text-align: right; } .lcd .scr.mm { padding: 1cqw 5.2cqw 1cqw 1.6cqw; } .lcd .menu { display: grid; grid-template-columns: repeat(4, 1fr); grid-template-rows: repeat(3, 1fr); gap: .6cqw 1.6cqw; height: 100%; } .lcd .ic { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: .3cqw; border-radius: .8cqw; min-width: 0; padding: .3cqw 0; } .lcd .ic img { display: block; width: 100%; height: auto; aspect-ratio: 82 / 38; } .lcd .ic span { font-family: var(--f-display); font-weight: 600; font-size: 3.7cqw; line-height: 1; color: #6e6e6e; white-space: nowrap; letter-spacing: -.01em; } .lcd .ic.sel { background: #9fd8fa; } .lcd .ic.sel span { color: #000; } .lcd .mscroll { position: absolute; right: 1.2cqw; top: 9.6cqw; bottom: 1cqw; width: 3cqw; background: #ececec; display: flex; justify-content: center; font-size: 2.6cqw; line-height: 1; padding: .6cqw 0; color: #222; } .lcd .mscroll.dn { align-items: flex-end; } .lcd svg { display: block; width: 100%; height: 100%; } .lcd .gtext { position: absolute; left: 2.2cqw; font-size: 3.6cqw; line-height: 1.25; background: rgba(255,255,255,.85); padding: 0 .6cqw; } .lcd .yeq .row { grid-template-columns: 9cqw 1fr auto; } .lcd .yeq .yn { font-weight: 700; } .lcd .yeq .ls { padding-right: 2cqw; font-weight: 700; } .lcd .yeq .sel .yn, .lcd .yeq .sel .ls { color: #fff !important; } .lcd .yeq .sw { display: inline-block; width: 1.8cqw; height: 3.6cqw; margin-right: 1cqw; vertical-align: -.5cqw; } .lcd .note { font-size: 3.4cqw; color: #3b4660; } .keys { display: flex; flex-direction: column; gap: 7px; flex: 1; min-height: 0; } .keys .krow { flex: 1; min-height: 0; } .keys .krow.top2 { flex: 2; grid-template-rows: minmax(0, 1fr) minmax(0, 1fr); } .keys .krow { grid-template-rows: minmax(0, 1fr); } .keys .k { min-height: 0; height: 100%; padding-top: 10px; } .keys .k.num { min-height: 0; } .keys .dpad { height: 100%; width: auto; max-width: 100%; aspect-ratio: 1; } .krow { display: grid; gap: 7px 7px; } .krow.c6 { grid-template-columns: repeat(6, 1fr); } .krow.frow { padding: 0 12px; gap: 4px; } .krow.c5 { grid-template-columns: repeat(5, 1fr); gap: 7px 9px; } .krow.top2 { grid-template-columns: repeat(4, 1fr) 2fr; grid-template-rows: auto auto; } .k { position: relative; border: 0; border-radius: 7px; padding: 12px 2px 4px; display: flex; flex-direction: column; align-items: center; justify-content: flex-end; background: var(--key-fn); color: var(--key-fn-ink); font-family: var(--f-display); font-weight: 600; font-size: 13px; line-height: 1; min-height: 34px; box-shadow: 0 3px 0 #0a0a0b; transition: transform .08s; } .k .lb { display: flex; gap: 4px; position: absolute; top: 2px; left: 0; right: 0; justify-content: center; font-size: 8.5px; font-family: var(--f-body); font-weight: 600; letter-spacing: 0; line-height: 1; white-space: nowrap; } .k .lb .s { color: var(--shift-lb); } .k .lb .a { color: var(--alpha); } .k.f { min-height: 26px; padding: 10px 0 0; background: transparent; box-shadow: none; color: #fff; justify-content: center; } .k.f > .kl { background: radial-gradient(circle at 50% 35%, #a3a6ab, #7d8086); border-radius: 50%; aspect-ratio: 1; height: 100%; max-height: 40px; min-height: 22px; display: grid; place-items: center; font-family: var(--f-display); font-size: 13px; box-shadow: 0 2px 0 #2a2b2e; } .k.f .lb { top: 0; } .k.f.lit { outline: 0; } .k.f.lit > .kl { outline: 3px solid var(--hit); outline-offset: 1px; } .k.num { background: var(--key-num); color: var(--key-num-ink); box-shadow: 0 3px 0 #8b8d92; font-size: 17px; min-height: 40px; } .k.num > .kl { background: transparent; } .k.num .lb { top: 3px; } .k.op { font-size: 17px; } .k.shift { color: var(--shift); } .k.alpha { color: var(--alpha); } .k.exe { background: var(--key-num); color: #2448d4; font-weight: 700; box-shadow: 0 3px 0 #8b8d92; } .k.ac { background: var(--key-blue); color: #fff; box-shadow: 0 3px 0 #233a94; } .k.ac > .kl, .k.del > .kl { background: transparent; } .k.del { background: var(--key-blue); color: #fff; box-shadow: 0 3px 0 #233a94; } .k.lit { outline: 3px solid var(--hit); outline-offset: 1px; z-index: 1; } .k .badge { position: absolute; top: -9px; right: -7px; background: var(--hit); color: #1a1405; font-family: var(--f-mono); font-size: 11px; font-weight: 600; border-radius: 999px; min-width: 19px; height: 19px; padding: 0 5px; display: grid; place-items: center; box-shadow: 0 1px 0 rgba(0,0,0,.4); } .dpad { grid-column: 5; grid-row: 1 / span 2; position: relative; display: grid; grid-template-columns: 1fr 1.1fr 1fr; grid-template-rows: 1fr 1fr 1fr; gap: 2px; background: radial-gradient(circle, #a9acb1 0 36%, #c6c8cc 37% 72%, #b3b5b9 73%); box-shadow: inset 0 0 0 2px #2c2d30, 0 3px 0 #2a2b2e; border-radius: 50%; aspect-ratio: 1; max-width: 104px; justify-self: center; width: 100%; padding: 6px; } .dpad .k { min-height: 0; padding: 0; border-radius: 6px; font-size: 12px; justify-content: center; box-shadow: none; background: transparent; color: #3a3b3f; } .dpad .k > .kl { background: transparent; } .dpad .k[data-k="UP"] { grid-area: 1 / 2; } .dpad .k[data-k="LEFT"] { grid-area: 2 / 1; } .dpad .k[data-k="RIGHT"] { grid-area: 2 / 3; } .dpad .k[data-k="DOWN"] { grid-area: 3 / 2; } .dpad .hub { grid-area: 2 / 2; border-radius: 50%; background: #9a9da2; display: grid; place-items: center; font-size: 7px; color: #3a3b3e; font-family: var(--f-body); letter-spacing: .04em; } .keys[hidden] { display: none; } 
.lcd:has(.cap){aspect-ratio:396/224} .lcd .cap{display:block;width:100%;height:100%}
.play{display:grid;grid-template-columns:minmax(0,1fr) 372px;gap:22px;align-items:start;font:400 16px/1.5 var(--f-body);color:var(--ink)}
.ways{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:12px}
button{font:inherit;color:inherit;cursor:pointer}
.ways button{display:grid;text-align:left;border:1px solid var(--line);border-radius:10px;background:var(--surface);padding:7px 14px;font-weight:600;font-size:15px}
.ways small{font-size:12.5px;font-weight:500;color:var(--muted)}
.ways button[aria-pressed=true]{border-color:var(--accent);background:var(--accent-soft)}
ol{list-style:none;margin:0;padding:0;border:1px solid var(--line);border-radius:14px;background:var(--surface);overflow:hidden}
li+li{border-top:1px solid var(--line)}
li button{display:grid;grid-template-columns:28px minmax(0,1fr);gap:12px;width:100%;text-align:left;border:0;background:none;padding:11px 14px;line-height:1.75}
li button:hover{background:var(--accent-soft)}
li b{display:grid;place-items:center;width:28px;height:28px;border-radius:50%;border:1px solid var(--line);font-size:14px;color:var(--muted);line-height:1}
li .done b{color:var(--good);border-color:var(--good)}
li [aria-current]{background:var(--accent-soft);box-shadow:inset 4px 0 0 var(--accent)}
li [aria-current] b{background:var(--accent);border-color:var(--accent);color:var(--on-accent)}
:focus-visible{outline:3px solid var(--accent);outline-offset:-3px}
.entry{background:none;border:1px solid var(--line);color:var(--ink)}
.calc{position:sticky;top:72px;display:flex;flex-direction:column;gap:9px;padding:10px 12px 14px;border:3px solid var(--cb-rim);border-radius:22px 22px 30px 30px;background:var(--cb);box-shadow:0 0 0 3px var(--cb-shell)}
.ctop{display:grid;grid-template-columns:60px 1fr 60px;align-items:center;text-align:center;color:#e6e7ea;font-size:14px;font-weight:600}
.ctop button,.tog{border:0;border-radius:9px;background:#2b2c30;color:#eef2fb;height:36px}
.ctop button:disabled{opacity:.35;cursor:default}
.tog{height:30px;font-size:13px;font-weight:600}
.say{display:none;margin:0;padding:2px 4px;color:#fff;font-size:15px;line-height:1.75}.kc{border:1px solid #80838a}
.keys .krow{flex:none}.keys .k{height:36px}.keys .k.f{height:32px}.keys .krow.top2{grid-template-rows:36px 36px}.keys .dpad{height:79px;width:79px;padding:4px;grid-template-rows:repeat(3,minmax(0,1fr));gap:0}.keys .dpad .k{height:100%;padding:0}.dpad .hub{font-size:6px}
.keys .k.num{height:39px;min-height:0;font-size:16px}
.k .lb{font-size:8px}
@media(max-width:900px){.play{grid-template-columns:minmax(0,1fr)}.calc{order:-1;position:static;width:100%;max-width:400px;margin:0 auto}.say{display:block}.say .entry{border-color:#80838a;color:#fff}}
@media(max-width:700px){.calc{position:sticky;top:112px;z-index:2;max-width:330px;padding:8px 10px 10px;border-radius:18px}.calc:has(.keys:not([hidden])){position:static}.ctop button{height:32px}}
`;
const FONT = `:host{display:block;--f-display:"Saira Semi Condensed","Arial Narrow",system-ui,sans-serif;--f-body:Inter,system-ui,sans-serif;--f-mono:"IBM Plex Mono",ui-monospace,Consolas,monospace;--hit:#ffc929;--plot1:#1f5fd6;--plot2:#d4262f;
  --body: #1a2337;
  --body-edge: #2c3754;
  --cb: #4a4b4f;          /* fx-CG50 body: charcoal with a blue rim and a silver shell */
  --cb-rim: #5ea2de;
  --cb-shell: #d9dce0;
  --key-fn: #1e1f22;
  --key-fn-ink: #f4f5f7;
  --key-num: #eeeff1;
  --key-num-ink: #1b1c20;
  --key-exe: #2a5bd0;
  --key-blue: #4d6ef0;    /* DEL and AC/ON */
  --shift: #f0bf2a;
  --shift-lb: #e4b45a;
  --alpha: #ff6b6f;
  --lcd: #ffffff;
  --lcd-ink: #000000;
  --lcd-sb: #ffffff;
  --lcd-fk: #ffffff;
  --lcd-sel: #0a10c2;     /* the real highlight bar */
  --lcd-blue: #1426d6;    /* mode titles: Equation, Binomial, Recursion */
}
*,*::before,*::after{box-sizing:border-box}[hidden]{display:none!important}`;
// What a screen shows, in words, for a screen reader.
const say = (s) => s.type === 'graph' ? `Graph screen${s.head ? `, ${s.head}` : ''}${s.foot ? `, ${s.foot.join(', ')}` : ''}` : 'Calculator screen: ' + lcdHTML(s).replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
// A step or screen can carry a real capture ("img") in place of the drawn screen.
const screen = (s, img) => `<div class="bezel"><div class="lcd" role="img" aria-label="${esc(say(s))}">${img ? `<img class="cap" src="${img}" alt="">` : lcdHTML(s)}</div></div>`;

customElements.define('cg-lcd', class extends HTMLElement {
  connectedCallback() {
    const s = G.screens[this.getAttribute('n')], r = this.shadowRoot || this.attachShadow({ mode: 'open' });
    r.innerHTML = `<style>${FONT}${CSS}:host{max-width:400px;margin:0 auto}</style>${screen(s, s.img)}`;
  }
});
// Keys named in ordinary text, such as {{F5}}.
customElements.define('cg-key', class extends HTMLElement {
  connectedCallback() { (this.shadowRoot || this.attachShadow({ mode: 'open' })).innerHTML = `<style>${FONT}${CSS}:host{display:inline}</style>${chip(this.getAttribute('k'))}`; }
});
customElements.define('cg-player', class extends HTMLElement {
  connectedCallback() {
    this.c = G.cards[this.getAttribute('n')]; this.way = 0; this.i = 0; this.pad = !matchMedia('(max-width:700px)').matches;
    if (this.shadowRoot) return this.draw();
    this.r = this.attachShadow({ mode: 'open' });
    this.r.addEventListener('click', (e) => {
      const b = e.target.closest('button'); if (!b) return;
      if (b.dataset.i) this.i = +b.dataset.i;
      else if (b.dataset.way) { this.way = +b.dataset.way; this.i = 0; }
      else if (b.dataset.go) this.i += +b.dataset.go;
      else this.pad = !this.pad;
      const id = b.id; this.draw();
      const to = this.r.getElementById(id); (to && !to.disabled ? to : this.r.querySelector('[aria-current]')).focus({ preventScroll: true });
    });
    this.draw();
  }
  draw() {
    const c = this.c, ways = c.methods || [{ steps: c.steps }], L = ways[this.way].steps, s = L[this.i], now = parseStep(s.t);
    this.r.innerHTML = `<style>${FONT}${CSS}</style><section class="play" aria-label="Key by key">
      <div class="left">${ways.length > 1 ? `<div class="ways" role="group" aria-label="Ways to do it">${ways.map((w, i) => `<button id="w${i}" data-way="${i}" aria-pressed="${i === this.way}"><small>Way ${i + 1}</small>${esc(w.label)}</button>`).join('')}</div>` : ''}
      <ol>${L.map((x, i) => `<li><button id="s${i}" data-i="${i}"${i === this.i ? ' aria-current="step"' : ''} class="${i < this.i ? 'done' : ''}"><b>${i + 1}</b><span>${parseStep(x.t).html}</span></button></li>`).join('')}</ol></div>
      <div class="calc"><div class="ctop"><button id="back" data-go="-1" aria-label="Previous step" ${this.i ? '' : 'disabled'}>◀</button><span aria-live="polite">Step ${this.i + 1} of ${L.length}</span><button id="next" data-go="1" aria-label="Next step" ${this.i < L.length - 1 ? '' : 'disabled'}>▶</button></div>
      <p class="say">${now.html}</p>${screen(s.s, s.img)}<button class="tog" id="pad" aria-expanded="${this.pad}">${this.pad ? 'Hide keys' : 'Show keys'}</button><div class="keys" ${this.pad ? '' : 'hidden'}>${keypadHTML()}</div></div></section>`;
    const at = {};
    now.keys.forEach((k, i) => (at[k] ||= []).push(i + 1));
    Object.entries(at).forEach(([k, n]) => {
      const e = this.r.querySelector(`.k[data-k="${k}"]`); if (!e) return;
      e.classList.add('lit');
      e.insertAdjacentHTML('beforeend', `<span class="badge">${n.length > 3 ? `${n[0]}…×${n.length}` : n.join(',')}</span>`);
    });
  }
});
})();
