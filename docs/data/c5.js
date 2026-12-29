window.UNITS=window.UNITS||{};
window.UNITS.c5={
 "id": "c5",
 "no": 5,
 "title": "Graph: Solving with G-Solv",
 "pages": [
  {
   "n": 1,
   "title": "Zeros of a function",
   "skills": "G-Solv ROOT",
   "topic": "Points on a graph",
   "uses": [],
   "goal": "Find where a graph crosses the $x$-axis, and use it to solve equations of the form $f(x) = 0$.",
   "blocks": [
    {
     "k": "text",
     "h": "When to use it",
     "t": "A zero of $f$ is an input that makes $f(x) = 0$. On a graph it is where the curve meets the $x$-axis. Three kinds of question ask for one:\n\n- \"Find the zeros of $f$\" or \"find the $x$-intercepts\"\n- \"Solve $f(x) = 0$\", or any equation that you can rewrite with $0$ on one side\n- \"When does the ball hit the ground?\" or \"When does the company break even?\", where a height or a profit is $0$\n\n[[plot -4 4 -4 3 | fn 0.5x^3-2x-1 | dots -1.675,0 -0.539,0 2.214,0 | step 1 1]]\n\nThis is $f(x) = 0.5x^3 - 2x - 1$. It meets the $x$-axis three times, so it has three zeros.\n\nThe calculator calls a zero a **root**, so the command is ROOT."
    },
    {
     "k": "text",
     "h": "Do it on your calculator",
     "t": "Find the zeros of $f(x) = 0.5x^3 - 2x - 1$. Way 1 works for every function. Way 2 is quick, but it works only for polynomials.\n\n[[gdc graph-zeros]]"
    },
    {
     "k": "text",
     "h": "What to write on paper",
     "t": "- **what you solved**: $0.5x^3 - 2x - 1 = 0$\n- **every zero, rounded once at the end**: $x = -1.68$, $x = -0.539$ or $x = 2.21$ (3 s.f.)\n\nIn a question about time, length or money, some zeros may not make sense. Write them down, then reject them with a reason: \"$t = -1.79$ is before the start, so $t = 3.42$\"."
    },
    {
     "k": "trap",
     "h": "Watch out: ROOT needs zero on one side",
     "t": "ROOT finds where one graph crosses the $x$-axis. To solve $x^3 = 4x + 2$ with it, first move everything to one side and enter $x^3 - 4x - 2$. If you enter only $x^3$, ROOT answers a different question."
    }
   ],
   "graphs": {},
   "qs": [
    {
     "id": "c5-p1-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "The screen shows $f(x) = \\ln(x + 3) - 1$ after ROOT.\n\n[[lcd z1]]\n\nWhat is the zero of $f$, to 3 significant figures?",
     "opts": [
      {
       "t": "$x = -0.28$",
       "fb": "Count the digits from the $2$. This answer has only two of them.",
       "ok": false,
       "y": "Rounded to 2 significant figures, or to 2 decimal places."
      },
      {
       "t": "$x = 0.282$",
       "fb": "Look at the sign on the screen, and at which side of the $y$-axis the cross is on.",
       "ok": false,
       "y": "Lost the negative sign when copying the value."
      },
      {
       "t": "$x = -0.282$",
       "fb": "The graph crosses the $x$-axis there, so this input makes $f(x) = 0$.",
       "ok": true
      },
      {
       "t": "$y = 0$",
       "fb": "Every zero has $y = 0$. The question asks which input gives that output.",
       "ok": false,
       "y": "Gave the output at the crossing, not the input."
      }
     ],
     "sol": [
      {
       "p": "A zero is an input. Find the coordinate on the screen that is the input, and check its sign against the picture."
      },
      {
       "w": "$\\ln(x + 3) - 1 = 0$",
       "r": "Say what the crossing means: the output is $0$.",
       "rules": [
        [
         "Zeros of a function",
         "the $x$-intercepts of $y = f(x)$ are the solutions of $f(x) = 0$",
         "$f(x) = \\ln(x + 3) - 1$"
        ]
       ],
       "y": "The height of the graph is the output, and it is $0$ exactly on the $x$-axis."
      },
      {
       "w": "$x = -0.282$ $(-0.28171\\ldots)$",
       "r": "Read the $\\text{X}$ value and round it to 3 significant figures.",
       "rules": [
        [
         "Significant figures",
         "count from the first digit that is not zero; round up when the next digit is $5$ or more",
         "count from the $2$: $0.2817\\ldots$ rounds to $0.282$"
        ]
       ],
       "y": "Zeros in front only place the decimal point, and a next digit of $5$ or more is at least halfway to the next value."
      },
      {
       "k": "By algebra, $\\ln(x + 3) = 1$ gives $x = e - 3 = -0.28171\\ldots$"
      }
     ],
     "marks": 1
    },
    {
     "id": "c5-p1-m2",
     "type": "mcq",
     "kind": "First step",
     "stem": "A student wants to solve $x^3 = 4x + 2$ with ROOT. What should go in $\\text{Y1}$?",
     "opts": [
      {
       "t": "$x^3 - 4x + 2$",
       "fb": "Check the sign of the $2$ after it moves to the other side.",
       "ok": false,
       "y": "Subtracted $4x$ but forgot to subtract the $2$ as well."
      },
      {
       "t": "$x^3$",
       "fb": "Its only zero is $x = 0$, which does not make the two sides equal.",
       "ok": false,
       "y": "Entered one side only, so the other side was ignored."
      },
      {
       "t": "$x^3 - 4x - 2$",
       "fb": "Its zeros are exactly the values of $x$ for which the two sides are equal.",
       "ok": true
      },
      {
       "t": "$x^3 + 4x + 2$",
       "fb": "Both terms on the right have to be subtracted.",
       "ok": false,
       "y": "Copied the terms across without changing their signs."
      }
     ],
     "sol": [
      {
       "p": "ROOT looks for an output of $0$. So rewrite the equation until one side is $0$."
      },
      {
       "w": "$x^3 - 4x - 2 = 0$",
       "r": "Subtract $4x$ and $2$ from both sides.",
       "rules": [
        [
         "Zeros of a function",
         "the $x$-intercepts of $y = f(x)$ are the solutions of $f(x) = 0$",
         "$f(x) = x^3 - 4x - 2$"
        ]
       ],
       "y": "The height of the graph is the output, and it is $0$ exactly on the $x$-axis."
      },
      {
       "w": "Enter $x^3 - 4x - 2$ as $\\text{Y1}$",
       "r": "Draw the side that is not $0$."
      },
      {
       "k": "Test a number in both forms: at $x = 1$, $x^3 - (4x + 2) = 1 - 6 = -5$, and $1^3 - 4(1) - 2 = -5$."
      }
     ],
     "marks": 1
    },
    {
     "id": "c5-p1-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student draws $f(x) = 0.2x^3 - 1.6x^2 - 0.2x + 1.6$ and writes \"the zeros are $-1$ and $1$\".\n\n[[lcd z3]]\n\nWhat is wrong with this answer?",
     "opts": [
      {
       "t": "There may be more zeros outside the window",
       "fb": "The curve is still going down where it leaves the screen. A cubic with a positive $x^3$ term has to come up again on the right.",
       "ok": true
      },
      {
       "t": "The zeros should be read from the $y$-axis",
       "fb": "The $y$-axis shows the output at $x = 0$.",
       "ok": false,
       "y": "Mixed up the $y$-intercept with the zeros."
      },
      {
       "t": "Nothing, because the screen shows two crossings",
       "fb": "The screen shows only $x$-values from $-6.3$ to $6.3$ and $y$-values from $-3.1$ to $3.1$.",
       "ok": false,
       "y": "Took the window for the whole graph."
      },
      {
       "t": "$1$ is not a zero",
       "fb": "Put it in: $0.2 - 1.6 - 0.2 + 1.6 = 0$.",
       "ok": false,
       "y": "Doubted a value that can be tested in one line."
      }
     ],
     "sol": [
      {
       "p": "Ask what the graph does after it leaves the screen, using what you know about its shape."
      },
      {
       "w": "The $x^3$ term is positive, so the graph ends by rising.",
       "r": "Compare the shape on the screen with the shape of a cubic.",
       "rules": [
        [
         "Zeros and turns",
         "degree $n$ allows at most $n$ zeros and $n - 1$ turning points",
         "$n = 3$, so there can be up to $3$ zeros"
        ]
       ],
       "y": "Each zero uses up one factor of $x$, and a polynomial of degree $n$ has room for only $n$ of them."
      },
      {
       "f": "[[lcd z3-wide]]",
       "c": "With $-4 \\le x \\le 10$ and $-18 \\le y \\le 12$, the third crossing is on the screen."
      },
      {
       "w": "$x = -1$, $x = 1$ or $x = 8$",
       "r": "Press {{F5}} {{F1}} (ROOT), then the right arrow for each next zero.",
       "rules": [
        [
         "Viewing window",
         "choose $x$ values that cover the inputs and $y$ values that cover the outputs you need",
         "inputs up to $10$ and outputs down to $-18$"
        ]
       ],
       "y": "The screen shows only the part of the graph inside the window, so features outside it are invisible."
      },
      {
       "k": "It factors: $0.2(x - 8)(x - 1)(x + 1)$ gives $0.2x^3 - 1.6x^2 - 0.2x + 1.6$."
      }
     ],
     "marks": 1
    },
    {
     "id": "c5-p1-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "A ball is thrown up from $2$ meters. Its height is $h(t) = 2 + 15t - 4.9t^2$ meters after $t$ seconds. ROOT gives $-0.12798$ and $3.18920$. Which conclusion is correct?",
     "opts": [
      {
       "t": "It is in the air for $3.32$ seconds",
       "fb": "This is the distance between the two zeros. The ball leaves the hand at $t = 0$.",
       "ok": false,
       "y": "Subtracted the zeros, as if the throw began at $t = -0.128$."
      },
      {
       "t": "It lands after $3.19$ seconds",
       "fb": "The height is $0$ when the ball lands, and the time must be after the throw.",
       "ok": true
      },
      {
       "t": "It lands after $0.128$ seconds",
       "fb": "A negative time cannot be turned into a positive one. It is a different input.",
       "ok": false,
       "y": "Dropped the negative sign to make the first answer look possible."
      },
      {
       "t": "It lands after $3.19$ seconds or $-0.128$ seconds",
       "fb": "The ball lands once, and time starts at $t = 0$.",
       "ok": false,
       "y": "Solved the equation but did not go back to the situation."
      }
     ],
     "sol": [
      {
       "p": "Both values solve the equation. Decide which one fits a ball that is thrown at $t = 0$."
      },
      {
       "w": "$h(t) = 0$",
       "r": "Say what landing means for the height.",
       "rules": [
        [
         "Zeros of a function",
         "the $x$-intercepts of $y = f(x)$ are the solutions of $f(x) = 0$",
         "$f(t) = 2 + 15t - 4.9t^2$"
        ]
       ],
       "y": "The height of the graph is the output, and it is $0$ exactly on the $x$-axis."
      },
      {
       "w": "$t = 3.19$ $(3.18920\\ldots)$ seconds",
       "r": "Reject $t = -0.128$, because it is before the throw."
      },
      {
       "k": "After $3$ seconds the height is $2 + 45 - 44.1 = 2.9$ m, so landing a little later makes sense."
      }
     ],
     "marks": 1
    },
    {
     "id": "c5-p1-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Two zeros",
     "stem": "Let $f(x) = 2^x - x - 4$.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find the two zeros of $f$ to 3 significant figures.",
       "sol": [
        {
         "p": "The unknown is both in an exponent and outside it, so algebra will not give $x$. Draw the graph and look for its crossings with the $x$-axis."
        },
        {
         "w": "$2^x - x - 4 = 0$",
         "r": "Write the equation that a zero has to satisfy.",
         "m": "M1",
         "rules": [
          [
           "Zeros of a function",
           "the $x$-intercepts of $y = f(x)$ are the solutions of $f(x) = 0$",
           "$f(x) = 2^x - x - 4$"
          ]
         ],
         "y": "The height of the graph is the output, and it is $0$ exactly on the $x$-axis."
        },
        {
         "f": "[[lcd zb-1]]",
         "c": "Draw $y = 2^x - x - 4$ and press {{F5}} {{F1}} (ROOT)."
        },
        {
         "w": "$x = -3.93$ $(-3.9346\\ldots)$",
         "r": "Read the first zero and round it.",
         "m": "A1"
        },
        {
         "f": "[[lcd zb-2]]",
         "c": "Press the right arrow for the next zero."
        },
        {
         "w": "$x = 2.76$ $(2.7562\\ldots)$",
         "r": "Read the second zero and round it.",
         "m": "A1"
        },
        {
         "k": "$2^{2.7562} \\approx 6.756$ and $2.7562 + 4 \\approx 6.756$, so the difference is $0$."
        }
       ],
       "ans": "$x = -3.93$ and $x = 2.76$"
      }
     ],
     "marks": 3
    },
    {
     "id": "c5-p1-f2",
     "type": "frq",
     "level": "On-level",
     "title": "A stone from a cliff",
     "stem": "A stone is thrown up from the top of a cliff that is $30$ meters above the sea. Its height above the sea after $t$ seconds is $h(t) = 30 + 8t - 4.9t^2$ meters.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find when the stone hits the sea.",
       "sol": [
        {
         "p": "At the sea the height is $0$, so the time is a zero of $h$. Only a time after the throw can be the answer."
        },
        {
         "w": "$30 + 8t - 4.9t^2 = 0$",
         "r": "Set the height equal to $0$.",
         "m": "M1",
         "rules": [
          [
           "Zeros of a function",
           "the $x$-intercepts of $y = f(x)$ are the solutions of $f(x) = 0$",
           "$f(t) = 30 + 8t - 4.9t^2$"
          ]
         ],
         "y": "The height of the graph is the output, and it is $0$ exactly on the $x$-axis."
        },
        {
         "f": "[[lcd zo-1]]",
         "c": "Enter it with $x$ for $t$. Window: $-3 \\le x \\le 5$, $-15 \\le y \\le 40$. ROOT gives the zero on the left first."
        },
        {
         "f": "[[lcd zo-2]]",
         "c": "Press the right arrow for the second zero."
        },
        {
         "w": "$t = -1.79$ or $t = 3.42$ $(3.4218\\ldots)$",
         "r": "Read both zeros.",
         "m": "A1"
        },
        {
         "w": "$t = 3.42$ seconds",
         "r": "Reject $t = -1.79$, because it is before the throw.",
         "m": "R1"
        },
        {
         "k": "By the quadratic formula, $t = \\dfrac{8 + \\sqrt{64 + 588}}{9.8} \\approx 3.42$."
        }
       ],
       "ans": "$t = 3.42$ seconds"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "A boat has a deck $6$ meters above the sea. Write down the function whose zero gives the time when the stone is $6$ meters above the sea, and find that time.",
       "sol": [
        {
         "p": "The height should now be $6$, not $0$. Move the $6$ to the other side so that ROOT can still be used."
        },
        {
         "w": "$30 + 8t - 4.9t^2 - 6 = 24 + 8t - 4.9t^2$",
         "r": "Subtract $6$, so that the new function is $0$ when the height is $6$.",
         "m": "M1",
         "rules": [
          [
           "Zeros of a function",
           "the $x$-intercepts of $y = f(x)$ are the solutions of $f(x) = 0$",
           "$f(t) = 24 + 8t - 4.9t^2$"
          ]
         ],
         "y": "The height of the graph is the output, and it is $0$ exactly on the $x$-axis."
        },
        {
         "w": "$t = 3.17$ $(3.1748\\ldots)$ seconds",
         "r": "Use ROOT again and keep the zero after the throw.",
         "m": "A1"
        },
        {
         "k": "This is a little before $3.42$ seconds, which is right, because the stone passes the deck before it reaches the sea."
        }
       ],
       "ans": "$f(t) = 24 + 8t - 4.9t^2$, and $t = 3.17$ seconds"
      }
     ],
     "marks": 5
    },
    {
     "id": "c5-p1-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "How long a medicine works",
     "stem": "After $t$ hours, the concentration of a medicine in the blood is $C(t) = 8te^{-0.6t}$ milligrams per liter. The medicine works while the concentration is at least $2$ milligrams per liter.",
     "parts": [
      {
       "label": "a",
       "marks": 1,
       "text": "Write down a function whose zeros are the times when the concentration is exactly $2$ milligrams per liter.",
       "sol": [
        {
         "p": "ROOT finds an output of $0$. Look for a function that is $0$ exactly when $C(t)$ is $2$."
        },
        {
         "w": "$f(t) = 8te^{-0.6t} - 2$",
         "r": "Subtract $2$ from the concentration.",
         "m": "A1",
         "rules": [
          [
           "Zeros of a function",
           "the $x$-intercepts of $y = f(x)$ are the solutions of $f(x) = 0$",
           "$f(t) = 0$ when $C(t) = 2$"
          ]
         ],
         "y": "The height of the graph is the output, and it is $0$ exactly on the $x$-axis."
        },
        {
         "k": "If the concentration is above $2$, then $f(t)$ is positive, and if it is below $2$, then $f(t)$ is negative."
        }
       ],
       "ans": "$f(t) = 8te^{-0.6t} - 2$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Find the two times when the concentration is $2$ milligrams per liter.",
       "sol": [
        {
         "p": "The concentration rises and then falls, so expect one crossing on the way up and one on the way down."
        },
        {
         "w": "$8te^{-0.6t} - 2 = 0$",
         "r": "Enter $y = 8xe^{-0.6x} - 2$. Window: $0 \\le x \\le 10$, $-4 \\le y \\le 5$.",
         "m": "M1",
         "rules": [
          [
           "Zeros of a function",
           "the $x$-intercepts of $y = f(x)$ are the solutions of $f(x) = 0$",
           "$f(t) = 8te^{-0.6t} - 2$"
          ]
         ],
         "y": "The height of the graph is the output, and it is $0$ exactly on the $x$-axis."
        },
        {
         "f": "[[lcd zc-1]]",
         "c": "The first zero, on the way up."
        },
        {
         "w": "$t = 0.299$ $(0.29915\\ldots)$ hours",
         "r": "Read the first value.",
         "m": "A1"
        },
        {
         "f": "[[lcd zc-2]]",
         "c": "Press the right arrow for the second zero, on the way down."
        },
        {
         "w": "$t = 4.99$ $(4.9893\\ldots)$ hours",
         "r": "Read the second value.",
         "m": "A1"
        },
        {
         "k": "$C(4.9893) = 8(4.9893)e^{-2.9936} \\approx 39.91 \\times 0.0501 \\approx 2.00$."
        }
       ],
       "ans": "$t = 0.299$ hours and $t = 4.99$ hours"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Find for how long the medicine works. Give your answer in hours and minutes, to the nearest minute.",
       "sol": [
        {
         "p": "It works while the graph of $C(t) - 2$ is on or above the axis, which is the time between the two zeros."
        },
        {
         "w": "$4.9893\\ldots - 0.29915\\ldots = 4.6901\\ldots$ hours",
         "r": "Subtract the unrounded times.",
         "m": "M1",
         "rules": [
          [
           "Keep unrounded values",
           "store a value and use every digit until the final answer",
           "use $4.9893\\ldots$ and $0.29915\\ldots$"
          ]
         ],
         "y": "A small rounding error grows when the number is multiplied or raised to a power."
        },
        {
         "w": "$0.6901\\ldots \\times 60 = 41.4\\ldots$, so $4$ hours $41$ minutes",
         "r": "Change the decimal part into minutes.",
         "m": "A1"
        },
        {
         "k": "$4$ hours $41$ minutes is $4 + \\frac{41}{60} \\approx 4.68$ hours, close to $4.69$."
        }
       ],
       "ans": "$4$ hours $41$ minutes"
      }
     ],
     "marks": 6
    }
   ],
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
