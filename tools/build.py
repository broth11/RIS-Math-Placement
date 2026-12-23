#!/usr/bin/env python3
"""Turn content/unitN/*.txt into docs/data/uN.js. Run: python3 tools/build.py
The format is described in content/README.md. The build stops on any broken rule."""
import json, random, re, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
errors = []
UNITS = {1: "Solving Equations and Inequalities", 2: "Solving Quadratic, Root and Exponential Equations"}

def err(where, msg):
    errors.append(f"{where}: {msg}")

def step(line, where, marked):
    """'>> working || reason || marks'. Marks are needed in FRQs only."""
    bits = [b.strip() for b in line[2:].split("||")]
    out = {"w": bits[0], "r": bits[1] if len(bits) > 1 else ""}
    if marked:
        out["m"] = int(bits[2]) if len(bits) > 2 and bits[2] else 0
    return out

def parse(path):
    """Split a file into (header, body lines) blocks."""
    blocks = []
    for raw in path.read_text(encoding="utf-8").splitlines():
        if raw.startswith("@@"):
            blocks.append((raw[2:].strip(), []))
        elif blocks:
            blocks[-1][1].append(raw.rstrip())
    return blocks

def text(lines):
    return "\n".join(lines).strip()

def mcq(kind, body, qid):
    stem, opts, sol = [], [], []
    for l in body:
        if re.match(r"[*-] .*::", l):
            t, fb = l[2:].split("::", 1)
            opts.append({"t": t.strip(), "fb": fb.strip(), "ok": l[0] == "*"})
        elif l.startswith(">>"):
            sol.append(step(l, qid, False))
        elif not opts:
            stem.append(l)
        elif l.strip():
            err(qid, f"stray line {l!r}")
    if len(opts) != 4: err(qid, f"{len(opts)} options")
    if sum(o["ok"] for o in opts) != 1: err(qid, "needs exactly one correct option")
    if len({o["t"] for o in opts}) != len(opts): err(qid, "repeated option")
    if not sol: err(qid, "no solution")
    random.Random(qid).shuffle(opts)      # same order on every build
    return {"id": qid, "type": "mcq", "kind": kind, "stem": text(stem), "opts": opts, "sol": sol, "marks": 1}

def frq(head, body, qid):
    bits = [b.strip() for b in head.split("|")]
    q = {"id": qid, "type": "frq", "level": bits[0], "title": bits[1], "stem": "", "parts": []}
    stem = []
    for l in body:
        m = re.match(r"\((\w?)\) \[(\d+)\] ?(.*)", l)
        if m:
            q["parts"].append({"label": m[1], "marks": int(m[2]), "text": m[3], "sol": [], "ans": ""})
        elif l.startswith(">>"):
            q["parts"][-1]["sol"].append(step(l, qid, True))
        elif l.startswith("= "):
            q["parts"][-1]["ans"] = l[2:].strip()
        elif q["parts"]:
            q["parts"][-1]["text"] += "\n" + l
        else:
            stem.append(l)
    q["stem"] = text(stem)
    for p in q["parts"]:
        p["text"] = p["text"].strip()
        got = sum(s["m"] for s in p["sol"])
        if got != p["marks"]: err(qid, f"part {p['label']}: steps give {got}, part is worth {p['marks']}")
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

def pages(unit):
    out, cur = [], None
    pre = "" if unit == 1 else f"u{unit}-"    # unit 1 ids stay as they were: browsers have saved them
    for head, body in parse(ROOT / f"content/unit{unit}/pages.txt"):
        kind, _, rest = head.partition(" ")
        if kind == "page":
            n, title, skills, uses, topic = [b.strip() for b in rest.split("|")]
            cur = {"n": int(n), "title": title, "skills": skills, "topic": topic,
                   "uses": [int(x) if x.strip().isdigit() else x.strip() for x in uses.split(",") if x.strip()], "goal": text(body),
                   "blocks": [], "graphs": {}, "qs": []}
            out.append(cur)
        elif kind == "graph":
            gid, g = graph(rest, body); cur["graphs"][gid] = g
        elif kind == "text":
            cur["blocks"].append({"k": "text", "h": rest, "t": text(body)})
        elif kind == "trap":
            cur["blocks"].append({"k": "trap", "h": rest, "t": text(body)})
        elif kind == "ex":
            stem = [l for l in body if not l.startswith((">>", "= "))]
            cur["blocks"].append({"k": "ex", "h": rest, "t": text(stem),
                "sol": [step(l, rest, False) for l in body if l.startswith(">>")],
                "ans": next((l[2:].strip() for l in body if l.startswith("= ")), "")})
        elif kind == "mcq":
            i = sum(q["type"] == "mcq" for q in cur["qs"]) + 1
            cur["qs"].append(mcq(rest, body, f"{pre}p{cur['n']}-m{i}"))
        elif kind == "frq":
            i = sum(q["type"] == "frq" for q in cur["qs"]) + 1
            cur["qs"].append(frq(rest, body, f"{pre}p{cur['n']}-f{i}"))
        else:
            err("pages.txt", f"unknown block @@{head}")
    for p in out:
        if any(isinstance(u, int) and u >= p["n"] for u in p["uses"]): err(f"page {p['n']}", "uses a later page")
        lv = [q["level"] for q in p["qs"] if q["type"] == "frq"]
        if lv != ["Basic", "On-level", "Advanced"]: err(f"page {p['n']}", f"FRQ levels are {lv}")
        if sum(q["type"] == "mcq" for q in p["qs"]) > 4: err(f"page {p['n']}", "more than 4 MCQs")
        for b in p["blocks"]:
            for g in re.findall(r"\[\[desmos ([\w-]+)\]\]", b["t"]):
                if g not in p["graphs"]: err(f"page {p['n']}", f"no graph {g}")
    return out

def unit_set(unit):
    qs = []
    pre = "" if unit == 1 else f"u{unit}-"
    for head, body in parse(ROOT / f"content/unit{unit}/set.txt"):
        kind, _, rest = head.partition(" ")
        first, _, rest = rest.partition("|")
        uses = [int(x) for x in first.split(",")]
        i = sum(q["type"] == kind for q in qs) + 1
        q = (mcq if kind == "mcq" else frq)(rest.strip(), body, f"{pre}s-{kind[0]}{i}")
        q["pages"] = uses
        qs.append(q)
    return qs

def build(unit):
    P, S = pages(unit), unit_set(unit)
    dollars = re.compile(r"(?<!\\)\$")
    for q in [q for p in P for q in p["qs"]] + S:
        for s in re.findall(r'"((?:[^"\\]|\\.)*)"', json.dumps(q, ensure_ascii=False)):
            if len(dollars.findall(s)) % 2: err(q["id"], f"odd number of $ in {s[:60]!r}")
    if errors:
        sys.exit("\n".join(errors))
    data = {"id": f"u{unit}", "title": UNITS[unit], "pages": P, "set": S}
    (ROOT / f"docs/data/u{unit}.js").write_text(f"window.UNITS=window.UNITS||{{}};\nwindow.UNITS.u{unit}=" +
        json.dumps(data, ensure_ascii=False, indent=1) + ";\n", encoding="utf-8")
    allq = [q for p in P for q in p["qs"]]
    c = lambda L, t: sum(q["type"] == t for q in L)
    print(f"Unit {unit}: {len(P)} pages, {c(allq,'mcq')} MCQs, {c(allq,'frq')} FRQs; "
          f"set: {c(S,'mcq')} MCQs, {c(S,'frq')} FRQs, {sum(q['marks'] for q in S)} marks")

if __name__ == "__main__":
    for unit in UNITS:
        build(unit)
