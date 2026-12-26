// r1 page 3, Common mistake question: solve x/5 + 2 = x/3.
playSkill({
  id: 'equations-with-fractions', end: 56, payoff: 55,
  alt: 'Solving x over 5, plus 2, equals x over 3. The least common denominator is 15, so wrap both sides in parentheses and multiply both sides by 15. Every term is multiplied, including the 2, which gives 3x + 30 = 5x, not 3x + 2. Subtract 3x below both sides to get 30 = 2x, then divide both sides by 2 to get x = 15. The graphs of the two sides intersect at x = 15, where both sides equal 5. Takeaways: find the least common denominator; multiply every term on both sides by it; include the terms that are not fractions.',
  size: 34, rows: {0: 60, 1: 148, 2: 236, 3: 306, 3.5: 306, 4: 348, 5: 400, 6: 446, 7: 504},
  work: [
    {at: 0, row: 0, L: [['f', '\\dfrac{x}{5}'], ['c', '{}+2']], R: [['g', '\\dfrac{x}{3}']]},
    {at: 2.4, row: 1, aside: true, fresh: true, noeq: true, L: [['d', '\\text{LCD of }5\\text{ and }3\\text{: }\\G{15}', {cx: 300}]]},
    {at: 5.4, row: 1, fresh: true, L: [['p', '\\bigg(', {from: ['0.f'], go: 1}], ['f', '\\dfrac{x}{5}', {from: ['0.f']}], ['c', '{}+2', {from: ['0.c']}], ['q', '\\bigg)', {from: ['0.c'], go: 1}]], R: [['p2', '\\bigg(', {from: ['0.g'], go: 1}], ['g', '\\dfrac{x}{3}', {from: ['0.g']}], ['q2', '\\bigg)', {from: ['0.g'], go: 1}]]},
    {at: 7.8, row: 1, L: [['m', '15', {go: 1, from: []}], ['p', '\\bigg(', {go: 1}], ['f', '\\dfrac{x}{5}'], ['c', '{}+2'], ['q', '\\bigg)', {go: 1}]], R: [['m2', '15', {go: 1, from: []}], ['p2', '\\bigg(', {go: 1}], ['g', '\\dfrac{x}{3}'], ['q2', '\\bigg)', {go: 1}]]},
    {at: 11.2, row: 2, L: [['m', '\\G{\\htmlClass{num}{15}\\cdot{}}', {from: ['1.m']}], ['f', '\\dfrac{x}{\\htmlClass{den}{5}}', {from: ['1.f']}], ['n', '{}+\\G{15\\cdot{}}', {from: ['1.m'], wait: .5}], ['c', '2', {from: ['1.c'], wait: .5}]], R: [['m2', '\\G{\\htmlClass{num}{15}\\cdot{}}', {from: ['1.m2'], wait: 1}], ['g', '\\dfrac{x}{\\htmlClass{den}{3}}', {from: ['1.g'], wait: 1}]]},
    // the left-hand side first, then the mistake beside it, then the right-hand side
    {at: 14.8, row: 3, aside: true, noeq: true, L: [['x', '3x', {from: ['2.m', '2.f']}], ['c', '{}+30', {from: ['2.n', '2.c'], wait: 2.1}]]},
    {at: 19.4, row: 3.5, aside: true, fresh: true, noeq: true, until: 22.6, L: [['w', '\\N{\\text{not }3x+2}', {cx: 446}]]},
    {at: 23.8, row: 3, L: [['x', '3x'], ['c', '{}+30']], R: [['x2', '5x', {from: ['2.m2', '2.g']}]]},
    {at: 27.2, row: 4, op: true, L: [['m', '-3x', {under: '3.x'}]], R: [['m2', '-3x', {under: '3.x2'}]]},
    {at: 30.2, row: 5, L: [['c', '30', {from: ['3.c']}]], R: [['2', '2', {from: ['3.x2', '4.m2']}], ['x', 'x', {from: ['3.x2', '4.m2']}]]},
    {at: 33.5, row: 6, op: 'div', L: [['2b', '2']], R: [['2', '2']]},
    {at: 35.4, row: 7, noeq: true, L: [['s', 'x=15', {from: ['5.c', '5.x'], cx: 300}]]}
  ],
  strike: [{at: 13.8, row: 2, k: 'm', part: 'num'}, {at: 13.8, row: 2, k: 'f', part: 'den'}, {at: 23, row: 2, k: 'm2', part: 'num'}, {at: 23, row: 2, k: 'g', part: 'den'},
    {at: 29.4, row: 3, k: 'x'}, {at: 29.4, row: 4, k: 'm'}, {at: 34.8, row: 5, k: '2'}, {at: 34.8, row: 6, k: '2'}],
  graph: {at: 38, keep: 7, keepY: 118, box: [50, 146, 500, 382], view: [-3, 21, -2, 8], xstep: 5, ystep: 2, skipY: [2],
    L: {f: x => x / 5 + 2, at: 39.2, tag: ['y=\\dfrac{x}{5}+2', 5, 6.05]}, R: {f: x => x / 3, at: 40.6, tag: ['y=\\dfrac{x}{3}', 9.6, 1.6]},
    points: [{at: 43, x: 15, L: 5, R: 5, across: true}]},
  take: {at: 47.6, goal: '\\tfrac{x}{5}+2=\\tfrac{x}{3}', result: '\\G{x=15\\;\\checkmark}',
    size: 25, lines: ['\\text{Find the least common denominator (LCD).}', '\\text{Multiply }\\textbf{every}\\text{ term on both sides by the LCD.}', '\\text{Include the terms that are not fractions.}']},
  beats: [
    {at: 0, name: 'the equation', cap: '\\text{Find the least common denominator.}'},
    {at: 5, name: 'multiply both sides', cap: '\\text{Multiply both sides by }\\G{15}.'},
    {at: 10.8, name: 'distribute', cap: '\\text{Multiply every term, even the integer.}'},
    {at: 26.6, name: 'subtract 3x', cap: '\\text{Subtract }\\G{3x}\\text{ from both sides.}'},
    {at: 33.2, name: 'divide by 2', cap: '\\text{Divide both sides by }\\G{2}.'},
    {at: 38, name: 'graph both sides', cap: '\\text{Graph the left-hand and right-hand sides.}'},
    {at: 43, name: 'where they intersect', cap: '\\text{The two sides are equal at }x=15.'},
    {at: 47.6, name: 'takeaways', cap: ''}
  ]
});
