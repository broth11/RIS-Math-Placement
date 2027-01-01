window.UNITS=window.UNITS||{};
window.UNITS.c5={
 "id": "c5",
 "no": 5,
 "title": "Graphs of Quadratic and Other Functions",
 "pages": [
  {
   "n": 1,
   "title": "Reading quadratic graphs",
   "skills": "5.1",
   "topic": "Quadratic graphs",
   "uses": [],
   "goal": "Read the vertex, intercepts and solutions of a quadratic from its graph.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "c5-p1-m1",
     "type": "mcq",
     "kind": "Definition",
     "stem": "What are the $x$-intercepts of $y = f(x)$ also called?",
     "opts": [
      {
       "t": "The maximum values of $f$",
       "fb": "These are $y$-values.",
       "ok": false,
       "y": "Confused inputs with output values."
      },
      {
       "t": "The axis of symmetry",
       "fb": "This is the vertical line through the vertex.",
       "ok": false,
       "y": "Named a line that runs through the middle of the graph."
      },
      {
       "t": "The zeros of $f$, or the solutions of $f(x) = 0$",
       "fb": "At an $x$-intercept the output is $0$.",
       "ok": true
      },
      {
       "t": "The vertex of $f$",
       "fb": "The vertex is the highest or lowest point.",
       "ok": false,
       "y": "Named the turning point, which is not where the graph crosses the axis."
      }
     ],
     "sol": [
      {
       "p": "Ask what is true about every point on the $x$-axis, and put that into $y = f(x)$."
      },
      {
       "f": "[[plot -4 6 -6 7 | fn x^2-2x-3 | pt -1,0 sw zero | pt 3,0 se zero]]",
       "c": "An example. The zeros are where the graph crosses the x-axis."
      },
      {
       "w": "On the $x$-axis, $y = 0$, so $f(x) = 0$ there",
       "r": "Write what a point on the axis means.",
       "rules": [
        [
         "Zeros of a function",
         "the $x$-intercepts of $y = f(x)$ are the solutions of $f(x) = 0$",
         ""
        ]
       ],
       "y": "The height of the graph is the output, and it is $0$ exactly on the $x$-axis."
      },
      {
       "w": "Zeros, roots, or solutions of $f(x) = 0$",
       "r": "Collect the usual names for these $x$-values."
      },
      {
       "k": "In the example graph, $x^2 - 2x - 3$ is $0$ at $-1$ and at $3$."
      }
     ],
     "marks": 1
    },
    {
     "id": "c5-p1-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "A parabola crosses the $x$-axis at $x = -2$ and $x = 6$. Where is its axis of symmetry?",
     "hint": "sketch",
     "opts": [
      {
       "t": "$y = 2$",
       "fb": "The axis of symmetry is a vertical line.",
       "ok": false,
       "y": "Wrote the line as horizontal, but the axis of a parabola like this is vertical."
      },
      {
       "t": "$x = 4$",
       "fb": "This is half of the distance between the zeros.",
       "ok": false,
       "y": "Took the distance between the intercepts and halved it, but did not move to the middle point."
      },
      {
       "t": "$x = 2$",
       "fb": "It is halfway between the zeros: $\\tfrac{-2 + 6}{2} = 2$.",
       "ok": true
      },
      {
       "t": "$x = 0$",
       "fb": "The zeros are not the same distance from $0$.",
       "ok": false,
       "y": "Assumed the axis is the $y$-axis."
      }
     ],
     "sol": [
      {
       "p": "Both intercepts have height $0$, so the axis lies exactly between them."
      },
      {
       "f": "[[plot -4 8 -10 6 | fn 0.5(x+2)(x-6) | va 2 | pt -2,0 nw −2 | pt 6,0 ne 6]]",
       "c": "The axis is halfway between the x-intercepts."
      },
      {
       "w": "$x = \\dfrac{-2 + 6}{2} = 2$",
       "r": "Average the two intercepts.",
       "rules": [
        [
         "Symmetry of a parabola",
         "points at the same height are equally far from the axis, so the axis is $x = \\dfrac{p + q}{2}$",
         "$p = -2$ and $q = 6$"
        ]
       ],
       "y": "A parabola folds onto itself along its axis, so each point has a partner straight across."
      },
      {
       "w": "The axis is the line $x = 2$",
       "r": "Write it as an equation of a vertical line."
      },
      {
       "k": "The line $x = 2$ is $4$ units from each intercept."
      }
     ],
     "marks": 1
    },
    {
     "id": "c5-p1-m3",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "A parabola opens upward and its vertex is $(3, 5)$. How many solutions does $f(x) = 0$ have?",
     "hint": "sketch",
     "opts": [
      {
       "t": "None",
       "fb": "The lowest point is above the $x$-axis.",
       "ok": true
      },
      {
       "t": "Five",
       "fb": "$5$ is the least value of $f$.",
       "ok": false,
       "y": "Read the least value as the number of solutions."
      },
      {
       "t": "One",
       "fb": "The vertex would have to be on the $x$-axis.",
       "ok": false,
       "y": "Counted a graph that only touches the axis, which would need the vertex at height $0$."
      },
      {
       "t": "Two",
       "fb": "The graph would have to go below the $x$-axis.",
       "ok": false,
       "y": "Pictured a parabola that opens downward."
      }
     ],
     "sol": [
      {
       "p": "Picture where the lowest point is compared with the $x$-axis."
      },
      {
       "f": "[[plot -1 7 -2 11 | fn (x-3)^2+5 | pt 3,5 s (3, 5)]]",
       "c": "The whole graph is above the x-axis."
      },
      {
       "w": "The least value of $f$ is $5$",
       "r": "Read the height of the vertex, since it opens upward.",
       "rules": [
        [
         "Vertex of a parabola",
         "opens upward: the vertex is the lowest point; opens downward: the highest",
         "it opens upward, so $(3, 5)$ is the lowest point"
        ]
       ],
       "y": "A parabola turns only once, and it turns at its vertex."
      },
      {
       "w": "$f(x)$ is never $0$, so there are no solutions",
       "r": "Compare $5$ with $0$.",
       "rules": [
        [
         "Zeros of a function",
         "the $x$-intercepts of $y = f(x)$ are the solutions of $f(x) = 0$",
         "a solution would need a point at height $0$"
        ]
       ],
       "y": "The height of the graph is the output, and it is $0$ exactly on the $x$-axis."
      },
      {
       "k": "An example, $(x - 3)^2 + 5 = 0$, needs a square equal to $-5$, which cannot happen."
      }
     ],
     "marks": 1
    },
    {
     "id": "c5-p1-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Key features",
     "stem": "The graph shows $y = f(x)$.\n\n[[plot -8 8 -6 6 | grid | 1,-2,-3]]",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Write the $x$-intercepts, the $y$-intercept and the vertex.",
       "sol": [
        {
         "p": "Each feature is a special point on the graph, so read where it crosses the axes and where it turns."
        },
        {
         "w": "$(-1, 0)$ and $(3, 0)$",
         "r": "Read where the graph meets the $x$-axis.",
         "m": "A1",
         "rules": [
          [
           "Intercepts",
           "on the $x$-axis $y = 0$, and on the $y$-axis $x = 0$",
           "on the $x$-axis $y = 0$"
          ]
         ],
         "y": "Every point on an axis has no distance from that axis."
        },
        {
         "w": "$(0, -3)$",
         "r": "Read where the graph meets the $y$-axis.",
         "m": "A1",
         "rules": [
          [
           "Intercepts",
           "on the $x$-axis $y = 0$, and on the $y$-axis $x = 0$",
           "on the $y$-axis $x = 0$"
          ]
         ],
         "y": "Every point on an axis has no distance from that axis."
        },
        {
         "w": "$(1, -4)$",
         "r": "Read the lowest point.",
         "m": "A1",
         "rules": [
          [
           "Vertex of a parabola",
           "opens upward: the vertex is the lowest point; opens downward: the highest",
           "it opens upward"
          ]
         ],
         "y": "A parabola turns only once, and it turns at its vertex."
        },
        {
         "f": "[[plot -8 8 -6 6 | grid | 1,-2,-3 | pt -1,0 sw (−1, 0) | pt 3,0 se (3, 0) | pt 0,-3 w (0, −3) | pt 1,-4 s (1, −4)]]",
         "c": ""
        },
        {
         "k": "The axis halfway between $-1$ and $3$ is $x = 1$, which passes through $(1, -4)$."
        }
       ],
       "ans": "$(-1, 0)$, $(3, 0)$; $(0, -3)$; $(1, -4)$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "State the solutions of $f(x) = 0$ and the minimum value of $f$.",
       "sol": [
        {
         "p": "Solutions of $f(x) = 0$ come from the $x$-axis, and the least value comes from the lowest point."
        },
        {
         "w": "$x = -1$ and $x = 3$",
         "r": "Use the $x$-coordinates of the crossing points.",
         "m": "A1",
         "rules": [
          [
           "Zeros of a function",
           "the $x$-intercepts of $y = f(x)$ are the solutions of $f(x) = 0$",
           ""
          ]
         ],
         "y": "The height of the graph is the output, and it is $0$ exactly on the $x$-axis."
        },
        {
         "w": "Minimum value $-4$",
         "r": "Use the $y$-coordinate of the vertex.",
         "m": "A1",
         "rules": [
          [
           "Vertex of a parabola",
           "opens upward: the vertex is the lowest point; opens downward: the highest",
           "the graph opens upward"
          ]
         ],
         "y": "A parabola turns only once, and it turns at its vertex."
        },
        {
         "k": "No grid point of the curve lies below $-4$, and the curve is at $-3$ on both sides of the vertex."
        }
       ],
       "ans": "$x = -1$, $x = 3$; minimum $-4$"
      }
     ],
     "marks": 5
    },
    {
     "id": "c5-p1-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Other heights",
     "stem": "The graph shows $y = g(x)$.\n\n[[plot -8 8 -6 6 | grid | -1,-4,1]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Write the vertex and say if it is a maximum or a minimum.",
       "sol": [
        {
         "p": "The graph turns at its top, so the turning point is a greatest value."
        },
        {
         "w": "$(-2, 5)$",
         "r": "Read the highest point.",
         "m": "A1"
        },
        {
         "w": "Maximum",
         "r": "Look at which way the parabola opens.",
         "m": "A1",
         "rules": [
          [
           "Vertex of a parabola",
           "opens upward: the vertex is the lowest point; opens downward: the highest",
           "it opens downward"
          ]
         ],
         "y": "A parabola turns only once, and it turns at its vertex."
        },
        {
         "k": "At $x = -3$ and $x = -1$ the height is $4$, lower than $5$ on both sides."
        }
       ],
       "ans": "$(-2, 5)$, a maximum"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Solve $g(x) = 4$ from the graph.",
       "sol": [
        {
         "p": "The number $4$ is an output, so look along the horizontal line at that height."
        },
        {
         "w": "Draw the line $y = 4$",
         "r": "Mark height $4$ on the graph.",
         "m": "M1"
        },
        {
         "w": "$x = -3$ and $x = -1$",
         "r": "Read where the line meets the graph, at $(-3, 4)$ and $(-1, 4)$.",
         "m": "A1",
         "rules": [
          [
           "Intersections",
           "$f(x) = g(x)$ where the two graphs meet; the solutions are the $x$-values",
           "$g(x) = 4$ where the parabola meets the line $y = 4$"
          ]
         ],
         "y": "At a meeting point both graphs have the same height for the same input."
        },
        {
         "f": "[[plot -8 8 -6 6 | grid | -1,-4,1 | ha 4 | pt -3,4 nw (−3, 4) | pt -1,4 ne (−1, 4)]]",
         "c": ""
        },
        {
         "k": "The two points are the same distance from the axis $x = -2$, as they should be."
        }
       ],
       "ans": "$x = -3$ and $x = -1$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "The rule is $g(x) = -x^2 - 4x + 1$. Use a calculator to solve $g(x) = 0$ to $2$ decimal places.",
       "sol": [
        {
         "p": "The crossings are not on grid lines, so use technology or solve exactly, then round."
        },
        {
         "h": "Method 1: Graphing calculator"
        },
        {
         "w": "$y = -x^2 - 4x + 1$",
         "r": "Enter the function and draw the graph.",
         "m": "M1"
        },
        {
         "w": "$x = -4.24$ $(-4.2360\\ldots)$ and $x = 0.24$ $(0.23606\\ldots)$",
         "r": "Use G-Solv, then ROOT, for each intercept.",
         "m": "A1",
         "rules": [
          [
           "Zeros of a function",
           "the $x$-intercepts of $y = f(x)$ are the solutions of $f(x) = 0$",
           "the roots are the $x$-intercepts"
          ]
         ],
         "y": "The height of the graph is the output, and it is $0$ exactly on the $x$-axis."
        },
        {
         "h": "Method 2: Quadratic formula"
        },
        {
         "w": "$x = \\dfrac{-(-4) \\pm \\sqrt{(-4)^2 - 4(-1)(1)}}{2(-1)} = \\dfrac{4 \\pm \\sqrt{20}}{-2}$",
         "r": "Substitute into the formula.",
         "m": "M1",
         "rules": [
          [
           "Quadratic formula",
           "if $ax^2 + bx + c = 0$ and $a \\ne 0$, then $x = \\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$",
           "$a = -1$, $b = -4$ and $c = 1$"
          ]
         ],
         "y": "It is what completing the square gives when it is done once with the letters $a$, $b$ and $c$."
        },
        {
         "w": "$x = -4.24$ and $x = 0.24$",
         "r": "Evaluate both values.",
         "m": "A1"
        },
        {
         "k": "The two roots average to $-2$, the axis of symmetry seen on the graph."
        }
       ],
       "ans": "$x = -4.24$ and $x = 0.24$"
      }
     ],
     "marks": 6
    },
    {
     "id": "c5-p1-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Use the symmetry",
     "stem": "A parabola has its vertex at $(4, -9)$, and one of its $x$-intercepts is $(1, 0)$.",
     "hint": "sketch",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the other $x$-intercept.",
       "sol": [
        {
         "p": "An $x$-intercept has a partner on the other side of the axis of symmetry, the same distance away."
        },
        {
         "f": "[[plot -1 10 -11 9 | fn (x-1)(x-7) | va 4 | pt 4,-9 se (4, −9) | pt 1,0 ne (1, 0) | pt 7,0 nw ?]]",
         "c": "The two x-intercepts are the same distance from the axis, x = 4."
        },
        {
         "w": "$4 - 1 = 3$",
         "r": "Measure from the known intercept to the axis $x = 4$.",
         "m": "M1"
        },
        {
         "w": "$4 + 3 = 7$, so $(7, 0)$",
         "r": "Step the same distance past the axis.",
         "m": "A1",
         "rules": [
          [
           "Symmetry of a parabola",
           "points at the same height are equally far from the axis, so the axis is $x = \\dfrac{p + q}{2}$",
           "$p = 1$ and the axis is $x = 4$"
          ]
         ],
         "y": "A parabola folds onto itself along its axis, so each point has a partner straight across."
        },
        {
         "k": "The average of $1$ and $7$ is $4$, the $x$-coordinate of the vertex."
        }
       ],
       "ans": "$(7, 0)$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "For which values of $k$ does $f(x) = k$ have two solutions, one solution and no solution?",
       "sol": [
        {
         "p": "A line $y = k$ meets the parabola twice, once or not at all, depending on its height compared with the vertex."
        },
        {
         "w": "The vertex is the lowest point",
         "r": "The vertex is below the intercepts, so the graph opens upward.",
         "m": "",
         "rules": [
          [
           "Vertex of a parabola",
           "opens upward: the vertex is the lowest point; opens downward: the highest",
           "it opens upward and the lowest height is $-9$"
          ]
         ],
         "y": "A parabola turns only once, and it turns at its vertex."
        },
        {
         "f": "[[plot -1 10 -12 6 | fn (x-1)(x-7) | dash 0,-5 | dash 0,-9 | dash 0,-11 | tag 9.5,-5 n k = −5 | tag 9.5,-9 n k = −9 | tag 9.5,-11 n k = −11]]",
         "c": "Slide a horizontal line up and down, and count how often it meets the graph."
        },
        {
         "w": "Two: $k > -9$. One: $k = -9$.",
         "r": "Compare the height $k$ with $-9$.",
         "m": "A1"
        },
        {
         "w": "None: $k < -9$",
         "r": "The graph never goes below $-9$.",
         "m": "A1"
        },
        {
         "k": "For example $k = 0$ gives the two intercepts, and $k = -10$ gives no point."
        }
       ],
       "ans": "Two for $k > -9$, one for $k = -9$, none for $k < -9$"
      },
      {
       "label": "c",
       "marks": 3,
       "text": "$f(0) = 7$. Find another point with the same height, then solve $f(x) \\le 0$.",
       "sol": [
        {
         "p": "$(0, 7)$ is on the graph, so use symmetry to find its partner. The sign of $f$ changes only at the intercepts."
        },
        {
         "w": "$(8, 7)$",
         "r": "Go $4$ units right of the axis, as $0$ is $4$ units left of it.",
         "m": "A1",
         "rules": [
          [
           "Symmetry of a parabola",
           "points at the same height are equally far from the axis, so the axis is $x = \\dfrac{p + q}{2}$",
           "$p = 0$ and the axis is $x = 4$"
          ]
         ],
         "y": "A parabola folds onto itself along its axis, so each point has a partner straight across."
        },
        {
         "f": "[[plot -1 10 -11 9 | fn (x-1)(x-7) | ha 7 | pt 0,7 ne (0, 7) | pt 8,7 nw (8, 7) | pt 1,0 ne (1, 0) | pt 7,0 nw (7, 0)]]",
         "c": ""
        },
        {
         "w": "The graph is on or below the $x$-axis between the intercepts",
         "r": "Note that the vertex, at $x = 4$, is below the axis.",
         "m": "M1"
        },
        {
         "w": "$1 \\le x \\le 7$",
         "r": "Include the intercepts, because of $\\le$.",
         "m": "A1"
        },
        {
         "k": "Test values: $x = 4$ gives $-9 \\le 0$, while $x = 0$ gives $7$, which is not allowed."
        }
       ],
       "ans": "$(8, 7)$; $1 \\le x \\le 7$"
      }
     ],
     "marks": 7
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 2,
   "title": "Graphing from a table of values",
   "skills": "5.2",
   "topic": "Quadratic graphs",
   "uses": [
    1
   ],
   "goal": "Work out points from the equation, plot them, and join them with a smooth curve.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "c5-p2-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "The table gives points on a parabola. Where is its vertex?\n\n$\\begin{array}{c|cccccc} x & -2 & -1 & 0 & 1 & 2 & 3 \\\\ \\hline y & 5 & 0 & -3 & -4 & -3 & 0 \\end{array}$",
     "opts": [
      {
       "t": "$(-2, 5)$",
       "fb": "This is only where the table starts.",
       "ok": false,
       "y": "Took the first point of the table, or the largest $y$-value."
      },
      {
       "t": "$(0, -3)$",
       "fb": "This is the $y$-intercept. The values go lower after it.",
       "ok": false,
       "y": "Took the $y$-intercept for the vertex."
      },
      {
       "t": "$(1, -4)$",
       "fb": "The values match on both sides of $x = 1$.",
       "ok": true
      },
      {
       "t": "$(-4, 1)$",
       "fb": "The $x$-value comes first.",
       "ok": false,
       "y": "Wrote the coordinates in the wrong order."
      }
     ],
     "sol": [
      {
       "p": "A parabola is the same on both sides of its vertex. Look for the place where the $y$-values turn round."
      },
      {
       "w": "$-3, \\; -4, \\; -3$",
       "r": "The values go down to $-4$, then repeat on the way up.",
       "rules": [
        [
         "Symmetry of a parabola",
         "points at the same height are equally far from the axis, so the axis is $x = \\dfrac{p + q}{2}$",
         "$x = 0$ and $x = 2$ have the same height"
        ]
       ],
       "y": "A parabola folds onto itself along its axis, so each point has a partner straight across."
      },
      {
       "f": "[[plot -4 5 -6 8 | fn x^2-2x-3 | @ -2,5 -1,0 2,-3 3,0 | pt 0,-3 w (0, −3) | pt 1,-4 s (1, −4)]]",
       "c": "The lowest point is at $x = 1$."
      },
      {
       "k": "The zeros $-1$ and $3$ are also the same distance, $2$, from $x = 1$."
      }
     ],
     "marks": 1
    },
    {
     "id": "c5-p2-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Compared with $y = x^2$, the graph of $y = -3x^2$ is",
     "opts": [
      {
       "t": "narrower and opens upward",
       "fb": "A negative $a$ opens downward.",
       "ok": false,
       "y": "Ignored the minus sign, which turns every height negative."
      },
      {
       "t": "narrower and opens downward",
       "fb": "$|a| = 3 > 1$ and $a < 0$.",
       "ok": true
      },
      {
       "t": "shifted down $3$",
       "fb": "That is $y = x^2 - 3$.",
       "ok": false,
       "y": "Treated the multiplier $-3$ as a number taken away."
      },
      {
       "t": "wider and opens downward",
       "fb": "A larger $|a|$ makes it narrower.",
       "ok": false,
       "y": "Thought a bigger number spreads the curve, when it makes it drop faster."
      }
     ],
     "sol": [
      {
       "p": "The number in front of $x^2$ does two jobs: its size sets the width and its sign sets the direction."
      },
      {
       "f": "[[plot -4 4 -9 9 | fn -3x^2 | fd x^2]]",
       "c": "The dashed curve is y = x²."
      },
      {
       "w": "$|a| > 1$: narrower; $a < 0$: down",
       "r": "Look at the size and sign of $a$.",
       "rules": [
        [
         "Stretching a graph",
         "$y = a\\,f(x)$: $|a| > 1$ stretches it, $0 < |a| < 1$ flattens it",
         "$|-3| = 3 > 1$, so each height is three times as far from the axis"
        ],
        [
         "Which way a parabola opens",
         "$y = ax^2 + \\cdots$: $a > 0$ opens upward, $a < 0$ opens downward",
         "$a = -3$ is negative"
        ]
       ],
       "y": "Every height is multiplied by $a$ while the inputs stay where they are.\nFar from the axis the $x^2$ term outweighs the others, so its sign sets the direction of both ends."
      },
      {
       "k": "At $x = 1$ the new graph is at $-3$: below the axis, and three times as far from it as $y = x^2$."
      }
     ],
     "marks": 1
    },
    {
     "id": "c5-p2-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student says $y = \\dfrac13 x^2$ is narrower than $y = x^2$ because of the fraction. What is true?",
     "opts": [
      {
       "t": "It is the same shape",
       "fb": "The factor changes the shape.",
       "ok": false,
       "y": "Any multiplier other than $1$ or $-1$ changes how fast the curve rises."
      },
      {
       "t": "It opens downward",
       "fb": "$\\tfrac13$ is positive.",
       "ok": false,
       "y": "Read the fraction as if it were negative, but only a minus sign turns a parabola over."
      },
      {
       "t": "It is narrower",
       "fb": "Its $y$-values are smaller.",
       "ok": false,
       "y": "Small outputs give a low, spread-out curve, not a tight one."
      },
      {
       "t": "It is wider",
       "fb": "At $x = 3$: $3$ compared with $9$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Test one input in both graphs, then decide what a lower height does to the width."
      },
      {
       "f": "[[plot -5 5 -1 9 | fn 1/3*x^2 | fd x^2]]",
       "c": "The solid curve, y = ⅓x², is wider than the dashed curve, y = x²."
      },
      {
       "w": "$\\dfrac13 (3)^2 = 3 < 9$",
       "r": "Compare the values at one $x$.",
       "rules": [
        [
         "Stretching a graph",
         "$y = a\\,f(x)$: $|a| > 1$ stretches it, $0 < |a| < 1$ flattens it",
         "$0 < \\dfrac13 < 1$, so every height shrinks to a third"
        ]
       ],
       "y": "Every height is multiplied by $a$ while the inputs stay where they are."
      },
      {
       "k": "To reach height $3$, $y = x^2$ needs $x$ of only about $1.7$, but this graph needs $x = 3$."
      }
     ],
     "marks": 1
    },
    {
     "id": "c5-p2-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Table and graph",
     "stem": "Let $y = 2x^2$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Complete a table for $x = -2, -1, 0, 1, 2$.",
       "sol": [
        {
         "p": "Follow the order of operations for each input: square first, then double."
        },
        {
         "w": "$8, 2, 0$",
         "r": "Square $x$ first, then double.",
         "m": "M1"
        },
        {
         "w": "$2, 8$",
         "r": "Use the symmetry.",
         "m": "A1",
         "rules": [
          [
           "Symmetry of a parabola",
           "points at the same height are equally far from the axis, so the axis is $x = \\dfrac{p + q}{2}$",
           "inputs $-1$ and $1$ give equal heights, and so do $-2$ and $2$"
          ]
         ],
         "y": "A parabola folds onto itself along its axis, so each point has a partner straight across."
        },
        {
         "f": "[[plot -4 4 -1 10 | fn 2x^2 | dots -2,8 -1,2 0,0 1,2 2,8]]",
         "c": ""
        },
        {
         "k": "Moving out from the middle, the values climb by $2$ and then by $6$. A line would climb by equal steps."
        }
       ],
       "ans": "$8, 2, 0, 2, 8$"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "Does it open up or down?",
       "sol": [
        {
         "p": "The sign of the number on $x^2$ decides the direction."
        },
        {
         "w": "Up, since $a = 2 > 0$",
         "r": "Read the sign of $a$.",
         "m": "A1",
         "rules": [
          [
           "Which way a parabola opens",
           "$y = ax^2 + \\cdots$: $a > 0$ opens upward, $a < 0$ opens downward",
           "$a = 2$ is positive"
          ]
         ],
         "y": "Far from the axis the $x^2$ term outweighs the others, so its sign sets the direction of both ends."
        },
        {
         "k": "The table agrees, since both end values, $8$, are higher than the middle value $0$."
        }
       ],
       "ans": "Up"
      }
     ],
     "marks": 3
    },
    {
     "id": "c5-p2-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Find a",
     "stem": "[[plot -5 5 -2 10 | 0.5,0,0 | @ 0,0 4,8]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "The graph is $y = ax^2$. Find $a$.",
       "sol": [
        {
         "p": "One point on the curve is enough, because $a$ is the only unknown."
        },
        {
         "w": "$8 = a(4)^2$",
         "r": "Substitute the marked point.",
         "m": "M1"
        },
        {
         "w": "$a = \\dfrac12$",
         "r": "Divide by $16$.",
         "m": "A1"
        },
        {
         "k": "The sign is positive, as an upward curve requires, and $\\dfrac12 \\times 16$ gives back $8$."
        }
       ],
       "ans": "$a = \\tfrac12$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find $y$ when $x = -6$.",
       "sol": [
        {
         "p": "Use the value of $a$ from part (a) and keep the negative input in brackets."
        },
        {
         "f": "[[plot -8 8 -2 24 | fn x^2/2 | guide -6,0 -6,18 | pt -6,18 ne (−6, ?) | pt 4,8 se (4, 8)]]",
         "c": ""
        },
        {
         "w": "$y = \\dfrac12 (-6)^2$",
         "r": "Substitute, keeping the brackets.",
         "m": "M1"
        },
        {
         "w": "$18$",
         "r": "Work out the value.",
         "m": "A1"
        },
        {
         "k": "The input $6$ is $1.5$ times $4$, so the height should be $1.5^2 = 2.25$ times $8$, which is $18$."
        }
       ],
       "ans": "$18$"
      }
     ],
     "marks": 4
    },
    {
     "id": "c5-p2-f4",
     "type": "frq",
     "level": "On-level",
     "title": "Table, then graph",
     "stem": "Let $y = -x^2 + 2x + 4$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Complete a table of values for $x = -1, 0, 1, 2, 3$.",
       "sol": [
        {
         "p": "Put each number in place of $x$, with brackets. Square first, then apply the minus sign."
        },
        {
         "w": "$x = -1$: $\\; -(-1)^2 + 2(-1) + 4 = -1 - 2 + 4 = 1$",
         "r": "Work out one value in full.",
         "m": "M1",
         "rules": [
          [
           "Order of operations",
           "brackets, then powers and roots, then $\\times$ and $\\div$ from left to right, then $+$ and $-$ from left to right",
           "square, then multiply, then add"
          ]
         ],
         "y": "Everyone has to read one expression the same way. Multiplying counts repeated adding, and a power counts repeated multiplying, so the stronger one is done first."
        },
        {
         "w": "$\\begin{array}{c|ccccc} x & -1 & 0 & 1 & 2 & 3 \\\\ \\hline y & 1 & 4 & 5 & 4 & 1 \\end{array}$",
         "r": "Do the same for the other inputs.",
         "m": "A1"
        },
        {
         "k": "The values $1, 4, 5, 4, 1$ read the same from both ends, as they should for a parabola."
        }
       ],
       "ans": "$y = 1, \\; 4, \\; 5, \\; 4, \\; 1$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Draw the graph. Write the vertex and the axis of symmetry.",
       "sol": [
        {
         "p": "Plot the five points, join them with a smooth curve, and use the matching heights to find the middle."
        },
        {
         "w": "[[plot -4 6 -6 7 | grid | fn -x^2+2x+4 | pt -1,1 nw (−1, 1) | pt 0,4 nw (0, 4) | pt 2,4 ne (2, 4) | pt 3,1 ne (3, 1) | pt 1,5 n (1, 5)]]",
         "r": "Plot the points and join them with a curve, not straight lines.",
         "m": "M1"
        },
        {
         "w": "Vertex $(1, 5)$",
         "r": "The greatest value in the table is in the middle.",
         "m": "A1",
         "rules": [
          [
           "Symmetry of a parabola",
           "points at the same height are equally far from the axis, so the axis is $x = \\dfrac{p + q}{2}$",
           "$x = 0$ and $x = 2$ have the same height"
          ]
         ],
         "y": "A parabola folds onto itself along its axis, so each point has a partner straight across."
        },
        {
         "w": "Axis of symmetry $x = 1$",
         "r": "The axis goes through the vertex.",
         "m": "A1"
        },
        {
         "k": "The formula gives $x = -\\dfrac{2}{2(-1)} = 1$ for the axis."
        }
       ],
       "ans": "Vertex $(1, 5)$, axis $x = 1$"
      }
     ],
     "marks": 5
    },
    {
     "id": "c5-p2-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Compare",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "The graph of $y = ax^2$ passes through $(-3, -6)$. Find $a$ and describe the graph compared with $y = x^2$.",
       "sol": [
        {
         "p": "Find $a$ from the point, then read two things from it: its sign and its size."
        },
        {
         "w": "$-6 = 9a$, so $a = -\\dfrac23$",
         "r": "Substitute the point.",
         "m": "M1"
        },
        {
         "w": "Opens downward",
         "r": "Since $a < 0$.",
         "m": "A1",
         "rules": [
          [
           "Which way a parabola opens",
           "$y = ax^2 + \\cdots$: $a > 0$ opens upward, $a < 0$ opens downward",
           "$a = -\\dfrac23$ is negative"
          ]
         ],
         "y": "Far from the axis the $x^2$ term outweighs the others, so its sign sets the direction of both ends."
        },
        {
         "w": "Wider, since $|a| < 1$",
         "r": "Compare the size of $a$ with $1$.",
         "m": "R1",
         "rules": [
          [
           "Stretching a graph",
           "$y = a\\,f(x)$: $|a| > 1$ stretches it, $0 < |a| < 1$ flattens it",
           "$|a| = \\dfrac23$ flattens the curve"
          ]
         ],
         "y": "Every height is multiplied by $a$ while the inputs stay where they are."
        },
        {
         "f": "[[plot -5 5 -9 6 | fn -2/3*x^2 | fd x^2 | pt -3,-6 w (−3, −6)]]",
         "c": "The dashed curve is y = x²."
        },
        {
         "k": "The graph of $y = x^2$ is $9$ from the axis at $x = -3$, while this one is only $6$ from it, on the other side."
        }
       ],
       "ans": "$a = -\\tfrac23$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the average rate of change of $y = ax^2$ from $x = 0$ to $x = 3$.",
       "sol": [
        {
         "p": "A rate of change compares how far $y$ moves with how far $x$ moves. By symmetry, $x = 3$ has the same height as $x = -3$."
        },
        {
         "w": "$\\dfrac{-6 - 0}{3 - 0}$",
         "r": "Divide the change in $y$ by the change in $x$.",
         "m": "M1",
         "rules": [
          [
           "Average rate of change",
           "from $x = p$ to $x = q$: $\\dfrac{f(q) - f(p)}{q - p}$",
           "the heights are $-6$ at $x = 3$ and $0$ at $x = 0$"
          ]
         ],
         "y": "It is the slope of the straight line that joins the two points of the graph."
        },
        {
         "w": "$-2$",
         "r": "Work out.",
         "m": "A1"
        },
        {
         "k": "Three steps of $-2$ from the vertex reach $-6$, the height of the curve at $x = 3$."
        }
       ],
       "ans": "$-2$"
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
   "title": "Vertex form and transformations",
   "skills": "5.6",
   "topic": "Quadratic graphs",
   "uses": [
    1
   ],
   "goal": "Graph $y = a(x - h)^2 + k$ and describe how $a$, $h$ and $k$ change the graph of $y = x^2$.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "c5-p3-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "What is the axis of symmetry of $y = 4(x + 7)^2 - 1$?",
     "opts": [
      {
       "t": "$y = -1$",
       "fb": "The axis of symmetry is a vertical line.",
       "ok": false,
       "y": "Gave the height of the vertex as a line, which is not the axis."
      },
      {
       "t": "$x = -7$",
       "fb": "The square is $0$ when $x = -7$.",
       "ok": true
      },
      {
       "t": "$x = 7$",
       "fb": "$x + 7 = 0$ gives $x = -7$.",
       "ok": false,
       "y": "Took the sign of the number inside the bracket as it stands."
      },
      {
       "t": "$x = -1$",
       "fb": "$-1$ is the height of the vertex.",
       "ok": false,
       "y": "Used the outside constant for the input value."
      }
     ],
     "sol": [
      {
       "p": "The axis passes through the vertex, where the squared part is $0$."
      },
      {
       "f": "[[plot -10 2 -3 8 | fn 4(x+7)^2-1 | va -7 | pt -7,-1 se (−7, −1)]]",
       "c": ""
      },
      {
       "w": "$x + 7 = x - (-7)$",
       "r": "Match the bracket with $x - h$.",
       "rules": [
        [
         "Vertex form",
         "$y = a(x - h)^2 + k$, with vertex $(h, k)$",
         "the vertex is $(-7, -1)$"
        ]
       ],
       "y": "$(x - h)^2$ is never negative and is $0$ only at $x = h$, so the turning point is there."
      },
      {
       "w": "The axis is the line $x = -7$",
       "r": "Write it as an equation."
      },
      {
       "k": "At $x = -6$ and $x = -8$ the value is $4 - 1 = 3$ both times."
      }
     ],
     "marks": 1
    },
    {
     "id": "c5-p3-m2",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "Which change makes the graph of $y = x^2$ wider?",
     "opts": [
      {
       "t": "$y = x^2 + 3$",
       "fb": "This moves the graph up.",
       "ok": false,
       "y": "Moved the graph up, which changes its position but not its width."
      },
      {
       "t": "$y = 3x^2$",
       "fb": "This stretches the graph vertically, so it looks narrower.",
       "ok": false,
       "y": "Multiplied every height by more than $1$, which makes the graph narrower."
      },
      {
       "t": "$y = -x^2$",
       "fb": "This reflects the graph but keeps its shape.",
       "ok": false,
       "y": "Flipped the graph, which keeps its width."
      },
      {
       "t": "$y = \\dfrac{1}{3}x^2$",
       "fb": "Every height is one third as large, so the graph is flatter.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "A wider graph rises more slowly, so compare the heights at the same $x$-value."
      },
      {
       "f": "[[plot -5 5 -1 9 | fn 1/3*x^2 | fd x^2]]",
       "c": "The dashed graph is y = x²."
      },
      {
       "w": "At $x = 3$: $\\; x^2 = 9$ but $\\dfrac{1}{3}x^2 = 3$",
       "r": "Compare the two heights."
      },
      {
       "w": "$0 < \\dfrac{1}{3} < 1$, so the graph is wider",
       "r": "Judge the factor in front.",
       "rules": [
        [
         "Stretching a graph",
         "$y = a\\,f(x)$: $|a| > 1$ stretches it, $0 < |a| < 1$ flattens it",
         "$f(x) = x^2$ and $a = \\tfrac13$"
        ]
       ],
       "y": "Every height is multiplied by $a$ while the inputs stay where they are."
      },
      {
       "k": "At $x = 6$ the dashed graph is at $36$ and the new one is only at $12$."
      }
     ],
     "marks": 1
    },
    {
     "id": "c5-p3-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student says that $y = (x - 5)^2 + 2$ is $y = x^2$ moved left $5$ and up $2$. What is the mistake?",
     "opts": [
      {
       "t": "It moves right $2$ and up $5$",
       "fb": "The number inside the bracket gives the horizontal move.",
       "ok": false,
       "y": "Swapped the two numbers between the horizontal and vertical moves."
      },
      {
       "t": "There is no mistake",
       "fb": "At $x = -5$ the square is $100$, not $0$.",
       "ok": false,
       "y": "Accepted the direction without testing the vertex."
      },
      {
       "t": "It moves down $2$",
       "fb": "$+2$ outside the square moves the graph up.",
       "ok": false,
       "y": "Mixed up the direction of the move outside the square."
      },
      {
       "t": "It moves right $5$",
       "fb": "The vertex is at $x = 5$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Find where the square is $0$, since that is where the vertex sits."
      },
      {
       "f": "[[plot -4 9 -1 10 | fn (x-5)^2+2 | fd x^2 | pt 5,2 s (5, 2)]]",
       "c": "The dashed graph is y = x²."
      },
      {
       "w": "$x - 5 = 0$, so $x = 5$",
       "r": "Solve the bracket for its zero."
      },
      {
       "w": "The vertex is $(5, 2)$, so the move is right $5$ and up $2$",
       "r": "Compare with $(0, 0)$.",
       "rules": [
        [
         "Shifting a graph",
         "$f(x) + k$ moves it up $k$, and $f(x - h)$ moves it right $h$",
         "$h = 5$ and $k = 2$"
        ]
       ],
       "y": "Adding outside changes each output; taking from $x$ makes the same output happen later."
      },
      {
       "k": "The student's version would put the vertex at $x = -5$, but the value there is $102$, not $2$."
      }
     ],
     "marks": 1
    },
    {
     "id": "c5-p3-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Graph from the vertex",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Graph $y = (x + 1)^2 - 4$. Label the vertex and draw the axis of symmetry.",
       "sol": [
        {
         "p": "Vertex form shows the turning point, then a few points on each side give the shape."
        },
        {
         "w": "Vertex $(-1, -4)$ and axis $x = -1$",
         "r": "Read the vertex from the numbers in the function.",
         "m": "A1",
         "rules": [
          [
           "Vertex form",
           "$y = a(x - h)^2 + k$, with vertex $(h, k)$",
           "$a = 1$, $h = -1$ and $k = -4$"
          ]
         ],
         "y": "$(x - h)^2$ is never negative and is $0$ only at $x = h$, so the turning point is there."
        },
        {
         "w": "$(0, -3)$, $(-2, -3)$, $(1, 0)$ and $(-3, 0)$",
         "r": "Go $1$ across and $1$ up, then $2$ across and $4$ up, on both sides.",
         "m": "M1"
        },
        {
         "w": "[[plot -5 4 -5 6 | grid | fn (x+1)^2-4 | va -1 | pt -1,-4 se (−1, −4)]]",
         "r": "Join the points with a smooth curve.",
         "m": "A1"
        },
        {
         "k": "The $y$-intercept agrees: at $x = 0$ the value is $(1)^2 - 4 = -3$."
        }
       ],
       "ans": "Vertex $(-1, -4)$, axis $x = -1$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the $y$-intercept of $y = -2(x - 3)^2 + 10$.",
       "sol": [
        {
         "p": "The $y$-intercept is the value when $x = 0$."
        },
        {
         "w": "$y = -2(0 - 3)^2 + 10 = -2(9) + 10$",
         "r": "Put $x = 0$, and square before you multiply.",
         "m": "M1",
         "rules": [
          [
           "Intercepts",
           "on the $x$-axis $y = 0$, and on the $y$-axis $x = 0$",
           "on the $y$-axis $x = 0$"
          ]
         ],
         "y": "Every point on an axis has no distance from that axis."
        },
        {
         "w": "$y = -8$, so $(0, -8)$",
         "r": "Add $-18$ and $10$.",
         "m": "A1"
        },
        {
         "f": "[[plot -1 7 -12 12 | fn -2(x-3)^2+10 | pt 0,-8 e (0, −8) | pt 3,10 n (3, 10)]]",
         "c": ""
        },
        {
         "k": "Expanding gives $-2x^2 + 12x - 8$, whose constant is $-8$."
        }
       ],
       "ans": "$(0, -8)$"
      }
     ],
     "marks": 5
    },
    {
     "id": "c5-p3-f2",
     "type": "frq",
     "level": "On-level",
     "title": "All the changes",
     "stem": "Let $f(x) = -\\dfrac{1}{2}(x - 2)^2 + 5$.",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "Describe the transformations from $y = x^2$.",
       "sol": [
        {
         "p": "Each number in $f(x) = a(x - h)^2 + k$ controls one change, so go through $a$, $h$ and $k$."
        },
        {
         "w": "Reflection in the $x$-axis",
         "r": "Look at the sign of the factor in front.",
         "m": "A1",
         "rules": [
          [
           "Reflection in the x-axis",
           "$y = -f(x)$",
           "the minus sign turns $y = x^2$ upside down"
          ]
         ],
         "y": "Each point $(x, y)$ moves to $(x, -y)$, the same distance on the other side of the axis."
        },
        {
         "w": "Vertical compression by a factor of $\\dfrac{1}{2}$",
         "r": "Look at its size.",
         "m": "A1",
         "rules": [
          [
           "Stretching a graph",
           "$y = a\\,f(x)$: $|a| > 1$ stretches it, $0 < |a| < 1$ flattens it",
           "$|a| = \\tfrac12$"
          ]
         ],
         "y": "Every height is multiplied by $a$ while the inputs stay where they are."
        },
        {
         "w": "Shift right $2$",
         "r": "Read the number inside the bracket.",
         "m": "A1"
        },
        {
         "w": "Shift up $5$",
         "r": "Read the number added outside.",
         "m": "A1",
         "rules": [
          [
           "Shifting a graph",
           "$f(x) + k$ moves it up $k$, and $f(x - h)$ moves it right $h$",
           "$h = 2$ and $k = 5$"
          ]
         ],
         "y": "Adding outside changes each output; taking from $x$ makes the same output happen later."
        },
        {
         "k": "The new vertex is $(2, 5)$ and it is a highest point, as the changes predict."
        }
       ],
       "ans": "Reflect in the $x$-axis, compress vertically by $\\dfrac{1}{2}$, shift right $2$ and up $5$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Graph $f$.",
       "sol": [
        {
         "p": "Start from the vertex and use the size of $a$ to place points evenly on both sides."
        },
        {
         "w": "Vertex $(2, 5)$",
         "r": "Start at the turning point.",
         "m": "A1",
         "rules": [
          [
           "Vertex form",
           "$y = a(x - h)^2 + k$, with vertex $(h, k)$",
           "$h = 2$ and $k = 5$"
          ]
         ],
         "y": "$(x - h)^2$ is never negative and is $0$ only at $x = h$, so the turning point is there."
        },
        {
         "w": "$(4, 3)$ and $(0, 3)$, $\\; (6, -3)$ and $(-2, -3)$",
         "r": "Step $2$ across for $2$ down, and $4$ across for $8$ down.",
         "m": "M1"
        },
        {
         "w": "[[plot -3 7 -4 7 | grid | fn -0.5(x-2)^2+5 | pt 2,5 n (2, 5) | pt 0,3 nw (0, 3) | pt 4,3 ne (4, 3)]]",
         "r": "Join the points with a smooth curve that opens downward.",
         "m": "A1"
        },
        {
         "k": "Putting $x = 0$ into $f$ gives $-2 + 5 = 3$, matching the point $(0, 3)$."
        }
       ],
       "ans": "Vertex $(2, 5)$, through $(0, 3)$ and $(4, 3)$"
      }
     ],
     "marks": 7
    },
    {
     "id": "c5-p3-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Move it again",
     "stem": "The graph of $y = 3(x + 2)^2 - 1$ is moved left $4$ and up $6$, then reflected in the $x$-axis.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Write the equation after the two moves.",
       "sol": [
        {
         "p": "Moving a graph moves the vertex, while the stretch stays the same."
        },
        {
         "w": "Vertex: $(-2 - 4, -1 + 6) = (-6, 5)$",
         "r": "Move the old vertex $(-2, -1)$.",
         "m": "M1",
         "rules": [
          [
           "Shifting a graph",
           "$f(x) + k$ moves it up $k$, and $f(x - h)$ moves it right $h$",
           "left $4$ and up $6$"
          ]
         ],
         "y": "Adding outside changes each output; taking from $x$ makes the same output happen later."
        },
        {
         "w": "$y = 3(x + 6)^2 + 5$",
         "r": "Keep the same factor $3$.",
         "m": "A1",
         "rules": [
          [
           "Vertex form",
           "$y = a(x - h)^2 + k$, with vertex $(h, k)$",
           "$h = -6$ and $k = 5$"
          ]
         ],
         "y": "$(x - h)^2$ is never negative and is $0$ only at $x = h$, so the turning point is there."
        },
        {
         "k": "The point $(-1, 2)$ on the old graph moves to $(-5, 8)$, and the new equation gives $3 + 5 = 8$."
        }
       ],
       "ans": "$y = 3(x + 6)^2 + 5$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Write the equation after the reflection.",
       "sol": [
        {
         "p": "A reflection in the $x$-axis changes the sign of every height."
        },
        {
         "w": "$y = -\\left(3(x + 6)^2 + 5\\right)$",
         "r": "Put a minus sign in front of the whole expression.",
         "m": "M1",
         "rules": [
          [
           "Reflection in the x-axis",
           "$y = -f(x)$",
           "$f(x) = 3(x + 6)^2 + 5$"
          ]
         ],
         "y": "Each point $(x, y)$ moves to $(x, -y)$, the same distance on the other side of the axis."
        },
        {
         "w": "$y = -3(x + 6)^2 - 5$",
         "r": "Change the sign of both terms.",
         "m": "A1"
        },
        {
         "k": "The vertex $(-6, 5)$ becomes $(-6, -5)$, and the equation gives $-5$ at $x = -6$."
        }
       ],
       "ans": "$y = -3(x + 6)^2 - 5$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "How many $x$-intercepts does the final graph have? Explain.",
       "sol": [
        {
         "p": "The vertex and the direction of opening tell whether the graph can reach the $x$-axis."
        },
        {
         "w": "The vertex, $(-6, -5)$, is below the $x$-axis",
         "r": "Find the highest point of the final graph.",
         "m": "M1",
         "rules": [
          [
           "Vertex of a parabola",
           "opens upward: the vertex is the lowest point; opens downward: the highest",
           "it opens downward, so the vertex is the highest point"
          ]
         ],
         "y": "A parabola turns only once, and it turns at its vertex."
        },
        {
         "w": "None, because every height is $-5$ or less",
         "r": "Compare with height $0$.",
         "m": "R1"
        },
        {
         "f": "[[plot -9 2 -16 6 | fn -3(x+6)^2-5 | fd 3(x+6)^2+5 | pt -6,-5 ne (−6, −5)]]",
         "c": "The final graph is solid. It opens downward from (−6, −5)."
        },
        {
         "k": "Setting the expression to $0$ needs $(x + 6)^2 = -\\tfrac53$, which no real number satisfies."
        }
       ],
       "ans": "None"
      }
     ],
     "marks": 6
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 4,
   "title": "Intercept form",
   "skills": "5.7",
   "topic": "Quadratic graphs",
   "uses": [
    3
   ],
   "goal": "Graph and write quadratics in the form $y = a(x - p)(x - q)$.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "c5-p4-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "What are the $x$-intercepts of $y = 2(x - 3)(x + 8)$?",
     "opts": [
      {
       "t": "$6$ and $-16$",
       "fb": "The $2$ does not change where $y = 0$.",
       "ok": false,
       "y": "Multiplied each intercept by the stretch factor."
      },
      {
       "t": "$-3$ and $8$",
       "fb": "The signs change: $x - 3 = 0$ gives $x = 3$.",
       "ok": false,
       "y": "Kept the signs that appear inside the brackets."
      },
      {
       "t": "$2$, $3$ and $-8$",
       "fb": "$2$ is a stretch factor, not an intercept.",
       "ok": false,
       "y": "Counted the stretch factor as an intercept."
      },
      {
       "t": "$3$ and $-8$",
       "fb": "Each factor is $0$ at one of these values.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "On the $x$-axis the whole product is $0$, so find what makes each factor $0$."
      },
      {
       "f": "[[plot -11 6 -70 25 | fn 2(x-3)(x+8) | pt 3,0 nw 3 | pt -8,0 ne −8]]",
       "c": ""
      },
      {
       "w": "$2(x - 3)(x + 8) = 0$",
       "r": "Set the height equal to $0$.",
       "rules": [
        [
         "Intercept form",
         "$y = a(x - p)(x - q)$ has $x$-intercepts $p$ and $q$",
         "$p = 3$ and $q = -8$"
        ]
       ],
       "y": "Each factor is $0$ at one of these values, so the whole product is $0$ there."
      },
      {
       "w": "$x = 3$ or $x = -8$",
       "r": "Solve each factor that holds $x$."
      },
      {
       "k": "At $x = 3$ the first bracket is $0$, and at $x = -8$ the second one is."
      }
     ],
     "marks": 1
    },
    {
     "id": "c5-p4-m2",
     "type": "mcq",
     "kind": "First step",
     "stem": "You know the intercepts of a parabola from $y = a(x - p)(x - q)$. How do you find the vertex?",
     "opts": [
      {
       "t": "Put $x = 0$",
       "fb": "This gives the $y$-intercept.",
       "ok": false,
       "y": "Used the input $0$, which gives the other axis."
      },
      {
       "t": "Multiply $p$ and $q$",
       "fb": "This gives the $y$-intercept when $a = 1$.",
       "ok": false,
       "y": "Multiplied the intercepts, which belongs to the constant term."
      },
      {
       "t": "Find the mean of $p$ and $q$, then substitute it",
       "fb": "The axis of symmetry is halfway between the intercepts.",
       "ok": true
      },
      {
       "t": "Use $(p, q)$",
       "fb": "$p$ and $q$ are both $x$-values.",
       "ok": false,
       "y": "Treated two input values as the coordinates of one point."
      }
     ],
     "sol": [
      {
       "p": "The vertex is on the axis of symmetry, and the axis lies midway between the intercepts."
      },
      {
       "f": "[[plot -1 7 -6 8 | fn (x-1)(x-5) | va 3 | pt 1,0 ne p | pt 5,0 nw q | pt 3,-4 se vertex]]",
       "c": "The vertex is halfway between p and q."
      },
      {
       "w": "$x = \\dfrac{p + q}{2}$",
       "r": "Find the middle of the two intercepts.",
       "rules": [
        [
         "Symmetry of a parabola",
         "points at the same height are equally far from the axis, so the axis is $x = \\dfrac{p + q}{2}$",
         "both intercepts have height $0$"
        ]
       ],
       "y": "A parabola folds onto itself along its axis, so each point has a partner straight across."
      },
      {
       "w": "Substitute this $x$ into the equation",
       "r": "The result is the height of the vertex."
      },
      {
       "k": "In the example, the middle of $1$ and $5$ is $3$, the $x$-coordinate of the vertex."
      }
     ],
     "marks": 1
    },
    {
     "id": "c5-p4-m3",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "The equation of a parabola is $y = -3(x + 1)^2$. What does its graph do at the $x$-axis?",
     "opts": [
      {
       "t": "It crosses the axis at $x = -3$",
       "fb": "$-3$ is the stretch factor.",
       "ok": false,
       "y": "Took the stretch factor for an intercept."
      },
      {
       "t": "It never meets the axis",
       "fb": "At $x = -1$ the height is $0$.",
       "ok": false,
       "y": "Missed that the height is $0$ at $x = -1$."
      },
      {
       "t": "It crosses the axis at $x = 1$ and $x = -1$",
       "fb": "Both factors are $x + 1$.",
       "ok": false,
       "y": "Forgot that the two factors are the same."
      },
      {
       "t": "It touches the axis once, at $x = -1$",
       "fb": "The two intercepts are the same.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "The square is one factor used twice, so both intercepts coincide."
      },
      {
       "f": "[[plot -4 2 -8 3 | fn -3(x+1)^2 | pt -1,0 n (−1, 0)]]",
       "c": ""
      },
      {
       "w": "$y = -3(x + 1)(x + 1)$",
       "r": "Write it in intercept form.",
       "rules": [
        [
         "Intercept form",
         "$y = a(x - p)(x - q)$ has $x$-intercepts $p$ and $q$",
         "$p = q = -1$"
        ]
       ],
       "y": "Each factor is $0$ at one of these values, so the whole product is $0$ there."
      },
      {
       "w": "It touches the axis at $(-1, 0)$ only",
       "r": "Note that the vertex lies on the axis."
      },
      {
       "k": "For every other $x$ the square is positive, so $-3$ times it is below $0$."
      }
     ],
     "marks": 1
    },
    {
     "id": "c5-p4-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Graph it",
     "stem": "Let $f(x) = (x + 4)(x - 2)$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the $x$-intercepts and the axis of symmetry.",
       "sol": [
        {
         "p": "Each factor gives an intercept, and the axis is halfway between them."
        },
        {
         "w": "$(-4, 0)$ and $(2, 0)$",
         "r": "Set each factor equal to $0$.",
         "m": "A1",
         "rules": [
          [
           "Intercept form",
           "$y = a(x - p)(x - q)$ has $x$-intercepts $p$ and $q$",
           "$p = -4$ and $q = 2$"
          ]
         ],
         "y": "Each factor is $0$ at one of these values, so the whole product is $0$ there."
        },
        {
         "w": "$x = \\dfrac{-4 + 2}{2} = -1$",
         "r": "Average the intercepts.",
         "m": "A1",
         "rules": [
          [
           "Symmetry of a parabola",
           "points at the same height are equally far from the axis, so the axis is $x = \\dfrac{p + q}{2}$",
           "$p = -4$ and $q = 2$"
          ]
         ],
         "y": "A parabola folds onto itself along its axis, so each point has a partner straight across."
        },
        {
         "k": "The point $x = -1$ is $3$ units from both intercepts."
        }
       ],
       "ans": "$(-4, 0)$, $(2, 0)$; $x = -1$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Find the vertex and draw the graph.",
       "sol": [
        {
         "p": "The vertex is on the axis, so substitute that $x$-value."
        },
        {
         "w": "$f(-1) = (-1 + 4)(-1 - 2) = 3(-3) = -9$",
         "r": "Put the axis value into the function.",
         "m": "M1",
         "rules": [
          [
           "Function notation",
           "$f(a)$ is the output when the input is $a$",
           "$f(-1)$ is the height at $x = -1$"
          ]
         ],
         "y": "The brackets name what goes into the rule."
        },
        {
         "w": "Vertex $(-1, -9)$",
         "r": "Write both coordinates.",
         "m": "A1"
        },
        {
         "w": "[[plot -6 4 -10 6 | fn (x+4)(x-2) | va -1 | pt -4,0 sw (−4, 0) | pt 2,0 se (2, 0) | pt -1,-9 se (−1, −9)]]",
         "r": "Draw a smooth curve through the three points and $(0, -8)$.",
         "m": "A1"
        },
        {
         "k": "Expanded, $f(x) = x^2 + 2x - 8$, and $1 - 2 - 8 = -9$."
        }
       ],
       "ans": "Vertex $(-1, -9)$"
      }
     ],
     "marks": 5
    },
    {
     "id": "c5-p4-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Write the equation",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "A parabola has $x$-intercepts $-1$ and $5$ and passes through $(3, 16)$. Find its equation.",
       "sol": [
        {
         "p": "The intercepts fix the two factors, and the point fixes the number in front."
        },
        {
         "w": "$y = a(x + 1)(x - 5)$",
         "r": "Let $a$ be the unknown number in front.",
         "m": "M1",
         "rules": [
          [
           "Intercept form",
           "$y = a(x - p)(x - q)$ has $x$-intercepts $p$ and $q$",
           "$p = -1$ and $q = 5$"
          ]
         ],
         "y": "Each factor is $0$ at one of these values, so the whole product is $0$ there."
        },
        {
         "w": "$16 = a(3 + 1)(3 - 5)$, so $-8a = 16$ and $a = -2$",
         "r": "Substitute $(3, 16)$, then solve.",
         "m": "A1",
         "rules": [
          [
           "Substitution",
           "if two expressions are equal, one can replace the other",
           "the point gives $x = 3$ and $y = 16$"
          ]
         ],
         "y": "Equal things have the same value, so swapping them changes nothing."
        },
        {
         "w": "$y = -2(x + 1)(x - 5)$",
         "r": "Write the equation.",
         "m": "A1"
        },
        {
         "f": "[[plot -3 7 -8 21 | fn -2(x+1)(x-5) | pt -1,0 nw (−1, 0) | pt 5,0 ne (5, 0) | pt 3,16 ne (3, 16) | tag 4,18 e a = −2]]",
         "c": ""
        },
        {
         "k": "At $x = 2$ the value is $-2 \\times 3 \\times (-3) = 18$, above $16$, since the vertex is at $x = 2$."
        }
       ],
       "ans": "$y = -2(x + 1)(x - 5)$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Write the equation of this parabola in intercept form.\n\n[[plot -8 8 -6 6 | grid | 0.5,1,-4 | @ -4,0 2,0 0,-4]]",
       "sol": [
        {
         "p": "Read the two crossings for the factors, then another point for the number in front."
        },
        {
         "w": "$y = a(x + 4)(x - 2)$",
         "r": "Read the intercepts $-4$ and $2$, with unknown factor $a$.",
         "m": "M1",
         "rules": [
          [
           "Intercept form",
           "$y = a(x - p)(x - q)$ has $x$-intercepts $p$ and $q$",
           "$p = -4$ and $q = 2$"
          ]
         ],
         "y": "Each factor is $0$ at one of these values, so the whole product is $0$ there."
        },
        {
         "w": "$-4 = a(0 + 4)(0 - 2)$, so $-8a = -4$ and $a = \\dfrac{1}{2}$",
         "r": "Substitute $(0, -4)$.",
         "m": "A1",
         "rules": [
          [
           "Substitution",
           "if two expressions are equal, one can replace the other",
           "the point gives $x = 0$ and $y = -4$"
          ]
         ],
         "y": "Equal things have the same value, so swapping them changes nothing."
        },
        {
         "w": "$y = \\dfrac{1}{2}(x + 4)(x - 2)$",
         "r": "Write the equation.",
         "m": "A1"
        },
        {
         "f": "[[plot -8 8 -6 6 | grid | 0.5,1,-4 | pt -4,0 nw (−4, 0) | pt 2,0 ne (2, 0) | pt 0,-4 e (0, −4) | tag 3,3 e a = ½]]",
         "c": ""
        },
        {
         "k": "The vertex is at $x = -1$, where $\\tfrac12(3)(-3) = -4.5$, as on the graph."
        }
       ],
       "ans": "$y = \\dfrac{1}{2}(x + 4)(x - 2)$"
      }
     ],
     "marks": 6
    },
    {
     "id": "c5-p4-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "An arch",
     "stem": "An arch is a parabola. It meets the ground at $x = 0$ and $x = 12$, and its greatest height is $9$ m.\n\n[[plot 0 13 0 10 | fn -0.25x(x-12) ; 0 12 | xl x (m) | yl height (m)]]",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Write its equation in intercept form.",
       "sol": [
        {
         "p": "An arch that meets the ground twice suits intercept form, and the top gives the number in front."
        },
        {
         "w": "$y = ax(x - 12)$",
         "r": "Let $a$ be the number in front, with intercepts $0$ and $12$.",
         "m": "M1",
         "rules": [
          [
           "Intercept form",
           "$y = a(x - p)(x - q)$ has $x$-intercepts $p$ and $q$",
           "$p = 0$ and $q = 12$"
          ]
         ],
         "y": "Each factor is $0$ at one of these values, so the whole product is $0$ there."
        },
        {
         "w": "$9 = a(6)(6 - 12)$, so $-36a = 9$ and $a = -\\dfrac{1}{4}$",
         "r": "Use the top, which is halfway at $x = 6$.",
         "m": "A1",
         "rules": [
          [
           "Symmetry of a parabola",
           "points at the same height are equally far from the axis, so the axis is $x = \\dfrac{p + q}{2}$",
           "$p = 0$ and $q = 12$"
          ]
         ],
         "y": "A parabola folds onto itself along its axis, so each point has a partner straight across."
        },
        {
         "w": "$y = -\\dfrac{1}{4}x(x - 12)$",
         "r": "Write the equation.",
         "m": "A1"
        },
        {
         "f": "[[plot 0 13 0 10 | fn -0.25x(x-12) ; 0 12 | pt 6,9 n (6, 9) | tag 9,8 e a = −¼ | xl x (m) | yl height (m)]]",
         "c": ""
        },
        {
         "k": "At $x = 2$ the arch is $5$ m high, and at $x = 10$ it is $5$ m too."
        }
       ],
       "ans": "$y = -\\dfrac{1}{4}x(x - 12)$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "A truck is $4$ m wide and $7.5$ m tall. It drives through the middle of the arch. Does it fit?",
       "sol": [
        {
         "p": "The truck fits if the arch is above its roof at the truck's widest points."
        },
        {
         "w": "The sides of the truck are at $x = 4$ and $x = 8$",
         "r": "Place the $4$ m width around the middle, $x = 6$.",
         "m": "M1"
        },
        {
         "w": "$y = -\\dfrac{1}{4}(4)(4 - 12) = 8$ m",
         "r": "Find the height of the arch at $x = 4$.",
         "m": "A1",
         "rules": [
          [
           "Substitution",
           "if two expressions are equal, one can replace the other",
           "$x = 4$ in the arch equation"
          ]
         ],
         "y": "Equal things have the same value, so swapping them changes nothing."
        },
        {
         "w": "It fits, because $8 > 7.5$",
         "r": "Compare the arch height with the truck height.",
         "m": "R1"
        },
        {
         "f": "[[plot 0 13 0 10 | fn -0.25x(x-12) ; 0 12 | seg 4,0 4,7.5 | seg 4,7.5 8,7.5 | seg 8,7.5 8,0 | pt 4,8 nw (4, 8) | pt 8,8 ne (8, 8) | xl x (m) | yl height (m)]]",
         "c": "At the sides of the truck the arch is 8 m high, and the truck is 7.5 m high."
        },
        {
         "k": "By symmetry the height at $x = 8$ is also $8$ m, so both corners have $0.5$ m to spare."
        }
       ],
       "ans": "Yes"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Write the equation in vertex form.",
       "sol": [
        {
         "p": "The vertex and the number in front are both known already."
        },
        {
         "w": "The vertex is $(6, 9)$ and the factor stays $-\\dfrac{1}{4}$",
         "r": "The factor in front does not change between forms.",
         "m": "M1"
        },
        {
         "w": "$y = -\\dfrac{1}{4}(x - 6)^2 + 9$",
         "r": "Put them into vertex form.",
         "m": "A1",
         "rules": [
          [
           "Vertex form",
           "$y = a(x - h)^2 + k$, with vertex $(h, k)$",
           "vertex $(6, 9)$ and factor $-\\tfrac14$"
          ]
         ],
         "y": "$(x - h)^2$ is never negative and is $0$ only at $x = h$, so the turning point is there."
        },
        {
         "k": "At $x = 0$ this gives $-9 + 9 = 0$, so the arch still meets the ground there."
        }
       ],
       "ans": "$y = -\\dfrac{1}{4}(x - 6)^2 + 9$"
      }
     ],
     "marks": 8
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 5,
   "title": "Graphing from standard form",
   "skills": "5.3, 5.4, 5.5",
   "topic": "Quadratic graphs",
   "uses": [
    3
   ],
   "goal": "Use the $y$-intercept, the axis of symmetry and a reflected point to graph $y = ax^2 + bx + c$.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "c5-p5-m1",
     "type": "mcq",
     "kind": "First step",
     "stem": "How do you find the axis of symmetry of $y = 2x^2 - 16x + 3$?",
     "opts": [
      {
       "t": "$x = \\dfrac{16}{2} = 8$",
       "fb": "Divide by $2a = 4$, not by $a$.",
       "ok": false,
       "y": "Divided by $2$ alone, leaving out the $a$ in the bottom."
      },
      {
       "t": "$x = -\\dfrac{-16}{2(2)} = 4$",
       "fb": "Use $x = -\\tfrac{b}{2a}$ with $a = 2$ and $b = -16$.",
       "ok": true
      },
      {
       "t": "$x = -\\dfrac{16}{2(2)} = -4$",
       "fb": "$b$ is $-16$, so $-b$ is $+16$.",
       "ok": false,
       "y": "Forgot that the formula already has a minus sign in front of $b$."
      },
      {
       "t": "$x = 3$",
       "fb": "$3$ is the $y$-intercept.",
       "ok": false,
       "y": "Read the constant term as the axis."
      }
     ],
     "sol": [
      {
       "p": "The equation is in standard form, so use the formula for the axis and watch the sign of $b$."
      },
      {
       "f": "[[plot -1 9 -32 10 | fn 2*x^2-16*x+3 | vd 4 | tag 4,5 e x = −b/(2a)]]",
       "c": "The axis goes through the vertex and cuts the graph in half. Write $a$ for the number on $x^2$ and $b$ for the number on $x$."
      },
      {
       "w": "$x = -\\dfrac{b}{2a}$",
       "r": "Write the general axis.",
       "rules": [
        [
         "Axis of symmetry",
         "$x = -\\dfrac{b}{2a}$",
         "$a = 2$ and $b = -16$"
        ]
       ],
       "y": "The two roots in the quadratic formula sit equally far on each side of $x = -\\dfrac{b}{2a}$."
      },
      {
       "w": "$x = -\\dfrac{-16}{2(2)} = \\dfrac{16}{4} = 4$",
       "r": "Substitute, keeping the sign of $b$."
      },
      {
       "k": "The value at $x = 3$ and at $x = 5$ is $-27$ both times."
      }
     ],
     "marks": 1
    },
    {
     "id": "c5-p5-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "The graph of $y = x^2 - 4x + 1$ has the axis $x = 2$. Which point is the reflection of the $y$-intercept?",
     "hint": "sketch",
     "opts": [
      {
       "t": "$(0, -1)$",
       "fb": "Reflect across a vertical line, so the height stays $1$.",
       "ok": false,
       "y": "Flipped the point upside down."
      },
      {
       "t": "$(2, 1)$",
       "fb": "This is on the axis itself.",
       "ok": false,
       "y": "Stayed on the axis instead of crossing it."
      },
      {
       "t": "$(4, 1)$",
       "fb": "$(0, 1)$ is $2$ units left of the axis, so its partner is $2$ units right.",
       "ok": true
      },
      {
       "t": "$(-4, 1)$",
       "fb": "The axis is $x = 2$, not $x = -2$.",
       "ok": false,
       "y": "Used $x = -2$ as the axis."
      }
     ],
     "sol": [
      {
       "p": "A reflected point sits the same distance on the other side of the axis, at the same height."
      },
      {
       "f": "[[plot -2 6 -4 7 | fn x^2-4x+1 | va 2 | ha 1 | pt 0,1 nw (0, 1) | pt 4,1 ne (4, 1)]]",
       "c": ""
      },
      {
       "w": "The $y$-intercept is $(0, 1)$",
       "r": "Put $x = 0$ into the equation.",
       "rules": [
        [
         "Constant term",
         "$f(0)$ is the constant term",
         "the constant is $1$"
        ]
       ],
       "y": "Every other term has a factor of $x$, so it is $0$ when $x = 0$."
      },
      {
       "w": "$2 + 2 = 4$, so $(4, 1)$",
       "r": "Go the same distance past $x = 2$.",
       "rules": [
        [
         "Symmetry of a parabola",
         "points at the same height are equally far from the axis, so the axis is $x = \\dfrac{p + q}{2}$",
         "the axis is $x = 2$"
        ]
       ],
       "y": "A parabola folds onto itself along its axis, so each point has a partner straight across."
      },
      {
       "k": "Height $1$ at $x = 4$ follows from $16 - 16 + 1$, so the two points are level."
      }
     ],
     "marks": 1
    },
    {
     "id": "c5-p5-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student finds the axis of $y = -x^2 + 6x$ as $x = 3$ and says that the vertex is $(3, 0)$. What did they forget?",
     "opts": [
      {
       "t": "To change the sign of $3$",
       "fb": "$-\\tfrac{6}{2(-1)} = 3$ is right.",
       "ok": false,
       "y": "Changed a sign that was already correct."
      },
      {
       "t": "To use the $y$-intercept",
       "fb": "The $y$-intercept is $0$, but the vertex is not there.",
       "ok": false,
       "y": "Used the crossing of the $y$-axis as the turning point."
      },
      {
       "t": "That there is no vertex, because $c = 0$",
       "fb": "Every parabola has a vertex.",
       "ok": false,
       "y": "Believed a missing constant removes the vertex."
      },
      {
       "t": "To substitute $x = 3$ to find $y$",
       "fb": "$y = -9 + 18 = 9$, so the vertex is $(3, 9)$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "The axis gives only the first coordinate of the vertex."
      },
      {
       "f": "[[plot -1 7 -2 11 | fn -x^2+6x | va 3 | pt 3,9 ne (3, 9)]]",
       "c": ""
      },
      {
       "w": "$y = -(3)^2 + 6(3)$",
       "r": "Put $x = 3$ into the equation.",
       "rules": [
        [
         "Substitution",
         "if two expressions are equal, one can replace the other",
         "the axis value goes into the function"
        ]
       ],
       "y": "Equal things have the same value, so swapping them changes nothing."
      },
      {
       "w": "$y = -9 + 18 = 9$, so the vertex is $(3, 9)$",
       "r": "Square only the $3$, not the minus sign."
      },
      {
       "k": "The height $9$ is above the heights $8$ at $x = 2$ and $x = 4$."
      }
     ],
     "marks": 1
    },
    {
     "id": "c5-p5-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Key points",
     "stem": "Let $y = x^2 + 4x - 1$.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find the axis of symmetry and the vertex.",
       "sol": [
        {
         "p": "The axis comes from $a$ and $b$, and the vertex height from substituting that $x$."
        },
        {
         "w": "$x = -\\dfrac{4}{2(1)} = -2$",
         "r": "Substitute $a = 1$ and $b = 4$.",
         "m": "M1",
         "rules": [
          [
           "Axis of symmetry",
           "$x = -\\dfrac{b}{2a}$",
           "$a = 1$ and $b = 4$"
          ]
         ],
         "y": "The two roots in the quadratic formula sit equally far on each side of $x = -\\dfrac{b}{2a}$."
        },
        {
         "w": "$y = (-2)^2 + 4(-2) - 1 = 4 - 8 - 1 = -5$",
         "r": "Put $x = -2$ into the equation.",
         "m": "M1",
         "rules": [
          [
           "Substitution",
           "if two expressions are equal, one can replace the other",
           "$x = -2$"
          ]
         ],
         "y": "Equal things have the same value, so swapping them changes nothing."
        },
        {
         "w": "Axis $x = -2$, vertex $(-2, -5)$",
         "r": "Write the axis as an equation.",
         "m": "A1"
        },
        {
         "k": "Completing the square gives $(x + 2)^2 - 5$, the same vertex."
        }
       ],
       "ans": "$x = -2$; $(-2, -5)$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Find the $y$-intercept and its reflection. Draw the graph.",
       "sol": [
        {
         "p": "The $y$-intercept and its mirror image give two easy points besides the vertex."
        },
        {
         "w": "$(0, -1)$",
         "r": "Read the constant.",
         "m": "A1",
         "rules": [
          [
           "Constant term",
           "$f(0)$ is the constant term",
           "the constant is $-1$"
          ]
         ],
         "y": "Every other term has a factor of $x$, so it is $0$ when $x = 0$."
        },
        {
         "w": "$(-4, -1)$",
         "r": "Go $2$ units to the other side of the axis.",
         "m": "A1",
         "rules": [
          [
           "Symmetry of a parabola",
           "points at the same height are equally far from the axis, so the axis is $x = \\dfrac{p + q}{2}$",
           "the axis is $x = -2$"
          ]
         ],
         "y": "A parabola folds onto itself along its axis, so each point has a partner straight across."
        },
        {
         "w": "[[plot -6 3 -6 6 | grid | fn x^2+4x-1 | va -2 | pt -2,-5 se (−2, −5) | pt 0,-1 e (0, −1) | pt -4,-1 w (−4, −1)]]",
         "r": "Draw a smooth curve through the three points.",
         "m": "A1"
        },
        {
         "k": "The mirror point really lies on the curve, because $(-4)^2 - 16 - 1$ equals $-1$."
        }
       ],
       "ans": "$(0, -1)$ and $(-4, -1)$"
      }
     ],
     "marks": 6
    },
    {
     "id": "c5-p5-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Opening downward",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 5,
       "text": "Graph $y = -2x^2 + 8x - 3$. Show the vertex, the $y$-intercept and one more point.",
       "sol": [
        {
         "p": "Find the axis, the vertex and two more points. A negative $x^2$ term means the graph opens downward."
        },
        {
         "w": "$x = -\\dfrac{8}{2(-2)} = 2$",
         "r": "Find the axis.",
         "m": "M1",
         "rules": [
          [
           "Axis of symmetry",
           "$x = -\\dfrac{b}{2a}$",
           "$a = -2$ and $b = 8$"
          ]
         ],
         "y": "The two roots in the quadratic formula sit equally far on each side of $x = -\\dfrac{b}{2a}$."
        },
        {
         "w": "$y = -2(2)^2 + 8(2) - 3 = -8 + 16 - 3 = 5$",
         "r": "Find the height of the vertex.",
         "m": "M1"
        },
        {
         "w": "Vertex $(2, 5)$, a maximum",
         "r": "Note the direction of opening.",
         "m": "A1",
         "rules": [
          [
           "Which way a parabola opens",
           "$y = ax^2 + \\cdots$: $a > 0$ opens upward, $a < 0$ opens downward",
           "$a = -2$"
          ]
         ],
         "y": "Far from the axis the $x^2$ term outweighs the others, so its sign sets the direction of both ends."
        },
        {
         "w": "$(0, -3)$ and its mirror $(4, -3)$",
         "r": "Use the constant, then reflect across $x = 2$.",
         "m": "A1",
         "rules": [
          [
           "Symmetry of a parabola",
           "points at the same height are equally far from the axis, so the axis is $x = \\dfrac{p + q}{2}$",
           "the axis is $x = 2$"
          ]
         ],
         "y": "A parabola folds onto itself along its axis, so each point has a partner straight across."
        },
        {
         "w": "[[plot -2 6 -6 7 | grid | fn -2x^2+8x-3 | va 2 | pt 2,5 ne (2, 5) | pt 0,-3 e (0, −3) | pt 4,-3 w (4, −3)]]",
         "r": "Draw a smooth curve that opens downward.",
         "m": "A1"
        },
        {
         "k": "At $x = 1$ and $x = 3$ the height is $3$, evenly placed around $x = 2$."
        }
       ],
       "ans": "Vertex $(2, 5)$, through $(0, -3)$ and $(4, -3)$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "State the range of this function.",
       "sol": [
        {
         "p": "The range is all the heights, and the vertex is the highest one."
        },
        {
         "w": "The greatest value is $5$",
         "r": "Read it from the vertex.",
         "m": "M1",
         "rules": [
          [
           "Vertex of a parabola",
           "opens upward: the vertex is the lowest point; opens downward: the highest",
           "it opens downward"
          ]
         ],
         "y": "A parabola turns only once, and it turns at its vertex."
        },
        {
         "w": "$y \\le 5$, or $(-\\infty, 5]$",
         "r": "Include $5$, since it is reached.",
         "m": "A1",
         "rules": [
          [
           "Domain and range",
           "domain: all the inputs ($x$-values); range: all the outputs ($y$-values)",
           "the range is the set of $y$-values"
          ]
         ],
         "y": "The domain is read along the horizontal axis and the range along the vertical one."
        },
        {
         "k": "Heights like $6$ would need $-2(x - 2)^2 = 1$, which is impossible."
        }
       ],
       "ans": "$(-\\infty, 5]$"
      }
     ],
     "marks": 7
    },
    {
     "id": "c5-p5-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Find the coefficients",
     "stem": "The graph of $y = x^2 + bx + c$ has the axis of symmetry $x = -3$ and passes through $(1, 9)$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find $b$.",
       "sol": [
        {
         "p": "The axis formula links $b$ with the given axis."
        },
        {
         "w": "$-\\dfrac{b}{2(1)} = -3$",
         "r": "Set the axis formula equal to $-3$.",
         "m": "M1",
         "rules": [
          [
           "Axis of symmetry",
           "$x = -\\dfrac{b}{2a}$",
           "$a = 1$"
          ]
         ],
         "y": "The two roots in the quadratic formula sit equally far on each side of $x = -\\dfrac{b}{2a}$."
        },
        {
         "w": "$b = 6$",
         "r": "Multiply both sides by $-2$.",
         "m": "A1"
        },
        {
         "k": "With $b = 6$ the axis is $-\\tfrac62 = -3$."
        }
       ],
       "ans": "$b = 6$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find $c$.",
       "sol": [
        {
         "p": "A point on the graph must satisfy the equation, so substitute it."
        },
        {
         "w": "$9 = 1^2 + 6(1) + c$",
         "r": "Substitute $(1, 9)$ with the known $b = 6$.",
         "m": "M1",
         "rules": [
          [
           "Substitution",
           "if two expressions are equal, one can replace the other",
           "the point gives $x = 1$ and $y = 9$"
          ]
         ],
         "y": "Equal things have the same value, so swapping them changes nothing."
        },
        {
         "w": "$c = 2$",
         "r": "Subtract $7$ from both sides.",
         "m": "A1"
        },
        {
         "k": "Reading it back, $1 + 6 + 2 = 9$."
        }
       ],
       "ans": "$c = 2$"
      },
      {
       "label": "c",
       "marks": 3,
       "text": "Find the least value of the function, and another point with the height $9$.",
       "sol": [
        {
         "p": "The least value is at the axis, and a point with height $9$ has a mirror image."
        },
        {
         "w": "$y = (-3)^2 + 6(-3) + 2 = 9 - 18 + 2 = -7$",
         "r": "Put $x = -3$ into the function.",
         "m": "M1A1",
         "rules": [
          [
           "Substitution",
           "if two expressions are equal, one can replace the other",
           "the axis value"
          ]
         ],
         "y": "Equal things have the same value, so swapping them changes nothing."
        },
        {
         "w": "$(-7, 9)$",
         "r": "Mirror $(1, 9)$, which is $4$ units right of the axis.",
         "m": "A1",
         "rules": [
          [
           "Symmetry of a parabola",
           "points at the same height are equally far from the axis, so the axis is $x = \\dfrac{p + q}{2}$",
           "the axis is $x = -3$"
          ]
         ],
         "y": "A parabola folds onto itself along its axis, so each point has a partner straight across."
        },
        {
         "f": "[[plot -9 3 -9 12 | fn x^2+6x+2 | va -3 | pt 1,9 e (1, 9) | pt -7,9 w (−7, 9) | pt -3,-7 se (−3, −7)]]",
         "c": ""
        },
        {
         "k": "The new point satisfies the equation: $49 - 42 + 2$ is $9$."
        }
       ],
       "ans": "Least value $-7$; $(-7, 9)$"
      }
     ],
     "marks": 7
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 6,
   "title": "Linear, exponential and quadratic",
   "skills": "N4",
   "topic": "Other functions",
   "uses": [
    2
   ],
   "goal": "Use differences and ratios to choose a model for a table.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "c5-p6-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "For equally spaced $x$, a quadratic table has",
     "opts": [
      {
       "t": "no pattern",
       "fb": "There is a clear one.",
       "ok": false,
       "y": "The first differences change, but they change by a fixed amount."
      },
      {
       "t": "constant first differences",
       "fb": "That is linear.",
       "ok": false,
       "y": "Equal first differences mean the same step every time, which is a straight line."
      },
      {
       "t": "constant second differences",
       "fb": "The differences of the differences are equal.",
       "ok": true
      },
      {
       "t": "constant ratios",
       "fb": "That is exponential.",
       "ok": false,
       "y": "A constant multiplier is the mark of an exponential."
      }
     ],
     "sol": [
      {
       "p": "Subtract neighboring values, then subtract those results again."
      },
      {
       "w": "Second differences constant",
       "r": "Recall the three tests.",
       "rules": [
        [
         "Second differences",
         "for equal steps in $x$, constant second differences mean a quadratic",
         "this is the test for a quadratic table"
        ]
       ],
       "y": "In $ax^2 + bx + c$ with steps of $1$, each change is $2a$ more than the one before."
      },
      {
       "k": "The squares $1, 4, 9, 16$ have gaps $3, 5, 7$, and those go up by $2$ every time."
      }
     ],
     "marks": 1
    },
    {
     "id": "c5-p6-m2",
     "type": "mcq",
     "kind": "First step",
     "stem": "Which model fits $3, 9, 27, 81$?",
     "opts": [
      {
       "t": "none",
       "fb": "The ratio is constant.",
       "ok": false,
       "y": "Each term is exactly $3$ times the last, which is a clear pattern."
      },
      {
       "t": "exponential",
       "fb": "Each term is $3$ times the one before.",
       "ok": true
      },
      {
       "t": "quadratic",
       "fb": "The second differences are not constant.",
       "ok": false,
       "y": "The differences $6, 18, 54$ go up by $12$ and then $36$, so no second difference is fixed."
      },
      {
       "t": "linear",
       "fb": "The differences are $6, 18, 54$.",
       "ok": false,
       "y": "A line needs one fixed difference, and these differences keep growing."
      }
     ],
     "sol": [
      {
       "p": "Compare neighbors by dividing as well as by subtracting."
      },
      {
       "w": "$\\dfrac{9}{3} = \\dfrac{27}{9} = 3$",
       "r": "Check the ratios.",
       "rules": [
        [
         "Exponential function",
         "$y = ab^x$, where $a$ is the value at $x = 0$ and $b$ is the multiplier",
         "the multiplier is the constant ratio $3$"
        ]
       ],
       "y": "Each step of $1$ in $x$ multiplies $y$ by $b$ once more, and $b^0 = 1$ leaves $a$ at the start."
      },
      {
       "k": "The four terms are $3^1$, $3^2$, $3^3$ and $3^4$."
      }
     ],
     "marks": 1
    },
    {
     "id": "c5-p6-m3",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "For large $x$, which grows fastest: $100x$, $x^2$ or $2^x$?",
     "opts": [
      {
       "t": "$100x$",
       "fb": "It is ahead only for small $x$.",
       "ok": false,
       "y": "By $x = 200$ the parabola has already overtaken the line."
      },
      {
       "t": "they are equal",
       "fb": "Their growth differs.",
       "ok": false,
       "y": "They grow in different ways: by equal steps, by growing steps, and by doubling."
      },
      {
       "t": "$2^x$",
       "fb": "Exponential growth passes any line or parabola.",
       "ok": true
      },
      {
       "t": "$x^2$",
       "fb": "It is passed by $2^x$.",
       "ok": false,
       "y": "At $x = 20$, $x^2$ is $400$ while $2^x$ is over a million."
      }
     ],
     "sol": [
      {
       "p": "Test an input far to the right, where the long-run winner has had time to pull ahead."
      },
      {
       "f": "[[plot 0 12 0 1500 | fn 100x | fd x^2 | fn 2^x ; 0 10.6 | tag 10.2,1300 w 2ˣ | tag 11,1000 s 100x | tag 11,130 n x²]]",
       "c": "The exponential curve is slow at first, then passes the others."
      },
      {
       "w": "$2^{20} > 100(20)$ and $20^2$",
       "r": "Test a large value.",
       "rules": [
        [
         "Exponential function",
         "$y = ab^x$, where $a$ is the value at $x = 0$ and $b$ is the multiplier",
         "in $2^x$ the multiplier is $2$"
        ]
       ],
       "y": "Each step of $1$ in $x$ multiplies $y$ by $b$ once more, and $b^0 = 1$ leaves $a$ at the start."
      },
      {
       "k": "Going from $x = 20$ to $x = 21$ adds over a million to $2^x$ but only $41$ to $x^2$."
      }
     ],
     "marks": 1
    },
    {
     "id": "c5-p6-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Which type",
     "stem": "| $x$ ¦ 1 ¦ 2 ¦ 3 ¦ 4 ¦ 5\n| $y$ ¦ 3 ¦ 12 ¦ 27 ¦ 48 ¦ 75",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Is the table linear, exponential or quadratic?",
       "sol": [
        {
         "p": "Take differences, and if they are not constant, take differences again."
        },
        {
         "w": "Differences $9, 15, 21, 27$, second differences $6$",
         "r": "Find first and second differences.",
         "m": "M1"
        },
        {
         "w": "Quadratic",
         "r": "Constant second differences.",
         "m": "A1",
         "rules": [
          [
           "Second differences",
           "for equal steps in $x$, constant second differences mean a quadratic",
           "all of them equal $6$"
          ]
         ],
         "y": "In $ax^2 + bx + c$ with steps of $1$, each change is $2a$ more than the one before."
        },
        {
         "k": "Continuing the pattern gives $75 + 33 = 108$ next, which is $3 \\times 6^2$."
        }
       ],
       "ans": "Quadratic"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Write its rule.",
       "sol": [
        {
         "p": "The values look like multiples of the squares, so try $y = ax^2$, where $a$ is a number to find."
        },
        {
         "w": "$y = ax^2$ with $3 = a(1)^2$",
         "r": "Test the form $ax^2$.",
         "m": "M1"
        },
        {
         "w": "$y = 3x^2$",
         "r": "Check: $3(5)^2 = 75$.",
         "m": "A1"
        },
        {
         "f": "[[plot 0 6 0 80 | dots 1,3 2,12 3,27 4,48 5,75 | fd 3x^2 | tag 1.2,62 e y = ax², a = 3]]",
         "c": ""
        },
        {
         "k": "Each $y$ divided by its $x^2$ gives $3$, for instance $48 \\div 16$."
        }
       ],
       "ans": "$y = 3x^2$"
      }
     ],
     "marks": 4
    },
    {
     "id": "c5-p6-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Model and predict",
     "stem": "| $w$ ¦ 1 ¦ 2 ¦ 3 ¦ 4\n| $d$ ¦ 2.5 ¦ 10 ¦ 22.5 ¦ 40",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Write a rule for $d$ and predict $d$ when $w = 6$.",
       "sol": [
        {
         "p": "Identify the type from the differences, then use the first column to find the multiplier."
        },
        {
         "w": "Second differences $5$, so quadratic",
         "r": "Find the differences.",
         "m": "M1",
         "rules": [
          [
           "Second differences",
           "for equal steps in $x$, constant second differences mean a quadratic",
           "the first differences are $7.5$, $12.5$ and $17.5$"
          ]
         ],
         "y": "In $ax^2 + bx + c$ with steps of $1$, each change is $2a$ more than the one before."
        },
        {
         "w": "$d = 2.5w^2$",
         "r": "Use $d(1) = 2.5$.",
         "m": "A1"
        },
        {
         "w": "$d(6) = 90$",
         "r": "Substitute $w = 6$.",
         "m": "A1"
        },
        {
         "f": "[[plot 0 7 0 100 | dots 1,2.5 2,10 3,22.5 4,40 | fd 2.5x^2 | pt 6,90 w (6, 90) | xl w | yl d]]",
         "c": ""
        },
        {
         "k": "Extending the differences gives $40 + 22.5 = 62.5$ and then $62.5 + 27.5 = 90$."
        }
       ],
       "ans": "$d = 2.5w^2$, $90$"
      }
     ],
     "marks": 3
    },
    {
     "id": "c5-p6-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Choose between two",
     "stem": "Offer A pays $1000$ baht per week. Offer B pays $2^{w}$ baht in week $w$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Write the type of each pattern.",
       "sol": [
        {
         "p": "Ask how each amount changes from one week to the next: by adding or by multiplying."
        },
        {
         "w": "A: the total is linear",
         "r": "A constant amount is added.",
         "m": "A1",
         "rules": [
          [
           "Linear function",
           "equal steps in $x$ give equal changes in $y$, so $y = mx + b$",
           "the total grows by $1000$ baht each week"
          ]
         ],
         "y": "Each step of $1$ across adds the same $m$, which keeps every point on one straight line."
        },
        {
         "w": "B: the weekly pay is exponential",
         "r": "It doubles each week.",
         "m": "A1",
         "rules": [
          [
           "Exponential function",
           "$y = ab^x$, where $a$ is the value at $x = 0$ and $b$ is the multiplier",
           "$2^w$ has multiplier $2$"
          ]
         ],
         "y": "Each step of $1$ in $x$ multiplies $y$ by $b$ once more, and $b^0 = 1$ leaves $a$ at the start."
        },
        {
         "k": "After $3$ weeks A's total is $3000$ baht, while B's weekly pay has gone $2, 4, 8$."
        }
       ],
       "ans": "Linear and exponential"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "In which week does B's weekly pay first pass A's?",
       "sol": [
        {
         "p": "A pays the same every week, so find the first power of $2$ above $1000$."
        },
        {
         "w": "$2^9 = 512$ and $2^{10} = 1024$",
         "r": "Test powers of $2$.",
         "m": "M1"
        },
        {
         "w": "$1024 > 1000$",
         "r": "Compare with A.",
         "m": "M1"
        },
        {
         "w": "Week $10$",
         "r": "The first week above $1000$.",
         "m": "A1"
        },
        {
         "f": "[[plot 0 11 0 2200 | dots 1,1000 2,1000 3,1000 4,1000 5,1000 6,1000 7,1000 8,1000 9,1000 10,1000 11,1000 | open 1,2 2,4 3,8 4,16 5,32 6,64 7,128 8,256 9,512 10,1024 11,2048 | xl week | yl weekly pay (baht)]]",
         "c": "Offer B (open circles) is first above Offer A (filled) in week 10."
        },
        {
         "k": "In week $9$, B pays about half of what A pays, so one more doubling is just enough."
        }
       ],
       "ans": "Week $10$"
      }
     ],
     "marks": 5
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 7,
   "title": "Even and odd functions",
   "skills": "N3",
   "topic": "Other functions",
   "uses": [],
   "goal": "Decide whether a function is even, odd or neither, and show how you know.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "c5-p7-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "A function is even. Which statement describes its graph?",
     "opts": [
      {
       "t": "It is symmetric about the $y$-axis",
       "fb": "Opposite inputs give equal outputs.",
       "ok": true
      },
      {
       "t": "It has half-turn symmetry about the origin",
       "fb": "That is an odd function.",
       "ok": false,
       "y": "Swapped the pictures for even and odd."
      },
      {
       "t": "It is symmetric about the $x$-axis",
       "fb": "That would give two outputs for one input.",
       "ok": false,
       "y": "Confused the two axes."
      },
      {
       "t": "It has even numbers for all its outputs",
       "fb": "\"Even\" describes symmetry, not the values.",
       "ok": false,
       "y": "Took \"even function\" to be about even numbers."
      }
     ],
     "sol": [
      {
       "p": "\"Even\" means $f(-x) = f(x)$. Turn that into a statement about points."
      },
      {
       "f": "[[plot -3 3 -2 8 | fn x^4-2x^2+1 | pt -1.6,2.43 nw | pt 1.6,2.43 ne]]",
       "c": "Points at x and -x sit at the same height."
      },
      {
       "w": "The points $(x, y)$ and $(-x, y)$ are both on the graph.",
       "r": "Read what $f(-x) = f(x)$ says.",
       "rules": [
        [
         "Even function",
         "$f(-x) = f(x)$ for every $x$: the graph is symmetric in the $y$-axis",
         ""
        ]
       ],
       "y": "Opposite inputs give equal outputs, so every point has a mirror image across the $y$-axis."
      },
      {
       "k": "$x^2$ is even, and its graph folds onto itself along the $y$-axis."
      }
     ],
     "marks": 1
    },
    {
     "id": "c5-p7-m2",
     "type": "mcq",
     "kind": "First step",
     "stem": "Which function is odd?",
     "opts": [
      {
       "t": "$h(x) = x^4 - 4x^2$",
       "fb": "This one is even.",
       "ok": false,
       "y": "Chose a function with even powers."
      },
      {
       "t": "$g(x) = x^3 + 1$",
       "fb": "The constant does not change sign.",
       "ok": false,
       "y": "Looked only at the power and ignored the constant."
      },
      {
       "t": "$k(x) = x^2 + x$",
       "fb": "It has one odd and one even power.",
       "ok": false,
       "y": "Ignored the mix of powers."
      },
      {
       "t": "$f(x) = x^5 - 4x$",
       "fb": "$f(-x) = -x^5 + 4x = -f(x)$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Replace $x$ by $-x$ and compare with the original and with its opposite."
      },
      {
       "w": "$f(-x) = (-x)^5 - 4(-x) = -x^5 + 4x$",
       "r": "Substitute $-x$."
      },
      {
       "w": "$f(-x) = -(x^5 - 4x) = -f(x)$",
       "r": "Take out $-1$.",
       "rules": [
        [
         "Odd function",
         "$f(-x) = -f(x)$ for every $x$: the graph has half-turn symmetry about the origin",
         ""
        ]
       ],
       "y": "Opposite inputs give opposite outputs, so every point $(x, y)$ has the partner $(-x, -y)$."
      },
      {
       "k": "Opposite inputs give opposite outputs: $f(1) = -3$ and $f(-1) = 3$."
      }
     ],
     "marks": 1
    },
    {
     "id": "c5-p7-m3",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "What kind of function is $p(x) = x^2 + x$?",
     "opts": [
      {
       "t": "Neither even nor odd",
       "fb": "$p(-1) = 0$, which is not $p(1) = 2$ or $-p(1) = -2$.",
       "ok": true
      },
      {
       "t": "Odd",
       "fb": "$p(-1) \\ne -p(1)$.",
       "ok": false,
       "y": "Looked only at the term with the odd power."
      },
      {
       "t": "Even",
       "fb": "$p(-1) \\ne p(1)$.",
       "ok": false,
       "y": "Looked only at the term with the even power."
      },
      {
       "t": "Both even and odd",
       "fb": "Only the zero function is both.",
       "ok": false,
       "y": "Took a mix of powers to give both properties."
      }
     ],
     "sol": [
      {
       "p": "One input that breaks each property is enough to rule it out."
      },
      {
       "w": "$p(1) = 2$ and $p(-1) = 0$",
       "r": "Test a pair of opposite inputs."
      },
      {
       "f": "[[plot -4 3 -2 8 | fn x^2+x | pt 1,2 se (1, 2) | pt -1,0 nw (−1, 0)]]",
       "c": "The two points are not mirror images, and not half a turn apart."
      },
      {
       "w": "$p(-1) \\ne p(1)$ and $p(-1) \\ne -p(1)$",
       "r": "Compare with both conditions.",
       "rules": [
        [
         "Even function",
         "$f(-x) = f(x)$ for every $x$: the graph is symmetric in the $y$-axis",
         ""
        ]
       ],
       "y": "Opposite inputs give equal outputs, so every point has a mirror image across the $y$-axis."
      },
      {
       "k": "$p(-x) = x^2 - x$ matches neither $x^2 + x$ nor $-x^2 - x$."
      }
     ],
     "marks": 1
    },
    {
     "id": "c5-p7-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Even or odd?",
     "stem": "$f(x) = x^4 - 3x^2 + 1$ and $g(x) = 2x^3 + x$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Show that $f$ is even.",
       "sol": [
        {
         "p": "Work out $f(-x)$ and show that it equals $f(x)$."
        },
        {
         "w": "$f(-x) = (-x)^4 - 3(-x)^2 + 1$",
         "r": "Replace $x$ by $-x$.",
         "m": "M1",
         "rules": [
          [
           "Even function",
           "$f(-x) = f(x)$ for every $x$: the graph is symmetric in the $y$-axis",
           ""
          ]
         ],
         "y": "Opposite inputs give equal outputs, so every point has a mirror image across the $y$-axis."
        },
        {
         "w": "$f(-x) = x^4 - 3x^2 + 1 = f(x)$",
         "r": "Even powers remove the minus signs.",
         "m": "AG",
         "rules": [
          [
           "Sign of a power",
           "an even power of a negative number is positive, an odd power is negative",
           ""
          ]
         ],
         "y": "The minus signs cancel in pairs, and an odd number of them leaves one over."
        },
        {
         "w": "So $f$ is even.",
         "r": "State the conclusion.",
         "m": "R1"
        },
        {
         "f": "[[plot -3 3 -3 7 | fn x^4-3*x^2+1]]",
         "c": "The graph is symmetric in the $y$-axis."
        },
        {
         "k": "The graph has equal heights on both sides of the $y$-axis, since $f(2) = f(-2) = 5$."
        }
       ],
       "ans": "$f(-x) = f(x)$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Show that $g$ is odd.",
       "sol": [
        {
         "p": "Work out $g(-x)$ and look for $-g(x)$."
        },
        {
         "w": "$g(-x) = 2(-x)^3 + (-x) = -2x^3 - x$",
         "r": "Replace $x$ by $-x$.",
         "m": "M1",
         "rules": [
          [
           "Sign of a power",
           "an even power of a negative number is positive, an odd power is negative",
           ""
          ]
         ],
         "y": "The minus signs cancel in pairs, and an odd number of them leaves one over."
        },
        {
         "w": "$g(-x) = -g(x)$, so $g$ is odd",
         "r": "Take out $-1$.",
         "m": "A1",
         "rules": [
          [
           "Odd function",
           "$f(-x) = -f(x)$ for every $x$: the graph has half-turn symmetry about the origin",
           ""
          ]
         ],
         "y": "Opposite inputs give opposite outputs, so every point $(x, y)$ has the partner $(-x, -y)$."
        },
        {
         "f": "[[plot -3 3 -8 8 | fn 2*x^3+x | pt 1,3 e (1, 3) | pt -1,-3 w (−1, −3) | step 1 2]]",
         "c": "Half a turn about the origin gives the same graph."
        },
        {
         "k": "Trying one input, $g(1) = 3$ while $g(-1) = -3$, so the signs flip."
        }
       ],
       "ans": "$g(-x) = -g(x)$"
      }
     ],
     "marks": 4
    },
    {
     "id": "c5-p7-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Justify your choice",
     "stem": "$h(x) = x^3 + x^2$ and $k(x) = \\dfrac{x^2 - 1}{x}$, where $x \\ne 0$ for $k$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Show that $h$ is neither even nor odd.",
       "sol": [
        {
         "p": "To prove that a property fails, one pair of inputs that breaks it is enough."
        },
        {
         "w": "$h(1) = 2$ and $h(-1) = 0$",
         "r": "Choose $x = 1$ and $x = -1$.",
         "m": "M1"
        },
        {
         "w": "$h(-1) \\ne h(1)$ and $h(-1) \\ne -h(1)$, so $h$ is neither",
         "r": "Compare with both definitions.",
         "m": "R1",
         "rules": [
          [
           "Even function",
           "$f(-x) = f(x)$ for every $x$: the graph is symmetric in the $y$-axis",
           ""
          ]
         ],
         "y": "Opposite inputs give equal outputs, so every point has a mirror image across the $y$-axis."
        },
        {
         "f": "[[plot -3 3 -6 8 | fn x^3+x^2 | pt 1,2 e (1, 2) | pt -1,0 n (−1, 0) | step 1 2]]",
         "c": "The graph has neither symmetry."
        },
        {
         "k": "The graph of $h$ has no symmetry about the $y$-axis or the origin."
        }
       ],
       "ans": "$h(-1) = 0$ differs from $h(1) = 2$ and from $-h(1) = -2$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Decide whether $k$ is even, odd or neither. Justify your answer for all $x \\ne 0$.",
       "sol": [
        {
         "p": "A fraction can change sign through its top or its bottom. Put $-x$ in both."
        },
        {
         "w": "$k(-x) = \\dfrac{(-x)^2 - 1}{-x}$",
         "r": "Replace $x$ by $-x$.",
         "m": "M1"
        },
        {
         "w": "$k(-x) = -\\dfrac{x^2 - 1}{x}$",
         "r": "The square removes the sign on top, and the bottom keeps it.",
         "m": "A1",
         "rules": [
          [
           "Sign of a power",
           "an even power of a negative number is positive, an odd power is negative",
           ""
          ]
         ],
         "y": "The minus signs cancel in pairs, and an odd number of them leaves one over."
        },
        {
         "w": "$k(-x) = -k(x)$, so $k$ is odd",
         "r": "Compare with $k(x)$.",
         "m": "R1",
         "rules": [
          [
           "Odd function",
           "$f(-x) = -f(x)$ for every $x$: the graph has half-turn symmetry about the origin",
           ""
          ]
         ],
         "y": "Opposite inputs give opposite outputs, so every point $(x, y)$ has the partner $(-x, -y)$."
        },
        {
         "f": "[[plot -5 5 -6 6 | fn (x^2-1)/x ; -5 -0.165 | fn (x^2-1)/x ; 0.165 5 | vd 0 | step 1 2]]",
         "c": "Each branch is a half turn of the other."
        },
        {
         "k": "With $x = 2$ and $x = -2$ the outputs are $1.5$ and $-1.5$."
        }
       ],
       "ans": "Odd"
      }
     ],
     "marks": 5
    },
    {
     "id": "c5-p7-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Parameters and products",
     "stem": "$p(x) = x^4 + (k - 3)x^3 + 2x^2$ and $q(x) = x^3 + (m + 1)x^2 - 5x + c$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the value of $k$ for which $p$ is even.",
       "sol": [
        {
         "p": "An even polynomial has only even powers, so the odd power must vanish."
        },
        {
         "w": "$k - 3 = 0$",
         "r": "Set the coefficient of $x^3$ equal to zero.",
         "m": "M1",
         "rules": [
          [
           "Even function",
           "$f(-x) = f(x)$ for every $x$: the graph is symmetric in the $y$-axis",
           ""
          ]
         ],
         "y": "Opposite inputs give equal outputs, so every point has a mirror image across the $y$-axis."
        },
        {
         "w": "$k = 3$",
         "r": "Add $3$ to both sides.",
         "m": "A1"
        },
        {
         "k": "With $k = 3$ only $x^4$ and $x^2$ remain."
        }
       ],
       "ans": "$k = 3$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Find the values of $m$ and $c$ for which $q$ is odd.",
       "sol": [
        {
         "p": "An odd polynomial has only odd powers, so both the square term and the constant must vanish."
        },
        {
         "w": "$m + 1 = 0$, so $m = -1$",
         "r": "Remove the $x^2$ term.",
         "m": "M1",
         "rules": [
          [
           "Odd function",
           "$f(-x) = -f(x)$ for every $x$: the graph has half-turn symmetry about the origin",
           ""
          ]
         ],
         "y": "Opposite inputs give opposite outputs, so every point $(x, y)$ has the partner $(-x, -y)$."
        },
        {
         "w": "$c = 0$",
         "r": "Remove the constant, which is an even power $x^0$.",
         "m": "A1"
        },
        {
         "w": "$m = -1$, $c = 0$",
         "r": "State both values.",
         "m": "A1"
        },
        {
         "k": "With them, $q(x) = x^3 - 5x$, and $q(-x) = -q(x)$."
        }
       ],
       "ans": "$m = -1$, $c = 0$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "$u$ and $v$ are both odd functions. Show that their product is even.",
       "sol": [
        {
         "p": "Put the opposite input into the product and use the odd property on each factor."
        },
        {
         "w": "$u(-x)\\,v(-x) = (-u(x))(-v(x))$",
         "r": "Use the odd property twice.",
         "m": "M1",
         "rules": [
          [
           "Odd function",
           "$f(-x) = -f(x)$ for every $x$: the graph has half-turn symmetry about the origin",
           ""
          ]
         ],
         "y": "Opposite inputs give opposite outputs, so every point $(x, y)$ has the partner $(-x, -y)$."
        },
        {
         "w": "$u(-x)\\,v(-x) = u(x)\\,v(x)$, so the product is even",
         "r": "The two minus signs cancel.",
         "m": "R1",
         "rules": [
          [
           "Even function",
           "$f(-x) = f(x)$ for every $x$: the graph is symmetric in the $y$-axis",
           ""
          ]
         ],
         "y": "Opposite inputs give equal outputs, so every point has a mirror image across the $y$-axis."
        },
        {
         "k": "$x \\cdot x^3 = x^4$, which is even."
        }
       ],
       "ans": "The product at $-x$ equals the product at $x$"
      }
     ],
     "marks": 7
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 8,
   "title": "Sketching a cubic from its zeros",
   "skills": "N13",
   "topic": "Other functions",
   "uses": [
    4
   ],
   "goal": "Factor to find the zeros, find a point between each pair, and sketch the curve.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "c5-p8-m1",
     "type": "mcq",
     "kind": "First step",
     "stem": "What are the zeros of $f(x) = (x - 2)(x + 1)(x + 3)$?",
     "opts": [
      {
       "t": "$2, 1, 3$",
       "fb": "$x + 1 = 0$ gives $x = -1$.",
       "ok": false,
       "y": "Gave $x + 1 = 0$ and $x + 3 = 0$ positive solutions."
      },
      {
       "t": "$-6$ only",
       "fb": "That is the $y$-intercept.",
       "ok": false,
       "y": "That is $f(0)$, which is an output and not a zero."
      },
      {
       "t": "$-3, -1, 2$",
       "fb": "Each factor is $0$ at the opposite sign.",
       "ok": true
      },
      {
       "t": "$-2, 1, 3$",
       "fb": "The signs are reversed.",
       "ok": false,
       "y": "Copied the signs from the brackets instead of solving $x - 2 = 0$ and the others."
      }
     ],
     "sol": [
      {
       "p": "The function is a product, so it is zero exactly when one of the brackets is zero."
      },
      {
       "f": "[[plot -5 4 -10 14 | fn (x-2)(x+1)(x+3) | pt -3,0 nw −3 | pt -1,0 ne −1 | pt 2,0 nw 2]]",
       "c": ""
      },
      {
       "w": "$x - 2 = 0$, $x + 1 = 0$ or $x + 3 = 0$",
       "r": "Set each factor equal to zero.",
       "rules": [
        [
         "Zero product property",
         "if $pq = 0$, then $p = 0$ or $q = 0$",
         ""
        ]
       ],
       "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
      },
      {
       "w": "$x = -3, -1, 2$",
       "r": "Solve each small equation."
      },
      {
       "k": "At $x = -1$ the middle bracket is $0$, so the whole product is $0$."
      }
     ],
     "marks": 1
    },
    {
     "id": "c5-p8-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "What is the $y$-intercept of $f(x) = (x - 2)(x + 1)(x + 3)$?",
     "opts": [
      {
       "t": "$6$",
       "fb": "One factor is negative at $x = 0$.",
       "ok": false,
       "y": "Lost the minus sign of the first bracket at $x = 0$."
      },
      {
       "t": "$0$",
       "fb": "$0$ is not a zero of $f$.",
       "ok": false,
       "y": "An intercept of $0$ would need a factor of $x$, and there is none."
      },
      {
       "t": "$2$",
       "fb": "This is a zero, an $x$-value.",
       "ok": false,
       "y": "That is an $x$-value where the graph meets the other axis."
      },
      {
       "t": "$-6$",
       "fb": "$f(0) = (-2)(1)(3)$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "The $y$-intercept is the height at $x = 0$, so substitute before doing any expanding."
      },
      {
       "f": "[[plot -5 4 -10 14 | fn (x-2)(x+1)(x+3) | pt 0,-6 w (0, −6)]]",
       "c": ""
      },
      {
       "w": "$f(0) = (-2)(1)(3) = -6$",
       "r": "Substitute $x = 0$ into each bracket.",
       "rules": [
        [
         "Constant term",
         "$f(0)$ is the constant term",
         "$f(0) = -6$"
        ]
       ],
       "y": "Every other term has a factor of $x$, so it is $0$ when $x = 0$."
      },
      {
       "k": "One negative factor and two positive ones must give a negative product."
      }
     ],
     "marks": 1
    },
    {
     "id": "c5-p8-m3",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "Which function has this graph?\n\n[[plot -4 4 -8 8 | 1,0,-4,0]]",
     "opts": [
      {
       "t": "$y = -x(x - 2)(x + 2)$",
       "fb": "This would fall on the right.",
       "ok": false,
       "y": "The minus sign in front would make the right end fall."
      },
      {
       "t": "$y = x(x - 4)$",
       "fb": "Its zeros are $0$ and $4$.",
       "ok": false,
       "y": "Its zeros are $0$ and $4$, which do not match the picture."
      },
      {
       "t": "$y = x(x - 2)(x + 2)$",
       "fb": "Zeros $-2, 0, 2$, rising on the right.",
       "ok": true
      },
      {
       "t": "$y = x^2 - 4$",
       "fb": "A parabola has at most two zeros.",
       "ok": false,
       "y": "It has degree $2$ and meets the axis only twice."
      }
     ],
     "sol": [
      {
       "p": "Read two things from the picture: where the curve meets the $x$-axis, and which way it goes on the right."
      },
      {
       "f": "[[plot -4 4 -8 8 | grid | fn x*(x-2)*(x+2) | pt -2,0 nw x + 2 | pt 0,0 ne x | pt 2,0 se x − 2]]",
       "c": "Each crossing gives one factor."
      },
      {
       "w": "$x + 2$, $x$ and $x - 2$ are factors",
       "r": "Turn each of the $x$-intercepts $-2, 0, 2$ into a factor.",
       "rules": [
        [
         "Factor theorem",
         "$r$ is a zero of $f$ exactly when $x - r$ is a factor",
         ""
        ]
       ],
       "y": "The factor $x - r$ is $0$ at $x = r$, so the whole product is $0$ there."
      },
      {
       "w": "$y = x(x - 2)(x + 2)$",
       "r": "Keep the coefficient positive, because the right end rises.",
       "rules": [
        [
         "End behavior",
         "even degree: both ends go the same way. Odd degree: opposite ways",
         "degree $3$ is odd, coefficient $1$"
        ]
       ],
       "y": "An even power of a negative number is positive and an odd power is negative. The leading coefficient then keeps or flips the sign."
      },
      {
       "k": "At $x = 1$ the formula gives $-3$, and the graph is below the axis there."
      }
     ],
     "marks": 1
    },
    {
     "id": "c5-p8-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Zeros and intercept",
     "stem": "$f(x) = (x + 2)(x - 1)(x - 3)$",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Write down the zeros and the $y$-intercept.",
       "sol": [
        {
         "p": "The factored form gives the zeros directly. The $y$-intercept needs $x = 0$."
        },
        {
         "w": "$x = -2, 1, 3$",
         "r": "Set each factor equal to $0$.",
         "m": "A1",
         "rules": [
          [
           "Zero product property",
           "if $pq = 0$, then $p = 0$ or $q = 0$",
           ""
          ]
         ],
         "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
        },
        {
         "w": "$f(0) = (2)(-1)(-3) = 6$",
         "r": "Substitute $x = 0$.",
         "m": "A1",
         "rules": [
          [
           "Constant term",
           "$f(0)$ is the constant term",
           "$f(0) = 6$"
          ]
         ],
         "y": "Every other term has a factor of $x$, so it is $0$ when $x = 0$."
        },
        {
         "k": "Expanded, $f(x) = x^3 - 2x^2 - 5x + 6$, which ends in $+6$."
        }
       ],
       "ans": "Zeros $-2, 1, 3$; $y$-intercept $6$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Sketch $y = f(x)$.\n\n[[plot -4 5 -10 10 | grid]]",
       "sol": [
        {
         "p": "A sketch needs the direction of the ends, the intercepts, and one smooth curve through them."
        },
        {
         "w": "Cubic with positive leading coefficient: down on the left, up on the right",
         "r": "Decide the end behavior first.",
         "m": "M1",
         "rules": [
          [
           "End behavior",
           "even degree: both ends go the same way. Odd degree: opposite ways",
           "degree $3$, coefficient $1$"
          ]
         ],
         "y": "An even power of a negative number is positive and an odd power is negative. The leading coefficient then keeps or flips the sign."
        },
        {
         "w": "Draw through $(-2,0)$, $(0,6)$, $(1,0)$ and $(3,0)$",
         "r": "Join the points from part (a) with one smooth curve.",
         "m": "A1",
         "rules": [
          [
           "Zeros and turns",
           "degree $n$ allows at most $n$ zeros and $n - 1$ turning points",
           "at most $2$ turning points"
          ]
         ],
         "y": "Each zero uses up one factor of $x$, and a polynomial of degree $n$ has room for only $n$ of them."
        },
        {
         "f": "[[plot -4 5 -10 10 | fn (x+2)(x-1)(x-3) | grid | pt -2,0 nw −2 | pt 1,0 ne 1 | pt 3,0 se 3 | pt 0,6 w (0, 6)]]",
         "c": ""
        },
        {
         "k": "Between the zeros $1$ and $3$, $f(2) = -4$, so the curve dips below the axis there."
        }
       ],
       "ans": "A cubic through $(-2,0)$, $(0,6)$, $(1,0)$, $(3,0)$"
      }
     ],
     "marks": 4
    },
    {
     "id": "c5-p8-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Table first",
     "stem": "$g(x) = -x^3 + 4x$",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Complete a table of values for $x = -3, -1, 1, 3$.",
       "sol": [
        {
         "p": "Substitute each input, using brackets for the negative ones."
        },
        {
         "w": "$g(-3) = 27 - 12 = 15$, $g(-1) = 1 - 4 = -3$",
         "r": "Substitute the negative inputs into $-x^3 + 4x$.",
         "m": "M1"
        },
        {
         "w": "$g(1) = 3$, $g(3) = -15$",
         "r": "Use that opposite inputs give opposite outputs here.",
         "m": "A1"
        },
        {
         "k": "In factored form, $g(3) = -3 \\times 1 \\times 5 = -15$."
        }
       ],
       "ans": "$15, -3, 3, -15$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the zeros of $g$.",
       "sol": [
        {
         "p": "Every term has a factor of $x$, so take that out before anything else."
        },
        {
         "w": "$-x(x^2 - 4) = -x(x - 2)(x + 2) = 0$",
         "r": "Take out $-x$, then factor what is left.",
         "m": "M1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "read backwards, with $a = -x$"
          ],
          [
           "Difference of squares",
           "$(a + b)(a - b) = a^2 - b^2$",
           "$a = x$, $b = 2$"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times.\nMultiplying out gives $a^2 - ab + ab - b^2$, and the two middle terms cancel."
        },
        {
         "w": "$x = -2, 0, 2$",
         "r": "Set each factor equal to $0$.",
         "m": "A1",
         "rules": [
          [
           "Zero product property",
           "if $pq = 0$, then $p = 0$ or $q = 0$",
           ""
          ]
         ],
         "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
        },
        {
         "k": "At $x = 2$ the original gives $-8 + 8 = 0$."
        }
       ],
       "ans": "$-2, 0, 2$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Sketch $y = g(x)$.\n\n[[plot -4 4 -16 16 | grid]]",
       "sol": [
        {
         "p": "Combine the ends, the zeros from (b) and the points from the table in (a)."
        },
        {
         "w": "Up on the left, down on the right",
         "r": "Read the leading term $-x^3$.",
         "m": "M1",
         "rules": [
          [
           "End behavior",
           "even degree: both ends go the same way. Odd degree: opposite ways",
           "degree $3$ is odd, coefficient $-1$"
          ]
         ],
         "y": "An even power of a negative number is positive and an odd power is negative. The leading coefficient then keeps or flips the sign."
        },
        {
         "w": "[[plot -4 4 -16 16 | fn -x^3+4x | grid | pt -2,0 ne −2 | pt 0,0 se | pt 2,0 ne 2 | pt -3,15 e (−3, 15) | pt 3,-15 w (3, −15)]]",
         "r": "Draw through the zeros and the table points.",
         "m": "A1"
        },
        {
         "k": "The curve is above the axis at $x = -3$ and below it at $x = 3$, matching the table."
        }
       ],
       "ans": "A cubic through $(-2,0)$, $(0,0)$, $(2,0)$, falling at both far ends"
      }
     ],
     "marks": 6
    },
    {
     "id": "c5-p8-f4",
     "type": "frq",
     "level": "On-level",
     "title": "A point between each pair of zeros",
     "stem": "Let $f(x) = x^3 - 4x^2 + 3x$.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find the zeros of $f$.",
       "sol": [
        {
         "p": "Every term has an $x$, so take it out first. What is left is a trinomial that you can factor."
        },
        {
         "w": "$x(x^2 - 4x + 3) = 0$",
         "r": "Take out the common factor $x$ and set the function equal to $0$.",
         "m": "M1",
         "rules": [
          [
           "Greatest common factor",
           "the greatest number, with the lowest power of each variable, that divides every term",
           "$x$ divides every term"
          ]
         ],
         "y": "A higher power would not fit into the term that has the lowest one."
        },
        {
         "w": "$x(x - 1)(x - 3) = 0$",
         "r": "Find two numbers with product $3$ and sum $-4$.",
         "m": "M1",
         "rules": [
          [
           "Factoring a trinomial",
           "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
           "$b = -4$, $c = 3$"
          ]
         ],
         "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
        },
        {
         "w": "$x = 0, \\; 1, \\; 3$",
         "r": "Set each factor equal to $0$.",
         "m": "A1",
         "rules": [
          [
           "Zero product property",
           "if $pq = 0$, then $p = 0$ or $q = 0$",
           "three factors, so three zeros"
          ]
         ],
         "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
        },
        {
         "k": "$f(3) = 27 - 36 + 9 = 0$ and $f(1) = 1 - 4 + 3 = 0$."
        }
       ],
       "ans": "$x = 0, \\; 1, \\; 3$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find one point on the graph between each pair of zeros.",
       "sol": [
        {
         "p": "There are two gaps, one from $0$ to $1$ and one from $1$ to $3$. Pick an easy $x$-value in each."
        },
        {
         "w": "$f(0.5) = 0.5(0.5 - 1)(0.5 - 3) = 0.625$",
         "r": "Choose $x = 0.5$ in the first gap.",
         "m": "A1"
        },
        {
         "w": "$f(2) = 2(2 - 1)(2 - 3) = -2$",
         "r": "Choose $x = 2$ in the second gap.",
         "m": "A1",
         "rules": [
          [
           "Sign between zeros",
           "a polynomial can only change sign at a zero",
           "one sign in each gap"
          ]
         ],
         "y": "The graph has no breaks, so it cannot get from above the axis to below without meeting it."
        },
        {
         "k": "The signs are different, so the curve changes side at $x = 1$."
        }
       ],
       "ans": "For example $(0.5, 0.625)$ and $(2, -2)$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Sketch the graph.",
       "sol": [
        {
         "p": "Join the five points with one smooth curve. The sign of $x^3$ tells you which way the ends go."
        },
        {
         "w": "Down on the left, up on the right",
         "r": "The coefficient of $x^3$ is positive.",
         "m": "M1",
         "rules": [
          [
           "End behavior",
           "even degree: both ends go the same way. Odd degree: opposite ways",
           "degree $3$, coefficient $1$"
          ]
         ],
         "y": "An even power of a negative number is positive and an odd power is negative. The leading coefficient then keeps or flips the sign."
        },
        {
         "w": "[[plot -3 5 -6 6 | grid | fn x^3-4x^2+3x | pt 0,0 nw 0 | pt 1,0 ne 1 | pt 3,0 se 3 | pt 2,-2 sw (2, −2)]]",
         "r": "Draw the curve through the zeros and the two points.",
         "m": "A1"
        },
        {
         "k": "At $x = 4$ the height is $4(3)(1) = 12$, so the right end does go up."
        }
       ],
       "ans": "A cubic through $(0, 0)$, $(1, 0)$ and $(3, 0)$, above the axis from $0$ to $1$ and below it from $1$ to $3$"
      }
     ],
     "marks": 7
    },
    {
     "id": "c5-p8-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "A repeated factor",
     "stem": "$h(x) = (x + 1)(x - 2)^2$",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the intercepts of $y = h(x)$.",
       "sol": [
        {
         "p": "The zeros come from the factors. For the $y$-intercept, put in $0$."
        },
        {
         "w": "Zeros $-1$ and $2$",
         "r": "Set each factor equal to $0$.",
         "m": "A1",
         "rules": [
          [
           "Zero product property",
           "if $pq = 0$, then $p = 0$ or $q = 0$",
           ""
          ]
         ],
         "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
        },
        {
         "w": "$h(0) = (1)(-2)^2 = 4$",
         "r": "Substitute $x = 0$.",
         "m": "A1",
         "rules": [
          [
           "Constant term",
           "$f(0)$ is the constant term",
           "$h(0) = 4$"
          ]
         ],
         "y": "Every other term has a factor of $x$, so it is $0$ when $x = 0$."
        },
        {
         "k": "Expanding gives $x^3 - 3x^2 + 4$, whose constant is $4$."
        }
       ],
       "ans": "$x$-intercepts $-1, 2$; $y$-intercept $4$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Sketch the graph, showing clearly what happens at each zero.\n\n[[plot -3 4 -6 8 | grid]]",
       "sol": [
        {
         "p": "The power on each factor decides what the graph does at that zero, and the leading term gives the ends."
        },
        {
         "w": "The graph crosses at $x = -1$ and touches at $x = 2$",
         "r": "$(x - 2)^2$ is never negative, so the sign does not change at $2$.",
         "m": "R1",
         "rules": [
          [
           "Repeated factor",
           "an even power of $x - r$ touches the axis at $r$, an odd power crosses",
           "$x - 2$ is squared and $x + 1$ is not"
          ]
         ],
         "y": "An even power is never negative, so the sign of the product is the same on both sides of $r$."
        },
        {
         "w": "Down on the left, up on the right",
         "r": "Read the leading term $x^3$.",
         "m": "M1",
         "rules": [
          [
           "End behavior",
           "even degree: both ends go the same way. Odd degree: opposite ways",
           "degree $3$, coefficient $1$"
          ]
         ],
         "y": "An even power of a negative number is positive and an odd power is negative. The leading coefficient then keeps or flips the sign."
        },
        {
         "w": "[[plot -3 4 -6 8 | fn (x+1)(x-2)^2 | grid | pt -1,0 nw −1 | pt 2,0 s 2 | pt 0,4 ne (0, 4)]]",
         "r": "Join the intercepts with a smooth curve.",
         "m": "A1"
        },
        {
         "k": "$h(1) = 2$ and $h(3) = 4$ are both positive, so the curve does not cross at $2$."
        }
       ],
       "ans": "Crosses at $(-1,0)$, touches at $(2,0)$, passes through $(0,4)$"
      }
     ],
     "marks": 5
    }
   ],
   "calc": false,
   "mai": false
  }
 ],
 "set": [
  {
   "id": "c5-a-s-m1",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "The graph shows $y = f(x)$. How many solutions does $f(x) = 4$ have?\n\n[[plot -8 8 -6 6 | grid | -1,2,3]]",
   "opts": [
    {
     "t": "None",
     "fb": "The graph reaches the height $4$.",
     "ok": false,
     "y": "Read the highest value as out of reach."
    },
    {
     "t": "Three",
     "fb": "A line meets a parabola at most twice.",
     "ok": false,
     "y": "Expected more crossings than a parabola can give."
    },
    {
     "t": "Two",
     "fb": "This is true for heights below $4$.",
     "ok": false,
     "y": "Counted the two crossings that lines below the top have."
    },
    {
     "t": "One",
     "fb": "The highest point is $(1, 4)$, so the line $y = 4$ touches the graph once.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "Draw the horizontal line at height $4$ and compare it with the top of the graph."
    },
    {
     "f": "[[plot -8 8 -6 6 | grid | -1,2,3 | ha 4 | pt 1,4 n (1, 4)]]",
     "c": "The line y = 4 touches the graph only at the vertex."
    },
    {
     "w": "Vertex $(1, 4)$",
     "r": "Read the highest point."
    },
    {
     "w": "$y = 4$ meets the graph only at $x = 1$, so one solution",
     "r": "Count the common points.",
     "rules": [
      [
       "Intersections",
       "$f(x) = g(x)$ where the two graphs meet; the solutions are the $x$-values",
       "$f(x) = 4$ where the graph meets $y = 4$"
      ]
     ],
     "y": "At a meeting point both graphs have the same height for the same input."
    },
    {
     "k": "At heights just below $4$ there are two crossings, and they merge into one at $x = 1$."
    }
   ],
   "marks": 1,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "c5-a-s-m2",
   "type": "mcq",
   "kind": "Compare shapes",
   "stem": "Compared with the graph of $y = x^2$, the graph of $y = -3x^2$",
   "opts": [
    {
     "t": "is narrower and opens upward",
     "fb": "A negative $a$ opens downward.",
     "ok": false,
     "y": "Overlooked that the multiplier is negative."
    },
    {
     "t": "moves down $3$ units",
     "fb": "Multiplying changes the shape, not the position of the vertex.",
     "ok": false,
     "y": "Treated multiplying by $-3$ like subtracting $3$."
    },
    {
     "t": "is narrower and opens downward",
     "fb": "$|{-3}| > 1$ makes it narrower and the minus sign turns it over.",
     "ok": true
    },
    {
     "t": "is wider and opens downward",
     "fb": "A wider graph needs $|a| < 1$.",
     "ok": false,
     "y": "Reasoned that a larger number spreads the curve, but it stretches it away from the axis."
    }
   ],
   "sol": [
    {
     "p": "Split the $-3$ into its size, $3$, and its sign."
    },
    {
     "f": "[[plot -4 4 -10 10 | 1,0,0 | -3,0,0]]",
     "c": "The dashed curve is y = −3x²."
    },
    {
     "w": "$|a| = 3 > 1$ and $a < 0$",
     "r": "Read the size and the sign of $a$.",
     "rules": [
      [
       "Stretching a graph",
       "$y = a\\,f(x)$: $|a| > 1$ stretches it, $0 < |a| < 1$ flattens it",
       "size $3$ takes each point three times as far from the $x$-axis"
      ],
      [
       "Which way a parabola opens",
       "$y = ax^2 + \\cdots$: $a > 0$ opens upward, $a < 0$ opens downward",
       "the sign is negative, so it opens downward"
      ]
     ],
     "y": "Every height is multiplied by $a$ while the inputs stay where they are.\nFar from the axis the $x^2$ term outweighs the others, so its sign sets the direction of both ends."
    },
    {
     "k": "The point $(2, 4)$ on $y = x^2$ moves to $(2, -12)$."
    }
   ],
   "marks": 1,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "c5-a-s-m3",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "Which function has the graph of $y = x^2$ moved right $1$ and down $6$?",
   "opts": [
    {
     "t": "$y = (x + 1)^2 - 6$",
     "fb": "This moves left $1$.",
     "ok": false,
     "y": "Moved left instead of right."
    },
    {
     "t": "$y = (x - 1)^2 + 6$",
     "fb": "This moves up $6$.",
     "ok": false,
     "y": "Moved up instead of down."
    },
    {
     "t": "$y = (x - 1)^2 - 6$",
     "fb": "The vertex is $(1, -6)$.",
     "ok": true
    },
    {
     "t": "$y = (x - 6)^2 - 1$",
     "fb": "This moves right $6$ and down $1$.",
     "ok": false,
     "y": "Swapped the two distances between the directions."
    }
   ],
   "sol": [
    {
     "p": "Track the vertex of $y = x^2$, which starts at $(0, 0)$."
    },
    {
     "f": "[[plot -4 6 -7 6 | fn (x-1)^2-6 | fd x^2 | pt 1,-6 se (1, −6)]]",
     "c": "The dashed graph is y = x²."
    },
    {
     "w": "The vertex goes to $(0 + 1, 0 - 6) = (1, -6)$",
     "r": "Move the vertex."
    },
    {
     "w": "$y = (x - 1)^2 - 6$",
     "r": "Put the new vertex into vertex form.",
     "rules": [
      [
       "Vertex form",
       "$y = a(x - h)^2 + k$, with vertex $(h, k)$",
       "$h = 1$ and $k = -6$"
      ]
     ],
     "y": "$(x - h)^2$ is never negative and is $0$ only at $x = h$, so the turning point is there."
    },
    {
     "k": "At $x = 2$ this gives $1 - 6 = -5$, one step right and one up from the vertex."
    }
   ],
   "marks": 1,
   "pages": [
    3
   ],
   "calc": false
  },
  {
   "id": "c5-a-s-m4",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "What is the axis of symmetry of $y = -5(x + 2)(x - 10)$?",
   "opts": [
    {
     "t": "$x = -5$",
     "fb": "$-5$ is the stretch factor.",
     "ok": false,
     "y": "Read the factor in front as the axis."
    },
    {
     "t": "$x = -4$",
     "fb": "The intercepts are $-2$ and $10$, not $2$ and $-10$.",
     "ok": false,
     "y": "Changed both signs of the intercepts."
    },
    {
     "t": "$x = 4$",
     "fb": "Halfway between $-2$ and $10$.",
     "ok": true
    },
    {
     "t": "$x = 6$",
     "fb": "This is half of the distance between the intercepts.",
     "ok": false,
     "y": "Took the distance between intercepts and halved it."
    }
   ],
   "sol": [
    {
     "p": "Read the two intercepts from the factors, then find the middle."
    },
    {
     "f": "[[plot -4 12 -40 210 | fn -5(x+2)(x-10) | va 4 | pt -2,0 nw −2 | pt 10,0 ne 10]]",
     "c": ""
    },
    {
     "w": "The intercepts are $-2$ and $10$",
     "r": "Set each factor equal to $0$.",
     "rules": [
      [
       "Intercept form",
       "$y = a(x - p)(x - q)$ has $x$-intercepts $p$ and $q$",
       "$p = -2$ and $q = 10$"
      ]
     ],
     "y": "Each factor is $0$ at one of these values, so the whole product is $0$ there."
    },
    {
     "w": "$x = \\dfrac{-2 + 10}{2} = 4$",
     "r": "Average the two.",
     "rules": [
      [
       "Symmetry of a parabola",
       "points at the same height are equally far from the axis, so the axis is $x = \\dfrac{p + q}{2}$",
       "$p = -2$ and $q = 10$"
      ]
     ],
     "y": "A parabola folds onto itself along its axis, so each point has a partner straight across."
    },
    {
     "k": "The middle $4$ is $6$ units from each intercept."
    }
   ],
   "marks": 1,
   "pages": [
    4
   ],
   "calc": false
  },
  {
   "id": "c5-a-s-m5",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "A student says that $y = -3x^2 + 6x + 1$ has its axis at $x = -1$. What went wrong?",
   "opts": [
    {
     "t": "They should use $c$",
     "fb": "The axis depends on $a$ and $b$ only.",
     "ok": false,
     "y": "Thought the constant affects where the axis is."
    },
    {
     "t": "They should divide by $a$ only",
     "fb": "The formula divides by $2a$.",
     "ok": false,
     "y": "Left the $2$ out of the bottom of the formula."
    },
    {
     "t": "They lost a minus sign: $-\\dfrac{6}{2(-3)} = 1$",
     "fb": "Two negatives make a positive.",
     "ok": true
    },
    {
     "t": "Nothing went wrong",
     "fb": "The heights at $x = 0$ and $x = 2$ are both $1$, so the axis is $x = 1$.",
     "ok": false,
     "y": "Accepted a sign that does not fit the heights at $x = 0$ and $x = 2$."
    }
   ],
   "sol": [
    {
     "p": "Recalculate the axis with care for the two negative signs."
    },
    {
     "f": "[[plot -2 4 -8 6 | fn -3x^2+6x+1 | va 1 | pt 1,4 ne (1, 4)]]",
     "c": ""
    },
    {
     "w": "$x = -\\dfrac{6}{2(-3)}$",
     "r": "Substitute $a = -3$ and $b = 6$.",
     "rules": [
      [
       "Axis of symmetry",
       "$x = -\\dfrac{b}{2a}$",
       "$a = -3$ and $b = 6$"
      ]
     ],
     "y": "The two roots in the quadratic formula sit equally far on each side of $x = -\\dfrac{b}{2a}$."
    },
    {
     "w": "$x = -\\dfrac{6}{-6} = 1$",
     "r": "Work out the bottom first."
    },
    {
     "k": "At $x = 0$ and $x = 2$ the value is $1$, so the axis is between them."
    }
   ],
   "marks": 1,
   "pages": [
    5
   ],
   "calc": false
  },
  {
   "id": "c5-a-s-m6",
   "type": "mcq",
   "kind": "Which model",
   "stem": "For $x = 1, 2, 3, 4$ the values of $y$ are $5, 10, 20, 40$. The best model is",
   "opts": [
    {
     "t": "exponential",
     "fb": "Each value is twice the one before.",
     "ok": true
    },
    {
     "t": "quadratic",
     "fb": "The second differences $5, 10$ are not constant.",
     "ok": false,
     "y": "Second differences that keep changing rule out a parabola."
    },
    {
     "t": "none of these",
     "fb": "There is a constant ratio.",
     "ok": false,
     "y": "The table doubles at each step, which is a very regular pattern."
    },
    {
     "t": "linear",
     "fb": "The differences $5, 10, 20$ are not constant.",
     "ok": false,
     "y": "A straight line needs equal differences."
    }
   ],
   "sol": [
    {
     "p": "Try ratios when the differences grow along with the values."
    },
    {
     "f": "[[plot 0 5 0 45 | dots 1,5 2,10 3,20 4,40]]",
     "c": "The curve climbs faster and faster."
    },
    {
     "w": "$\\dfrac{10}{5} = \\dfrac{20}{10} = \\dfrac{40}{20} = 2$",
     "r": "Check the ratios of the values.",
     "rules": [
      [
       "Exponential function",
       "$y = ab^x$, where $a$ is the value at $x = 0$ and $b$ is the multiplier",
       "the multiplier is $2$"
      ]
     ],
     "y": "Each step of $1$ in $x$ multiplies $y$ by $b$ once more, and $b^0 = 1$ leaves $a$ at the start."
    },
    {
     "k": "The formula $2.5 \\cdot 2^x$ gives $5$ at $x = 1$ and $40$ at $x = 4$."
    }
   ],
   "marks": 1,
   "pages": [
    6
   ],
   "calc": true
  },
  {
   "id": "c5-a-s-m7",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "Which function is even?",
   "opts": [
    {
     "t": "$g(x) = x^5 - 4x$",
     "fb": "That one is odd.",
     "ok": false,
     "y": "Chose an odd function."
    },
    {
     "t": "$h(x) = (x + 1)^2$",
     "fb": "Its graph is symmetric about $x = -1$.",
     "ok": false,
     "y": "Took symmetry about any line to mean even."
    },
    {
     "t": "$k(x) = x^2 + x$",
     "fb": "The odd term breaks it.",
     "ok": false,
     "y": "Looked only at the even term."
    },
    {
     "t": "$f(x) = x^6 - 2x^2 + 5$",
     "fb": "Every power is even.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "Substitute $-x$ and see which expression does not change."
    },
    {
     "w": "$f(-x) = x^6 - 2x^2 + 5 = f(x)$",
     "r": "Even powers remove the signs.",
     "rules": [
      [
       "Even function",
       "$f(-x) = f(x)$ for every $x$: the graph is symmetric in the $y$-axis",
       ""
      ]
     ],
     "y": "Opposite inputs give equal outputs, so every point has a mirror image across the $y$-axis."
    },
    {
     "f": "[[plot -3 3 -2 12 | fn x^6-2*x^2+5 | step 1 2]]",
     "c": "The graph is symmetric in the $y$-axis."
    },
    {
     "k": "The two outputs match, $f(1) = f(-1) = 4$, as even symmetry needs."
    }
   ],
   "marks": 1,
   "pages": [
    7
   ],
   "calc": false
  },
  {
   "id": "c5-a-s-m8",
   "type": "mcq",
   "kind": "First step",
   "stem": "A cubic graph has the zeros $-1$, $0$ and $4$. You want one more point between each pair of zeros. Which $x$-values can you use?",
   "opts": [
    {
     "t": "$x = 1$ and $x = 3$",
     "fb": "Both are in the same gap.",
     "ok": false,
     "y": "Left out the gap from $-1$ to $0$."
    },
    {
     "t": "$x = -0.5$ and $x = 2$",
     "fb": "One is between $-1$ and $0$, and the other is between $0$ and $4$.",
     "ok": true
    },
    {
     "t": "$x = -1$ and $x = 4$",
     "fb": "The height is $0$ at a zero.",
     "ok": false,
     "y": "Used the zeros themselves, which give no new point."
    },
    {
     "t": "$x = -2$ and $x = 5$",
     "fb": "These are outside the zeros.",
     "ok": false,
     "y": "Chose points at the ends of the graph, not in the gaps."
    }
   ],
   "sol": [
    {
     "p": "Put the zeros on a number line. There are two gaps, and each needs its own $x$-value."
    },
    {
     "f": "[[nl -3 6 | zeros: [-1,-1] U [0,0] U [4,4]]]",
     "c": "The gaps go from $-1$ to $0$ and from $0$ to $4$."
    },
    {
     "w": "$-1 < -0.5 < 0$ and $0 < 2 < 4$",
     "r": "Check that each value is inside a gap.",
     "rules": [
      [
       "Sign between zeros",
       "a polynomial can only change sign at a zero",
       "one test value for each gap"
      ]
     ],
     "y": "The graph has no breaks, so it cannot get from above the axis to below without meeting it."
    },
    {
     "k": "The height keeps one sign in each gap, so one point shows if the curve is above or below the axis."
    }
   ],
   "marks": 1,
   "pages": [
    8
   ],
   "calc": false
  },
  {
   "id": "c5-a-s-f1",
   "type": "frq",
   "level": "On-level",
   "title": "From a graph",
   "stem": "The graph shows $y = f(x)$.\n\n[[plot -8 8 -6 6 | grid | 0.5,2,-2.5]]",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Write the zeros, the axis of symmetry and the minimum value.",
     "sol": [
      {
       "p": "Read where the graph crosses the $x$-axis, then use symmetry and the lowest point."
      },
      {
       "w": "$x = -5$ and $x = 1$",
       "r": "Read the $x$-intercepts.",
       "m": "A1",
       "rules": [
        [
         "Zeros of a function",
         "the $x$-intercepts of $y = f(x)$ are the solutions of $f(x) = 0$",
         ""
        ]
       ],
       "y": "The height of the graph is the output, and it is $0$ exactly on the $x$-axis."
      },
      {
       "w": "$x = -2$",
       "r": "Average the two zeros.",
       "m": "A1",
       "rules": [
        [
         "Symmetry of a parabola",
         "points at the same height are equally far from the axis, so the axis is $x = \\dfrac{p + q}{2}$",
         "$p = -5$ and $q = 1$"
        ]
       ],
       "y": "A parabola folds onto itself along its axis, so each point has a partner straight across."
      },
      {
       "w": "$-4.5$",
       "r": "Read the height of the vertex, halfway between $-4$ and $-5$.",
       "m": "A1",
       "rules": [
        [
         "Vertex of a parabola",
         "opens upward: the vertex is the lowest point; opens downward: the highest",
         "it opens upward, so this is the least value"
        ]
       ],
       "y": "A parabola turns only once, and it turns at its vertex."
      },
      {
       "k": "The graph's formula $\\tfrac12 x^2 + 2x - \\tfrac52$ gives $2 - 4 - 2.5 = -4.5$ at $x = -2$."
      }
     ],
     "ans": "$-5$ and $1$; $x = -2$; $-4.5$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "For which values of $k$ does $f(x) = k$ have no solution?",
     "sol": [
      {
       "p": "A line $y = k$ misses the graph only when it lies under the lowest point."
      },
      {
       "w": "The least value of $f$ is $-4.5$",
       "r": "Compare the line $y = k$ with the vertex.",
       "m": "M1",
       "rules": [
        [
         "Vertex of a parabola",
         "opens upward: the vertex is the lowest point; opens downward: the highest",
         "the graph opens upward"
        ]
       ],
       "y": "A parabola turns only once, and it turns at its vertex."
      },
      {
       "w": "$k < -4.5$",
       "r": "At $k = -4.5$ there is still one solution.",
       "m": "A1"
      },
      {
       "f": "[[plot -8 8 -6 6 | grid | 0.5,2,-2.5 | pt -5,0 sw (−5, 0) | pt 1,0 se (1, 0) | pt -2,-4.5 s (−2, −4.5)]]",
       "c": ""
      },
      {
       "k": "For instance $k = -5$ lies under the whole curve, while $k = -4$ cuts it twice."
      }
     ],
     "ans": "$k < -4.5$"
    }
   ],
   "marks": 5,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "c5-a-s-f2",
   "type": "frq",
   "level": "Basic",
   "title": "Graph a parabola",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Graph $y = \\dfrac12 x^2$ and compare it with $y = x^2$.",
     "sol": [
      {
       "p": "Use even inputs, so that halving their squares gives whole numbers."
      },
      {
       "w": "Points $(0, 0)$, $(\\pm 2, 2)$, $(\\pm 4, 8)$",
       "r": "Make a table of values.",
       "m": "M1"
      },
      {
       "w": "[[plot -5 5 -1 10 | 0.5,0,0 | 1,0,0 | pt 4,8 e (4, 8) | pt -4,8 w (−4, 8)]]",
       "r": "Draw a smooth curve through the points. The dashed curve is y = x².",
       "m": "A1"
      },
      {
       "w": "It is wider than $y = x^2$, with the same vertex and direction",
       "r": "Compare the two curves.",
       "m": "A1",
       "rules": [
        [
         "Stretching a graph",
         "$y = a\\,f(x)$: $|a| > 1$ stretches it, $0 < |a| < 1$ flattens it",
         "the $\\dfrac12$ halves every height"
        ]
       ],
       "y": "Every height is multiplied by $a$ while the inputs stay where they are."
      },
      {
       "k": "At $x = 4$ the old curve would be at $16$, double the new height of $8$."
      }
     ],
     "ans": "Wider than $y = x^2$"
    }
   ],
   "marks": 3,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "c5-a-s-f3",
   "type": "frq",
   "level": "On-level",
   "title": "Describe and graph",
   "stem": "Let $y = 2(x + 3)^2 - 5$.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Describe the transformations from $y = x^2$.",
     "sol": [
      {
       "p": "Compare $y = 2(x + 3)^2 - 5$ with $y = a(x - h)^2 + k$, one number at a time."
      },
      {
       "w": "Vertical stretch by a factor of $2$",
       "r": "Read the factor in front.",
       "m": "A1",
       "rules": [
        [
         "Stretching a graph",
         "$y = a\\,f(x)$: $|a| > 1$ stretches it, $0 < |a| < 1$ flattens it",
         "$a = 2$"
        ]
       ],
       "y": "Every height is multiplied by $a$ while the inputs stay where they are."
      },
      {
       "w": "Shift left $3$",
       "r": "Read the number inside the bracket.",
       "m": "A1"
      },
      {
       "w": "Shift down $5$",
       "r": "Read the number added outside.",
       "m": "A1",
       "rules": [
        [
         "Shifting a graph",
         "$f(x) + k$ moves it up $k$, and $f(x - h)$ moves it right $h$",
         "$h = -3$ and $k = -5$"
        ]
       ],
       "y": "Adding outside changes each output; taking from $x$ makes the same output happen later."
      },
      {
       "k": "The point $(1, 1)$ on $y = x^2$ moves to $(-2, -3)$, which the equation gives."
      }
     ],
     "ans": "Stretch vertically by $2$, shift left $3$ and down $5$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Draw the graph.",
     "sol": [
      {
       "p": "Start from the vertex, then step out, doubling each height change."
      },
      {
       "w": "Vertex $(-3, -5)$",
       "r": "Plot the turning point.",
       "m": "A1",
       "rules": [
        [
         "Vertex form",
         "$y = a(x - h)^2 + k$, with vertex $(h, k)$",
         "$h = -3$ and $k = -5$"
        ]
       ],
       "y": "$(x - h)^2$ is never negative and is $0$ only at $x = h$, so the turning point is there."
      },
      {
       "w": "$(-2, -3)$, $(-4, -3)$, $(-1, 3)$ and $(-5, 3)$",
       "r": "Go $1$ across and $2$ up, then $2$ across and $8$ up.",
       "m": "M1"
      },
      {
       "w": "[[plot -7 2 -6 6 | grid | fn 2(x+3)^2-5 | pt -3,-5 se (−3, −5) | pt -1,3 e (−1, 3) | pt -5,3 w (−5, 3)]]",
       "r": "Join the points with a smooth curve.",
       "m": "A1"
      },
      {
       "k": "A quick substitution of $-1$ returns $3$, the plotted height."
      }
     ],
     "ans": "Vertex $(-3, -5)$, through $(-1, 3)$ and $(-5, 3)$"
    }
   ],
   "marks": 6,
   "pages": [
    3
   ],
   "calc": false
  },
  {
   "id": "c5-a-s-f4",
   "type": "frq",
   "level": "On-level",
   "title": "Roots and a point",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "A parabola has the roots $x = -3$ and $x = 1$ and passes through $(2, 10)$. Find its equation in intercept form.",
     "sol": [
      {
       "p": "Roots give the factors, and one point gives the number in front."
      },
      {
       "w": "$y = a(x + 3)(x - 1)$",
       "r": "Let $a$ be the number in front, with roots $-3$ and $1$.",
       "m": "M1",
       "rules": [
        [
         "Intercept form",
         "$y = a(x - p)(x - q)$ has $x$-intercepts $p$ and $q$",
         "$p = -3$ and $q = 1$"
        ]
       ],
       "y": "Each factor is $0$ at one of these values, so the whole product is $0$ there."
      },
      {
       "w": "$10 = a(2 + 3)(2 - 1)$, so $5a = 10$ and $a = 2$",
       "r": "Substitute $(2, 10)$ and solve.",
       "m": "A1",
       "rules": [
        [
         "Substitution",
         "if two expressions are equal, one can replace the other",
         "the point gives $x = 2$ and $y = 10$"
        ]
       ],
       "y": "Equal things have the same value, so swapping them changes nothing."
      },
      {
       "w": "$y = 2(x + 3)(x - 1)$",
       "r": "Write the equation.",
       "m": "A1"
      },
      {
       "k": "At $x = 1$ the product is $0$, as a root must give."
      }
     ],
     "ans": "$y = 2(x + 3)(x - 1)$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find its vertex.",
     "sol": [
      {
       "p": "The axis is halfway between the roots, and the vertex lies on it."
      },
      {
       "w": "$x = \\dfrac{-3 + 1}{2} = -1$",
       "r": "Average the roots.",
       "m": "M1",
       "rules": [
        [
         "Symmetry of a parabola",
         "points at the same height are equally far from the axis, so the axis is $x = \\dfrac{p + q}{2}$",
         "$p = -3$ and $q = 1$"
        ]
       ],
       "y": "A parabola folds onto itself along its axis, so each point has a partner straight across."
      },
      {
       "w": "$y = 2(2)(-2) = -8$, so $(-1, -8)$",
       "r": "Put $x = -1$ into the equation.",
       "m": "A1"
      },
      {
       "f": "[[plot -5 4 -10 13 | fn 2(x+3)(x-1) | pt -3,0 sw (−3, 0) | pt 1,0 se (1, 0) | pt 2,10 w (2, 10) | pt -1,-8 s (−1, −8)]]",
       "c": ""
      },
      {
       "k": "Expanded, $2x^2 + 4x - 6$ has the axis $-\\tfrac{4}{4} = -1$."
      }
     ],
     "ans": "$(-1, -8)$"
    }
   ],
   "marks": 5,
   "pages": [
    4
   ],
   "calc": false
  },
  {
   "id": "c5-a-s-f5",
   "type": "frq",
   "level": "On-level",
   "title": "Standard form",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 5,
     "text": "Find the axis, the vertex, the $y$-intercept and its reflection for $y = x^2 - 6x + 4$. Then draw the graph.",
     "sol": [
      {
       "p": "Standard form gives the axis, and the other points follow from it."
      },
      {
       "w": "$x = -\\dfrac{-6}{2(1)} = 3$",
       "r": "Find the axis.",
       "m": "M1",
       "rules": [
        [
         "Axis of symmetry",
         "$x = -\\dfrac{b}{2a}$",
         "$a = 1$ and $b = -6$"
        ]
       ],
       "y": "The two roots in the quadratic formula sit equally far on each side of $x = -\\dfrac{b}{2a}$."
      },
      {
       "w": "$y = 3^2 - 6(3) + 4 = -5$",
       "r": "Find the height of the vertex.",
       "m": "M1"
      },
      {
       "w": "Vertex $(3, -5)$",
       "r": "Write both coordinates.",
       "m": "A1"
      },
      {
       "w": "$(0, 4)$ and $(6, 4)$",
       "r": "Use the constant, then reflect across $x = 3$.",
       "m": "A1",
       "rules": [
        [
         "Symmetry of a parabola",
         "points at the same height are equally far from the axis, so the axis is $x = \\dfrac{p + q}{2}$",
         "the axis is $x = 3$"
        ]
       ],
       "y": "A parabola folds onto itself along its axis, so each point has a partner straight across."
      },
      {
       "w": "[[plot -2 8 -6 7 | grid | fn x^2-6x+4 | va 3 | pt 3,-5 se (3, −5) | pt 0,4 w (0, 4) | pt 6,4 e (6, 4)]]",
       "r": "Draw a smooth curve through the points.",
       "m": "A1"
      },
      {
       "k": "The reflected point is on the curve: $36 - 36 + 4$ comes back to the $y$-intercept height $4$."
      }
     ],
     "ans": "$x = 3$; $(3, -5)$; $(0, 4)$; $(6, 4)$"
    }
   ],
   "marks": 5,
   "pages": [
    5
   ],
   "calc": false
  },
  {
   "id": "c5-a-s-f6",
   "type": "frq",
   "level": "On-level",
   "title": "Spot the model",
   "stem": "| $x$ ¦ 1 ¦ 2 ¦ 3 ¦ 4\n| $y$ ¦ 3 ¦ 12 ¦ 27 ¦ 48",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Is the function linear, exponential or quadratic? Explain.",
     "sol": [
      {
       "p": "Subtract neighbors twice and see which row stays fixed."
      },
      {
       "w": "Differences $9, 15, 21$, second differences $6, 6$",
       "r": "Take differences twice.",
       "m": "M1"
      },
      {
       "w": "Quadratic, because the second differences are constant",
       "r": "Name the model.",
       "m": "R1",
       "rules": [
        [
         "Second differences",
         "for equal steps in $x$, constant second differences mean a quadratic",
         "they stay at $6$"
        ]
       ],
       "y": "In $ax^2 + bx + c$ with steps of $1$, each change is $2a$ more than the one before."
      },
      {
       "k": "The ratios are $4$, $2.25$ and about $1.8$, so they are unequal and the table is not exponential."
      }
     ],
     "ans": "Quadratic"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "Write its equation.",
     "sol": [
      {
       "p": "One column fixes the multiplier in $y = ax^2$, and another tests it."
      },
      {
       "w": "$y = 3x^2$",
       "r": "Check $3 = a(1)^2$ gives $a = 3$.",
       "m": "A1"
      },
      {
       "k": "The last column fits too, since $3 \\times 4^2 = 48$."
      }
     ],
     "ans": "$y = 3x^2$"
    }
   ],
   "marks": 3,
   "pages": [
    6
   ],
   "calc": true
  },
  {
   "id": "c5-a-s-f7",
   "type": "frq",
   "level": "On-level",
   "title": "Symmetry",
   "stem": "$f(x) = 5x^3 - x$ and $g(x) = \\dfrac{x^2}{x^4 + 1}$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Decide whether $f$ is even, odd or neither.",
     "sol": [
      {
       "p": "Work out $f(-x)$ and compare."
      },
      {
       "w": "$f(-x) = -5x^3 + x = -f(x)$",
       "r": "Replace $x$ by $-x$.",
       "m": "M1",
       "rules": [
        [
         "Sign of a power",
         "an even power of a negative number is positive, an odd power is negative",
         ""
        ]
       ],
       "y": "The minus signs cancel in pairs, and an odd number of them leaves one over."
      },
      {
       "w": "$f$ is odd",
       "r": "Name the property.",
       "m": "A1",
       "rules": [
        [
         "Odd function",
         "$f(-x) = -f(x)$ for every $x$: the graph has half-turn symmetry about the origin",
         ""
        ]
       ],
       "y": "Opposite inputs give opposite outputs, so every point $(x, y)$ has the partner $(-x, -y)$."
      },
      {
       "f": "[[plot -2 2 -6 6 | fn 5*x^3-x | step 1 2]]",
       "c": "Half a turn about the origin gives the same graph."
      },
      {
       "k": "Symmetry holds at one pair: $f(1) = 4$ and $f(-1) = -4$."
      }
     ],
     "ans": "Odd"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Decide whether $g$ is even, odd or neither.",
     "sol": [
      {
       "p": "Both powers in $g$ are even, so test with $-x$."
      },
      {
       "w": "$g(-x) = \\dfrac{(-x)^2}{(-x)^4 + 1} = g(x)$",
       "r": "Replace $x$ by $-x$.",
       "m": "M1",
       "rules": [
        [
         "Sign of a power",
         "an even power of a negative number is positive, an odd power is negative",
         ""
        ]
       ],
       "y": "The minus signs cancel in pairs, and an odd number of them leaves one over."
      },
      {
       "w": "$g$ is even",
       "r": "Name the property.",
       "m": "A1",
       "rules": [
        [
         "Even function",
         "$f(-x) = f(x)$ for every $x$: the graph is symmetric in the $y$-axis",
         ""
        ]
       ],
       "y": "Opposite inputs give equal outputs, so every point has a mirror image across the $y$-axis."
      },
      {
       "f": "[[plot -4 4 -0.2 0.8 | fn x^2/(x^4+1) | step 1 0.2]]",
       "c": "The graph is symmetric in the $y$-axis."
      },
      {
       "k": "Equal values at $2$ and $-2$, both $\\tfrac4{17}$, fit even symmetry."
      }
     ],
     "ans": "Even"
    }
   ],
   "marks": 4,
   "pages": [
    7
   ],
   "calc": false
  },
  {
   "id": "c5-a-s-f8",
   "type": "frq",
   "level": "On-level",
   "title": "Falling cubic",
   "stem": "Let $f(x) = -x^3 - x^2 + 2x$.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find the zeros of $f$.",
     "sol": [
      {
       "p": "Take out $-x$, so that the trinomial left in the bracket starts with a positive $x^2$."
      },
      {
       "w": "$-x(x^2 + x - 2) = 0$",
       "r": "Take out the common factor $-x$.",
       "m": "M1",
       "rules": [
        [
         "Greatest common factor",
         "the greatest number, with the lowest power of each variable, that divides every term",
         "$-x$ divides every term"
        ]
       ],
       "y": "A higher power would not fit into the term that has the lowest one."
      },
      {
       "w": "$-x(x + 2)(x - 1) = 0$",
       "r": "Find two numbers with product $-2$ and sum $1$.",
       "m": "M1",
       "rules": [
        [
         "Factoring a trinomial",
         "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
         "$b = 1$, $c = -2$"
        ]
       ],
       "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
      },
      {
       "w": "$x = -2, \\; 0, \\; 1$",
       "r": "Set each factor equal to $0$.",
       "m": "A1",
       "rules": [
        [
         "Zero product property",
         "if $pq = 0$, then $p = 0$ or $q = 0$",
         "three factors, so three zeros"
        ]
       ],
       "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
      },
      {
       "k": "$f(-2) = 8 - 4 - 4 = 0$ and $f(1) = -1 - 1 + 2 = 0$."
      }
     ],
     "ans": "$x = -2, \\; 0, \\; 1$"
    },
    {
     "label": "b",
     "marks": 4,
     "text": "Find a point between each pair of zeros, then sketch the graph.",
     "sol": [
      {
       "p": "Use one $x$-value in each gap to see where the curve is above or below the axis."
      },
      {
       "w": "$f(-1) = 1 - 1 - 2 = -2$",
       "r": "Choose $x = -1$, between $-2$ and $0$.",
       "m": "A1"
      },
      {
       "w": "$f(0.5) = -0.125 - 0.25 + 1 = 0.625$",
       "r": "Choose $x = 0.5$, between $0$ and $1$.",
       "m": "A1",
       "rules": [
        [
         "Sign between zeros",
         "a polynomial can only change sign at a zero",
         "below the axis, then above it"
        ]
       ],
       "y": "The graph has no breaks, so it cannot get from above the axis to below without meeting it."
      },
      {
       "w": "Up on the left, down on the right",
       "r": "The coefficient of $x^3$ is negative.",
       "m": "M1",
       "rules": [
        [
         "End behavior",
         "even degree: both ends go the same way. Odd degree: opposite ways",
         "degree $3$, coefficient $-1$"
        ]
       ],
       "y": "An even power of a negative number is positive and an odd power is negative. The leading coefficient then keeps or flips the sign."
      },
      {
       "w": "[[plot -4 3 -6 6 | grid | fn -x^3-x^2+2x | pt -2,0 sw −2 | pt 0,0 nw 0 | pt 1,0 ne 1 | pt -1,-2 s (−1, −2)]]",
       "r": "Join the points with one smooth curve.",
       "m": "A1"
      },
      {
       "k": "At $x = 2$ the height is $-8 - 4 + 4 = -8$, so the right end goes down."
      }
     ],
     "ans": "A cubic through $(-2, 0)$, $(-1, -2)$, $(0, 0)$, $(0.5, 0.625)$ and $(1, 0)$"
    }
   ],
   "marks": 7,
   "pages": [
    8
   ],
   "calc": false
  },
  {
   "id": "c5-a-s-f9",
   "type": "frq",
   "level": "Multistage",
   "title": "One parabola, all its forms",
   "stem": "Let $f(x) = -x^2 - 2x + 8$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the zeros.",
     "sol": [
      {
       "p": "Take out the minus sign so the factoring is easier."
      },
      {
       "w": "$-(x^2 + 2x - 8) = -(x + 4)(x - 2)$",
       "r": "Take out $-1$, then factor.",
       "m": "M1",
       "rules": [
        [
         "Factoring a trinomial",
         "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
         "$p = 4$ and $q = -2$"
        ]
       ],
       "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
      },
      {
       "w": "$x = -4$ and $x = 2$",
       "r": "Set each factor equal to $0$.",
       "m": "A1",
       "rules": [
        [
         "Zero product property",
         "if $pq = 0$, then $p = 0$ or $q = 0$",
         "$p = x + 4$ and $q = x - 2$"
        ]
       ],
       "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
      },
      {
       "k": "Substituting the positive zero, $-4 - 4 + 8$ leaves nothing."
      }
     ],
     "ans": "$x = -4$ and $x = 2$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Write $f(x)$ in vertex form.",
     "sol": [
      {
       "p": "Complete the square with the $-1$ taken out of the $x$ terms."
      },
      {
       "w": "$-(x^2 + 2x + 1 - 1) + 8$",
       "r": "Take $-1$ out of the first two terms, then add and subtract $1$.",
       "m": "M1",
       "rules": [
        [
         "Completing the square",
         "$x^2 + bx + \\left(\\dfrac{b}{2}\\right)^2 = \\left(x + \\dfrac{b}{2}\\right)^2$",
         "$b = 2$"
        ]
       ],
       "y": "A square of side $x + \\tfrac b2$ is made of $x^2$, two strips of $\\tfrac b2$ by $x$, and a corner square of side $\\tfrac b2$."
      },
      {
       "w": "$-(x + 1)^2 + 1 + 8$",
       "r": "Multiply the $-1$ inside by $-1$.",
       "m": "A1",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "with $-1$ outside"
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "w": "$-(x + 1)^2 + 9$",
       "r": "Combine the numbers.",
       "m": "A1"
      },
      {
       "k": "The middle of the zeros $-4$ and $2$ is $-1$, the axis seen here."
      }
     ],
     "ans": "$f(x) = -(x + 1)^2 + 9$"
    },
    {
     "label": "c",
     "marks": 3,
     "text": "Draw the graph, with the intercepts and the vertex.",
     "sol": [
      {
       "p": "Three kinds of points make a good sketch: the top, and where the graph meets each axis."
      },
      {
       "w": "Vertex $(-1, 9)$ and $y$-intercept $(0, 8)$",
       "r": "Read them from vertex form and standard form.",
       "m": "A1",
       "rules": [
        [
         "Vertex form",
         "$y = a(x - h)^2 + k$, with vertex $(h, k)$",
         "$h = -1$ and $k = 9$"
        ]
       ],
       "y": "$(x - h)^2$ is never negative and is $0$ only at $x = h$, so the turning point is there."
      },
      {
       "w": "$x$-intercepts $(-4, 0)$ and $(2, 0)$",
       "r": "Use part (a).",
       "m": "A1"
      },
      {
       "w": "[[plot -6 4 -4 11 | grid | fn -x^2-2x+8 | va -1 | pt -1,9 nw (−1, 9) | pt -4,0 nw (−4, 0) | pt 2,0 ne (2, 0) | pt 0,8 ne (0, 8)]]",
       "r": "Draw a smooth curve that opens downward.",
       "m": "A1"
      },
      {
       "k": "The points $(0, 8)$ and $(-2, 8)$ mirror each other across $x = -1$."
      }
     ],
     "ans": "Vertex $(-1, 9)$, intercepts $(-4, 0)$, $(2, 0)$ and $(0, 8)$"
    },
    {
     "label": "d",
     "marks": 2,
     "text": "The graph is moved so that its vertex is at $(0, 0)$. Describe the move.",
     "sol": [
      {
       "p": "Compare the old vertex with the new one."
      },
      {
       "w": "From $(-1, 9)$ to $(0, 0)$",
       "r": "Compare the two vertices.",
       "m": "M1"
      },
      {
       "w": "Move right $1$ and down $9$",
       "r": "Read the change in each coordinate.",
       "m": "A1",
       "rules": [
        [
         "Shifting a graph",
         "$f(x) + k$ moves it up $k$, and $f(x - h)$ moves it right $h$",
         "right $1$ and down $9$"
        ]
       ],
       "y": "Adding outside changes each output; taking from $x$ makes the same output happen later."
      },
      {
       "k": "The moved equation is $y = -x^2$, whose vertex is at the origin."
      }
     ],
     "ans": "Right $1$ and down $9$"
    }
   ],
   "marks": 10,
   "pages": [
    3,
    4,
    5
   ],
   "calc": false
  }
 ],
 "setb": [
  {
   "id": "c5-b-s-m1",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "A parabola opens downward and its vertex is $(2, 4)$. The function is $f$. How many solutions does $f(x) = -1$ have?",
   "hint": "sketch",
   "opts": [
    {
     "t": "One",
     "fb": "Only the height of the vertex is reached once.",
     "ok": false,
     "y": "Mixed this up with $f(x) = 4$, where the line touches the top."
    },
    {
     "t": "It cannot be found without the equation",
     "fb": "Draw a sketch with the vertex and the direction.",
     "ok": false,
     "y": "The number of crossings depends only on the vertex and the direction, and both are given."
    },
    {
     "t": "None",
     "fb": "Compare $-1$ with the greatest value of $f$.",
     "ok": false,
     "y": "Reasoned that the output is negative, but the graph goes down forever on both sides."
    },
    {
     "t": "Two",
     "fb": "The line $y = -1$ is below the highest point, so it cuts both sides.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "Picture the graph and a horizontal line at height $-1$. Count how often they meet."
    },
    {
     "f": "[[plot -4 8 -6 6 | fn -0.5*(x-2)^2+4 | dash 0,-1 | pt 2,4 n (2, 4)]]",
     "c": "An example: the dashed line is y = −1."
    },
    {
     "w": "$-1 < 4$, so there are two solutions",
     "r": "Compare the height of the line with the highest point.",
     "rules": [
      [
       "Vertex of a parabola",
       "opens upward: the vertex is the lowest point; opens downward: the highest",
       "it opens downward, so $4$ is the greatest value"
      ]
     ],
     "y": "A parabola turns only once, and it turns at its vertex."
    },
    {
     "k": "At height $4$ there is one point, above it there are none, and below it there are always two."
    }
   ],
   "marks": 1,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "c5-b-s-m2",
   "type": "mcq",
   "kind": "Match the graph",
   "stem": "Which equation matches the graph?\n\n[[plot -4 4 -1 10 | 4,0,0 | pt 1,4 e (1, 4)]]",
   "opts": [
    {
     "t": "$y = \\dfrac14 x^2$",
     "fb": "That passes through $(1, \\frac14)$.",
     "ok": false,
     "y": "Divided the wrong way round: the multiplier is $4 \\div 1$, not $1 \\div 4$."
    },
    {
     "t": "$y = x^2 + 4$",
     "fb": "That has its vertex at $(0, 4)$.",
     "ok": false,
     "y": "Passes through $(0, 4)$, but the curve shown goes through the origin."
    },
    {
     "t": "$y = 4x^2$",
     "fb": "$4 = a(1)^2$ gives $a = 4$.",
     "ok": true
    },
    {
     "t": "$y = -4x^2$",
     "fb": "That opens downward.",
     "ok": false,
     "y": "Would hang below the axis, while the curve shown rises."
    }
   ],
   "sol": [
    {
     "p": "The vertex is at the origin, so only the number on $x^2$ is in question. Test the marked point."
    },
    {
     "w": "Through $(1, 4)$: the number on $x^2$ is $4 \\div 1^2 = 4$",
     "r": "Put the point into the equation."
    },
    {
     "k": "The left branch agrees, since $x = -1$ also gives $4$."
    }
   ],
   "marks": 1,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "c5-b-s-m3",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "The graph of $y = (x - 2)^2 + 1$ is moved left $5$. What is the new equation?",
   "opts": [
    {
     "t": "$y = (x + 3)^2 + 1$",
     "fb": "The vertex goes from $(2, 1)$ to $(-3, 1)$.",
     "ok": true
    },
    {
     "t": "$y = (x - 7)^2 + 1$",
     "fb": "Where is the vertex of this graph?",
     "ok": false,
     "y": "This moves the graph right $5$. Inside the bracket the sign works the opposite way."
    },
    {
     "t": "$y = (x + 5)^2 + 1$",
     "fb": "The graph did not start at $x = 0$.",
     "ok": false,
     "y": "Moved $y = x^2 + 1$ instead of the graph that was given."
    },
    {
     "t": "$y = (x - 2)^2 - 4$",
     "fb": "Which way does a change outside the bracket move the graph?",
     "ok": false,
     "y": "Took $5$ from the height, which moves the graph down."
    }
   ],
   "sol": [
    {
     "p": "Follow one point, the vertex. Move it, then write the equation again from its new place."
    },
    {
     "f": "[[plot -7 6 -1 10 | grid | fd (x-2)^2+1 | fn (x+3)^2+1 | pt 2,1 e (2, 1) | pt -3,1 w (−3, 1)]]",
     "c": "The dashed graph moves $5$ to the left."
    },
    {
     "w": "$(2, 1)$ moves to $(-3, 1)$",
     "r": "Take $5$ from the $x$-coordinate of the vertex.",
     "rules": [
      [
       "Translation rule",
       "$(x, y) \\to (x + a, y + b)$, where $a$ is the move across and $b$ the move up",
       "$a = -5$, $b = 0$"
      ]
     ],
     "y": "Every point moves $a$ units across and $b$ units up, so the shape, the size and the way it faces all stay the same."
    },
    {
     "w": "$y = (x + 3)^2 + 1$",
     "r": "Write the equation with the new vertex.",
     "rules": [
      [
       "Vertex form",
       "$y = a(x - h)^2 + k$, with vertex $(h, k)$",
       "$h = -3$, $k = 1$"
      ]
     ],
     "y": "$(x - h)^2$ is never negative and is $0$ only at $x = h$, so the turning point is there."
    },
    {
     "k": "The point $(0, 5)$ of the first graph should land on $(-5, 5)$, and $(-5 + 3)^2 + 1 = 5$."
    }
   ],
   "marks": 1,
   "pages": [
    3
   ],
   "calc": false
  },
  {
   "id": "c5-b-s-m4",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "A parabola has the axis of symmetry $x = 3$, and one of its zeros is $-4$. Which equation could it have?",
   "hint": "sketch",
   "opts": [
    {
     "t": "$y = 2(x + 4)(x - 3)$",
     "fb": "Find the number halfway between the zeros.",
     "ok": false,
     "y": "Used the axis as the second zero."
    },
    {
     "t": "$y = 2(x + 4)(x - 10)$",
     "fb": "$-4$ and $10$ are both $7$ units from $3$.",
     "ok": true
    },
    {
     "t": "$y = 2(x + 4)(x - 4)$",
     "fb": "Find the number halfway between the zeros.",
     "ok": false,
     "y": "Used the opposite number as the second zero, which works only when the axis is $x = 0$."
    },
    {
     "t": "$y = 2(x - 4)(x - 2)$",
     "fb": "Which value of $x$ makes the first bracket $0$?",
     "ok": false,
     "y": "The axis is right, but the zero here is $4$, not $-4$."
    }
   ],
   "sol": [
    {
     "p": "The axis is halfway between the zeros, so the second zero is as far to the right of $3$ as $-4$ is to the left."
    },
    {
     "f": "[[plot -6 13 -11 6 | fn 0.2(x+4)(x-10) | va 3 | pt -4,0 ne −4 | pt 10,0 nw ? | arr 3,1.5 -4,1.5 | arr 3,1.5 10,1.5]]",
     "c": "The two zeros are the same distance from the axis of symmetry."
    },
    {
     "w": "$3 - (-4) = 7$, so the other zero is $3 + 7 = 10$",
     "r": "Measure the distance to the axis and repeat it on the other side.",
     "rules": [
      [
       "Symmetry of a parabola",
       "points at the same height are equally far from the axis, so the axis is $x = \\dfrac{p + q}{2}$",
       "$p = -4$, $q = 10$"
      ]
     ],
     "y": "A parabola folds onto itself along its axis, so each point has a partner straight across."
    },
    {
     "w": "$y = 2(x + 4)(x - 10)$",
     "r": "Write a factor for each zero.",
     "rules": [
      [
       "Intercept form",
       "$y = a(x - p)(x - q)$ has $x$-intercepts $p$ and $q$",
       "$p = -4$, $q = 10$"
      ]
     ],
     "y": "Each factor is $0$ at one of these values, so the whole product is $0$ there."
    },
    {
     "k": "The axis is $7$ units from each of the two points, $-4$ and $10$."
    }
   ],
   "marks": 1,
   "pages": [
    4
   ],
   "calc": false
  },
  {
   "id": "c5-b-s-m5",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "Which parabola has the axis of symmetry $x = -2$?",
   "opts": [
    {
     "t": "$y = 3x^2 - 12x - 1$",
     "fb": "Watch the minus sign in the formula.",
     "ok": false,
     "y": "Its axis is $x = 2$. A positive $b$ and a positive $a$ put the axis on the left."
    },
    {
     "t": "$y = 3x^2 - 2$",
     "fb": "What is $b$ here?",
     "ok": false,
     "y": "The $-2$ only moves the graph down. Without an $x$-term the axis is $x = 0$."
    },
    {
     "t": "$y = 3x^2 + 12x - 1$",
     "fb": "$-\\dfrac{12}{2(3)} = -2$.",
     "ok": true
    },
    {
     "t": "$y = 3x^2 + 6x - 1$",
     "fb": "Divide by $2a$, not by $a$.",
     "ok": false,
     "y": "Its axis is $x = -1$. The $2$ in the formula was left out."
    }
   ],
   "sol": [
    {
     "p": "All the options have $a = 3$. Use the formula backwards to find which $b$ is needed."
    },
    {
     "w": "$-\\dfrac{b}{2(3)} = -2$, so $b = 12$",
     "r": "Set the axis equal to $-2$ and multiply both sides by $-6$.",
     "rules": [
      [
       "Axis of symmetry",
       "$x = -\\dfrac{b}{2a}$",
       "$a = 3$, axis $x = -2$"
      ]
     ],
     "y": "The two roots in the quadratic formula sit equally far on each side of $x = -\\dfrac{b}{2a}$."
    },
    {
     "f": "[[plot -6 2 -14 8 | grid | fn 3*x^2+12*x | vd -2 | pt -2,-12 e (−2, −12)]]",
     "c": "The dashed line $x = -2$ cuts this graph in half."
    },
    {
     "k": "For $3x^2 + 12x - 1$ the inputs $0$ and $-4$ give the same height, $-1$, and $-2$ is halfway."
    }
   ],
   "marks": 1,
   "pages": [
    5
   ],
   "calc": false
  },
  {
   "id": "c5-b-s-m6",
   "type": "mcq",
   "kind": "Linear situation",
   "stem": "Which situation is modeled by a linear function?",
   "opts": [
    {
     "t": "savings that double each year",
     "fb": "That has a constant ratio, so it is exponential.",
     "ok": false,
     "y": "Doubling multiplies the amount, so the yearly increase keeps getting bigger."
    },
    {
     "t": "the area of a square as its side grows",
     "fb": "The area is $s^2$, which is quadratic.",
     "ok": false,
     "y": "Each extra unit of side adds a larger strip than the one before."
    },
    {
     "t": "a taxi fare with a fixed fee and a price for each kilometer",
     "fb": "It rises by the same amount each kilometer.",
     "ok": true
    },
    {
     "t": "the height of a ball thrown into the air",
     "fb": "It rises and then falls.",
     "ok": false,
     "y": "A ball's height goes up and then comes down, so no single slope fits."
    }
   ],
   "sol": [
    {
     "p": "A linear model has the same change for every equal step."
    },
    {
     "f": "[[plot 0 8 0 60 | line 6,10 | xl distance (km) | yl fare]]",
     "c": "Equal steps in distance give equal steps in fare."
    },
    {
     "w": "A constant amount of change gives a linear function",
     "r": "Look at how the value changes.",
     "rules": [
      [
       "Linear function",
       "equal steps in $x$ give equal changes in $y$, so $y = mx + b$",
       "equal steps in distance give equal changes in the fare"
      ]
     ],
     "y": "Each step of $1$ across adds the same $m$, which keeps every point on one straight line."
    },
    {
     "k": "Going from $2$ to $3$ km costs the same extra as going from $20$ to $21$ km."
    }
   ],
   "marks": 1,
   "pages": [
    6
   ],
   "calc": true
  },
  {
   "id": "c5-b-s-m7",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "An odd function $f$ has $f(5) = -3$. Which point is on its graph?",
   "opts": [
    {
     "t": "$(-5, -3)$",
     "fb": "That is an even function.",
     "ok": false,
     "y": "Used even symmetry."
    },
    {
     "t": "$(-5, 3)$",
     "fb": "An odd function turns both signs.",
     "ok": true
    },
    {
     "t": "$(5, 3)$",
     "fb": "Only the output was changed.",
     "ok": false,
     "y": "Changed one coordinate only."
    },
    {
     "t": "$(3, -5)$",
     "fb": "The coordinates are swapped.",
     "ok": false,
     "y": "Swapped input and output."
    }
   ],
   "sol": [
    {
     "p": "Apply the odd property to the given point."
    },
    {
     "f": "[[plot -7 7 -5 5 | pt 5,-3 e (5, −3) | pt -5,3 w (−5, ?) | arr 4.7,-2.82 -4.7,2.82]]",
     "c": "An odd function is unchanged by half a turn about the origin."
    },
    {
     "w": "$f(-5) = -f(5) = 3$",
     "r": "Use $f(-x) = -f(x)$.",
     "rules": [
      [
       "Odd function",
       "$f(-x) = -f(x)$ for every $x$: the graph has half-turn symmetry about the origin",
       ""
      ]
     ],
     "y": "Opposite inputs give opposite outputs, so every point $(x, y)$ has the partner $(-x, -y)$."
    },
    {
     "k": "The half turn sends $(5, -3)$ to $(-5, 3)$."
    }
   ],
   "marks": 1,
   "pages": [
    7
   ],
   "calc": false
  },
  {
   "id": "c5-b-s-m8",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "Which function has this graph?\n\n[[plot -4 6 -6 8 | grid | fn -x*(x+1)*(x-3) | step 1 2]]",
   "opts": [
    {
     "t": "$y = -x(x - 1)(x + 3)$",
     "fb": "Its zeros are $1$, $0$ and $-3$.",
     "ok": false,
     "y": "Copied the signs of the zeros into the brackets."
    },
    {
     "t": "$y = -(x + 1)(x - 3)$",
     "fb": "This is a parabola with two zeros.",
     "ok": false,
     "y": "Left out the factor $x$ for the zero at $0$."
    },
    {
     "t": "$y = -x(x + 1)(x - 3)$",
     "fb": "Its zeros are $-1$, $0$ and $3$, and it falls on the right.",
     "ok": true
    },
    {
     "t": "$y = x(x + 1)(x - 3)$",
     "fb": "This one rises on the right.",
     "ok": false,
     "y": "Found the zeros, but did not check the direction of the ends."
    }
   ],
   "sol": [
    {
     "p": "Each zero gives a factor. Then use the right end to decide the sign in front."
    },
    {
     "w": "Zeros $-1$, $0$, $3$",
     "r": "Read where the curve meets the $x$-axis.",
     "rules": [
      [
       "Factor theorem",
       "$r$ is a zero of $f$ exactly when $x - r$ is a factor",
       "factors $x + 1$, $x$ and $x - 3$"
      ]
     ],
     "y": "The factor $x - r$ is $0$ at $x = r$, so the whole product is $0$ there."
    },
    {
     "w": "Falls on the right, so the sign is negative",
     "r": "Look at the right end of the curve.",
     "rules": [
      [
       "End behavior",
       "even degree: both ends go the same way. Odd degree: opposite ways",
       "degree $3$, negative coefficient"
      ]
     ],
     "y": "An even power of a negative number is positive and an odd power is negative. The leading coefficient then keeps or flips the sign."
    },
    {
     "k": "At $x = 1$ the formula gives $-1(2)(-2) = 4$, and the graph passes through $(1, 4)$."
    }
   ],
   "marks": 1,
   "pages": [
    8
   ],
   "calc": false
  },
  {
   "id": "c5-b-s-f1",
   "type": "frq",
   "level": "On-level",
   "title": "From a description",
   "stem": "The graph of a quadratic function $f$ crosses the $x$-axis at $-2$ and $4$. The greatest value of $f$ is $4.5$.",
   "hint": "sketch",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find the axis of symmetry and the vertex. Does the graph open upward or downward?",
     "sol": [
      {
       "p": "There is no graph to read, but a parabola is symmetric, so the two zeros place everything else."
      },
      {
       "f": "[[plot -5 7 -4 6 | grid | fn -0.5*(x+2)*(x-4) | pt 1,4.5 n height 4.5 | pt -2,0 nw −2 | pt 4,0 ne 4 | vd 1]]",
       "c": "Mark the two crossings and the greatest height. The highest point is halfway between the crossings."
      },
      {
       "w": "$x = \\dfrac{-2 + 4}{2} = 1$",
       "r": "Find the line halfway between the zeros.",
       "m": "A1",
       "rules": [
        [
         "Symmetry of a parabola",
         "points at the same height are equally far from the axis, so the axis is $x = \\dfrac{p + q}{2}$",
         "$p = -2$, $q = 4$"
        ]
       ],
       "y": "A parabola folds onto itself along its axis, so each point has a partner straight across."
      },
      {
       "w": "Vertex $(1, 4.5)$",
       "r": "The vertex is on the axis, at the greatest height.",
       "m": "A1",
       "rules": [
        [
         "Vertex of a parabola",
         "opens upward: the vertex is the lowest point; opens downward: the highest",
         "the greatest value is $4.5$"
        ]
       ],
       "y": "A parabola turns only once, and it turns at its vertex."
      },
      {
       "w": "It opens downward",
       "r": "A graph with a highest point opens downward.",
       "m": "R1"
      },
      {
       "k": "Both zeros are $3$ units from the line $x = 1$."
      }
     ],
     "ans": "$x = 1$; $(1, 4.5)$; downward"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "For which values of $k$ does $f(x) = k$ have two solutions?",
     "sol": [
      {
       "p": "Think of a horizontal line at height $k$ and move it up and down past the vertex."
      },
      {
       "w": "The highest point is at height $4.5$",
       "r": "Compare the line with the greatest value.",
       "m": "M1",
       "rules": [
        [
         "Vertex of a parabola",
         "opens upward: the vertex is the lowest point; opens downward: the highest",
         "the greatest value is $4.5$"
        ]
       ],
       "y": "A parabola turns only once, and it turns at its vertex."
      },
      {
       "f": "[[plot -5 7 -4 6 | grid | fn -0.5*(x+2)*(x-4) | dash 0,2 | tag 5.5,2 n y = k]]",
       "c": "A line below the highest point meets the graph twice."
      },
      {
       "w": "$k < 4.5$",
       "r": "Take every line below the vertex. It cuts both sides.",
       "m": "A1"
      },
      {
       "k": "$k = 0$ is below $4.5$, and it gives the two zeros $-2$ and $4$."
      }
     ],
     "ans": "$k < 4.5$"
    }
   ],
   "marks": 5,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "c5-b-s-f2",
   "type": "frq",
   "level": "On-level",
   "title": "Find the wrong value",
   "stem": "A student makes this table for $y = x^2 + 2x - 3$. One value is wrong.\n\n$\\begin{array}{c|ccccc} x & -3 & -2 & -1 & 0 & 1 \\\\ \\hline y & 0 & -3 & -2 & -3 & 0 \\end{array}$",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the wrong value and correct it.",
     "sol": [
      {
       "p": "The heights should fall to the vertex and then rise again. Look at the middle value first."
      },
      {
       "w": "$(-1)^2 + 2(-1) - 3 = 1 - 2 - 3$",
       "r": "Work out $y$ again at $x = -1$.",
       "m": "M1",
       "rules": [
        [
         "Order of operations",
         "brackets, then powers and roots, then $\\times$ and $\\div$ from left to right, then $+$ and $-$ from left to right",
         "square, then multiply, then add"
        ]
       ],
       "y": "Everyone has to read one expression the same way. Multiplying counts repeated adding, and a power counts repeated multiplying, so the stronger one is done first."
      },
      {
       "w": "$= -4$, not $-2$",
       "r": "The middle value must be the lowest.",
       "m": "A1"
      },
      {
       "k": "At $x = -2$: $4 - 4 - 3 = -3$, which agrees with the table."
      }
     ],
     "ans": "At $x = -1$, $y = -4$"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "Write the vertex of the graph.",
     "sol": [
      {
       "p": "Use the symmetry of the corrected table: $0, -3, -4, -3, 0$."
      },
      {
       "w": "$(-1, -4)$",
       "r": "The values match on both sides of $x = -1$.",
       "m": "A1",
       "rules": [
        [
         "Symmetry of a parabola",
         "points at the same height are equally far from the axis, so the axis is $x = \\dfrac{p + q}{2}$",
         "$x = -2$ and $x = 0$ have the same height"
        ]
       ],
       "y": "A parabola folds onto itself along its axis, so each point has a partner straight across."
      },
      {
       "f": "[[plot -5 3 -6 6 | grid | fn x^2+2x-3 | @ -3,0 0,-3 1,0 | pt -2,-3 w (−2, −3) | pt -1,-4 s (−1, −4)]]",
       "c": "The corrected points lie on a smooth curve."
      },
      {
       "k": "The formula gives the axis $x = -\\dfrac{2}{2(1)} = -1$."
      }
     ],
     "ans": "$(-1, -4)$"
    }
   ],
   "marks": 3,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "c5-b-s-f3",
   "type": "frq",
   "level": "On-level",
   "title": "From moves to a graph",
   "stem": "The graph of $y = x^2$ is reflected in the $x$-axis and stretched vertically by $3$. Then it is moved right $1$ and up $6$.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Write the equation of the new graph.",
     "sol": [
      {
       "p": "Vertex form has one place for each kind of change: $a$ for the shape, $h$ and $k$ for the position."
      },
      {
       "w": "$y = -3x^2$",
       "r": "Reflect and stretch: multiply every height by $-3$.",
       "m": "A1",
       "rules": [
        [
         "Reflection in the x-axis",
         "$y = -f(x)$",
         "the minus sign turns the graph over"
        ],
        [
         "Stretching a graph",
         "$y = a\\,f(x)$: $|a| > 1$ stretches it, $0 < |a| < 1$ flattens it",
         "$a = -3$, so $|a| = 3$"
        ]
       ],
       "y": "Each point $(x, y)$ moves to $(x, -y)$, the same distance on the other side of the axis.\nEvery height is multiplied by $a$ while the inputs stay where they are."
      },
      {
       "w": "$y = -3(x - 1)^2 + 6$",
       "r": "Put the vertex at $(1, 6)$: right $1$ inside the bracket, up $6$ outside.",
       "m": "A1A1",
       "rules": [
        [
         "Vertex form",
         "$y = a(x - h)^2 + k$, with vertex $(h, k)$",
         "$a = -3$, $h = 1$, $k = 6$"
        ]
       ],
       "y": "$(x - h)^2$ is never negative and is $0$ only at $x = h$, so the turning point is there."
      },
      {
       "k": "The point $(1, 1)$ on $y = x^2$ goes to $(1, -3)$, then to $(2, 3)$, and $-3(2 - 1)^2 + 6 = 3$."
      }
     ],
     "ans": "$y = -3(x - 1)^2 + 6$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Draw the graph of $y = -3(x - 1)^2 + 6$.",
     "sol": [
      {
       "p": "Start from the vertex, then find one more point. Symmetry gives its partner for free."
      },
      {
       "w": "Vertex $(1, 6)$",
       "r": "Read it from the equation.",
       "m": "A1",
       "rules": [
        [
         "Vertex form",
         "$y = a(x - h)^2 + k$, with vertex $(h, k)$",
         "$h = 1$, $k = 6$"
        ]
       ],
       "y": "$(x - h)^2$ is never negative and is $0$ only at $x = h$, so the turning point is there."
      },
      {
       "w": "$x = 0$ gives $y = -3(-1)^2 + 6 = 3$, and $x = 2$ gives $3$ as well",
       "r": "Find the height one step to each side of the axis.",
       "m": "A1",
       "rules": [
        [
         "Symmetry of a parabola",
         "points at the same height are equally far from the axis, so the axis is $x = \\dfrac{p + q}{2}$",
         "$0$ and $2$ are both $1$ from the axis $x = 1$"
        ]
       ],
       "y": "A parabola folds onto itself along its axis, so each point has a partner straight across."
      },
      {
       "w": "[[plot -4 6 -8 8 | grid | fn -3*(x-1)^2+6 | pt 1,6 n (1, 6) | pt 0,3 w (0, 3) | pt 2,3 e (2, 3)]]",
       "r": "Join the points with a smooth curve that opens downward.",
       "m": "A1"
      },
      {
       "k": "One step from the vertex the graph drops by $3$, three times as much as $y = x^2$ rises."
      }
     ],
     "ans": "Vertex $(1, 6)$, through $(0, 3)$ and $(2, 3)$"
    }
   ],
   "marks": 6,
   "pages": [
    3
   ],
   "calc": false
  },
  {
   "id": "c5-b-s-f4",
   "type": "frq",
   "level": "On-level",
   "title": "Read, then write",
   "stem": "The graph shows a parabola with $x$-intercepts $1$ and $7$ and $y$-intercept $-3.5$.\n\n[[plot -3 11 -8 7 | grid | fn -0.5*(x-1)*(x-7) | pt 1,0 nw 1 | pt 7,0 ne 7 | pt 0,-3.5 w −3.5]]",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find its equation in intercept form, $y = a(x - p)(x - q)$.",
     "sol": [
      {
       "p": "The two $x$-intercepts go straight into the form. The $y$-intercept is one more point."
      },
      {
       "w": "$y = a(x - 1)(x - 7)$",
       "r": "Put the $x$-intercepts into intercept form.",
       "m": "M1",
       "rules": [
        [
         "Intercept form",
         "$y = a(x - p)(x - q)$ has $x$-intercepts $p$ and $q$",
         "$p = 1$, $q = 7$"
        ]
       ],
       "y": "Each factor is $0$ at one of these values, so the whole product is $0$ there."
      },
      {
       "w": "$-3.5 = a(0 - 1)(0 - 7) = 7a$",
       "r": "Substitute the point $(0, -3.5)$.",
       "m": "M1"
      },
      {
       "w": "$a = -0.5$, so $y = -0.5(x - 1)(x - 7)$",
       "r": "Divide both sides by $7$.",
       "m": "A1"
      },
      {
       "k": "The graph opens downward, and $a$ is negative."
      }
     ],
     "ans": "$y = -0.5(x - 1)(x - 7)$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find its vertex.",
     "sol": [
      {
       "p": "The vertex is halfway between the $x$-intercepts. The equation $y = -0.5(x - 1)(x - 7)$ then gives its height."
      },
      {
       "f": "[[plot -3 11 -8 7 | grid | fn -0.5*(x-1)*(x-7) | vd 4 | pt 1,0 nw 1 | pt 7,0 ne 7 | pt 4,4.5 ne (4, ?)]]",
       "c": "The vertex is halfway between the $x$-intercepts."
      },
      {
       "w": "$x = \\dfrac{1 + 7}{2} = 4$",
       "r": "Take the mean of the intercepts.",
       "m": "M1",
       "rules": [
        [
         "Symmetry of a parabola",
         "points at the same height are equally far from the axis, so the axis is $x = \\dfrac{p + q}{2}$",
         "$p = 1$, $q = 7$"
        ]
       ],
       "y": "A parabola folds onto itself along its axis, so each point has a partner straight across."
      },
      {
       "w": "$y = -0.5(3)(-3) = 4.5$, so the vertex is $(4, 4.5)$",
       "r": "Substitute $x = 4$.",
       "m": "A1"
      },
      {
       "k": "On the graph the highest point is above $x = 4$, between heights $4$ and $5$."
      }
     ],
     "ans": "$(4, 4.5)$"
    }
   ],
   "marks": 5,
   "pages": [
    4
   ],
   "calc": false
  },
  {
   "id": "c5-b-s-f5",
   "type": "frq",
   "level": "On-level",
   "title": "A half in front",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 5,
     "text": "Find the axis, the vertex, the $y$-intercept and its reflection for $y = \\dfrac{1}{2}x^2 - 2x - 1$. Then draw the graph.",
     "sol": [
      {
       "p": "In standard form the axis comes first, because the vertex and the reflected point both depend on it."
      },
      {
       "w": "$x = -\\dfrac{-2}{2\\left(\\frac{1}{2}\\right)} = 2$",
       "r": "Substitute into the formula for the axis.",
       "m": "A1",
       "rules": [
        [
         "Axis of symmetry",
         "$x = -\\dfrac{b}{2a}$",
         "$a = \\tfrac12$, $b = -2$"
        ]
       ],
       "y": "The two roots in the quadratic formula sit equally far on each side of $x = -\\dfrac{b}{2a}$."
      },
      {
       "w": "$y = \\dfrac{1}{2}(2)^2 - 2(2) - 1 = -3$, so the vertex is $(2, -3)$",
       "r": "Put $x = 2$ into the equation.",
       "m": "A1"
      },
      {
       "w": "$y$-intercept $(0, -1)$",
       "r": "Put $x = 0$. Only the constant is left.",
       "m": "A1",
       "rules": [
        [
         "Intercepts",
         "on the $x$-axis $y = 0$, and on the $y$-axis $x = 0$",
         "on the $y$-axis $x = 0$"
        ]
       ],
       "y": "Every point on an axis has no distance from that axis."
      },
      {
       "w": "Reflection $(4, -1)$",
       "r": "Go the same distance, $2$, to the other side of the axis.",
       "m": "A1",
       "rules": [
        [
         "Symmetry of a parabola",
         "points at the same height are equally far from the axis, so the axis is $x = \\dfrac{p + q}{2}$",
         "$0$ and $4$ are both $2$ from the axis"
        ]
       ],
       "y": "A parabola folds onto itself along its axis, so each point has a partner straight across."
      },
      {
       "w": "[[plot -4 8 -5 8 | grid | 0.5,-2,-1 | pt 2,-3 s (2, −3) | pt 0,-1 w (0, −1) | pt 4,-1 e (4, −1) | vd 2]]",
       "r": "Join the points with a smooth curve that opens upward.",
       "m": "A1"
      },
      {
       "k": "$x = 4$ in the equation gives $8 - 8 - 1 = -1$, the height of the reflected point."
      }
     ],
     "ans": "$x = 2$; $(2, -3)$; $(0, -1)$; $(4, -1)$"
    }
   ],
   "marks": 5,
   "pages": [
    5
   ],
   "calc": false
  },
  {
   "id": "c5-b-s-f6",
   "type": "frq",
   "level": "On-level",
   "title": "A steady pattern",
   "stem": "| $x$ ¦ 1 ¦ 2 ¦ 3 ¦ 4\n| $y$ ¦ 6 ¦ 10 ¦ 14 ¦ 18",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Which kind of function is this? Write its equation.",
     "sol": [
      {
       "p": "Equal differences point to a line, whose slope is that difference."
      },
      {
       "w": "Linear, because the differences are all $4$",
       "r": "Take the differences.",
       "m": "M1",
       "rules": [
        [
         "Linear function",
         "equal steps in $x$ give equal changes in $y$, so $y = mx + b$",
         "the value rises by $4$ for each step of $1$"
        ]
       ],
       "y": "Each step of $1$ across adds the same $m$, which keeps every point on one straight line."
      },
      {
       "w": "$y = 4x + 2$",
       "r": "Use slope $4$ and the point $(1, 6)$.",
       "m": "A1",
       "rules": [
        [
         "Slope-intercept form",
         "$y = mx + b$",
         "one step back from $(1, 6)$ gives the $y$-intercept $6 - 4 = 2$"
        ]
       ],
       "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
      },
      {
       "k": "The equation gives $18$ at $x = 4$, matching the last column."
      }
     ],
     "ans": "$y = 4x + 2$"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "For which $x$ is $y = 50$?",
     "sol": [
      {
       "p": "This time the output is known and the input is wanted."
      },
      {
       "w": "$x = 12$",
       "r": "Solve $4x + 2 = 50$.",
       "m": "A1"
      },
      {
       "k": "From $18$ at $x = 4$, eight more steps of $4$ reach $50$."
      }
     ],
     "ans": "$x = 12$"
    }
   ],
   "marks": 3,
   "pages": [
    6
   ],
   "calc": true
  },
  {
   "id": "c5-b-s-f7",
   "type": "frq",
   "level": "On-level",
   "title": "Complete the graph",
   "stem": "The graph of $f$ is shown for $x \\ge 0$. $f$ is even.\n\n[[plot -5 5 -3 5 | seg 0,1 2,4 cc | seg 2,4 4,-2 cc | step 1 1]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "State $f(-2)$ and $f(-4)$.",
     "sol": [
      {
       "p": "Even symmetry reflects the graph in the $y$-axis."
      },
      {
       "w": "$f(-2) = f(2) = 4$",
       "r": "Read the point.",
       "m": "A1"
      },
      {
       "w": "$f(-4) = f(4) = -2$",
       "r": "Read the point.",
       "m": "A1",
       "rules": [
        [
         "Even function",
         "$f(-x) = f(x)$ for every $x$: the graph is symmetric in the $y$-axis",
         ""
        ]
       ],
       "y": "Opposite inputs give equal outputs, so every point has a mirror image across the $y$-axis."
      },
      {
       "k": "The reflected points are at the same heights."
      }
     ],
     "ans": "$4$ and $-2$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Sketch the graph of $f$ for $-4 \\le x \\le 4$.",
     "sol": [
      {
       "p": "Reflect each segment in the $y$-axis."
      },
      {
       "w": "[[plot -5 5 -3 5 | seg -4,-2 -2,4 cc | seg -2,4 0,1 cc | seg 0,1 2,4 cc | seg 2,4 4,-2 cc | step 1 1]]",
       "r": "Reflect the two segments.",
       "m": "A1"
      },
      {
       "w": "The picture is symmetric about the $y$-axis",
       "r": "Check the symmetry.",
       "m": "R1",
       "rules": [
        [
         "Even function",
         "$f(-x) = f(x)$ for every $x$: the graph is symmetric in the $y$-axis",
         ""
        ]
       ],
       "y": "Opposite inputs give equal outputs, so every point has a mirror image across the $y$-axis."
      },
      {
       "k": "Points at $\\pm x$ have equal height."
      }
     ],
     "ans": "Mirror image of the given graph in the $y$-axis"
    }
   ],
   "marks": 4,
   "pages": [
    7
   ],
   "calc": false
  },
  {
   "id": "c5-b-s-f8",
   "type": "frq",
   "level": "On-level",
   "title": "From the zeros to the graph",
   "stem": "A cubic function $f$ has the zeros $-2$, $1$ and $2$. The coefficient of $x^3$ is $1$.",
   "hint": "sketch",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Write $f(x)$ in factored form, and find the $y$-intercept.",
     "sol": [
      {
       "p": "Each zero gives one factor. The number in front is $1$, so nothing else is needed."
      },
      {
       "w": "$x + 2$, $x - 1$ and $x - 2$ are factors",
       "r": "Turn each zero into a factor.",
       "m": "M1",
       "rules": [
        [
         "Factor theorem",
         "$r$ is a zero of $f$ exactly when $x - r$ is a factor",
         "zeros $-2$, $1$ and $2$"
        ]
       ],
       "y": "The factor $x - r$ is $0$ at $x = r$, so the whole product is $0$ there."
      },
      {
       "w": "$f(x) = (x + 2)(x - 1)(x - 2)$",
       "r": "Multiply them. The coefficient of $x^3$ is $1$.",
       "m": "A1"
      },
      {
       "w": "$f(0) = (2)(-1)(-2) = 4$",
       "r": "Put $x = 0$ into the factored form.",
       "m": "A1"
      },
      {
       "k": "Expanded, $f(x) = x^3 - x^2 - 4x + 4$, which ends in $+4$."
      }
     ],
     "ans": "$f(x) = (x + 2)(x - 1)(x - 2)$; $y$-intercept $4$"
    },
    {
     "label": "b",
     "marks": 4,
     "text": "Find the height of the graph at $x = -1$ and at $x = 1.5$. Use them to sketch the graph.",
     "sol": [
      {
       "p": "The two values are in the two gaps between the zeros. They show where the curve is above and below the axis."
      },
      {
       "w": "$f(-1) = (1)(-2)(-3) = 6$",
       "r": "Substitute $x = -1$.",
       "m": "A1"
      },
      {
       "w": "$f(1.5) = (3.5)(0.5)(-0.5) = -0.875$",
       "r": "Substitute $x = 1.5$.",
       "m": "A1",
       "rules": [
        [
         "Sign between zeros",
         "a polynomial can only change sign at a zero",
         "above the axis, then below it"
        ]
       ],
       "y": "The graph has no breaks, so it cannot get from above the axis to below without meeting it."
      },
      {
       "w": "Down on the left, up on the right",
       "r": "The coefficient of $x^3$ is positive.",
       "m": "M1",
       "rules": [
        [
         "End behavior",
         "even degree: both ends go the same way. Odd degree: opposite ways",
         "degree $3$, coefficient $1$"
        ]
       ],
       "y": "An even power of a negative number is positive and an odd power is negative. The leading coefficient then keeps or flips the sign."
      },
      {
       "w": "[[plot -4 4 -6 8 | grid | fn (x+2)(x-1)(x-2) | pt -2,0 nw −2 | pt 1,0 ne 1 | pt 2,0 se 2 | pt -1,6 nw (−1, 6) | pt 0,4 ne (0, 4)]]",
       "r": "Join the points with one smooth curve.",
       "m": "A1"
      },
      {
       "k": "The dip between $1$ and $2$ is small, which fits the height $-0.875$."
      }
     ],
     "ans": "$6$ and $-0.875$; a cubic through $(-2, 0)$, $(0, 4)$, $(1, 0)$ and $(2, 0)$"
    }
   ],
   "marks": 7,
   "pages": [
    8
   ],
   "calc": false
  },
  {
   "id": "c5-b-s-f9",
   "type": "frq",
   "level": "Multistage",
   "title": "Start from the vertex form",
   "stem": "Let $f(x) = 2(x + 1)^2 - 18$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write $f(x)$ in standard form.",
     "sol": [
      {
       "p": "Standard form has no brackets. The square must be expanded before the $2$ is multiplied in."
      },
      {
       "w": "$f(x) = 2(x^2 + 2x + 1) - 18$",
       "r": "Expand the square.",
       "m": "M1",
       "rules": [
        [
         "Square of a binomial",
         "$(a \\pm b)^2 = a^2 \\pm 2ab + b^2$",
         "$a = x$, $b = 1$"
        ]
       ],
       "y": "The bracket times itself has four products: $a^2$, two matching products $ab$ with the same sign, and $b^2$."
      },
      {
       "w": "$f(x) = 2x^2 + 4x - 16$",
       "r": "Multiply by $2$ and subtract $18$.",
       "m": "A1",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "$2$ multiplies the trinomial"
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "k": "$f(0)$ is $-16$ here, and $2(1) - 18 = -16$ in the first form."
      }
     ],
     "ans": "$f(x) = 2x^2 + 4x - 16$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Write $f(x)$ in intercept form, and state the zeros.",
     "sol": [
      {
       "p": "Factor the standard form. All three coefficients share a number, so take it out first."
      },
      {
       "w": "$f(x) = 2(x^2 + 2x - 8)$",
       "r": "Take out the common factor $2$.",
       "m": "M1",
       "rules": [
        [
         "Greatest common factor",
         "the greatest number, with the lowest power of each variable, that divides every term",
         "$2$ divides $2$, $4$ and $16$"
        ]
       ],
       "y": "A higher power would not fit into the term that has the lowest one."
      },
      {
       "w": "$f(x) = 2(x - 2)(x + 4)$",
       "r": "Factor the trinomial with $-2$ and $4$.",
       "m": "A1",
       "rules": [
        [
         "Factoring a trinomial",
         "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
         "product $-8$, sum $2$"
        ]
       ],
       "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
      },
      {
       "w": "Zeros: $x = 2$ and $x = -4$",
       "r": "Read the value that makes each bracket $0$.",
       "m": "A1",
       "rules": [
        [
         "Intercept form",
         "$y = a(x - p)(x - q)$ has $x$-intercepts $p$ and $q$",
         "$p = 2$, $q = -4$"
        ]
       ],
       "y": "Each factor is $0$ at one of these values, so the whole product is $0$ there."
      },
      {
       "k": "In the vertex form, $2(2 + 1)^2 - 18 = 18 - 18 = 0$, and $x = -4$ gives the same."
      }
     ],
     "ans": "$f(x) = 2(x - 2)(x + 4)$; zeros $2$ and $-4$"
    },
    {
     "label": "c",
     "marks": 3,
     "text": "Draw the graph, with the intercepts and the vertex.",
     "sol": [
      {
       "p": "Each form of the rule has given one feature, so nothing new has to be worked out."
      },
      {
       "w": "Vertex $(-1, -18)$",
       "r": "Read it from $2(x + 1)^2 - 18$.",
       "m": "A1",
       "rules": [
        [
         "Vertex form",
         "$y = a(x - h)^2 + k$, with vertex $(h, k)$",
         "$h = -1$, $k = -18$"
        ]
       ],
       "y": "$(x - h)^2$ is never negative and is $0$ only at $x = h$, so the turning point is there."
      },
      {
       "w": "Intercepts $(2, 0)$, $(-4, 0)$ and $(0, -16)$",
       "r": "Use the zeros and the constant of the standard form.",
       "m": "A1",
       "rules": [
        [
         "Intercepts",
         "on the $x$-axis $y = 0$, and on the $y$-axis $x = 0$",
         "$y = 0$ for the first two and $x = 0$ for the last"
        ]
       ],
       "y": "Every point on an axis has no distance from that axis."
      },
      {
       "w": "[[plot -6 4 -20 12 | grid | 2,4,-16 | pt -1,-18 sw (−1, −18) | pt -4,0 sw (−4, 0) | pt 2,0 se (2, 0) | pt 0,-16 e (0, −16) | step 1 4]]",
       "r": "Join the points with a smooth curve that opens upward.",
       "m": "A1"
      },
      {
       "k": "The two $x$-intercepts are each $3$ units from the axis $x = -1$."
      }
     ],
     "ans": "Vertex $(-1, -18)$, intercepts $(2, 0)$, $(-4, 0)$ and $(0, -16)$"
    },
    {
     "label": "d",
     "marks": 2,
     "text": "The graph of $f$ is reflected in the $x$-axis. Write the new equation in vertex form, and state its range.",
     "sol": [
      {
       "p": "Reflecting changes the sign of every height, so both $a$ and the height of the vertex change sign."
      },
      {
       "w": "$y = -2(x + 1)^2 + 18$",
       "r": "Multiply the whole rule by $-1$.",
       "m": "A1",
       "rules": [
        [
         "Reflection in the x-axis",
         "$y = -f(x)$",
         "$-f(x) = -\\left(2(x + 1)^2 - 18\\right)$"
        ]
       ],
       "y": "Each point $(x, y)$ moves to $(x, -y)$, the same distance on the other side of the axis."
      },
      {
       "w": "Range: $(-\\infty, 18]$",
       "r": "The new graph opens downward from height $18$.",
       "m": "A1",
       "rules": [
        [
         "Domain and range",
         "domain: all the inputs ($x$-values); range: all the outputs ($y$-values)",
         "the greatest output is $18$"
        ]
       ],
       "y": "The domain is read along the horizontal axis and the range along the vertical one."
      },
      {
       "k": "The zeros $2$ and $-4$ stay where they are: $-2(9) + 18 = 0$."
      }
     ],
     "ans": "$y = -2(x + 1)^2 + 18$; range $(-\\infty, 18]$"
    }
   ],
   "marks": 10,
   "pages": [
    3,
    4,
    5
   ],
   "calc": false
  }
 ]
};
