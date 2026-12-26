// t4 page 4, skill 4.04 (triangles inside shapes), question f2: the area of a regular pentagon with sides of 8 cm.
playSkill({
  id: 'pentagon-area', end: 55, payoff: 53,
  alt: 'Finding the area of a regular pentagon with sides of 8 cm. It splits into 5 equal triangles with 72 degree angles at the center. The height a cuts one into two right triangles with a 36 degree angle and a 4 cm side. Tangent gives a = 5.506 cm, so one triangle is 22.02 square cm and the pentagon is about 110 square cm.',
  eq: 452, size: 31, rows: [120, 220, 78, 176, 262, 308, 388, 150, 226, 180, 256],
  work: [
    {at: 8.4, row: 0, until: 20.3, L: [['n', '\\dfrac{360^\\circ}{5}', {from: []}]], R: [['v', '72^\\circ', {from: []}]]},
    {at: 13.6, row: 1, until: 20.3, L: [['n', '\\dfrac{72^\\circ}{2}', {from: ['0.v']}]], R: [['v', '\\B{36^\\circ}', {from: []}]]},
    {at: 21.4, row: 2, until: 37.2, L: [['t', '\\tan\\B{36^\\circ}', {from: []}]], R: [['f', '\\dfrac{4}{\\A{a}}', {from: []}]]},
    {at: 25.4, row: 3, until: 37.2, L: [['p', '(', {go: 1, from: ['2.t']}], ['t', '\\tan\\B{36^\\circ}'], ['q', ')', {go: 1, from: ['2.t']}]], R: [['p2', '\\Big(', {go: 1, from: ['2.f']}], ['f', '\\dfrac{4}{\\htmlClass{den}{\\A{a}}}'], ['q2', '\\Big)', {go: 1, from: ['2.f']}]]},
    {at: 27.2, row: 3, until: 37.2, L: [['m', 'a', {go: 1, from: []}], ['p', '(', {go: 1}], ['t', '\\tan\\B{36^\\circ}'], ['q', ')', {go: 1}]], R: [['m2', 'a', {go: 1, from: []}], ['p2', '\\Big(', {go: 1}], ['f', '\\dfrac{4}{\\htmlClass{den}{\\A{a}}}'], ['q2', '\\Big)', {go: 1}]]},
    {at: 29.8, row: 4, until: 37.2, L: [['a', '\\A{a}', {from: ['3.m']}], ['t', '\\,\\tan\\B{36^\\circ}', {from: ['3.t']}]], R: [['4', '4', {from: ['3.f'], cx: 532}]]},
    {at: 32.4, row: 5, until: 37.2, op: 'div', L: [['d', '\\tan 36^\\circ']], R: [['d2', '\\tan 36^\\circ']]},
    {at: 34.8, row: 6, until: 37.2, rel: '\\approx', L: [['a', '\\A{a}', {from: ['4.a']}]], R: [['v', '\\A{5.506}', {from: ['4.4', '5.d2']}]]},
    {at: 38.6, row: 7, until: 43.4, eq: 402, L: [['A', '\\text{Area}', {from: []}]], R: [['h', '\\tfrac12(8)(\\A{5.506})', {from: []}]]},
    {at: 40.8, row: 8, until: 43.4, eq: 402, rel: '\\approx', L: [], R: [['v', '22.02\\text{ cm}^2', {from: ['7.h']}]]},
    {at: 49, row: 9, eq: 430, L: [['A', '\\text{Area}', {from: []}]], R: [['h', '5(22.02)', {from: []}]]},
    {at: 50.6, row: 10, eq: 430, rel: '\\approx', L: [], R: [['v', '110\\text{ cm}^2', {from: ['9.h']}]]}
  ],
  strike: [{at: 28.8, row: 3, k: 'm2'}, {at: 28.8, row: 3, k: 'f', part: 'den'}, {at: 33.8, row: 4, k: 't'}, {at: 33.8, row: 5, k: 'd'}],
  figure({ease, mix, path, show, camera, poly, seg, angle, square, label, at}) {
    const a = 4 / Math.tan(Math.PI / 5), R = 4 / Math.sin(Math.PI / 5), O = [0, 0], M = [0, -a];
    const V = [0, 1, 2, 3, 4].map(k => { const d = (72 * k - 126) * Math.PI / 180; return [R * Math.cos(d), R * Math.sin(d)]; });
    const look = camera([
      {x: 0, y: .65, sx: 300, sy: 262, s: 33},                          // the whole pentagon
      {at: 6.8, x: 0, y: .65, sx: 158, sy: 250, s: 20.5},               // beside the working
      {at: 11, x: 0, y: -a / 2, sx: 158, sy: 260, s: 32},               // one triangle
      {at: 16.6, x: 2, y: -a / 2, sx: 158, sy: 250, s: 46},             // its right half
      {at: 37, x: 0, y: -a / 2, sx: 158, sy: 250, s: 32},
      {at: 43, x: 0, y: .65, sx: 158, sy: 250, s: 20.5}
    ]);
    const fill = V.map(() => path({fill: 'var(--b)', stroke: 'none'})), edge = V.map(() => path({'stroke-width': 3}));
    const outline = path({'stroke-width': 4}), half = path({fill: 'var(--b)', 'stroke-width': 4}), height = path({stroke: 'var(--a)', 'stroke-width': 4}), corner = path({'stroke-width': 2.5}), opp = path({'stroke-width': 9});
    const arc72 = path({stroke: 'var(--ink)'}), arc36 = path({stroke: 'var(--b)', 'stroke-width': 3.5});
    const L8 = label('8\\text{ cm}'), L4 = label('4\\text{ cm}'), La = label('\\A{a}', 32), L55 = label('\\A{5.506}', 25), L72 = label('72^\\circ', 25), L36 = label('\\B{36^\\circ}', 27), parts = V.map(() => label('22.02', 19));
    const on = (t, a, b = 1e9, d = .6) => ease((t - a) / d) * (1 - ease((t - b) / .5));
    return t => {
      look(t);
      const split = on(t, 3.4), apart = .55 * on(t, 4, 6.2, .9), one = on(t, 11, 43), right = on(t, 16.8, 37, 1), cut = on(t, 12.2, 43);
      V.forEach((v, k) => {
        const w = V[(k + 1) % 5], d = (72 * k - 90) * Math.PI / 180, m = [apart * Math.cos(d), apart * Math.sin(d)], go = p => [p[0] + m[0], p[1] + m[1]], T = [O, v, w].map(go);
        const rest = k ? 1 - one : 1 - right, full = ease((t - 44.4 - .85 * k) / .6);
        poly(fill[k], T, mix(.14 * split, .5, full) * rest + (k ? 0 : .14 * one * (1 - right)));
        poly(edge[k], T, split * (1 - (k ? one : right)));
        const c = Math.cos(d) * a * .66, s = Math.sin(d) * a * .66; at(parts[k], [c, s], 0, 0, full);
      });
      poly(outline, V, 1 - Math.max(on(t, 3.8, 6.8), one));
      poly(half, [O, M, V[1]], right); half.setAttribute('fill-opacity', .2);
      seg(opp, M, V[1], 1, on(t, 20.9, 22.3, .4)); height.setAttribute('stroke-width', 4 + 5 * on(t, 22.3, 23.9, .4));
      seg(height, O, M, ease((t - 12.2) / .9), cut); square(corner, M, 1, 1, 17, on(t, 13, 43));
      angle(arc72, O, -126, -54, 34, ease((t - 7.6) / .8), 1 - ease((t - 13.2) / .5)); at(L72, O, 0, 54, on(t, 8, 12));
      angle(arc36, O, -90, -54, mix(46, 58, right), ease((t - 13.8) / .8), on(t, 13.8, 37)); at(L36, O, mix(27, 32, right), mix(80, 88, right), on(t, 14.6, 37));
      at(L8, M, 0, 24, 1 - Math.max(on(t, 16.6, 37.4), on(t, 3.8, 6.6))); at(L4, [2, -a], 0, 26, on(t, 17.6, 36.8));
      at(La, [0, -a / 2], -20, 0, on(t, 12.8, 35.6)); at(L55, [0, -a * .74], -40, 0, on(t, 38, 43));
    };
  },
  beats: [
    {at: 0, name: 'the pentagon', cap: '\\text{Find the area of this regular pentagon.}'},
    {at: 3.2, name: 'split it', cap: '\\text{Split it into 5 equal triangles.}'},
    {at: 7, name: 'the center angle', cap: '\\text{The 5 angles at the center share }360^\\circ.'},
    {at: 11, name: 'draw the height', cap: '\\text{The height }\\A{a}\\text{ cuts one triangle in half.}'},
    {at: 16.6, name: 'a right triangle', cap: '\\text{Now it is a right triangle. Which ratio?}'},
    {at: 20.6, name: 'use tangent', cap: '\\text{Opposite is 4, adjacent is }\\A{a}\\text{: use tan.}'},
    {at: 25.2, name: 'multiply by a', cap: '\\text{Wrap both sides, then multiply by }\\G{a}.'},
    {at: 32.2, name: 'divide by tan 36', cap: '\\text{Divide both sides by }\\G{\\tan 36^\\circ}.'},
    {at: 37.2, name: 'one triangle', cap: '\\text{Area of one triangle: half base times height.}'},
    {at: 43.2, name: 'all five', cap: '\\text{Put the 5 equal triangles back.}'},
    {at: 50.4, name: 'the answer', cap: '\\text{The area is about 110 cm}^2.'}
  ]
});
