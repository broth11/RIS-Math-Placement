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
       "ok": false
      },
      {
       "t": "the $y$-intercept",
       "fb": "That is where $x = 0$.",
       "ok": false
      },
      {
       "t": "the $x$-intercepts",
       "fb": "There $y = 0$.",
       "ok": true
      },
      {
       "t": "the axis of symmetry",
       "fb": "That is a line, not a solution.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[plot -5 5 -5 6 | fn x^2-4 | pt -2,0 nw (−2, 0) | pt 2,0 ne (2, 0)]]",
       "c": ""
      },
      {
       "w": "$y = 0$ on the $x$-axis",
       "r": "Link the equation with the graph."
      }
     ],
     "marks": 1
    },
    {
     "id": "f9-p1-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "A parabola opens upward with vertex $(1, 2)$. How many real solutions does $y = 0$ have?",
     "opts": [
      {
       "t": "infinitely many",
       "fb": "A parabola meets a line at most twice.",
       "ok": false
      },
      {
       "t": "none",
       "fb": "The whole graph is above the $x$-axis.",
       "ok": true
      },
      {
       "t": "one",
       "fb": "That needs the vertex on the axis.",
       "ok": false
      },
      {
       "t": "two",
       "fb": "That needs the vertex below the axis.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[plot -3 5 -1 8 | fn (x-1)^2+2 | pt 1,2 se (1, 2)]]",
       "c": "The lowest point is above the x-axis, so the graph never reaches y = 0."
      },
      {
       "w": "Lowest $y$ is $2 > 0$",
       "r": "Compare the vertex with the axis."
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
       "ok": false
      },
      {
       "t": "Nothing is missing",
       "fb": "Then there is nothing to compare.",
       "ok": false
      },
      {
       "t": "The line $y = 3x + 4$, or rearrange to $y = x^2 - 3x - 4$",
       "fb": "Both sides are needed.",
       "ok": true
      },
      {
       "t": "The point $(0, 4)$ only",
       "fb": "A line is needed.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[plot -5 7 -2 20 | fn x^2 | dash 3,4 | pt -1,1 w (−1, 1) | pt 4,16 e (4, 16)]]",
       "c": "The solutions are the x-values where the parabola and the line cross."
      },
      {
       "w": "$x^2 - 3x - 4 = 0$",
       "r": "Write in standard form first."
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
         "w": "$x$-intercepts $-2$ and $3$",
         "r": "Read where the graph meets the $x$-axis.",
         "m": "M1"
        },
        {
         "w": "$x = -2, 3$",
         "r": "State both.",
         "m": "A1"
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
         "w": "$(x + 7)(x - 1) = 0$, so $x = -7, 1$",
         "r": "Factor to find the intercepts.",
         "m": "M1"
        },
        {
         "w": "Axis $x = -3$",
         "r": "Take the midpoint of the zeros.",
         "m": "M1"
        },
        {
         "w": "Vertex $(-3, -16)$",
         "r": "Put $x = -3$ into the rule.",
         "m": "A1"
        },
        {
         "f": "[[plot -9 3 -18 8 | fn x^2+6x-7 | pt -7,0 ne (−7, 0) | pt 1,0 nw (1, 0) | pt -3,-16 s (−3, −16)]]",
         "c": ""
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
         "w": "$x^2 - 6x + k = (x - 3)^2 + k - 9$",
         "r": "Write in vertex form.",
         "m": "M1"
        },
        {
         "w": "Vertex height $k - 9$: one solution when $k = 9$",
         "r": "The vertex touches the axis.",
         "m": "A1"
        },
        {
         "w": "Two when $k < 9$, none when $k > 9$",
         "r": "The graph opens upward.",
         "m": "A1"
        },
        {
         "f": "[[plot -1 7 -6 10 | fn x^2-6x+9 | fd x^2-6x+5 | fd x^2-6x+13 | tag 3,4 n k = 13 | tag 3,0 n k = 9 | tag 3,-4 s k = 5]]",
         "c": "Changing k moves the parabola up or down."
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
         "w": "$x = 1, 5$",
         "r": "Factor $(x - 1)(x - 5)$.",
         "m": "A1"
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
       "ok": false
      },
      {
       "t": "subtract $45$",
       "fb": "Add $45$ to undo $-45$.",
       "ok": false
      },
      {
       "t": "divide by $x$",
       "fb": "That loses solutions.",
       "ok": false
      },
      {
       "t": "add $45$ and divide by $5$ to get $x^2 = 9$",
       "fb": "Isolate the square first.",
       "ok": true
      }
     ],
     "sol": [
      {
       "w": "$x^2 = 9$, $x = \\pm 3$",
       "r": "Isolate, then take both roots."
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
       "ok": false
      },
      {
       "t": "infinitely many",
       "fb": "Only two at most.",
       "ok": false
      },
      {
       "t": "one",
       "fb": "A square is never negative.",
       "ok": false
      },
      {
       "t": "none",
       "fb": "$x^2 = -\\tfrac49$ is impossible for real numbers.",
       "ok": true
      }
     ],
     "sol": [
      {
       "f": "[[plot -3 3 -2 20 | fn 9x^2+4 | pt 0,4 se (0, 4)]]",
       "c": "The graph of y = 9x² + 4 stays above the x-axis."
      },
      {
       "w": "$x^2 = -\\dfrac49$",
       "r": "Isolate the square."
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
       "ok": false
      },
      {
       "t": "The value $x = -5$",
       "fb": "$-5 + 3 = -2$.",
       "ok": false
      },
      {
       "t": "Nothing",
       "fb": "There are two solutions.",
       "ok": false
      },
      {
       "t": "The negative root: $x + 3 = -8$, so $x = -11$",
       "fb": "Both $8$ and $-8$ square to $64$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "f": "[[nl -12 8 2 | {-11} U {5}]]",
       "c": "Both numbers are 8 units from −3."
      },
      {
       "w": "$x + 3 = \\pm 8$",
       "r": "Take both roots."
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
         "w": "$x = \\pm\\sqrt{49}$",
         "r": "Take both square roots.",
         "m": "M1"
        },
        {
         "w": "$x = \\pm 7$",
         "r": "Evaluate the root.",
         "m": "A1"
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
         "w": "$(x - 1)^2 = 25$",
         "r": "Divide by $2$.",
         "m": "M1"
        },
        {
         "w": "$x - 1 = \\pm 5$",
         "r": "Take both roots.",
         "m": "M1"
        },
        {
         "w": "$x = 6$ or $x = -4$",
         "r": "Add $1$.",
         "m": "A1"
        },
        {
         "f": "[[plot -6 8 -10 60 | fn 2(x-1)^2 | dash 0,50 | pt -4,50 sw (−4, 50) | pt 6,50 se (6, 50)]]",
         "c": ""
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
         "w": "$(x - 2)(x + 2) = x^2 - 4$",
         "r": "Multiply the sides.",
         "m": "M1"
        },
        {
         "w": "$x^2 = 36$, so $x = 6$",
         "r": "Set equal to $32$; take the positive root.",
         "m": "M1"
        },
        {
         "w": "$4$ m by $8$ m",
         "r": "Put $x = 6$ into each side.",
         "m": "A1"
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
         "w": "$2x + 1 = \\pm 3\\sqrt2$",
         "r": "Take both roots and simplify.",
         "m": "M1"
        },
        {
         "w": "$x = \\dfrac{-1 \\pm 3\\sqrt2}{2}$",
         "r": "Subtract $1$ and halve.",
         "m": "A1"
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
       "ok": false
      },
      {
       "t": "$4$",
       "fb": "Square the half.",
       "ok": false
      },
      {
       "t": "$8$",
       "fb": "Halve $b$ before squaring.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[area x 4 | x 4 | x² 4x ; 4x 16]]",
       "c": "Half of 8 goes on each side. The missing corner is 4 × 4 = 16."
      },
      {
       "w": "$\\left(\\dfrac{8}{2}\\right)^2 = 16$",
       "r": "Halve, then square."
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
       "ok": false
      },
      {
       "t": "$162$",
       "fb": "Twice $9$, not twice $81$.",
       "ok": false
      },
      {
       "t": "$81$",
       "fb": "The constant is $9^2$.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$b = \\pm 2\\sqrt{81}$",
       "r": "Use the square pattern."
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
       "ok": false
      },
      {
       "t": "The bracket should be $(x + 6)^2$",
       "fb": "Use half of $6$.",
       "ok": false
      },
      {
       "t": "Nothing is wrong",
       "fb": "$(x+3)^2$ equals $x^2 + 6x + 9$.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[area x 3 | x 3 | x² 3x ; 3x 9]]",
       "c": "The corner of area 9 completes the square, so 9 is added to both sides."
      },
      {
       "w": "$x^2 + 6x + 9 = 16$",
       "r": "Add to both sides."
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
         "f": "[[area x 1 | x 1 | x² x ; x 1]]",
         "c": "The corner that completes the square has area 1."
        },
        {
         "w": "$x^2 + 2x + 1 = 16$",
         "r": "Add $1$ to both sides.",
         "m": "M1"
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
         "w": "$x^2 - 8x = -11$",
         "r": "Move the constant.",
         "m": "M1"
        },
        {
         "w": "$(x - 4)^2 = 5$",
         "r": "Add $16$ to both sides.",
         "m": "M1"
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
         "w": "$x^2 + 6x = 16$",
         "r": "Divide by $3$ and move the constant.",
         "m": "M1"
        },
        {
         "w": "$(x + 3)^2 = 25$",
         "r": "Add $9$ to both sides.",
         "m": "M1"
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
         "w": "$\\left(x + \\dfrac52\\right)^2 - \\dfrac{21}{4}$",
         "r": "Complete the square.",
         "m": "M1"
        },
        {
         "w": "Minimum $-\\dfrac{21}{4}$",
         "r": "The square is at least $0$.",
         "m": "A1"
        },
        {
         "f": "[[plot -7 2 -7 6 | fn x^2+5x+1 | pt -2.5,-5.25 s | tag -2.5,-5.25 e (−5/2, −21/4)]]",
         "c": ""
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
       "ok": false
      },
      {
       "t": "$x = \\dfrac{-b \\pm \\sqrt{b^2 + 4ac}}{2a}$",
       "fb": "The sign is minus $4ac$.",
       "ok": false
      },
      {
       "t": "$x = -b \\pm \\dfrac{\\sqrt{b^2 - 4ac}}{2a}$",
       "fb": "$-b$ is over $2a$ too.",
       "ok": false
      },
      {
       "t": "$x = \\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$",
       "fb": "The whole numerator is over $2a$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "w": "$x = \\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$",
       "r": "Recall the formula."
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
       "ok": false
      },
      {
       "t": "one solution",
       "fb": "That is when the discriminant is $0$.",
       "ok": false
      },
      {
       "t": "two solutions",
       "fb": "That needs a positive discriminant.",
       "ok": false
      },
      {
       "t": "no real solutions",
       "fb": "A negative number has no real square root.",
       "ok": true
      }
     ],
     "sol": [
      {
       "f": "[[plot -3 5 -1 8 | fn x^2-2x+3]]",
       "c": "An example with b² − 4ac < 0: the graph never meets the x-axis."
      },
      {
       "w": "$\\sqrt{\\text{negative}}$ is not real",
       "r": "Look under the root."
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
       "ok": false
      },
      {
       "t": "$b$ is $5$",
       "fb": "$b = -5$.",
       "ok": false
      },
      {
       "t": "First move $-3$: $x^2 - 5x - 6 = 0$, so $c = -6$",
       "fb": "The equation must equal $0$.",
       "ok": true
      },
      {
       "t": "Nothing is wrong",
       "fb": "The right side is not zero.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$x^2 - 5x - 6 = 0$",
       "r": "Make one side zero."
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
         "w": "$x = \\dfrac{-7 \\pm \\sqrt{49 - 40}}{4}$",
         "r": "Substitute $a = 2$, $b = 7$, $c = 5$.",
         "m": "M1"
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
         "w": "$5x^2 - 8x + 3 = 0$",
         "r": "Move $-3$ to the left.",
         "m": "M1"
        },
        {
         "w": "$x = \\dfrac{8 \\pm \\sqrt{64 - 60}}{10}$",
         "r": "Put the values into the quadratic formula.",
         "m": "M1"
        },
        {
         "w": "$x = 1$ or $x = \\dfrac35$",
         "r": "Work out both values.",
         "m": "A1"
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
         "w": "$25 - 32 = -7 < 0$",
         "r": "Find the discriminant.",
         "m": "M1"
        },
        {
         "w": "None",
         "r": "A negative discriminant gives no real roots.",
         "m": "A1"
        },
        {
         "f": "[[plot -2 7 -1 9 | fn x^2-5x+8]]",
         "c": "The graph never meets the x-axis."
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
         "w": "$0 = -16t^2 + 48t + 5$",
         "r": "Set $h = 0$.",
         "m": "M1"
        },
        {
         "w": "$t = \\dfrac{-48 \\pm \\sqrt{2304 + 320}}{-32}$",
         "r": "Put the values into the quadratic formula.",
         "m": "M1"
        },
        {
         "w": "$t \\approx 3.10$ s",
         "r": "Take the positive value.",
         "m": "A1"
        },
        {
         "f": "[[plot 0 4 0 50 | fn -16x^2+48x+5 ; 0 3.101 | pt 0,5 e (0, 5) | pt 3.1,0 ne (3.10, 0) | xl time (s) | yl height (ft)]]",
         "c": ""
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
         "w": "$k^2 - 36 = 0$",
         "r": "Set the discriminant to $0$.",
         "m": "M1"
        },
        {
         "w": "$k = \\pm 6$",
         "r": "Take both roots.",
         "m": "A1"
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
       "ok": false
      },
      {
       "t": "$0$, $1$ or $2$ points",
       "fb": "Substituting gives a quadratic.",
       "ok": true
      },
      {
       "t": "at most $1$ point",
       "fb": "A line can cross twice.",
       "ok": false
      },
      {
       "t": "any number of points",
       "fb": "A quadratic has at most two roots.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[plot -4 4 -4 7 | fn x^2 | dash 1,2 | dash 2,-1 | dash 1,-2.5]]",
       "c": "The three dashed lines meet the parabola at 2, 1 and 0 points."
      },
      {
       "w": "A quadratic has $0$, $1$ or $2$ real roots",
       "r": "Think about the substituted equation."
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
       "ok": false
      },
      {
       "t": "set $x^2 = 5x + 24$",
       "fb": "Both equal $y$.",
       "ok": true
      },
      {
       "t": "multiply the equations",
       "fb": "This is not needed.",
       "ok": false
      },
      {
       "t": "add the two equations",
       "fb": "That keeps both variables.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$x^2 - 5x - 24 = 0$",
       "r": "Set the expressions equal."
      }
     ],
     "marks": 1
    },
    {
     "id": "f9-p5-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student solves a system and gives only $x = -3$ and $x = 8$. What is missing?",
     "opts": [
      {
       "t": "Nothing",
       "fb": "A system needs pairs.",
       "ok": false
      },
      {
       "t": "The $y$-values: each solution is a point",
       "fb": "Put each $x$ into one equation.",
       "ok": true
      },
      {
       "t": "A third $x$",
       "fb": "A quadratic has two roots.",
       "ok": false
      },
      {
       "t": "The vertex",
       "fb": "That is not a solution.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "Solutions are $(x, y)$",
       "r": "Find $y$ for each $x$."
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
         "w": "$x^2 - x - 6 = 0$",
         "r": "Set the expressions equal.",
         "m": "M1"
        },
        {
         "w": "$x = 3$ or $x = -2$",
         "r": "Write the left side as two brackets.",
         "m": "M1"
        },
        {
         "w": "$(3, 9)$ and $(-2, 4)$",
         "r": "Find each $y$.",
         "m": "A1"
        },
        {
         "f": "[[plot -5 6 -2 12 | fn x^2 | dash 1,6 | pt 3,9 se (3, 9) | pt -2,4 w (−2, 4)]]",
         "c": ""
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
         "w": "$x^2 - 3x - 10 = 0$",
         "r": "Set equal and collect.",
         "m": "M1"
        },
        {
         "w": "$x = 5$ or $x = -2$",
         "r": "Write the left side as two brackets.",
         "m": "M1"
        },
        {
         "w": "$(5, 8)$ and $(-2, 1)$",
         "r": "Use the line for $y$.",
         "m": "A1"
        },
        {
         "f": "[[plot -5 8 -9 11 | dash 1,3 | fn x^2-2x-7 | pt 5,8 se (5, 8) | pt -2,1 w (−2, 1)]]",
         "c": ""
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
         "w": "$x^2 - 2x + 1 = 0$",
         "r": "Set equal and collect.",
         "m": "M1"
        },
        {
         "w": "$(x - 1)^2 = 0$, so $x = 1$ only",
         "r": "Factor the perfect square.",
         "m": "M1"
        },
        {
         "w": "One point, $(1, 1)$",
         "r": "Put $x = 1$ into the line.",
         "m": "R1"
        },
        {
         "f": "[[plot -4 5 -4 9 | fn x^2 | dash 2,-1 | pt 1,1 se (1, 1)]]",
         "c": "The line touches the parabola at one point."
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
         "w": "$x^2 - 2x - c = 0$ with $4 + 4c < 0$",
         "r": "Use the discriminant.",
         "m": "M1"
        },
        {
         "w": "$c < -1$",
         "r": "Solve the inequality.",
         "m": "A1"
        },
        {
         "f": "[[plot -4 5 -4 9 | fn x^2 | dash 2,-1 | line 2,-3]]",
         "c": "Lines with c < −1, such as c = −3, pass below the parabola."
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
     "ok": false
    },
    {
     "t": "$x = 1$",
     "fb": "That is the axis of symmetry.",
     "ok": false
    },
    {
     "t": "$x = -2$ and $x = 4$",
     "fb": "The graph crosses the $x$-axis there.",
     "ok": true
    },
    {
     "t": "$x = 2$ and $x = -4$",
     "fb": "The signs are swapped.",
     "ok": false
    }
   ],
   "sol": [
    {
     "f": "[[plot -5 7 -10 6 | grid | 1,-2,-8 | pt -2,0 nw (−2, 0) | pt 4,0 ne (4, 0)]]",
     "c": "Read the x-intercepts."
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
     "ok": false
    },
    {
     "t": "$x = 9$ only",
     "fb": "$(-9)^2$ is also $81$.",
     "ok": false
    },
    {
     "t": "there are none",
     "fb": "$81$ is positive, so there are two.",
     "ok": false
    }
   ],
   "sol": [
    {
     "w": "$x = \\pm\\sqrt{81} = \\pm 9$",
     "r": "Take both square roots."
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
     "ok": false
    },
    {
     "t": "$7$",
     "fb": "Square the $7$.",
     "ok": false
    },
    {
     "t": "$14$",
     "fb": "Halve the coefficient of $x$, then square.",
     "ok": false
    }
   ],
   "sol": [
    {
     "w": "$\\left(\\dfrac{14}{2}\\right)^2 = 7^2 = 49$",
     "r": "Halve $14$ and square the result."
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
     "ok": false
    },
    {
     "t": "none",
     "fb": "$b^2 - 4ac = -24$, which is negative.",
     "ok": true
    },
    {
     "t": "two",
     "fb": "That needs $b^2 - 4ac > 0$.",
     "ok": false
    },
    {
     "t": "one",
     "fb": "That needs $b^2 - 4ac = 0$.",
     "ok": false
    }
   ],
   "sol": [
    {
     "w": "$b^2 - 4ac = 2^2 - 4(1)(7) = -24$",
     "r": "Substitute $a = 1$, $b = 2$ and $c = 7$."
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
     "ok": false
    },
    {
     "t": "exactly one",
     "fb": "$x^2 - 2x + 1 = 0$ has a repeated root.",
     "ok": true
    },
    {
     "t": "two",
     "fb": "The line only touches the parabola.",
     "ok": false
    },
    {
     "t": "none",
     "fb": "The two graphs meet at $(1, 1)$.",
     "ok": false
    }
   ],
   "sol": [
    {
     "w": "$x^2 = 2x - 1$, so $(x - 1)^2 = 0$",
     "r": "Set the two expressions equal."
    },
    {
     "f": "[[plot -3 4 -2 8 | 1,0,0 | line 2,-1 | pt 1,1 e (1, 1)]]",
     "c": "The line touches the parabola once."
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
       "w": "Axis $x = -1$, vertex $(-1, -4)$, $y$-intercept $-3$",
       "r": "Find the key points of $y = x^2 + 2x - 3$.",
       "m": "M1"
      },
      {
       "w": "[[plot -5 4 -5 6 | grid | 1,2,-3 | pt -3,0 nw (−3, 0) | pt 1,0 ne (1, 0) | pt -1,-4 s (−1, −4)]]",
       "r": "Draw the parabola.",
       "m": "A1"
      },
      {
       "w": "$x = -3$ and $x = 1$",
       "r": "Read the $x$-intercepts.",
       "m": "A1"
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
       "w": "$(x - 3)^2 = 25$",
       "r": "Divide both sides by $2$.",
       "m": "M1"
      },
      {
       "w": "$x - 3 = \\pm 5$",
       "r": "Take both square roots.",
       "m": "M1"
      },
      {
       "w": "$x = 8$ or $x = -2$",
       "r": "Add $3$.",
       "m": "A1"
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
       "w": "$x^2 + 10x + 25 = 11 + 25$",
       "r": "Add the square of half of $10$ to both sides.",
       "m": "M1"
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
       "w": "$x = \\dfrac{-(-5) \\pm \\sqrt{(-5)^2 - 4(2)(-1)}}{2(2)}$",
       "r": "Substitute $a = 2$, $b = -5$ and $c = -1$ into the formula.",
       "m": "M1"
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
       "w": "$x^2 - 3x - 4 = 0$",
       "r": "Set the two expressions equal and make one side zero.",
       "m": "M1"
      },
      {
       "w": "$x = 4$ or $x = -1$",
       "r": "Factor as $(x - 4)(x + 1)$.",
       "m": "A1"
      },
      {
       "w": "$(4, 12)$ and $(-1, -3)$",
       "r": "Put each $x$ into $y = 3x$.",
       "m": "A1"
      },
      {
       "f": "[[plot -5 6 -6 16 | 1,0,-4 | line 3,0 | pt 4,12 w (4, 12) | pt -1,-3 e (−1, −3)]]",
       "c": ""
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
       "w": "$-5(t - 3)(t + 1) = 0$",
       "r": "Set $h = 0$ and factor.",
       "m": "M1"
      },
      {
       "w": "$t = 3$ s",
       "r": "Time cannot be negative.",
       "m": "A1"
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
       "w": "$t = -\\dfrac{b}{2a} = -\\dfrac{10}{2(-5)} = 1$",
       "r": "Find the axis of symmetry.",
       "m": "M1"
      },
      {
       "w": "$h = -5 + 10 + 15 = 20$ m",
       "r": "Put $t = 1$ into the function.",
       "m": "A1"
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
       "w": "$t^2 - 2t - 1 = 0$, so $t = \\dfrac{2 \\pm \\sqrt{8}}{2}$",
       "r": "Set $h = 10$, divide by $-5$ and use the formula.",
       "m": "M1"
      },
      {
       "w": "$t = 2.41$ s",
       "r": "Reject the negative value.",
       "m": "A1"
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
       "w": "$x(x + 6) = 40$",
       "r": "Area is width times length.",
       "m": "M1"
      },
      {
       "w": "$x^2 + 6x = 40$",
       "r": "Expand the bracket.",
       "m": "A1"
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
       "w": "$x^2 + 6x + 9 = 49$",
       "r": "Add $9$ to both sides.",
       "m": "M1"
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
       "w": "$4$ m by $10$ m, since a length cannot be negative",
       "r": "Reject $-10$.",
       "m": "A1"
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
     "ok": false
    },
    {
     "t": "none",
     "fb": "The graph never meets the $x$-axis.",
     "ok": true
    },
    {
     "t": "two",
     "fb": "The graph would have to cross the axis twice.",
     "ok": false
    },
    {
     "t": "one",
     "fb": "The vertex would have to be on the axis.",
     "ok": false
    }
   ],
   "sol": [
    {
     "w": "The vertex $(-1, 2)$ is above the axis and the graph opens upward",
     "r": "Read the graph."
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
     "ok": false
    },
    {
     "t": "$(x - 5)^2 = 0$",
     "fb": "Only $x = 5$ makes it true.",
     "ok": true
    },
    {
     "t": "$x^2 + 25 = 0$",
     "fb": "It has none.",
     "ok": false
    },
    {
     "t": "$x^2 - 5 = 0$",
     "fb": "It has $x = \\pm\\sqrt5$.",
     "ok": false
    }
   ],
   "sol": [
    {
     "w": "$x - 5 = 0$",
     "r": "Only zero has a square of zero."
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
     "ok": false
    },
    {
     "t": "$(x + 4)^2 = 5$",
     "fb": "Add $16$ to both sides.",
     "ok": false
    },
    {
     "t": "$(x + 4)^2 = 21$",
     "fb": "$x^2 + 8x + 16 = 5 + 16$.",
     "ok": true
    },
    {
     "t": "$(x + 4)^2 = -11$",
     "fb": "Move $-5$ across as $+5$.",
     "ok": false
    }
   ],
   "sol": [
    {
     "w": "$x^2 + 8x + 16 = 5 + 16$",
     "r": "Move the constant and add $16$ to both sides."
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
     "ok": false
    },
    {
     "t": "$x^2 + 3x - 2 = 0$",
     "fb": "$b^2 - 4ac = 9 + 8 = 17$.",
     "ok": true
    },
    {
     "t": "$x^2 - 3x - 2 = 0$",
     "fb": "That gives $\\dfrac{3 \\pm \\sqrt{17}}{2}$.",
     "ok": false
    },
    {
     "t": "$x^2 + 3x + 2 = 0$",
     "fb": "$9 - 8 = 1$.",
     "ok": false
    }
   ],
   "sol": [
    {
     "w": "$-b = -3$, $b^2 - 4ac = 17$ and $2a = 2$",
     "r": "Read $a$, $b$ and $c$ from the formula."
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
     "ok": false
    },
    {
     "t": "$(6, 36)$",
     "fb": "$36 \\ne 6 + 6$.",
     "ok": false
    },
    {
     "t": "$(2, 4)$",
     "fb": "$4 \\ne 2 + 6$.",
     "ok": false
    },
    {
     "t": "$(3, 9)$",
     "fb": "$9 = 3^2$ and $9 = 3 + 6$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "w": "$3^2 = 9$ and $3 + 6 = 9$",
     "r": "Check the point in both equations."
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
       "w": "Draw the line $y = 3$",
       "r": "The solutions are where the graph has height $3$.",
       "m": "M1"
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
       "m": "A1"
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
       "w": "$w^2 + 8w + 16 = 33 + 16$",
       "r": "Write $w(w + 8) = 33$ and add $16$ to both sides.",
       "m": "M1"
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
       "w": "$-b$ should be $4$, and $-4ac$ should be $+28$",
       "r": "Here $b = -4$ and $c = -7$.",
       "m": "R1"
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
       "w": "$x = \\dfrac{4 \\pm \\sqrt{44}}{2}$",
       "r": "Substitute with the correct signs.",
       "m": "M1"
      },
      {
       "w": "$x = 2 \\pm \\sqrt{11}$",
       "r": "Simplify $\\sqrt{44} = 2\\sqrt{11}$.",
       "m": "A1"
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
       "w": "$(-1, 3)$",
       "r": "Read the first meeting point.",
       "m": "A1"
      },
      {
       "w": "$(4, 8)$",
       "r": "Read the second meeting point.",
       "m": "A1"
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
       "w": "$4^2 - 2(4) = 8$ and $4 + 4 = 8$",
       "r": "Put $x = 4$ into each equation.",
       "m": "A1"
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
       "w": "$x = -\\dfrac{b}{2a} = -\\dfrac{4}{2(-1)} = 2$",
       "r": "Find the axis of symmetry.",
       "m": "M1"
      },
      {
       "w": "$h = -4 + 8 + 1 = 5$ m",
       "r": "Put $x = 2$ into the function.",
       "m": "A1"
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
       "w": "$x = \\dfrac{-4 \\pm \\sqrt{16 + 4}}{-2}$",
       "r": "Set $h = 0$ and use the formula.",
       "m": "M1"
      },
      {
       "w": "$x = 4.24$ m",
       "r": "Reject the negative value.",
       "m": "A1"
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
       "w": "$x^2 - 4x + 3 = 0$",
       "r": "Set $h = 4$ and make one side zero.",
       "m": "M1"
      },
      {
       "w": "$x = 1$ m and $x = 3$ m",
       "r": "Factor as $(x - 1)(x - 3)$.",
       "m": "A1"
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
       "w": "$(10 + 2x)(6 + 2x)$",
       "r": "The path adds $x$ on both sides of each length.",
       "m": "M1"
      },
      {
       "w": "$(10 + 2x)(6 + 2x) = 140$",
       "r": "Set the product equal to the total area.",
       "m": "A1"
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
       "w": "$x^2 + 8x = 20$",
       "r": "Expand to $4x^2 + 32x + 60 = 140$, subtract $60$ and divide by $4$.",
       "m": "M1"
      },
      {
       "w": "$(x + 4)^2 = 36$",
       "r": "Add $16$ to both sides.",
       "m": "M1"
      },
      {
       "w": "$x = 2$ or $x = -10$",
       "r": "Take both square roots and subtract $4$.",
       "m": "A1"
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
       "w": "$2$ m, since a width cannot be negative",
       "r": "Reject $-10$.",
       "m": "A1"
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
