#!/usr/bin/env python3
"""Open every finished solution on the real site, check the layout, and save a picture of each for reading.

    python3 tools/shoot_solutions.py t2 out/          unit t2 (the ids are in tools/build.py)
    python3 tools/shoot_solutions.py t2 out/ all      also the solutions without the teaching parts
    PART=1/4 python3 tools/shoot_solutions.py t2 out/  the first of four equal shares, so that four can run at once

It checks a wide light screen and a phone: no failed maths, nothing wider than its box, the pinned answer in place, the closing
answer uncovered. "Why this works" and the wrong options are opened first. Needs playwright; CHROMIUM can name a browser.
"""
import json, os, sys
from pathlib import Path
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent.parent
COURSE = {"b": "math-10-applied", "c": "taught-math-10-applied", "d": "math-7", "g": "math-8-regular", "e": "math-9-regular", "f": "math-9-accelerated", "r": "math-10-regular", "u": "math-10-accelerated", "t": "ap-precalculus", "a": "ib-maa-hl", "p": "ap-calculus", "s": "ap-statistics", "z": "ib-mai-hl"}
LOOK = r"""async () => {
  const bad = [], ph = innerWidth <= 600, sc = ph ? document.scrollingElement : document.querySelector('.ws');
  const wait = () => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
  document.querySelectorAll('.sc details').forEach(d => { d.open = true; });
  if (document.querySelector('.work .katex-error')) bad.push('maths that does not typeset');
  if (/\$|~(plan|rule|why|check)/.test([...document.querySelectorAll('.sc')].map(e => e.innerText).join(' ').replace(/\$\s*\d/g, ''))) bad.push('raw text shows');
  if (document.documentElement.scrollWidth > innerWidth) bad.push('the page scrolls sideways');
  document.querySelectorAll('.sc .rule,.sc .lab,.sc .txt,.sc .r,.sc details,.sc .phead,.sc .ans').forEach(e => { if (e.clientWidth && e.scrollWidth > e.clientWidth + 2) bad.push('too wide: ' + e.innerText.slice(0, 50).replace(/\s+/g, ' ')); });
  const top = () => (ph ? document.querySelector('.shell>.bar') : document.querySelector('.acts')).getBoundingClientRect().bottom;
  for (let y = 0; y < sc.scrollHeight - sc.clientHeight; y += 140) {
    sc.scrollTop = y; await wait();
    document.querySelectorAll('.flow').forEach(f => {
      const h = f.querySelector('.phead'), H = h.getBoundingClientRect(), F = f.getBoundingClientRect();
      if (H.bottom > f.nextElementSibling.getBoundingClientRect().top + 1) bad.push('the opening answer covers the closing one');
      if (h.classList.contains('pin') && h.style.position !== 'static' && F.top < top() && F.bottom > top() + 260 && H.top < top() - 1) bad.push('the pinned answer is not in view');
    });
  }
  sc.scrollTop = 0;
  return [...new Set(bad)];
}"""

def main(unit, out, everything=False):
    out = Path(out); out.mkdir(parents=True, exist_ok=True)
    data = (ROOT / f"docs/data/{unit}.js").read_text(encoding="utf-8")
    data = json.loads(data[data.index("=", data.index("window.UNITS.")) + 1:].strip().rstrip(";"))
    new = lambda q: any("p" in s for part in q.get("parts", [q]) for s in part["sol"])
    places = [(f"{unit}-p{p['n']}" + ("-practice" if p["blocks"] else ""), p["qs"]) for p in data["pages"]]
    places += [(f"{unit}-{k}-practice", data[k]) for k in ("set", "setb") if data.get(k)]
    todo = [(at, i, q["id"]) for at, qs in places for i, q in enumerate(qs) if everything or new(q)]
    part, of = map(int, os.environ.get("PART", "1/1").split("/"))
    todo = todo[(part - 1) * len(todo) // of:part * len(todo) // of]
    site, bad = (ROOT / "docs/index.html").as_uri(), 0
    with sync_playwright() as pw:
        b = pw.chromium.launch(executable_path=os.environ.get("CHROMIUM"))
        for w, h in ((1440, 900), (390, 800)):
            page = b.new_page(viewport={"width": w, "height": h}); last = None
            page.route("**/*", lambda r: r.continue_() if r.request.url.startswith("file:") else r.abort())
            page.on("pageerror", lambda e: print("page error:", e))
            for at, i, qid in todo:
                if at != last: page.goto(f"{site}#{COURSE[unit[0]]}/{at}"); last = at
                page.click(f'.stop[data-i="{i}"]'); page.click("#sol"); page.wait_for_timeout(200)
                for x in page.evaluate(LOOK): bad += 1; print(f"{qid} at {w}: {x}")
                if w > 600:      # unroll the pane so that one picture holds the whole solution
                    tall = page.evaluate("document.querySelector('.ws').scrollHeight") + 190
                    page.set_viewport_size({"width": w, "height": max(h, tall)}); page.wait_for_timeout(60)
                    page.screenshot(path=str(out / f"{qid}.jpg"), type="jpeg", quality=80)
                    page.set_viewport_size({"width": w, "height": h})
            page.close()
        b.close()
    print(f"{len(todo)} solutions opened, {bad} to look at")
    return bool(bad)

if __name__ == "__main__":
    sys.exit(main(*sys.argv[1:3], everything=sys.argv[3:] == ["all"]))
