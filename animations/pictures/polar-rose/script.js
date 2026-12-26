// p3 page 14, skill 3.14 (polar function graphs), question f2: the rose r = 3 sin 2θ, and why a petal lands in quadrant IV.
playSkill({
  id: 'polar-rose', end: 57, payoff: 55,
  alt: 'Sketching the polar graph of r = 3 sin 2 theta. At theta = pi/4, r = 3, so the point is 3 units along the ray. At theta = 3pi/4, r = -3, so the point is 3 units backward, in quadrant IV. As theta goes from 0 to 2pi, r is positive, negative, positive, negative, and each quarter turn draws one petal. The rose has 4 petals of length 3.',
  eq: 400, size: 29, rows: [126, 182, 236, 126, 182, 236, 196, 250],
  work: [
    {at: 7.4, row: 0, until: 16.4, L: [['r', 'r', {from: []}]], R: [['f', '3\\sin\\big(2\\big(\\G{\\tfrac{\\pi}{4}}\\big)\\big)', {from: []}]]},
    {at: 9.4, row: 1, until: 16.4, L: [], R: [['f', '3\\sin\\big(\\tfrac{\\pi}{2}\\big)', {from: ['0.f']}]]},
    {at: 11.2, row: 2, until: 16.4, L: [], R: [['v', '\\B{3}', {from: ['1.f']}]]},
    {at: 24.4, row: 3, until: 33.6, L: [['r', 'r', {from: []}]], R: [['f', '3\\sin\\big(2\\big(\\G{\\tfrac{3\\pi}{4}}\\big)\\big)', {from: []}]]},
    {at: 26.2, row: 4, until: 33.6, L: [], R: [['f', '3\\sin\\big(\\tfrac{3\\pi}{2}\\big)', {from: ['3.f']}]]},
    {at: 28, row: 5, until: 33.6, L: [], R: [['v', '\\A{-3}', {from: ['4.f']}]]},
    {at: 50, row: 6, eq: 446, L: [['p', '\\text{petals}', {from: []}]], R: [['v', '2(2) = 4', {from: []}]]},
    {at: 52, row: 7, eq: 446, L: [['q', '\\text{length}', {from: []}]], R: [['v', '3', {from: []}]]}
  ],
  figure({ease, mix, path, show, camera, poly, seg, label, at}) {
    const PI = Math.PI, C = [178, 285], O = [0, 0], f = q => 3 * Math.sin(2 * q), xy = (r, q) => [r * Math.cos(q), r * Math.sin(q)];
    camera([{x: 0, y: 0, sx: C[0], sy: C[1], s: 48}])(0);
    const px = (e, x, y, o) => at(e, O, x - C[0], y - C[1], o), dot = r => path({stroke: 'none', 'data-r': r});
    const spot = (e, x, y, o, r = 7) => { e.setAttribute('d', `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`); show(e, o); };
    const line = (e, P, o) => { e.setAttribute('d', P.length > 1 ? 'M' + P.map(p => p.map(v => v.toFixed(1)).join(' ')).join('L') : 'M0 0'); show(e, P.length > 1 ? o : 0); };
    const scr = ([x, y]) => [C[0] + 48 * x, C[1] - 48 * y];
    // the polar grid
    const grid = {stroke: 'var(--grid)', 'stroke-width': 1.5};
    for (const r of [1, 2, 3]) { const e = path(grid); spot(e, ...C, .5, 48 * r); }
    for (let k = 0; k < 4; k++) { const e = path(grid), a = xy(3, k * PI / 4); seg(e, a.map(v => -v), a, 1, k % 2 ? .3 : .75); }
    for (const [s, x, y] of [['0', 342, 285], ['\\tfrac{\\pi}{2}', 178, 119], ['\\pi', 17, 285], ['\\tfrac{3\\pi}{2}', 178, 452]]) px(label(`\\htmlClass{mut}{${s}}`, 22), x, y, 1);
    for (const r of [2, 3]) px(label(`\\htmlClass{mut}{${r}}`, 16), C[0] + 48 * r - 8, C[1] + 11, 1);
    // r against θ
    const X = q => 392 + 184 * q / (2 * PI), Y = r => 388 - 22 * r, strip = [];
    const ax = path({stroke: 'var(--ink)', 'stroke-width': 2}), up = path({stroke: 'var(--ink)', 'stroke-width': 2}), marks = path({...grid});
    ax.setAttribute('d', `M392 388H586`); up.setAttribute('d', 'M392 312V464'); marks.setAttribute('d', [1, 2, 3, 4].map(k => `M${X(k * PI / 2)} 322V454`).join('') + 'M392 322H576M392 454H576');
    for (const [s, x, y, z] of [['r', 392, 298, 24], ['\\theta', 583, 372, 22], ['3', 380, 322, 18], ['-3', 374, 454, 18], ['\\tfrac{\\pi}{2}', X(PI / 2), 477, 19], ['\\pi', X(PI), 477, 19], ['\\tfrac{3\\pi}{2}', X(3 * PI / 2), 477, 19], ['2\\pi', X(2 * PI), 477, 19]]) strip.push([label(`\\htmlClass{${s === 'r' || s === '\\theta' ? 'ink' : 'mut'}}{${s}}`, z), x, y]);
    const sign = k => k % 2 ? 'var(--a)' : 'var(--b)';
    const petal = [0, 1, 2, 3].map(k => path({stroke: sign(k), 'stroke-width': 4.5, fill: sign(k), 'fill-opacity': 0})), wave = [0, 1, 2, 3].map(k => path({stroke: sign(k), 'stroke-width': 3.5}));
    const back = path({stroke: 'var(--go)', 'stroke-width': 2.5, 'stroke-dasharray': '3 8'}), ray = path({stroke: 'var(--go)', 'stroke-width': 3}), turn = path({stroke: 'var(--go)', 'stroke-width': 3});
    const rad = path({'stroke-width': 6}), bar = path({'stroke-width': 5}), tip = [0, 1, 2, 3].map(() => dot()), pen = dot(), pen2 = dot();
    const goal = label('r = 3\\sin 2\\theta', 38), q1 = label('\\G{\\tfrac{\\pi}{4}}', 27), q2 = label('\\G{\\tfrac{3\\pi}{4}}', 27), p1 = label('\\big(\\B{3}, \\G{\\tfrac{\\pi}{4}}\\big)', 25), p2 = label('\\big(\\A{{-}3}, \\G{\\tfrac{3\\pi}{4}}\\big)', 25);
    // the angle of the ray, as [start, end, from, to]
    const move = [[3.8, 5.6, 0, PI / 4], [16.6, 17.4, PI / 4, 0], [17.8, 22.4, 0, PI / 2], [23.2, 24.2, PI / 2, 3 * PI / 4], [33.6, 34.4, 3 * PI / 4, PI / 2], [34.8, 38.8, PI / 2, PI], [39.8, 43.4, PI, 3 * PI / 2], [44.6, 48.2, 3 * PI / 2, 2 * PI]];
    const smooth = u => { u = Math.max(0, Math.min(1, u)); return mix(u, u * u * (3 - 2 * u), .5); };
    const on = (t, a, b = 1e9, d = .5) => ease((t - a) / d) * (1 - ease((t - b) / d));
    return t => {
      let q = 0; for (const [a, b, c, d] of move) if (t >= a) q = mix(c, d, smooth((t - a) / (b - a)));
      let drawn = 0; for (const [a, b, c, d] of move) if (d - c > 1.5 && t >= a) drawn = mix(c, d, smooth((t - a) / (b - a)));
      const sweeping = move.some(([a, b, c, d]) => d - c > 1.5 && t >= a && t <= b + .4), k = Math.min(3, Math.floor((q - 1e-6) / (PI / 2))), done = on(t, 49);
      px(goal, 300, 44, 1); const g = on(t, 12.6); for (const [e, x, y] of strip) px(e, x, y, g); show(ax, g); show(up, g); show(marks, .4 * g);
      for (let i = 0; i < 4; i++) {
        const A = [], B = [], a = i * PI / 2, b = Math.min(drawn, a + PI / 2); if (b > a) for (let j = 0; j <= 60; j++) { const s = mix(a, b, j / 60); A.push(scr(xy(f(s), s))); B.push([X(s), Y(f(s))]); }
        line(petal[i], A, 1); petal[i].setAttribute('fill-opacity', .22 * done); line(wave[i], B, 1);
      }
      // the ray and its angle
      const live = on(t, 3.6, 48.4); seg(ray, O, xy(3, q), 1, live);
      const neg = f(q) < -1e-3, r = t < 16.6 ? 3 * ease((t - 13.2) / 1.6) : t < 17.6 ? 0 : t > 23 && t < 33.6 ? (t < 24.2 ? 0 : -3 * ease((t - 30) / 1.9)) : t > 33.4 && t < 34.6 ? 0 : f(q);
      seg(back, O, xy(-3, q), 1, live * Math.max(on(t, 29.2, 33.4), sweeping && neg ? 1 : 0));
      const T = []; for (let j = 0; j <= 40; j++) { const s = q * j / 40; T.push([C[0] + 24 * Math.cos(s), C[1] - 24 * Math.sin(s)]); } line(turn, T, Math.max(on(t, 3.8, 16.2), on(t, 23.4, 33.2)));
      const col = r < 0 ? 'var(--a)' : 'var(--b)', see = Math.abs(r) > .02 ? live : 0, w = xy(r, q), s = scr(w);
      rad.setAttribute('stroke', col); seg(rad, O, w, 1, see); pen.setAttribute('fill', 'var(--ink)'); spot(pen, ...s, see, 8);
      bar.setAttribute('stroke', col); line(bar, [[X(q), Y(0)], [X(q), Y(r)]], see); pen2.setAttribute('fill', 'var(--ink)'); spot(pen2, X(q), Y(r), see, 6);
      // the four tips
      [[PI / 4, 14.8], [3 * PI / 4, 31.9], [5 * PI / 4, 49], [7 * PI / 4, 49]].forEach(([g, z], i) => { tip[i].setAttribute('fill', 'var(--ink)'); spot(tip[i], ...scr(xy(f(g), g)), on(t, z), 7); });
      const e1 = scr(xy(3, PI / 4)), e2 = scr(xy(3, 3 * PI / 4)), e3 = scr(xy(3, -PI / 4));
      px(q1, e1[0] + 16, e1[1] - 22, on(t, 5.2, 14.2)); px(p1, e1[0] + 18, e1[1] - 36, on(t, 14.8)); px(q2, e2[0] - 20, e2[1] - 24, on(t, 24, 33.2)); px(p2, e3[0] + 10, e3[1] + 36, on(t, 31.9));
    };
  },
  beats: [
    {at: 0, name: 'the goal', cap: '\\text{Sketch this polar graph.}'},
    {at: 3.4, name: 'how r and theta work', cap: '\\G{\\theta}\\text{ turns the ray. }r\\text{ is how far to go.}'},
    {at: 7, name: 'evaluate at pi/4', cap: '\\text{Evaluate }r\\text{ when }\\G{\\theta = \\tfrac{\\pi}{4}}.'},
    {at: 13, name: 'plot it', cap: 'r = \\B{3}\\text{: go 3 units along the ray.}'},
    {at: 16.6, name: 'first petal', cap: '\\text{From }0\\text{ to }\\tfrac{\\pi}{2}\\text{, }r\\text{ is }\\B{\\text{positive}}.'},
    {at: 23.2, name: 'evaluate at 3pi/4', cap: '\\text{Evaluate }r\\text{ when }\\G{\\theta = \\tfrac{3\\pi}{4}}.'},
    {at: 29.4, name: 'negative r', cap: 'r = \\A{-3}\\text{: go 3 units }\\A{\\text{backward}}.'},
    {at: 33.6, name: 'second petal', cap: '\\text{Here }r\\text{ is }\\A{\\text{negative}}\\text{: the petal is opposite.}'},
    {at: 39.4, name: 'third petal', cap: '\\text{From }\\pi\\text{ to }\\tfrac{3\\pi}{2}\\text{, }r\\text{ is }\\B{\\text{positive}}.'},
    {at: 44.2, name: 'fourth petal', cap: '\\A{\\text{Negative}}\\text{ again: opposite the ray.}'},
    {at: 49, name: 'count the petals', cap: 'n = 2\\text{ is even, so there are }2n\\text{ petals.}'}
  ]
});
