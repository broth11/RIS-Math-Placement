// New example: 3(x + 2) = 3x + 11 has no solution, then 3(x + 2) = 3x + 6 has infinitely many. One graph for each equation.
playSkill({
  id: 'no-solution-or-infinitely-many', end: 59, payoff: 58,
  alt: 'Solving 3(x + 2) = 3x + 11: distribute the 3, then subtract 3x and 6 below both sides, to get 0 = 5. This is false for every value of x, so there is no solution, and the graphs of the two sides are parallel lines. Then 3(x + 2) = 3x + 6: the same steps give 0 = 0, which is true for every value of x, so there are infinitely many solutions, and the graphs of the two sides are the same line. Takeaways: when the variable cancels, ask if the statement is true; a false statement means no solution; a statement that is always true means infinitely many solutions.',
  rows: {'-20': 70, '-19': 140, '-18': 186, '-17': 250, '-16': 296, '-15': 360, '-14': 440, '-13': 360, '-12': 440, 0: 70, 1: 140, 2: 186, 3: 250, 4: 296, 5: 360, 6: 434, 7: 490, 8: 360},
  work: [
    // no solution
    {at: 0, row: -20, until: 27.4, L: [['3', '3'], ['x', '(x'], ['c', '{}+2)']], R: [['x2', '3x'], ['n', '{}+11']]},
    {at: 4.2, row: -19, until: 27.4, L: [['x', '3x', {from: ['-20.3', '-20.x']}], ['c', '{}+6', {from: ['-20.3', '-20.c'], wait: .8}]], R: [['x2', '3x'], ['n', '{}+11']]},
    {at: 7, row: -18, op: true, until: 27.4, L: [['m', '-3x', {under: '-19.x'}]], R: [['m2', '-3x', {under: '-19.x2'}]]},
    {at: 9.6, row: -17, until: 27.4, L: [['c', '6', {from: ['-19.c']}]], R: [['n', '11', {from: ['-19.n']}]]},
    {at: 11, row: -16, op: true, until: 27.4, L: [['m', '-6', {under: '-17.c'}]], R: [['m2', '-6', {under: '-17.n'}]]},
    {at: 13.7, row: -15, until: 27.4, L: [['z', '0', {from: ['-17.c', '-16.m']}]], R: [['n', '5', {from: ['-17.n', '-16.m2']}]]},
    {at: 15.7, row: -12, aside: true, fresh: true, noeq: true, until: 17.6, L: [['w', '\\N{x=0}', {cx: 300}]]},
    {at: 18, row: -13, aside: true, fresh: true, noeq: true, until: 21, L: [['f', '\\N{\\text{false}}', {cx: 450}]]},
    {at: 19, row: -14, fresh: true, noeq: true, until: 27.4, L: [['s', '\\N{\\text{no solution}}', {cx: 300}]]},
    // infinitely many solutions
    {at: 27.8, row: 0, fresh: true, L: [['3', '3'], ['x', '(x'], ['c', '{}+2)']], R: [['x2', '3x'], ['n', '{}+11']]},
    {at: 29, row: 0, L: [['3', '3'], ['x', '(x'], ['c', '{}+2)']], R: [['x2', '3x'], ['n', '\\G{{}+6}']]},
    {at: 31.2, row: 1, L: [['x', '3x', {from: ['0.3', '0.x']}], ['c', '{}+6', {from: ['0.3', '0.c']}]], R: [['x2', '3x'], ['n', '{}+6']]},
    {at: 33.4, row: 0, L: [['3', '3'], ['x', '(x'], ['c', '{}+2)']], R: [['x2', '3x'], ['n', '{}+6']]},
    {at: 34.2, row: 2, op: true, L: [['m', '-3x', {under: '1.x'}]], R: [['m2', '-3x', {under: '1.x2'}]]},
    {at: 36.5, row: 3, L: [['c', '6', {from: ['1.c']}]], R: [['n', '6', {from: ['1.n']}]]},
    {at: 37.4, row: 4, op: true, L: [['m', '-6', {under: '3.c'}]], R: [['m2', '-6', {under: '3.n'}]]},
    {at: 39.7, row: 5, L: [['z', '0', {from: ['3.c', '4.m']}]], R: [['n', '0', {from: ['3.n', '4.m2']}]]},
    {at: 41, row: 8, aside: true, fresh: true, noeq: true, until: 45, L: [['f', '\\G{\\text{true}}', {cx: 450}]]},
    {at: 41.8, row: 6, fresh: true, noeq: true, L: [['s', '\\G{\\text{infinitely many solutions}}', {cx: 300}]]},
    {at: 43.2, row: 7, aside: true, fresh: true, noeq: true, L: [['i', '\\text{\\small an identity}', {cx: 300}]]}
  ],
  arcs: [{at: 2.7, to: 5.8, row: -20, from: '3', onto: 'x', pos: .7}, {at: 3.4, to: 5.8, row: -20, from: '3', onto: 'c'}, {at: 30, to: 32, row: 0, from: '3', onto: 'x', pos: .7}, {at: 30.5, to: 32, row: 0, from: '3', onto: 'c'}],
  strike: [...[['-19', 'x', 8.9], ['-18', 'm', 8.9], ['-19', 'x2', 8.9], ['-18', 'm2', 8.9], ['-17', 'c', 12.9], ['-16', 'm', 12.9], [1, 'x', 35.9], [2, 'm', 35.9], [1, 'x2', 35.9], [2, 'm2', 35.9], [3, 'c', 39.1], [4, 'm', 39.1], [3, 'n', 39.1], [4, 'm2', 39.1]].map(([row, k, at]) => ({at, row: +row, k})), {at: 16.6, row: -12, k: 'w', no: true}],
  graph: [
    {at: 21, until: 27.4, row: -20, keep: -14, goalY: 56, keepY: 108, view: [-7, 5, -8, 20], ystep: 5, skipX: [-4, -3], skipY: [-5, 5, 10],
      L: {f: x => 3 * x + 6, at: 22.2, tag: ['y=3(x+2)', .5, 3]}, R: {f: x => 3 * x + 11, at: 23.8, tag: ['y=3x+11', -3.9, 12.5]}},
    {at: 45, keep: 6, goalY: 56, keepY: 108, view: [-7, 5, -8, 20], ystep: 5, skipX: [-3], skipY: [-5, 5],
      L: {f: x => 3 * x + 6, at: 46.2, tag: ['y=3(x+2)', .5, 3]}, R: {f: x => 3 * x + 6, at: 47.8, over: true, tag: ['y=3x+6', -3.9, 12.5]}}
  ],
  take: {at: 50.4, goal: '\\footnotesize 0=5\\quad\\N{\\text{no solution}}', result: '0=0\\quad\\G{\\text{infinitely many solutions}}',
    size: 26, lines: ['\\text{Variable cancels: is the statement true?}', '\\text{False statement: }\\N{\\text{no solution}}.', '\\text{Always true: }\\G{\\text{infinitely many solutions}}.']},
  beats: [
    {at: 0, name: 'first equation', cap: '\\text{Solve for }x.'},
    {at: 2.4, name: 'distribute', cap: '\\text{Distribute the }\\G{3}.'},
    {at: 6.8, name: 'subtract 3x and 6', cap: '\\text{Subtract }\\G{3x}\\text{, then }\\G{6}\\text{, from both sides.}'},
    {at: 15.4, name: 'a false statement', cap: '\\text{A false statement: }\\N{\\text{no solution}}.'},
    {at: 21, name: 'graph the first equation', cap: '\\text{Parallel lines never intersect.}'},
    {at: 27.4, name: 'second equation', cap: '\\text{Change the constant to }\\G{6}.'},
    {at: 34, name: 'a true statement', cap: '\\text{Always true: }\\G{\\text{infinitely many solutions}}.'},
    {at: 45, name: 'graph the second equation', cap: '\\text{Both sides are the same line.}'},
    {at: 50.4, name: 'takeaways', cap: ''}
  ]
});
