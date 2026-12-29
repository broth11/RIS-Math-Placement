window.UNITS=window.UNITS||{};
window.UNITS.c5={
 "id": "c5",
 "no": 5,
 "title": "Graph: Solving with G-Solv",
 "pages": [
  {
   "n": 1,
   "title": "Zeros of a function",
   "topic": "Points on a graph",
   "plan": true,
   "skills": "",
   "uses": [],
   "goal": "",
   "blocks": [],
   "graphs": {},
   "qs": [],
   "calc": true,
   "mai": false
  },
  {
   "n": 2,
   "title": "Maximum and minimum points",
   "topic": "Points on a graph",
   "plan": true,
   "skills": "",
   "uses": [],
   "goal": "",
   "blocks": [],
   "graphs": {},
   "qs": [],
   "calc": true,
   "mai": false
  },
  {
   "n": 3,
   "title": "Find x for a given y",
   "topic": "Points on a graph",
   "plan": true,
   "skills": "",
   "uses": [],
   "goal": "",
   "blocks": [],
   "graphs": {},
   "qs": [],
   "calc": true,
   "mai": false
  },
  {
   "n": 4,
   "title": "Where two graphs meet",
   "skills": "G-Solv INTSECT",
   "topic": "Two graphs",
   "uses": [],
   "goal": "Solve an equation by drawing each side as a graph and finding where they cross.",
   "blocks": [
    {
     "k": "text",
     "h": "When to use it",
     "t": "Use this when an equation has the unknown in places that algebra cannot untangle, such as $4 - x^2 = e^{0.5x}$. Call the left side $\\text{Y1}$ and the right side $\\text{Y2}$. Where the graphs meet, both sides have the same value, so the $x$-coordinate there solves the equation.\n\n[[plot -3 3 -2 5 | fn 4-x^2 | fd e^(0.5x) | dots -1.901,0.387 1.407,2.021 | guide -1.901,0 -1.901,0.387 | guide 1.407,0 1.407,2.021 | step 1 1]]\n\nSolid: $y = 4 - x^2$. Dashed: $y = e^{0.5x}$. There are two crossings, so there are two solutions.\n\nThe question tells you when it is a good choice:\n\n- it asks for answers to 3 significant figures or 3 decimal places, not exact values\n- it mixes types of function, such as a power with a logarithm\n- it asks when two models are equal"
    },
    {
     "k": "text",
     "h": "Do it on your calculator",
     "t": "Solve $4 - x^2 = e^{0.5x}$. Pick up your calculator and match your screen to the one here after every step. Yellow keys are the ones to press, in the order of their numbers.\n\n[[gdc graph-intersection]]"
    },
    {
     "k": "text",
     "h": "What to write on paper",
     "t": "A screen full of digits earns nothing until you write something down. Write three things:\n\n- **the two graphs**: $y = 4 - x^2$ and $y = e^{0.5x}$, or a quick labeled sketch\n- **where the values come from**: \"the graphs intersect at\"\n- **the answer, rounded once at the end**: $x = -1.90$ or $x = 1.41$ (3 s.f.)\n\nDo not write key presses or menu names as your working."
    },
    {
     "k": "trap",
     "h": "Watch out: solutions off the screen",
     "t": "INTSECT finds only the crossings inside the viewing window. Before you accept the answers, ask how many times the graphs should meet. If one is missing, press {{SHIFT}} {{F3}} (V-WIN), widen the window, and draw again."
    }
   ],
   "graphs": {},
   "qs": [
    {
     "id": "c5-p4-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "A student solves $e^x = 6 - x$ by drawing $y = e^x$ and $y = 6 - x$. The screen shows this.\n\n[[lcd q1]]\n\nWhat is the solution of the equation, to 3 significant figures?",
     "opts": [
      {
       "t": "$(1.50, 4.50)$",
       "fb": "The equation has only one unknown, $x$, so its solution is one number.",
       "ok": false,
       "y": "Gave the point where the graphs meet, although the question asks for $x$ only."
      },
      {
       "t": "$x = 4.50$",
       "fb": "That is the $y$-coordinate. It is the value both sides have, not the value of $x$.",
       "ok": false,
       "y": "Read the height of the crossing in place of its $x$-coordinate."
      },
      {
       "t": "$x = 1.50$ or $x = 4.50$",
       "fb": "The two numbers belong to one crossing, so there is one solution.",
       "ok": false,
       "y": "Treated the two coordinates of one point as two solutions."
      },
      {
       "t": "$x = 1.50$",
       "fb": "The solution is the input that makes both sides equal, and that is the $x$-coordinate.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "The screen gives a point. Decide which of its coordinates is the unknown in the equation."
      },
      {
       "w": "$e^x = 6 - x$ at the crossing",
       "r": "Connect the point with the equation: there, both sides have the same value.",
       "rules": [
        [
         "Intersections",
         "$f(x) = g(x)$ where the two graphs meet; the solutions are the $x$-values",
         "$f(x) = e^x$ and $g(x) = 6 - x$"
        ]
       ],
       "y": "At a meeting point both graphs have the same height for the same input."
      },
      {
       "w": "$x = 1.50$ $(1.5033\\ldots)$",
       "r": "Read the $\\text{X}$ value and round it to 3 significant figures."
      },
      {
       "k": "Put it back in both sides: $e^{1.5033} \\approx 4.497$ and $6 - 1.5033 \\approx 4.497$."
      }
     ],
     "marks": 1
    },
    {
     "id": "c5-p4-m2",
     "type": "mcq",
     "kind": "First step",
     "stem": "Both graphs are drawn, and {{F5}} (G-SOLV) has been pressed. Which key finds where the graphs meet?\n\n[[lcd q2]]",
     "opts": [
      {
       "t": "{{F4}} (Y-ICEPT)",
       "fb": "This finds where one graph crosses the $y$-axis.",
       "ok": false,
       "y": "Chose the command with \"ICEPT\" in its name, which means intercept, not intersect."
      },
      {
       "t": "{{F1}} (ROOT)",
       "fb": "ROOT finds where one graph crosses the $x$-axis.",
       "ok": false,
       "y": "Mixed up a zero of one graph with a point on both graphs."
      },
      {
       "t": "{{F5}} (INTSECT)",
       "fb": "INTSECT is short for intersection, a point on both graphs.",
       "ok": true
      },
      {
       "t": "{{F3}} (MIN)",
       "fb": "This finds the lowest point of one graph.",
       "ok": false,
       "y": "Picked a feature of the parabola only."
      }
     ],
     "sol": [
      {
       "p": "Each command finds one kind of point. Look for the one that needs two graphs."
      },
      {
       "w": "INTSECT finds a point where the two graphs have the same $x$ and the same $y$.",
       "r": "Match the command to what the question asks for.",
       "rules": [
        [
         "Intersections",
         "$f(x) = g(x)$ where the two graphs meet; the solutions are the $x$-values",
         "$\\text{Y1}$ and $\\text{Y2}$ are the two graphs on the screen"
        ]
       ],
       "y": "At a meeting point both graphs have the same height for the same input."
      },
      {
       "k": "After INTSECT, the right arrow moves to the next crossing. This screen shows two crossings, so expect two answers."
      }
     ],
     "marks": 1
    },
    {
     "id": "c5-p4-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "To solve $x^2 - 20 = 2x$, a student draws both sides in the starting window and sees this.\n\n[[lcd q3]]\n\nWhat should the student do next?",
     "opts": [
      {
       "t": "Write $x = 0$, where the line crosses the $x$-axis",
       "fb": "At $x = 0$ the left side is $-20$ and the right side is $0$.",
       "ok": false,
       "y": "Used the only clear crossing on the screen, which belongs to the line and the axis."
      },
      {
       "t": "Use ROOT for each graph",
       "fb": "The zeros of each graph do not make the two sides equal.",
       "ok": false,
       "y": "Found where each side is $0$, not where the sides are equal."
      },
      {
       "t": "Write that there is no solution",
       "fb": "The screen shows only $y$-values from $-3.1$ to $3.1$. The graphs can meet above or below that.",
       "ok": false,
       "y": "Took \"not on the screen\" to mean \"does not exist\"."
      },
      {
       "t": "Change the V-Window and draw again",
       "fb": "The graphs meet outside this window, so it has to show more, above all in the $y$-direction.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "The parabola leaves the bottom of the screen, so most of this picture is missing. Ask what the window leaves out."
      },
      {
       "w": "$y = x^2 - 20$ has its lowest point at $-20$, but the screen stops at $-3.1$.",
       "r": "Compare the window with the outputs you need to see.",
       "rules": [
        [
         "Viewing window",
         "choose $x$ values that cover the inputs and $y$ values that cover the outputs you need",
         "$-6.3 \\le x \\le 6.3$ and $-3.1 \\le y \\le 3.1$ is too small"
        ]
       ],
       "y": "The screen shows only the part of the graph inside the window, so features outside it are invisible."
      },
      {
       "f": "[[lcd q3-wide]]",
       "c": "With $-8 \\le x \\le 8$ and $-25 \\le y \\le 20$, both crossings are on the screen."
      },
      {
       "w": "$x = 5.58$ or $x = -3.58$",
       "r": "Press {{F5}} (INTSECT) in G-Solv, then the right arrow for the other crossing.",
       "rules": [
        [
         "Intersections",
         "$f(x) = g(x)$ where the two graphs meet; the solutions are the $x$-values",
         "$f(x) = x^2 - 20$ and $g(x) = 2x$"
        ]
       ],
       "y": "At a meeting point both graphs have the same height for the same input."
      },
      {
       "k": "By algebra, $x^2 - 2x - 20 = 0$ gives $x = 1 \\pm \\sqrt{21}$, which is $5.58$ and $-3.58$."
      }
     ],
     "marks": 1
    },
    {
     "id": "c5-p4-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "A question says \"Solve $\\ln x = 4 - x$\". Which working shows a method clearly in a written answer?",
     "opts": [
      {
       "t": "$\\text{Y1} = \\text{Y2}$, so $2.93$",
       "fb": "A reader cannot tell what $\\text{Y1}$ and $\\text{Y2}$ are, or that $2.93$ is a value of $x$.",
       "ok": false,
       "y": "Used the names on the calculator without saying what they stand for."
      },
      {
       "t": "$y = \\ln x$ and $y = 4 - x$ intersect at $x = 2.93$",
       "fb": "It names both graphs, says how they are used, and gives the answer.",
       "ok": true
      },
      {
       "t": "$x = 2.93$ from calculator",
       "fb": "It gives the answer but not what was done, so a small slip in the answer would leave nothing to give credit for.",
       "ok": false,
       "y": "Left out the method."
      },
      {
       "t": "GRAPH, DRAW, G-SOLV, INTSECT, $2.93$",
       "fb": "Key presses and menu names are not mathematical working.",
       "ok": false,
       "y": "Listed the buttons, not the mathematics."
      }
     ],
     "sol": [
      {
       "p": "Imagine a reader who cannot see your screen. The working has to tell them what you drew and what you read from it."
      },
      {
       "w": "$y = \\ln x$ and $y = 4 - x$",
       "r": "Name the two graphs, using the functions in the question.",
       "rules": [
        [
         "Intersections",
         "$f(x) = g(x)$ where the two graphs meet; the solutions are the $x$-values",
         "$f(x) = \\ln x$ and $g(x) = 4 - x$"
        ]
       ],
       "y": "At a meeting point both graphs have the same height for the same input."
      },
      {
       "w": "$x = 2.93$ $(2.9262\\ldots)$",
       "r": "Give the $x$-coordinate of the crossing, rounded once."
      },
      {
       "k": "$\\ln 2.9262 \\approx 1.074$ and $4 - 2.9262 \\approx 1.074$, so the sides agree."
      }
     ],
     "marks": 1
    },
    {
     "id": "c5-p4-f1",
     "type": "frq",
     "level": "Basic",
     "title": "One crossing",
     "stem": "Use your calculator to solve $2^x = 9 - 3x$.",
     "parts": [
      {
       "label": "a",
       "marks": 1,
       "text": "Write down the two functions to enter as $\\text{Y1}$ and $\\text{Y2}$.",
       "sol": [
        {
         "p": "Each side of the equation becomes one graph."
        },
        {
         "w": "$y = 2^x$ and $y = 9 - 3x$",
         "r": "Enter the left side as $\\text{Y1}$ and the right side as $\\text{Y2}$.",
         "m": "A1",
         "rules": [
          [
           "Intersections",
           "$f(x) = g(x)$ where the two graphs meet; the solutions are the $x$-values",
           "$f(x) = 2^x$ and $g(x) = 9 - 3x$"
          ]
         ],
         "y": "At a meeting point both graphs have the same height for the same input."
        },
        {
         "f": "[[lcd basic-y]]",
         "c": "Press {{EXE}} after each one. It stores the line and moves to the next."
        },
        {
         "k": "At $x = 0$ the sides are $1$ and $9$. At $x = 3$ they are $8$ and $0$. The order has switched, so the graphs cross in between."
        }
       ],
       "ans": "$y = 2^x$ and $y = 9 - 3x$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Solve the equation. Give your answer to 3 significant figures.",
       "sol": [
        {
         "p": "One graph rises and the other falls, so they can meet only once. Find that point."
        },
        {
         "w": "The graphs of $y = 2^x$ and $y = 9 - 3x$ intersect.",
         "r": "Draw both with {{F6}}, then choose G-SOLV, INTSECT.",
         "m": "M1",
         "rules": [
          [
           "Intersections",
           "$f(x) = g(x)$ where the two graphs meet; the solutions are the $x$-values",
           "the solution is the $x$-value of the crossing"
          ]
         ],
         "y": "At a meeting point both graphs have the same height for the same input."
        },
        {
         "f": "[[lcd basic]]",
         "c": "Window: $-3 \\le x \\le 6$, $-4 \\le y \\le 12$."
        },
        {
         "w": "$x = 1.82$ $(1.8216\\ldots)$",
         "r": "Read the $x$-coordinate and round it.",
         "m": "A1"
        },
        {
         "k": "$2^{1.8217} \\approx 3.535$ and $9 - 3(1.8217) \\approx 3.535$."
        }
       ],
       "ans": "$x = 1.82$"
      }
     ],
     "marks": 3
    },
    {
     "id": "c5-p4-f2",
     "type": "frq",
     "level": "On-level",
     "title": "A ball and a drone",
     "stem": "A ball is thrown straight up. Its height after $t$ seconds is $h = 1.5 + 14t - 4.9t^2$ meters. A drone rises beside it at a steady speed, with height $h = 5 + 1.2t$ meters. Consider the first $3$ seconds.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "The ball reaches its greatest height after $1.43$ seconds. Find that height, and use it to choose values of Ymin and Ymax for a window that shows the whole flight.",
       "sol": [
        {
         "p": "The window must be taller than the highest point of the ball. So work out that height before choosing."
        },
        {
         "w": "$h = 1.5 + 14(1.43) - 4.9(1.43)^2 = 11.5$",
         "r": "Substitute $t = 1.43$ to find the greatest height.",
         "m": "M1",
         "rules": [
          [
           "Evaluating an expression",
           "replace each variable with its value, then follow the order of operations",
           "$t = 1.43$"
          ]
         ],
         "y": "The expression is a set of instructions, and the values say what to apply them to."
        },
        {
         "w": "$\\text{Ymin} = -3$ and $\\text{Ymax} = 14$",
         "r": "Choose values with a little room below $0$ and above $11.5$.",
         "m": "A1",
         "rules": [
          [
           "Viewing window",
           "choose $x$ values that cover the inputs and $y$ values that cover the outputs you need",
           "inputs $0 \\le t \\le 3$, outputs from $0$ to $11.5$"
          ]
         ],
         "y": "The screen shows only the part of the graph inside the window, so features outside it are invisible."
        },
        {
         "f": "[[lcd ball-w]]",
         "c": "Press {{SHIFT}} {{F3}} (V-WIN). Room below $0$ keeps the axis clear of the values at the bottom of the screen."
        },
        {
         "n": "Any Ymin of $0$ or a little less, with Ymax a little above $11.5$, is also correct."
        },
        {
         "k": "The drone is at $5 + 1.2(3) = 8.6$ m after $3$ seconds, so it fits in the window too."
        }
       ],
       "ans": "$11.5$ m, so for example Ymin $= -3$ and Ymax $= 14$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Find the two times when the ball and the drone are at the same height.",
       "sol": [
        {
         "p": "\"The same height\" means that the two formulas are equal, so look for the crossings of their graphs."
        },
        {
         "w": "$1.5 + 14t - 4.9t^2 = 5 + 1.2t$",
         "r": "Set the two heights equal. Enter each side as a graph, with $x$ for $t$.",
         "m": "M1",
         "rules": [
          [
           "Intersections",
           "$f(x) = g(x)$ where the two graphs meet; the solutions are the $x$-values",
           "$f(t) = 1.5 + 14t - 4.9t^2$ and $g(t) = 5 + 1.2t$"
          ]
         ],
         "y": "At a meeting point both graphs have the same height for the same input."
        },
        {
         "f": "[[lcd ball-1]]",
         "c": "The first crossing."
        },
        {
         "w": "$t = 0.310$ $(0.31029\\ldots)$",
         "r": "Read the first $x$-value.",
         "m": "A1"
        },
        {
         "f": "[[lcd ball-2]]",
         "c": "Press the right arrow for the second crossing."
        },
        {
         "w": "$t = 2.30$ $(2.3019\\ldots)$",
         "r": "Read the second $x$-value.",
         "m": "A1"
        },
        {
         "k": "Both heights agree at the second time: $5 + 1.2(2.3019) \\approx 7.76$ and $1.5 + 14(2.3019) - 4.9(2.3019)^2 \\approx 7.76$."
        }
       ],
       "ans": "$t = 0.310$ s and $t = 2.30$ s"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "For how long is the ball higher than the drone?",
       "sol": [
        {
         "p": "The ball's graph is above the drone's graph between the two crossings, so find the time between them."
        },
        {
         "w": "$2.3019\\ldots - 0.31029\\ldots$",
         "r": "Subtract the unrounded times.",
         "m": "M1",
         "rules": [
          [
           "Keep unrounded values",
           "store a value and use every digit until the final answer",
           "use $2.3019\\ldots$ and $0.31029\\ldots$, not $2.30$ and $0.310$"
          ]
         ],
         "y": "A small rounding error grows when the number is multiplied or raised to a power."
        },
        {
         "w": "$= 1.99$ $(1.9916\\ldots)$ seconds",
         "r": "Round at the end.",
         "m": "A1"
        },
        {
         "k": "At $t = 1$ the ball is at $10.6$ m and the drone is at $6.2$ m, so the ball is higher between the crossings."
        }
       ],
       "ans": "$1.99$ seconds"
      }
     ],
     "marks": 7
    },
    {
     "id": "c5-p4-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "The missing solution",
     "stem": "A student solves $2^x = x^3$ and sees one crossing. The equation has two positive solutions.\n\n[[lcd power-0]]",
     "parts": [
      {
       "label": "a",
       "marks": 1,
       "text": "Write down the solution shown on the screen, to 3 significant figures.",
       "sol": [
        {
         "p": "The solution is the first number in the bottom row of the screen."
        },
        {
         "w": "$x = 1.37$ $(1.3734\\ldots)$",
         "r": "Read the $x$-coordinate of the crossing.",
         "m": "A1",
         "rules": [
          [
           "Intersections",
           "$f(x) = g(x)$ where the two graphs meet; the solutions are the $x$-values",
           "$f(x) = 2^x$ and $g(x) = x^3$"
          ]
         ],
         "y": "At a meeting point both graphs have the same height for the same input."
        },
        {
         "k": "$2^{1.3735} \\approx 2.591$ and $1.3735^3 \\approx 2.591$."
        }
       ],
       "ans": "$x = 1.37$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Compare $2^x$ and $x^3$ at $x = 9$ and at $x = 10$. Explain why this shows that there is another solution.",
       "sol": [
        {
         "p": "If one graph goes from below the other to above it, and neither has a break, they must cross on the way."
        },
        {
         "w": "At $x = 9$: $2^9 = 512$ and $9^3 = 729$, so $2^x < x^3$.",
         "r": "Work out both sides at the first value.",
         "m": "M1",
         "rules": [
          [
           "Evaluating an expression",
           "replace each variable with its value, then follow the order of operations",
           "$x = 9$"
          ]
         ],
         "y": "The expression is a set of instructions, and the values say what to apply them to."
        },
        {
         "w": "At $x = 10$: $2^{10} = 1024$ and $10^3 = 1000$, so $2^x > x^3$. The graphs have no breaks, so they cross between $9$ and $10$.",
         "r": "Work out both sides at the second value and compare the order.",
         "m": "R1",
         "rules": [
          [
           "Evaluating an expression",
           "replace each variable with its value, then follow the order of operations",
           "$x = 10$"
          ]
         ],
         "y": "The expression is a set of instructions, and the values say what to apply them to."
        },
        {
         "k": "An exponential function always overtakes a power of $x$ in the end, so a second crossing is no surprise."
        }
       ],
       "ans": "$2^x$ is smaller at $x = 9$ and larger at $x = 10$, so the graphs cross between them."
      },
      {
       "label": "c",
       "marks": 3,
       "text": "Find the second solution to 3 significant figures. State a window that shows it.",
       "sol": [
        {
         "p": "Part (b) says where to look and how high: near $x = 10$, with outputs around $1000$."
        },
        {
         "w": "For example, $-2 \\le x \\le 12$ and $-300 \\le y \\le 1400$",
         "r": "Choose a window that contains the point near $(10, 1000)$.",
         "m": "M1",
         "rules": [
          [
           "Viewing window",
           "choose $x$ values that cover the inputs and $y$ values that cover the outputs you need",
           "inputs past $10$, outputs past $1000$"
          ]
         ],
         "y": "The screen shows only the part of the graph inside the window, so features outside it are invisible."
        },
        {
         "f": "[[lcd power-w]]",
         "c": "Set the $y$-scale to $200$, or the tick marks run together."
        },
        {
         "w": "The graphs of $y = 2^x$ and $y = x^3$ intersect a second time.",
         "r": "Draw again, choose G-SOLV, INTSECT, then press the right arrow.",
         "m": "M1",
         "rules": [
          [
           "Intersections",
           "$f(x) = g(x)$ where the two graphs meet; the solutions are the $x$-values",
           "$f(x) = 2^x$ and $g(x) = x^3$"
          ]
         ],
         "y": "At a meeting point both graphs have the same height for the same input."
        },
        {
         "f": "[[lcd power-2]]",
         "c": "The second crossing is far above the first window."
        },
        {
         "w": "$x = 9.94$ $(9.9395\\ldots)$",
         "r": "Read the $x$-coordinate and round it.",
         "m": "A1"
        },
        {
         "k": "$9.94$ is between $9$ and $10$, as part (b) promised."
        }
       ],
       "ans": "$x = 9.94$, for example with $-2 \\le x \\le 12$ and $-300 \\le y \\le 1400$"
      }
     ],
     "marks": 6
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 5,
   "title": "Trig equations in an interval",
   "topic": "Two graphs",
   "plan": true,
   "skills": "",
   "uses": [],
   "goal": "",
   "blocks": [],
   "graphs": {},
   "qs": [],
   "calc": true,
   "mai": false
  },
  {
   "n": 6,
   "title": "Inequalities from a graph",
   "topic": "Two graphs",
   "plan": true,
   "skills": "",
   "uses": [],
   "goal": "",
   "blocks": [],
   "graphs": {},
   "qs": [],
   "calc": true,
   "mai": false
  }
 ],
 "set": []
};
