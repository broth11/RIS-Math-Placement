#!/usr/bin/env python3
"""Tests the working in every solution, line by line. Run: python3 tools/check_steps.py [folder] (needs sympy)
Each chain such as $a = b = c$ must be true as numbers, true for every value of its letters, or an equation
that the answer to its part satisfies. Prints the lines to look at; -v also prints the lines it could not read."""
import random, re, sys
from pathlib import Path
from sympy import E, I, N, Symbol, factorial, binomial, pi, sqrt, Abs, root, log
from sympy.parsing.sympy_parser import (parse_expr, standard_transformations, implicit_multiplication, convert_xor)

ROOT = Path(__file__).resolve().parent.parent / "content"
TF = standard_transformations + (implicit_multiplication, convert_xor)
FUN = {"sqrt": sqrt, "Abs": Abs, "root": root, "factorial": factorial, "binomial": binomial, "pi": pi, "log": log}

def group(s, i):
    """The {...} group at s[i], or one character, and the index after it."""
    if s[i] != "{": return (s[i], i + 1)
    d = 0
    for j in range(i, len(s)):
        d += (s[j] == "{") - (s[j] == "}")
        if d == 0: return s[i + 1:j], j + 1
    raise ValueError

def plain(s):
    s = re.sub(r"\\(left|right|,|;|!|quad|displaystyle)(?![a-z])", " ", s)
    s = re.sub(r"\\[dt]frac", r"\\frac", s)
    for name in ("frac", "dbinom", "binom", "sqrt"):
        while (k := s.find("\\" + name)) >= 0:
            i = k + len(name) + 1; r = None
            while s[i] == " ": i += 1
            if name == "sqrt" and s[i] == "[": j = s.index("]", i); r = s[i + 1:j]; i = j + 1
            a, i = group(s, i)
            if name == "sqrt": new = f"(root(({plain(a)}),{r}))" if r else f"(sqrt({plain(a)}))"
            else:
                while s[i] == " ": i += 1
                b, i = group(s, i)
                new = f"(({plain(a)})/({plain(b)}))" if name == "frac" else f"(binomial({plain(a)},{plain(b)}))"
            s = s[:k] + new + s[i:]
    s = re.sub(r"\{\}_\{?(\d+)\}?C_\{?(\d+)\}?", r"(binomial(\1,\2))", s)
    s = s.replace(r"\cdot", "*").replace(r"\times", "*").replace(r"\div", "/").replace(r"\pi", " pi ").replace(r"\%", "/100")
    s = re.sub(r"\{,\}|\\ldots|\\dots|\^\\circ", "", s)
    s = re.sub(r"\|([^|]+)\|", r"(Abs(\1))", s)
    s = re.sub(r"(\d+|\([^()]*\)|[a-z])!", r"(factorial(\1))", s)
    return s.replace("{", "(").replace("}", ")").replace("[", "(").replace("]", ")")

def read(s):
    s = plain(s).strip()
    if not s or "\\" in s or "," in re.sub(r"(root|binomial)\([^,]*,", "", s) or re.search(r"\b[A-Za-z]\s*\((?=[^)]*[A-Za-z0-9])", re.sub(r"root|binomial|sqrt|Abs|factorial|pi", "#", s)) and re.search(r"[fghPQRVAECNBXpq]\s*\(", s):
        raise ValueError(s)
    s = re.sub(r"(?<![A-Za-z])([A-Za-z]{2,})(?![A-Za-z(])", lambda m: m[1] if m[1] in FUN else "*".join(m[1]), s)
    s = re.sub(r"(?<![A-Za-z])([A-Za-z]{2,})(?=\()", lambda m: m[1] if m[1] in FUN else "*".join(m[1]) + "*", s)
    names = {c: Symbol(c) for c in "abcdefghjklmnopqrstuvwxyzABCDEFGHJKLMNOPQRSTUVWXYZ"} | {"i": I, "I": Symbol("I")} | FUN
    return parse_expr(s, local_dict=names, transformations=TF)

def both(s):
    return [s.replace(r"\pm", "+").replace(r"\mp", "-"), s.replace(r"\pm", "-").replace(r"\mp", "+")] if r"\pm" in s else [s]

def digits(s):
    m = re.fullmatch(r"\s*-?(\d*\.?\d+)\s*(\\ldots)?\s*(\\%)?\s*", s)
    return m and "." in m[1]

def close(a, b, sa, sb):
    a, b = complex(N(a)), complex(N(b))
    if abs(a - b) < 1e-9 * max(1, abs(a), abs(b)): return True
    if not re.search(r"\d\.\d", sa + sb): return False
    # rounded decimals: allow half a unit in the last place of the shorter one, or 3 significant figures
    tol = min(.006, 1) * max(abs(a), abs(b)) if not (digits(sa) or digits(sb)) else max(
        [.5000001 * 10 ** -len(m) for x in (sa, sb) if digits(x) for m in re.findall(r"\.(\d+)", x)] + [0])
    if r"\ldots" in sa + sb: tol *= 2
    return abs(a - b) <= max(tol, .0006 * abs(a) if not (digits(sa) or digits(sb)) else 0)

def values(line, seen):
    """Letters given a value on a line, such as $x = 3$ or $x = 2 \\pm \\sqrt5$."""
    for seg in re.findall(r"\$([^$]+)\$", line):
        for bit in re.split(r"\\text\{ ?(?:or|and) ?\}|,(?!\d{3})", seg):
            m = re.fullmatch(r"\s*([a-zA-Z])\s*=\s*(.+)", bit)
            if not m: continue
            for v in both(m[2].split("=")[-1]):
                try: e = read(v)
                except Exception: continue
                if not e.free_symbols: seen.setdefault(m[1], set()).add(e)

def main(folders, verbose):
    bad = good = unread = 0
    for path in [f for d in folders for f in sorted((ROOT / d).glob("*.txt"))]:
        lines = path.read_text(encoding="utf-8").splitlines()
        starts = [i for i, l in enumerate(lines) if l.startswith("@@")] + [len(lines)]
        for s, e in zip(starts, starts[1:]):
            seen = {}
            for l in lines[s:e]:
                if l.startswith((">>", "= ", "* ", "(")) or (l and l[0] not in "-?!#@"): values(l, seen)
            for i in range(s, e):
                if not lines[i].startswith((">>", "= ", "!>", "~check", "~why", "~plan")): continue
                work = lines[i] if lines[i][0] != ">" else " ".join(lines[i].split("||")[:2])
                for seg in re.findall(r"(?<!\\)\$([^$]+)(?<!\\)\$", work):
                    if "ne" in re.findall(r"\\([a-z]+)", seg): continue
                    for full in both(seg):
                        for piece in re.split(r"\\text\{[^}]*\}|\\Rightarrow|(?<!\d),|,(?!\d{3})", full):
                            sides = re.split(r"=|\\approx", piece)
                            if len(sides) < 2 or re.search(r"\\[lg]e|<|>", piece): continue
                            for a, b in zip(sides, sides[1:]):
                                try: A, B = read(a), read(b)
                                except Exception:
                                    unread += 1
                                    if verbose: print("  unread", f"{path.parent.name}/{path.name}:{i+1}", a, "=", b)
                                    continue
                                free = sorted(A.free_symbols | B.free_symbols, key=str)
                                try:
                                    if not free: ok = close(A, B, a, b)
                                    else:
                                        pts = [{v: random.Random(str(v) + str(t)).uniform(.3, 3) for v in free} for t in range(3)]
                                        ok = all(abs(complex(N((A - B).subs(p)))) < 1e-6 for p in pts)
                                        if not ok and (A.is_Symbol or B.is_Symbol): ok = True      # a definition or a value
                                        if not ok:
                                            hit = [v for v in free if str(v) in seen]
                                            rest = [v for v in free if v not in hit]
                                            if not hit: ok = True                                  # an equation with no known answer
                                            elif rest: ok = True
                                            else:
                                                from itertools import product
                                                ok = any(abs(complex(N((A - B).subs(dict(zip(hit, c)))))) <= .012 * max(1, abs(complex(N(A.subs(dict(zip(hit, c))))))) for c in product(*[seen[str(v)] for v in hit]))
                                except Exception: ok = None
                                if ok: good += 1
                                elif ok is None: unread += 1
                                else: bad += 1; print(f"{path.parent.name}/{path.name}:{i+1}  {a.strip()} = {b.strip()}")
    print(good, "true,", unread, "not readable,", bad, "to look at")
    return bad

if __name__ == "__main__":
    args = [a for a in sys.argv[1:] if a != "-v"]
    sys.exit(bool(main(args or ["unit0", "unit1", "unit2", *[f"m9r-unit{i}" for i in range(1, 7)], *[f"m10r-unit{i}" for i in range(1, 5)], "m10a-unit1", "m10a-unit2", "m10a-unit3", "m8-shared", *[f"m8r-unit{i}" for i in range(1, 11)], *[f"m8a-unit{i}" for i in range(1, 12)]], "-v" in sys.argv)))
