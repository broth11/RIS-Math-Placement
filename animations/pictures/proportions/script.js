// g5 page 3, first written question: solve n/15 = 4/6 with the factor, then with cross products.
playSkill({
  id: 'proportions', end: 59.5, payoff: 58.5,
  alt: 'Solving n over 15 equals 4 over 6. The denominator 6 is multiplied by 2.5 to get 15, so the numerator 4 is multiplied by 2.5 to get n = 10. Substituting 10 for n, both ratios simplify to two thirds, the constant of proportionality. Setting the cross products equal gives 6n = 60, so n = 10 again. Adding 9 to both quantities gives 13 over 15, which is not equal to 4 over 6. Takeaways: equivalent ratios have the same constant; multiply both quantities by the same factor; adding the same amount changes the ratio.',
  rows: [150, 302, 354, 410, 468, 300, 400, 486, 280, 340, 390, 458, 302, 354, 428, 502],
  // Row 0 stays bright the whole time, so every other line is an aside. Each method clears before the next one.
  work: [
    {at: 0, row: 0, L: [['f', '\\dfrac{n}{15}', {cx: 210}]], R: [['g', '\\dfrac{4}{6}', {cx: 390}]]},
    // the factor
    {at: 5.4, row: 1, aside: true, fresh: true, until: 18.4, L: [['a', '15\\div 6', {from: ['0.f']}]], R: [['b', '\\G{2.5}']]},
    {at: 8, row: 2, aside: true, fresh: true, until: 18.4, L: [['a', '6\\times\\G{2.5}', {from: ['0.g']}]], R: [['b', '15']]},
    {at: 13.8, row: 3, aside: true, fresh: true, until: 18.4, L: [['a', '4\\times\\G{2.5}', {from: ['0.g']}]], R: [['b', '10']]},
    {at: 15.8, row: 4, aside: true, fresh: true, noeq: true, until: 18.4, L: [['s', 'n=10', {from: ['3.b'], cx: 300}]]},
    // the check
    {at: 18.9, row: 5, aside: true, fresh: true, rel: '\\stackrel{?}{=}', until: 28, L: [['f', '\\dfrac{\\G{(10)}}{15}', {from: ['0.f'], cx: 210}]], R: [['g', '\\dfrac{4}{6}', {from: ['0.g'], cx: 390}]]},
    {at: 21.2, row: 6, aside: true, fresh: true, until: 28, L: [['f', '\\dfrac{2}{3}', {from: ['5.f'], cx: 210}]], R: [['g', '\\dfrac{2}{3}', {from: ['5.g'], cx: 390, wait: 1.2}], ['ok', '\\G{\\checkmark}', {cx: 460, wait: 2.6}]]},
    {at: 25.2, row: 7, aside: true, fresh: true, noeq: true, until: 28, L: [['t', '\\text{\\small constant of proportionality: }\\G{\\tfrac{2}{3}}', {cx: 300}]]},
    // the cross products
    {at: 30.8, row: 8, aside: true, fresh: true, until: 40.4, L: [['a', 'n\\cdot 6', {from: ['0.f']}]], R: [['b', '15\\cdot 4', {from: ['0.g'], wait: 1.3}]]},
    {at: 33.8, row: 9, aside: true, fresh: true, until: 40.4, L: [['6', '6', {from: ['8.a']}], ['n', 'n', {from: ['8.a']}]], R: [['b', '60', {from: ['8.b']}]]},
    {at: 35.9, row: 10, op: 'div', aside: true, until: 40.4, L: [['6', '6']], R: [['6b', '6']]},
    {at: 38, row: 11, aside: true, fresh: true, noeq: true, until: 40.4, L: [['s', 'n=10', {from: ['9.n', '9.b'], cx: 300}]]},
    // the mistake
    {at: 43, row: 12, aside: true, fresh: true, until: 51, L: [['a', '6\\N{{}+9}', {from: ['0.g']}]], R: [['b', '15']]},
    {at: 44.8, row: 13, aside: true, fresh: true, until: 51, L: [['a', '4\\N{{}+9}', {from: ['0.g']}]], R: [['b', '13']]},
    {at: 46.8, row: 14, aside: true, fresh: true, rel: '\\N{\\ne}', until: 51, L: [['f', '\\dfrac{\\N{13}}{15}', {from: ['13.b'], cx: 210}]], R: [['g', '\\dfrac{4}{6}', {from: ['0.g'], cx: 390}]]},
    {at: 48.6, row: 15, aside: true, fresh: true, noeq: true, until: 51, L: [['s', '\\N{n=13\\text{ is not a solution}}', {cx: 300}]]}
  ],
  strike: [{at: 37.2, row: 9, k: '6'}, {at: 37.2, row: 10, k: '6'}],
  // arrows from the right ratio to the left one, and the two diagonals of the cross products, in canvas pixels
  figure(api) {
    const {ease, path, show, label} = api, view = api.camera([{at: 0, x: 0, y: 0, sx: 0, sy: 0, s: 1}]);
    const arrow = (at, to, up, s, col) => {
      const y = up ? 88 : 196, k = up ? -1 : 1, a = {stroke: `var(--${col})`, 'stroke-width': 3.5}, l = label(s, 28);
      const e = path({...a, d: `M390 ${y}Q300 ${y + 56 * k} 214 ${y + 4 * k}`, pathLength: 1, 'stroke-dasharray': 1}), h = path({...a, d: `M${up ? '230 78L212 85L218 66' : '230 206L212 199L218 218'}`});
      return t => { const o = 1 - ease((t - to) / .5), u = ease((t - at) / .9); e.setAttribute('stroke-dashoffset', 1 - u); show(e, u ? o : 0); show(h, ease((t - at - .8) / .2) * o); api.at(l, [300, -(y + 50 * k)], 0, 0, ease((t - at - .5) / .5) * o); };
    };
    const cross = (at, x1, y1, x2, y2) => { const e = path({stroke: 'var(--go)', 'stroke-width': 3.5, d: `M${x1} ${y1}L${x2} ${y2}`, pathLength: 1, 'stroke-dasharray': 1}); return t => { const u = ease((t - at) / .8); e.setAttribute('stroke-dashoffset', 1 - u); show(e, u ? .8 * (1 - ease((t - 40.4) / .5)) : 0); }; };
    const all = [arrow(8.2, 18.4, false, '\\G{\\times 2.5}', 'go'), arrow(11.6, 18.4, true, '\\G{\\times 2.5}', 'go'),
      cross(30.6, 236, 122, 364, 168), cross(32, 240, 168, 364, 122), arrow(42.8, 51, false, '\\N{+9}', 'no'), arrow(44.6, 51, true, '\\N{+9}', 'no')];
    return t => { view(t); all.forEach(f => f(t)); };
  },
  take: {at: 51, goal: '\\tfrac{n}{15}=\\tfrac{4}{6}', result: '\\G{n=10\\;\\checkmark}',
    size: 27, lines: ['\\text{Equivalent ratios have the same constant.}', '\\textbf{Multiply}\\text{ both quantities by the same factor.}', '\\text{Adding the same amount changes the ratio.}']},
  beats: [
    {at: 0, name: 'the proportion', cap: '\\text{Two equivalent ratios.}'},
    {at: 5, name: 'the factor', cap: '\\text{From }6\\text{ to }15\\text{, the factor is }\\G{2.5}.'},
    {at: 11, name: 'multiply the numerator', cap: '\\text{Multiply the numerator by }\\G{2.5}.'},
    {at: 18.4, name: 'check the ratios', cap: '\\text{Both ratios simplify to }\\tfrac{2}{3}.'},
    {at: 28, name: 'cross products', cap: '\\text{Set the cross products equal.}'},
    {at: 40.4, name: 'adding the same amount', cap: '\\text{Adding }\\N{9}\\text{ changes the ratio.}'},
    {at: 51, name: 'takeaways', cap: ''}
  ]
});
