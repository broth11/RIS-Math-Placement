// The course map (#map). Edit the two lists below to change it. The page draws itself from them.
// Sources: the RIS Math Prerequisites poster (Jan 2026), the HS Program of Studies 2027-2028 and the MS Program of Studies 2026-2027.
(() => {
'use strict';
// id: [column, short name on the map, full name, track, more]
//   track   reg, acc, app (the three levels), ib, ap or el (electives): sets the colour
//   guide   the name in the 2027-2028 Program of Studies, when it differs from the one used here
//   enter   the course page on this site that prepares for it; taught, the page with the skills it teaches
const N = {
  m6:   [0, 'Math 6', 'Math 6', 'reg', {taught: 'taught-math-6'}],
  m7a:  [1, 'Accelerated', 'Math 7 Accelerated', 'acc', {enter: 'math-7', taught: 'taught-math-7-accelerated'}],
  m7r:  [1, 'Regular', 'Math 7 Regular', 'reg', {enter: 'math-7', taught: 'taught-math-7-regular'}],
  m8a:  [2, 'Accelerated', 'Math 8 Accelerated', 'acc', {enter: 'math-8-accelerated', taught: 'taught-math-8-accelerated'}],
  m8r:  [2, 'Regular', 'Math 8 Regular', 'reg', {enter: 'math-8-regular', taught: 'taught-math-8-regular'}],
  m9a:  [3, 'Accelerated', 'Math 9 Accelerated', 'acc', {guide: 'Extended Math 9', enter: 'math-9-accelerated', taught: 'taught-math-9-accelerated'}],
  m9r:  [3, 'Regular', 'Math 9 Regular', 'reg', {guide: 'Math 9', enter: 'math-9-regular', taught: 'taught-math-9-regular'}],
  m9p:  [3, 'Applied', 'Math 9 Applied', 'app', {guide: 'Applied Math 9', enter: 'math-9-applied', taught: 'taught-math-9-applied'}],
  m10a: [4, 'Accelerated', 'Math 10 Accelerated', 'acc', {guide: 'Extended Math 10', enter: 'math-10-accelerated', taught: 'taught-math-10-accelerated'}],
  m10r: [4, 'Regular', 'Math 10 Regular', 'reg', {guide: 'Math 10', enter: 'math-10-regular', taught: 'taught-math-10-regular'}],
  m10p: [4, 'Applied', 'Math 10 Applied', 'app', {guide: 'Applied Math 10', enter: 'math-10-applied'}],
  aahl: [5, 'IB MAA HL', 'IB MAA HL', 'ib', {enter: 'ib-maa-hl', full: 'Analysis and Approaches, Higher Level', len: '2 years'}],
  aihl: [5, 'IB MAI HL', 'IB MAI HL', 'ib', {enter: 'ib-mai-hl', full: 'Applications and Interpretation, Higher Level', len: '2 years'}],
  aasl: [5, 'IB MAA SL', 'IB MAA SL', 'ib', {enter: 'ib-maa-sl', full: 'Analysis and Approaches, Standard Level', len: '2 years'}],
  aisl: [5, 'IB MAI SL', 'IB MAI SL', 'ib', {enter: 'ib-mai-sl', full: 'Applications and Interpretation, Standard Level', len: '2 years'}],
  mvc:  [6, 'Multivariable Calculus', 'Multivariable Calculus', 'el', {len: '1 year'}],
  bc:   [6, 'AP Calculus BC', 'AP Calculus BC', 'ap', {enter: 'ap-calculus', len: '1 year'}],
  ab:   [6, 'AP Calculus AB', 'AP Calculus AB', 'ap', {enter: 'ap-calculus', len: '1 year'}],
  pre:  [6, 'AP Precalculus', 'AP Precalculus', 'ap', {enter: 'ap-precalculus', taught: 'taught-ap-precalculus', len: '1 year'}],
  aps:  [6, 'AP Statistics', 'AP Statistics', 'ap', {enter: 'ap-statistics', len: '1 year'}],
  sds:  [6, 'Statistics & Data Science', 'Statistics & Data Science', 'el', {taught: 'taught-statistics-data-science', len: '1 year', open: 'Open to juniors and seniors who are not in AP Statistics or an IB math course.'}],
  fin:  [6, 'Financial Math', 'Financial Math', 'el', {len: '1 semester', open: 'Open to all juniors and seniors.'}],
};
// [from, to, what you need, kind]   kind: ask = Head of Department approval and a placement test (dashed line);
// far = a true route that is drawn only when one of its courses is chosen, to keep the map readable.
const Y1 = ' in Year 1';
const E = [
  ['m6', 'm7r', ''], ['m6', 'm7a', 'Meet the entrance criteria'],
  ['m7r', 'm8r', ''], ['m7a', 'm8a', 'Keep meeting the criteria'],
  ['m8r', 'm9p', ''], ['m8r', 'm9r', ''], ['m8a', 'm9a', ''],
  ['m9p', 'm10p', 'Passing grade'], ['m9p', 'm10r', 'A', 'ask'],
  ['m9r', 'm10r', 'C- or above'], ['m9r', 'm10a', 'A', 'ask'],
  ['m9a', 'm10a', 'C- or above'], ['m9a', 'm10r', 'Passing grade'], ['m9a', 'aps', 'A', 'far'],
  ['m10a', 'aahl', 'B+ or above'], ['m10a', 'aihl', 'B or above'], ['m10a', 'aasl', 'C or above'], ['m10a', 'aisl', 'Passing grade'],
  ['m10r', 'aihl', 'A', 'ask'], ['m10r', 'aasl', 'A- or above'], ['m10r', 'aisl', 'C- or above'], ['m10p', 'aisl', 'A', 'ask'],
  ['m10a', 'bc', 'B+ or above'], ['m10a', 'ab', 'B- or above'], ['m10a', 'pre', 'D- or above'], ['m10a', 'aps', 'B or above'],
  ['m10r', 'pre', 'C+ or above'], ['m10r', 'aps', 'A'],
  ['m10p', 'sds', 'Open'], ['m10r', 'sds', 'Open', 'far'], ['m10a', 'sds', 'Open', 'far'],
  ['m10p', 'fin', 'Open'], ['m10r', 'fin', 'Open', 'far'], ['m10a', 'fin', 'Open', 'far'],
  ['pre', 'ab', 'C or above'], ['pre', 'bc', 'A'], ['ab', 'bc', 'Passing grade'], ['pre', 'aps', 'B or above'],
  ['bc', 'mvc', 'Complete the course'], ['aahl', 'mvc', 'Complete Year 1', 'far'], ['sds', 'aps', 'A- or above'],
  ...['aahl', 'aihl', 'aasl', 'aisl'].flatMap(k => [[k, 'pre', 'B- or above' + Y1, 'far'], [k, 'aps', 'B or above' + Y1, 'far']]),
];
const COLS = [['Grade 6', [0]], ['Grade 7', [1]], ['Grade 8', [2]], ['Grade 9', [3]], ['Grade 10', [4]], ['Grades 11 and 12', [5, 6]]];
const GROUP = {5: 'IB Diploma courses', 6: 'AP courses and electives'};
const TRACK = {acc: 'Accelerated', reg: 'Regular', app: 'Applied', ib: 'IB', ap: 'AP', el: 'Elective'};

window.courseMap = (box, start, onPick) => {
  const esc = s => String(s).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c])), ids = Object.keys(N);
  let sel = N[start] ? start : null;
  const node = k => `<button class="nd ${N[k][3]}" data-n="${k}" aria-pressed="false"><b>${esc(N[k][1])}</b><small></small></button>`;
  box.innerHTML = `<div class="map"><svg class="wires" aria-hidden="true"></svg>${COLS.map(([h, cs]) => `<section class="mcol${cs.length > 1 ? ' last' : ''}"><h2>${h}</h2><div class="stack">${cs.map(c => `${GROUP[c] ? `<h3>${GROUP[c]}</h3>` : ''}${ids.filter(k => N[k][0] === c).map(node).join('')}`).join('')}</div></section>`).join('')}</div><aside class="about" aria-live="polite"></aside>`;
  const map = box.querySelector('.map'), svg = box.querySelector('svg'), about = box.querySelector('.about'), el = k => map.querySelector(`[data-n="${k}"]`);
  // Every course that can come before (dir 1 to 0) or after (0 to 1) this one, following the lines that are drawn.
  const walk = (k, a, b, seen = new Set()) => { E.forEach(e => { if (e[a] === k && e[3] !== 'far' && !seen.has(e[b])) { seen.add(e[b]); walk(e[b], a, b, seen); } }); return seen; };

  function wires() {
    const o = map.getBoundingClientRect(); svg.setAttribute('viewBox', `0 0 ${o.width} ${o.height}`);
    if (getComputedStyle(svg).display === 'none') return;
    const R = Object.fromEntries(ids.map(k => { const r = el(k).getBoundingClientRect(); return [k, {l: r.left - o.left, r: r.right - o.left, y: r.top - o.top, h: r.height}]; }));
    const back = sel && walk(sel, 1, 0), on = sel && walk(sel, 0, 1);
    const shown = E.filter(e => e[3] !== 'far' || e[0] === sel || e[1] === sel);
    // Lines that share a side of a box are spread along it, in the order of the boxes they go to.
    const slot = (k, side, e) => { const L = shown.filter(x => x[side] === k && (N[x[0]][0] >= 5) === (N[e[0]][0] >= 5)).sort((a, b) => R[a[1 - side]].y - R[b[1 - side]].y); return R[k].y + R[k].h * (L.indexOf(e) + 1) / (L.length + 1); };
    svg.innerHTML = shown.map(e => {
      const [a, b, , kind] = e, y1 = slot(a, 0, e), y2 = slot(b, 1, e), near = a === sel || b === sel;
      const lit = near || (sel && kind !== 'far' && ((back.has(a) && (back.has(b) || b === sel)) || (on.has(b) && (on.has(a) || a === sel))));
      let d;
      if (N[a][0] >= 5) { const x = R[a].r, w = 12 + Math.min(34, Math.abs(y2 - y1) * .09); d = `M${x} ${y1}C${x + w} ${y1} ${x + w} ${y2} ${x + 5} ${y2}`; }
      else { const x1 = R[a].r, x2 = R[b].l - 5, m = (x2 - x1) * .5; d = `M${x1} ${y1}C${x1 + m} ${y1} ${x2 - m} ${y2} ${x2} ${y2}`; }
      return `<path class="${N[a][3]}${kind === 'ask' ? ' ask' : ''}${near ? ' near' : ''}${sel && !lit ? ' dim' : ''}" d="${d}"/><path class="tip ${N[a][3]}${near ? ' near' : ''}${sel && !lit ? ' dim' : ''}" d="${N[a][0] >= 5 ? `M${R[b].r} ${y2}l7 -4v8z` : `M${R[b].l} ${y2}l-7 -4v8z`}"/>`;
    }).join('');
  }
  const need = e => (e[2] || 'No grade is listed') + (e[3] === 'ask' ? ', with approval' : '');
  function pick(k, quiet) {
    sel = k; const back = k ? walk(k, 1, 0) : null, on = k ? walk(k, 0, 1) : null, into = E.filter(e => e[1] === k), out = E.filter(e => e[0] === k);
    ids.forEach(x => {
      const b = el(x), i = into.find(e => e[0] === x), o = out.find(e => e[1] === x);
      b.setAttribute('aria-pressed', x === k);
      b.classList.toggle('dim', !!k && x !== k && !i && !o && !back.has(x) && !on.has(x));
      b.lastElementChild.textContent = i || o ? (i || o)[2].replace(/ or above/, '+').replace(/^([A-D][+-]?)\+/, '$1 or up').replace(' in Year 1', ', Y1') + ((i || o)[3] === 'ask' ? ' + approval' : '') : '';
    });
    const row = (e, s) => `<li><button data-n="${e[s]}"><span>${esc(N[e[s]][2])}</span><b>${esc(need(e))}</b></button></li>`;
    if (!k) about.innerHTML = `<h2>Find your way</h2><p>Choose a course. The map shows how to get there, where it leads, and the grade you need.</p><ul class="mkey">${Object.entries(TRACK).map(([t, n]) => `<li><i class="${t}"></i>${n}</li>`).join('')}<li><i class="line"></i>Usual route</li><li><i class="line ask"></i>Needs approval and a placement test</li></ul>`;
    else {
      const [, , name, t, m] = N[k], asks = into.concat(out).some(e => e[3] === 'ask');
      about.innerHTML = `<button class="shut" data-n="" aria-label="Clear the choice">×</button><p class="trk"><i class="${t}"></i>${TRACK[t]}${m.len ? `, ${m.len}` : ''}</p><h2>${esc(name)}</h2>${m.full ? `<p>${m.full}</p>` : ''}${m.guide ? `<p class="muted">Called ${m.guide} in the 2027–2028 Program of Studies.</p>` : ''}
        <div class="go2">${m.enter ? `<a class="btn primary" href="#${m.enter}">Practice for this class</a>` : ''}${m.taught ? `<a class="btn" href="#${m.taught}">Skills it teaches</a>` : ''}</div>
        ${m.open ? `<h3>To get in</h3><p>${m.open}</p>` : into.length ? `<h3>To get in, from</h3><ul>${into.map(e => row(e, 0)).join('')}</ul>` : ''}
        ${out.length ? `<h3>Where it can lead</h3><ul>${out.map(e => row(e, 1)).join('')}</ul>` : ''}
        ${asks ? '<p class="muted">Approval comes from the Head of Department, who will ask for a placement test.</p>' : ''}`;
    }
    about.insertAdjacentHTML('beforeend', '<p class="src">From the <a href="https://www.rism.ac.th/program-of-studies/">RIS Program of Studies</a> and the department’s prerequisites list. Confirm your choice with your counselor.</p>');
    about.classList.toggle('on', !!k); about.scrollTop = 0; wires(); if (!quiet) onPick(k);
  }
  box.addEventListener('click', e => {
    const b = e.target.closest('[data-n]'); if (!b) { if (e.target.closest('.map') && sel) pick(null); return; }
    const k = b.dataset.n || null, inside = b.closest('.about'), was = sel; pick(!inside && k === sel ? null : k);
    if (inside) (el(k || was)).focus({preventScroll: true});
  });
  box.addEventListener('keydown', e => { if (e.key === 'Escape' && sel) { const s = sel; pick(null); el(s).focus(); } });
  const ro = new ResizeObserver(() => box.isConnected ? wires() : ro.disconnect()); ro.observe(map);
  pick(sel, true);
};
})();
