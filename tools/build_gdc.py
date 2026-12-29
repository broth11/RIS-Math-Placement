#!/usr/bin/env python3
"""Calculator screens for the 'Using the Casio fx-CG50' course: writes docs/data/gdc.js.

    python3 tools/build_gdc.py

content/gdc/cards.json   step-by-step guides copied from the fx-CG50 Skill Finder. In a lesson, [[gdc id]] shows one.
content/gdc/base.json    the main menu icons, also from the Skill Finder.
SCREENS below            single screens for questions and solutions. [[lcd name]] shows one.

Every number on a screen is worked out here, never typed, and shown the way the calculator shows it (cg).
To use a real screen from the emulator in place of a drawn one, give the screen or step "img": "path under docs/"."""
import json
from math import acos, cos, exp, floor, log, log10, pi, radians, sin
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

def graph(fs, win, at=None, fk=GRAPH_KEYS, head="INTSECT"):
    s = {"type": "graph", "curves": [curve(f, win) for f in fs], "win": win, "sb": SB, "fk": fk}
    if at is not None and head != "INTSECT":        # ROOT, MAX or MIN on one graph
        y = 0 if head == "ROOT" else fs[0](at)
        s |= {"mark": [at, y], "head": head, "foot": [f"X={cg(at)}", f"Y={cg(y)}"], "fk": []}
    elif at is not None:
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


# Page 1, zeros
f, w = lambda x: log(x + 3) - 1 if x > -3 else -99, INIT
V["z1"] = root(f, -2, 2); S["z1"] = graph([f], w, V["z1"], head="ROOT")
f = lambda x: 0.2 * x ** 3 - 1.6 * x * x - 0.2 * x + 1.6
S["z3"] = graph([f], INIT); S["z3-wide"] = graph([f], [-4, 10, -18, 12], 8, head="ROOT")
f = lambda x: 2 ** x - x - 4
V["zb"] = [root(f, -5, -3), root(f, 2, 3)]; S["zb-1"], S["zb-2"] = (graph([f], INIT, t, head="ROOT") for t in V["zb"])
f = lambda t: 30 + 8 * t - 4.9 * t * t
V["zo"] = [root(f, -3, 0), root(f, 0, 5)]; S["zo-1"], S["zo-2"] = (graph([f], [-3, 5, -15, 40], t, head="ROOT") for t in V["zo"])
f = lambda t: 8 * t * exp(-0.6 * t) - 2
V["zc"] = [root(f, 0, 1), root(f, 2, 9)]; S["zc-1"], S["zc-2"] = (graph([f], [0, 10, -4, 5], t, head="ROOT") for t in V["zc"])

# Page 2, maximum and minimum points
f = lambda x: -2 * x * x + 17 * x - 20
S["m1"] = graph([f], [0, 9, -6, 20], 4.25, head="MAX")
f = lambda x: x ** 3 - 6 * x * x + 9 * x + 1
S["m3"] = graph([f], [0, 5, -5, 24], 1, head="MAX")
f = lambda x: exp(x) - 4 * x
S["mb"] = graph([f], INIT, log(4), head="MIN")
f = lambda x: 4 * x ** 3 - 100 * x * x + 600 * x
V["mo"] = root(lambda x: 12 * x * x - 200 * x + 600, 1, 6); S["mo"] = graph([f], [0, 10, -250, 1200], V["mo"], head="MAX")
f = lambda x: x ** 4 - 5 * x * x + 2 * x + 3
V["ma"] = [root(lambda x: 4 * x ** 3 - 10 * x + 2, *t) for t in ((-3, -1), (0, 1), (1, 2))]
S["ma-1"], S["ma-3"], S["ma-2"] = (graph([f], [-4, 4, -9, 8], t, head=h) for t, h in zip(V["ma"], ("MIN", "MAX", "MIN")))

# Page 3, x for a given y
def xcal(f, win, x, y):
    assert abs(f(x) - y) < 1e-6
    return graph([f], win, x, head="X-CAL")
f = lambda t: 22 + 68 * 0.93 ** t
V["x1"] = log(28 / 68) / log(0.93); S["x1"] = xcal(f, [0, 40, -15, 100], V["x1"], 50)
f = lambda t: 1.8 + 12 * t - 4.9 * t * t
V["x3"] = [root(lambda t: f(t) - 6, *t) for t in ((0, 1), (1.3, 3))]; S["x3-1"], S["x3-2"] = (xcal(f, [0, 3, -2, 11], t, 6) for t in V["x3"])
f = lambda x: 0.3 * x ** 3 + x
V["xb"] = root(lambda x: f(x) - 2, 0, 3); S["xb"] = xcal(f, INIT, V["xb"], 2)
f = lambda t: 850 * 1.042 ** t
V["xo"] = log(1500 / 850) / log(1.042); S["xo"] = xcal(f, [0, 25, -400, 2400], V["xo"], 1500)
f = lambda t: 4 + 2.5 * cos(0.5 * t)
a = 2 * acos(0.48); V["xa"] = [a, 4 * pi - a, 4 * pi + a, 8 * pi - a]
for i, t in enumerate(V["xa"], 1): S[f"xa-{i}"] = xcal(f, [0, 24, -2, 8], t, 5.2)

# Page 5, trig equations in an interval
one = lambda x: 1
S["t1"] = graph([lambda x: 2 * cos(3 * x), one], [0, pi, -3, 3])
DEG = SB.replace("Rad", "Deg")
S["t3-rad"] = graph([sin], [0, 360, -2, 2]); S["t3-deg"] = graph([lambda x: sin(radians(x))], [0, 360, -2, 2]) | {"sb": DEG}
S["tb-1"], S["tb-2"] = (graph([lambda x: 4 * cos(x), one], [0, 2 * pi, -5, 5], t) for t in (acos(0.25), 2 * pi - acos(0.25)))
f, g = lambda x: sin(2 * x), lambda x: 0.3 * x
V["ta"] = root(lambda x: f(x) - g(x), 1, 2); S["ta-1"], S["ta-2"], S["ta-3"] = (graph([f, g], [-pi, pi, -1.5, 1.5], t) for t in (-V["ta"], 0, V["ta"]))
f, g = lambda t: 12 - 10 * cos(radians(30 * t)), lambda t: 18
V["to"] = [root(lambda t: f(t) - 18, *t) for t in ((0, 6), (6, 12))]; S["to-1"], S["to-2"] = (graph([f, g], [0, 12, -4, 25], t) | {"sb": DEG} for t in V["to"])

# Page 6, inequalities from a graph
S["i1"] = graph([lambda x: x * x - 3, lambda x: 2 * x], [-4, 5, -6, 10])
f, g = lambda x: log(x) if x > 0 else -99, lambda x: 2 - x
V["i3"] = root(lambda x: f(x) - g(x), 1, 2); S["i3"] = graph([f, g], [-1, 6, -4, 4], V["i3"])
f, g = lambda x: 2 ** x, lambda x: 5 - x
V["ib"] = root(lambda x: f(x) - g(x), 1, 2); S["ib"] = graph([f, g], [-3, 6, -3, 8], V["ib"])
f, g = lambda t: 2000 * 1.05 ** t, lambda t: 2600 + 60 * t
V["io"] = root(lambda t: f(t) - g(t), 5, 15); S["io"] = graph([f, g], [0, 15, -900, 4500], V["io"])
f, g = lambda x: 2 / (x - 1) if abs(x - 1) > 1e-9 else 1e9, lambda x: x
S["ia-1"], S["ia-2"] = (graph([f, g], [-4, 5, -5, 6], t) for t in (-1, 2))

# Where docs/img/gdc/ has a capture of a screen from the emulator (fx-CG Manager PLUS), the page shows the capture and
# the computed screen gives the text for screen readers. With no capture on disk, the drawn screen is shown.
for name, s in S.items():
    if (ROOT / f"docs/img/gdc/{name}.png").exists(): s["img"] = f"img/gdc/{name}.png"

if __name__ == "__main__":
    D = ROOT / "content/gdc"
    cards = {c["id"]: c for c in json.loads((D / "cards.json").read_text(encoding="utf-8"))}
    # A step names its capture in "cap". The page shows the capture if it is on disk, and then needs no curve points.
    for c in cards.values():
        for s in {id(s): s for w in c.get("methods") or [c] for s in w["steps"]}.values():
            n = s.pop("cap", None)
            if n and (ROOT / f"docs/img/gdc/{n}.png").exists(): s["img"] = f"img/gdc/{n}.png"
        if c.get("methods"): c["steps"] = []
    need = [n for n in S if "img" not in S[n]]
    for c in cards.values():
        for i, w in enumerate(c["methods"], 1): need += [f"{c['id']}, way {i}, step {j}" for j, s in enumerate(w["steps"], 1) if "img" not in s]
    (D / "needs-capture.txt").write_text("Drawn screens that still need a real capture from the emulator. Written by tools/build_gdc.py.\n" + "\n".join(need) + "\n", encoding="utf-8")
    for s in [s for c in cards.values() for w in c["methods"] for s in w["steps"]]:
        if s.get("img") and "curves" in s["s"]: s["s"]["curves"] = []
    base = json.loads((D / "base.json").read_text(encoding="utf-8"))
    (ROOT / "docs/data/gdc.js").write_text("window.GDC=" + json.dumps({"cards": cards, "screens": S, **base}, ensure_ascii=False, separators=(",", ":")) + ";\n", encoding="utf-8")
    print(f"gdc.js: {len(cards)} guides, {len(S)} screens"); print(json.dumps(V))
