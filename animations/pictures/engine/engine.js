/* Skill animation engine 2: working set out the way a teacher writes it, then a graph of the original equation,
   or a moving geometry figure beside the working.
   A skill is a script (see ../variables-both-sides/script.js). Needs KaTeX on the page.
   ?theme=dark|light  ?transparent  ?t=<seconds> freezes a frame
   ?once plays one time, holds the last frame and tells the parent page, so a player can start the next skill. */
function playSkill(S) {
  const P = new URLSearchParams(location.search), root = document.documentElement;
  if (P.get('theme')) root.classList.toggle('dark', P.get('theme') === 'dark');
  if (P.has('transparent')) root.classList.add('clear');
  const stage = (S.host || document.body).appendChild(Object.assign(document.createElement('div'), {id: 'stage'}));
  stage.setAttribute('role', 'group'); stage.setAttribute('aria-label', S.alt);
  const NS = 'http://www.w3.org/2000/svg', svg = stage.appendChild(document.createElementNS(NS, 'svg'));
  for (const [k, v] of [['viewBox', '0 0 600 600'], ['width', 600], ['height', 600], ['aria-hidden', 'true']]) svg.setAttribute(k, v);
  const el = (n, a, to = svg) => { const e = to.appendChild(document.createElementNS(NS, n)); for (const k in a) e.setAttribute(k, a[k]); return e; };
  // \A{..} left side, \B{..} right side, \G{..} the move, \N{..} rejected
  const macros = Object.fromEntries([['A', 'a'], ['B', 'b'], ['G', 'go'], ['N', 'no']].map(([m, c]) => ['\\' + m, `\\htmlClass{${c}}{#1}`]));
  const tex = s => katex.renderToString(s, {output: 'html', trust: true, strict: false, macros: {...macros}});
  const div = (cls, s, pre = '') => { const d = stage.appendChild(document.createElement('div')); d.className = cls; d.innerHTML = pre + tex(s); return d; };
  const ease = x => { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); }, mix = (a, b, u) => a + (b - a) * u;
  const place = (...z) => put(...z), put = (e, x, y, o) => { e.style.transform = `translate(${x}px,${y}px)`; e.style.opacity = o; e.style.visibility = o > .004 ? '' : 'hidden'; };

  /* ---------- the working ----------
     work: [{at, row, L, R}], in time order. Two states with the same row are the same line being changed, such as brackets going on.
     A token is [key, tex, {go, from: ["row.key"], under: "row.key", right: true, cx, wait, no}].
       from   what it is made from: it travels from there. The default is the same key in the state before.
       under  written below that term, right edges in line. right: straight after the token before it.
     op: true   a line written below the equation, such as -2x on both sides, with a rule drawn under it.
     op: "div"  a fraction bar under each side, with the divisor below it.
     noeq: true no equals sign. rel: another sign, such as \\approx. until: the time this line leaves (for a new stage).
     fresh: true  a new start, so nothing travels in from an earlier line. aside: true  a side note or a wrong try: it neither dims nor dims the lines above it.
     A second problem: give the first one negative rows (S.rows can be an object), with until, so that the graphed equation is row 0.
     S.graph can be a list, one graph for each problem: then a graph names the row of its equation (row) and when it leaves (until).
     S.rows holds the baseline of each row, S.eq the x of the equals signs (eq on a line overrides it), S.size the type size. */
  const SIDE = 34, D = .9, latest = new Map(), rows = [], GS = [].concat(S.graph || []);
  const states = S.work.map(s => {
    const EQ = s.eq || S.eq || 300, y = S.rows[s.row], all = [], above = latest.get(s.row - 1);
    const look = r => { const [n, k] = r.split('.'); return latest.get(+n)?.find(o => o.k === k); };
    const mk = side => (s[side] || []).map(([k, t, p = {}]) => {
      const e = div('tok' + (p.go || s.op ? ' go' : ''), t, '<i></i>'); if (S.size) e.style.fontSize = S.size + 'px'; const o = {k, t, side, p, e, w: e.offsetWidth, h: e.offsetHeight, up: e.querySelector('i').offsetTop};
      o.y = y - o.up; all.push(o); return o;
    });
    const L = mk('L'), R = mk('R');
    let x = EQ - SIDE; for (const o of [...L].reverse()) o.x = x -= o.w;
    x = EQ + SIDE; for (const o of R) { o.x = x; x += o.w; }
    if (s.op === 'div') for (const T of [L, R]) { const q = above.filter(o => o.side === T[0].side), l = Math.min(...q.map(o => o.x)), r = Math.max(...q.map(o => o.x + o.w)), m = (l + r) / 2; T[0].x = (l + r - T[0].w) / 2; T[0].line = [Math.min(l, m - T[0].w / 2) - 5, Math.max(r, m + T[0].w / 2) + 5]; }
    all.forEach((o, i) => {
      if (o.p.cx !== undefined) o.x = o.p.cx - o.w / 2;
      if (o.p.under) { const q = look(o.p.under); o.x = q.x + q.w - o.w; }
      if (o.p.right) o.x = all[i - 1].x + all[i - 1].w;
    });
    if (!s.op && !s.noeq) { const e = div('tok', s.rel || '=', '<i></i>'); if (S.size) e.style.fontSize = S.size + 'px'; all.push({k: '=', t: s.rel || '=', side: 'E', p: {}, e, w: e.offsetWidth, h: e.offsetHeight, up: e.querySelector('i').offsetTop, x: EQ - e.offsetWidth / 2, y: y - e.querySelector('i').offsetTop}); }
    const before = s.fresh ? null : latest.get(s.row), last = s.fresh ? null : before || (rows.length ? latest.get(rows.at(-1)) : null);
    for (const o of all) {
      if (s.op) continue;
      const src = (o.p.from ? o.p.from.map(look) : [last?.find(q => q.k === o.k)]).filter(Boolean);
      if (src.length) { o.sx = src.reduce((n, q) => n + q.x + q.w / 2, 0) / src.length - o.w / 2; o.sy = src[0].y + src[0].up - o.up; }
      if (before) { const q = before.find(q => q.k === o.k && q.t === o.t); if (q) { o.keep = true; q.kept = true; } }
    }
    latest.set(s.row, all); if (!rows.includes(s.row)) rows.push(s.row);
    const out = {...s, all, y};
    if (s.op === true) { const T = [...all, ...above]; out.rule = el('path', {stroke: 'var(--ink)', 'stroke-width': 2.5}); out.ext = [Math.min(...T.map(o => o.x)) - 6, Math.max(...T.map(o => o.x + o.w)) + 6]; }
    if (s.op === 'div') for (const o of all) o.rule = el('path', {stroke: 'var(--go)', 'stroke-width': 3});
    return out;
  });
  states.forEach((s, i) => { s.off = states.slice(i + 1).find(n => n.row === s.row); s.G = GS.find(g => g.at > (s.at || 0)) || (GS.length ? GS.at(-1) : S.check); s.done = s.aside ? undefined : states.find(n => n.row > s.row && !n.op && !n.aside); });
  // strike: a term cancelled or rejected. {at, row, k, no, part}. part: a \\htmlClass inside the term, such as a denominator.
  for (const k of S.strike || []) for (const s of states) if (s.row === k.row) for (const o of s.all) if (o.k === k.k) {
    const u = o.e.appendChild(document.createElement('u')); if (k.no) u.className = 'no';
    const lead = /^\{\}/.test(o.t) ? 9 : 0; u.style.left = lead - 3 + 'px'; u.style.right = '-3px'; u.style.top = o.up - 12 + 'px'; (o.cut = o.cut || []).push([k.at, u, o.w]);
    if (k.part) { const q = o.e.querySelector('.' + k.part).getBoundingClientRect(), r = o.e.getBoundingClientRect(); u.style.left = q.left - r.left - 3 + 'px'; u.style.right = 'auto'; u.style.width = q.width + 6 + 'px'; u.style.top = (q.top + q.bottom) / 2 - r.top + 'px'; o.cut.at(-1)[2] = q.width; }
  }
  const DIM = .5, C = S.check;
  function work(t) {
    for (const s of states) {
      const G = s.G, g = G ? ease((t - G.at) / .9) : 0;   // the graph that ends this problem, or the check if there is no graph
      const dim = s.done ? mix(1, DIM, ease((t - s.done.at) / D)) : 1, gone = s.off ? t >= s.off.at : false, out = s.off ? ease((t - s.off.at) / D) : 0;
      const first = G && s.row === (G.row ?? 0), keep = G && (first || s.row === G.keep), bye = s.until ? 1 - ease((t - s.until) / .5) : 1;
      const left = (keep ? mix(dim, 1, g) : dim * (G ? 1 - ease((t - G.at) / .5) : 1)) * bye;
      const lift = G && s.row === G.keep ? (G.keepY - s.y) * g : first && G.goalY ? (G.goalY - s.y) * g : 0, c = C && G && s.row === G.keep ? ease((t - C.at) / .9) : 0;
      for (const o of s.all) {
        const u = s.at ? ease((t - s.at - (o.p.wait || (s.op && o.side === 'R' ? .6 : 0))) / (s.op ? .5 : D)) : ease(t / .5);
        const col = c && C.cols.find(q => q.k === o.k), side = c ? col ? (col.cx - o.x - o.w / 2) * c : 0 : 0;
        put(o.e, mix(o.sx ?? o.x, o.x, u) + side, mix(o.sy ?? o.y, o.y, u) + lift, (o.keep ? +(u > 0) : u) * (o.kept ? +!gone : 1 - out) * left * (c && !col ? 1 - c : 1));
        if (first && GS.length && o.side !== 'E') o.e.style.color = `color-mix(in srgb,var(--${o.side === 'L' ? 'a' : 'b'}) ${100 * g}%,var(--ink))`;
        for (const [at, e, w] of o.cut || []) { if (first) e.style.opacity = .9 * (1 - g); e.style.transform = `rotate(-${Math.max(12, 32 - w / 5)}deg) scaleX(${ease((t - at) / .4)})`; }
        if (o.rule) { o.rule.setAttribute('d', `M${o.line[0]} ${S.rows[s.row - 1] + 14}H${mix(o.line[0], o.line[1], u)}`); o.rule.style.opacity = u ? left : 0; }
      }
      if (s.rule) { const u = ease((t - s.at - 1.3) / .6); s.rule.setAttribute('d', `M${s.ext[0]} ${s.y + 15}H${mix(s.ext[0], s.ext[1], u)}`); s.rule.style.opacity = u ? left : 0; }
    }
  }
  // arcs: {at, to, row, from, onto}: an arc over one line, from one term to another.
  const arcs = (S.arcs || []).map(m => {
    const T = states.find(q => q.row === m.row).all, [p, q] = [m.from, m.onto].map(k => T.find(o => o.k === k)), a = p.x + p.w / 2, b = q.x + q.w * (m.pos || .62), y = S.rows[m.row] - 31;
    return {...m, e: el('path', {d: `M${a} ${y}Q${(a + b) / 2} ${y - 10 - (b - a) * .24} ${b} ${y}`, fill: 'none', stroke: 'var(--go)', 'stroke-width': 3, 'stroke-linecap': 'round', pathLength: 1, 'stroke-dasharray': 1})};
  });

  const graphs = GS.map(makeGraph), figure = S.figure ? S.figure(geometry()) : () => {};
  /* ---------- the graph, only at the end ----------
     goalY: where row 0 moves when the graph comes, if it does not already sit at the top.
     ystep and xstep: the spacing of the grid and its numbers. xstep is 1 if left out.
     L and R: {f, from, gap, tag: [tex, x, y]}. gap: a vertical asymptote. points: [{at, x, L, R, across}]: both heights at x. Equal heights meet in one dot.
     points can be left out, for lines that never meet. R.over: true draws the right side on top, for two sides that are the same line.
     across: true also carries the height over to the y-axis. */
  function makeGraph(G, n) {
  const [l, tp, w, h] = G.box || [50, 136, 500, 392], [x0, x1, y0, y1] = G.view, X = x => l + (x - x0) / (x1 - x0) * w, Y = y => tp + (y1 - y) / (y1 - y0) * h, xs = G.xstep || 1;
  const all = el('g', {}), pic = el('g', {}, all), nums = [];
  el('rect', {x: l, y: tp, width: w, height: h}, el('clipPath', {id: 'box' + n}));
  for (let x = Math.ceil(x0 / xs) * xs; x <= x1; x += xs) { el('path', {d: `M${X(x)} ${tp}V${tp + h}`, stroke: 'var(--grid)', 'stroke-opacity': .3}, pic); if (x && x > x0 && x < x1 && !(G.skipX || []).includes(x)) nums.push([div('lab mut', String(x)), x, 'x']); }
  for (let y = Math.ceil(y0 / G.ystep) * G.ystep; y <= y1; y += G.ystep) { el('path', {d: `M${l} ${Y(y)}H${l + w}`, stroke: 'var(--grid)', 'stroke-opacity': .3}, pic); if (y && y > y0 && y < y1 && !(G.skipY || []).includes(y)) nums.push([div('lab mut', String(y)), y, 'y']); }
  el('path', {d: `M${l} ${Y(0)}H${l + w}M${X(0)} ${tp}V${tp + h}`, stroke: 'var(--ink)', 'stroke-width': 2, fill: 'none'}, pic);
  for (const n of nums) { n[0].style.fontSize = '21px'; n.push(n[2] === 'x' ? X(n[1]) - n[0].offsetWidth / 2 : X(0) - n[0].offsetWidth - 8, n[2] === 'x' ? Y(0) + 9 : Y(n[1]) - n[0].offsetHeight / 2); }
  const pts = (G.points || []).map(p => ({...p, drop: el('path', {stroke: 'var(--ink)', 'stroke-width': 2.5, 'stroke-dasharray': '3 6'}, all), n: div('lab', String(p.x)), ...(p.across && {row: el('path', {stroke: 'var(--ink)', 'stroke-width': 2.5, 'stroke-dasharray': '3 6'}, all), m: div('lab', String(p.L))})}));
  const curve = (c, col, dash) => ({...c, e: el('path', {fill: 'none', stroke: `var(--${col})`, 'stroke-width': 4.5, 'clip-path': `url(#box${n})`, ...(dash && {'stroke-dasharray': '14 7'})}, all), lab: div('lab ' + col, c.tag[0])});
  const CR = curve(G.R, 'b', true), CL = curve(G.L, 'a'); if (G.R.over) CL.e.after(CR.e);
  for (const p of pts) { p.dots = p.L === p.R ? [el('circle', {r: 9, fill: 'var(--ink)'}, all)] : [el('circle', {r: 8, fill: 'var(--a)'}, all), el('circle', {r: 8, fill: 'var(--b)'}, all)]; p.n.style.fontSize = '27px'; if (p.m) p.m.style.fontSize = '25px'; }
  if (G.gap !== undefined) el('path', {d: `M${X(G.gap)} ${tp}V${tp + h}`, stroke: 'var(--mut)', 'stroke-width': 2, 'stroke-dasharray': '6 6'}, pic);
  return t => {
    const q = (S.check ? 1 - ease((t - S.check.at) / .6) : 1) * (G.until ? 1 - ease((t - G.until) / .5) : 1), put = (e, x, y, o) => place(e, x, y, o * q); all.style.opacity = q;
    const g = ease((t - G.at - .4) / .8); pic.style.opacity = g;
    for (const [e, v, axis, x, y] of nums) { const p = axis === 'x' && pts.find(p => p.x === v); put(e, x, y, g * (p ? 1 - ease((t - p.at - .6) / .4) : 1)); }
    for (const c of [CL, CR]) {
      const a = Math.max(x0, c.from ?? x0), u = ease((t - c.at) / 1.4), b = mix(a, x1, u); let d = '';
      let was = a; for (let i = 0; i <= 300; i++) { const x = a + (b - a) * (i / 300) ** (c.from === undefined ? 1 : 2), cut = c.gap !== undefined && was < c.gap && x >= c.gap; if (c.gap !== undefined && Math.abs(x - c.gap) < 1e-6) continue; was = x; d += `${i && !cut ? 'L' : 'M'}${X(x).toFixed(2)} ${Y(c.f(x)).toFixed(2)}`; }
      c.e.setAttribute('d', d); c.e.style.opacity = u ? 1 : 0; put(c.lab, X(c.tag[1]), Y(c.tag[2]) - c.lab.offsetHeight / 2, ease((t - c.at - .7) / .6));
    }
    for (const p of pts) {
      const v = ease((t - p.at) / .4), u = ease((t - p.at - .3) / .7);
      p.dots.forEach((d, i) => { d.setAttribute('cx', X(p.x)); d.setAttribute('cy', Y(i ? p.R : p.L)); d.style.opacity = v; });
      p.drop.setAttribute('d', p.L === p.R ? `M${X(p.x)} ${Y(p.L)}V${mix(Y(p.L), Y(0), u)}` : `M${X(p.x)} ${Y(p.L)}V${mix(Y(p.L), Y(p.R), u)}`); p.drop.style.opacity = v;
      put(p.n, X(p.x) - p.n.offsetWidth / 2 + (p.dx || 0), p.above ? Y(0) - 7 - p.n.offsetHeight : Y(0) + 7, ease((t - p.at - .7) / .4));
      if (p.across) { const a = ease((t - p.at - 1.2) / .8); p.row.setAttribute('d', `M${X(p.x)} ${Y(p.L)}H${mix(X(p.x), X(0), a)}`); p.row.style.opacity = a ? 1 : 0; put(p.m, X(0) - p.m.offsetWidth - 7, Y(p.L) - p.m.offsetHeight / 2, ease((t - p.at - 1.8) / .4)); }
    }
  };
  }

  /* ---------- geometry ----------
     S.figure(api) draws in the figure's own units and returns draw(t). api.camera(keys) moves the view:
     {at, x, y: the point to look at, sx, sy: where it sits on the canvas, s: pixels per unit}. */
  function geometry() {
    let cam = {}; const pt = p => [cam.sx + (p[0] - cam.x) * cam.s, cam.sy - (p[1] - cam.y) * cam.s];
    const path = (a = {}) => el('path', {fill: 'none', stroke: 'var(--ink)', 'stroke-width': 3, 'stroke-linejoin': 'round', 'stroke-linecap': 'round', ...a});
    const show = (e, o) => { e.style.opacity = o; };
    return {ease, mix, path, show, pt,
      camera: keys => t => { cam = {...keys[0]}; for (const k of keys.slice(1)) { const u = ease((t - k.at) / (k.for || 1.4)); for (const v of ['x', 'y', 'sx', 'sy', 's']) cam[v] = mix(cam[v], k[v], u); } },
      poly: (e, P, o = 1) => { e.setAttribute('d', 'M' + P.map(p => pt(p).join(' ')).join('L') + 'Z'); show(e, o); },
      seg: (e, a, b, u = 1, o = 1) => { e.setAttribute('d', `M${pt(a).join(' ')}L${pt([mix(a[0], b[0], u), mix(a[1], b[1], u)]).join(' ')}`); show(e, u ? o : 0); },
      // an angle at p from direction a to direction b, in degrees, r pixels out
      angle: (e, p, a, b, r, u = 1, o = 1) => { const [x, y] = pt(p), q = d => [x + r * Math.cos(d * Math.PI / 180), y - r * Math.sin(d * Math.PI / 180)], m = mix(a, b, u); e.setAttribute('d', `M${q(a).join(' ')}A${r} ${r} 0 0 0 ${q(m).join(' ')}`); show(e, u ? o : 0); },
      square: (e, p, dx, dy, r, o = 1) => { const [x, y] = pt(p); e.setAttribute('d', `M${x + dx * r} ${y}V${y - dy * r}H${x}`); show(e, o); },
      label: (s, size = 27) => { const e = div('lab', s); e.style.fontSize = size + 'px'; return e; },
      // put a label at a point, moved by dx, dy pixels
      at: (e, p, dx, dy, o) => { const [x, y] = pt(p); put(e, x - e.offsetWidth / 2 + dx, y - e.offsetHeight / 2 + dy, o); }};
  }

  /* ---------- the check, after the graph or in place of it ----------
     Without a graph, give the check keep and keepY (and goalY), as for a graph.
     check: {at, size, cols: [{k, cx, lines: [[at, left, relation, right, y]], end: [at, tex, y]}]}. k is the answer that heads the column. */
  const lines = (S.check?.cols || []).flatMap(c => c.lines.map(([at, a, r, b, y]) => {
    const T = [a, r, b].map(s => { const e = div('tok', s, '<i></i>'); e.style.fontSize = (S.check.size || 31) + 'px'; return e; }), W = T.map(e => e.offsetWidth), x = c.cx - (W[0] + W[1] + W[2] + 20) / 2;
    return {at, T, x: [x, x + W[0] + 10, x + W[0] + W[1] + 20], y: T.map(e => y - e.querySelector('i').offsetTop)};
  })), ends = (S.check?.cols || []).filter(c => c.end).map(c => { const e = div('lab', c.end[1]); e.style.fontSize = '28px'; return {at: c.end[0], e, x: c.cx - e.offsetWidth / 2, y: c.end[2] - e.offsetHeight / 2}; });
  function check(t) {
    for (const l of lines) l.T.forEach((e, i) => put(e, l.x[i], l.y[i] - 12 * (1 - ease((t - l.at) / .6)), ease((t - l.at) / .6)));
    for (const l of ends) put(l.e, l.x, l.y, ease((t - l.at) / .5));
  }

  /* ---------- takeaways, the last screen ----------
     take: {at, goal, result, lines: [tex, ...]}. Everything else fades and the summary stays on screen when the animation ends,
     so the last frame also works as a thumbnail. Two or three lines, each under about 36 characters. The matching beat has cap: ''. */
  let takeLines = [];
  const K = S.take, old = [...stage.querySelectorAll('.tok,.lab')], sum = [];
  if (K) {
    const add = (s, size, y, at, x) => { const e = div('lab', s); e.style.fontSize = size + 'px'; sum.push({e, at, x: x ?? 300 - e.offsetWidth / 2, y: y - e.offsetHeight / 2}); return e; };
    add('\\htmlClass{mut}{\\text{Takeaways}}', 25, 48, K.at + .4); add(K.goal, 46, 122, K.at + .4); add(K.result, 38, 202, K.at + 1);
    const w = K.lines.map((s, i) => add(`\\text{${i + 1}.}\\;\\;${s}`, K.size || 33, 306 + 74 * i, K.at + 2 + 1.1 * i, 0)), x = 300 - Math.max(...w.map(e => e.offsetWidth)) / 2;
    sum.slice(3).forEach(o => { o.x = x; }); takeLines = w;
    K.rule = el('path', {d: 'M70 254H530', stroke: 'var(--grid)', 'stroke-width': 2}, stage.appendChild(svg.cloneNode(false)));
  }
  function take(t) {
    const u = ease((t - K.at) / .6);
    if (u) for (const e of old) e.style.opacity *= 1 - u;
    svg.style.opacity = 1 - u; K.rule.style.opacity = ease((t - K.at - 1.4) / .5);
    for (const o of sum) { const v = ease((t - o.at) / .6); put(o.e, o.x, o.y + 10 * (1 - v), v); }
  }

  /* ---------- captions, clock and controls ---------- */
  const cap = stage.appendChild(document.createElement('div')); cap.id = 'cap'; cap.className = 'lab';
  const caps = S.beats.map(b => tex(b.cap)), END = S.end, once = P.has('once') || !!K, again = tex('\\htmlClass{mut}{\\text{Click to play again}}'); let shown = -1;
  const bar = stage.appendChild(document.createElement('div')); bar.id = 'bar';
  const segs = S.beats.map((b, i) => {
    const k = bar.appendChild(document.createElement('button')); k.innerHTML = '<i><b></b></i>'; k.setAttribute('aria-label', `Step ${i + 1}: ${b.name}`);
    k.onclick = e => { e.stopPropagation(); t = b.at + (i ? .01 : 0); on = true; frame(t); }; return k.querySelector('b');
  });
  const endOf = i => S.beats[i + 1]?.at ?? END;
  function frame(t) {
    work(t); for (const g of graphs) g(t); figure(t); check(t); if (K) take(t);
    for (const m of arcs) { m.e.setAttribute('stroke-dashoffset', 1 - ease((t - m.at) / .6)); m.e.style.opacity = t > m.at ? 1 - ease((t - m.to) / .5) : 0; }
    const k = S.beats.findLastIndex(b => t >= b.at);
    const n = K && t >= END ? -2 : k;
    if (n !== shown) { cap.innerHTML = n < 0 ? again : caps[k]; shown = n; }
    cap.style.opacity = ease((t - S.beats[k].at) / .4);
    segs.forEach((s, i) => { s.style.width = 100 * Math.max(0, Math.min(1, (t - S.beats[i].at) / (endOf(i) - S.beats[i].at))) + '%'; });
    stage.style.opacity = once || P.has('t') ? 1 : 1 - ease((t - END + .5) / .5);
  }
  const fit = () => { const W = S.host?.clientWidth ?? innerWidth, H = S.host?.clientHeight ?? innerHeight, s = Math.min(W, H) / 600; stage.style.transform = `translate(${(W - 600 * s) / 2}px,${(H - 600 * s) / 2}px) scale(${s})`; };
  addEventListener('resize', fit); fit();
  if (S.host) { bar.remove(); new ResizeObserver(fit).observe(S.host);
    // for the editor: new words for a caption or a takeaway line
    return Object.assign(frame, {caption: (i, s) => { caps[i] = tex(s); shown = -1; }, takeaway: (i, s) => { takeLines[i].innerHTML = tex(`\\text{${i + 1}.}\\;\\;${s}`); }}); }   // a player page keeps the clock and calls frame(t), see ../narration/
  const still = matchMedia('(prefers-reduced-motion:reduce)').matches;
  let t = P.has('t') ? +P.get('t') : still ? S.payoff : 0, on = !P.has('t') && !still, before = performance.now();
  frame(t);
  if (P.has('t')) window.seek = frame;   // for the screenshot check
  const go = now => {
    if (on) {
      t += Math.max(0, Math.min(.1, (now - before) / 1000));
      if (t >= END) { if (once) { t = END; on = false; parent.postMessage({skillEnded: S.id}, '*'); } else t = 0; }
      frame(t);
    }
    before = now; requestAnimationFrame(go);
  };
  requestAnimationFrame(go);
  const toggle = () => { if (!on && once && t >= END) t = 0; on = !on; };
  stage.addEventListener('click', toggle);
  addEventListener('keydown', e => {
    const k = S.beats.findLastIndex(b => t >= b.at);
    if (e.key === ' ' && e.target === document.body) { toggle(); e.preventDefault(); }
    else if (e.key === 'ArrowRight') frame(t = S.beats[Math.min(k + 1, S.beats.length - 1)].at + .01);
    else if (e.key === 'ArrowLeft') frame(t = S.beats[Math.max(0, t - S.beats[k].at < 1 ? k - 1 : k)].at + .01);
  });
}
