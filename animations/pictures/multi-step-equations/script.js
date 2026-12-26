// New example, built on the Common mistake question of e1 page 2: solve -2(x - 5) + 6x = 22, then check by substitution (Ben's choice, no graph here).
playSkill({
  id: 'multi-step-equations', end: 44, payoff: 43,
  alt: 'Solving −2(x − 5) + 6x = 22: distribute −2 to every term, where −2 times −5 is +10 and not −10, to get −2x + 10 + 6x = 22. Combine like terms to get 4x + 10 = 22. Subtract 10 below both sides, then divide both sides by 4, to get x = 3. Substituting 3 for x in the original equation gives 22 on both sides. Takeaways: distribute to every term, with its sign; combine like terms; use inverse operations to isolate the variable.',
  eq: 396, rows: {0: 76, 1: 146, 2: 216, 3: 262, 4: 326, 5: 374, 6: 446, '-3': 256, '-2': 320, '-1': 310},
  work: [
    {at: 0, row: 0, L: [['a', '-2'], ['x', '(x'], ['c', '{}-5)'], ['s', '{}+6x']], R: [['n', '22']]},
    // each product is worked out below, then the term goes into the line
    {at: 4.7, row: -3, aside: true, fresh: true, noeq: true, until: 11.4, L: [['p', '-2\\cdot x=\\G{-2x}', {cx: 290}]]},
    {at: 5.3, row: 1, noeq: true, L: [['x', '-2x', {from: ['0.a', '0.x']}], ['c', '{}+10', {from: ['0.a', '0.c'], wait: 2.1}], ['s', '{}+6x', {from: ['0.s'], wait: 2.7}]], R: [['n', '22', {from: ['0.n'], wait: 2.7}], ['=', '=', {from: ['0.='], cx: 396, wait: 2.7}]]},
    {at: 6.7, row: -2, aside: true, fresh: true, noeq: true, until: 11.4, L: [['p', '-2\\cdot(-5)=\\G{+10}', {cx: 290}]]},
    {at: 9.4, row: -2, aside: true, fresh: true, noeq: true, until: 11.4, L: [['p', '-2\\cdot(-5)=\\G{+10}', {cx: 290}], ['w', '\\N{-10}', {from: [], cx: 480}]]},
    {at: 12, row: -1, aside: true, fresh: true, noeq: true, until: 15.4, L: [['p', '-2x+6x=\\G{4x}', {cx: 290}]]},
    {at: 13.7, row: 2, L: [['4', '4', {from: ['1.x', '1.s']}], ['x', 'x', {from: ['1.x', '1.s']}], ['c', '{}+10', {from: ['1.c']}]], R: [['n', '22', {from: ['1.n']}]]},
    {at: 16.4, row: 3, op: true, L: [['m', '-10', {under: '2.c'}]], R: [['m2', '-10', {under: '2.n'}]]},
    {at: 19.2, row: 4, L: [['4', '4', {from: ['2.4']}], ['x', 'x', {from: ['2.x']}]], R: [['n', '12', {from: ['2.n', '3.m2']}]]},
    {at: 22.2, row: 5, op: 'div', L: [['4', '4']], R: [['4b', '4']]},
    {at: 24.3, row: 6, noeq: true, L: [['s', 'x=3', {from: ['4.x', '4.n'], cx: 396}]]}
  ],
  arcs: [{at: 3.7, to: 8.6, row: 0, from: 'a', onto: 'x', pos: .7}, {at: 4.2, to: 8.6, row: 0, from: 'a', onto: 'c', pos: .5}],
  strike: [{at: 10.2, row: -2, k: 'w', no: true}, {at: 18.4, row: 2, k: 'c'}, {at: 18.4, row: 3, k: 'm'}, {at: 23.4, row: 4, k: '4'}, {at: 23.4, row: 5, k: '4'}],
  check: {at: 26.6, keep: 6, goalY: 66, keepY: 132, size: 35, cols: [
    {k: 's', cx: 300, lines: [[27.6, '-2(\\G{(3)}-5)+6\\G{(3)}', '\\stackrel{?}{=}', '22', 214], [29, '-2(-2)+18', '\\stackrel{?}{=}', '22', 284], [30.8, '4+18', '\\stackrel{?}{=}', '22', 354], [32.4, '22', '=', '22', 424]], end: [33.4, '\\G{\\text{solution}}', 480]}]},
  take: {at: 35.4, goal: '-2(x-5)+6x=22', result: '\\G{x=3\\;\\checkmark}',
    size: 26, lines: ['\\text{Distribute to }\\textbf{every}\\text{ term, with its sign.}', '\\text{Combine like terms.}', '\\text{Use inverse operations to isolate the variable.}']},
  beats: [
    {at: 0, name: 'the equation', cap: '\\text{Simplify the left-hand side first.}'},
    {at: 3.4, name: 'distribute', cap: '\\text{Distribute }\\G{{-}2}\\text{ to }\\textbf{every}\\text{ term.}'},
    {at: 11.6, name: 'combine like terms', cap: '\\text{Combine like terms.}'},
    {at: 15.4, name: 'subtract 10', cap: '\\text{Subtract }\\G{10}\\text{ from both sides.}'},
    {at: 21.8, name: 'divide by 4', cap: '\\text{Divide both sides by }\\G{4}.'},
    {at: 26.4, name: 'check x = 3', cap: '\\text{Substitute }\\G{3}\\text{ for }x.'},
    {at: 35.4, name: 'takeaways', cap: ''}
  ]
});
