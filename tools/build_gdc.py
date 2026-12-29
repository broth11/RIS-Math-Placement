#!/usr/bin/env python3
"""Calculator screens for the 'Using the Casio fx-CG50' course: writes docs/data/gdc.js.

    python3 tools/build_gdc.py

content/gdc/cards.json   step-by-step guides copied from the fx-CG50 Skill Finder. In a lesson, [[gdc id]] shows one.
content/gdc/base.json    the main menu icons, also from the Skill Finder.
SCREENS below            single screens for questions and solutions. [[lcd name]] shows one.

Every number on a screen is worked out here, never typed, and shown the way the calculator shows it (cg).
To use a real screen from the emulator in place of a drawn one, give the screen or step "img": "path under docs/"."""
import json
from math import exp, floor, log10
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SB = "Math Rad Norm1 d/c Real"
GRAPH_KEYS = ["TRACE", "ZOOM", "V-WIN", "SKETCH", "G-SOLV", "G↔T"]
GSOLV = ["ROOT", "MAX", "MIN", "Y-ICEPT", "INTSECT", "▷"]
INIT = [-6.3, 6.3, -3.1, 3.1]

def cg(x):
    """10 significant figures, no trailing zeros, a true minus sign."""
    if abs(x) < 1e-11: return "0"
    s = f"{x:.{max(0, 9 - floor(log10(abs(x))))}f}"
    return (s.rstrip("0").rstrip(".") if "." in s else s).replace("-", "−")

def root(f, a, b):
    assert f(a) * f(b) < 0
    for _ in range(200):
        m = (a + b) / 2
        a, b = (a, m) if f(a) * f(m) <= 0 else (m, b)
    return (a + b) / 2

def curve(f, win, n=240):
    lo, hi, y0, y1 = win
    pts = []
    for i in range(n + 1):
        x = lo + (hi - lo) * i / n
        y = f(x)
        pts.append([round(x, 4), None if y < y0 - 2 * (y1 - y0) or y > y1 + 2 * (y1 - y0) else round(y, 4)])
    return pts

def graph(fs, win, at=None, fk=GRAPH_KEYS):
    s = {"type": "graph", "curves": [curve(f, win) for f in fs], "win": win, "sb": SB, "fk": fk}
    if at is not None:
        y = fs[0](at)
        assert abs(y - fs[1](at)) < 1e-6
        s |= {"mark": [at, y], "head": "INTSECT", "foot": [f"X={cg(at)}", f"Y={cg(y)}"], "fk": []}
    return s

def window(win, xs, ys, sel=0):
    rows = [["Xmin", cg(win[0])], ["max", cg(win[1])], ["scale", cg(xs)], ["dot", cg((win[1] - win[0]) / 378)], ["Ymin", cg(win[2])], ["max", cg(win[3])], ["scale", cg(ys)]]
    return {"type": "form", "title": "View Window", "rows": rows, "sel": sel, "fk": ["INITIAL", "TRIG", "STANDRD", "V-MEM", "SQUARE", ""], "sb": SB}

def funcs(*items):
    return {"type": "yeq", "items": [[f"Y{i + 1}", items[i] if i < len(items) else ""] for i in range(4)], "sel": len(items), "sb": SB, "fk": ["SELECT", "DELETE", "TYPE", "TOOL", "MODIFY", "DRAW"]}

S, V = {}, {}
# Question 1: e^x = 6 - x
f, g, w = lambda x: exp(x), lambda x: 6 - x, [-3, 7, -3, 9]
V["q1"] = root(lambda x: f(x) - g(x), 0, 3); S["q1"] = graph([f, g], w, V["q1"])
# Question 2: the G-Solv menu after drawing
S["q2"] = graph([lambda x: 0.5 * x * x - 2, lambda x: 1 - 0.5 * x], INIT, fk=GSOLV)
# Question 3: both meeting points of y = x^2 - 20 and y = 2x are off the initial window
f, g = lambda x: x * x - 20, lambda x: 2 * x
S["q3"] = graph([f, g], INIT)
S["q3-wide"] = graph([f, g], [-8, 8, -25, 20], 1 + 21 ** .5)
V["q3"] = [1 - 21 ** .5, 1 + 21 ** .5]
# Basic: 2^x = 9 - 3x
f, g, w = lambda x: 2 ** x, lambda x: 9 - 3 * x, [-3, 6, -4, 12]
V["basic"] = root(lambda x: f(x) - g(x), 0, 4)
S["basic-y"] = funcs("2<sup>X</sup>", "9−3X"); S["basic"] = graph([f, g], w, V["basic"])
# On-level: a ball and a drone, on 0 <= t <= 3
f, g, w = lambda t: 1.5 + 14 * t - 4.9 * t * t, lambda t: 5 + 1.2 * t, [0, 3, -3, 14]
V["ball"] = [root(lambda t: f(t) - g(t), 0, 1.3), root(lambda t: f(t) - g(t), 1.3, 3)]
S["ball-w"] = window(w, 1, 2, 6)
S["ball-1"], S["ball-2"] = (graph([f, g], w, t) for t in V["ball"])
# Advanced: 2^x = x^3
f, g, w = lambda x: 2 ** x, lambda x: x ** 3, [-2, 12, -300, 1400]
V["power"] = [root(lambda x: f(x) - g(x), 1, 2), root(lambda x: f(x) - g(x), 8, 12)]
S["power-0"] = graph([f, g], [-3, 5, -3, 12], V["power"][0]); S["power-w"] = window(w, 1, 200, 6); S["power-2"] = graph([f, g], w, V["power"][1])

# Every screen above was also captured on the emulator (fx-CG Manager PLUS). The capture is what the page shows,
# and the computed screen gives the text for screen readers. With no capture on disk, the drawn screen is shown.
for name, s in S.items():
    if (ROOT / f"docs/img/gdc/{name}.png").exists(): s["img"] = f"img/gdc/{name}.png"

if __name__ == "__main__":
    D = ROOT / "content/gdc"
    cards = {c["id"]: c for c in json.loads((D / "cards.json").read_text(encoding="utf-8"))}
    base = json.loads((D / "base.json").read_text(encoding="utf-8"))
    (ROOT / "docs/data/gdc.js").write_text("window.GDC=" + json.dumps({"cards": cards, "screens": S, **base}, ensure_ascii=False, separators=(",", ":")) + ";\n", encoding="utf-8")
    print(f"gdc.js: {len(cards)} guides, {len(S)} screens"); print(json.dumps(V))
