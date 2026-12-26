#!/usr/bin/env python3
"""Draw every diagram in content/ and list the ones to look at: a diagram that fails, or a label that is cut off,
on top of another label, or on a line.

    python3 tools/check_figures.py                    all diagrams
    python3 tools/check_figures.py m8r-unit8          one unit
    python3 tools/check_figures.py m8r-unit8 out/     also save pictures, 30 to a sheet, in light and dark

Needs playwright with Chromium (pip install playwright, then playwright install chromium).
Set CHROMIUM to a browser's path to use that one. A small overlap can be fine, so read the list by eye.
"""
import os, re, sys
from pathlib import Path
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent.parent
FIGURE = re.compile(r"\[\[(?!desmos|anim)(?:[^\[\]]|\[[^\[\]]*?[\])]|\([^()\[\]]*\])+\]\](?!\])")

DRAW = r"""F => {
  const g = document.querySelector('.g'), bad = [];
  g.innerHTML = '';
  for (const [id, s] of F) {
    const m = s.match(/^\[\[(\w+) (.+)\]\]$/), c = document.createElement('div');
    let h;
    try { h = m[1] === 'nl' ? numberLine(m[2]) : figure(m[1], m[2]); } catch (e) { h = ''; bad.push([id, 'does not draw: ' + e.message]); }
    c.className = 'cell'; c.dataset.id = id; c.innerHTML = `<b>${id}</b>${h}`; g.append(c);
  }
  for (const c of g.children) {
    const s = c.querySelector('svg'), id = c.dataset.id;
    if (!s) continue;
    if (/NaN|undefined/.test(s.outerHTML)) bad.push([id, 'has a value that is not a number']);
    const S = s.getBoundingClientRect(), T = [...s.querySelectorAll('text:not(.halo)')].map(e => [e, e.getBoundingClientRect()]), P = [];
    T.forEach(([e, r], i) => {
      if (r.left < S.left - 1 || r.right > S.right + 1 || r.top < S.top - 2 || r.bottom > S.bottom + 3) bad.push([id, `"${e.textContent}" is cut off`]);
      for (const [f, q] of T.slice(i + 1))
        if (Math.min(r.right, q.right) - Math.max(r.left, q.left) > 1.5 && Math.min(r.bottom, q.bottom) - Math.max(r.top, q.top) > 5)
          bad.push([id, `"${e.textContent}" overlaps "${f.textContent}"`]);
    });
    s.querySelectorAll('path.fg-c,path.fg-ax,path.fg-k,path.fg-o,path.fg-a,path.fg-w,path.fg-lid,path.fg-sd,path.fg-i,path.fg-d,circle,ellipse').forEach(p => {
      const L = p.getTotalLength(), m = p.getScreenCTM(), n = Math.min(700, L / 3);
      if (L) for (let i = 0; i <= n; i++) { const q = p.getPointAtLength(L * i / n); P.push([q.x * m.a + q.y * m.c + m.e, q.x * m.b + q.y * m.d + m.f]); }
    });
    for (const [e, r] of T)
      if (!e.classList.contains('fg-t') && P.filter(([x, y]) => x > r.left + 2 && x < r.right - 2 && y > r.top + 5 && y < r.bottom - 5).length > 2)
        bad.push([id, `"${e.textContent}" is on a line`]);
  }
  return bad;
}"""

def figures(unit):
    for f in sorted((ROOT / "content").glob("*/*.txt")):
        if unit in ("", f.parent.name):
            for n, line in enumerate(f.read_text(encoding="utf-8").split("\n"), 1):
                for m in FIGURE.finditer(line):
                    yield f"{f.parent.name}/{f.name}:{n}", m[0]

def main():
    todo, out = list(figures(sys.argv[1] if len(sys.argv) > 1 else "")), Path(sys.argv[2]) if len(sys.argv) > 2 else None
    if out: out.mkdir(parents=True, exist_ok=True)
    css, js = ("\n".join((ROOT / "docs" / q).read_text(encoding="utf-8") for q in p.split()) for p in ("vendor/katex.css css/site.css", "js/figures.js"))
    bad = []
    with sync_playwright() as p:
        page = p.chromium.launch(executable_path=os.environ.get("CHROMIUM")).new_page(viewport={"width": 1820, "height": 900})
        for theme in ("light", "dark") if out else ("light",):
            page.set_content(f"""<!doctype html><html data-theme={theme}><style>{css}
                .g{{display:grid;grid-template-columns:repeat(5,360px);gap:4px;background:var(--surface)}}
                .cell{{border:1px solid var(--line);padding:4px}} .cell b{{display:block;font:11px monospace;color:red}}</style><div class=g></div>""")
            page.add_script_tag(content=js)
            for i in range(0, len(todo), 30):
                found = page.evaluate(DRAW, todo[i:i + 30])
                if theme == "light": bad += found
                if out: page.locator(".g").screenshot(path=str(out / f"{theme}-{i // 30 + 1}.png"))
    for where, what in bad: print(where, "", what)
    print(f"{len(todo)} diagrams, {len(bad)} to look at")

main()
