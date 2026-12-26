#!/usr/bin/env python3
"""Recomputes the answers in the Math 9 Regular and Math 10 Accelerated units.
Each question in content/m9r-unit*/ and content/m10a-unit*/ carries lines that start with '??'. The rest of such a line is
a Python expression that must be True. build.py ignores these lines, so students never see them.
Change the line when you change the question. Run: python3 tools/check_m10a.py [folder] (needs sympy and scipy)"""
import re as regex, sys
from itertools import combinations, permutations
from math import perm
from pathlib import Path
from scipy.stats import binom as _b, linregress as _l, norm as _n
from sympy import *

x, y = symbols('x y')
k, n, p, m, c = symbols('k n p m c', real=True)
a, b, h, r, s, t, u, w, z = symbols('a b h r s t u w z', real=True)
R = Rational
def _f(v): return float(re(N(v)))      # re is sympy's real part
def near(got, want, tol=0.0051):
    """True if the values agree to about 3 significant figures."""
    if isinstance(want, (list, tuple)):
        got = sorted(_f(g) for g in got)
        return len(got) == len(want) and all(near(a, b, tol) for a, b in zip(got, sorted(want)))
    g = _f(got)
    if want == 0: return abs(g) < 1e-9
    return float(f'{g:.3g}') == float(f'{want:.3g}') or (tol > 0.0051 and abs(g - want) <= tol * abs(want))
def same_set(a, b):
    a, b = list(a), list(b)
    return len(a) == len(b) and all(any(simplify(i - j) == 0 for j in b) for i in a)
def bpdf(n, p, k): return _b.pmf(k, n, p)
def bcdf(n, p, k): return _b.cdf(k, n, p)
def ncdf(lo, hi, m, s): return _n.cdf(float(hi), m, s) - _n.cdf(float(lo), m, s)
def invn(area, m, s): return _n.ppf(area, m, s)
def mean(xs): return sum(xs) / len(xs)
def sd(xs):
    "The sample standard deviation (divide by n - 1)."
    return _f(sqrt(sum((x - mean(xs)) ** 2 for x in xs) / (len(xs) - 1)))
def med(xs):
    v, n = sorted(xs), len(xs)
    return v[n // 2] if n % 2 else (v[n // 2 - 1] + v[n // 2]) / 2
def five(xs):
    "The five-number summary; the median is left out of both halves, as on the calculator."
    v, n = sorted(xs), len(xs)
    return [v[0], med(v[:n // 2]), med(v), med(v[(n + 1) // 2:]), v[-1]]
def lin(xs, ys):
    "The least-squares line of the data: its slope, intercept and correlation."
    f = _l(xs, ys)
    return f.slope, f.intercept, f.rvalue
def expfit(xs, ys):
    "The calculator's exponential model a * b^x: the values of a and b."
    f = _l(xs, [_f(log(y)) for y in ys])
    return _f(exp(f.intercept)), _f(exp(f.slope))

ROOT = Path(__file__).resolve().parent.parent / 'content'
bad = total = 0
for unit in sys.argv[1:] or [f'm9r-unit{i}' for i in range(1, 7)] + [f'm10r-unit{i}' for i in range(1, 5)] + ['unit0', 'm10a-unit1', 'm10a-unit2', 'm10a-unit3', 'm10a-unit4', 'm10a-unit5', 'm10a-unit6', 'm8-shared'] + [f'm8r-unit{i}' for i in range(1, 11)] + [f'm8a-unit{i}' for i in range(1, 12)] + [f.name for f in sorted([*ROOT.glob('apc-unit*'), *ROOT.glob('aps-unit*')])]:
    for name in sorted(f.name for f in (ROOT / unit).glob('*.txt')):
        head, need = '', None
        for i, line in enumerate((ROOT / unit / name).read_text(encoding='utf-8').splitlines(), 1):
            where = f'{unit}/{name}:{i}'
            if line.startswith('@@') or regex.match(r'\(\w?\) \[', line):
                if need: bad += 1; print('NO CHECK LINE', need)
                need = where if line.startswith('(') else None
            elif line.startswith('??'):
                need = None; total += 1
                try: ok = eval(line[2:].strip())
                except Exception as e: ok = f'{type(e).__name__}: {e}'
                if ok is not True and ok != true: bad += 1; print('CHECK', where, line[2:90], '->', ok)
        if need: bad += 1; print('NO CHECK LINE', need)
print(total, 'checked,', bad, 'to look at')
sys.exit(bool(bad))
