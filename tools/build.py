#!/usr/bin/env python3
"""Turn the text files in content/ into docs/data/*.js. Run: python3 tools/build.py
The format is described in content/README.md. The build stops on any broken rule."""
import json, random, re, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
errors = []
# id used in links and saved progress: (folder in content/, number shown, title)
UNITS = {
    # Unit 0: skills to have ready, shared by the IB, AP and Math 10 Accelerated courses (docs/js/app.js picks each course's pages).
    "z0": ("unit0", 0, "Accuracy, Calculator Use and Notation"),
    "u1": ("unit1", 1, "Solving Equations and Inequalities"),
    "u2": ("unit2", 2, "Solving Quadratic, Root and Exponential Equations"),
    "u3": ("unit3", 3, "Function Modeling and Regression"),
    "u4": ("unit4", 4, "Functions and Transformations"),
    "u5": ("unit5", 5, "Univariate Statistics"),
    "u6": ("unit6", 6, "Probability"),
    "u7": ("unit7", 7, "Triangle Trigonometry"),
    "u8": ("unit8", 8, "Geometry and 3D Trigonometry"),
    "r1": ("m9r-unit1", 1, "Linear Equations and Inequalities"),
    "r2": ("m9r-unit2", 2, "Linear Functions"),
    "r3": ("m9r-unit3", 3, "Systems of Equations and Inequalities"),
    "r4": ("m9r-unit4", 4, "Polynomials and Factoring"),
    "r5": ("m9r-unit5", 5, "Quadratic Equations"),
    "r6": ("m9r-unit6", 6, "Quadratic Functions"),
    "r7": ("m9r-unit7", 7, "Calculator Graphs, Regression and Piecewise Functions"),
    "r8": ("m9r-unit8", 8, "Univariate Statistics"),
    "r9": ("m9r-unit9", 9, "Probability"),
    "r10": ("m9r-unit10", 10, "Right Angle Trigonometry"),
    # Math 9 Applied (b): stay-on-level practice for students entering Math 10 Applied. Units follow the K-10 skills list.
    "b1": ("m9p-unit1", 1, "Linear Equations"),
    "b2": ("m9p-unit2", 2, "Linear Inequalities"),
    "b3": ("m9p-unit3", 3, "Graphing Linear Functions"),
    "b4": ("m9p-unit4", 4, "Linear Models, Sequences and Piecewise Functions"),
    "b5": ("m9p-unit5", 5, "Geometry and Parallel Lines"),
    "b6": ("m9p-unit6", 6, "Systems of Equations and Inequalities"),
    "b7": ("m9p-unit7", 7, "Polynomials and Factoring"),
    "b8": ("m9p-unit8", 8, "Quadratic Equations"),
    "b9": ("m9p-unit9", 9, "Probability"),
    "b10": ("m9p-unit10", 10, "Statistics"),
    # Math 8 Regular (e) and Math 8 Accelerated (f): practice for students entering Math 9.
    "e1": ("m8r-unit1", 1, "Equations"),
    "e2": ("m8r-unit2", 2, "Transformations"),
    "e3": ("m8r-unit3", 3, "Angles and Triangles"),
    "e4": ("m8r-unit4", 4, "Graphing and Writing Linear Equations"),
    "e5": ("m8r-unit5", 5, "Systems of Linear Equations"),
    "e6": ("m8r-unit6", 6, "Functions"),
    "e7": ("m8r-unit7", 7, "Real Numbers and the Pythagorean Theorem"),
    "e8": ("m8r-unit8", 8, "Volume and Similar Solids"),
    "e9": ("m8r-unit9", 9, "Data Analysis and Displays"),
    "e10": ("m8r-unit10", 10, "Exponents and Scientific Notation"),
    "f1": ("m8a-unit1", 1, "Solving Linear Equations"),
    "f2": ("m8a-unit2", 2, "Graphing and Writing Linear Equations"),
    "f3": ("m8a-unit3", 3, "Solving Linear Inequalities"),
    "f4": ("m8a-unit4", 4, "Systems of Linear Equations"),
    "f5": ("m8a-unit5", 5, "Linear Functions"),
    "f6": ("m8a-unit6", 6, "Exponential Equations and Functions"),
    "f7": ("m8a-unit7", 7, "Polynomial Equations and Factoring"),
    "f8": ("m8a-unit8", 8, "Graphing Quadratic Functions"),
    "f9": ("m8a-unit9", 9, "Solving Quadratic Equations"),
    "f10": ("m8a-unit10", 10, "Square Root Functions and Geometry"),
    "f11": ("m8a-unit11", 11, "Rational Equations and Functions"),
    # Grade 7 (g): practice for students entering Math 8; both Math 8 entry courses share these units.
    "g1": ("m7-unit1", 1, "Integers"),
    "g2": ("m7-unit2", 2, "Rational Numbers"),
    "g3": ("m7-unit3", 3, "Expressions and Equations"),
    "g4": ("m7-unit4", 4, "Inequalities"),
    "g5": ("m7-unit5", 5, "Ratios and Proportions"),
    "g6": ("m7-unit6", 6, "Percents"),
    "g7": ("m7-unit7", 7, "Angles and Scale Drawings"),
    "g8": ("m7-unit8", 8, "Circles and Area"),
    "g9": ("m7-unit9", 9, "Surface Area and Volume"),
    "g10": ("m7-unit10", 10, "Probability and Statistics"),
    # Grade 6 (d): practice for students entering Math 7.
    "d1": ("m6-unit1", 1, "Numerical Expressions and Factors"),
    "d2": ("m6-unit2", 2, "Fractions and Decimals"),
    "d3": ("m6-unit3", 3, "Algebraic Expressions and Properties"),
    "d4": ("m6-unit4", 4, "Areas of Polygons"),
    "d5": ("m6-unit5", 5, "Ratios and Rates"),
    "d6": ("m6-unit6", 6, "Integers and the Coordinate Plane"),
    "d7": ("m6-unit7", 7, "Equations and Inequalities"),
    "d8": ("m6-unit8", 8, "Surface Area and Volume"),
    "d9": ("m6-unit9", 9, "Statistical Measures"),
    "d10": ("m6-unit10", 10, "Data Displays"),
    "t1": ("m10r-unit1", 1, "Polynomial Functions"),
    "t2": ("m10r-unit2", 2, "Rational Exponents and Radical Functions"),
    "t3": ("m10r-unit3", 3, "Rational Functions"),
    "t4": ("m10r-unit4", 4, "Right Angle Trigonometry"),
    "t5": ("m10r-unit5", 5, "Exponential and Logarithmic Functions"),
    "t6": ("m10r-unit6", 6, "Non-Right Triangle Trigonometry"),
    "t7": ("m10r-unit7", 7, "Circular Functions"),
    "t8": ("m10r-unit8", 8, "Sets, Venn Diagrams and Probability"),
    "a1": ("m10a-unit1", 1, "Quadratics and Complex Numbers"),
    "a2": ("m10a-unit2", 2, "Polynomials"),
    "a3": ("m10a-unit3", 3, "Counting Techniques and Probability Distributions"),
    "a4": ("m10a-unit4", 4, "Exponential and Logarithmic Functions"),
    "a5": ("m10a-unit5", 5, "Rational Functions"),
    "a6": ("m10a-unit6", 6, "Trigonometry"),
    # AP Precalculus (p): practice for students entering AP Calculus.
    "p1": ("apc-unit1", 1, "Polynomial and Rational Functions"),
    "p2": ("apc-unit2", 2, "Exponential and Logarithmic Functions"),
    "p3": ("apc-unit3", 3, "Trigonometric and Polar Functions"),
    "p4": ("apc-unit4", 4, "More Topics on the Placement Test"),
    # AP Statistics (s): the Statistics & Data Science course, which follows Math Medic's Intro to Statistics, Units 1 to 6.
    "s4": ("aps-unit4", 4, "Exploring Data for Two Variables"),
    "s1": ("aps-unit1", 1, "Collecting Data"),
    "s2": ("aps-unit2", 2, "Visualizing Data for One Variable"),
    "s5": ("aps-unit5", 5, "Understanding Probability"),
    "s6": ("aps-unit6", 6, "Analyzing Random Variables"),
    "s3": ("aps-unit3", 3, "Analyzing Data for One Variable"),
    # Using the Casio fx-CG50 (c): one unit for each menu or use of the calculator. "@@plan" pages are listed but not written yet.
    "c1": ("casio-unit1", 1, "Getting Started"),
    "c2": ("casio-unit2", 2, "Run-Matrix: Calculations"),
    "c3": ("casio-unit3", 3, "Equation: Solving Equations"),
    "c4": ("casio-unit4", 4, "Graph: Drawing Functions"),
    "c5": ("casio-unit5", 5, "Graph: Solving with G-Solv"),
    "c6": ("casio-unit6", 6, "Table and Recursion"),
    "c7": ("casio-unit7", 7, "Financial: Compound Interest and Loans"),
    "c8": ("casio-unit8", 8, "Statistics: One Variable"),
    "c9": ("casio-unit9", 9, "Statistics: Two Variables"),
    "c10": ("casio-unit10", 10, "Statistics: Distributions"),
    "c11": ("casio-unit11", 11, "Statistics: Tests and Intervals"),
    "c12": ("casio-unit12", 12, "Calculus"),
    "c13": ("casio-unit13", 13, "Matrices and Complex Numbers"),
    "c14": ("casio-unit14", 14, "Choosing the Right Menu"),
}

def err(where, msg):
    errors.append(f"{where}: {msg}")

def unrounded(w):
    """End the maths before a bracketed unrounded value, so that a narrow screen can start a new line there."""
    def cut(m):
        bits, depth = [""], 0
        for b in re.split(r"( \\; (?=\())", m[1]):
            if b == r" \; " and depth == 0: bits.append("")
            else:
                bits[-1] += b
                depth += len(re.findall(r"(?<!\\)\{|\\left", b)) - len(re.findall(r"(?<!\\)\}|\\right", b))
        return " ".join(f"${b}$" for b in bits)
    return re.sub(r"(?<!\$)\$([^$]+)\$(?!\$)", cut, w)

def step(line, where, marked):
    """'>> working || reason || code', '# Method 1: name' or '!> note'. Codes (M1, A1, R1, AG) are for FRQs only."""
    if line.startswith("#"):
        return {"h": line[1:].strip()}
    if line.startswith("!>"):
        return {"n": line[2:].strip()}
    m = re.fullmatch(r">>\s*(\[\[.+\]\])\s*(?:\|\|(.*))?", line)      # a diagram in the solution, with a caption if wanted
    if m and "||" not in (m[2] or ""):                              # a diagram that earns a mark is an ordinary line
        return {"f": m[1], "c": (m[2] or "").strip()}
    bits = [b.strip() for b in line[2:].split("||")]
    out = {"w": unrounded(bits[0]), "r": bits[1] if len(bits) > 1 else ""}
    if marked:
        out["m"] = bits[2] if len(bits) > 2 else ""
        if not re.fullmatch(r"([MAR]\d)*|AG", out["m"]): err(where, f"unknown mark code {out['m']!r}")
    if out["r"].rstrip(".").lower() in THIN: err(where, f"the reason {out['r']!r} does not say what was done")
    return out

# The teaching parts of a solution (content/SOLUTIONS.md). '~rule' and '~why' belong to the '>>' line above them.
RULES, OWN = None, {}      # OWN: the steps that have their own '~why', kept here so that their ids are never reused
def rules():
    """content/rules.txt: 'Name | formula | why' on each line, so that a rule looks the same wherever it is used."""
    global RULES
    if RULES is None:
        RULES = {}
        for l in (ROOT / "content/rules.txt").read_text(encoding="utf-8").splitlines():
            if "|" not in l or l.startswith("#"): continue
            bits = [b.strip() for b in l.split(" | ")]
            if len(bits) != 3: err("rules.txt", f"{bits[0]}: write 'Name | formula | why'"); continue
            if bits[0] in RULES: err("rules.txt", f"{bits[0]} appears twice")
            RULES[bits[0]] = bits[1:]
    return RULES

def teach(line, sol, where):
    word, _, rest = line[1:].partition(" ")
    rest, last = rest.strip(), next((s for s in reversed(sol) if "w" in s), None)
    if word == "plan": sol.append({"p": rest})
    elif word == "chain":
        if not (sol and "p" in sol[-1]): err(where, "~chain goes under ~plan")
        else: sol[-1]["chain"] = [b.strip() for b in rest.split(" > ")]
    elif word == "check": sol.append({"k": rest})
    elif word == "skip": pass      # '~skip check: reason' is for tools/check_teaching.py. Students never see it.
    elif word in ("rule", "why") and last is None: err(where, f"~{word} needs a >> line above it")
    elif word == "rule":
        name, _, here = [b.strip() for b in rest.partition(" | ")]
        if name not in rules(): err(where, f"the rule {name!r} is not in content/rules.txt")
        else:
            formula, why = rules()[name]
            last.setdefault("rules", []).append([name, formula, here])
            if id(last) not in OWN and why not in last.get("y", ""): last["y"] = f"{last.get('y', '')}\n{why}".strip()
    elif word == "why": last["y"] = rest; OWN[id(last)] = last
    else: err(where, f"unknown line ~{word}")
    if not rest: err(where, f"~{word} is empty")

SOLUTION = (">>", "#", "!>", "~")
def add(line, sol, where, marked):
    if line[0] == "~": teach(line, sol, where)
    else: sol.append(step(line, where, marked))

# Reasons that name no step. content/SOLUTIONS.md says what to write instead.
THIN = {"solve", "simplify", "evaluate", "calculate", "substitute", "use the formula", "rearrange", "expand",
        "factor", "either method works", "use a calculator", "read both coordinates", "collect terms", "divide", "combine"}

def methods(sol):
    """The complete solutions in a list of steps: what comes before the first method, one method, then '# Then'."""
    before, ways, after, now = [], [], [], None
    for s in sol:
        if "h" in s:
            if s["h"] == "Then": now = after
            else: ways.append([]); now = ways[-1]
        elif "w" in s: (before if now is None else now).append(s)
    return [before + w + after for w in ways or [[]]]

def worth(steps):
    return sum(int(d) for s in steps for d in re.findall(r"\d", s["m"]))

BANK = None
def bank():
    """Questions that Math 8 Regular and Accelerated share: content/m8-shared/*.txt, grouped under '@@bank key'."""
    global BANK
    if BANK is None:
        BANK, key = {}, None
        for f in sorted((ROOT / "content/m8-shared").glob("*.txt")):
            for head, body in split(f):
                if head.startswith("bank "):
                    key = head[5:].strip()
                    if key in BANK: err(f.name, f"bank {key} appears twice")
                    BANK[key] = []
                else: BANK[key].append((head, body))
    return BANK

def parse(path):
    """The blocks of a file, with each '@@shared key' replaced by the questions of that bank.
    In set.txt the line is '@@shared pages | key', and the pages go in front of each question."""
    out = []
    for head, body in split(path):
        if head.startswith("take "):
            out += taken(head[5:], path); continue
        if not head.startswith("shared "):
            out.append((head, body)); continue
        pages_, _, key = head[7:].rpartition("|")
        key = key.strip()
        if key not in bank(): err(path.parent.name, f"no shared bank {key}"); continue
        for h, b in bank()[key]:
            kind, _, rest = h.partition(" ")
            out.append((f"{kind} {pages_.strip()} | {rest}" if pages_ else h, b))
    return out

def taken(line, path):
    """'@@take m10a-unit4 3: m1 f2 f3=Advanced' brings questions of another unit's page 3 to this page: its first MCQ, second FRQ
    and third FRQ, the last under another level. In a test, '@@take 2,3 | m10a-unit4 a: m3 f1' takes them from a (Test A) or b (Test B).
    The question stays in one place, so editing it there changes it here too."""
    uses, _, line = line.rpartition("|")
    m = re.fullmatch(r"\s*([\w-]+) (\w+): (.+)", line)
    if not m: err(path.parent.name, f"cannot read @@take {line}"); return []
    folder, place, picks = m.groups()
    file = ROOT / f"content/{folder}" / {"a": "set.txt", "b": "setb.txt"}.get(place, "pages.txt")
    found, on = {}, place in "ab"
    for head, body in parse(file):
        kind, _, rest = head.partition(" ")
        if kind == "page": on = rest.split("|")[0].strip() == place
        elif on and kind in ("mcq", "frq"):
            if place in "ab": rest = rest.partition("|")[2].strip()
            found[f"{kind[0]}{sum(k[0] == kind[0] for k in found) + 1}"] = (kind, rest, body)
    out = []
    for pick in picks.split():
        name, _, level = pick.partition("=")
        if name not in found: err(path.parent.name, f"@@take {line}: no question {name}"); continue
        kind, rest, body = found[name]
        if level: rest = f"{level} | {rest.partition('|')[2].strip()}"
        out.append((f"{kind} {uses.strip()} | {rest}" if uses else f"{kind} {rest}", body))
    return out

def apart(line):
    """What has to be a paragraph of its own: a table (all its rows together) or a figure."""
    return "table" if line.startswith("|") else "figure" if re.fullmatch(r"\[\[(?!nl ).+\]\]", line.strip()) else ""

def split(path):
    """Split a file into (header, body lines) blocks."""
    blocks = []
    for raw in path.read_text(encoding="utf-8").splitlines():
        if raw.startswith("@@"):
            blocks.append((raw[2:].strip(), []))
        elif raw.startswith("??"):      # an answer check for tools/check_m10a.py
            continue
        elif blocks:
            body = blocks[-1][1]
            # The page draws a table or a figure only when it is a paragraph of its own, so the file does not need the empty lines.
            if raw.strip() and body and body[-1] and apart(raw) != apart(body[-1]): body.append("")
            body.append(raw.rstrip())
    return blocks

def text(lines):
    return "\n".join(lines).strip()

# The habit named under a question. The label and icon of each are in docs/js/app.js.
HINTS = {"sketch", "unknown", "units", "estimate"}
def hint(body, qid):
    """Take the '%% name' line out of a question. A question has at most one."""
    found = [l[2:].strip() for l in body if l.startswith("%%")]
    if len(found) > 1: err(qid, "more than one %% hint")
    for h in found:
        if h not in HINTS: err(qid, f"unknown hint {h!r}")
    return {"hint": found[0]} if found else {}, [l for l in body if not l.startswith("%%")]

def mcq(kind, body, qid):
    more, body = hint(body, qid)
    stem, opts, sol = [], [], []
    for l in body:
        if re.match(r"[*-] .*::", l):
            t, fb = l[2:].split("::", 1)
            fb, _, why = fb.partition(":::")          # what the wrong option shows, listed in the solution
            opts.append({"t": t.strip(), "fb": fb.strip(), "ok": l[0] == "*", **({"y": why.strip()} if why.strip() else {})})
        elif l.startswith(SOLUTION):
            add(l, sol, qid, False)
        elif not opts:
            stem.append(l)
        elif l.strip():
            err(qid, f"stray line {l!r}")
    if len(opts) != 4: err(qid, f"{len(opts)} options")
    if sum(o["ok"] for o in opts) != 1: err(qid, "needs exactly one correct option")
    if len({o["t"] for o in opts}) != len(opts): err(qid, "repeated option")
    if not sol: err(qid, "no solution")
    random.Random(qid).shuffle(opts)      # same order on every build
    return {"id": qid, "type": "mcq", "kind": kind, "stem": text(stem), **more, "opts": opts, "sol": sol, "marks": 1}

def frq(head, body, qid):
    more, body = hint(body, qid)
    bits = [b.strip() for b in head.split("|")]
    q = {"id": qid, "type": "frq", "level": bits[0], "title": bits[1], "stem": "", **more, "parts": []}
    stem = []
    for l in body:
        m = re.match(r"\((\w?)\) \[(\d+)\] ?(.*)", l)
        if m:
            q["parts"].append({"label": m[1], "marks": int(m[2]), "text": m[3], "sol": [], "ans": ""})
        elif l.startswith(SOLUTION) and q["parts"]:
            add(l, q["parts"][-1]["sol"], qid, True)
        elif l.startswith("= "):
            q["parts"][-1]["ans"] = l[2:].strip()
        elif l.startswith("|") and q["parts"] and q["parts"][-1]["sol"]:      # a table in a solution, shown above the check
            sol = q["parts"][-1]["sol"]
            at = len(sol) - ("k" in sol[-1])
            if at and sol[at - 1].get("f", "").startswith("|"): sol[at - 1]["f"] += "\n" + l
            else: sol.insert(at, {"f": l, "c": ""})
        elif q["parts"]:
            q["parts"][-1]["text"] += "\n" + l
        else:
            stem.append(l)
    q["stem"] = text(stem)
    for p in q["parts"]:
        p["text"] = p["text"].strip()
        if sum("h" in s and s["h"] != "Then" for s in p["sol"]) == 1: err(qid, f"part {p['label']}: a heading needs a second method")
        for i, way in enumerate(methods(p["sol"]), 1):
            if worth(way) != p["marks"]: err(qid, f"part {p['label']}, method {i}: codes give {worth(way)}, part is worth {p['marks']}")
            if p["marks"] > 1 and len(way) < 2: err(qid, f"part {p['label']}, method {i}: {p['marks']} marks but only {len(way)} line")
        if not p["ans"]: err(qid, f"part {p['label']}: no final answer")
    if not q["parts"]: err(qid, "no parts")
    q["marks"] = sum(p["marks"] for p in q["parts"])
    return q

def graph(head, body):
    gid, cap = [b.strip() for b in head.split("|", 1)]
    g = {"cap": cap, "view": [-10, 10, -10, 10], "items": []}
    for l in filter(str.strip, body):
        if l.startswith("view:"):
            g["view"] = [float(x) for x in l[5:].split()]
            continue
        bits = [b.strip() for b in l.split(" | ")]
        item = {"latex": bits[0]}
        for b in bits[1:]:
            w = b.split()
            if w[0] == "slider": item["slider"] = [float(x) for x in w[1:4]]
            elif w[0] == "label": item["label"] = b[6:]
            elif w[0] in ("dashed", "hidden", "drag"): item[w[0]] = True
            else: item["color"] = w[0]
        g["items"].append(item)
    return gid, g

def folder_name(unit):
    return UNITS[unit][0]

def pages(unit):
    out, cur = [], None
    pre = "" if unit == "u1" else f"{unit}-"  # u1 ids stay as they were: browsers have saved them
    for head, body in parse(ROOT / f"content/{UNITS[unit][0]}/pages.txt"):
        kind, _, rest = head.partition(" ")
        if kind == "page":
            n, title, skills, uses, topic, *more = [b.strip() for b in rest.split("|")]
            cur = {"n": int(n), "title": title, "skills": skills, "topic": topic,
                   "uses": [int(x) if x.strip().isdigit() else x.strip() for x in uses.split(",") if x.strip()], "goal": text(body),
                   "blocks": [], "graphs": {}, "qs": [],
                   "calc": more[:1] == ["C"], "mai": "mai" in more}
            out.append(cur)
        elif kind == "plan":            # "@@plan n | title | topic": a skill of the outline that has no page yet
            n, title, topic = [b.strip() for b in rest.split("|")]
            out.append({"n": int(n), "title": title, "topic": topic, "plan": True, "skills": "", "uses": [], "goal": "", "blocks": [], "graphs": {}, "qs": [], "calc": True, "mai": False})
        elif kind == "graph":
            gid, g = graph(rest, body); cur["graphs"][gid] = g
        elif kind == "text":
            cur["blocks"].append({"k": "text", "h": rest, "t": text(body)})
        elif kind == "trap":
            cur["blocks"].append({"k": "trap", "h": rest, "t": text(body)})
        elif kind == "ex":
            stem, sol = [l for l in body if not l.startswith((">>", "= ", "~"))], []
            for l in body:
                if l.startswith((">>", "~")): add(l, sol, rest, False)
            cur["blocks"].append({"k": "ex", "h": rest, "t": text(stem),
                "sol": sol,
                "ans": next((l[2:].strip() for l in body if l.startswith("= ")), "")})
        elif kind == "mcq":
            i = sum(q["type"] == "mcq" for q in cur["qs"]) + 1
            cur["qs"].append(mcq(rest, body, f"{pre}p{cur['n']}-m{i}"))
        elif kind == "frq":
            i = sum(q["type"] == "frq" for q in cur["qs"]) + 1
            cur["qs"].append(frq(rest, body, f"{pre}p{cur['n']}-f{i}"))
        else:
            err("pages.txt", f"unknown block @@{head}")
    order = [p["n"] for p in out]       # a page added later has a higher number but can sit anywhere in the file
    if len(set(order)) != len(order): err(folder_name(unit), "two pages have the same number")
    for i, p in enumerate(out):
        if p.get("plan"): continue
        if any(isinstance(u, int) and u not in order[:i] for u in p["uses"]): err(f"page {p['n']}", "uses a later page")
        lv = [q["level"] for q in p["qs"] if q["type"] == "frq"]
        # AP Precalculus and AP Statistics pages have two On-level FRQs and five MCQs; every other course has one and at most four.
        # Extra FRQs may follow this standard set at the end of a page, so that the numbers used by @@take and by saved answers do not move.
        apc = unit[0] in "ps"
        want = ["Basic", "On-level", "On-level", "Advanced"] if apc else ["On-level", "Advanced"] if unit == "z0" else ["Basic", "On-level", "Advanced"]
        if lv[:len(want)] != want or set(lv) - set(want): err(f"page {p['n']}", f"FRQ levels are {lv}")
        mc = sum(q["type"] == "mcq" for q in p["qs"])
        if mc != 5 if apc else mc > 4: err(f"page {p['n']}", f"{mc} MCQs")
        for b in p["blocks"]:
            for g in re.findall(r"\[\[desmos ([\w-]+)\]\]", b["t"]):
                if g not in p["graphs"]: err(f"page {p['n']}", f"no graph {g}")
        # Shown by level: multiple choice, then Basic, On-level and Advanced, with the extra questions in their places.
        if len(lv) > len(want): p["qs"].sort(key=lambda q: ("mcq", "Basic", "On-level", "Advanced").index(q["level"] if q["type"] == "frq" else "mcq"))
    return out

def unit_set(unit, name="set"):
    """set.txt is the unit set. A unit with setb.txt too has two parallel tests, Test A (set.txt) and Test B."""
    qs = []
    folder = ROOT / f"content/{UNITS[unit][0]}"
    if not (folder / f"{name}.txt").exists(): return qs
    pre = "" if unit == "u1" else f"{unit}-"
    if (folder / "setb.txt").exists(): pre += "a-" if name == "set" else "b-"   # new ids, so old saved answers do not move here
    for head, body in parse(folder / f"{name}.txt"):
        kind, _, rest = head.partition(" ")
        first, _, rest = rest.partition("|")
        uses = [int(x) for x in first.split(",")]
        i = sum(q["type"] == kind for q in qs) + 1
        q = (mcq if kind == "mcq" else frq)(rest.strip(), body, f"{pre}s-{kind[0]}{i}")
        q["pages"] = uses
        qs.append(q)
    # Multiple choice first, then written, then the multistage ones, so a question added at the end of the file fits in.
    if (folder / "setb.txt").exists(): qs.sort(key=lambda q: (q["type"] != "mcq", q.get("level") == "Multistage"))
    return qs

def build(unit):
    P, S, SB = pages(unit), unit_set(unit), unit_set(unit, "setb")
    dollars = re.compile(r"(?<!\\)\$")
    for q in [q for p in P for q in p["qs"]] + S + SB:
        for s in re.findall(r'"((?:[^"\\]|\\.)*)"', json.dumps(q, ensure_ascii=False)):
            if len(dollars.findall(s)) % 2: err(q["id"], f"odd number of $ in {s[:60]!r}")
    if errors:
        sys.exit("\n".join(errors))
    folder, no, title = UNITS[unit]
    calc = {p["n"] for p in P if p["calc"]}
    for q in S + SB: q["calc"] = bool(calc & set(q["pages"]))
    data = {"id": unit, "no": no, "title": title, "pages": P, "set": S, **({"setb": SB} if SB else {})}
    (ROOT / f"docs/data/{unit}.js").write_text(f"window.UNITS=window.UNITS||{{}};\nwindow.UNITS.{unit}=" +
        json.dumps(data, ensure_ascii=False, indent=1) + ";\n", encoding="utf-8")
    allq = [q for p in P for q in p["qs"]]
    c = lambda L, t: sum(q["type"] == t for q in L)
    print(f"{folder}: {len(P)} pages, {c(allq,'mcq')} MCQs, {c(allq,'frq')} FRQs; "
          f"set: {c(S,'mcq')} MCQs, {c(S,'frq')} FRQs, {sum(q['marks'] for q in S)} marks"
          + (f"; test B: {c(SB,'mcq')} MCQs, {c(SB,'frq')} FRQs, {sum(q['marks'] for q in SB)} marks" if SB else ""))

if __name__ == "__main__":
    for unit in sys.argv[1:] or UNITS:
        build(unit)
