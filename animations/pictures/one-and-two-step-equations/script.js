// e1 page 1: solve x - 9 = -2 (from the Common mistake question), then the two-step equation 4x - 9 = 11.
playSkill({
  id: 'one-and-two-step-equations', end: 62, payoff: 61,
  alt: 'Solving x − 9 = −2: subtracting 9 from both sides gives x − 18 = −11, which does not isolate x. Adding 9 below both sides gives x = 7, and substituting 7 for x gives −2 on both sides. Then solving 4x − 9 = 11: x is multiplied by 4 and then 9 is subtracted, so add 9 to both sides first, then divide both sides by 4, to get x = 5. The graphs of the two sides intersect at x = 5, and substituting 5 for x gives 11 on both sides. Takeaways: use inverse operations to isolate the variable; apply each operation to both sides; undo the operations in the reverse order.',
  rows: {'-10': 120, '-9': 166, '-8': 230, '-7': 336, '-6': 402, '-4': 330, '-3': 382, 0: 120, 1: 166, 2: 230, 3: 280, 4: 352},
  work: [
    // the one-step equation, with the wrong operation first
    {at: 0, row: -10, until: 20.2, L: [['x', 'x'], ['c', '{}-9']], R: [['n', '-2']]},
    {at: 3.4, row: -9, op: true, until: 8.6, L: [['w', '\\N{-9}', {under: '-10.c'}]], R: [['w2', '\\N{-9}', {under: '-10.n'}]]},
    {at: 5.8, row: -8, aside: true, until: 8.6, L: [['wx', 'x', {from: ['-10.x']}], ['wc', '\\N{{}-18}', {from: ['-10.c', '-9.w']}]], R: [['wn', '-11', {from: ['-10.n', '-9.w2']}], ['note', '\\N{\\text{\\footnotesize not isolated}}', {from: [], cx: 492, wait: .7}]]},
    {at: 10, row: -9, op: true, until: 20.2, L: [['m', '+9', {under: '-10.c'}]], R: [['m2', '+9', {under: '-10.n'}]]},
    {at: 13.2, row: -8, fresh: true, until: 20.2, L: [['x', 'x', {from: ['-10.x']}]], R: [['n', '7', {from: ['-10.n', '-9.m2']}]]},
    {at: 15.9, row: -7, until: 20.2, rel: '\\stackrel{?}{=}', L: [['x', '\\G{(7)}', {from: ['-8.n']}], ['c', '{}-9', {from: ['-10.c']}]], R: [['n', '-2', {from: ['-10.n']}]]},
    {at: 17.6, row: -6, until: 20.2, L: [['v', '-2', {from: ['-7.x', '-7.c']}]], R: [['n', '-2', {from: ['-7.n']}], ['ok', '\\;\\;\\G{\\checkmark}', {from: [], wait: .7}]]},
    // the two-step equation, with what happens to x and how it is undone
    {at: 20.8, row: 0, fresh: true, L: [['4', '4'], ['x', 'x'], ['c', '{}-9']], R: [['n', '11']]},
    {at: 22.2, row: -4, aside: true, fresh: true, noeq: true, until: 28, L: [['a', 'x', {cx: 112}], ['p', '\\stackrel{\\times 4}{\\longrightarrow}', {cx: 190, wait: .5}], ['b', '4x', {cx: 272, wait: .8}], ['q', '\\stackrel{-9}{\\longrightarrow}', {cx: 354, wait: 1.5}], ['d', '4x-9', {cx: 460, wait: 1.8}]]},
    {at: 25, row: -3, aside: true, fresh: true, noeq: true, until: 28, L: [['q', '\\G{\\underset{+9}{\\longleftarrow}}', {cx: 354}], ['p', '\\G{\\underset{\\div 4}{\\longleftarrow}}', {cx: 190, wait: 1}]]},
    {at: 28.6, row: 1, op: true, L: [['m', '+9', {under: '0.c'}]], R: [['m2', '+9', {under: '0.n'}]]},
    {at: 31.4, row: 2, L: [['4', '4', {from: ['0.4']}], ['x', 'x', {from: ['0.x']}]], R: [['n', '20', {from: ['0.n', '1.m2']}]]},
    {at: 33.9, row: 3, op: 'div', L: [['4', '4']], R: [['4b', '4']]},
    {at: 36, row: 4, noeq: true, L: [['s', 'x=5', {from: ['2.x', '2.n'], cx: 300}]]}
  ],
  strike: [{at: 12.3, row: -10, k: 'c'}, {at: 12.3, row: -9, k: 'm'}, {at: 30.8, row: 0, k: 'c'}, {at: 30.8, row: 1, k: 'm'}, {at: 35.2, row: 2, k: '4'}, {at: 35.2, row: 3, k: '4'}],
  graph: {at: 38.4, keep: 4, goalY: 56, keepY: 108, view: [-1, 9, -12, 18], ystep: 5, skipX: [2], skipY: [10, -10],
    L: {f: x => 4 * x - 9, at: 39.6, tag: ['y=4x-9', 5.4, 4]}, R: {f: () => 11, from: 0, at: 41, tag: ['y=11', 7.1, 13.2]},
    points: [{at: 43.2, x: 5, L: 11, R: 11, across: true}]},
  check: {at: 46.8, size: 35, cols: [
    {k: 's', cx: 300, lines: [[47.8, '4\\G{(5)}-9', '\\stackrel{?}{=}', '11', 220], [49, '20-9', '\\stackrel{?}{=}', '11', 300], [50.2, '11', '=', '11', 380]], end: [51, '\\G{\\text{solution}}', 446]}]},
  take: {at: 53, goal: '4x-9=11', result: '\\G{x=5\\;\\checkmark}',
    size: 26, lines: ['\\text{Use inverse operations to isolate the variable.}', '\\text{Apply each operation to }\\textbf{both}\\text{ sides.}', '\\text{Undo the operations in the reverse order.}']},
  beats: [
    {at: 0, name: 'one-step equation', cap: '\\text{Isolate }x.'},
    {at: 3, name: 'the wrong operation', cap: '\\text{Subtracting }\\N{9}\\text{ does not isolate }x.'},
    {at: 8.6, name: 'add 9', cap: '\\text{Add }\\G{9}\\text{ to both sides.}'},
    {at: 15.6, name: 'check x = 7', cap: '\\text{Substitute }\\G{7}\\text{ for }x.'},
    {at: 20.2, name: 'two-step equation', cap: '\\text{Undo the subtraction first.}'},
    {at: 28, name: 'add 9 again', cap: '\\text{Add }\\G{9}\\text{ to both sides.}'},
    {at: 33.6, name: 'divide by 4', cap: '\\text{Divide both sides by }\\G{4}.'},
    {at: 38.4, name: 'graph both sides', cap: '\\text{Graph the left-hand and right-hand sides.}'},
    {at: 43.2, name: 'where they intersect', cap: '\\text{The two sides are equal at }x=5.'},
    {at: 46.8, name: 'check with algebra', cap: '\\text{Substitute }\\G{5}\\text{ for }x.'},
    {at: 53, name: 'takeaways', cap: ''}
  ]
});
