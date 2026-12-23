"""Recomputes the answers in content/unit2 with sympy. The expected values are typed in by hand,
so add a line here whenever a question changes. Run: python3 tools/check_unit2.py (needs sympy)."""
from sympy import *
x, y, t, k, a, m, n = symbols('x y t k a m n')
q = symbols('q', positive=True)
R = Rational

def same(a, b):          # two expressions
    return simplify(expand(a - b)) == 0 or simplify(a - b) == 0
def roots(e, v=x):       # all complex solutions of e = 0
    return set(solve(e, v))
def vals(s):
    return {nsimplify(v) if not v.free_symbols else v for v in s}
def sets(a, b):
    return len(a) == len(b) and all(any(simplify(i - j) == 0 for j in b) for i in a)

EXPR = {   # id: (question, answer)
 'p1ex2': ((5*x**2-3*x+1)-(2*x**2+4*x-6), 3*x**2-7*x+7), 'p1f1': ((3*x**2-5*x+2)+(x**2+4*x-7), 4*x**2-x-5),
 'p1f2': ((4*x**3-2*x+5)-(x**3+3*x**2-2*x-1), 3*x**3-3*x**2+6),
 'p1f3': ((9*x**2+2*x+4)-(3*x**2-x+5)-(2*x**2+6*x-3), 4*x**2-3*x+2),
 'p2ex1': (-3*x**2*(2*x**2-x+4), -6*x**4+3*x**3-12*x**2), 'p2ex2': ((2*x+3)*(x-5), 2*x**2-7*x-15), 'p2ex3': ((3*x-4)**2, 9*x**2-24*x+16),
 'p2f1a': (4*x*(3*x-5), 12*x**2-20*x), 'p2f1b': ((x+4)*(x+7), x**2+11*x+28), 'p2f2a': ((5*x+2)**2, 25*x**2+20*x+4),
 'p2f2b': ((x+3)*(x-3)-(x-1)**2, 2*x-10), 'p2f3': ((x+10)*(x+6)-(x+6)*(x+2), 8*x+48),
 'p3f2': (8*x**3-20*x**2+4*x, 4*x*(2*x**2-5*x+1)),
 'p4ex1': (x**2-9*x+20, (x-4)*(x-5)), 'p4f1a': (x**2+10*x+21, (x+3)*(x+7)), 'p4f1b': (x**2+x-30, (x+6)*(x-5)),
 'p5ex1': (x**3+2*x**2-5*x-10, (x+2)*(x**2-5)), 'p5ex2': (6*x**2+7*x-3, (2*x+3)*(3*x-1)),
 'p5f1a': (x**3+4*x**2+3*x+12, (x+4)*(x**2+3)), 'p5f1b': (2*x*y+6*x-5*y-15, (y+3)*(2*x-5)),
 'p5f2': (5*x**2+13*x-6, (x+3)*(5*x-2)), 'p5f3': (12*x**2-2*x-4, 2*(2*x+1)*(3*x-2)),
 'p6ex1': (49*x**2-16, (7*x+4)*(7*x-4)), 'p6ex2': (9*x**2-30*x+25, (3*x-5)**2), 'p6f2': (36*x**2-25*y**2, (6*x-5*y)*(6*x+5*y)),
 'p7ex1': (x**4-5*x**2+4, (x-1)*(x+1)*(x-2)*(x+2)), 'p7ex2': ((x+3)**2-6*(x+3)+8, (x+1)*(x-1)), 'p7ex3': (3*x**4-48, 3*(x-2)*(x+2)*(x**2+4)),
 'p7f1a': (5*x**2-45, 5*(x-3)*(x+3)), 'p7f1b': (2*x**3+12*x**2+18*x, 2*x*(x+3)**2), 'p7f2b': ((2*x-1)**2-25, 4*(x-3)*(x+2)), 'p7f3': (x**5-16*x, x*(x-2)*(x+2)*(x**2+4)),
 'p11mul': ((2+3*I)*(4-I), 11+10*I), 'p11f2': ((5-2*I)**2, 21-20*I), 'p11f3': ((3+7*I)*(3-7*I), S(58)), 'p12f3b': ((1+2*I)**2-2*(1+2*I)+5, S(0)),
 'p14f3': ((3*a**2/n)**3/(9*n**4/a), 3*a**7/n**7), 'p14f2': ((2*x**-3*y)**-2, x**6/(4*y**2)), 'p14ex2': (4*x**-3*y**2/(8*x**2*y**-1), y**3/(2*x**5)),
 'p15f3': (q**R(3,4)*sqrt(q)/q**R(1,4), q),
 's1': ((2*x-1)**2-(x**2-4*x), 3*x**2+1), 'sf1': ((5*x**3-x**2+2)-(2*x**3+4*x**2-3*x), 3*x**3-5*x**2+3*x+2), 'sf2': ((x-2)*(x**2+2*x+4), x**3-8),
 'sf6a': (81-4*x**2, (9-2*x)*(9+2*x)), 'sf6b': (x**2-18*x+81, (x-9)**2), 'sf7': (4*x**3-4*x**2-24*x, 4*x*(x-3)*(x+2)),
 'sf11': ((2-3*I)*(5+I), 13-13*I), 'sf14': ((4*q**3/y**2)**2/(8*y/q), 2*q**7/y**5),
}
NUM = {
 'p1f2b': (3*(-1)**3-3*(-1)**2+6, 0), 'p15ex1': (27**R(2,3), 9), 'p15ex2': (S(16)**R(-3,4), R(1,8)), 'p15f1': (S(32)**R(3,5), 8),
 'p15f2': (R(4,25)**R(-3,2), R(125,8)), 'p6f3': (53**2-47**2, 600), 'sf15': (S(8)**R(4,3)-S(9)**R(-1,2), R(47,3)),
}
EQ = {   # id: (equation set to zero, solutions)   real and complex
 'p2f3b': (8*x+48-96, {6}), 'p3ex1': (x*(2*x-7)*(x+4), {0, R(7,2), -4}), 'p3ex2': (6*x**3-15*x**2, {0, R(5,2)}),
 'p3f1b': ((3*x+2)*(2*x-9), {R(-2,3), R(9,2)}), 'p3f2b': (5*x**2+35*x, {0, -7}), 'p3f3b': (20*x-5*x**2-15, {1, 3}),
 'p4ex2': (x**2+3*x-28, {-7, 4}), 'p4f2a': (x**2-11*x+24, {3, 8}), 'p4f2b': ((x+2)*(x-3)-14, {5, -4}), 'p4f3': (x*(x+5)-84, {7, -12}),
 'p5ex3': (2*x**2-5*x-3, {3, R(-1,2)}), 'p5f2b': (4*x**2-8*x+3, {R(1,2), R(3,2)}), 'p6ex3': (4*x**2-81, {R(9,2), R(-9,2)}),
 'p6f2b': (16*x**2-24*x+9, {R(3,4)}), 'p6f3b': (x**2-25-56, {9, -9}), 'p7f2a': (x**4-10*x**2+9, {1,-1,3,-3}), 'p7m4': (x**4-3*x**2-4, {2,-2,I,-I}),
 'p8ex2': ((x+2)/3-8/x, {-6, 4}), 'p8ex3': ((x**2-9)/(x-3), {-3}), 'p8f1': (x/5-20/x, {10,-10}), 'p8f2': ((x-1)/4-5/(x+7), {-9, 3}),
 'p8f3': ((x*(x-2)-8)/(x-4), {-2}), 'p8f3b': (x/(x+6)-4/(2*x+2), {4, -3}),
 'p9ex1': (2*(x+1)**2-18, {2,-4}), 'p9ex2': (x**2+6*x-2, {-3+sqrt(11), -3-sqrt(11)}), 'p9ex3': (2*x**2-8*x+3, {2+sqrt(10)/2, 2-sqrt(10)/2}),
 'p9f1b': (3*(x-4)**2-75, {9,-1}), 'p9f2': (x**2-8*x+5, {4+sqrt(11), 4-sqrt(11)}), 'p9f3': (3*x**2+12*x-4, {-2+4*sqrt(3)/3, -2-4*sqrt(3)/3}),
 'p10ex1': (2*x**2-3*x-4, {(3+sqrt(41))/4, (3-sqrt(41))/4}), 'p10ex2': (x**2+4*x-3, {-2+sqrt(7), -2-sqrt(7)}), 'p10f1': (x**2+5*x+4, {-1,-4}),
 'p10f2': (3*x**2-6*x+1, {(3+sqrt(6))/3, (3-sqrt(6))/3}), 'p10f3': (-5*x**2+10*x+2, {(5+sqrt(35))/5, (5-sqrt(35))/5}),
 'p12ex1': (x**2-4*x+13, {2+3*I, 2-3*I}), 'p12ex2': ((x+5)**2+8, {-5+2*sqrt(2)*I, -5-2*sqrt(2)*I}), 'p12f1b': (2*x**2+24, {2*sqrt(3)*I, -2*sqrt(3)*I}),
 'p12f2': (x**2+6*x+25, {-3+4*I, -3-4*I}), 'p12f3': (2*x**2-2*x+5, {R(1,2)+R(3,2)*I, R(1,2)-R(3,2)*I}),
 'p13ex1': (sqrt(x+2)-x, {2}), 'p13ex3': (sqrt(3*x+1)-4, {5}), 'p13f2a': (2*sqrt(x-1)+3-11, {17}), 'p13f2b': (sqrt(4*x+9)-sqrt(x+24), {5}),
 'p13f3a': (sqrt(2*x+3)-x, {3}), 'p13f3b': (sqrt(x+7)-(x-5), {9}),
 'sf3': (3*x**2-24*x, {0,8}), 'sf4': (x**2-2*x-35, {7,-5}), 'sf5': (3*x**2+10*x-8, {-4, R(2,3)}), 'sf8': (x/(x+3)-4/x, {6,-2}),
 'sf9': (x**2+10*x+7, {-5+3*sqrt(2), -5-3*sqrt(2)}), 'sf10': (2*x**2+3*x-1, {(-3+sqrt(17))/4, (-3-sqrt(17))/4}),
 'sf12': (x**2-2*x+10, {1+3*I, 1-3*I}), 'sf13': (sqrt(3*x+10)-(x+2), {2}), 'm1c': ((4*x**2+28*x+48)-48-72, {2,-9}),
 'm2a': (-x**2+4*x+5, {5,-1}), 'm2c': (-x**2+4*x-3, {1,3}), 'm3b': (x**2-4*x+8, {2+2*I, 2-2*I}), 'm3d': (sqrt(x)-(x-6), {9}),
}
EXPO = {   # id: (left, right, solution) for equations with x in the exponent
 'p16ex1': (lambda v: 2**(v+1), 32, 4), 'p16ex2': (lambda v: S(9)**v, lambda v: S(27)**(v-1), 3), 'p16ex3': (lambda v: S(4)**v, R(1,8), R(-3,2)),
 'p16f1b': (lambda v: S(5)**(v-2), 125, 5), 'p16f2a': (lambda v: S(8)**v, lambda v: S(16)**(v-1), 4), 'p16f2b': (lambda v: R(1,3)**v, 27, -3),
 'p16f3': (lambda v: sqrt(5)*25**v, 125, R(5,4)), 'sf16': (lambda v: S(27)**(v+1), lambda v: S(9)**(2*v-1), 5), 'm4b': (lambda v: 50*2**(v/3), 1600, 15),
 'm4d': (lambda v: 50*2**(v/3), lambda v: 200*2**(v/6), 12),
}
if __name__ == '__main__':
    bad = []
    for key, (u, v) in EXPR.items():
        if not same(u, v): bad.append((key, expand(u - v)))
    for key, (u, v) in NUM.items():
        if not same(S(u), S(v)): bad.append((key, u))
    for key, (e, want) in EQ.items():
        got = roots(e)
        if not sets(got, {S(w) for w in want}): bad.append((key, got))
    for key, (l, r, v) in EXPO.items():
        if not same(powsimp(l(S(v))), powsimp(r(S(v)) if callable(r) else S(r))): bad.append((key, l(S(v))))
    for b in bad: print('CHECK', *b)
    print(len(EXPR) + len(NUM) + len(EQ) + len(EXPO), 'checked,', len(bad), 'to look at')
