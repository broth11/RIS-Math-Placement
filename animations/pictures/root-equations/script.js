// u2 page 13, skills 2.21 and 2.22, first example: solve sqrt(x + 2) = x.
playSkill({
  id: 'root-equations', end: 70, payoff: 69,
  alt: 'Solving the square root of x + 2 equals x: wrap both sides in parentheses, square both sides, subtract x and 2 below both sides, factor, and get x = 2 or x = −1. A graph of each side of the original equation shows that they meet only at x = 2. Substituting x = −1 gives 1 on the left and −1 on the right, so x = −1 is extraneous. Takeaways: square both sides to undo a square root; squaring can create extraneous solutions; check solutions in the original equation.',
  eq: 262, rows: [60, 134, 204, 250, 316, 382, 452],
  work: [
    {at: 0, row: 0, L: [['r', '\\sqrt{x+2}']], R: [['x', 'x']]},
    {at: 3.2, row: 1, L: [['p', '\\big(', {from: ['0.r'], go: 1}], ['r', '\\sqrt{x+2}'], ['q', '\\big)', {from: ['0.r'], go: 1}]], R: [['p2', '\\big(', {from: ['0.x'], go: 1}], ['x', 'x'], ['q2', '\\big)', {from: ['0.x'], go: 1}]]},
    {at: 6, row: 1, L: [['p', '\\big(', {go: 1}], ['r', '\\sqrt{x+2}'], ['q', '\\big)', {go: 1}], ['e', '{}^{\\,2}', {go: 1, from: []}]], R: [['p2', '\\big(', {go: 1}], ['x', 'x'], ['q2', '\\big)', {go: 1}], ['e2', '{}^{\\,2}', {go: 1, from: []}]]},
    {at: 9, row: 2, L: [['x', 'x', {from: ['1.r']}], ['c', '{}+2', {from: ['1.r']}]], R: [['s', 'x^2', {from: ['1.x'], wait: 1.3}]]},
    {at: 12.8, row: 3, op: true, L: [['x', '-x', {under: '2.x'}], ['c', '{}-2', {under: '2.c'}]], R: [['x2', '\\phantom{x^2}{}-x'], ['c2', '{}-2', {right: true}]]},
    {at: 16, row: 4, L: [['z', '0', {from: ['2.c', '3.c']}]], R: [['s', 'x^2', {from: ['2.s'], wait: 1.1}], ['x2', '{}-x', {from: ['3.x2'], wait: 1.1}], ['c2', '{}-2', {from: ['3.c2'], wait: 1.1}]]},
    {at: 20, row: 5, L: [['z', '0']], R: [['f', '(x-2)', {from: ['4.s', '4.x2', '4.c2']}], ['g', '(x+1)', {from: ['4.s', '4.x2', '4.c2']}]]},
    {at: 24.4, row: 6, noeq: true, L: [['a', 'x=2', {from: ['5.f'], cx: 196}], ['o', '\\text{or}', {from: [], cx: 300}]], R: [['b', 'x=-1', {from: ['5.g'], cx: 412, wait: .5}]]}
  ],
  strike: [{at: 15.2, row: 2, k: 'x'}, {at: 15.2, row: 3, k: 'x'}, {at: 15.2, row: 2, k: 'c'}, {at: 15.2, row: 3, k: 'c'}, {at: 55.6, row: 6, k: 'b', no: true}],
  graph: {at: 28, keep: 6, keepY: 112, view: [-3, 5, -2, 4], ystep: 1,
    L: {f: x => Math.sqrt(x + 2), from: -2, at: 29.2, tag: ['y=\\sqrt{x+2}', 2.7, 1.5]}, R: {f: x => x, at: 30.6, tag: ['y=x', 3.35, 3.05]},
    points: [{at: 32.4, x: 2, L: 2, R: 2}, {at: 36, x: -1, L: 1, R: -1, dx: -24}]},
  check: {at: 40, cols: [
    {k: 'a', cx: 152, lines: [[41.6, '\\sqrt{\\G{(2)}+2}', '\\stackrel{?}{=}', '\\G{(2)}', 214], [43.4, '\\sqrt{4}', '\\stackrel{?}{=}', '2', 292], [44.8, '2', '=', '2', 370]], end: [45.6, '\\G{\\text{solution}}', 432]},
    {k: 'b', cx: 440, lines: [[47.4, '\\sqrt{\\G{(-1)}+2}', '\\stackrel{?}{=}', '\\G{(-1)}', 214], [50, '\\sqrt{1}', '\\stackrel{?}{=}', '-1', 292], [52.2, '1', '\\neq', '-1', 370]], end: [53.4, '\\N{\\text{not a solution}}', 432]}]},
  take: {at: 60, goal: '\\sqrt{x+2}=x', result: '\\G{x=2\\;\\checkmark}\\qquad\\N{x=-1\\;\\boldsymbol\\times}',
    size: 28, lines: ['\\text{Square both sides to undo a square root.}', '\\text{Squaring can create }\\N{\\text{extraneous solutions}}.', '\\text{Check solutions in the original equation.}']},
  beats: [
    {at: 0, name: 'the equation', cap: '\\text{Solve for }x\\text{ in this radical equation.}'},
    {at: 3, name: 'wrap both sides', cap: '\\text{Wrap }\\textbf{both}\\text{ sides in parentheses.}'},
    {at: 5.8, name: 'square', cap: '\\text{Then square both sides.}'},
    {at: 8.8, name: 'simplify', cap: '\\text{Squaring undoes the square root.}'},
    {at: 12.2, name: 'make one side zero', cap: '\\text{Subtract }\\G{x}\\text{ and }\\G{2}\\text{ from both sides.}'},
    {at: 19.4, name: 'factor', cap: '\\text{Factor. One factor must be }0.'},
    {at: 24.4, name: 'possible solutions', cap: '\\text{Two }\\textbf{possible}\\text{ solutions. We must check both.}'},
    {at: 28, name: 'graph both sides', cap: '\\text{Graph each side of the original equation.}'},
    {at: 32.4, name: 'check x = 2', cap: 'x=2\\text{: the sides meet. Both equal 2.}'},
    {at: 36, name: 'check x = -1', cap: 'x=-1\\text{: the sides are }\\A{1}\\text{ and }\\B{{-}1}.'},
    {at: 40, name: 'check with algebra', cap: '\\text{Now check in the original equation.}'},
    {at: 47, name: 'substitute -1', cap: '\\text{Substitute }x=-1\\text{ into both sides.}'},
    {at: 52.1, name: 'compare the sides', cap: '\\sqrt{1}\\text{ is }1\\text{, not }{-}1.'},
    {at: 55.2, name: 'reject', cap: '\\N{x=-1}\\text{ is extraneous. Only }x=2\\text{ is a solution.}'},
    {at: 60, name: 'takeaways', cap: ''}
  ]
});
