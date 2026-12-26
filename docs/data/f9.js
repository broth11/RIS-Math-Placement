window.UNITS=window.UNITS||{};
window.UNITS.f9={
 "id": "f9",
 "no": 9,
 "title": "Solving Quadratic Equations",
 "pages": [
  {
   "n": 1,
   "title": "Solving by graphing",
   "skills": "Solving quadratic equations by graphing",
   "topic": "Solving quadratics",
   "uses": [
    "f8.5"
   ],
   "goal": "The solutions of $ax^2 + bx + c = 0$ are the $x$-intercepts of the graph.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "f9-p1-m1",
     "type": "mcq",
     "kind": "Definition",
     "stem": "The real solutions of $x^2 - 4 = 0$ are shown on the graph of $y = x^2 - 4$ as",
     "opts": [
      {
       "t": "the vertex",
       "fb": "The vertex is the turning point.",
       "ok": false,
       "y": "The turning point has height $-4$ here, so it does not make the expression $0$."
      },
      {
       "t": "the $y$-intercept",
       "fb": "That is where $x = 0$.",
       "ok": false,
       "y": "That is the single point with $x = 0$, so it gives an output and not a solution."
      },
      {
       "t": "the $x$-intercepts",
       "fb": "There $y = 0$.",
       "ok": true
      },
      {
       "t": "the axis of symmetry",
       "fb": "That is a line, not a solution.",
       "ok": false,
       "y": "The line $x = 0$ says nothing about where the height is zero."
      }
     ],
     "sol": [
      {
       "p": "A solution makes the left side $0$, so look for points of height $0$."
      },
      {
       "f": "[[plot -5 5 -5 6 | fn x^2-4 | pt -2,0 nw (−2, 0) | pt 2,0 ne (2, 0)]]",
       "c": ""
      },
      {
       "w": "$y = 0$ on the $x$-axis",
       "r": "Link the equation with the graph.",
       "rules": [
        [
         "Zeros of a function",
         "the $x$-intercepts of $y = f(x)$ are the solutions of $f(x) = 0$",
         "the zeros of $x^2 - 4$ are $-2$ and $2$"
        ]
       ],
       "y": "The height of the graph is the output, and it is $0$ exactly on the $x$-axis."
      },
      {
       "k": "Either crossing works when substituted, since each square is $4$ and $4 - 4 = 0$."
      }
     ],
     "marks": 1
    },
    {
     "id": "f9-p1-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "A parabola opens upward with vertex $(1, 2)$. How many real solutions does $y = 0$ have?",
     "hint": "sketch",
     "opts": [
      {
       "t": "infinitely many",
       "fb": "A parabola meets a line at most twice.",
       "ok": false,
       "y": "A parabola can meet a straight line twice at most."
      },
      {
       "t": "none",
       "fb": "The whole graph is above the $x$-axis.",
       "ok": true
      },
      {
       "t": "one",
       "fb": "That needs the vertex on the axis.",
       "ok": false,
       "y": "One solution needs the vertex exactly on the axis, but it is $2$ units above."
      },
      {
       "t": "two",
       "fb": "That needs the vertex below the axis.",
       "ok": false,
       "y": "Two crossings need the curve to dip below the axis, and it never does."
      }
     ],
     "sol": [
      {
       "p": "Find the lowest height of the curve and compare it with the height of the $x$-axis."
      },
      {
       "f": "[[plot -3 5 -1 8 | fn (x-1)^2+2 | pt 1,2 se (1, 2)]]",
       "c": "The lowest point is above the x-axis, so the graph never reaches y = 0."
      },
      {
       "w": "Lowest $y$ is $2 > 0$",
       "r": "Compare the vertex with the axis.",
       "rules": [
        [
         "Vertex of a parabola",
         "opens upward: the vertex is the lowest point; opens downward: the highest",
         "it opens upward, so $(1, 2)$ is the lowest point"
        ]
       ],
       "y": "A parabola turns only once, and it turns at its vertex."
      },
      {
       "k": "One such curve, $y = (x - 1)^2 + 2$, would need a square equal to $-2$ to reach the axis."
      }
     ],
     "marks": 1
    },
    {
     "id": "f9-p1-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "To solve $x^2 = 3x + 4$ by graphing, a student graphs only $y = x^2$. What is missing?",
     "opts": [
      {
       "t": "The solution is the vertex",
       "fb": "The vertex of $x^2$ is $(0,0)$.",
       "ok": false,
       "y": "The vertex of $y = x^2$ is $(0, 0)$, and $0$ does not satisfy the equation."
      },
      {
       "t": "Nothing is missing",
       "fb": "Then there is nothing to compare.",
       "ok": false,
       "y": "With only one graph there is nothing for the heights to equal."
      },
      {
       "t": "The line $y = 3x + 4$, or rearrange to $y = x^2 - 3x - 4$",
       "fb": "Both sides are needed.",
       "ok": true
      },
      {
       "t": "The point $(0, 4)$ only",
       "fb": "A line is needed.",
       "ok": false,
       "y": "One point of the line is not enough to see where the graphs meet."
      }
     ],
     "sol": [
      {
       "p": "An equation with two sides needs a graph for each side, or one graph for their difference."
      },
      {
       "f": "[[plot -5 7 -2 20 | fn x^2 | dash 3,4 | pt -1,1 w (−1, 1) | pt 4,16 e (4, 16)]]",
       "c": "The solutions are the x-values where the parabola and the line cross."
      },
      {
       "w": "$x^2 - 3x - 4 = 0$",
       "r": "Write in standard form first.",
       "rules": [
        [
         "Intersections",
         "$f(x) = g(x)$ where the two graphs meet; the solutions are the $x$-values",
         "the graphs of the two sides meet at the solutions"
        ]
       ],
       "y": "At a meeting point both graphs have the same height for the same input."
      },
      {
       "k": "At the crossing $x = 4$ both sides equal $16$."
      }
     ],
     "marks": 1
    },
    {
     "id": "f9-p1-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Read the graph",
     "stem": "[[plot -5 5 -8 7 | 1,-1,-6 | @ -2,0 3,0]]\n\nThe graph is $y = x^2 - x - 6$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Solve $x^2 - x - 6 = 0$.",
       "sol": [
        {
         "p": "The equation asks where the height of this graph is $0$."
        },
        {
         "w": "$x$-intercepts $-2$ and $3$",
         "r": "Read where the graph meets the $x$-axis.",
         "m": "M1",
         "rules": [
          [
           "Zeros of a function",
           "the $x$-intercepts of $y = f(x)$ are the solutions of $f(x) = 0$",
           "the solutions are the $x$-intercepts"
          ]
         ],
         "y": "The height of the graph is the output, and it is $0$ exactly on the $x$-axis."
        },
        {
         "w": "$x = -2, 3$",
         "r": "State both.",
         "m": "A1"
        },
        {
         "k": "Factored, $(x + 2)(x - 3)$ multiplies back to $x^2 - x - 6$."
        }
       ],
       "ans": "$x = -2, 3$"
      }
     ],
     "marks": 2
    },
    {
     "id": "f9-p1-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Rearrange first",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Solve $x^2 + 6x - 7 = 0$ and give the vertex of the related graph.",
       "sol": [
        {
         "p": "Factor to get the solutions. The vertex sits halfway between them."
        },
        {
         "w": "$(x + 7)(x - 1) = 0$, so $x = -7, 1$",
         "r": "Factor to find the intercepts.",
         "m": "M1",
         "rules": [
          [
           "Factoring a trinomial",
           "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
           "$7 + (-1) = 6$ and $7 \\times (-1) = -7$"
          ],
          [
           "Zero product property",
           "if $pq = 0$, then $p = 0$ or $q = 0$",
           "$x + 7 = 0$ or $x - 1 = 0$"
          ]
         ],
         "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end.\nTwo numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
        },
        {
         "w": "Axis $x = -3$",
         "r": "Take the midpoint of the zeros.",
         "m": "M1",
         "rules": [
          [
           "Symmetry of a parabola",
           "points at the same height are equally far from the axis, so the axis is $x = \\dfrac{p + q}{2}$",
           "$\\dfrac{-7 + 1}{2} = -3$"
          ]
         ],
         "y": "A parabola folds onto itself along its axis, so each point has a partner straight across."
        },
        {
         "w": "Vertex $(-3, -16)$",
         "r": "Put $x = -3$ into the function.",
         "m": "A1"
        },
        {
         "f": "[[plot -9 3 -18 8 | fn x^2+6x-7 | pt -7,0 ne (−7, 0) | pt 1,0 nw (1, 0) | pt -3,-16 s (−3, −16)]]",
         "c": ""
        },
        {
         "k": "In vertex form the function is $(x + 3)^2 - 16$, which agrees."
        }
       ],
       "ans": "$x = -7, 1$; $(-3, -16)$"
      }
     ],
     "marks": 3
    },
    {
     "id": "f9-p1-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "How many solutions",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "For which values of $k$ does $x^2 - 6x + k = 0$ have exactly one, two, or no real solutions?",
       "sol": [
        {
         "p": "Rewrite the left side so that the whole effect of $k$ is a move up or down."
        },
        {
         "w": "$x^2 - 6x + k = (x - 3)^2 + k - 9$",
         "r": "Write in vertex form.",
         "m": "M1",
         "rules": [
          [
           "Completing the square",
           "$x^2 + bx + \\left(\\dfrac{b}{2}\\right)^2 = \\left(x + \\dfrac{b}{2}\\right)^2$",
           "half of $-6$ is $-3$, and $(-3)^2 = 9$"
          ]
         ],
         "y": "A square of side $x + \\tfrac b2$ is made of $x^2$, two strips of $\\tfrac b2$ by $x$, and a corner square of side $\\tfrac b2$."
        },
        {
         "w": "Vertex height $k - 9$: one solution when $k = 9$",
         "r": "The vertex touches the axis.",
         "m": "A1",
         "rules": [
          [
           "Vertex form",
           "$y = a(x - h)^2 + k$, with vertex $(h, k)$",
           "the vertex is $(3, k - 9)$"
          ]
         ],
         "y": "$(x - h)^2$ is never negative and is $0$ only at $x = h$, so the turning point is there."
        },
        {
         "w": "Two when $k < 9$, none when $k > 9$",
         "r": "The graph opens upward.",
         "m": "A1"
        },
        {
         "f": "[[plot -1 7 -6 10 | fn x^2-6x+9 | fd x^2-6x+5 | fd x^2-6x+13 | tag 3,4 n k = 13 | tag 3,0 n k = 9 | tag 3,-4 s k = 5]]",
         "c": "Changing k moves the parabola up or down."
        },
        {
         "k": "The discriminant, $36 - 4k$, is positive, zero or negative in the same three cases."
        }
       ],
       "ans": "$k = 9$; $k < 9$; $k > 9$"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "What are the solutions when $k = 5$?",
       "sol": [
        {
         "p": "Put $k = 5$ into the equation and factor."
        },
        {
         "w": "$x = 1, 5$",
         "r": "Factor $(x - 1)(x - 5)$.",
         "m": "A1",
         "rules": [
          [
           "Zero product property",
           "if $pq = 0$, then $p = 0$ or $q = 0$",
           "$x - 1 = 0$ or $x - 5 = 0$"
          ]
         ],
         "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
        },
        {
         "k": "Both roots lie $2$ away from the axis $x = 3$."
        }
       ],
       "ans": "$1, 5$"
      }
     ],
     "marks": 4
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 2,
   "title": "Solving with square roots",
   "skills": "Solving quadratic equations using square roots",
   "topic": "Solving quadratics",
   "uses": [
    1,
    "f6.1"
   ],
   "goal": "Isolate the square and take both square roots.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "f9-p2-m1",
     "type": "mcq",
     "kind": "First step",
     "stem": "To solve $5x^2 - 45 = 0$,",
     "opts": [
      {
       "t": "take the square root of $5x^2 - 45$",
       "fb": "The square is not alone.",
       "ok": false,
       "y": "A root cannot be taken term by term across a subtraction."
      },
      {
       "t": "subtract $45$",
       "fb": "Add $45$ to undo $-45$.",
       "ok": false,
       "y": "Subtracting $45$ would give $5x^2 - 90 = 0$."
      },
      {
       "t": "divide by $x$",
       "fb": "That loses solutions.",
       "ok": false,
       "y": "Dividing by $x$ still leaves an $x$, and it can throw away roots."
      },
      {
       "t": "add $45$ and divide by $5$ to get $x^2 = 9$",
       "fb": "Isolate the square first.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "There is no single $x$ term, so get $x^2$ by itself."
      },
      {
       "w": "$x^2 = 9$, $x = \\pm 3$",
       "r": "Isolate, then take both roots.",
       "rules": [
        [
         "Solving with even powers",
         "if $x^n = k$, $n$ is even and $k > 0$, then $x = \\pm\\sqrt[n]{k}$",
         "the power is $2$ and the number is $9$"
        ]
       ],
       "y": "An even power removes the sign, so a positive and a negative number both give $k$."
      },
      {
       "f": "[[nl -5 5 1 | {-3} U {3}]]",
       "c": "Two numbers have the square $9$."
      },
      {
       "k": "Five times $9$ is $45$, whether $x$ is $3$ or $-3$."
      }
     ],
     "marks": 1
    },
    {
     "id": "f9-p2-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "How many real solutions does $9x^2 + 4 = 0$ have?",
     "opts": [
      {
       "t": "two",
       "fb": "There is no real square root of a negative.",
       "ok": false,
       "y": "Treated $x^2 = -\\dfrac49$ as if it had the roots $\\pm\\dfrac23$."
      },
      {
       "t": "infinitely many",
       "fb": "Only two at most.",
       "ok": false,
       "y": "A squared equation can never have an endless list of roots."
      },
      {
       "t": "one",
       "fb": "A square is never negative.",
       "ok": false,
       "y": "A single solution needs $x^2 = 0$, but here $x^2$ would be negative."
      },
      {
       "t": "none",
       "fb": "$x^2 = -\\tfrac49$ is impossible for real numbers.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Isolate $x^2$ and ask whether a square can equal that number."
      },
      {
       "f": "[[plot -3 3 -2 20 | fn 9x^2+4 | pt 0,4 se (0, 4)]]",
       "c": "The graph of y = 9x² + 4 stays above the x-axis."
      },
      {
       "w": "$x^2$ would have to equal $-\\dfrac49$",
       "r": "Isolate the square.",
       "rules": [
        [
         "A square is never negative",
         "$u^2 \\ge 0$ for every real number $u$",
         "no real $x$ has $x^2 = -\\dfrac49$"
        ]
       ],
       "y": "A positive times a positive is positive, and so is a negative times a negative."
      },
      {
       "k": "The smallest value of $9x^2 + 4$ is $4$, at $x = 0$, so it never gets down to $0$."
      }
     ],
     "marks": 1
    },
    {
     "id": "f9-p2-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student solves $(x + 3)^2 = 64$ and gets $x = 5$ only. What is missing?",
     "opts": [
      {
       "t": "The answer $x = 61$",
       "fb": "Take the square root first.",
       "ok": false,
       "y": "Subtracted $3$ from $64$ before dealing with the square."
      },
      {
       "t": "The value $x = -5$",
       "fb": "$-5 + 3 = -2$.",
       "ok": false,
       "y": "$-5$ gives $(-2)^2 = 4$, not $64$."
      },
      {
       "t": "Nothing",
       "fb": "There are two solutions.",
       "ok": false,
       "y": "Stopped at the positive root and lost a solution."
      },
      {
       "t": "The negative root: $x + 3 = -8$, so $x = -11$",
       "fb": "Both $8$ and $-8$ square to $64$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "A square equals $64$ in two ways, so write both."
      },
      {
       "f": "[[nl -12 8 2 | {-11} U {5}]]",
       "c": "Both numbers are 8 units from −3."
      },
      {
       "w": "$x + 3 = \\pm 8$",
       "r": "Take both roots.",
       "rules": [
        [
         "Solving with even powers",
         "if $x^n = k$, $n$ is even and $k > 0$, then $x = \\pm\\sqrt[n]{k}$",
         "the squared quantity is $x + 3$"
        ]
       ],
       "y": "An even power removes the sign, so a positive and a negative number both give $k$."
      },
      {
       "k": "Because $(-8)^2$ is $64$, $x = -11$ works just as well as $x = 5$."
      }
     ],
     "marks": 1
    },
    {
     "id": "f9-p2-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Isolate and root",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Solve $x^2 = 49$.",
       "sol": [
        {
         "p": "Undo the square with a square root, remembering that two numbers share a square."
        },
        {
         "w": "$x = \\pm\\sqrt{49}$",
         "r": "Take both square roots.",
         "m": "M1"
        },
        {
         "w": "$x = \\pm 7$",
         "r": "Evaluate the root.",
         "m": "A1",
         "rules": [
          [
           "Solving with even powers",
           "if $x^n = k$, $n$ is even and $k > 0$, then $x = \\pm\\sqrt[n]{k}$",
           "$49$ is positive"
          ]
         ],
         "y": "An even power removes the sign, so a positive and a negative number both give $k$."
        },
        {
         "f": "[[nl -9 9 1 | {-7} U {7}]]",
         "c": "Two numbers have the square $49$."
        },
        {
         "k": "Both $7 \\times 7$ and $(-7) \\times (-7)$ make $49$."
        }
       ],
       "ans": "$x = \\pm 7$"
      }
     ],
     "marks": 2
    },
    {
     "id": "f9-p2-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Bracket squared",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Solve $2(x - 1)^2 = 50$.",
       "sol": [
        {
         "p": "Peel away the operations from the outside: the $2$, then the square, then the $-1$."
        },
        {
         "w": "$(x - 1)^2 = 25$",
         "r": "Divide by $2$.",
         "m": "M1"
        },
        {
         "w": "$x - 1 = \\pm 5$",
         "r": "Take both roots.",
         "m": "M1",
         "rules": [
          [
           "Solving with even powers",
           "if $x^n = k$, $n$ is even and $k > 0$, then $x = \\pm\\sqrt[n]{k}$",
           "the whole bracket is squared"
          ]
         ],
         "y": "An even power removes the sign, so a positive and a negative number both give $k$."
        },
        {
         "w": "$x = 6$ or $x = -4$",
         "r": "Add $1$.",
         "m": "A1"
        },
        {
         "f": "[[plot -6 8 -10 60 | fn 2(x-1)^2 | dash 0,50 | pt -4,50 sw (−4, 50) | pt 6,50 se (6, 50)]]",
         "c": ""
        },
        {
         "k": "The two answers are the same distance, $5$, from $1$."
        }
       ],
       "ans": "$x = 6, -4$"
      }
     ],
     "marks": 3
    },
    {
     "id": "f9-p2-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "A garden bed",
     "stem": "A garden bed has sides $(x - 2)$ m and $(x + 2)$ m and area $32$ m².\n\n[[geo auto 220 120 | poly 0,0 8,0 8,4 0,4 | side 8,0 0,0 (x + 2) m | side 8,4 8,0 (x − 2) m | name 4,2 32 m²]]",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find the dimensions.",
       "sol": [
        {
         "p": "Area is the product of the sides, and this product simplifies to a difference of squares."
        },
        {
         "w": "$(x - 2)(x + 2) = x^2 - 4$",
         "r": "Multiply the sides.",
         "m": "M1",
         "rules": [
          [
           "Difference of squares",
           "$(a + b)(a - b) = a^2 - b^2$",
           "$a = x$, $b = 2$"
          ]
         ],
         "y": "Multiplying out gives $a^2 - ab + ab - b^2$, and the two middle terms cancel."
        },
        {
         "w": "$x^2 = 36$, so $x = 6$",
         "r": "Set equal to $32$; take the positive root.",
         "m": "M1",
         "rules": [
          [
           "Area of a rectangle",
           "$A = lw$",
           "$x^2 - 4 = 32$"
          ]
         ],
         "y": "The unit squares fit in $w$ rows of $l$ squares each."
        },
        {
         "w": "$4$ m by $8$ m",
         "r": "Put $x = 6$ into each side.",
         "m": "A1"
        },
        {
         "k": "The sides $8$ and $4$ differ by $4$, just as $x + 2$ and $x - 2$ do."
        }
       ],
       "ans": "$4 \\times 8$ m"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Solve $(2x + 1)^2 = 18$ exactly.",
       "sol": [
        {
         "p": "The square is already alone, so take both roots and then solve the linear part."
        },
        {
         "w": "$2x + 1 = \\pm 3\\sqrt2$",
         "r": "Take both roots and simplify.",
         "m": "M1",
         "rules": [
          [
           "Product of roots",
           "$\\sqrt[n]{ab} = \\sqrt[n]{a} \\cdot \\sqrt[n]{b}$",
           "$\\sqrt{18} = \\sqrt9\\,\\sqrt2 = 3\\sqrt2$"
          ]
         ],
         "y": "Raise $\\sqrt[n]{a} \\cdot \\sqrt[n]{b}$ to the power $n$ and you get $ab$, so it is the $n$th root of $ab$."
        },
        {
         "w": "$x = \\dfrac{-1 \\pm 3\\sqrt2}{2}$",
         "r": "Subtract $1$ and halve.",
         "m": "A1"
        },
        {
         "k": "Putting the answer back turns $2x + 1$ into $\\pm 3\\sqrt2$, whose square is $9 \\times 2 = 18$."
        }
       ],
       "ans": "$\\dfrac{-1 \\pm 3\\sqrt2}{2}$"
      }
     ],
     "marks": 5
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 3,
   "title": "Completing the square",
   "skills": "Solving quadratic equations by completing the square",
   "topic": "Solving quadratics",
   "uses": [
    2,
    "f7.4"
   ],
   "goal": "Make a perfect square, then take square roots.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "f9-p3-m1",
     "type": "mcq",
     "kind": "First step",
     "stem": "To complete the square for $x^2 + 8x$, you add",
     "opts": [
      {
       "t": "$16$",
       "fb": "Half of $8$ is $4$, and $4^2 = 16$.",
       "ok": true
      },
      {
       "t": "$64$",
       "fb": "Halve first.",
       "ok": false,
       "y": "Squared all of $8$ without halving it first."
      },
      {
       "t": "$4$",
       "fb": "Square the half.",
       "ok": false,
       "y": "Halved $8$ but forgot to square the result."
      },
      {
       "t": "$8$",
       "fb": "Halve $b$ before squaring.",
       "ok": false,
       "y": "Used the coefficient itself instead of the square of half of it."
      }
     ],
     "sol": [
      {
       "p": "Half the middle coefficient goes in the bracket, and its square fills the missing corner."
      },
      {
       "f": "[[area x 4 | x 4 | x² 4x ; 4x 16]]",
       "c": "Half of 8 goes on each side. The missing corner is 4 × 4 = 16."
      },
      {
       "w": "$\\left(\\dfrac{8}{2}\\right)^2 = 16$",
       "r": "Halve, then square.",
       "rules": [
        [
         "Completing the square",
         "$x^2 + bx + \\left(\\dfrac{b}{2}\\right)^2 = \\left(x + \\dfrac{b}{2}\\right)^2$",
         "the number on $x$ is $8$"
        ]
       ],
       "y": "A square of side $x + \\tfrac b2$ is made of $x^2$, two strips of $\\tfrac b2$ by $x$, and a corner square of side $\\tfrac b2$."
      },
      {
       "k": "The result, $x^2 + 8x + 16$, factors as $(x + 4)^2$."
      }
     ],
     "marks": 1
    },
    {
     "id": "f9-p3-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Which $b$ makes $x^2 + bx + 81$ a perfect square?",
     "opts": [
      {
       "t": "$18$ or $-18$",
       "fb": "$(x \\pm 9)^2 = x^2 \\pm 18x + 81$.",
       "ok": true
      },
      {
       "t": "$9$ only",
       "fb": "The middle term is twice $9$.",
       "ok": false,
       "y": "Matched $9$ to $b$, but the middle term holds two copies of $9x$."
      },
      {
       "t": "$162$",
       "fb": "Twice $9$, not twice $81$.",
       "ok": false,
       "y": "Doubled $81$ instead of its square root."
      },
      {
       "t": "$81$",
       "fb": "The constant is $9^2$.",
       "ok": false,
       "y": "That is the constant term, the square of the number in the bracket."
      }
     ],
     "sol": [
      {
       "p": "A perfect square here comes from $(x + 9)^2$ or $(x - 9)^2$, so expand both."
      },
      {
       "f": "[[area x 9 | x 9 | x² 9x ; 9x 81]]",
       "c": "The two middle boxes give $18x$. With $-9$ on both sides they give $-18x$."
      },
      {
       "w": "$b = \\pm 2\\sqrt{81}$",
       "r": "Use the square pattern.",
       "rules": [
        [
         "Square of a binomial",
         "$(a \\pm b)^2 = a^2 \\pm 2ab + b^2$",
         "$(x \\pm 9)^2 = x^2 \\pm 18x + 81$"
        ]
       ],
       "y": "The bracket times itself has four products: $a^2$, two matching products $ab$ with the same sign, and $b^2$."
      },
      {
       "k": "Testing $x = 1$ with the minus sign, $(1 - 9)^2$ and $1 - 18 + 81$ are both $64$."
      }
     ],
     "marks": 1
    },
    {
     "id": "f9-p3-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student writes $x^2 + 6x = 7$ as $(x + 3)^2 = 7$. What is wrong?",
     "opts": [
      {
       "t": "The $9$ added on the left must be added on the right: $(x + 3)^2 = 16$",
       "fb": "Keep the equation balanced.",
       "ok": true
      },
      {
       "t": "The $7$ should be subtracted from $9$",
       "fb": "Add $9$ to both sides.",
       "ok": false,
       "y": "The $9$ is added to the $7$, since both sides must grow together."
      },
      {
       "t": "The bracket should be $(x + 6)^2$",
       "fb": "Use half of $6$.",
       "ok": false,
       "y": "Expanding $(x + 6)^2$ would give $12x$, not $6x$."
      },
      {
       "t": "Nothing is wrong",
       "fb": "$(x+3)^2$ equals $x^2 + 6x + 9$.",
       "ok": false,
       "y": "That expansion is true, but then the right side must gain the $9$ too."
      }
     ],
     "sol": [
      {
       "p": "Writing the square means adding $9$ on the left, so add it on the right."
      },
      {
       "f": "[[area x 3 | x 3 | x² 3x ; 3x 9]]",
       "c": "The corner of area 9 completes the square, so 9 is added to both sides."
      },
      {
       "w": "$x^2 + 6x + 9 = 16$",
       "r": "Add to both sides.",
       "rules": [
        [
         "Completing the square",
         "$x^2 + bx + \\left(\\dfrac{b}{2}\\right)^2 = \\left(x + \\dfrac{b}{2}\\right)^2$",
         "the number on $x$ is $6$, so the corner is $9$"
        ]
       ],
       "y": "A square of side $x + \\tfrac b2$ is made of $x^2$, two strips of $\\tfrac b2$ by $x$, and a corner square of side $\\tfrac b2$."
      },
      {
       "k": "The value $x = 1$ solves the start, $1 + 6 = 7$, and also gives $(1 + 3)^2 = 16$."
      }
     ],
     "marks": 1
    },
    {
     "id": "f9-p3-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Even middle term",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Solve $x^2 + 2x = 15$ by completing the square.",
       "sol": [
        {
         "p": "The left side is most of a square: add the missing corner to both sides."
        },
        {
         "f": "[[area x 1 | x 1 | x² x ; x 1]]",
         "c": "The corner that completes the square has area 1."
        },
        {
         "w": "$x^2 + 2x + 1 = 16$",
         "r": "Add $1$ to both sides.",
         "m": "M1",
         "rules": [
          [
           "Completing the square",
           "$x^2 + bx + \\left(\\dfrac{b}{2}\\right)^2 = \\left(x + \\dfrac{b}{2}\\right)^2$",
           "the number on $x$ is $2$, so the corner is $1$"
          ]
         ],
         "y": "A square of side $x + \\tfrac b2$ is made of $x^2$, two strips of $\\tfrac b2$ by $x$, and a corner square of side $\\tfrac b2$."
        },
        {
         "w": "$(x + 1)^2 = 16$, so $x + 1 = \\pm 4$",
         "r": "Write as a square and take roots.",
         "m": "M1"
        },
        {
         "w": "$x = 3$ or $x = -5$",
         "r": "Subtract $1$.",
         "m": "A1"
        },
        {
         "f": "[[plot -7 5 -18 6 | fn x^2+2x-15 | pt -5,0 ne (−5, 0) | pt 3,0 nw (3, 0)]]",
         "c": ""
        },
        {
         "k": "Back in the question, $9 + 6$ and $25 - 10$ both equal $15$."
        }
       ],
       "ans": "$x = 3, -5$"
      }
     ],
     "marks": 3
    },
    {
     "id": "f9-p3-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Surd answers",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "Solve $x^2 - 8x + 11 = 0$.",
       "sol": [
        {
         "p": "No pair of whole numbers works, so complete the square."
        },
        {
         "w": "$x^2 - 8x = -11$",
         "r": "Move the constant.",
         "m": "M1"
        },
        {
         "w": "$(x - 4)^2 = 5$",
         "r": "Add $16$ to both sides.",
         "m": "M1",
         "rules": [
          [
           "Completing the square",
           "$x^2 + bx + \\left(\\dfrac{b}{2}\\right)^2 = \\left(x + \\dfrac{b}{2}\\right)^2$",
           "half of $-8$ is $-4$"
          ]
         ],
         "y": "A square of side $x + \\tfrac b2$ is made of $x^2$, two strips of $\\tfrac b2$ by $x$, and a corner square of side $\\tfrac b2$."
        },
        {
         "w": "$x - 4 = \\pm\\sqrt5$",
         "r": "Take both roots.",
         "m": "A1"
        },
        {
         "w": "$x = 4 \\pm \\sqrt5$",
         "r": "Add $4$.",
         "m": "A1"
        },
        {
         "f": "[[plot -1 9 -7 6 | fn x^2-8x+11 | pt 1.764,0 ne 4 − √5 | pt 6.236,0 nw 4 + √5]]",
         "c": ""
        },
        {
         "k": "The two roots add to $8$, the opposite of the coefficient of $x$."
        }
       ],
       "ans": "$4 \\pm \\sqrt5$"
      }
     ],
     "marks": 4
    },
    {
     "id": "f9-p3-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Leading coefficient",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "Solve $3x^2 + 18x - 48 = 0$ by completing the square.",
       "sol": [
        {
         "p": "Divide through by $3$ first, so that the $x^2$ term has coefficient $1$."
        },
        {
         "w": "$x^2 + 6x = 16$",
         "r": "Divide by $3$ and move the constant.",
         "m": "M1"
        },
        {
         "w": "$(x + 3)^2 = 25$",
         "r": "Add $9$ to both sides.",
         "m": "M1",
         "rules": [
          [
           "Completing the square",
           "$x^2 + bx + \\left(\\dfrac{b}{2}\\right)^2 = \\left(x + \\dfrac{b}{2}\\right)^2$",
           "the number on $x$ is now $6$"
          ]
         ],
         "y": "A square of side $x + \\tfrac b2$ is made of $x^2$, two strips of $\\tfrac b2$ by $x$, and a corner square of side $\\tfrac b2$."
        },
        {
         "w": "$x + 3 = \\pm 5$",
         "r": "Take both roots.",
         "m": "A1"
        },
        {
         "w": "$x = 2$ or $x = -8$",
         "r": "Subtract $3$.",
         "m": "A1"
        },
        {
         "k": "The root $2$ fits the first equation, as $12 + 36 - 48$ is $0$."
        }
       ],
       "ans": "$x = 2, -8$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the minimum value of $x^2 + 5x + 1$.",
       "sol": [
        {
         "p": "Completing the square shows the smallest value without any graphing."
        },
        {
         "w": "$\\left(x + \\dfrac52\\right)^2 - \\dfrac{21}{4}$",
         "r": "Complete the square.",
         "m": "M1",
         "rules": [
          [
           "Completing the square",
           "$x^2 + bx + \\left(\\dfrac{b}{2}\\right)^2 = \\left(x + \\dfrac{b}{2}\\right)^2$",
           "half of $5$ is $\\dfrac52$"
          ]
         ],
         "y": "A square of side $x + \\tfrac b2$ is made of $x^2$, two strips of $\\tfrac b2$ by $x$, and a corner square of side $\\tfrac b2$."
        },
        {
         "w": "Minimum $-\\dfrac{21}{4}$",
         "r": "The square is at least $0$.",
         "m": "A1",
         "rules": [
          [
           "A square is never negative",
           "$u^2 \\ge 0$ for every real number $u$",
           "the squared bracket cannot go below $0$"
          ]
         ],
         "y": "A positive times a positive is positive, and so is a negative times a negative."
        },
        {
         "f": "[[plot -7 2 -7 6 | fn x^2+5x+1 | pt -2.5,-5.25 s | tag -2.5,-5.25 e (−5/2, −21/4)]]",
         "c": ""
        },
        {
         "k": "At $x = -2.5$ the expression is $6.25 - 12.5 + 1 = -5.25$."
        }
       ],
       "ans": "$-\\tfrac{21}{4}$"
      }
     ],
     "marks": 6
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 4,
   "title": "The quadratic formula",
   "skills": "Solving quadratic equations using the quadratic formula",
   "topic": "Solving quadratics",
   "uses": [
    3
   ],
   "goal": "Solve any quadratic and use the discriminant to count solutions.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "f9-p4-m1",
     "type": "mcq",
     "kind": "Definition",
     "stem": "The quadratic formula for $ax^2 + bx + c = 0$ is",
     "opts": [
      {
       "t": "$x = \\dfrac{b \\pm \\sqrt{b^2 - 4ac}}{2a}$",
       "fb": "The sign of $b$ is negative.",
       "ok": false,
       "y": "Lost the minus sign in front of the first $b$."
      },
      {
       "t": "$x = \\dfrac{-b \\pm \\sqrt{b^2 + 4ac}}{2a}$",
       "fb": "The sign is minus $4ac$.",
       "ok": false,
       "y": "Added $4ac$ under the root, which changes the number of real roots."
      },
      {
       "t": "$x = -b \\pm \\dfrac{\\sqrt{b^2 - 4ac}}{2a}$",
       "fb": "$-b$ is over $2a$ too.",
       "ok": false,
       "y": "Only the root is divided by $2a$ here, so $-b$ is left out of the fraction."
      },
      {
       "t": "$x = \\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$",
       "fb": "The whole numerator is over $2a$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Recall it as a single fraction: everything on top sits over $2a$."
      },
      {
       "w": "$x = \\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$",
       "r": "Recall the formula.",
       "rules": [
        [
         "Quadratic formula",
         "if $ax^2 + bx + c = 0$ and $a \\ne 0$, then $x = \\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$",
         "it solves $ax^2 + bx + c = 0$"
        ]
       ],
       "y": "It is what completing the square gives when it is done once with the letters $a$, $b$ and $c$."
      },
      {
       "k": "For $x^2 - 5x + 6 = 0$ it gives $\\dfrac{5 \\pm 1}{2}$, which is $3$ and $2$."
      }
     ],
     "marks": 1
    },
    {
     "id": "f9-p4-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "If $b^2 - 4ac < 0$, the equation has",
     "opts": [
      {
       "t": "infinitely many",
       "fb": "A quadratic has at most two.",
       "ok": false,
       "y": "The formula can give two values at most."
      },
      {
       "t": "one solution",
       "fb": "That is when the discriminant is $0$.",
       "ok": false,
       "y": "One root happens only when the value under the root is exactly $0$."
      },
      {
       "t": "two solutions",
       "fb": "That needs a positive discriminant.",
       "ok": false,
       "y": "Two real roots need a positive number under the root."
      },
      {
       "t": "no real solutions",
       "fb": "A negative number has no real square root.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "The square root of the discriminant is where the two answers come from."
      },
      {
       "f": "[[plot -3 5 -1 8 | fn x^2-2x+3]]",
       "c": "An example with b² − 4ac < 0: the graph never meets the x-axis."
      },
      {
       "w": "$\\sqrt{\\text{negative}}$ is not real",
       "r": "Look under the root.",
       "rules": [
        [
         "Discriminant test",
         "$b^2 - 4ac > 0$: two real solutions; $= 0$: one; $< 0$: none",
         "$b^2 - 4ac$ is below $0$"
        ]
       ],
       "y": "The solutions use $\\pm\\sqrt{b^2 - 4ac}$, and a negative number has no real square root."
      },
      {
       "k": "For $x^2 - 2x + 3$ the value is $4 - 12 = -8$, and its graph stays above the axis."
      }
     ],
     "marks": 1
    },
    {
     "id": "f9-p4-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "For $x^2 - 5x - 9 = -3$, a student uses $c = -9$. What is wrong?",
     "opts": [
      {
       "t": "$c$ is $+9$",
       "fb": "The sign stays with the term.",
       "ok": false,
       "y": "The sign of $-9$ is already right, and the trouble is the $-3$."
      },
      {
       "t": "$b$ is $5$",
       "fb": "$b = -5$.",
       "ok": false,
       "y": "$b$ carries its sign, so it is $-5$."
      },
      {
       "t": "First move $-3$: $x^2 - 5x - 6 = 0$, so $c = -6$",
       "fb": "The equation must equal $0$.",
       "ok": true
      },
      {
       "t": "Nothing is wrong",
       "fb": "The right side is not zero.",
       "ok": false,
       "y": "The formula only works when one side is $0$."
      }
     ],
     "sol": [
      {
       "p": "The formula assumes a right side of $0$, so fix that before naming $a$, $b$ and $c$."
      },
      {
       "w": "$x^2 - 5x - 6 = 0$",
       "r": "Make one side zero."
      },
      {
       "k": "The root $x = 6$ satisfies the original, because $36 - 30 - 9 = -3$."
      }
     ],
     "marks": 1
    },
    {
     "id": "f9-p4-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Use the formula",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Solve $2x^2 + 7x + 5 = 0$.",
       "sol": [
        {
         "p": "With a number other than $1$ on $x^2$, the formula avoids guessing factors."
        },
        {
         "w": "$x = \\dfrac{-7 \\pm \\sqrt{49 - 40}}{4}$",
         "r": "Substitute $a = 2$, $b = 7$, $c = 5$.",
         "m": "M1",
         "rules": [
          [
           "Quadratic formula",
           "if $ax^2 + bx + c = 0$ and $a \\ne 0$, then $x = \\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$",
           "$a = 2$, $b = 7$, $c = 5$"
          ]
         ],
         "y": "It is what completing the square gives when it is done once with the letters $a$, $b$ and $c$."
        },
        {
         "w": "$x = \\dfrac{-7 \\pm 3}{4}$",
         "r": "Simplify the root.",
         "m": "M1"
        },
        {
         "w": "$x = -1$ or $x = -\\dfrac52$",
         "r": "Work out both values.",
         "m": "A1"
        },
        {
         "f": "[[plot -5 2 -3 6 | fn 2x^2+7x+5 | pt -2.5,0 ne −5/2 | pt -1,0 nw −1]]",
         "c": ""
        },
        {
         "k": "The roots multiply to $\\dfrac52$, which is the constant divided by the number on $x^2$."
        }
       ],
       "ans": "$x = -1, -\\tfrac52$"
      }
     ],
     "marks": 3
    },
    {
     "id": "f9-p4-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Exact answers",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Solve $5x^2 - 8x = -3$.",
       "sol": [
        {
         "p": "Get $0$ on one side before reading the three numbers."
        },
        {
         "w": "$5x^2 - 8x + 3 = 0$",
         "r": "Move $-3$ to the left.",
         "m": "M1"
        },
        {
         "w": "$x = \\dfrac{8 \\pm \\sqrt{64 - 60}}{10}$",
         "r": "Put the values into the quadratic formula.",
         "m": "M1",
         "rules": [
          [
           "Quadratic formula",
           "if $ax^2 + bx + c = 0$ and $a \\ne 0$, then $x = \\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$",
           "$a = 5$, $b = -8$, $c = 3$"
          ]
         ],
         "y": "It is what completing the square gives when it is done once with the letters $a$, $b$ and $c$."
        },
        {
         "w": "$x = 1$ or $x = \\dfrac35$",
         "r": "Work out both values.",
         "m": "A1"
        },
        {
         "k": "Since $(5x - 3)(x - 1)$ expands to $5x^2 - 8x + 3$, the roots agree."
        }
       ],
       "ans": "$x = 1, \\tfrac35$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "How many real solutions has $x^2 - 5x + 8 = 0$?",
       "sol": [
        {
         "p": "Only the number of roots is asked, so the discriminant is enough."
        },
        {
         "w": "$25 - 32 = -7 < 0$",
         "r": "Find the discriminant.",
         "m": "M1",
         "rules": [
          [
           "Discriminant test",
           "$b^2 - 4ac > 0$: two real solutions; $= 0$: one; $< 0$: none",
           "$b^2 - 4ac = (-5)^2 - 4(1)(8)$"
          ]
         ],
         "y": "The solutions use $\\pm\\sqrt{b^2 - 4ac}$, and a negative number has no real square root."
        },
        {
         "w": "None",
         "r": "A negative discriminant gives no real roots.",
         "m": "A1"
        },
        {
         "f": "[[plot -2 7 -1 9 | fn x^2-5x+8]]",
         "c": "The graph never meets the x-axis."
        },
        {
         "k": "The lowest point is at $x = 2.5$, where the height is $1.75$, still above the axis."
        }
       ],
       "ans": "None"
      }
     ],
     "marks": 5
    },
    {
     "id": "f9-p4-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "A batted ball",
     "stem": "A ball's height in feet after $t$ seconds is $h = -16t^2 + 48t + 5$.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "How long is it in the air?",
       "sol": [
        {
         "p": "The ball stays up until its height returns to $0$, so solve $h = 0$."
        },
        {
         "w": "$0 = -16t^2 + 48t + 5$",
         "r": "Set $h = 0$.",
         "m": "M1"
        },
        {
         "w": "$t = \\dfrac{-48 \\pm \\sqrt{2304 + 320}}{-32}$",
         "r": "Put the values into the quadratic formula.",
         "m": "M1",
         "rules": [
          [
           "Quadratic formula",
           "if $ax^2 + bx + c = 0$ and $a \\ne 0$, then $x = \\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$",
           "$a = -16$, $b = 48$, $c = 5$"
          ]
         ],
         "y": "It is what completing the square gives when it is done once with the letters $a$, $b$ and $c$."
        },
        {
         "w": "$t \\approx 3.10$ s",
         "r": "Take the positive value.",
         "m": "A1"
        },
        {
         "f": "[[plot 0 4 0 50 | fn -16x^2+48x+5 ; 0 3.101 | pt 0,5 e (0, 5) | pt 3.1,0 ne (3.10, 0) | xl time (s) | yl height (ft)]]",
         "c": ""
        },
        {
         "k": "The rejected root is about $-0.10$ s, a time before the ball was hit."
        }
       ],
       "ans": "About $3.10$ s"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "For which $k$ does $x^2 + kx + 9 = 0$ have exactly one solution?",
       "sol": [
        {
         "p": "One repeated root happens exactly when the discriminant is $0$."
        },
        {
         "w": "$k^2 - 36 = 0$",
         "r": "Set the discriminant to $0$.",
         "m": "M1",
         "rules": [
          [
           "Discriminant",
           "$b^2 - 4ac = 0$ gives one repeated root",
           "with $a = 1$, $b = k$ and $c = 9$"
          ]
         ],
         "y": "The quadratic formula adds and subtracts $\\sqrt{b^2 - 4ac}$. If that is $0$, both roots are the same."
        },
        {
         "w": "$k = \\pm 6$",
         "r": "Take both roots.",
         "m": "A1"
        },
        {
         "k": "With $k = 6$ the equation is $(x + 3)^2 = 0$, and with $k = -6$ it is $(x - 3)^2 = 0$."
        }
       ],
       "ans": "$k = \\pm 6$"
      }
     ],
     "marks": 5
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 5,
   "title": "Linear and quadratic systems",
   "skills": "Solving systems of linear and quadratic equations",
   "topic": "Solving quadratics",
   "uses": [
    4,
    "f4.2"
   ],
   "goal": "Substitute the line into the parabola and solve.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "f9-p5-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "A line and a parabola can meet in",
     "opts": [
      {
       "t": "exactly $2$ points",
       "fb": "The line may miss the parabola.",
       "ok": false,
       "y": "A line below the parabola misses it altogether."
      },
      {
       "t": "$0$, $1$ or $2$ points",
       "fb": "Substituting gives a quadratic.",
       "ok": true
      },
      {
       "t": "at most $1$ point",
       "fb": "A line can cross twice.",
       "ok": false,
       "y": "A steep enough line cuts both arms, giving two points."
      },
      {
       "t": "any number of points",
       "fb": "A quadratic has at most two roots.",
       "ok": false,
       "y": "Substituting leaves a degree two equation, which caps the count."
      }
     ],
     "sol": [
      {
       "p": "Replacing $y$ leaves one quadratic, and its root count is the point count."
      },
      {
       "f": "[[plot -4 4 -4 7 | fn x^2 | dash 1,2 | dash 2,-1 | dash 1,-2.5]]",
       "c": "The three dashed lines meet the parabola at 2, 1 and 0 points."
      },
      {
       "w": "A quadratic has $0$, $1$ or $2$ real roots",
       "r": "Think about the substituted equation.",
       "rules": [
        [
         "Discriminant test",
         "$b^2 - 4ac > 0$: two real solutions; $= 0$: one; $< 0$: none",
         "its sign picks two, one or no roots"
        ]
       ],
       "y": "The solutions use $\\pm\\sqrt{b^2 - 4ac}$, and a negative number has no real square root."
      },
      {
       "k": "Flat lines show all three: $y = 1$ cuts $y = x^2$ twice, $y = 0$ once and $y = -1$ never."
      }
     ],
     "marks": 1
    },
    {
     "id": "f9-p5-m2",
     "type": "mcq",
     "kind": "First step",
     "stem": "For $y = x^2$ and $y = 5x + 24$, first",
     "opts": [
      {
       "t": "set $x = 0$",
       "fb": "That finds intercepts only.",
       "ok": false,
       "y": "Putting $x = 0$ only finds where each graph crosses the $y$-axis."
      },
      {
       "t": "set $x^2 = 5x + 24$",
       "fb": "Both equal $y$.",
       "ok": true
      },
      {
       "t": "multiply the equations",
       "fb": "This is not needed.",
       "ok": false,
       "y": "Multiplying makes the equation harder and removes nothing."
      },
      {
       "t": "add the two equations",
       "fb": "That keeps both variables.",
       "ok": false,
       "y": "Adding gives $2y = x^2 + 5x + 24$, which still has two unknowns."
      }
     ],
     "sol": [
      {
       "p": "At a shared point both equations give the same $y$."
      },
      {
       "f": "[[plot -6 11 -10 80 | fn x^2 | fd 5*x+24 | pt -3,9 nw | pt 8,64 nw]]",
       "c": "At a crossing the two $y$-values are equal, so set the two expressions equal."
      },
      {
       "w": "$x^2 - 5x - 24 = 0$",
       "r": "Set the expressions equal.",
       "rules": [
        [
         "Substitution",
         "if two expressions are equal, one can replace the other",
         "$x^2$ replaces $y$ in the line"
        ]
       ],
       "y": "Equal things have the same value, so swapping them changes nothing."
      },
      {
       "k": "Factoring gives $(x - 8)(x + 3)$, so the two graphs meet twice."
      }
     ],
     "marks": 1
    },
    {
     "id": "f9-p5-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student solves the system $y = x^2$ and $y = 5x + 24$, and gives the answer $x = -3$ and $x = 8$. What is missing?",
     "opts": [
      {
       "t": "Nothing",
       "fb": "A system needs pairs.",
       "ok": false,
       "y": "A solution of a system is an ordered pair, not one number."
      },
      {
       "t": "The $y$-values: each solution is a point",
       "fb": "Put each $x$ into one equation.",
       "ok": true
      },
      {
       "t": "A third $x$",
       "fb": "A quadratic has two roots.",
       "ok": false,
       "y": "A degree two equation has no third root to find."
      },
      {
       "t": "The vertex",
       "fb": "That is not a solution.",
       "ok": false,
       "y": "The vertex is not on the line here, so it solves nothing."
      }
     ],
     "sol": [
      {
       "p": "A system has two unknowns, so each answer needs both."
      },
      {
       "f": "[[plot -6 11 -10 80 | fn x^2 | fd 5*x+24 | pt -3,9 nw (−3, ?) | pt 8,64 nw (8, ?)]]",
       "c": "A solution of the system is a point, so it needs a $y$-value."
      },
      {
       "w": "$(-3)^2 = 9$ and $8^2 = 64$",
       "r": "A solution is a point $(x, y)$, so find $y$ for each $x$."
      },
      {
       "w": "$(-3, 9)$ and $(8, 64)$",
       "r": "Write each pair together.",
       "rules": [
        [
         "Solution of a system",
         "the values that make both equations true at once",
         "each $x$ needs its matching $y$"
        ]
       ],
       "y": "On a graph those values are a point on both lines, which is where the lines cross."
      },
      {
       "k": "The line gives the same heights: $5(-3) + 24 = 9$ and $5(8) + 24 = 64$."
      }
     ],
     "marks": 1
    },
    {
     "id": "f9-p5-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Substitute",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Solve $y = x^2$ and $y = x + 6$.",
       "sol": [
        {
         "p": "Set the two expressions for $y$ equal, solve for $x$, then find each $y$."
        },
        {
         "w": "$x^2 - x - 6 = 0$",
         "r": "Set the expressions equal.",
         "m": "M1",
         "rules": [
          [
           "Substitution",
           "if two expressions are equal, one can replace the other",
           "$x^2 = x + 6$"
          ]
         ],
         "y": "Equal things have the same value, so swapping them changes nothing."
        },
        {
         "w": "$x = 3$ or $x = -2$",
         "r": "Write the left side as two brackets.",
         "m": "M1",
         "rules": [
          [
           "Factoring a trinomial",
           "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
           "$(x - 3)(x + 2) = 0$"
          ]
         ],
         "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
        },
        {
         "w": "$(3, 9)$ and $(-2, 4)$",
         "r": "Find each $y$.",
         "m": "A1"
        },
        {
         "f": "[[plot -5 6 -2 12 | fn x^2 | dash 1,6 | pt 3,9 se (3, 9) | pt -2,4 w (−2, 4)]]",
         "c": ""
        },
        {
         "k": "The line gives the same heights, $3 + 6 = 9$ and $-2 + 6 = 4$."
        }
       ],
       "ans": "$(3, 9)$, $(-2, 4)$"
      }
     ],
     "marks": 3
    },
    {
     "id": "f9-p5-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Rearrange",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Solve $y = x + 3$ and $y = x^2 - 2x - 7$.",
       "sol": [
        {
         "p": "Make one equation in $x$ by setting the two right sides equal."
        },
        {
         "w": "$x^2 - 3x - 10 = 0$",
         "r": "Set equal and collect.",
         "m": "M1",
         "rules": [
          [
           "Substitution",
           "if two expressions are equal, one can replace the other",
           "$x^2 - 2x - 7 = x + 3$"
          ]
         ],
         "y": "Equal things have the same value, so swapping them changes nothing."
        },
        {
         "w": "$x = 5$ or $x = -2$",
         "r": "Write the left side as two brackets.",
         "m": "M1",
         "rules": [
          [
           "Factoring a trinomial",
           "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
           "$(x - 5)(x + 2) = 0$"
          ]
         ],
         "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
        },
        {
         "w": "$(5, 8)$ and $(-2, 1)$",
         "r": "Use the line for $y$.",
         "m": "A1"
        },
        {
         "f": "[[plot -5 8 -9 11 | dash 1,3 | fn x^2-2x-7 | pt 5,8 se (5, 8) | pt -2,1 w (−2, 1)]]",
         "c": ""
        },
        {
         "k": "The parabola gives $25 - 10 - 7 = 8$ at $x = 5$, matching the line."
        }
       ],
       "ans": "$(5, 8)$, $(-2, 1)$"
      }
     ],
     "marks": 3
    },
    {
     "id": "f9-p5-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Tangent",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Show that $y = 2x - 1$ meets $y = x^2$ at exactly one point.",
       "sol": [
        {
         "p": "Exactly one meeting point means the combined equation has a repeated root."
        },
        {
         "w": "$x^2 - 2x + 1 = 0$",
         "r": "Set equal and collect.",
         "m": "M1"
        },
        {
         "w": "$(x - 1)^2 = 0$, so $x = 1$ only",
         "r": "Factor the perfect square.",
         "m": "M1",
         "rules": [
          [
           "Square of a binomial",
           "$(a \\pm b)^2 = a^2 \\pm 2ab + b^2$",
           "$(x - 1)^2 = x^2 - 2x + 1$"
          ]
         ],
         "y": "The bracket times itself has four products: $a^2$, two matching products $ab$ with the same sign, and $b^2$."
        },
        {
         "w": "One point, $(1, 1)$",
         "r": "Put $x = 1$ into the line.",
         "m": "R1"
        },
        {
         "f": "[[plot -4 5 -4 9 | fn x^2 | dash 2,-1 | pt 1,1 se (1, 1)]]",
         "c": "The line touches the parabola at one point."
        },
        {
         "k": "The discriminant $(-2)^2 - 4$ is $0$, confirming a single root."
        }
       ],
       "ans": "Shown: $(1, 1)$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "For which $c$ does $y = 2x + c$ miss $y = x^2$?",
       "sol": [
        {
         "p": "Missing means that the combined equation has no real root."
        },
        {
         "w": "$x^2 - 2x - c = 0$ with $4 + 4c < 0$",
         "r": "Use the discriminant.",
         "m": "M1",
         "rules": [
          [
           "Discriminant test",
           "$b^2 - 4ac > 0$: two real solutions; $= 0$: one; $< 0$: none",
           "$4 + 4c$ must be negative"
          ]
         ],
         "y": "The solutions use $\\pm\\sqrt{b^2 - 4ac}$, and a negative number has no real square root."
        },
        {
         "w": "$c < -1$",
         "r": "Solve the inequality.",
         "m": "A1"
        },
        {
         "f": "[[plot -4 5 -4 9 | fn x^2 | dash 2,-1 | line 2,-3]]",
         "c": "Lines with c < −1, such as c = −3, pass below the parabola."
        },
        {
         "k": "When $c = -1$ the line $y = 2x - 1$ only touches, so every lower line misses."
        }
       ],
       "ans": "$c < -1$"
      }
     ],
     "marks": 5
    }
   ],
   "calc": true,
   "mai": false
  }
 ],
 "set": [
  {
   "id": "f9-a-s-m1",
   "type": "mcq",
   "kind": "Read the graph",
   "stem": "The graph of $y = x^2 - 2x - 8$ is shown. The solutions of $x^2 - 2x - 8 = 0$ are\n\n[[plot -5 7 -10 6 | grid | 1,-2,-8]]",
   "opts": [
    {
     "t": "$x = -8$",
     "fb": "That is the $y$-intercept.",
     "ok": false,
     "y": "That is the height where the curve meets the $y$-axis."
    },
    {
     "t": "$x = 1$",
     "fb": "That is the axis of symmetry.",
     "ok": false,
     "y": "That is the $x$-value halfway between the two solutions."
    },
    {
     "t": "$x = -2$ and $x = 4$",
     "fb": "The graph crosses the $x$-axis there.",
     "ok": true
    },
    {
     "t": "$x = 2$ and $x = -4$",
     "fb": "The signs are swapped.",
     "ok": false,
     "y": "Changed both signs, but the graph crosses at $4$ on the right and $-2$ on the left."
    }
   ],
   "sol": [
    {
     "p": "The solutions of the equation are where the graph has height $0$."
    },
    {
     "f": "[[plot -5 7 -10 6 | grid | 1,-2,-8 | pt -2,0 nw (−2, 0) | pt 4,0 ne (4, 0)]]",
     "c": "Read the x-intercepts."
    },
    {
     "w": "$y = 0$ at $x = -2$ and at $x = 4$",
     "r": "These are the two places on the axis.",
     "rules": [
      [
       "Zeros of a function",
       "the $x$-intercepts of $y = f(x)$ are the solutions of $f(x) = 0$",
       "the curve meets the axis at $-2$ and $4$"
      ]
     ],
     "y": "The height of the graph is the output, and it is $0$ exactly on the $x$-axis."
    },
    {
     "k": "Substituting $4$ gives $16 - 8 - 8$, and substituting $-2$ gives $4 + 4 - 8$, both zero."
    }
   ],
   "marks": 1,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "f9-a-s-m2",
   "type": "mcq",
   "kind": "Square roots",
   "stem": "The solutions of $x^2 = 81$ are",
   "opts": [
    {
     "t": "$x = 9$ and $x = -9$",
     "fb": "Both numbers have a square of $81$.",
     "ok": true
    },
    {
     "t": "$x = 40.5$",
     "fb": "Take the square root. Do not halve.",
     "ok": false,
     "y": "Divided by $2$ as though the square meant times two."
    },
    {
     "t": "$x = 9$ only",
     "fb": "$(-9)^2$ is also $81$.",
     "ok": false,
     "y": "Forgot that a negative number squared is positive."
    },
    {
     "t": "there are none",
     "fb": "$81$ is positive, so there are two.",
     "ok": false,
     "y": "Mixed up this equation with $x^2 = -81$."
    }
   ],
   "sol": [
    {
     "p": "Two numbers, one positive and one negative, have the same square."
    },
    {
     "w": "$x = \\pm\\sqrt{81} = \\pm 9$",
     "r": "Take both square roots.",
     "rules": [
      [
       "Solving with even powers",
       "if $x^n = k$, $n$ is even and $k > 0$, then $x = \\pm\\sqrt[n]{k}$",
       "$81$ is greater than $0$"
      ]
     ],
     "y": "An even power removes the sign, so a positive and a negative number both give $k$."
    },
    {
     "f": "[[nl -10 10 1 | {-9} U {9}]]",
     "c": ""
    },
    {
     "k": "Multiplying $-9$ by itself gives $81$, so the negative root is genuine."
    }
   ],
   "marks": 1,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "f9-a-s-m3",
   "type": "mcq",
   "kind": "Complete the square",
   "stem": "Which number must be added to $x^2 + 14x$ to make a perfect square trinomial?",
   "opts": [
    {
     "t": "$49$",
     "fb": "$\\left(\\dfrac{14}{2}\\right)^2 = 49$.",
     "ok": true
    },
    {
     "t": "$196$",
     "fb": "Halve $14$ before you square.",
     "ok": false,
     "y": "Squared $14$ without halving it."
    },
    {
     "t": "$7$",
     "fb": "Square the $7$.",
     "ok": false,
     "y": "Stopped after halving, before squaring."
    },
    {
     "t": "$14$",
     "fb": "Halve the coefficient of $x$, then square.",
     "ok": false,
     "y": "Added the coefficient as it stands."
    }
   ],
   "sol": [
    {
     "p": "Halve the coefficient of $x$, then square that half."
    },
    {
     "f": "[[area x 7 | x 7 | x² 7x ; 7x ?]]",
     "c": "Share $14x$ between two boxes. The corner is missing."
    },
    {
     "w": "$\\left(\\dfrac{14}{2}\\right)^2 = 7^2 = 49$",
     "r": "Halve $14$ and square the result.",
     "rules": [
      [
       "Completing the square",
       "$x^2 + bx + \\left(\\dfrac{b}{2}\\right)^2 = \\left(x + \\dfrac{b}{2}\\right)^2$",
       "the number on $x$ is $14$"
      ]
     ],
     "y": "A square of side $x + \\tfrac b2$ is made of $x^2$, two strips of $\\tfrac b2$ by $x$, and a corner square of side $\\tfrac b2$."
    },
    {
     "k": "Expanding $(x + 7)^2$ gives back $x^2 + 14x + 49$."
    }
   ],
   "marks": 1,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "f9-a-s-m4",
   "type": "mcq",
   "kind": "The discriminant",
   "stem": "How many real solutions does $x^2 + 2x + 7 = 0$ have?",
   "opts": [
    {
     "t": "three",
     "fb": "A quadratic has at most two.",
     "ok": false,
     "y": "A quadratic never has three roots."
    },
    {
     "t": "none",
     "fb": "$b^2 - 4ac = -24$, which is negative.",
     "ok": true
    },
    {
     "t": "two",
     "fb": "That needs $b^2 - 4ac > 0$.",
     "ok": false,
     "y": "A positive discriminant would be needed, and this one is $-24$."
    },
    {
     "t": "one",
     "fb": "That needs $b^2 - 4ac = 0$.",
     "ok": false,
     "y": "A repeated root needs the discriminant to be exactly $0$."
    }
   ],
   "sol": [
    {
     "p": "Find the sign of the discriminant. No solving is needed."
    },
    {
     "w": "$b^2 - 4ac = 2^2 - 4(1)(7) = -24$",
     "r": "Substitute $a = 1$, $b = 2$ and $c = 7$.",
     "rules": [
      [
       "Discriminant test",
       "$b^2 - 4ac > 0$: two real solutions; $= 0$: one; $< 0$: none",
       "the value is negative"
      ]
     ],
     "y": "The solutions use $\\pm\\sqrt{b^2 - 4ac}$, and a negative number has no real square root."
    },
    {
     "f": "[[plot -5 3 -1 13 | grid | fn x^2+2*x+7 | pt -1,6 se]]",
     "c": "The graph never reaches the $x$-axis, so there is no real solution."
    },
    {
     "k": "The function equals $(x + 1)^2 + 6$, which is never below $6$."
    }
   ],
   "marks": 1,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "f9-a-s-m5",
   "type": "mcq",
   "kind": "Count the meetings",
   "stem": "How many solutions does the system $y = x^2$ and $y = 2x - 1$ have?",
   "opts": [
    {
     "t": "infinitely many",
     "fb": "A line and a parabola meet at most twice.",
     "ok": false,
     "y": "A curve and a line share endless points only if they are the same graph."
    },
    {
     "t": "exactly one",
     "fb": "$x^2 - 2x + 1 = 0$ has a repeated root.",
     "ok": true
    },
    {
     "t": "two",
     "fb": "The line only touches the parabola.",
     "ok": false,
     "y": "A second point would need a second, different root."
    },
    {
     "t": "none",
     "fb": "The two graphs meet at $(1, 1)$.",
     "ok": false,
     "y": "The point $(1, 1)$ satisfies both equations, so they do meet."
    }
   ],
   "sol": [
    {
     "p": "Set the two expressions equal and count the different roots."
    },
    {
     "w": "$x^2 = 2x - 1$, so $(x - 1)^2 = 0$",
     "r": "Set the two expressions equal.",
     "rules": [
      [
       "Substitution",
       "if two expressions are equal, one can replace the other",
       "$x^2$ and $2x - 1$ are both $y$"
      ]
     ],
     "y": "Equal things have the same value, so swapping them changes nothing."
    },
    {
     "f": "[[plot -3 4 -2 8 | 1,0,0 | line 2,-1 | pt 1,1 e (1, 1)]]",
     "c": "The line touches the parabola once."
    },
    {
     "k": "The difference $x^2 - (2x - 1)$ is a perfect square, so it vanishes only once."
    }
   ],
   "marks": 1,
   "pages": [
    5
   ],
   "calc": true
  },
  {
   "id": "f9-a-s-f1",
   "type": "frq",
   "level": "Basic",
   "title": "Solve by graphing",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Solve $x^2 + 2x - 3 = 0$ by graphing.",
     "sol": [
      {
       "p": "A few key points draw the parabola, and its crossings give the solutions."
      },
      {
       "w": "Axis $x = -1$, vertex $(-1, -4)$, $y$-intercept $-3$",
       "r": "Find the key points of $y = x^2 + 2x - 3$.",
       "m": "M1",
       "rules": [
        [
         "Axis of symmetry",
         "$x = -\\dfrac{b}{2a}$",
         "$a = 1$, $b = 2$"
        ]
       ],
       "y": "The two roots in the quadratic formula sit equally far on each side of $x = -\\dfrac{b}{2a}$."
      },
      {
       "w": "[[plot -5 4 -5 6 | grid | 1,2,-3 | pt -3,0 nw (−3, 0) | pt 1,0 ne (1, 0) | pt -1,-4 s (−1, −4)]]",
       "r": "Draw the parabola.",
       "m": "A1"
      },
      {
       "w": "$x = -3$ and $x = 1$",
       "r": "Read the $x$-intercepts.",
       "m": "A1",
       "rules": [
        [
         "Zeros of a function",
         "the $x$-intercepts of $y = f(x)$ are the solutions of $f(x) = 0$",
         "the crossings solve the equation"
        ]
       ],
       "y": "The height of the graph is the output, and it is $0$ exactly on the $x$-axis."
      },
      {
       "k": "Factored, $(x + 3)(x - 1)$ expands to the same expression."
      }
     ],
     "ans": "$x = -3$ and $x = 1$"
    }
   ],
   "marks": 3,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "f9-a-s-f2",
   "type": "frq",
   "level": "On-level",
   "title": "Undo the square",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Solve $2(x - 3)^2 = 50$.",
     "sol": [
      {
       "p": "Clear the $2$ so that the squared bracket stands alone."
      },
      {
       "w": "$(x - 3)^2 = 25$",
       "r": "Divide both sides by $2$.",
       "m": "M1"
      },
      {
       "f": "[[geo auto 340 120 | arr 0,0 12.6,0 | arr 0,0 -.6,0 | seg 0,-0.15 0,0.15 | name 0,-0.65 −3 | seg 1,-0.15 1,0.15 | name 1,-0.65 −2 | seg 2,-0.15 2,0.15 | name 2,-0.65 −1 | seg 3,-0.15 3,0.15 | name 3,-0.65 0 | seg 4,-0.15 4,0.15 | name 4,-0.65 1 | seg 5,-0.15 5,0.15 | name 5,-0.65 2 | seg 6,-0.15 6,0.15 | name 6,-0.65 3 | seg 7,-0.15 7,0.15 | name 7,-0.65 4 | seg 8,-0.15 8,0.15 | name 8,-0.65 5 | seg 9,-0.15 9,0.15 | name 9,-0.65 6 | seg 10,-0.15 10,0.15 | name 10,-0.65 7 | seg 11,-0.15 11,0.15 | name 11,-0.65 8 | seg 12,-0.15 12,0.15 | name 12,-0.65 9 | arr 6,0.75 11,0.75 | name 8.5,1.25 5 | dot 6,0 | dot 11,0 | dot 1,0 | arr 6,0.75 1,0.75 | name 3.5,1.25 5]]",
       "c": "$x$ is $5$ away from $3$, on either side."
      },
      {
       "w": "$x - 3 = \\pm 5$",
       "r": "Take both square roots.",
       "m": "M1",
       "rules": [
        [
         "Solving with even powers",
         "if $x^n = k$, $n$ is even and $k > 0$, then $x = \\pm\\sqrt[n]{k}$",
         "the bracket is the squared quantity"
        ]
       ],
       "y": "An even power removes the sign, so a positive and a negative number both give $k$."
      },
      {
       "w": "$x = 8$ or $x = -2$",
       "r": "Add $3$.",
       "m": "A1"
      },
      {
       "k": "Each answer sits $5$ away from $3$ on the number line."
      }
     ],
     "ans": "$x = 8$ or $x = -2$"
    }
   ],
   "marks": 3,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "f9-a-s-f3",
   "type": "frq",
   "level": "On-level",
   "title": "Make a square",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Solve $x^2 + 10x = 11$ by completing the square.",
     "sol": [
      {
       "p": "The number on $x^2$ is already $1$, so add the square of half of $10$."
      },
      {
       "f": "[[area x 5 | x 5 | x² 5x ; 5x ?]]",
       "c": "Share $10x$ between two boxes. The missing corner is $5 \\times 5$."
      },
      {
       "w": "$x^2 + 10x + 25 = 11 + 25$",
       "r": "Add the square of half of $10$ to both sides.",
       "m": "M1",
       "rules": [
        [
         "Completing the square",
         "$x^2 + bx + \\left(\\dfrac{b}{2}\\right)^2 = \\left(x + \\dfrac{b}{2}\\right)^2$",
         "the number on $x$ is $10$"
        ]
       ],
       "y": "A square of side $x + \\tfrac b2$ is made of $x^2$, two strips of $\\tfrac b2$ by $x$, and a corner square of side $\\tfrac b2$."
      },
      {
       "w": "$(x + 5)^2 = 36$",
       "r": "Write the left side as a square.",
       "m": "M1"
      },
      {
       "w": "$x = 1$ or $x = -11$",
       "r": "Take both square roots and subtract $5$.",
       "m": "A1"
      },
      {
       "k": "Going back with $x = -11$, the left side is $121 - 110 = 11$."
      }
     ],
     "ans": "$x = 1$ or $x = -11$"
    }
   ],
   "marks": 3,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "f9-a-s-f4",
   "type": "frq",
   "level": "On-level",
   "title": "Use the formula",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Solve $2x^2 - 5x - 1 = 0$. Give answers to two decimal places.",
     "sol": [
      {
       "p": "The answers are asked as decimals, so the formula is the right tool."
      },
      {
       "w": "$x = \\dfrac{-(-5) \\pm \\sqrt{(-5)^2 - 4(2)(-1)}}{2(2)}$",
       "r": "Substitute $a = 2$, $b = -5$ and $c = -1$ into the formula.",
       "m": "M1",
       "rules": [
        [
         "Quadratic formula",
         "if $ax^2 + bx + c = 0$ and $a \\ne 0$, then $x = \\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$",
         "$a = 2$, $b = -5$, $c = -1$"
        ]
       ],
       "y": "It is what completing the square gives when it is done once with the letters $a$, $b$ and $c$."
      },
      {
       "w": "$x = \\dfrac{5 \\pm \\sqrt{33}}{4}$",
       "r": "Simplify under the root.",
       "m": "A1"
      },
      {
       "w": "$x = 2.69$ or $x = -0.19$",
       "r": "Work out both values.",
       "m": "A1"
      },
      {
       "f": "[[plot -2 5 -6 8 | grid | fn 2*x^2-5*x-1 | pt -0.186,0 sw −0.19 | pt 2.686,0 se 2.69]]",
       "c": "The graph crosses the $x$-axis at the two solutions."
      },
      {
       "k": "The two answers add to $2.5$, which is $5$ divided by $2$."
      }
     ],
     "ans": "$x = 2.69$ or $x = -0.19$"
    }
   ],
   "marks": 3,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "f9-a-s-f5",
   "type": "frq",
   "level": "On-level",
   "title": "Where they meet",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Solve the system $y = x^2 - 4$ and $y = 3x$.",
     "sol": [
      {
       "p": "Set the curve equal to the line, factor, then attach a $y$ to each $x$."
      },
      {
       "w": "$x^2 - 3x - 4 = 0$",
       "r": "Set the two expressions equal and make one side zero.",
       "m": "M1",
       "rules": [
        [
         "Substitution",
         "if two expressions are equal, one can replace the other",
         "$x^2 - 4 = 3x$"
        ]
       ],
       "y": "Equal things have the same value, so swapping them changes nothing."
      },
      {
       "w": "$x = 4$ or $x = -1$",
       "r": "Factor as $(x - 4)(x + 1)$.",
       "m": "A1",
       "rules": [
        [
         "Zero product property",
         "if $pq = 0$, then $p = 0$ or $q = 0$",
         "one bracket must be $0$"
        ]
       ],
       "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
      },
      {
       "w": "$(4, 12)$ and $(-1, -3)$",
       "r": "Put each $x$ into $y = 3x$.",
       "m": "A1"
      },
      {
       "f": "[[plot -5 6 -6 16 | 1,0,-4 | line 3,0 | pt 4,12 w (4, 12) | pt -1,-3 e (−1, −3)]]",
       "c": ""
      },
      {
       "k": "Both points fit the curve too, because $16 - 4 = 12$ and $1 - 4 = -3$."
      }
     ],
     "ans": "$(4, 12)$ and $(-1, -3)$"
    }
   ],
   "marks": 3,
   "pages": [
    5
   ],
   "calc": true
  },
  {
   "id": "f9-a-s-f6",
   "type": "frq",
   "level": "Multistage",
   "title": "A thrown ball",
   "stem": "The height in meters of a ball after $t$ seconds is $h = -5t^2 + 10t + 15$.\n\n[[plot 0 4 0 25 | fn -5*x^2+10*x+15 ; 0 3 | xl t (s) | yl h (m)]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "When does the ball hit the ground?",
     "sol": [
      {
       "p": "Ground level is $h = 0$, and a common factor makes the equation easy."
      },
      {
       "f": "[[plot 0 4 0 25 | fn -5*x^2+10*x+15 ; 0 3 | pt 0,15 nw | pt 3,0 ne (?, 0) | xl t (s) | yl h (m)]]",
       "c": ""
      },
      {
       "w": "$-5(t - 3)(t + 1) = 0$",
       "r": "Set $h = 0$ and factor.",
       "m": "M1",
       "rules": [
        [
         "Zero product property",
         "if $pq = 0$, then $p = 0$ or $q = 0$",
         "$t = 3$ or $t = -1$"
        ]
       ],
       "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
      },
      {
       "w": "$t = 3$ s",
       "r": "Time cannot be negative.",
       "m": "A1"
      },
      {
       "k": "Substituting $t = 3$ gives $-45 + 30 + 15$, which is $0$."
      }
     ],
     "ans": "After $3$ s"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the greatest height.",
     "sol": [
      {
       "p": "The highest point is the vertex, found from the axis."
      },
      {
       "f": "[[plot 0 4 0 25 | fn -5*x^2+10*x+15 ; 0 3 | va 1 | pt 1,20 ne (?, ?) | xl t (s) | yl h (m)]]",
       "c": "The highest point is on the axis of symmetry."
      },
      {
       "w": "$t = -\\dfrac{10}{2(-5)} = 1$",
       "r": "Find the axis of symmetry.",
       "m": "M1",
       "rules": [
        [
         "Axis of symmetry",
         "$x = -\\dfrac{b}{2a}$",
         "$a = -5$, $b = 10$"
        ]
       ],
       "y": "The two roots in the quadratic formula sit equally far on each side of $x = -\\dfrac{b}{2a}$."
      },
      {
       "w": "$h = -5 + 10 + 15 = 20$ m",
       "r": "Put $t = 1$ into the function.",
       "m": "A1"
      },
      {
       "k": "The roots $-1$ and $3$ of the height are centered on $1$."
      }
     ],
     "ans": "$20$ m"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "When is the ball $10$ m high? Round to two decimal places.",
     "sol": [
      {
       "p": "Set the height to $10$ and tidy the equation before using the formula."
      },
      {
       "f": "[[plot 0 4 0 25 | fn -5*x^2+10*x+15 ; 0 3 | ha 10 | pt 2.414,10 ne (?, 10) | xl t (s) | yl h (m)]]",
       "c": "There is one crossing, because the ball starts above $10$ m."
      },
      {
       "w": "$t^2 - 2t - 1 = 0$, so $t = \\dfrac{2 \\pm \\sqrt{8}}{2}$",
       "r": "Set $h = 10$, divide by $-5$ and use the formula.",
       "m": "M1",
       "rules": [
        [
         "Quadratic formula",
         "if $ax^2 + bx + c = 0$ and $a \\ne 0$, then $x = \\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$",
         "$a = 1$, $b = -2$, $c = -1$"
        ]
       ],
       "y": "It is what completing the square gives when it is done once with the letters $a$, $b$ and $c$."
      },
      {
       "w": "$t = 2.41$ s",
       "r": "Reject the negative value.",
       "m": "A1"
      },
      {
       "k": "Putting $2.41$ back gives a height within a few centimeters of $10$ m."
      }
     ],
     "ans": "After $2.41$ s"
    }
   ],
   "marks": 6,
   "pages": [
    1,
    4
   ],
   "calc": true
  },
  {
   "id": "f9-a-s-f7",
   "type": "frq",
   "level": "Multistage",
   "title": "A garden bed",
   "stem": "A rectangular bed is $x$ m wide and $(x + 6)$ m long. Its area is $40$ m².\n\n[[geo auto 300 170 | poly 0,0 10,0 10,4 0,4 | side 10,0 0,0 x + 6 | side 10,4 10,0 x | name 5,2 40 m²]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write an equation for $x$.",
     "sol": [
      {
       "p": "A rectangle's area is width times length, so write both using $x$."
      },
      {
       "w": "$x(x + 6) = 40$",
       "r": "Area is width times length.",
       "m": "M1",
       "rules": [
        [
         "Area of a rectangle",
         "$A = lw$",
         "the width is $x$ and the length is $x + 6$"
        ]
       ],
       "y": "The unit squares fit in $w$ rows of $l$ squares each."
      },
      {
       "w": "$x^2 + 6x = 40$",
       "r": "Expand the bracket.",
       "m": "A1",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "$x$ multiplies both terms"
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "k": "A width of $4$ and a length of $10$ do give $40$."
      }
     ],
     "ans": "$x^2 + 6x = 40$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Solve the equation by completing the square.",
     "sol": [
      {
       "p": "Add the corner that makes the left side a square."
      },
      {
       "f": "[[area x 3 | x 3 | x² 3x ; 3x ?]]",
       "c": "Share $6x$ between two boxes. The missing corner is $3 \\times 3$."
      },
      {
       "w": "$x^2 + 6x + 9 = 49$",
       "r": "Add $9$ to both sides.",
       "m": "M1",
       "rules": [
        [
         "Completing the square",
         "$x^2 + bx + \\left(\\dfrac{b}{2}\\right)^2 = \\left(x + \\dfrac{b}{2}\\right)^2$",
         "the number on $x$ is $6$"
        ]
       ],
       "y": "A square of side $x + \\tfrac b2$ is made of $x^2$, two strips of $\\tfrac b2$ by $x$, and a corner square of side $\\tfrac b2$."
      },
      {
       "w": "$x + 3 = \\pm 7$",
       "r": "Take both square roots.",
       "m": "M1"
      },
      {
       "w": "$x = 4$ or $x = -10$",
       "r": "Subtract $3$.",
       "m": "A1"
      },
      {
       "k": "The two roots sum to $-6$, as the coefficient predicts."
      }
     ],
     "ans": "$x = 4$ or $x = -10$"
    },
    {
     "label": "c",
     "marks": 1,
     "text": "Give the dimensions of the bed.",
     "sol": [
      {
       "p": "A length must be positive, so only one root can be used."
      },
      {
       "w": "$4$ m by $10$ m, since a length cannot be negative",
       "r": "Reject $-10$.",
       "m": "A1"
      },
      {
       "k": "The longer side exceeds the shorter by $6$ m, as the question states."
      }
     ],
     "ans": "$4$ m by $10$ m"
    }
   ],
   "marks": 6,
   "pages": [
    3,
    2
   ],
   "calc": true
  }
 ],
 "setb": [
  {
   "id": "f9-b-s-m1",
   "type": "mcq",
   "kind": "No crossing",
   "stem": "The graph of $y = x^2 + 2x + 3$ is shown. How many real solutions does $x^2 + 2x + 3 = 0$ have?\n\n[[plot -5 3 -1 9 | grid | 1,2,3]]",
   "opts": [
    {
     "t": "three",
     "fb": "A quadratic has at most two.",
     "ok": false,
     "y": "Three roots are impossible for a parabola."
    },
    {
     "t": "none",
     "fb": "The graph never meets the $x$-axis.",
     "ok": true
    },
    {
     "t": "two",
     "fb": "The graph would have to cross the axis twice.",
     "ok": false,
     "y": "No part of the curve goes below the axis."
    },
    {
     "t": "one",
     "fb": "The vertex would have to be on the axis.",
     "ok": false,
     "y": "The lowest point is $2$ units above the axis, not on it."
    }
   ],
   "sol": [
    {
     "p": "Count the points where the curve meets the $x$-axis."
    },
    {
     "w": "The vertex $(-1, 2)$ is above the axis and the graph opens upward",
     "r": "Read the graph.",
     "rules": [
      [
       "Vertex of a parabola",
       "opens upward: the vertex is the lowest point; opens downward: the highest",
       "the lowest height is $2$"
      ]
     ],
     "y": "A parabola turns only once, and it turns at its vertex."
    },
    {
     "k": "The discriminant $4 - 12 = -8$ is negative, in agreement."
    }
   ],
   "marks": 1,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "f9-b-s-m2",
   "type": "mcq",
   "kind": "One solution",
   "stem": "Which equation has exactly one real solution?",
   "opts": [
    {
     "t": "$x^2 = 25$",
     "fb": "It has $x = 5$ and $x = -5$.",
     "ok": false,
     "y": "Both $5$ and $-5$ square to $25$."
    },
    {
     "t": "$(x - 5)^2 = 0$",
     "fb": "Only $x = 5$ makes it true.",
     "ok": true
    },
    {
     "t": "$x^2 + 25 = 0$",
     "fb": "It has none.",
     "ok": false,
     "y": "This asks for a square equal to $-25$, and no real number has one."
    },
    {
     "t": "$x^2 - 5 = 0$",
     "fb": "It has $x = \\pm\\sqrt5$.",
     "ok": false,
     "y": "Moving the $5$ gives a positive target, which two numbers reach."
    }
   ],
   "sol": [
    {
     "p": "One solution occurs when a square must equal $0$."
    },
    {
     "w": "$x - 5 = 0$",
     "r": "Only zero has a square of zero.",
     "rules": [
      [
       "Zero product property",
       "if $pq = 0$, then $p = 0$ or $q = 0$",
       "both factors are $x - 5$"
      ]
     ],
     "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
    },
    {
     "f": "[[plot 0 10 -2 9 | grid | fn (x-5)^2 | pt 5,0 s (5, 0)]]",
     "c": "The graph touches the $x$-axis at one point."
    },
    {
     "k": "Expanded, it is $x^2 - 10x + 25 = 0$, whose discriminant is $100 - 100 = 0$."
    }
   ],
   "marks": 1,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "f9-b-s-m3",
   "type": "mcq",
   "kind": "Rewrite it",
   "stem": "Completing the square turns $x^2 + 8x - 5 = 0$ into",
   "opts": [
    {
     "t": "$(x + 8)^2 = 69$",
     "fb": "Halve $8$ first.",
     "ok": false,
     "y": "Used $8$ inside the bracket instead of its half."
    },
    {
     "t": "$(x + 4)^2 = 5$",
     "fb": "Add $16$ to both sides.",
     "ok": false,
     "y": "Moved the $5$ but did not add $16$ to the right side."
    },
    {
     "t": "$(x + 4)^2 = 21$",
     "fb": "$x^2 + 8x + 16 = 5 + 16$.",
     "ok": true
    },
    {
     "t": "$(x + 4)^2 = -11$",
     "fb": "Move $-5$ across as $+5$.",
     "ok": false,
     "y": "Moved $-5$ across without changing its sign."
    }
   ],
   "sol": [
    {
     "p": "Move the constant first, then add the same corner to both sides."
    },
    {
     "f": "[[area x 4 | x 4 | x² 4x ; 4x ?]]",
     "c": "Share $8x$ between two boxes. The missing corner is $4 \\times 4$."
    },
    {
     "w": "$x^2 + 8x + 16 = 5 + 16$",
     "r": "Move the constant and add $16$ to both sides.",
     "rules": [
      [
       "Completing the square",
       "$x^2 + bx + \\left(\\dfrac{b}{2}\\right)^2 = \\left(x + \\dfrac{b}{2}\\right)^2$",
       "the number on $x$ is $8$, so the corner is $16$"
      ]
     ],
     "y": "A square of side $x + \\tfrac b2$ is made of $x^2$, two strips of $\\tfrac b2$ by $x$, and a corner square of side $\\tfrac b2$."
    },
    {
     "k": "Subtracting $21$ from $(x + 4)^2$ returns $x^2 + 8x - 5$."
    }
   ],
   "marks": 1,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "f9-b-s-m4",
   "type": "mcq",
   "kind": "Match the roots",
   "stem": "Which equation has the solutions $x = \\dfrac{-3 \\pm \\sqrt{17}}{2}$?",
   "opts": [
    {
     "t": "$2x^2 + 3x - 1 = 0$",
     "fb": "The denominator would be $4$.",
     "ok": false,
     "y": "With $a = 2$ the fraction would be over $4$."
    },
    {
     "t": "$x^2 + 3x - 2 = 0$",
     "fb": "$b^2 - 4ac = 9 + 8 = 17$.",
     "ok": true
    },
    {
     "t": "$x^2 - 3x - 2 = 0$",
     "fb": "That gives $\\dfrac{3 \\pm \\sqrt{17}}{2}$.",
     "ok": false,
     "y": "With $b = -3$, the formula would start with $+3$."
    },
    {
     "t": "$x^2 + 3x + 2 = 0$",
     "fb": "$9 - 8 = 1$.",
     "ok": false,
     "y": "Here $4ac$ is taken away, leaving only $1$ under the root."
    }
   ],
   "sol": [
    {
     "p": "Run the formula backwards by reading each part of the fraction."
    },
    {
     "w": "$-b = -3$, $b^2 - 4ac = 17$ and $2a = 2$",
     "r": "Read $a$, $b$ and $c$ from the formula.",
     "rules": [
      [
       "Quadratic formula",
       "if $ax^2 + bx + c = 0$ and $a \\ne 0$, then $x = \\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$",
       "$a = 1$, $b = 3$, $c = -2$"
      ]
     ],
     "y": "It is what completing the square gives when it is done once with the letters $a$, $b$ and $c$."
    },
    {
     "k": "Working $9 - 4(1)(-2)$ out gives $17$, the number under the root."
    }
   ],
   "marks": 1,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "f9-b-s-m5",
   "type": "mcq",
   "kind": "Check a solution",
   "stem": "Which point is a solution of the system $y = x^2$ and $y = x + 6$?",
   "opts": [
    {
     "t": "$(-3, 9)$",
     "fb": "$9 \\ne -3 + 6$.",
     "ok": false,
     "y": "The sign matters: the line gives $3$ at $x = -3$."
    },
    {
     "t": "$(6, 36)$",
     "fb": "$36 \\ne 6 + 6$.",
     "ok": false,
     "y": "Only the curve holds there, since the line gives $12$."
    },
    {
     "t": "$(2, 4)$",
     "fb": "$4 \\ne 2 + 6$.",
     "ok": false,
     "y": "It lies on the curve but not on the line."
    },
    {
     "t": "$(3, 9)$",
     "fb": "$9 = 3^2$ and $9 = 3 + 6$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "A solution must satisfy both equations, so test each."
    },
    {
     "w": "$3^2 = 9$ and $3 + 6 = 9$",
     "r": "Check the point in both equations.",
     "rules": [
      [
       "Solution of a system",
       "the values that make both equations true at once",
       "both equations give $9$ at $x = 3$"
      ]
     ],
     "y": "On a graph those values are a point on both lines, which is where the lines cross."
    },
    {
     "k": "The second solution of this system is $(-2, 4)$."
    }
   ],
   "marks": 1,
   "pages": [
    5
   ],
   "calc": true
  },
  {
   "id": "f9-b-s-f1",
   "type": "frq",
   "level": "Basic",
   "title": "Use the graph",
   "stem": "The graph of $y = -x^2 + 4x$ is shown.\n\n[[plot -1 5 -2 6 | grid | -1,4,0]]",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Use the graph to solve $-x^2 + 4x = 3$.",
     "sol": [
      {
       "p": "Treat each side as a graph and look for where they meet."
      },
      {
       "w": "Draw the line $y = 3$",
       "r": "The solutions are where the graph has height $3$.",
       "m": "M1",
       "rules": [
        [
         "Intersections",
         "$f(x) = g(x)$ where the two graphs meet; the solutions are the $x$-values",
         "the line is $y = 3$"
        ]
       ],
       "y": "At a meeting point both graphs have the same height for the same input."
      },
      {
       "w": "[[plot -1 5 -2 6 | grid | -1,4,0 | line 0,3 | pt 1,3 nw (1, 3) | pt 3,3 ne (3, 3)]]",
       "r": "Read the two meeting points.",
       "m": "A1"
      },
      {
       "w": "$x = 1$ and $x = 3$",
       "r": "Give the $x$-coordinates.",
       "m": "A1"
      },
      {
       "k": "Both values work, since $-1 + 4$ and $-9 + 12$ each make $3$."
      }
     ],
     "ans": "$x = 1$ and $x = 3$"
    }
   ],
   "marks": 3,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "f9-b-s-f2",
   "type": "frq",
   "level": "On-level",
   "title": "A falling stone",
   "stem": "A stone is dropped from $80$ m. Its height after $t$ seconds is $h = 80 - 5t^2$.\n\n[[plot 0 5 0 90 | fn 80-5*x^2 ; 0 4 | xl t (s) | yl h (m)]]",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "When is the stone $35$ m above the ground?",
     "sol": [
      {
       "p": "Replace $h$ by $35$ and solve for the time."
      },
      {
       "f": "[[plot 0 5 0 90 | fn 80-5*x^2 ; 0 4 | ha 35 | guide 3,0 3,35 | pt 3,35 ne (?, 35) | xl t (s) | yl h (m)]]",
       "c": ""
      },
      {
       "w": "$80 - 5t^2 = 35$",
       "r": "Set the height equal to $35$.",
       "m": "M1"
      },
      {
       "w": "$t^2 = 9$",
       "r": "Subtract $80$, then divide by $-5$.",
       "m": "M1"
      },
      {
       "w": "$t = 3$ s",
       "r": "Time cannot be negative.",
       "m": "A1",
       "rules": [
        [
         "Solving with even powers",
         "if $x^n = k$, $n$ is even and $k > 0$, then $x = \\pm\\sqrt[n]{k}$",
         "$t = \\pm 3$, and only $3$ fits"
        ]
       ],
       "y": "An even power removes the sign, so a positive and a negative number both give $k$."
      },
      {
       "k": "After $3$ s the stone has fallen $45$ m from its start at $80$ m."
      }
     ],
     "ans": "After $3$ s"
    }
   ],
   "marks": 3,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "f9-b-s-f3",
   "type": "frq",
   "level": "On-level",
   "title": "A rug",
   "stem": "A rug is $8$ dm longer than it is wide. Its area is $33$ dm².\n\n[[geo auto 320 150 | poly 0,0 11,0 11,3 0,3 | side 11,0 0,0 w + 8 | side 11,3 11,0 w | name 5.5,1.5 33 dm²]]",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find the width by completing the square.",
     "sol": [
      {
       "p": "Call the width $w$, write the area and complete the square."
      },
      {
       "f": "[[area w 4 | w 4 | w² 4w ; 4w ?]]",
       "c": "Share $8w$ between two boxes. The missing corner is $4 \\times 4$."
      },
      {
       "w": "$w^2 + 8w + 16 = 33 + 16$",
       "r": "Write $w(w + 8) = 33$ and add $16$ to both sides.",
       "m": "M1",
       "rules": [
        [
         "Area of a rectangle",
         "$A = lw$",
         "the width is $w$ and the length is $w + 8$"
        ],
        [
         "Completing the square",
         "$x^2 + bx + \\left(\\dfrac{b}{2}\\right)^2 = \\left(x + \\dfrac{b}{2}\\right)^2$",
         "the number on $w$ is $8$"
        ]
       ],
       "y": "The unit squares fit in $w$ rows of $l$ squares each.\nA square of side $x + \\tfrac b2$ is made of $x^2$, two strips of $\\tfrac b2$ by $x$, and a corner square of side $\\tfrac b2$."
      },
      {
       "w": "$(w + 4)^2 = 49$",
       "r": "Write the left side as a square.",
       "m": "M1"
      },
      {
       "w": "$w = 3$ dm, since $w = -11$ is not a width",
       "r": "Take both roots and reject the negative one.",
       "m": "A1"
      },
      {
       "k": "A rectangle $3$ by $11$ has area $33$."
      }
     ],
     "ans": "$3$ dm"
    }
   ],
   "marks": 3,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "f9-b-s-f4",
   "type": "frq",
   "level": "On-level",
   "title": "Find the errors",
   "stem": "A student solves $x^2 - 4x - 7 = 0$ and writes $x = \\dfrac{-4 \\pm \\sqrt{16 - 28}}{2}$.",
   "parts": [
    {
     "label": "a",
     "marks": 1,
     "text": "Name the two sign errors.",
     "sol": [
      {
       "p": "Compare the student's numbers with the formula, keeping the signs of $-4x$ and $-7$."
      },
      {
       "w": "$-b$ should be $4$, and $-4ac$ should be $+28$",
       "r": "Here $b = -4$ and $c = -7$.",
       "m": "R1",
       "rules": [
        [
         "Quadratic formula",
         "if $ax^2 + bx + c = 0$ and $a \\ne 0$, then $x = \\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$",
         "$a = 1$, $b = -4$, $c = -7$"
        ]
       ],
       "y": "It is what completing the square gives when it is done once with the letters $a$, $b$ and $c$."
      },
      {
       "k": "The product $-4 \\times 1 \\times (-7)$ is positive, because two negatives are multiplied."
      }
     ],
     "ans": "$-b = 4$ and $-4ac = +28$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Solve the equation correctly.",
     "sol": [
      {
       "p": "Rebuild the formula with both signs corrected."
      },
      {
       "w": "$x = \\dfrac{4 \\pm \\sqrt{44}}{2}$",
       "r": "Substitute with the correct signs.",
       "m": "M1",
       "rules": [
        [
         "Quadratic formula",
         "if $ax^2 + bx + c = 0$ and $a \\ne 0$, then $x = \\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$",
         "$b = -4$, $c = -7$"
        ]
       ],
       "y": "It is what completing the square gives when it is done once with the letters $a$, $b$ and $c$."
      },
      {
       "w": "$x = 2 \\pm \\sqrt{11}$",
       "r": "Simplify $\\sqrt{44} = 2\\sqrt{11}$.",
       "m": "A1",
       "rules": [
        [
         "Product of roots",
         "$\\sqrt[n]{ab} = \\sqrt[n]{a} \\cdot \\sqrt[n]{b}$",
         "$\\sqrt{44} = \\sqrt4\\,\\sqrt{11}$"
        ]
       ],
       "y": "Raise $\\sqrt[n]{a} \\cdot \\sqrt[n]{b}$ to the power $n$ and you get $ab$, so it is the $n$th root of $ab$."
      },
      {
       "k": "The roots add to $4$, the opposite of the number on $x$."
      }
     ],
     "ans": "$x = 2 \\pm \\sqrt{11}$"
    }
   ],
   "marks": 3,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "f9-b-s-f5",
   "type": "frq",
   "level": "On-level",
   "title": "Read and check",
   "stem": "The graphs of $y = x^2 - 2x$ and $y = x + 4$ are shown.\n\n[[plot -3 6 -3 10 | grid | 1,-2,0 | line 1,4]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write down the two solutions of the system.",
     "sol": [
      {
       "p": "Each solution is a point where the two graphs cross."
      },
      {
       "w": "$(-1, 3)$",
       "r": "Read the first meeting point.",
       "m": "A1"
      },
      {
       "w": "$(4, 8)$",
       "r": "Read the second meeting point.",
       "m": "A1",
       "rules": [
        [
         "Solution of a system",
         "the values that make both equations true at once",
         "both graphs pass through each point"
        ]
       ],
       "y": "On a graph those values are a point on both lines, which is where the lines cross."
      },
      {
       "k": "The point $(-1, 3)$ satisfies both, with $1 + 2 = 3$ and $-1 + 4 = 3$."
      }
     ],
     "ans": "$(-1, 3)$ and $(4, 8)$"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "Check $(4, 8)$ in both equations.",
     "sol": [
      {
       "p": "A correct pair makes both equations true."
      },
      {
       "w": "$4^2 - 2(4) = 8$ and $4 + 4 = 8$",
       "r": "Put $x = 4$ into each equation.",
       "m": "A1"
      },
      {
       "k": "Setting the right sides equal gives $x^2 - 3x - 4 = 0$, which has $4$ as a root."
      }
     ],
     "ans": "Both give $8$"
    }
   ],
   "marks": 3,
   "pages": [
    5
   ],
   "calc": true
  },
  {
   "id": "f9-b-s-f6",
   "type": "frq",
   "level": "Multistage",
   "title": "A water jet",
   "stem": "The height in meters of a jet of water, $x$ m from the nozzle, is $h = -x^2 + 4x + 1$.\n\n[[plot 0 5 0 7 | fn -x^2+4*x+1 ; 0 4.236 | xl x (m) | yl h (m)]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the greatest height.",
     "sol": [
      {
       "p": "The greatest height is at the vertex, on the axis of symmetry."
      },
      {
       "f": "[[plot 0 5 0 7 | fn -x^2+4*x+1 ; 0 4.236 | va 2 | pt 2,5 ne (2, ?) | xl x (m) | yl h (m)]]",
       "c": ""
      },
      {
       "w": "$x = -\\dfrac{4}{2(-1)} = 2$",
       "r": "Find the axis of symmetry.",
       "m": "M1",
       "rules": [
        [
         "Axis of symmetry",
         "$x = -\\dfrac{b}{2a}$",
         "$a = -1$, $b = 4$"
        ]
       ],
       "y": "The two roots in the quadratic formula sit equally far on each side of $x = -\\dfrac{b}{2a}$."
      },
      {
       "w": "$h = -4 + 8 + 1 = 5$ m",
       "r": "Put $x = 2$ into the function.",
       "m": "A1"
      },
      {
       "k": "Rewritten as $5 - (x - 2)^2$, the height cannot exceed $5$."
      }
     ],
     "ans": "$5$ m"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "How far away does the water land? Round to two decimal places.",
     "sol": [
      {
       "p": "The water lands when the height is $0$, and only a positive distance counts."
      },
      {
       "f": "[[plot 0 5 0 7 | fn -x^2+4*x+1 ; 0 4.236 | pt 0,1 nw | pt 4.236,0 n (?, 0) | xl x (m) | yl h (m)]]",
       "c": ""
      },
      {
       "w": "$x = \\dfrac{-4 \\pm \\sqrt{16 + 4}}{-2}$",
       "r": "Set $h = 0$ and use the formula.",
       "m": "M1",
       "rules": [
        [
         "Quadratic formula",
         "if $ax^2 + bx + c = 0$ and $a \\ne 0$, then $x = \\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$",
         "$a = -1$, $b = 4$, $c = 1$"
        ]
       ],
       "y": "It is what completing the square gives when it is done once with the letters $a$, $b$ and $c$."
      },
      {
       "w": "$x = 4.24$ m",
       "r": "Reject the negative value.",
       "m": "A1"
      },
      {
       "k": "The other root, about $-0.24$, lies behind the nozzle."
      }
     ],
     "ans": "$4.24$ m"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "At what distances is the water $4$ m high?",
     "sol": [
      {
       "p": "Set the height to $4$ and solve the resulting quadratic."
      },
      {
       "f": "[[plot 0 5 0 7 | fn -x^2+4*x+1 ; 0 4.236 | ha 4 | pt 1,4 nw (?, 4) | pt 3,4 ne (?, 4) | xl x (m) | yl h (m)]]",
       "c": ""
      },
      {
       "w": "$x^2 - 4x + 3 = 0$",
       "r": "Set $h = 4$ and make one side zero.",
       "m": "M1"
      },
      {
       "w": "$x = 1$ m and $x = 3$ m",
       "r": "Factor as $(x - 1)(x - 3)$.",
       "m": "A1",
       "rules": [
        [
         "Zero product property",
         "if $pq = 0$, then $p = 0$ or $q = 0$",
         "$x - 1 = 0$ or $x - 3 = 0$"
        ]
       ],
       "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
      },
      {
       "k": "The two distances are evenly spaced around the axis at $2$."
      }
     ],
     "ans": "$1$ m and $3$ m"
    }
   ],
   "marks": 6,
   "pages": [
    1,
    4
   ],
   "calc": true
  },
  {
   "id": "f9-b-s-f7",
   "type": "frq",
   "level": "Multistage",
   "title": "A path around a lawn",
   "stem": "A lawn is $10$ m by $6$ m. A path $x$ m wide goes all around it. The lawn and path together cover $140$ m².\n\n[[geo auto 320 220 | poly 0,0 14,0 14,10 0,10 | part 2,2 12,2 12,8 2,8 | name 7,5 lawn | side 12,2 2,2 10 | side 12,8 12,2 6 | dim 0,5 2,5 x]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write an equation for $x$.",
     "sol": [
      {
       "p": "A path on all sides adds $x$ twice to each dimension."
      },
      {
       "f": "[[geo auto 260 210 | poly 0,0 14,0 14,10 0,10 | part 2,2 12,2 12,8 2,8 | name 7,5 lawn | dim 2,0 0,0 x | dim 12,0 2,0 10 | dim 14,0 12,0 x | dim 14,2 14,0 x | dim 14,8 14,2 6 | dim 14,10 14,8 x | seg 1,-1.943 1,-1.943 | seg 7,-1.943 7,-1.943 | seg 13,-1.943 13,-1.943 | seg 15.943,1 15.943,1 | seg 15.943,5 15.943,5 | seg 15.943,9 15.943,9]]",
       "c": "The path adds $x$ at both ends of each side."
      },
      {
       "w": "$(10 + 2x)(6 + 2x)$",
       "r": "The path adds $x$ on both sides of each length.",
       "m": "M1"
      },
      {
       "w": "$(10 + 2x)(6 + 2x) = 140$",
       "r": "Set the product equal to the total area.",
       "m": "A1",
       "rules": [
        [
         "Area of a rectangle",
         "$A = lw$",
         "the outer rectangle is $10 + 2x$ by $6 + 2x$"
        ]
       ],
       "y": "The unit squares fit in $w$ rows of $l$ squares each."
      },
      {
       "k": "With no path the product is just the lawn, $60$ m²."
      }
     ],
     "ans": "$(10 + 2x)(6 + 2x) = 140$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Solve it by completing the square.",
     "sol": [
      {
       "p": "Expand, tidy to $x^2 + 8x = 20$ and then complete the square."
      },
      {
       "w": "$x^2 + 8x = 20$",
       "r": "Expand to $4x^2 + 32x + 60 = 140$, subtract $60$ and divide by $4$.",
       "m": "M1"
      },
      {
       "w": "$(x + 4)^2 = 36$",
       "r": "Add $16$ to both sides.",
       "m": "M1",
       "rules": [
        [
         "Completing the square",
         "$x^2 + bx + \\left(\\dfrac{b}{2}\\right)^2 = \\left(x + \\dfrac{b}{2}\\right)^2$",
         "the number on $x$ is $8$"
        ]
       ],
       "y": "A square of side $x + \\tfrac b2$ is made of $x^2$, two strips of $\\tfrac b2$ by $x$, and a corner square of side $\\tfrac b2$."
      },
      {
       "w": "$x = 2$ or $x = -10$",
       "r": "Take both square roots and subtract $4$.",
       "m": "A1"
      },
      {
       "k": "The pair also satisfy $x^2 + 8x = 20$, as $4 + 16$ and $100 - 80$ show."
      }
     ],
     "ans": "$x = 2$ or $x = -10$"
    },
    {
     "label": "c",
     "marks": 1,
     "text": "How wide is the path?",
     "sol": [
      {
       "p": "Widths cannot be negative, so choose the positive root."
      },
      {
       "w": "$2$ m, since a width cannot be negative",
       "r": "Reject $-10$.",
       "m": "A1"
      },
      {
       "k": "A $2$ m path makes the outer rectangle $14$ m by $10$ m, which is $140$ m²."
      }
     ],
     "ans": "$2$ m"
    }
   ],
   "marks": 6,
   "pages": [
    3,
    2
   ],
   "calc": true
  }
 ]
};
