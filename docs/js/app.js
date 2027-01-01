(() => {
'use strict';
const $ = (s, r = document) => r.querySelector(s), app = $('#app');
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));

/* ---------- courses: the class to enter, and the units its placement test expects ---------- */
// "only" keeps the skills that one class needs from a unit that several classes share.
// "borrowed" is a unit from another class's course, taken for one or two skills: it gets this number here and no unit set.
// "whole" lists units that a course with "only" shows complete, so their saved tests keep the usual key.
// Grade 7 units (g) are shared by Math 7 Regular and Accelerated; these pages are taught in Regular only.
const REGULAR_ONLY = {g3: [6], g6: [6, 7]};
const G7 = [['g1', 'Integers'], ['g2', 'Rational Numbers'], ['g3', 'Expressions and Equations'], ['g4', 'Inequalities'], ['g5', 'Ratios and Proportions'],
  ['g6', 'Percents'], ['g7', 'Angles and Scale Drawings'], ['g8', 'Circles and Area'], ['g9', 'Surface Area and Volume'], ['g10', 'Probability and Statistics']];
// Grade 6 units (d) are for students entering Math 7; both Math 7 classes start from the same course.
const G6 = [['d1', 'Numerical Expressions and Factors'], ['d2', 'Fractions and Decimals'], ['d3', 'Algebraic Expressions and Properties'], ['d4', 'Areas of Polygons'], ['d5', 'Ratios and Rates'],
  ['d6', 'Integers and the Coordinate Plane'], ['d7', 'Equations and Inequalities'], ['d8', 'Surface Area and Volume'], ['d9', 'Statistical Measures'], ['d10', 'Data Displays']];
const built = L => L.filter(([id]) => window.UNITS[id]).map(([id]) => id), coming = L => L.filter(([id]) => !window.UNITS[id]).map(([, title]) => title);
// Grades 9 and 10 are called Extended from 2027-2028. Addresses and saved progress keep the old word, accelerated.
const COURSES = {
  'math-7': {name: 'Math 7', based: 'Math 6', units: built(G6), first: built(G6).length + 1, later: coming(G6)},
  'math-8-regular': {name: 'Math 8 Regular', based: 'Math 7 Regular', units: built(G7), first: built(G7).length + 1, later: coming(G7)},
  // Units 11 to 16 cover the same skills as these Math 8 units, so they are used here under their own numbers.
  'math-8-accelerated': {name: 'Math 8 Accelerated', based: 'Math 7 Accelerated', units: [...built(G7), 'e2', 'e3', 'e4', 'e7', 'e8', 'e10'],
    renumber: {e2: 11, e3: 12, e4: 13, e7: 14, e8: 15, e10: 16}, only: (p, unit) => !REGULAR_ONLY[unit]?.includes(p.n), first: built(G7).length + 1, later: coming(G7)},
  // The Applied courses are stay-on-level summer practice, not preparation for a placement test.
  'math-9-applied': {name: 'Math 9 Applied', based: 'Math 8 Regular', units: ['e1', 'e2', 'e3', 'e4', 'e5', 'e6', 'e7', 'e8', 'e9', 'e10'], first: 11, later: [],
    note: 'This is summer practice for students who go from Math 8 Regular to Math 9 Applied. It keeps the skills from Math 8 Regular fresh. There is no placement test for Math 9 Applied.'},
  'math-9-regular': {name: 'Math 9 Regular', based: 'Math 8 Regular', units: ['e1', 'e2', 'e3', 'e4', 'e5', 'e6', 'e7', 'e8', 'e9', 'e10'], first: 11, later: []},
  'math-9-accelerated': {name: 'Math 9 Extended', based: 'Math 8 Accelerated', units: ['f1', 'f2', 'f3', 'f4', 'f5', 'f6', 'f7', 'f8', 'f9', 'f10', 'f11'], first: 12, later: []},
  'math-10-applied': {name: 'Math 10 Applied', based: 'Math 9 Applied', units: ['b1', 'b2', 'b3', 'b4', 'b5', 'b6', 'b7', 'b8', 'b9', 'b10'], first: 11, later: [],
    note: 'This is summer practice for students who go from Math 9 Applied to Math 10 Applied. It keeps the skills from Math 9 Applied fresh. There is no placement test for Math 10 Applied.'},
  'math-10-regular': {name: 'Math 10 Regular', based: 'Math 9 Regular', units: ['r1', 'r2', 'r3', 'r4', 'r5', 'r6', 'r7', 'r8', 'r9', 'r10'], first: 11,
    later: []},
  'math-10-accelerated': {name: 'Math 10 Extended', based: 'Math 9 Extended', units: ['u1', 'u2', 'u3', 'u4', 'u5', 'u6', 'u7', 'u8'], first: 9,
    later: []},
  // Its inclusion form asks for every Math 10 Regular skill as well, so those units follow the Math 10 Extended ones.
  'ib-mai-hl': {name: 'IB MAI HL', based: 'Math 10 Extended and Regular', units: ['a1', 'a2', 'a3', 'a4', 'a6', 't1', 't2', 't3', 't4', 't5', 't6', 't7', 't8'], first: 14,
    only: (p, unit) => unit[0] === 't' || p.mai, whole: ['t1', 't2', 't3', 't4', 't5', 't6', 't7', 't8'],
    renumber: {a6: 5, t1: 6, t2: 7, t3: 8, t4: 9, t5: 10, t6: 11, t7: 12, t8: 13},
    note: 'Units 1 to 5 come from Math 10 Extended. They list only the skills that the IB MAI HL placement test or the course itself uses. Units 6 to 13 are all of Math 10 Regular, so a few topics, such as logarithms and probability, appear in both.',
    later: []},
  'ib-maa-hl': {name: 'IB MAA HL', based: 'Math 10 Extended', units: ['a1', 'a2', 'a3', 'a4', 'a5', 'a6'], first: 7,
    later: []},
  'ap-precalculus': {name: 'AP Precalculus', based: 'Math 10 Regular', units: ['t1', 't2', 't3', 't4', 't5', 't6', 't7', 't8'], first: 9,
    later: []},
  'ib-mai-sl': {name: 'IB MAI SL', based: 'Math 10 Regular', units: ['t1', 't2', 't3', 't4', 't5', 't6', 't7', 't8'], first: 9,
    later: []},
  'ib-maa-sl': {name: 'IB MAA SL', based: 'Math 10 Regular', units: ['t1', 't2', 't3', 't4', 't5', 't6', 't7', 't8'], first: 9,
    later: []},
  'ap-statistics': {name: 'AP Statistics', based: 'Statistics & Data Science', units: ['s1', 's2', 's3', 's4', 's5', 's6'], first: 7, later: []},
  'ap-calculus': {name: 'AP Calculus AB or BC', based: 'AP Precalculus', units: ['p1', 'p2', 'p3', 'p4', 't1', 't2'], first: 7,
    only: (p, unit) => unit === 't1' ? p.n === 11 : unit === 't2' ? p.n === 5 : true, borrowed: {t1: 5, t2: 6}, whole: ['p1', 'p2', 'p3', 'p4', 'z0'],
    note: 'Units 5 and 6 have one skill each. They come from Math 10 Regular: factoring cubes and simplifying radicals are both used for limits.', later: []},
};
// Unit 0 is one set of pages; each course sees the ones it needs. Pages 3, 19 and 20 are the three versions of final-answer accuracy.
const without = (...out) => [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18].filter(n => !out.includes(n));
const AP = without(2, 3, 12).concat(19);
const UNIT0 = {'math-10-accelerated': without(), 'ib-mai-sl': without(8), 'ib-mai-hl': without(), 'ib-maa-sl': without(), 'ib-maa-hl': without(),
  'ap-precalculus': AP, 'ap-calculus': AP, 'ap-statistics': [1, 2, 4, 5, 6, 7, 13, 14, 20]};
Object.keys(UNIT0).forEach(c => COURSES[c].units.unshift('z0'));
const CLASSES = ['math-7', 'math-8-regular', 'math-8-accelerated', 'math-9-applied', 'math-9-regular', 'math-9-accelerated', 'math-10-applied', 'math-10-regular', 'math-10-accelerated', 'ap-precalculus',
  'ap-calculus', 'ap-statistics', 'ib-mai-sl', 'ib-mai-hl', 'ib-maa-sl', 'ib-maa-hl'];

// The same units by the course that teaches them. Each has its own address (taught-...), and shows every skill the site has from that course.
// Unit 0 and p4 (more placement-test topics) are not taught in one of these courses, so they are not listed.
const letters = (l, n) => Array.from({length: n}, (_, i) => l + (i + 1)).filter(id => window.UNITS[id]);
const taught = (name, units, more) => ({name, units, taught: true, later: [], ...more});
Object.assign(COURSES, {
  'taught-math-6': taught('Math 6', letters('d', 10)),
  'taught-math-7-regular': taught('Math 7 Regular', letters('g', 10)),
  // Same units, numbers and skills as entering Math 8 Accelerated. "like" shares its saved tests too.
  'taught-math-7-accelerated': taught('Math 7 Accelerated', COURSES['math-8-accelerated'].units, {like: 'math-8-accelerated', only: COURSES['math-8-accelerated'].only, renumber: COURSES['math-8-accelerated'].renumber}),
  'taught-math-8-regular': taught('Math 8 Regular', letters('e', 10)),
  'taught-math-8-accelerated': taught('Math 8 Accelerated', letters('f', 11)),
  'taught-math-9-applied': taught('Math 9 Applied', letters('b', 10)),
  'taught-math-9-regular': taught('Math 9 Regular', letters('r', 10)),
  'taught-math-9-accelerated': taught('Math 9 Extended', letters('u', 8)),
  // Nothing on the site is based on this course, so "leads" names the courses that it leads to.
  'taught-math-10-applied': taught('Math 10 Applied', letters('c', 9), {leads: 'Statistics & Data Science, Financial Math or IB MAI SL'}),
  'taught-math-10-regular': taught('Math 10 Regular', letters('t', 8), {also: ['ib-mai-hl']}),
  'taught-math-10-accelerated': taught('Math 10 Extended', letters('a', 6), {also: ['ib-mai-hl', 'ap-calculus', 'ap-statistics']}),
  'taught-statistics-data-science': taught('Statistics & Data Science', letters('s', 6)),
  'taught-ap-precalculus': taught('AP Precalculus', letters('p', 3)),
});
const TAUGHT = Object.keys(COURSES).filter(c => COURSES[c].taught);
// "also" adds classes that take students from this course but are practiced from another one.
const leadsTo = c => COURSES[c].leads || CLASSES.filter(k => COURSES[k].based === COURSES[c].name || COURSES[c].also?.includes(k)).map(k => COURSES[k].name).join(', ');
// Which of the two lists a course belongs to, and the address of its page.
const listOf = c => COURSES[c].taught ? TAUGHT : CLASSES, homeOf = c => COURSES[c].taught ? '#taught' : '#home';

const pagesIn = u => Object.fromEntries(u.pages.map(p => [p.n, p]));
// A unit as one course sees it. Pages are renumbered (no) when some are left out; p.n stays fixed for links.
const views = {};
function view(c, id) {
  return views[c + id] ||= (() => {
    const only = id === 'z0' ? p => UNIT0[c].includes(p.n) : COURSES[c].only || (() => true), u = window.UNITS[id], no = COURSES[c].borrowed?.[id];
    const pages = u.pages.filter(p => only(p, id)).map((p, i) => ({...p, no: i + 1})), has = new Set(pages.map(p => p.n));
    const keep = L => L.filter(q => q.pages.every(n => has.has(n)));
    return {...u, pages, no: no || COURSES[c].renumber?.[id] || u.no, set: no ? [] : keep(u.set), setb: no ? undefined : u.setb && keep(u.setb), sp: 'set', key: COURSES[c].only && !COURSES[c].whole?.includes(id) ? `${id}@${COURSES[c].like || c}` : id};
  })();
}
// The course and unit being shown, its pages by number, and its test length (one minute a mark).
const picked = {};   // the unit last opened in each course, so its page comes back to it
let C = null, U, PAGE, TEST_MIN, mcqs;
// A unit has one set, or two parallel tests: Test A (set) and Test B (setb). U.set is the one being shown.
const tests = u => u.setb ? [['set', 'Test A', u.set], ['setb', 'Test B', u.setb]] : u.set.length ? [['set', `Unit ${unitNo(u)} set`, u.set]] : [];
const setName = () => !U.setb ? `Unit ${unitNo(U)} set` : `Unit ${unitNo(U)} Test ${U.sp === 'setb' ? 'B' : 'A'}`;
function use(c, id, sp) {
  C = c; picked[c] = id; U = view(c, id); PAGE = pagesIn(U);
  if (U.setb) U = {...U, sp: sp || 'set', set: sp === 'setb' ? U.setb : U.set, key: `${U.key}~${sp === 'setb' ? 'b' : 'a'}`};
  TEST_MIN = U.set.reduce((t, q) => t + q.marks, 0);
  mcqs = U.set.filter(q => q.type === 'mcq').length;
}
const unitNo = u => u.no;
const to = (u, rest) => `#${C}/${u.id}-${rest}`;
const calcWords = u => !u.set.some(q => q.calc) ? 'No calculator.' : u.set.every(q => q.calc) ? 'Calculator allowed.' : 'Each question says if a calculator is allowed.';

/* ---------- saved progress: this browser only ---------- */
let D = {};
try { D = JSON.parse(localStorage.getItem('ris-placement')) || {}; } catch (e) {}
D.q ||= {};
D.tests ||= {};
if (D.test) { D.tests.u1 = D.test; delete D.test; }   // saved before there was a second unit
const save = () => { try { localStorage.setItem('ris-placement', JSON.stringify(D)); } catch (e) {} };
const isDone = id => D.q[id]?.s === 'right';

const FIG = new RegExp(`^\\[\\[(${FIGURES}) (.+)\\]\\]$`);
/* ---------- text: paragraphs, tables, **bold**, [[figures]], $maths$ ---------- */
const inline = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>')
  .replace(/\[\[nl (.+?)\]\](?!\])/g, (m, a) => numberLine(a));
function html(t, P) {
  return t.split(/\n\s*\n/).filter(b => b.trim()).map(b => {
    b = b.trim();
    let m;
    if ((m = b.match(FIG))) return `<figure class="fgw">${figure(m[1], m[2])}</figure>`;
    if ((m = b.match(/^\[\[desmos ([\w-]+)\]\]$/))) return `<div class="fig"><div class="dg" data-g="${m[1]}"><p class="nograph">Loading the Desmos graph…</p></div><div class="cap">${inline(P.graphs[m[1]].cap)}</div></div>`;
    if ((m = b.match(/^\[\[anim ([\w-]+) \| (.+)\]\]$/))) return `<div class="fig"><iframe class="anim" data-a="${m[1]}" title="Animation: ${esc(m[2])}" src="animations/${m[1]}.html?transparent&theme=${theme()}"></iframe><div class="cap">${inline(m[2])}</div></div>`;
    if (/^\[\[nl /.test(b) && /\]\]$/.test(b)) return numberLine(b.slice(5, -2));
    if (b[0] === '|') {
      const rows = b.split('\n').map(r => r.split('¦').map(c => c.replace(/^\||\|$/g, '').trim()));
      return `<div class="tb"><table>${rows.map((r, i) => `<tr>${r.map(c => i ? `<td>${inline(c)}</td>` : `<th>${inline(c)}</th>`).join('')}</tr>`).join('')}</table></div>`;
    }
    if (b.startsWith('- ')) return `<ul>${b.split('\n').map(l => `<li>${inline(l.slice(2))}</li>`).join('')}</ul>`;
    return `<p>${inline(b)}</p>`;
  }).join('');
}
// One line of working: what to do, the rule it uses, the working, its mark, and why the rule works (behind a click).
const more = (name, body) => `<details><summary>${name}</summary><div>${body}</div></details>`;
const line = (s, marks) => `<li class="teach">${s.r ? `<div class="r">${inline(s.r)}</div>` : ''}${(s.rules || []).map(([name, formula, here]) => `<div class="rule"><b>${name}</b><span class="f">${inline(formula)}</span>${here ? `<span class="here">${inline(here)}</span>` : ''}</div>`).join('')}<div class="txt">${html(s.w)}</div>${marks && s.m ? `<span class="mk">${s.m}</span>` : ''}${s.y ? more('Why this works', s.y.split('\n').map(inline).join('<br>')) : ''}</li>`;
// A chain under the plan: places and the links between them take turns.
const chain = L => `<div class="chain">${L.map((t, i) => { const [a, b] = t.split(' = '); return i % 2 ? `<span class="arrow"><small>${inline(t)}</small></span>` : `<span class="link"><small>${inline(a)}</small>${b ? inline(b) : ''}</span>`; }).join('')}</div>`;
const label = (name, cls, body) => `<li class="lab ${cls}"><b>${name}</b><div>${body}</div></li>`;
const steps = (L, marks) => `<ol class="steps">${L.map(s => s.p ? label('Plan', 'plan', inline(s.p) + (s.chain ? chain(s.chain) : '')) : s.k ? label('Check', 'check', inline(s.k))
  : s.f ? `<li class="figrow">${html(s.f)}${s.c ? `<div class="cap">${inline(s.c)}</div>` : ''}</li>` : s.h ? `<li class="mh">${inline(s.h)}</li>` : s.n ? `<li class="note"><b>Note:</b> ${inline(s.n)}</li>` : line(s, marks)).join('')}</ol>`;
// Each part of a solution opens with its answer. An answer that is a value stays in view while the working scrolls. Words, such as a reason, do not.
const isValue = a => /\$|\d/.test(a) && !a.includes('[[') && (a.replace(/\$[^$]*\$/g, ' ').match(/[A-Za-z]{2,}/g) || []).length <= 3;
const solution = (a, name, body, pin) => `<div class="flow"><div class="phead${pin ? ' pin' : ''}"><b>${name ? `Part (${name})` : 'Answer'}</b><span>${name ? '<small>Answer</small>' : ''}${a}</span></div>${body}</div><p class="ans"${name ? ` data-part="${name}"` : ''}>${a}</p>`;
const right = q => q.opts.find(o => o.ok).t;
const mcAnswer = q => { const t = right(q), short = !t.includes('[[') && t.replace(/\$[^$]*\$/g, 'x').trim().split(/\s+/).length <= 14; return 'ABCD'[q.opts.findIndex(o => o.ok)] + (short ? `, ${inline(t)}` : ''); };
const wrongs = q => q.opts.some(o => o.y) ? `<div class="wrongs">${more('What the wrong options show', `<ul>${q.opts.map((o, k) => o.y ? `<li><b>${'ABCD'[k]}</b><span>${inline(o.y)}</span></li>` : '').join('')}</ul>`)}</div>` : '';
const typeset = r => {
  renderMathInElement(r, {delimiters: [{left: '$$', right: '$$', display: true}, {left: '$', right: '$', display: false}], throwOnError: false});
  // A long chain of working breaks before its second and later relation signs, as in a markscheme.
  r.querySelectorAll('.steps .txt .katex-html').forEach(k => {
    const bases = [...k.children], sign = b => [...b.children].reverse().find(e => !e.classList.contains('mspace'));
    let g, seen = 0, rel = null;
    bases.forEach(b => {
      if (rel && ++seen > 1) {
        // The sign ends the previous piece. Move it, with the spaces around it, to the start of this one.
        const move = [rel];
        if (rel.previousElementSibling?.classList.contains('mspace')) move.unshift(rel.previousElementSibling);
        if (rel.nextElementSibling) move.push(rel.nextElementSibling);
        b.querySelector('.strut').after(...move);
        g = null;
      }
      const e = sign(b);
      rel = e?.classList.contains('mrel') ? e : null;
      if (!g) { g = document.createElement('span'); g.className = 'piece'; b.before(g); }
      g.append(b);
    });
  });
  // Keep punctuation on the same line as the math before it.
  r.querySelectorAll('.katex').forEach(k => {
    const n = k.parentNode.nextSibling, m = n && n.nodeType === 3 && !k.closest('.katex-display') && n.data.match(/^[.,;:?!)]+/);
    if (!m || k.parentNode.className) return;
    const last = [...k.querySelectorAll('.piece')].pop();
    if (last) { n.data = n.data.slice(m[0].length); last.append(m[0]); return; }
    const w = document.createElement('span');
    w.style.whiteSpace = 'nowrap';
    k.parentNode.before(w);
    n.data = n.data.slice(m[0].length);
    w.append(k.parentNode, m[0]);
  });
};

/* ---------- theme ---------- */
const theme = () => document.documentElement.dataset.theme;
const themeBtn = () => `<button id="theme">${theme() === 'dark' ? 'Light' : 'Dark'}<span class="sr"> mode</span></button>`;
function flip() {
  D.theme = theme() === 'dark' ? 'light' : 'dark'; save();
  document.documentElement.dataset.theme = D.theme;
  $('#theme').innerHTML = D.theme === 'dark' ? 'Light' : 'Dark';
  themeGraphs(D.theme);
  document.querySelectorAll('.anim').forEach(f => { f.src = `animations/${f.dataset.a}.html?transparent&theme=${D.theme}`; });
}

const top = extra => `<header class="bar">${extra || ''}<a class="brand" href="#home">RIS Math Placement Practice</a><span class="draft">Draft</span><span class="sp"></span>${themeBtn()}</header>`;
const count = p => doneIn(p.qs);

/* ---------- choosing a class ---------- */
// Two views: the list (#home by the class to enter, #taught by the course that teaches the skills) and the map (#map, see map.js).
const tab = (href, name, on) => `<a class="btn" href="${href}"${on ? ' aria-current="page"' : ''}>${name}</a>`;
const hero = (h, p, map) => `<div class="hero"><div class="in"><div><h1>${h}</h1><p>${p}</p></div><nav class="ways" aria-label="Views">${tab('#home', 'Course list', !map)}${tab('#map', 'Course map', map)}</nav></div></div>`;
// The program of a class sets the color of its card.
const kind = c => /^(taught-)?ib/.test(c) ? 'ib' : /^(taught-)?ap/.test(c) ? 'ap' : /statistics/.test(c) ? 'el' : /accelerated/.test(c) ? 'acc' : /applied/.test(c) ? 'app' : 'reg';
// The class list: pick a grade, then a class.
const gradeOf = c => +(COURSES[c].name.match(/^Math (\d+)/)?.[1] || 0) || (/^IB/.test(COURSES[c].name) ? 'IB' : 'AP');
const groups = L => [6, 7, 8, 9, 10, 'AP', 'IB'].map(g => [g, L.filter(c => gradeOf(c) === g)]).filter(([, l]) => l.length);
const under = (c, past) => past ? `Leads to ${esc(leadsTo(c))}` : `Based on ${esc(COURSES[c].based)}`;
const go = '<svg class="go3" viewBox="0 0 8 14" aria-hidden="true"><path d="M1 1l6 6-6 6"/></svg>';
let step = null;
const pickGrade = (L, past) => { const G = groups(L), now = G.find(([g]) => String(g) === step) || G.find(([g]) => g === 9);
    return `<div class="stepsv"><div class="gpick" role="group" aria-label="${past ? 'Grade' : 'Grade you are entering'}">${G.map(([g]) => `<button data-step="${g}" aria-pressed="${g === now[0]}"><b>${g}</b><small>${typeof g === 'number' ? 'Grade' : 'Grade 11, 12'}</small></button>`).join('')}</div>
    <div class="bigs">${now[1].map(c => { const us = COURSES[c].units.map(id => view(c, id)), n = us.reduce((t, u) => t + u.pages.length, 0); return `<a class="big ${kind(c)}" href="#${c}"><b>${esc(COURSES[c].name)}</b><span>${under(c, past)}</span><small>${us.length} units, ${n} skills</small><em>${past ? 'See the skills' : 'Start practicing'} ${go}</em></a>`; }).join('')}</div></div>`; };
function home(past) {
  app.innerHTML = `<div class="shell pick1">${top()}<main class="pane">${hero(past ? 'Which course taught the skills?' : 'Which class do you want to enter?',
    past ? 'Pick a course to see the units and skills on this site that it teaches.' : 'Pick a class to see the skills it builds on, then practice them with full solutions.')}
  <div class="wrap one"><nav class="by" aria-label="Sort the list"><span>List by</span>${tab('#home', 'Class to enter', !past)}${tab('#taught', 'Course taught', past)}</nav>
  ${pickGrade(past ? TAUGHT : CLASSES, past)}</div></main></div>`;
  fitScreen();
}
function mapPage(k) {
  app.innerHTML = `<div class="shell pick1">${top()}<main class="pane mapp">${hero('Every math course at RIS', 'From Grade 6 to graduation. Choose a course to see how to get there and where it leads.', true)}<div class="mapbox"></div></main></div>`;
  // The chosen course stays in the address, so a link can open the map on it. No new step for the Back button.
  courseMap($('.mapbox'), k, n => history.replaceState(null, '', '#map' + (n ? '/' + n : '')));
}
// The course lists and course pages fit one screen on a laptop or tablet. Each .room is drawn at full size, then
// tightened (--d from 1 to 0, see site.css) only as far as it needs. Phones, and very short windows, scroll.
const phone = matchMedia('(max-width:700px)');
function fitScreen() {
  const pane = $('.pane'), wrap = $('.wrap.one'); if (!wrap) return;
  const rooms = [...wrap.querySelectorAll('.room')];
  rooms.forEach(e => e.style.setProperty('--d', 1));
  if (phone.matches) return;
  const end = pane.getBoundingClientRect().bottom - parseFloat(getComputedStyle(wrap).paddingBottom);
  rooms.forEach(e => { for (let d = 9; d >= 0 && e.getBoundingClientRect().bottom + pane.scrollTop > end; d--) e.style.setProperty('--d', d / 10); });
}
addEventListener('resize', fitScreen);
document.fonts?.ready.then(fitScreen);
document.fonts?.addEventListener('loadingdone', fitScreen);

/* ---------- course pages: course, unit and skill dropdowns in the top bar, with the page below ---------- */
// The place in the address: "u1-p3", "u1-set" or "e8-setb", whichever screen of it is showing.
const here = () => location.hash.split('/')[1]?.replace(/(-practice|-test|-mark|-results)$/, '') || '';
// Skills and tests whose questions have been opened. It says nothing about right or wrong. Work saved before this was kept counts too.
const opened = (id, key, qs) => !!D.seen?.[`${id}-${key}`] || qs.some(q => D.q[q.id]);
const markOpened = key => { (D.seen ??= {})[`${U.id}-${key}`] = 1; save(); };
const doneIn = qs => qs.filter(q => isDone(q.id)).length;
// Questions of a test tried so far, right or wrong, in practice mode or in the latest timed test. A written question on
// paper leaves no answer to save, so in a timed test it counts once it has been opened.
function triedIn(u, sp, qs) {
  const t = D.tests[u.setb ? `${u.key}~${sp === 'setb' ? 'b' : 'a'}` : u.key];
  return qs.filter(q => D.q[q.id] || t?.a[q.id] != null || t?.m[q.id] || (q.type !== 'mcq' && t?.seen?.[q.id])).length;
}
// The skills of one unit as links, with progress. The dropdown and the course overview both use it.
function skillLinks(c, id) {
  const u = view(c, id); let last;
  const link = (key, no, name, qs, end) => { const o = opened(id, key, qs); return `<li><a class="sk" href="#${c}/${id}-${key}"${c === C && here() === `${id}-${key}` ? ' aria-current="page"' : ''}><span class="n">${no}</span><span>${name}</span><span class="d">${end}</span><span class="o${o ? ' on' : ''}" role="img" aria-label="${o ? 'Opened' : 'Not opened yet'}"></span></a></li>`; };
  const skill = p => { const n = doneIn(p.qs); return link('p' + p.n, p.no, inline(p.title), p.qs, n ? `<span aria-label="${n} of ${p.qs.length} questions right">${n}/${p.qs.length}</span>` : ''); };
  const test = ([sp, name, qs]) => link(sp, '★', name, qs, `${triedIn(u, sp, qs)}/${qs.length} tried`);
  const key = '<span class="okey"><i class="o"></i>Not opened <i class="o on"></i>Opened</span>';
  return `<ul>${u.pages.map((p, i) => (p.topic !== last ? `<li class="tp">${last = p.topic}${i ? '' : key}</li>` : '') + skill(p)).join('')}
    ${u.set.length ? `<li class="tp">All skills</li>${tests(u).map(test).join('')}` : ''}</ul>`;
}
const laterUnits = c => COURSES[c].later.map((t, i) => `<p class="soon">${COURSES[c].only ? '' : `<b>Unit ${COURSES[c].first + i}</b>`}${t}<small>Coming later</small></p>`).join('');
function shell(cls) {
  F = null;
  const at = here(), p = at && PAGE[+at.split('-p')[1]];
  const drop = (l, name) => `<button data-l="${l}" aria-expanded="false"><span>${name}</span></button>`;
  app.innerHTML = `<div class="shell">${top(`<a class="btn" href="${homeOf(C)}">Courses</a><nav class="crumbs" aria-label="Course, unit and skill">${drop(0, COURSES[C].name)}${at ? drop(1, `Unit ${unitNo(U)}`) + drop(2, p ? `${p.no}. ${inline(p.title)}` : tests(U).find(([sp]) => sp === U.sp)[1]) : drop(1, 'Choose a unit')}</nav>`)}<main class="pane ${cls}"></main></div>`;
  typeset($('.crumbs'));
  return $('.pane');
}
// The open dropdown: l is the button it hangs from (0 course, 1 unit, 2 skill), c and u are the course and unit picked in it.
// Each pick opens the next column to the right. On a phone the next column takes the place of the last one.
let F = null;
function openFly(l) {
  const same = F?.l === l;
  closeFly();
  if (same) return;
  F = {l, c: l ? C : null, u: l === 2 ? U.id : null};
  $('.shell>.bar').insertAdjacentHTML('beforeend', '<div class="fly"></div>');
  $(`.crumbs [data-l="${l}"]`).setAttribute('aria-expanded', true);
  drawFly();
  $('.fly [aria-current]')?.scrollIntoView({block: 'nearest'});
}
function closeFly() {
  if (!F) return;
  $(`.crumbs [data-l="${F.l}"]`)?.setAttribute('aria-expanded', false);
  $('.fly')?.remove(); F = null;
}
function drawFly() {
  const f = $('.fly'), {l, c, u} = F, at = here().split('-')[0], old = [...f.children].map(e => e.scrollTop);
  const back = (k, name) => `<button class="up" data-up="${k}">← ${name}</button>`;
  f.innerHTML = (l === 0 ? `<div class="col">${listOf(C).map(k => COURSES[k] ? `<button class="pick${k === C ? ' now' : ''}" data-fc="${k}" aria-expanded="${k === c}">${COURSES[k].name}</button>` : `<p class="soon">${k}<small>Coming later</small></p>`).join('')}</div>` : '')
    + (c && l < 2 ? `<div class="col units">${l === 0 ? back('c', 'All courses') : ''}<a class="btn" href="#${c}">${COURSES[c].name} overview</a>${COURSES[c].units.map(id => `<button class="pick${c === C && id === at ? ' now' : ''}" data-fu="${id}" aria-expanded="${id === u}"><span><b>Unit ${unitNo(view(c, id))}</b>${view(c, id).title}</span></button>`).join('')}${laterUnits(c)}</div>` : '')
    + (u ? `<div class="col skills">${l < 2 ? back('u', `${COURSES[c].name} units`) : ''}${skillLinks(c, u)}</div>` : '');
  typeset(f);
  [...f.children].forEach((e, i) => { e.scrollTop = old[i] || 0; });
  // Hang below the button, but stay on the screen.
  const x = $(`.crumbs [data-l="${l}"]`).getBoundingClientRect().left;
  f.style.left = Math.max(8, Math.min(x, document.documentElement.clientWidth - f.offsetWidth - 8)) + 'px';
  f.scrollLeft = f.scrollWidth;
}
function pickFly(b) {
  if (b.dataset.l) return openFly(+b.dataset.l);
  if (b.dataset.fc) { F.c = b.dataset.fc; F.u = null; }
  else if (b.dataset.fu) F.u = b.dataset.fu;
  else if (b.dataset.up === 'c') F.c = F.u = null;
  else F.u = null;
  const {fc, fu, up} = b.dataset;
  drawFly();
  // The columns were drawn again, so put the keyboard back where it was. On a phone that column is gone: use the new one.
  const to = $(fc ? `[data-fc="${fc}"]` : fu ? `[data-fu="${fu}"]` : '.fly .pick');
  (to.offsetParent ? to : $(`.fly .col:last-child :is(button,a)`)).focus({preventScroll: up === undefined});
}
addEventListener('click', e => {
  // A link to the page already showing does not change the address, so close the list here.
  if (F && (e.target.closest('.fly a') || (e.target.isConnected && !e.target.closest('.fly,.crumbs')))) closeFly();
});
// Every unit of the course in a list, with the skills of the chosen one beside it. On a phone the skills open under the unit.
function course() {
  const c = COURSES[C], us = c.units.map(id => view(C, id)), all = us.flatMap(u => u.pages.map(p => [u, p]));
  const next = all.find(([, p]) => count(p) < p.qs.length), begun = all.some(([, p]) => count(p));
  const pane = shell('overview'), later = laterUnits(C), qsOf = u => [...u.pages.flatMap(p => p.qs), ...tests(u).flatMap(t => t[2])];
  let sel = us.find(u => u.id === picked[C]) || (next || all[0])[0];
  const row = u => { const qs = qsOf(u), n = doneIn(qs); return `<button class="ut" data-s="${u.id}"><b><span class="sr">Unit </span>${unitNo(u)}</b><span>${u.title}</span><small>${n === qs.length ? '✓' : n ? `${Math.max(1, Math.floor(100 * n / qs.length))}%` : ''}</small></button>`; };
  pane.innerHTML = `<div class="wrap one"><div class="chead"><div><h1>${c.taught ? `Taught in ${esc(c.name)}` : `Entering ${c.name}`}${c.note ? infoButton('About this practice') : ''}</h1>
  <p>${c.based ? `Based on ${esc(c.based)}. ` : ''}${us.length} units, ${all.length} skills. Work in order if a topic is new to you.</p></div>
  ${next ? `<a class="btn primary" href="${to(next[0], 'p' + next[1].n)}"><span>${begun ? 'Continue' : 'Start'}: ${inline(next[1].title)}</span></a>` : ''}</div>
  ${c.note ? `<p class="uses" id="links" hidden>${c.note}</p>` : ''}
  <div class="two"><nav class="uts room" aria-label="Units">${us.map(row).join('')}${later}</nav></div></div>`;
  const draw = () => {
    $('.unitp')?.remove();
    pane.querySelectorAll('.ut').forEach(b => b.setAttribute('aria-expanded', b.dataset.s === sel?.id));
    if (sel) {
      const qs = qsOf(sel), box = `<section class="unitp room"><h2><span><b>Unit ${unitNo(sel)}</b> ${sel.title}</span><small>${doneIn(qs)} of ${qs.length} questions done</small></h2>${skillLinks(C, sel.id)}</section>`;
      if (phone.matches) $(`.ut[data-s="${sel.id}"]`).insertAdjacentHTML('afterend', box); else $('.two').insertAdjacentHTML('beforeend', box);
      typeset($('.unitp'));
    }
    fitScreen();
  };
  typeset(pane);
  draw();
  pane.addEventListener('click', e => {
    const b = e.target.closest('.ut'); if (!b) return;
    sel = phone.matches && sel?.id === b.dataset.s ? null : us.find(u => u.id === b.dataset.s);
    if (sel) picked[C] = sel.id;
    draw();
    if (phone.matches && sel) b.scrollIntoView({block: 'nearest'});
  });
  redraw = () => { if (pane.isConnected) { sel ||= us[0]; draw(); } };
}
let redraw = () => {};
phone.addEventListener('change', () => redraw());

/* ---------- lesson ---------- */
// A page number in this unit, or "u1.4" for a page in an earlier one. Pages this course leaves out give ''.
function useLink(u) {
  const m = String(u).match(/^([a-z]\d+)\.(\d+)$/), unit = m ? view(C, m[1]) : U, p = pagesIn(unit)[m ? +m[2] : u];
  return p ? `<a href="${to(unit, 'p' + p.n)}">${m ? `Unit ${unitNo(unit)}, page ` : ''}${p.no}. ${inline(p.title)}</a>` : '';
}
const useLinks = L => L.map(useLink).filter(Boolean).join('; ');
// Links to skills stay behind an (i) button beside the heading, here and in the unit sets, so that they do not crowd the page.
const infoButton = label => `<span class="info"><button aria-label="${label}" aria-expanded="false" id="info">i</button></span>`;
const infoLinks = L => `<p class="links" id="links" hidden>Uses ${useLinks(L)}</p>`;
function lesson(n) {
  const p = PAGE[n], nx = U.pages[p.no], pv = U.pages[p.no - 2], m = p.qs.filter(q => q.type === 'mcq').length, pane = shell(''), uses = useLinks(p.uses);
  let ex = 0;
  pane.innerHTML = `<div class="wrap lesson">
  <h1>${p.no}. ${inline(p.title)}${uses ? infoButton('Skills this page uses') : ''}</h1>${uses ? infoLinks(p.uses) : ''}<p class="lede">${inline(p.goal)}</p>
  <div class="body">${p.blocks.map(b =>
    b.k === 'text' ? `${b.h ? `<h2>${inline(b.h)}</h2>` : ''}${html(b.t, p)}` :
    b.k === 'trap' ? `<aside class="trap"><h3>${inline(b.h)}</h3>${html(b.t, p)}</aside>` :
    `<section class="ex"><h3>Example ${++ex}: ${inline(b.h)}</h3><div class="stem">${html(b.t, p)}</div>${steps(b.sol)}${b.ans ? `<p class="ans">${inline(b.ans)}</p>` : ''}</section>`).join('')}</div>
  <div class="go"><p><b>Practice this skill</b><br><span class="muted">${m} quick multiple choice questions, then ${p.qs.length - m} written questions: Basic, On-level and Advanced.</span></p><a class="btn primary" href="${to(U, `p${n}-practice`)}">Start practice</a></div>
  <nav class="nav2" aria-label="Pages">${pv ? `<a class="btn" href="${to(U, 'p' + pv.n)}">← ${inline(pv.title)}</a>` : '<span></span>'}${nx ? `<a class="btn" href="${to(U, 'p' + nx.n)}">${inline(nx.title)} →</a>` : U.set.length ? `<a class="btn" href="${to(U, 'set')}">${U.setb ? 'Test A' : `Unit ${unitNo(U)} set`} →</a>` : '<span></span>'}</nav></div>`;
  typeset(pane);
  pane.querySelectorAll('.dg').forEach(e => {
    // Load each graph only when it is close to the screen.
    const io = new IntersectionObserver(x => { if (x[0].isIntersecting) { io.disconnect(); drawGraph(e, p.graphs[e.dataset.g]); } }, {rootMargin: '400px'});
    io.observe(e);
  });
}

/* ---------- practice screen ---------- */
let S = null, tick = 0;
const T = () => D.tests[U.key];
// The lesson cards (a demo so far) cover one unit. Their "Practice this skill" button opens the site with ?from=lessons, and only
// then do that unit's questions show the way back, in place of the button to the old lesson page. It returns to the same skill.
const LESSONS = {u2: 'https://claude.ai/artifact/AviDf3BLHrBV2zfCQ9Kxxg'};
function toLesson() {
  const url = new URLSearchParams(location.search).get('from') === 'lessons' && LESSONS[U.id], p = here().split('-p')[1];
  return url && p ? `<a class="btn tolesson" href="${url}#page-${p}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M21 12H10M15 7l-5 5 5 5"/></svg>Back to the lesson</a>` : '';
}
// mode: practice (answer, retry, solutions) | test (no feedback) | mark (solutions open, student gives marks)
function practice(qs, name, back, mode, end) {
  S = {qs, i: 0, mode, end, tried: {}};
  if (mode === 'test') S.i = Math.min(T().i || 0, qs.length - 1);
  // Practice keeps the top bar, which names the skill. The timed test and its marking take the whole screen.
  const nav = '<nav class="stops" aria-label="Questions"></nav>', full = mode !== 'practice';
  if (full) app.innerHTML = `<div class="prac"><header class="bar"><a class="btn" href="${back}">← <span>Back</span></a><span class="setname">${inline(name)}</span>${nav}${mode === 'test' ? '<span id="clock" role="timer"></span><button class="primary" id="finish">Finish</button>' : ''}${themeBtn()}</header><main class="work"></main></div>`;
  else {
    const pane = shell('prac');
    if (SOLVING.includes(U.id)) $('.crumbs').insertAdjacentHTML('afterend', `<p class="hint top">${hintText(TEST)}</p>`);
    pane.innerHTML = `<div class="bar sub">${toLesson() || (back ? `<a class="btn" href="${back[1]}">${back[0]}</a>` : '')}${nav}</div><div class="work"></div>`;
  }
  clearInterval(tick);
  if (mode === 'test') { clock(); tick = setInterval(clock, 1000); }
  show(S.i);
}
function clock() {
  const e = $('#clock'); if (!e || !T()) return clearInterval(tick);
  const left = TEST_MIN * 60 - Math.floor((Date.now() - T().start) / 1000), a = Math.abs(left);
  e.textContent = `${left < 0 ? 'Over by ' : ''}${Math.floor(a / 60)}:${String(a % 60).padStart(2, '0')}`;
  e.classList.toggle('over', left < 0);
}
function stops() {
  const s = $('.stops'); let last;
  s.innerHTML = S.qs.map((q, i) => {
    const st = S.mode === 'practice' ? D.q[q.id]?.s : S.mode === 'test' ? (T().a[q.id] != null || T().seen?.[q.id] ? 'seen' : '') : (T().m[q.id] ? 'seen' : '');
    const g = last && last !== q.type ? '<span class="gap"></span>' : ''; last = q.type;
    const say = {right: ', done', wrong: ', to try again', seen: ', visited'}[st] || '';
    return `${g}<button class="stop ${st || ''}" data-i="${i}" ${i === S.i ? 'aria-current="step"' : ''} aria-label="Question ${i + 1}${say}">${i + 1}</button>`;
  }).join('');
  const c = $('[aria-current]', s); s.scrollLeft = c.offsetLeft - s.offsetLeft - s.clientWidth / 2 + 22;
}
// Text and figures of the parts. A figure that belongs to a part is shown with the stem, where it stays in view.
const isFig = b => FIG.test(b.trim());
const blocks = t => t.split(/\n\s*\n/);
function partFigures(q) {
  return (q.parts || []).flatMap((p, k) => blocks(p.text).filter(isFig).map(f =>
    `<div class="xfig" data-pi="${k}"><p class="for">For part (${p.label})${k < q.parts.length - 1 ? ' onwards' : ''}</p>${html(f)}</div>`)).join('');
}
const partText = t => blocks(t).map(b => isFig(b) ? `<div class="infig">${html(b)}</div>` : html(b)).join('');
// A habit to use before starting, named under the question. Not shown in a timed test. '%% name' in content/ sets it.
const HINTS = {
  sketch: ['Sketch it first', '<path class="lt" d="M12 2.5v9M17.5 2.5v5M2.5 6.5h17M6.5 12h5"/><path d="M6.5 2v20M2 17.5h9"/><path class="on" d="m12 22 1-4.3 6.6-6.6a2.05 2.05 0 0 1 2.9 2.9l-6.6 6.6z"/>'],
  unknown: ['Name the unknown', '<path d="M12.3 2.8H20A1.2 1.2 0 0 1 21.2 4v7.7L11.9 21a1.6 1.6 0 0 1-2.3 0L3 14.4a1.6 1.6 0 0 1 0-2.3z"/><circle cx="16.8" cy="7.2" r="1.3"/>'],
  units: ['Check the units', '<path d="M2 7.5h20v9H2zM6 7.5v4M10 7.5v5.5M14 7.5v4M18 7.5v5.5"/>'],
  estimate: ['Estimate first', '<path d="M3 9.5c3-4 6-4 9-1.5s6 2.5 9-1.5M3 17c3-4 6-4 9-1.5s6 2.5 9-1.5"/>'],
};
const hintText = ([name, icon]) => `<span><svg viewBox="0 0 24 24" aria-hidden="true">${icon}</svg>${name}</span>`;
const hintLabel = h => h ? `<p class="hint">${hintText(HINTS[h])}</p>` : '';
// High school units where students solve equations or inequalities: one reminder in the top bar covers every question.
const SOLVING = 'b1 b2 b6 b7 b8 c1 c2 c3 c4 c6 c7 e1 e4 e5 f1 f2 f3 f4 f6 f7 f9 f10 f11 r1 r2 r3 r5 r6 u1 u2 u3 u4 a1 a2 a4 a5 a6 t1 t2 t3 p1 p2 p3'.split(' ');
const TEST = ['Test your answers', '<path d="M20 12a8 8 0 1 1-4-6.9M8.5 11.5l3.5 3.5 9-10"/>'];
function show(i) {
  S.i = i; S.fig = -1; S.keep = null;
  const q = S.qs[i], mc = q.type === 'mcq', mk = S.mode === 'mark', t = S.mode === 'test';
  if (t) { T().i = i; (T().seen ||= {})[q.id] = 1; save(); }
  const w = $('.work'); w.className = 'work' + (mk ? ' open' : '');
  const title = mc ? `Question ${i + 1}` : `${i + 1}. ${q.title}`, marks = `${q.marks} mark${q.marks > 1 ? 's' : ''}`;
  const row = (k, name, ask, sol) => `<section class="row" data-pi="${k}" aria-label="${name}">${ask}${t ? '' : `<div class="sc">${sol}</div>`}</section>`;
  w.innerHTML = `<section class="q" tabindex="0" aria-label="Question"><h1>${inline(title)}${S.qs[0].pages && !t ? infoButton('Skills in this question') : ''}</h1>
   ${S.qs[0].pages && !t ? infoLinks(q.pages) : ''}<div class="txt">${html(q.stem)}${S.mode === 'practice' ? hintLabel(q.hint) : ''}${partFigures(q)}</div></section>
  <section class="ws" tabindex="0" aria-label="${mc ? 'Options' : 'Parts'}${t ? '' : ' and solution'}">
   <div class="acts"><span class="tag">${mc ? q.kind : q.level}</span>${q.calc == null ? '' : `<span class="muted">${q.calc ? 'Calculator allowed' : 'No calculator'}</span>`}<span class="muted">${q.calc == null ? '' : '· '}${mc ? marks : `${q.parts.length} part${q.parts.length > 1 ? 's' : ''} · ${marks}`}${t && !mc ? '. Work on paper. You will mark it at the end.' : ''}</span><span class="sp"></span>${t || mc ? '' : `<span class="info key"><button id="key" aria-expanded="false" aria-controls="keytext" aria-label="What the mark letters mean">i</button><span id="keytext" hidden>The letters beside a step show what it earns.<span><b>M</b> method</span><span><b>A</b> answer</span><span><b>R</b> reason</span><span><b>AG</b> answer given in the question</span></span></span>`}${t || mk ? '' : '<button class="primary" id="sol" aria-expanded="false">Show solution</button>'}</div>
   ${mc ? row(0, 'Options', `<div class="ask"><div class="opts" role="group" aria-label="Options">${q.opts.map((o, k) => `<button class="opt" data-k="${k}" aria-pressed="false"><span class="l">${'ABCD'[k]}</span><span class="txt">${html(o.t)}</span></button>`).join('')}</div><div aria-live="polite" id="fb"></div></div>`,
       solution(mcAnswer(q), '', steps(q.sol), isValue(right(q))) + wrongs(q))
     : q.parts.map((p, k) => row(k, p.label ? `Part ${p.label}` : 'Question', `<div class="ask part"><span class="pl">${p.label ? `${p.label})` : ''}</span><div class="txt">${partText(p.text)}</div><span class="pm">[${p.marks}]</span></div>`,
         `${solution(inline(p.ans), p.label, steps(p.sol, true), isValue(p.ans))}${mk ? stepper(q, k) : ''}`)).join('')
       + (t || mk ? '' : `<div class="rate"><p>How did it go?</p>${[['right', 'Got it'], ['wrong', 'Not yet']].map(([k, n]) => `<button data-rate="${k}" aria-pressed="${D.q[q.id]?.s === k}">${n}</button>`).join('')}</div>`)}
   <div class="pnav"><button id="pv" ${i ? '' : 'disabled'}>← Previous</button>${i < S.qs.length - 1 ? '<button class="primary" id="nx">Next question →</button>' : S.mode === 'practice' ? `<a class="btn primary" href="${S.end[1]}">${S.end[0]}</a>` : t ? '<button class="primary" id="finish2">Finish the test</button>' : '<button class="primary" id="results">See your results</button>'}</div></section>`;
  if (mc && t && T().a[q.id] != null) press(T().a[q.id]);
  if (mc && mk) { const a = T().a[q.id]; paint(q, a, true); }
  typeset(w); stops();
  if (PHONE.matches) scrollTo(0, 0);
  const ws = $('.ws');
  ws.addEventListener('scroll', () => requestAnimationFrame(syncStem), {passive: true});
  fitter.disconnect();
  [ws, ...ws.querySelectorAll('.ask')].forEach(e => fitter.observe(e));
}

/* ---------- scrolling: each question part stays beside its own solution, and the figure stays in view ---------- */
const PHONE = matchMedia('(max-width: 600px)');
const fitter = new ResizeObserver(() => fit());
// A part sticks below the action bar while its solution scrolls. A part taller than the pane sticks by its bottom edge,
// so all of it can be read. When the solution is under the part, only short parts stick, to leave room to read.
function fit() {
  const ws = $('.ws'); if (!ws || !S) return;
  const bar = $('.acts', ws).offsetHeight, room = ws.clientHeight - bar;
  ws.querySelectorAll('.ask').forEach(a => {
    const under = getComputedStyle(a.parentNode).gridTemplateColumns.split(' ').length < 2, h = a.offsetHeight;
    a.style.position = under && h > room * .4 ? 'static' : '';
    a.style.top = (h <= room ? bar : ws.clientHeight - h) + 'px';
    // A pinned answer sticks beside its part, or below the part when the solution is underneath. A tall one scrolls.
    const pin = a.parentNode.querySelector('.phead.pin');
    if (pin) {
      pin.style.position = pin.offsetHeight > (PHONE.matches ? innerHeight : room) * .3 ? 'static' : '';
      pin.style.top = (PHONE.matches ? $('.shell>.bar')?.offsetHeight || 0 : bar + (under && a.style.position !== 'static' ? h : 0)) + 'px';
    }
  });
  // While the solution slides open or shut, hold the part that was being read in place.
  if (S.keep && performance.now() < S.keep.until) {
    const by = S.keep.row.getBoundingClientRect().top - S.keep.y;
    if (Math.abs(by) > 1) (PHONE.matches ? document.scrollingElement : ws).scrollTop += by;
  }
}
// Reading down the parts brings the stem to the figure that the current part uses, if the stem is too long to show it all.
function syncStem() {
  const q = $('.q'), ws = $('.ws');
  if (!S || !q || PHONE.matches || q.scrollHeight <= q.clientHeight + 4) return;
  const figs = [...q.querySelectorAll('.fgw')], pi = f => +(f.closest('.xfig')?.dataset.pi ?? 0);
  if (!figs.length) return;
  const box = ws.getBoundingClientRect(), end = ws.scrollTop + ws.clientHeight >= ws.scrollHeight - 2;
  const line = end ? box.bottom - 40 : box.top + ws.clientHeight * .35;   // where the student is reading
  let part = -1;
  if (ws.scrollTop > 0) ws.querySelectorAll('.row[data-pi]').forEach(r => { if (r.getBoundingClientRect().top <= line) part = +r.dataset.pi; });
  const k = figs.reduce((a, f, j) => pi(f) <= part ? j : a, -1);
  if (k === S.fig) return;
  S.fig = k;
  q.querySelectorAll('.xfig').forEach(x => x.classList.toggle('on', x.contains(figs[k] || null)));
  const f = figs[k]?.closest('.xfig') || figs[k];
  q.scrollTo({top: f ? Math.max(0, Math.min(f.offsetTop - 16, f.offsetTop + f.offsetHeight - q.clientHeight + 16)) : 0,
    behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'});
}
const press = k => document.querySelectorAll('.opt').forEach(b => b.setAttribute('aria-pressed', b.dataset.k == k));
const got = (q, k) => T().m[q.id]?.[k] ?? 0;
const stepper = (q, k) => `<div class="stepper"><b>Your marks</b><button data-d="-1" data-p="${k}" aria-label="One mark fewer">−</button><span><span id="mk${k}">${got(q, k)}</span> of ${q.parts[k].marks}</span><button data-d="1" data-p="${k}" aria-label="One mark more">+</button></div>`;
function paint(q, k, final) {
  const o = q.opts[k], ok = o?.ok;
  document.querySelectorAll('.opt').forEach((b, j) => {
    if (j == k) b.classList.add(ok ? 'yes' : 'no');
    if (final && q.opts[j].ok) b.classList.add('yes');
    if (final || ok) b.disabled = true;
  });
  if (k == null) { $('#fb').innerHTML = '<div class="fb"><b>You left this blank.</b></div>'; return; }
  $('#fb').innerHTML = `<div class="fb ${ok ? 'ok' : ''}"><b>${ok ? 'Correct' : final ? 'Not correct' : 'Not yet. Try again.'}</b><div class="txt">${html(o.fb)}</div></div>`;
}
function setOpen(on) {
  const b = $('#sol'); if (!b) return;
  const ws = $('.ws'), top = PHONE.matches ? 0 : ws.getBoundingClientRect().top + $('.acts', ws).offsetHeight;
  const row = [...ws.querySelectorAll('.row[data-pi]')].find(r => r.getBoundingClientRect().bottom > top + 24);
  if (row && (PHONE.matches || ws.scrollTop > 0)) S.keep = {row, y: row.getBoundingClientRect().top, until: performance.now() + 450};
  $('.work').classList.toggle('open', on);
  b.textContent = on ? 'Hide solution' : 'Show solution'; b.setAttribute('aria-expanded', on);
  b.classList.toggle('primary', !on);
  fit();
  if (on && PHONE.matches && S.qs[S.i].type === 'mcq') $('.row .sc', ws).scrollIntoView({block: 'nearest'});
}
function answer(k) {
  const q = S.qs[S.i];
  if (S.mode === 'test') { T().a[q.id] = k; save(); press(k); stops(); return; }
  const ok = q.opts[k].ok;
  document.querySelectorAll('.opt').forEach(b => b.classList.remove('no'));
  paint(q, k); typeset($('#fb'));
  D.q[q.id] = {s: ok ? 'right' : isDone(q.id) ? 'right' : 'wrong'}; save(); stops();
}
function finish() {
  const n = S.qs.filter(q => q.type === 'mcq' && T().a[q.id] == null).length;
  if (n && !S.sure) { S.sure = 1; $('#finish').textContent = `${n} MCQ${n > 1 ? 's' : ''} blank. Finish anyway?`; return; }
  T().end = Date.now(); save(); location.hash = to(U, U.sp + '-mark');
}

/* ---------- unit set ---------- */
function setStart() {
  const t = T(), running = t && !t.end, multi = U.set.filter(q => q.level === 'Multistage').length, pane = shell('');
  pane.innerHTML = `<div class="wrap"><h1>${setName()}</h1>
  <p class="lede">${U.setb ? `${U.sp === 'set' ? 'Test A and Test B cover' : 'Test B and Test A cover'} the same skills at the same level with different questions. ` : ''}${mcqs} multiple choice and ${U.set.length - mcqs} written questions, with at least one written question for every skill. ${multi > 1 ? `The last ${['', '', 'two', 'three', 'four'][multi]} combine` : 'The last one combines'} several skills. ${calcWords(U)}</p>
  <div class="modes"><section class="mode"><h2>Practice</h2><p>Get feedback on each question as you go. Open the solution whenever you want it.</p><a class="btn primary" href="${to(U, U.sp + '-practice')}">Start practice</a></section>
  <section class="mode"><h2>Timed test</h2><p>${TEST_MIN} marks in ${TEST_MIN} minutes, with no feedback until the end. Then you mark your written work from the solutions and see which skills to review.</p>
  <button class="primary" id="begin">${running ? 'Restart the test' : 'Start the test'}</button>${running ? `<a class="btn" href="${to(U, U.sp + '-test')}">Continue the test</a>` : t?.end ? `<a class="btn" href="${to(U, U.sp + '-results')}">See your last results</a>` : ''}</section></div></div>`;
}
function results() {
  const t = T(); if (!t?.end) return setStart();
  const by = {}; let sum = 0;
  for (const q of U.set) {
    const g = q.type === 'mcq' ? +!!q.opts[t.a[q.id]]?.ok : q.parts.reduce((s, p, k) => s + got(q, k), 0);
    sum += g;
    for (const n of q.pages) { (by[n] ||= [0, 0])[0] += g; by[n][1] += q.marks; }
  }
  const used = Math.round((t.end - t.start) / 60000), pane = shell('');
  pane.innerHTML = `<div class="wrap"><a class="back" href="${to(U, U.sp)}">← ${setName()}</a><h1>Your test results</h1>
  <p class="score">${sum} of ${TEST_MIN}</p><p class="lede">You took ${used} minute${used === 1 ? '' : 's'}. The table counts each question under every skill it uses, so the marks in it add up to more than ${TEST_MIN}. This is a practice score, not a placement result.</p>
  <table class="res"><tr><th>Skill</th><th>Marks</th><th>Next step</th></tr>${U.pages.map(p => { const [a, b] = by[p.n], low = a / b < .7; return `<tr class="${low ? 'low' : ''}"><td>${p.no}. ${inline(p.title)}</td><td>${a} of ${b}</td><td>${low ? `<a href="${to(U, 'p' + p.n)}">Review this skill</a>` : 'Looks good'}</td></tr>`; }).join('')}</table>
  <div class="nav2"><a class="btn" href="${to(U, U.sp + '-mark')}">Check or change your marks</a></div></div>`;
  typeset(pane);
}

/* ---------- routes and events ---------- */
function route() {
  clearInterval(tick); clearGraphs(); S = null;
  let h = decodeURIComponent(location.hash.slice(1)), title = '';
  // Links from before courses were in the address, such as #u1-p3.
  if (/^u\d+-/.test(h)) return location.replace('#math-10-accelerated/' + h);
  const [c, rest = ''] = h.split('/'), m = rest.match(/^([a-z]\d+)-(p(\d+)(-practice)?|(setb?)(-practice|-test|-mark|-results)?)$/);
  if (c === 'map') { C = null; mapPage(rest); title = 'Course map'; }
  else if (!COURSES[c]) { C = null; home(c === 'taught'); if (c === 'taught') title = 'Course taught'; }
  else if (!m || !COURSES[c].units.includes(m[1])) { C = c; title = COURSES[c].name; course(); }
  else {
    use(c, m[1], m[5]);
    const p = PAGE[+m[3]], name = `Unit ${unitNo(U)}`;
    title = p ? p.title.replace(/\$/g, '') : setName();
    if ((m[3] && !p) || (m[5] && !U.set.length) || (m[5] === 'setb' && !U.setb)) return location.replace('#' + c);
    if (p) {
      const nx = U.pages[p.no], end = nx ? ['Next skill →', to(U, 'p' + nx.n)] : U.set.length ? [`${U.setb ? 'Test A' : `${name} set`} →`, to(U, 'set')] : ['All units →', '#' + c];
      // A skill without a lesson goes straight to its questions.
      if (p.blocks.length && !m[4]) lesson(p.n);
      else { markOpened('p' + p.n); practice(p.qs.map(q => ({...q, calc: p.blocks.length ? undefined : p.calc})), `${p.no}. ${p.title}`, p.blocks.length ? ['Lesson', to(U, 'p' + p.n)] : null, 'practice', end); }
    }
    else if (m[6] === '-practice') markOpened(U.sp), practice(U.set, setName(), null, 'practice', [`Back to ${setName()}`, to(U, U.sp)]);
    else if (m[6] === '-test' && T() && !T().end) markOpened(U.sp), practice(U.set, U.setb ? setName() : `${name} test`, to(U, U.sp), 'test');
    else if (m[6] === '-mark' && T()?.end) practice(U.set, 'Mark your test', to(U, U.sp + '-results'), 'mark');
    else if (m[6] === '-results') results();
    else setStart();
  }
  document.title = (title ? title + ' | ' : '') + 'RIS Math Placement Practice';
  scrollTo(0, 0);
}
addEventListener('hashchange', route);
app.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.id === 'theme') return flip();
  if (b.dataset.step) { step = b.dataset.step; home(location.hash === '#taught'); $(`[data-step="${step}"]`).focus(); return; }
  if (b.closest('.crumbs,.fly')) return pickFly(b);
  if (b.id === 'begin') { D.tests[U.key] = {start: Date.now(), a: {}, m: {}, i: 0}; save(); location.hash = to(U, U.sp + '-test'); return; }
  if (b.id === 'key') return setKey($('#keytext').hidden);
  if (b.id === 'info') { const l = $('#links'); l.hidden = !l.hidden; b.setAttribute('aria-expanded', !l.hidden); fitScreen(); return; }
  if (!S) return;
  const q = S.qs[S.i];
  if (b.dataset.i) show(+b.dataset.i);
  else if (b.dataset.k) answer(+b.dataset.k);
  else if (b.id === 'nx') show(S.i + 1);
  else if (b.id === 'pv') show(S.i - 1);
  else if (b.id === 'sol') setOpen(!$('.work').classList.contains('open'));
  else if (b.id === 'finish' || b.id === 'finish2') finish();
  else if (b.id === 'results') location.hash = to(U, U.sp + '-results');
  else if (b.dataset.rate) { D.q[q.id] = {s: b.dataset.rate}; save(); stops(); b.parentNode.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b)); }
  else if (b.dataset.d) {
    const k = +b.dataset.p, m = T().m[q.id] ||= q.parts.map(() => 0);
    m[k] = Math.max(0, Math.min(q.parts[k].marks, m[k] + +b.dataset.d)); $('#mk' + k).textContent = m[k]; save(); stops();
  }
});
// The key to the mark letters is a small box over the page, closed by a click anywhere else.
function setKey(on) { const k = $('#keytext'); if (k) { k.hidden = !on; $('#key').setAttribute('aria-expanded', on); } }
document.addEventListener('click', e => { if (!e.target.closest('.key')) setKey(false); });
addEventListener('keydown', e => {
  if (e.key === 'Escape') setKey(false);
  if (F && e.key === 'Escape') { const l = F.l; closeFly(); return $(`.crumbs [data-l="${l}"]`).focus(); }
  if (!S || F || e.altKey || e.ctrlKey || e.metaKey) return;
  if (e.key === 'ArrowRight' && S.i < S.qs.length - 1) show(S.i + 1);
  if (e.key === 'ArrowLeft' && S.i) show(S.i - 1);
  if (e.key.toLowerCase() === 'm') setOpen(!$('.work').classList.contains('open'));
});
route();
})();
