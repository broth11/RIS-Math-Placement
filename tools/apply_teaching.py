#!/usr/bin/env python3
"""Writes rewritten solutions into a content file without touching the questions.

    python3 tools/apply_teaching.py content/m10r-unit2/pages.txt patch.txt

A patch is a list of blocks. '== p3-m2' is the second multiple choice question of page 3, '== p3-f1b' part (b) of
the first written question, and '== m4' or '== f2a' the same in a unit set file. Under it:
  W: text    'what this wrong option shows', one line for each wrong option, in the order of the file
  @1         the first diagram step of the old solution, copied as it is (@2 the second, and so on)
  @-1        drops that diagram on purpose, because a redrawn one replaces it
  anything else is a solution line, and together they replace the old solution.
"""
import re, sys
from pathlib import Path

SOL = (">>", "#", "!>", "~")

def index(lines):
    """Key of every solution -> line numbers of its solution lines, and of its wrong options."""
    out, page, count, key, head = {}, "", {}, None, ""
    for i, l in enumerate(lines):
        if l.startswith("@@"):
            kind = l[2:].split(" ")[0]
            key, head = None, kind
            if kind == "page": page, count = f"p{l[7:].split('|')[0].strip()}-", {}
            elif kind in ("mcq", "frq"):
                count[kind] = count.get(kind, 0) + 1
                q = f"{page}{kind[0]}{count[kind]}"
                if kind == "mcq": key = q; out[key] = {"sol": [], "wrong": []}
            continue
        m = re.match(r"\((\w?)\) \[\d+\]", l)
        if m and head == "frq": key = q + m[1]; out[key] = {"sol": [], "wrong": []}
        elif key is None: continue
        elif l.startswith(SOL): out[key]["sol"].append(i)
        elif head == "mcq" and re.match(r"- .*::", l): out[key]["wrong"].append(i)
    return out

def patches(text):
    out, cur = {}, None
    for l in text.split("\n"):
        if l.startswith("== "):
            cur = l[3:].strip()
            if cur in out: sys.exit(f"{cur} appears twice in the patch")
            out[cur] = {"sol": [], "wrong": []}
        elif cur and l.startswith("W: "): out[cur]["wrong"].append(l[3:].strip())
        elif cur and l.strip(): out[cur]["sol"].append(l.rstrip())
    return out

def main(target, patch):
    path = Path(target)
    lines = path.read_text(encoding="utf-8").split("\n")
    where, new = index(lines), patches(Path(patch).read_text(encoding="utf-8"))
    edits = []
    for key, p in new.items():
        if key not in where: sys.exit(f"no solution {key} in {target}")
        w = where[key]
        at = w["sol"]
        if at != list(range(at[0], at[0] + len(at))): sys.exit(f"{key}: the old solution lines are not together")
        drawings = [lines[i] for i in at if lines[i].startswith(">> [[")]
        body, used = [], set()
        for l in p["sol"]:
            m = re.fullmatch(r"@(-?)(\d+)", l)
            if m:
                used.add(int(m[2]))
                if not m[1]: body.append(drawings[int(m[2]) - 1])
            else: body.append(l)
        if len(used) != len(drawings): sys.exit(f"{key}: has {len(drawings)} diagrams, the patch keeps {len(used)}")
        if p["wrong"]:
            if len(p["wrong"]) != len(w["wrong"]): sys.exit(f"{key}: {len(w['wrong'])} wrong options, {len(p['wrong'])} W: lines")
            for i, t in zip(w["wrong"], p["wrong"]): lines[i] = lines[i].split(" ::: ")[0] + " ::: " + t
        edits.append((at[0], at[-1] + 1, body))
    for a, b, body in sorted(edits, reverse=True): lines[a:b] = body
    path.write_text("\n".join(lines), encoding="utf-8")
    print(f"{len(new)} solutions written to {target}")

if __name__ == "__main__":
    main(*sys.argv[1:])
