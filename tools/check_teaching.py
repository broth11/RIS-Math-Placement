#!/usr/bin/env python3
"""Checks the teaching parts of the solutions (content/SOLUTIONS.md) and counts how many are written.

    python3 tools/check_teaching.py                        progress, then problems in every finished solution
    python3 tools/check_teaching.py m10r-unit2             one folder: also lists the solutions still to do
    python3 tools/check_teaching.py --against main~5       also lists every change to a question, option, answer or mark since then

A solution counts as finished when it has a ~plan line. This cannot judge the teaching. It finds what is missing, too long,
copied from another question, changed by accident, or a new letter that nothing explains, so that the reading can be about the ideas.
"""
import collections, re, subprocess, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
LIMIT = {"plan": 45, "why": 50, "check": 50, "wrong": 30}      # words, with each piece of maths counted as one
NAMES_A_RULE = re.compile(r"\b(formula|theorem|rule|law|property|identity)\b", re.I)
FIGURE = re.compile(r"\[\[(geo|solid|plot)\b")

RULE = {b[0]: b[1:2] for b in ([c.strip() for c in l.split(" | ")] for l in (ROOT / "content/rules.txt").read_text(encoding="utf-8").splitlines()
                              if "|" in l and l[0] != "#")}

def letters(t):
    """The single letters that the maths of a text uses as names."""
    out = set()
    for m in re.findall(r"\$([^$]*)\$", t):
        m = re.sub(r"\\(text|mathrm|operatorname|mathbb)\{[^}]*\}", " ", m)
        m = re.sub(r"\\begin\{array\}\{[^}]*\}|\\(begin|end)\{[^}]*\}", " ", m)     # column letters of a table are not names
        m = re.sub(r"\\\\\[[0-9.]+(pt|em|ex)\]", " ", m)     # nor is the unit of a row gap
        m = re.sub(r"\\[A-Za-z]+", " ", m)
        out |= set(re.findall(r"[A-Za-z]", m))
    return out

def labelled(t):
    """The letters that stand as labels in the diagrams of a text."""
    out = set()
    for d in re.findall(r"\[\[(.*?)\]\]", t):
        kind, _, items = d.partition(" ")
        for item in d.split("|")[1:]:
            w = item.split()
            if not w: continue
            skip = {"side": 3, "dim": 3, "tag": 3, "pt": 3, "name": 2, "ang": 4, "xl": 1, "yl": 1}.get(w[0], 1 if kind == "solid" else None)
            if skip: out |= {x for x in re.findall(r"(?<![A-Za-z])[A-Za-z](?![A-Za-z])", " ".join(w[skip:]))}
    return out

def unexplained(s):
    """Letters that the working brings in: not in the question, and not explained in words or labelled on a diagram.
    With a figure in the question or solution, a new letter has to be on a diagram of the solution as well."""
    asked, sol = " ".join(s["before"] + s["ask"]), "\n".join(l for _, l in s["sol"])
    had = letters(asked) | labelled(asked) | labelled(s["earlier"]) | letters(s["earlier"]) | {"x", "y", "e", "i", "P"}
    working = [l.split("||")[0] for _, l in s["sol"] if l.startswith(">>") and not re.match(r">>\s*\[\[", l)]
    if not FIGURE.search(asked + sol):      # without a figure, the letters of a rule box on the page explain themselves
        for n, t in lines(s, "rule"): had |= letters(" ".join(RULE[t.split(" | ")[0].strip()]))
    for c in sorted(letters(" ".join(working)) - had):
        name = rf"\${c}(_\{{?\w\}}?)?\$"      # $h$, or $V_2$ for V
        said = re.search(rf"(Let|Call|Name|Write|Mark|Label)\b[^|\n]*{name}|{name} (be|for|is|stand)\b|\b(be|call(ed)? it) {name}", sol)
        shown = c in labelled(sol)
        if FIGURE.search(asked + sol):
            if not shown: yield f"the new letter ${c}$ is not labelled on a diagram in the solution"
            elif not said: yield f"the new letter ${c}$ is not explained in words"
        elif not (said or shown): yield f"the new letter ${c}$ is not explained. Say what it stands for, or label it on a diagram"

def words(t): return len(re.sub(r"\$[^$]*\$", " x ", t).split())
def shape(t): return re.sub(r"\W+", " ", re.sub(r"\$[^$]*\$|\d+", "#", t)).strip().lower()

def solutions(text):
    """Each question part, or MCQ, or worked example of a file, as a dictionary."""
    head, items, cur, q, stem, earlier = "", [], None, None, [], []
    for n, l in enumerate(text.split("\n"), 1):
        if l.startswith("@@"):
            head, cur, q, stem, earlier = l[2:].strip(), None, n, [], []
            kind = head.split(" ")[0]
            if kind in ("mcq", "ex"): cur = new(items, n, kind, head)
            continue
        m = re.match(r"\((\w?)\) \[(\d+)\] ?(.*)", l)
        if m and head.startswith("frq"):
            if cur: earlier += cur["ask"] + [x for _, x in cur["sol"]]
            cur = new(items, n, "frq", f"{head} ({m[1]})"); cur["ask"].append(l)
            cur["before"], cur["earlier"] = list(stem), "\n".join(earlier)
        elif cur is None:
            if head.startswith("frq") and l.strip() and not l.startswith("??"): stem.append(l.strip())
            continue
        elif l.startswith((">>", "#", "!>", "~")): cur["sol"].append((n, l))
        elif l.startswith("= "): cur["ans"] = l[2:].strip()
        elif re.match(r"[*-] .*::", l) and cur["kind"] == "mcq":
            t, fb = l[2:].split("::", 1); fb, _, why = fb.partition(":::")
            cur["opts"].append((l[0], t.strip(), fb.strip(), why.strip())); cur["ask"].append(l.split(":::")[0].strip())
            if l[0] == "*": cur["ans"] = t.strip()
        elif l.strip() and not l.startswith("??"): cur["ask"].append(l.strip())
    return [s for s in items if s["sol"]]

def new(items, n, kind, name):
    items.append({"line": n, "kind": kind, "name": name, "sol": [], "ans": "", "opts": [], "ask": [], "before": [], "earlier": ""})
    return items[-1]

def lines(s, word): return [(n, l[len(word) + 2:].strip()) for n, l in s["sol"] if re.match(rf"~{word}\b", l)]
def done(s): return bool(lines(s, "plan"))

def problems(s):
    skip = {w: t.split(":", 1)[-1].strip() for _, l in lines(s, "skip") for w, t in [(l.split(":")[0], l)]}
    plan, check, why = lines(s, "plan"), lines(s, "check"), lines(s, "why")
    steps = [(i, n, l) for i, (n, l) in enumerate(s["sol"]) if l.startswith(">>") and not re.match(r">>\s*\[\[[^|]*\|.*\]\]\s*(\|\|[^|]*)?$", l)]
    if len(plan) > 1: yield "more than one plan"
    if s["sol"][0][1][:5] != "~plan": yield "the plan is not first"
    if len(check) != 1 and "check" not in skip: yield f"{len(check)} checks. Write one, or '~skip check: reason'"
    if not lines(s, "rule") and "rule" not in skip: yield "no rule. Name one, or '~skip rule: reason'"
    for w, t in skip.items():
        if w not in ("check", "rule", "wrong") or not t: yield f"~skip {w} needs a known part and a reason"
    for word, L in (("plan", plan), ("check", check), ("why", why)):
        for n, t in L:
            if words(t) > LIMIT[word]: yield f"line {n}: {word} has {words(t)} words, limit {LIMIT[word]}"
    for n, t in plan:
        asked = " ".join(s["ask"])
        for a in re.findall(r"\$([^$]+)\$", s["ans"]):
            if len(a) > 1 and f"${a}$" in t and a not in asked: yield f"line {n}: the plan gives the answer ${a}$"
    for i, n, l in steps:
        said = l.split("||")[1] if "||" in l else ""
        after = []
        for _, x in s["sol"][i + 1:]:
            if x.startswith(">>") or x.startswith("#"): break
            after.append(x)
        if not said.strip(): yield f"line {n}: a step with no instruction"
        if NAMES_A_RULE.search(said) and not any(x.startswith("~rule") for x in after): yield f"line {n}: names a rule in words but has no ~rule line"
    yield from unexplained(s)
    if s["kind"] == "mcq" and "wrong" not in skip:
        for mark, t, fb, y in s["opts"]:
            if mark == "-" and not y: yield f"wrong option {t[:40]} has no ':::' text"
            if y and words(y) > LIMIT["wrong"]: yield f"wrong option {t[:40]} has {words(y)} words, limit {LIMIT['wrong']}"
            if y and y.rstrip(".") == fb.rstrip("."): yield f"wrong option {t[:40]} repeats its feedback"

def main(args):
    ref = None
    if "--against" in args: i = args.index("--against"); ref = args[i + 1]; del args[i:i + 2]
    files = [f for f in sorted((ROOT / "content").glob("*/*.txt")) if not args or f.parent.name in args]
    total, bad, said, used = collections.defaultdict(lambda: [0, 0]), 0, collections.defaultdict(list), collections.Counter()
    todo = []
    for f in files:
        text, where = f.read_text(encoding="utf-8"), f"{f.parent.name}/{f.name}"
        for s in solutions(text):
            total[where][1] += 1
            if not done(s):
                todo.append(f"  {where}:{s['line']}  {s['name']}")
                if lines(s, "rule") or lines(s, "check") or any(o[3] for o in s["opts"]): bad += 1; print(f"{where}:{s['line']}  {s['name']}: started, but it has no plan")
                continue
            total[where][0] += 1
            for p in problems(s): bad += 1; print(f"{where}:{s['line']}  {s['name']}: {p}")
            for word in ("plan", "check"):
                for n, t in lines(s, word): said[word, shape(t)].append(f"{where}:{n}")
            for n, t in lines(s, "rule"): used[t.split(" | ")[0]] += 1
        if ref:
            old = subprocess.run(["git", "show", f"{ref}:content/{where}"], cwd=ROOT, capture_output=True, text=True)
            if old.returncode: print(f"{where}: not in {ref}"); continue
            sig = lambda s: (s["name"], tuple(x.strip() for x in s["before"] + s["ask"]), s["ans"])
            A, B = collections.Counter(map(sig, solutions(old.stdout))), collections.Counter(map(sig, solutions(text)))
            for word, D in (("was", A - B), ("now", B - A)):
                for x in D: print(f"{where}  changed question, {word}: {x[0]} | {' '.join(x[1])[:160]} | answer {x[2]}")
    for (word, t), L in said.items():
        if len(L) > 2: bad += 1; print(f"the same {word} is in {len(L)} places, so it is too general: {', '.join(L[:6])}")
    known = [l.split(" | ")[0].strip() for l in (ROOT / "content/rules.txt").read_text(encoding="utf-8").splitlines() if "|" in l and l[0] != "#"]
    if not args and (left := [k for k in known if not used[k]]): print("rules that no solution uses:", ", ".join(left))
    if args and todo: print("still to do:", *todo, sep="\n")
    print()
    by = collections.defaultdict(lambda: [0, 0])
    for w, (a, b) in total.items(): by[w.split("/")[0]][0] += a; by[w.split("/")[0]][1] += b
    for w, (a, b) in by.items(): print(f"{w:12} {a:4} of {b:4}  {'#' * round(20 * a / b)}")
    a, b = (sum(x[i] for x in by.values()) for i in (0, 1))
    print(f"{'all':12} {a:4} of {b:4}, {bad} problem{'s' if bad != 1 else ''}")
    return bool(bad)

if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
