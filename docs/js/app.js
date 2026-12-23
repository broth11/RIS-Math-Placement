(() => {
'use strict';
const $ = (s, r = document) => r.querySelector(s), app = $('#app');
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
const U = window.UNITS.u1, PAGE = Object.fromEntries(U.pages.map(p => [p.n, p]));
const TEST_MIN = U.set.reduce((t, q) => t + q.marks, 0);   // one minute a mark

const CLASSES = [
  ['Math 9 Regular'], ['Math 9 Accelerated'], ['Math 10 Regular'],
  ['Math 10 Accelerated', '#math-10-accelerated', 'Based on Math 9 Accelerated'],
  ['AP Precalculus'], ['AP Calculus AB or BC'], ['AP Statistics'],
  ['IB MAI SL'], ['IB MAI HL'], ['IB MAA SL'], ['IB MAA HL']];
const LATER = ['Solving Quadratic, Root and Exponential Equations', 'Function Modeling and Regression', 'Functions and Transformations',
  'Univariate Statistics', 'Probability', 'Triangle Trigonometry', 'Geometry and 3D Trigonometry'];

/* ---------- saved progress: this browser only ---------- */
let D = {};
try { D = JSON.parse(localStorage.getItem('ris-placement')) || {}; } catch (e) {}
D.q ||= {};
const save = () => { try { localStorage.setItem('ris-placement', JSON.stringify(D)); } catch (e) {} };
const isDone = id => D.q[id]?.s === 'right';

/* ---------- text: paragraphs, tables, **bold**, [[figures]], $maths$ ---------- */
const inline = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>')
  .replace(/\[\[nl (.+?)\]\](?!\])/g, (m, a) => numberLine(a));
function html(t, P) {
  return t.split(/\n\s*\n/).filter(b => b.trim()).map(b => {
    b = b.trim();
    let m;
    if ((m = b.match(/^\[\[desmos ([\w-]+)\]\]$/))) return `<div class="fig"><div class="dg" data-g="${m[1]}"><p class="nograph">Loading the Desmos graph…</p></div><div class="cap">${inline(P.graphs[m[1]].cap)}</div></div>`;
    if ((m = b.match(/^\[\[anim ([\w-]+) \| (.+)\]\]$/))) return `<div class="fig"><iframe class="anim" data-a="${m[1]}" title="Animation: ${esc(m[2])}" src="animations/${m[1]}.html?transparent&theme=${theme()}"></iframe><div class="cap">${inline(m[2])}</div></div>`;
    if (/^\[\[nl /.test(b) && /\]\]$/.test(b)) return numberLine(b.slice(5, -2));
    if (b[0] === '|') {
      const rows = b.split('\n').map(r => r.split('¦').map(c => c.replace(/^\||\|$/g, '').trim()));
      return `<table>${rows.map((r, i) => `<tr>${r.map(c => i ? `<td>${inline(c)}</td>` : `<th>${inline(c)}</th>`).join('')}</tr>`).join('')}</table>`;
    }
    if (b.startsWith('- ')) return `<ul>${b.split('\n').map(l => `<li>${inline(l.slice(2))}</li>`).join('')}</ul>`;
    return `<p>${inline(b)}</p>`;
  }).join('');
}
const steps = (L, marks) => `<ol class="steps${marks ? '' : ' plain'}">${L.map(s => `<li class="${s.r ? '' : 'solo'}"><div class="txt">${html(s.w)}</div>${s.r ? `<div class="r">${inline(s.r)}</div>` : ''}${marks ? `<span class="mk">${s.m ? `[${s.m}]` : ''}</span>` : ''}</li>`).join('')}</ol>`;
const typeset = r => {
  renderMathInElement(r, {delimiters: [{left: '$$', right: '$$', display: true}, {left: '$', right: '$', display: false}], throwOnError: false});
  // Keep punctuation on the same line as the math before it.
  r.querySelectorAll('.katex').forEach(k => {
    const n = k.parentNode.nextSibling, m = n && n.nodeType === 3 && !k.closest('.katex-display') && n.data.match(/^[.,;:?!)]+/);
    if (!m || k.parentNode.className) return;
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

const top = () => `<header class="bar"><a class="brand" href="#home">RIS Math Placement Practice</a><span class="draft">Draft</span><span class="sp"></span>${themeBtn()}</header>`;
const count = p => p.qs.filter(q => isDone(q.id)).length;
const prog = p => `<span class="prog">${count(p)} of ${p.qs.length} questions done<i style="--p:${100 * count(p) / p.qs.length}%"></i></span>`;

/* ---------- choosing ---------- */
function home() {
  app.innerHTML = `${top()}<main class="wrap"><h1>Which class do you want to enter?</h1>
  <p class="lede">Pick a class to see the skills its placement test expects. Each skill has a short lesson, then practice questions with full solutions.</p>
  <div class="classes">${CLASSES.map(([n, h, s]) => h ? `<a class="cls" href="${h}"><b>${n}</b><span>${s}</span></a>` : `<div class="cls"><b>${n}</b><span>Coming later</span></div>`).join('')}</div></main>`;
}
function course() {
  const topics = [...new Set(U.pages.map(p => p.topic))], sd = U.set.filter(q => isDone(q.id)).length;
  app.innerHTML = `${top()}<main class="wrap"><a class="back" href="#home">← All classes</a><h1>Entering Math 10 Accelerated</h1>
  <p class="lede">The placement test is based on Math 9 Accelerated. Work through its units in order, because each page builds on earlier ones. If you already know a skill, go straight to its practice.</p>
  <section class="unit"><header><h2>Unit 1: ${U.title}</h2><span class="muted">No calculator</span></header>
  ${topics.map(t => `<div class="topic"><h3>${t}</h3>${U.pages.filter(p => p.topic === t).map(p => `<a class="pg" href="#u1-p${p.n}"><span class="n">${p.n}</span><span><b>${p.title}</b><small>${inline(p.goal)}</small></span>${prog(p)}</a>`).join('')}</div>`).join('')}
  <div class="setcard"><div><b>Unit 1 set</b><br><span class="muted">${U.set.length} new questions covering all 14 pages, as practice or as a timed test. ${sd} done so far.</span></div><a class="btn primary" href="#u1-set">Open the unit set</a></div></section>
  <h2>Later units</h2><ul class="later">${LATER.map((t, i) => `<li>Unit ${i + 2}: ${t}. Coming later.</li>`).join('')}</ul></main>`;
  typeset(app);
}

/* ---------- lesson ---------- */
function lesson(n) {
  const p = PAGE[n], nx = PAGE[n + 1], pv = PAGE[n - 1], m = p.qs.filter(q => q.type === 'mcq').length;
  let ex = 0;
  app.innerHTML = `${top()}<main class="wrap lesson"><a class="back" href="#math-10-accelerated">← Unit 1: ${U.title}</a>
  <h1>${p.n}. ${p.title}</h1><p class="lede">${inline(p.goal)}</p>
  ${p.uses.length ? `<p class="uses"><b>This page uses:</b> ${p.uses.map(u => `<a href="#u1-p${u}">${u}. ${PAGE[u].title}</a>`).join('; ')}</p>` : ''}
  <div class="body">${p.blocks.map(b =>
    b.k === 'text' ? `${b.h ? `<h2>${inline(b.h)}</h2>` : ''}${html(b.t, p)}` :
    b.k === 'trap' ? `<aside class="trap"><h3>${inline(b.h)}</h3>${html(b.t, p)}</aside>` :
    `<section class="ex"><h3>Example ${++ex}: ${inline(b.h)}</h3><div class="stem">${html(b.t, p)}</div>${steps(b.sol)}${b.ans ? `<p class="ans">${inline(b.ans)}</p>` : ''}</section>`).join('')}</div>
  <div class="go"><p><b>Practice this skill</b><br><span class="muted">${m} quick multiple choice questions, then 3 written questions: Basic, On-level and Advanced.</span></p><a class="btn primary" href="#u1-p${n}-practice">Start practice</a></div>
  <nav class="nav2" aria-label="Pages">${pv ? `<a class="btn" href="#u1-p${n - 1}">← ${pv.title}</a>` : '<span></span>'}${nx ? `<a class="btn" href="#u1-p${n + 1}">${nx.title} →</a>` : '<a class="btn" href="#u1-set">Unit 1 set →</a>'}</nav></main>`;
  typeset(app);
  app.querySelectorAll('.dg').forEach(e => {
    // Load each graph only when it is close to the screen.
    const io = new IntersectionObserver(x => { if (x[0].isIntersecting) { io.disconnect(); drawGraph(e, p.graphs[e.dataset.g]); } }, {rootMargin: '400px'});
    io.observe(e);
  });
}

/* ---------- practice screen ---------- */
let S = null, tick = 0;
const T = () => D.test;
// mode: practice (answer, retry, solutions) | test (no feedback) | mark (solutions open, student gives marks)
function practice(qs, name, back, mode, end) {
  S = {qs, i: 0, mode, end, tried: {}};
  if (mode === 'test') S.i = Math.min(T().i || 0, qs.length - 1);
  app.innerHTML = `<div class="prac"><header class="bar"><a class="btn" href="${back}">← <span>Back</span></a><span class="setname">${name}</span><nav class="stops" aria-label="Questions"></nav>${mode === 'test' ? '<span id="clock" role="timer"></span><button class="primary" id="finish">Finish</button>' : ''}${themeBtn()}</header><main class="work"></main></div>`;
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
const pagesOf = q => q.pages || [+q.id.match(/^p(\d+)/)[1]];
function show(i) {
  S.i = i;
  const q = S.qs[i], mc = q.type === 'mcq', mk = S.mode === 'mark', t = S.mode === 'test';
  if (t) { T().i = i; (T().seen ||= {})[q.id] = 1; save(); }
  $('.work').className = 'work' + (mk ? ' open' : '');
  const title = mc ? `Question ${i + 1}` : `${i + 1}. ${q.title}`;
  $('.work').innerHTML = `<section class="q" tabindex="0" aria-label="Question"><div class="meta"><span class="tag">${mc ? q.kind : q.level}</span>${q.marks} mark${q.marks > 1 ? 's' : ''}</div><h1>${inline(title)}</h1><div class="txt">${html(q.stem)}</div>
   ${S.qs[0].pages && !t ? `<p class="links">Uses ${q.pages.map(n => `<a href="#u1-p${n}">${n}. ${PAGE[n].title}</a>`).join('; ')}</p>` : ''}</section>
  <section class="a" aria-label="Your answer">${t ? (mc ? '' : '<div class="acts muted">Write your working on paper. You will mark it at the end.</div>') : mk ? '' : `<div class="acts"><button id="sol" aria-expanded="false">Show solution</button><span class="muted">${mc ? 'Choose an answer.' : 'Work on paper, then check.'}</span></div>`}
   ${mc ? `<div class="opts" role="group" aria-label="Options">${q.opts.map((o, k) => `<button class="opt" data-k="${k}" aria-pressed="false"><span class="l">${'ABCD'[k]}</span><span class="txt">${html(o.t)}</span></button>`).join('')}</div><div aria-live="polite" id="fb"></div>`
     : q.parts.map(p => `<div class="part"><span class="pl">${p.label ? `(${p.label})` : ''}</span><div class="txt">${html(p.text)}</div><span class="pm">[${p.marks}]</span></div>`).join('')}
   <div class="pnav"><button id="pv" ${i ? '' : 'disabled'}>← Previous</button>${i < S.qs.length - 1 ? '<button class="primary" id="nx">Next question →</button>' : S.mode === 'practice' ? `<a class="btn primary" href="${S.end[1]}">${S.end[0]}</a>` : t ? '<button class="primary" id="finish2">Finish the test</button>' : '<button class="primary" id="results">See your results</button>'}</div></section>
  <section class="s" aria-label="Solution">${t ? '' : solution(q, mk)}</section>`;
  if (mc && t && T().a[q.id] != null) press(T().a[q.id]);
  if (mc && mk) { const a = T().a[q.id]; paint(q, a, true); }
  typeset($('.work')); stops();
  $('.q').scrollTop = 0; if (innerWidth <= 900) scrollTo(0, 0);
}
const press = k => document.querySelectorAll('.opt').forEach(b => b.setAttribute('aria-pressed', b.dataset.k == k));
function solution(q, mk) {
  if (q.type === 'mcq') return `<div class="in"><h2>Solution</h2>${steps(q.sol)}<p class="ans">${'ABCD'[q.opts.findIndex(o => o.ok)]}</p></div>`;
  return `<div class="in"><h2>Solution</h2>${q.parts.map((p, k) => `<h3>${p.label ? `Part (${p.label})` : 'Working'}${mk ? stepper(q, k) : ''}</h3>${steps(p.sol, true)}<p class="ans">${inline(p.ans)}</p>`).join('')}
  ${mk ? '' : `<div class="rate"><p>How did it go?</p>${[['right', 'Got it'], ['wrong', 'Not yet']].map(([k, n]) => `<button data-rate="${k}" aria-pressed="${D.q[q.id]?.s === k}">${n}</button>`).join('')}</div>`}</div>`;
}
const got = (q, k) => T().m[q.id]?.[k] ?? 0;
const stepper = (q, k) => `<span class="stepper"><button data-d="-1" data-p="${k}" aria-label="One mark fewer">−</button><span><span id="mk${k}">${got(q, k)}</span> of ${q.parts[k].marks}</span><button data-d="1" data-p="${k}" aria-label="One mark more">+</button></span>`;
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
  $('.work').classList.toggle('open', on);
  const b = $('#sol'); if (!b) return;
  b.textContent = on ? 'Hide solution' : 'Show solution'; b.setAttribute('aria-expanded', on);
  if (on && innerWidth <= 900) $('.s').scrollIntoView();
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
  T().end = Date.now(); save(); location.hash = '#u1-set-mark';
}

/* ---------- unit set ---------- */
const mcqs = U.set.filter(q => q.type === 'mcq').length;
function setStart() {
  const t = T(), running = t && !t.end;
  app.innerHTML = `${top()}<main class="wrap"><a class="back" href="#math-10-accelerated">← Unit 1: ${U.title}</a><h1>Unit 1 set</h1>
  <p class="lede">${mcqs} multiple choice and ${U.set.length - mcqs} written questions, with at least one written question for every page. The last four combine several skills. No calculator.</p>
  <div class="modes"><section class="mode"><h2>Practice</h2><p>Get feedback on each question as you go. Open the solution whenever you want it.</p><a class="btn primary" href="#u1-set-practice">Start practice</a></section>
  <section class="mode"><h2>Timed test</h2><p>${TEST_MIN} marks in ${TEST_MIN} minutes, with no feedback until the end. Then you mark your written work from the solutions and see which pages to review.</p>
  <button class="primary" id="begin">${running ? 'Restart the test' : 'Start the test'}</button>${running ? '<a class="btn" href="#u1-set-test">Continue the test</a>' : t?.end ? '<a class="btn" href="#u1-set-results">See your last results</a>' : ''}</section></div></main>`;
}
function results() {
  const t = T(); if (!t?.end) return setStart();
  const by = {}; let sum = 0;
  for (const q of U.set) {
    const g = q.type === 'mcq' ? +!!q.opts[t.a[q.id]]?.ok : q.parts.reduce((s, p, k) => s + got(q, k), 0);
    sum += g;
    for (const n of q.pages) { (by[n] ||= [0, 0])[0] += g; by[n][1] += q.marks; }
  }
  const used = Math.round((t.end - t.start) / 60000);
  app.innerHTML = `${top()}<main class="wrap"><a class="back" href="#u1-set">← Unit 1 set</a><h1>Your test results</h1>
  <p class="score">${sum} of ${TEST_MIN}</p><p class="lede">You took ${used} minute${used === 1 ? '' : 's'}. The table counts each question under every page it uses, so the marks in it add up to more than ${TEST_MIN}. This is a practice score, not a placement result.</p>
  <table class="res"><tr><th>Page</th><th>Marks</th><th>Next step</th></tr>${U.pages.map(p => { const [a, b] = by[p.n], low = a / b < .7; return `<tr class="${low ? 'low' : ''}"><td>${p.n}. ${p.title}</td><td>${a} of ${b}</td><td>${low ? `<a href="#u1-p${p.n}">Review this page</a>` : 'Looks good'}</td></tr>`; }).join('')}</table>
  <div class="nav2"><a class="btn" href="#u1-set-mark">Check or change your marks</a><a class="btn primary" href="#math-10-accelerated">Back to Unit 1</a></div></main>`;
}

/* ---------- routes and events ---------- */
function route() {
  clearInterval(tick); clearGraphs(); S = null;
  const h = location.hash.slice(1); let m;
  let title = 'RIS Math Placement Practice';
  if (h === 'math-10-accelerated') course();
  else if ((m = h.match(/^u1-p(\d+)(-practice)?$/)) && PAGE[m[1]]) {
    const n = +m[1], p = PAGE[n]; title = p.title;
    m[2] ? practice(p.qs, `${n}. ${p.title}`, `#u1-p${n}`, 'practice', PAGE[n + 1] ? ['Next page →', `#u1-p${n + 1}`] : ['Unit 1 set →', '#u1-set']) : lesson(n);
  } else if (h === 'u1-set') setStart();
  else if (h === 'u1-set-practice') practice(U.set, 'Unit 1 set', '#u1-set', 'practice', ['Back to Unit 1', '#math-10-accelerated']);
  else if (h === 'u1-set-test' && T() && !T().end) practice(U.set, 'Unit 1 test', '#u1-set', 'test');
  else if (h === 'u1-set-mark' && T()?.end) practice(U.set, 'Mark your test', '#u1-set-results', 'mark');
  else if (h === 'u1-set-results') results();
  else if (/^u1-set/.test(h)) setStart();
  else home();
  document.title = title === 'RIS Math Placement Practice' ? title : `${title} | RIS Math Placement Practice`;
  scrollTo(0, 0);
}
addEventListener('hashchange', route);
app.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.id === 'theme') return flip();
  if (b.id === 'begin') { D.test = {start: Date.now(), a: {}, m: {}, i: 0}; save(); location.hash = '#u1-set-test'; return; }
  if (!S) return;
  const q = S.qs[S.i];
  if (b.dataset.i) show(+b.dataset.i);
  else if (b.dataset.k) answer(+b.dataset.k);
  else if (b.id === 'nx') show(S.i + 1);
  else if (b.id === 'pv') show(S.i - 1);
  else if (b.id === 'sol') setOpen(!$('.work').classList.contains('open'));
  else if (b.id === 'finish' || b.id === 'finish2') finish();
  else if (b.id === 'results') location.hash = '#u1-set-results';
  else if (b.dataset.rate) { D.q[q.id] = {s: b.dataset.rate}; save(); stops(); b.parentNode.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b)); }
  else if (b.dataset.d) {
    const k = +b.dataset.p, m = T().m[q.id] ||= q.parts.map(() => 0);
    m[k] = Math.max(0, Math.min(q.parts[k].marks, m[k] + +b.dataset.d)); $('#mk' + k).textContent = m[k]; save(); stops();
  }
});
addEventListener('keydown', e => {
  if (!S || e.altKey || e.ctrlKey || e.metaKey) return;
  if (e.key === 'ArrowRight' && S.i < S.qs.length - 1) show(S.i + 1);
  if (e.key === 'ArrowLeft' && S.i) show(S.i - 1);
});
route();
})();
