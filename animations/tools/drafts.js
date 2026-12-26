/* Helps with draft scripts. From the top of the repository:
   node animations/tools/drafts.js next "<family>" <n>    the next animations of a family that have no script
   node animations/tools/drafts.js page <unit> <n>        one page of the site, such as u1 4, without most of its practice
   node animations/tools/drafts.js check                  checks every draft and writes animations/drafts/README.md */
const fs = require('fs'), path = require('path'), A = path.join(__dirname, '..'), R = path.join(A, '..'), [, , cmd, a, b] = process.argv;
const read = f => fs.readFileSync(f, 'utf8'), plan = JSON.parse(read(A + '/plan.json')), dir = A + '/drafts';
const drafts = fs.readdirSync(dir).filter(f => f.endsWith('.json')).map(f => { try { return {id: f.slice(0, -5), ...JSON.parse(read(`${dir}/${f}`))}; } catch (e) { console.log(`ERROR ${f}: ${e.message}`); process.exitCode = 1; return null; } }).filter(Boolean);
const stop = t => { console.log(t); process.exit(1); };

if (cmd === 'next') {
  const all = plan.animations.filter(x => x.family.toLowerCase() === (a || '').toLowerCase());
  if (!all.length) stop('No family with that name. Families: ' + [...new Set(plan.animations.map(x => x.family))].join('; '));
  if (!plan.ready.includes(all[0].family)) stop(`${all[0].family} is not ready: the teacher has not confirmed its list yet ("ready" in animations/plan.json).`);
  const done = new Set(drafts.map(d => d.plan)), left = all.filter(x => !x.built && x.selected !== false && !done.has(x.plan));
  console.log(`${left.length} left in ${all[0].family}.`); console.log(JSON.stringify(left.slice(0, +b || 5), null, 1));
} else if (cmd === 'page') {
  const src = read(path.join(R, `docs/data/${a}.js`)), p = JSON.parse(src.slice(src.indexOf('={', src.indexOf(`UNITS.${a}`)) + 1 || src.search(/= ?\{\s*"id"/) + 1).trim().replace(/;$/, '')).pages.find(p => p.n === +b); if (!p) stop('No such page.');
  const sol = l => (l || []).filter(x => x.w || x.k).map(x => x.w ? `  ${x.w}${x.r ? `   (${x.r})` : ''}` : `  Check: ${x.k}`).join('\n'), out = [`# ${p.title}`, p.goal];
  for (const x of p.blocks) out.push(`\n## ${x.k === 'ex' ? 'Example: ' : ''}${x.h || ''}\n${x.t || ''}${x.sol ? '\n' + sol(x.sol) + `\n  Answer: ${x.ans}` : ''}`);
  // the "Common mistake" questions, and the Basic written question when the page has no lesson. The rest of the practice is left out.
  for (const q of p.qs) if (q.kind === 'Common mistake') out.push(`\n## Common mistake\n${q.stem}\n${q.opts.map(o => `- ${o.ok ? 'CORRECT ' : ''}${o.t}: ${o.fb}`).join('\n')}\n${sol(q.sol)}`);
    else if (q.level === 'Basic' && !p.blocks.length) out.push(`\n## Written question: ${q.title}\n${q.stem}\n${q.parts.map(x => `${x.text || ''}\n${sol(x.sol)}`).join('\n')}`);
  console.log(out.join('\n'));
} else if (cmd === 'check') {
  const katex = require(path.join(R, 'docs/vendor/katex.js')), SLANG = /\b(plug(s|ged|ging)? (it )?in|put it|insert|works|looks good|cross(es)? at|flip|get rid of|times it|top number|bottom number|move .* over)\b/i;
  let errors = 0, out = '# Draft scripts\n\nWritten by `animations/tools/drafts.js`. Edit the `.json` files, not this page.\n\n' + (drafts.length ? '' : 'No drafts yet.\n');
  for (const d of drafts.sort((x, y) => x.plan - y.plan)) {
    const err = t => { errors++; console.log(`ERROR ${d.id}: ${t}`); }, warn = t => console.log(`look at ${d.id}: ${t}`), p = plan.animations.find(x => x.plan === d.plan);
    const tex = s => { try { katex.renderToString(s); } catch (e) { err(e.message); } }, inline = s => s.split('$').forEach((x, i) => i % 2 && tex(x));
    if (!p) err('"plan" is not a number in plan.json'); for (const k of ['title', 'source', 'mistake', 'check']) if (!d[k]) err(`"${k}" is missing`);
    const S = d.scenes || [], words = S.flatMap(s => s.say || []), n = words.join(' ').split(/\s+/).filter(Boolean).length;
    if (S.at(-1)?.scene !== 'takeaways') err('the last scene must be "takeaways"'); if (!(d.takeaways?.length >= 2 && d.takeaways.length <= 3)) err('two or three takeaways are needed');
    if (n < 100 || n > 340) warn(`${n} spoken words`);
    for (const s of S) {
      if (!s.say?.length) err(`scene "${s.scene}" has no words`); (s.shows || []).forEach(tex);
      if (s.scene !== 'takeaways' && !s.caption) err(`scene "${s.scene}" has no caption`); if (s.caption) { inline(s.caption); if (s.caption.replace(/[$\\{}]/g, '').length > 45) warn(`long caption: ${s.caption}`); if (SLANG.test(s.caption)) warn(`vocabulary: ${s.caption}`); }
      for (const w of s.say || []) { if (/[0-9$=+^\\/<>√×÷²³−–—]|(^|\s)-/.test(w)) err(`write math in words: ${w}`); if (SLANG.test(w)) warn(`vocabulary: ${w}`); if (/\?/.test(w)) warn(`a question, should it be a statement? ${w}`); if (!/[.,?!]$/.test(w)) warn(`no end mark: ${w}`); }
    }
    for (const t of d.takeaways || []) { inline(t); if (t.length > 50) warn(`long takeaway: ${t}`); if (SLANG.test(t)) warn(`vocabulary: ${t}`); }
    out += `## ${d.plan}. ${d.title}\n\nFile: \`${d.id}.json\`. ${n} words, about ${Math.round(n / 2.5 / 5) * 5} seconds. Example from: ${d.source}\n\n- **Key understanding:** ${p?.understanding ?? ''}\n- **Common mistake:** ${d.mistake}\n- **Check:** ${d.check}\n\n`;
    S.forEach((s, i) => { out += `**${i + 1}. ${s.scene}**${s.caption ? `, on screen: ${s.caption}` : ''}\n\n${(s.shows || []).map(x => `$$${x}$$\n\n`).join('')}${s.say?.map(w => `> ${w}`).join('\n>\n')}\n\n`; });
    out += `**Takeaways on screen**\n\n${(d.takeaways || []).map((t, i) => `${i + 1}. ${t}`).join('\n')}\n\n`;
  }
  fs.writeFileSync(dir + '/README.md', out); console.log(`${drafts.length} drafts, ${errors} errors. animations/drafts/README.md is written.`); if (errors) process.exitCode = 1;
} else stop(read(__filename).split('*/')[0]);
