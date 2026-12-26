// u1 page 4, skill 1.06, Example 1: solve 5(x - 2) = 2x + 11.
playSkill({
  id: 'variables-both-sides', end: 49, payoff: 48,
  alt: 'Solving 5(x − 2) = 2x + 11 on paper: expand, subtract 2x below both sides, add 10 below both sides, divide both sides by 3, to get x = 7. Then each side of the original equation is graphed, and the lines intersect at x = 7. Takeaways: distribute to every term; collect the variable terms on one side; use inverse operations to isolate the variable.',
  rows: [56, 118, 164, 228, 274, 338, 386, 456],
  work: [
    {at: 0, row: 0, L: [['5', '5'], ['x', '(x'], ['c', '{}-2)']], R: [['x2', '2x'], ['n', '{}+11']]},
    {at: 4.8, row: 1, L: [['x', '5x', {from: ['0.5', '0.x']}], ['c', '{}-10', {from: ['0.5', '0.c']}]], R: [['x2', '2x'], ['n', '{}+11']]},
    {at: 10.8, row: 2, op: true, L: [['m', '-2x', {under: '1.x'}]], R: [['m2', '-2x', {under: '1.x2'}]]},
    {at: 13.8, row: 3, L: [['3', '3', {from: ['1.x', '2.m']}], ['x', 'x', {from: ['1.x', '2.m']}], ['c', '{}-10', {from: ['1.c']}]], R: [['n', '11', {from: ['1.n']}]]},
    {at: 17.4, row: 4, op: true, L: [['m', '+10', {under: '3.c'}]], R: [['m2', '+10', {under: '3.n'}]]},
    {at: 20.4, row: 5, L: [['3', '3', {from: ['3.3']}], ['x', 'x', {from: ['3.x']}]], R: [['n', '21', {from: ['3.n', '4.m2']}]]},
    {at: 23.8, row: 6, op: 'div', L: [['3', '3']], R: [['3b', '3']]},
    {at: 26, row: 7, L: [['x', 'x', {from: ['5.x']}]], R: [['n', '7', {from: ['5.n']}]]}
  ],
  arcs: [{at: 3, to: 5.4, row: 0, from: '5', onto: 'x', pos: .7}, {at: 3.7, to: 5.4, row: 0, from: '5', onto: 'c'}],
  strike: [{at: 13, row: 1, k: 'x2'}, {at: 13, row: 2, k: 'm2'}, {at: 19.6, row: 3, k: 'c'}, {at: 19.6, row: 4, k: 'm'}, {at: 25.2, row: 5, k: '3'}, {at: 25.2, row: 6, k: '3'}],
  graph: {at: 29.2, keep: 7, keepY: 108, view: [-1, 11, -12, 36], ystep: 10, skipY: [10, -10],
    L: {f: x => 5 * x - 10, at: 30.4, tag: ['y=5(x-2)', 7.6, 13]}, R: {f: x => 2 * x + 11, at: 31.8, tag: ['y=2x+11', .8, 20.5]},
    points: [{at: 34, x: 7, L: 25, R: 25, across: true}]},
  take: {at: 39, goal: '5(x-2)=2x+11', result: '\\G{x=7\\;\\checkmark}',
    size: 26, lines: ['\\text{Distribute to }\\textbf{every}\\text{ term.}', '\\text{Collect the variable terms on one side.}', '\\text{Use inverse operations to isolate the variable.}']},
  beats: [
    {at: 0, name: 'the equation', cap: '\\text{Solve for }x.'},
    {at: 2.8, name: 'expand', cap: '\\text{The 5 multiplies }\\textbf{both}\\text{ terms.}'},
    {at: 8, name: 'choose a move', cap: 'x\\text{ is on both sides. What can we subtract?}'},
    {at: 10.6, name: 'subtract 2x', cap: '\\text{Subtract }\\G{2x}\\text{ from both sides.}'},
    {at: 17.2, name: 'add 10', cap: '\\text{Add }\\G{10}\\text{ to both sides.}'},
    {at: 23.6, name: 'divide by 3', cap: '\\text{Divide both sides by }\\G{3}.'},
    {at: 29.2, name: 'graph both sides', cap: '\\text{Graph each side of the original equation.}'},
    {at: 34, name: 'where they intersect', cap: '\\text{They intersect at }x=7.\\text{ Both sides equal 25.}'},
    {at: 39, name: 'takeaways', cap: ''}
  ]
});
