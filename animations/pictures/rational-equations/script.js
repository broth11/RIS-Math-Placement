// a5 page 4 (IB MAA HL Unit 5, skill 5.04), question f1 part b: solve 4/(x + 1) = x - 2.
playSkill({
  id: 'rational-equations', end: 50, payoff: 48.5,
  alt: 'Solving 4 over x + 1 equals x − 2: wrap both sides in parentheses, multiply both sides by x + 1, expand, subtract 4 below both sides, factor, and get x = 3 or x = −2. A graph of each side of the original equation shows two crossings, and substituting each answer shows that both work.',
  eq: 306, rows: [62, 166, 252, 298, 360, 418, 478],
  work: [
    {at: 0, row: 0, L: [['f', '\\dfrac{4}{x+1}']], R: [['r', 'x-2']]},
    {at: 3.2, row: 1, L: [['p', '\\bigg(', {from: ['0.f'], go: 1}], ['f', '\\dfrac{4}{\\htmlClass{den}{x+1}}'], ['q', '\\bigg)', {from: ['0.f'], go: 1}]], R: [['p2', '\\big(', {from: ['0.r'], go: 1}], ['r', 'x-2'], ['q2', '\\big)', {from: ['0.r'], go: 1}]]},
    {at: 6, row: 1, L: [['m', '(x+1)', {go: 1, from: []}], ['p', '\\bigg(', {go: 1}], ['f', '\\dfrac{4}{\\htmlClass{den}{x+1}}'], ['q', '\\bigg)', {go: 1}]], R: [['m2', '(x+1)', {go: 1, from: []}], ['p2', '\\big(', {go: 1}], ['r', 'x-2'], ['q2', '\\big)', {go: 1}]]},
    {at: 9.8, row: 2, L: [['4', '4', {from: ['1.f']}]], R: [['s', 'x^2', {from: ['1.m2', '1.r']}], ['x2', '{}-x', {from: ['1.m2', '1.r']}], ['c2', '{}-2', {from: ['1.m2', '1.r']}]]},
    {at: 13.4, row: 3, op: true, L: [['4', '-4', {under: '2.4'}]], R: [['c2', '-4', {under: '2.c2'}]]},
    {at: 16.6, row: 4, L: [['z', '0', {from: ['2.4', '3.4']}]], R: [['s', 'x^2', {from: ['2.s']}], ['x2', '{}-x', {from: ['2.x2']}], ['c2', '{}-6', {from: ['2.c2', '3.c2']}]]},
    {at: 20, row: 5, L: [['z', '0']], R: [['f', '(x-3)', {from: ['4.s', '4.x2', '4.c2']}], ['g', '(x+2)', {from: ['4.s', '4.x2', '4.c2']}]]},
    {at: 23.8, row: 6, noeq: true, L: [['a', 'x=3', {from: ['5.f'], cx: 196}], ['o', '\\text{or}', {from: [], cx: 300}]], R: [['b', 'x=-2', {from: ['5.g'], cx: 412, wait: .5}]]}
  ],
  strike: [{at: 8.6, row: 1, k: 'm'}, {at: 8.6, row: 1, k: 'f', part: 'den'}, {at: 15.8, row: 2, k: '4'}, {at: 15.8, row: 3, k: '4'}],
  graph: {at: 27.4, keep: 6, keepY: 134, box: [50, 154, 500, 374], view: [-6, 6, -7, 5], ystep: 2, gap: -1, skipX: [-1, 1], skipY: [-4, -2],
    L: {f: x => 4 / (x + 1), gap: -1, at: 28.6, tag: ['y=\\dfrac{4}{x+1}', 1, 3.9]}, R: {f: x => x - 2, at: 30, tag: ['y=x-2', 2.1, -2.4]},
    points: [{at: 32, x: 3, L: 1, R: 1}, {at: 35, x: -2, L: -4, R: -4, above: true}]},
  check: {at: 38.4, size: 28, cols: [
    {k: 'a', cx: 146, lines: [[39.8, '\\dfrac{4}{\\G{(3)}+1}', '\\stackrel{?}{=}', '\\G{(3)}-2', 236], [42, '\\dfrac{4}{4}', '\\stackrel{?}{=}', '1', 326], [44, '1', '=', '1', 406]], end: [45.4, '\\G{\\text{works}}', 462]},
    {k: 'b', cx: 446, lines: [[40.4, '\\dfrac{4}{\\G{(-2)}+1}', '\\stackrel{?}{=}', '\\G{(-2)}-2', 236], [42.6, '\\dfrac{4}{-1}', '\\stackrel{?}{=}', '-4', 326], [44.6, '-4', '=', '-4', 406]], end: [45.8, '\\G{\\text{works}}', 462]}]},
  beats: [
    {at: 0, name: 'the equation', cap: '\\text{Solve for }x.\\text{ Here }x\\ne-1.'},
    {at: 3, name: 'wrap both sides', cap: '\\text{Wrap }\\textbf{both}\\text{ sides in parentheses.}'},
    {at: 5.8, name: 'multiply', cap: '\\text{Multiply both sides by }\\G{(x+1)}.'},
    {at: 9.6, name: 'simplify', cap: '\\text{The denominator is gone. Expand.}'},
    {at: 13.2, name: 'subtract 4', cap: '\\text{Subtract }\\G{4}\\text{ from both sides.}'},
    {at: 19.8, name: 'factor', cap: '\\text{Factor. One factor must be }0.'},
    {at: 23.8, name: 'possible answers', cap: '\\text{Neither is }{-}1\\text{, so both are possible.}'},
    {at: 27.4, name: 'graph both sides', cap: '\\text{Graph each side of the original equation.}'},
    {at: 32, name: 'x = 3', cap: 'x=3\\text{: the sides meet. Both equal 1.}'},
    {at: 35, name: 'x = -2', cap: 'x=-2\\text{: they meet again, at }{-}4.'},
    {at: 38.4, name: 'check with algebra', cap: '\\text{Now check in the original equation.}'},
    {at: 46.2, name: 'both work', cap: '\\text{Both }x=3\\text{ and }x=-2\\text{ work.}'}
  ]
});
