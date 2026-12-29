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
   "skills": "G-Solv MAX, MIN",
   "topic": "Points on a graph",
   "uses": [],
   "goal": "Find the highest or lowest point of a curve, and decide which coordinate answers the question.",
   "blocks": [
    {
     "k": "text",
     "h": "When to use it",
     "t": "A maximum point is higher than the points beside it. A minimum point is lower than the points beside it. Use G-Solv when a question asks for:\n\n- \"the coordinates of the maximum point\" or \"the vertex\"\n- \"the greatest profit\", \"the least cost\" or \"the largest area\"\n- \"the range of $f$\", which starts or ends at a highest or lowest point\n\n[[plot -2 4 -4 10 | fn -x^3+3x^2+2x-1 | dots -0.291,-1.303 2.291,7.303 | tag -0.291,-1.303 s minimum | tag 2.291,7.303 n maximum | step 1 2]]\n\nThis is $y = -x^3 + 3x^2 + 2x - 1$. It has one minimum point and one maximum point.\n\nEach point has two coordinates, and they answer different questions. The $y$-coordinate is the greatest or least value. The $x$-coordinate is where, or when, it happens."
    },
    {
     "k": "text",
     "h": "Do it on your calculator",
     "t": "Find the maximum and minimum points of $y = -x^3 + 3x^2 + 2x - 1$. The first window is too small for this graph, so the guide sets the window before drawing.\n\n[[gdc graph-max-min]]"
    },
    {
     "k": "text",
     "h": "What to write on paper",
     "t": "- **the function**, or a quick sketch with the point marked\n- **the name of the point**: \"maximum point at\"\n- **both coordinates, rounded**: $(2.29, 7.30)$ and $(-0.291, -1.30)$ (3 s.f.)\n\nIf the question asks for a greatest value, finish with a sentence: \"The greatest height is $7.30$ m, after $2.29$ s.\""
    },
    {
     "k": "trap",
     "h": "Watch out: the ends of an interval",
     "t": "MAX finds a point where the graph turns. On an interval such as $0 \\le x \\le 5$, the greatest value may be at an end, where the graph does not turn. Work out the function at both ends and compare."
    }
   ],
   "graphs": {},
   "qs": [
    {
     "id": "c5-p2-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "A shop sells a drink for $x$ dollars. Its daily profit is $P(x) = -2x^2 + 17x - 20$ dollars. The screen shows the graph after MAX.\n\n[[lcd m1]]\n\nWhat is the greatest daily profit?",
     "opts": [
      {
       "t": "$4.25$ dollars",
       "fb": "This is the price that gives the greatest profit.",
       "ok": false,
       "y": "Read the $x$-coordinate, which says where the maximum is, not how big it is."
      },
      {
       "t": "$20.375$ dollars",
       "fb": "Adding a price to a profit does not mean anything here.",
       "ok": false,
       "y": "Added the two coordinates of the point."
      },
      {
       "t": "$16.125$ dollars, or about $16.13$ dollars",
       "fb": "The profit is the output, so it is the $y$-coordinate of the highest point.",
       "ok": true
      },
      {
       "t": "$68.53$ dollars",
       "fb": "The profit is already given by $P$, so there is nothing to multiply.",
       "ok": false,
       "y": "Multiplied price by profit, as if $y$ were a number of drinks."
      }
     ],
     "sol": [
      {
       "p": "The point has two numbers. Decide which axis shows the profit."
      },
      {
       "w": "Maximum point $(4.25, 16.125)$",
       "r": "Read both coordinates from the bottom of the screen.",
       "rules": [
        [
         "Vertex of a parabola",
         "opens upward: the vertex is the lowest point; opens downward: the highest",
         "the $x^2$ term is negative, so it opens downward"
        ]
       ],
       "y": "A parabola turns only once, and it turns at its vertex."
      },
      {
       "w": "$P = 16.125 \\approx 16.13$ dollars",
       "r": "The output of $P$ is the profit, so give the $y$-coordinate."
      },
      {
       "k": "The profit is lower on each side: $P(4) = 16$ and $P(4.5) = 16$."
      }
     ],
     "marks": 1
    },
    {
     "id": "c5-p2-m2",
     "type": "mcq",
     "kind": "First step",
     "stem": "A student draws $y = x^2 - 12x + 40$ in the starting window, $-6.3 \\le x \\le 6.3$ and $-3.1 \\le y \\le 3.1$, and sees no graph. The student wants the minimum point. What should be done first?",
     "opts": [
      {
       "t": "Choose MAX, not MIN",
       "fb": "The $x^2$ term is positive, so the graph opens upward.",
       "ok": false,
       "y": "Changed the command, although the window was the problem."
      },
      {
       "t": "Change the window so that it contains the point $(6, 4)$",
       "fb": "The lowest point is at $x = 6$ with height $4$, just above the top of this screen.",
       "ok": true
      },
      {
       "t": "Write that there is no minimum",
       "fb": "Every parabola that opens upward has a lowest point.",
       "ok": false,
       "y": "Took \"not on the screen\" to mean \"does not exist\"."
      },
      {
       "t": "Choose MIN at once",
       "fb": "The calculator looks for the point in the window, and there is no graph in it.",
       "ok": false,
       "y": "Went to G-Solv before the point was on the screen."
      }
     ],
     "sol": [
      {
       "p": "The point must be on the screen first. Work out roughly where the parabola turns."
      },
      {
       "w": "$x = -\\dfrac{b}{2a} = -\\dfrac{-12}{2(1)} = 6$",
       "r": "Find the axis of symmetry.",
       "rules": [
        [
         "Axis of symmetry",
         "$x = -\\dfrac{b}{2a}$",
         "$a = 1$, $b = -12$"
        ]
       ],
       "y": "The two roots in the quadratic formula sit equally far on each side of $x = -\\dfrac{b}{2a}$."
      },
      {
       "w": "$y = 6^2 - 12(6) + 40 = 4$",
       "r": "Find the height there.",
       "rules": [
        [
         "Evaluating an expression",
         "replace each variable with its value, then follow the order of operations",
         "$x = 6$"
        ]
       ],
       "y": "The expression is a set of instructions, and the values say what to apply them to."
      },
      {
       "w": "For example, $-2 \\le x \\le 14$ and $-4 \\le y \\le 20$",
       "r": "Choose a window with this point well inside it.",
       "rules": [
        [
         "Viewing window",
         "choose $x$ values that cover the inputs and $y$ values that cover the outputs you need",
         "it must contain $(6, 4)$"
        ]
       ],
       "y": "The screen shows only the part of the graph inside the window, so features outside it are invisible."
      },
      {
       "k": "The top of the starting window is $y = 3.1$, and the lowest point is at $y = 4$, so an empty screen is what to expect."
      }
     ],
     "marks": 1
    },
    {
     "id": "c5-p2-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student wants the greatest value of $f(x) = x^3 - 6x^2 + 9x + 1$ for $0 \\le x \\le 5$. MAX gives this screen, and the student answers $5$.\n\n[[lcd m3]]\n\nWhat is the correct greatest value?",
     "opts": [
      {
       "t": "$1$",
       "fb": "This is the $x$-coordinate of the turning point, and also the value at $x = 0$.",
       "ok": false,
       "y": "Read the wrong coordinate."
      },
      {
       "t": "There is no greatest value, because the graph keeps rising",
       "fb": "The interval stops at $x = 5$, so the graph stops there too.",
       "ok": false,
       "y": "Forgot that the interval has an end."
      },
      {
       "t": "$5$, because MAX gives the greatest value",
       "fb": "Look at the right side of the screen. The graph goes above this point.",
       "ok": false,
       "y": "Took a local maximum for the greatest value on the interval."
      },
      {
       "t": "$21$",
       "fb": "The graph is higher at the end $x = 5$ than at the turning point.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "The question gives an interval. Compare the turning point with both ends."
      },
      {
       "w": "Turning point: $f(1) = 5$",
       "r": "Read this value from the screen.",
       "rules": [
        [
         "Local and global extrema",
         "a local maximum or minimum is the highest or lowest point near it, a global one is the highest or lowest on the whole domain",
         "$(1, 5)$ is higher than the points beside it, but that is all"
        ]
       ],
       "y": "Nearby is a smaller set than everywhere, so a graph can have several local ones."
      },
      {
       "w": "$f(0) = 1$ and $f(5) = 125 - 150 + 45 + 1 = 21$",
       "r": "Work out the function at both ends.",
       "rules": [
        [
         "Evaluating an expression",
         "replace each variable with its value, then follow the order of operations",
         "$x = 0$ and $x = 5$"
        ]
       ],
       "y": "The expression is a set of instructions, and the values say what to apply them to."
      },
      {
       "w": "The greatest value is $21$, at $x = 5$.",
       "r": "Choose the largest of $5$, $1$ and $21$."
      },
      {
       "k": "On the screen the curve leaves the window near the top right corner, well above the marked point."
      }
     ],
     "marks": 1
    },
    {
     "id": "c5-p2-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "For $f(x) = x^2 - 2.6x + 4$, MIN gives $\\text{X} = 1.3$ and $\\text{Y} = 2.31$. What is the range of $f$?",
     "opts": [
      {
       "t": "$f(x) \\ge 1.3$",
       "fb": "This uses the $x$-coordinate of the lowest point.",
       "ok": false,
       "y": "Used the place of the minimum in place of its value."
      },
      {
       "t": "$f(x) \\le 2.31$",
       "fb": "The parabola opens upward, so the other outputs are larger.",
       "ok": false,
       "y": "Turned the inequality the wrong way, as for a maximum."
      },
      {
       "t": "$x \\ge 1.3$",
       "fb": "The range is about outputs, and $x$ is the input.",
       "ok": false,
       "y": "Gave a set of inputs, starting at the lowest point."
      },
      {
       "t": "$f(x) \\ge 2.31$",
       "fb": "The outputs start at the lowest value, $2.31$, and go up from there.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "The range is the set of all heights of the graph. Start from the lowest one."
      },
      {
       "w": "Minimum point $(1.3, 2.31)$",
       "r": "Write down the lowest point.",
       "rules": [
        [
         "Vertex of a parabola",
         "opens upward: the vertex is the lowest point; opens downward: the highest",
         "the $x^2$ term is positive, so it opens upward"
        ]
       ],
       "y": "A parabola turns only once, and it turns at its vertex."
      },
      {
       "w": "$f(x) \\ge 2.31$",
       "r": "All other points are higher, so give every output from $2.31$ up.",
       "rules": [
        [
         "Domain and range",
         "domain: all the inputs ($x$-values); range: all the outputs ($y$-values)",
         "the lowest output is $2.31$"
        ]
       ],
       "y": "The domain is read along the horizontal axis and the range along the vertical one."
      },
      {
       "k": "One output is $f(0) = 4$, and $4 \\ge 2.31$."
      }
     ],
     "marks": 1
    },
    {
     "id": "c5-p2-f1",
     "type": "frq",
     "level": "Basic",
     "title": "One minimum point",
     "stem": "Let $f(x) = e^x - 4x$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the coordinates of the minimum point of the graph of $f$, to 3 significant figures.",
       "sol": [
        {
         "p": "The graph falls while $4x$ grows faster than $e^x$, then rises. So there is one lowest point to find."
        },
        {
         "w": "Draw $y = e^x - 4x$",
         "r": "Enter it as $\\text{Y1}$, press {{F6}}, then choose G-SOLV, MIN.",
         "m": "M1",
         "rules": [
          [
           "Local and global extrema",
           "a local maximum or minimum is the highest or lowest point near it, a global one is the highest or lowest on the whole domain",
           "look for the lowest point on the screen"
          ]
         ],
         "y": "Nearby is a smaller set than everywhere, so a graph can have several local ones."
        },
        {
         "f": "[[lcd mb]]",
         "c": "The starting window already shows it."
        },
        {
         "w": "$(1.39, -1.55)$ from $x = 1.3862\\ldots$, $y = -1.5451\\ldots$",
         "r": "Read both coordinates and round them.",
         "m": "A1"
        },
        {
         "k": "Points on each side are higher: $f(1) = e - 4 \\approx -1.28$ and $f(2) = e^2 - 8 \\approx -0.61$."
        }
       ],
       "ans": "$(1.39, -1.55)$"
      }
     ],
     "marks": 2
    },
    {
     "id": "c5-p2-f2",
     "type": "frq",
     "level": "On-level",
     "title": "The largest box",
     "stem": "A sheet of card is $30$ cm long and $20$ cm wide. A square of side $x$ cm is cut from each corner, and the sides are folded up to make an open box.\n\n[[geo auto 300 220 | plain 0,0 30,0 30,20 0,20 | part 0,0 5,0 5,5 0,5 | part 25,0 30,0 30,5 25,5 | part 25,15 30,15 30,20 25,20 | part 0,15 5,15 5,20 0,20 | dash 5,5 25,5 | dash 25,5 25,15 | dash 25,15 5,15 | dash 5,15 5,5 | side 0,20 30,20 30 cm | side 0,0 0,20 20 cm | side 5,5 5,0 x | side 25,5 30,5 x]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Show that the volume of the box is $V = 4x^3 - 100x^2 + 600x$ cubic centimeters.",
       "sol": [
        {
         "p": "The height of the box is the side of the square. The base loses two squares along each side."
        },
        {
         "w": "Length $30 - 2x$, width $20 - 2x$, height $x$",
         "r": "Take $2x$ from each side of the card, because a square is cut at both ends.",
         "m": ""
        },
        {
         "w": "$V = x(30 - 2x)(20 - 2x)$",
         "r": "Multiply length, width and height.",
         "m": "M1",
         "rules": [
          [
           "Prism volume",
           "$V = Bh$, where $B$ is the area of the base",
           "$B = (30 - 2x)(20 - 2x)$ and $h = x$"
          ]
         ],
         "y": "A prism is the same slice repeated up through its height."
        },
        {
         "w": "$= x(600 - 60x - 40x + 4x^2)$",
         "r": "Multiply the two brackets.",
         "m": "A1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "each term in $30 - 2x$ multiplies each term in $20 - 2x$"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "w": "$= 4x^3 - 100x^2 + 600x$",
         "r": "Multiply by $x$ and write the powers in order.",
         "m": "AG",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "$x$ multiplies all four terms"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "k": "At $x = 1$ the box is $28$ by $18$ by $1$, so $V = 504$, and $4 - 100 + 600 = 504$."
        }
       ],
       "ans": "$V = 4x^3 - 100x^2 + 600x$"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "Explain why $0 < x < 10$.",
       "sol": [
        {
         "p": "Every side of the box has to be longer than $0$. Look for the side that runs out first."
        },
        {
         "w": "The width $20 - 2x$ must be positive, so $x < 10$. The height $x$ must be positive, so $x > 0$.",
         "r": "Make each length positive.",
         "m": "R1"
        },
        {
         "k": "At $x = 10$ the two cuts of $10$ cm use up the whole width of $20$ cm."
        }
       ],
       "ans": "The height needs $x > 0$ and the width needs $20 - 2x > 0$, so $x < 10$."
      },
      {
       "label": "c",
       "marks": 3,
       "text": "Find the largest possible volume, and the value of $x$ that gives it.",
       "sol": [
        {
         "p": "Draw $V$ only for the values of $x$ that are possible. The greatest volume is the height of the highest point."
        },
        {
         "w": "Draw $y = 4x^3 - 100x^2 + 600x$ with $0 \\le x \\le 10$ and $-250 \\le y \\le 1200$",
         "r": "Use the values of $x$ that are possible for the window.",
         "m": "M1",
         "rules": [
          [
           "Viewing window",
           "choose $x$ values that cover the inputs and $y$ values that cover the outputs you need",
           "inputs from $0$ to $10$, outputs up to about $1100$"
          ]
         ],
         "y": "The screen shows only the part of the graph inside the window, so features outside it are invisible."
        },
        {
         "f": "[[lcd mo]]",
         "c": "Press {{F5}} {{F2}} (MAX)."
        },
        {
         "w": "$x = 3.92$ $(3.9237\\ldots)$ cm",
         "r": "The $x$-coordinate is the side of the square.",
         "m": "A1"
        },
        {
         "w": "$V = 1060$ $(1056.3\\ldots)$ cm³",
         "r": "The $y$-coordinate is the volume.",
         "m": "A1"
        },
        {
         "k": "With $x = 4$ the box is $22$ by $12$ by $4$, so $V = 1056$, just below the maximum."
        }
       ],
       "ans": "$V = 1060$ cm³ (3 s.f.), when $x = 3.92$ cm"
      }
     ],
     "marks": 6
    },
    {
     "id": "c5-p2-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "How many solutions?",
     "stem": "Let $f(x) = x^4 - 5x^2 + 2x + 3$.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find the coordinates of the three turning points of the graph of $f$.",
       "sol": [
        {
         "p": "A curve with $x^4$ can fall, rise, fall and rise again. So expect two minimum points with a maximum point between them."
        },
        {
         "w": "Draw $y = x^4 - 5x^2 + 2x + 3$ with $-4 \\le x \\le 4$ and $-9 \\le y \\le 8$",
         "r": "Choose a window that shows the whole W shape.",
         "m": "",
         "rules": [
          [
           "Zeros and turns",
           "degree $n$ allows at most $n$ zeros and $n - 1$ turning points",
           "$n = 4$, so at most $3$ turning points"
          ]
         ],
         "y": "Each zero uses up one factor of $x$, and a polynomial of degree $n$ has room for only $n$ of them."
        },
        {
         "f": "[[lcd ma-1]]",
         "c": "MIN gives the lowest point on the left first."
        },
        {
         "w": "$(-1.67, -6.51)$",
         "r": "Read the first minimum point.",
         "m": "A1"
        },
        {
         "f": "[[lcd ma-2]]",
         "c": "Press the right arrow for the other minimum point."
        },
        {
         "w": "$(1.47, -0.195)$",
         "r": "Read the second minimum point.",
         "m": "A1"
        },
        {
         "f": "[[lcd ma-3]]",
         "c": "Draw again and choose MAX."
        },
        {
         "w": "$(0.203, 3.20)$",
         "r": "Read the maximum point.",
         "m": "A1"
        },
        {
         "k": "The maximum is between the two minimum points, because $-1.67 < 0.203 < 1.47$."
        }
       ],
       "ans": "$(-1.67, -6.51)$, $(0.203, 3.20)$ and $(1.47, -0.195)$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "The equation $f(x) = k$ has exactly four solutions. Find the possible values of $k$.",
       "sol": [
        {
         "p": "Picture a horizontal line at height $k$ moving up the graph. Count how often it meets the W shape."
        },
        {
         "f": "[[plot -3 3 -8 6 | fn x^4-5x^2+2x+3 | fd 1.5 | tag 2.6,1.5 s y = k | dots -1.673,-6.507 0.203,3.202 1.470,-0.195 | step 1 2]]",
         "c": "Each solution is a point where the line $y = k$ meets the graph."
        },
        {
         "w": "The line must be above the higher minimum point, so $k > -0.195$.",
         "r": "Below that height the line misses the right side of the W.",
         "m": "M1",
         "rules": [
          [
           "Intersections",
           "$f(x) = g(x)$ where the two graphs meet; the solutions are the $x$-values",
           "$f(x)$ and $g(x) = k$"
          ]
         ],
         "y": "At a meeting point both graphs have the same height for the same input."
        },
        {
         "w": "The line must be below the maximum point, so $k < 3.20$.",
         "r": "Above that height the line meets only the two outer arms.",
         "m": "M1",
         "rules": [
          [
           "Intersections",
           "$f(x) = g(x)$ where the two graphs meet; the solutions are the $x$-values",
           "$f(x)$ and $g(x) = k$"
          ]
         ],
         "y": "At a meeting point both graphs have the same height for the same input."
        },
        {
         "w": "$-0.195 < k < 3.20$",
         "r": "Put the two conditions together.",
         "m": "A1"
        },
        {
         "n": "At $k = -0.195$ or $k = 3.20$ (the unrounded values) the line touches a turning point, so there are only three solutions."
        },
        {
         "k": "Try $k = 3$: then $x(x^3 - 5x + 2) = 0$, which gives $x = 0$, $x = 2$ and $x = -1 \\pm \\sqrt{2}$. That is four solutions."
        }
       ],
       "ans": "$-0.195 < k < 3.20$"
      }
     ],
     "marks": 6
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 3,
   "title": "Find x for a given y",
   "skills": "G-Solv X-CAL",
   "topic": "Points on a graph",
   "uses": [],
   "goal": "Find the input that gives a known output, and read every answer that fits the question.",
   "blocks": [
    {
     "k": "text",
     "h": "When to use it",
     "t": "Use X-CAL when you know the output of a function and need the input. Questions like these ask for it:\n\n- \"When does the temperature reach $50$ degrees?\"\n- \"Find $x$ when $f(x) = 40$\"\n- \"How many years until the population is $1500$?\"\n\n[[plot 0 12 0 130 | fn 120*0.85^x | guide 0,40 6.76,40 | guide 6.76,40 6.76,0 | dots 6.76,40 | step 2 20 | xl t | yl A]]\n\nThis is $A = 120 \\times 0.85^t$, the amount of a medicine in milligrams after $t$ hours. Start at $40$ on the vertical axis, go across to the curve, and go down to read the time. X-CAL does the same thing, with more digits.\n\nIts partner Y-CAL goes the other way: you type $x$, and it gives $y$."
    },
    {
     "k": "text",
     "h": "Do it on your calculator",
     "t": "A patient takes $120$ mg of a medicine. After $t$ hours, $A = 120 \\times 0.85^t$ mg are left. Find when $40$ mg are left. On the calculator, $x$ stands for $t$.\n\n[[gdc graph-x-for-given-y]]"
    },
    {
     "k": "text",
     "h": "What to write on paper",
     "t": "- **the equation you solved**: $120 \\times 0.85^t = 40$\n- **the answer with its unit**: $t = 6.76$ hours (3 s.f.)\n\nThe words \"X-CAL\" are not working. The equation is."
    },
    {
     "k": "trap",
     "h": "Watch out: one output, several inputs",
     "t": "A graph can reach the same height more than once. X-CAL shows the crossing on the left first. Press the right arrow for the others, and then decide which ones answer the question."
    }
   ],
   "graphs": {},
   "qs": [
    {
     "id": "c5-p3-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "A cup of tea cools. Its temperature after $t$ minutes is $T = 22 + 68 \\times 0.93^t$ degrees Celsius. The screen shows the graph after X-CAL.\n\n[[lcd x1]]\n\nWhat does the screen tell you?",
     "opts": [
      {
       "t": "The tea cools by $50$ °C in $12.2$ minutes",
       "fb": "It starts at $22 + 68 = 90$ °C, so it has cooled by $40$ °C.",
       "ok": false,
       "y": "Read the temperature as a change in temperature."
      },
      {
       "t": "The tea is at $50$ °C after about $12.2$ minutes",
       "fb": "The output, $50$, is the temperature. The input, $12.2$, is the time.",
       "ok": true
      },
      {
       "t": "The tea is at $12.2$ °C after $50$ minutes",
       "fb": "Check which axis shows the time.",
       "ok": false,
       "y": "Swapped the input and the output."
      },
      {
       "t": "The tea reaches room temperature after $12.2$ minutes",
       "fb": "The room is at $22$ °C, the value that $T$ gets close to.",
       "ok": false,
       "y": "Took the value on the screen for the final temperature."
      }
     ],
     "sol": [
      {
       "p": "Match each letter on the screen with a quantity in the story."
      },
      {
       "w": "$\\text{X} = t$ and $\\text{Y} = T$",
       "r": "Say what each axis shows."
      },
      {
       "w": "$22 + 68 \\times 0.93^{12.2267\\ldots} = 50$",
       "r": "Write what the marked point means as an equation.",
       "rules": [
        [
         "Evaluating an expression",
         "replace each variable with its value, then follow the order of operations",
         "$t = 12.2267\\ldots$"
        ]
       ],
       "y": "The expression is a set of instructions, and the values say what to apply them to."
      },
      {
       "k": "The tea starts at $90$ °C and cools toward $22$ °C, so $50$ °C after some minutes makes sense."
      }
     ],
     "marks": 1
    },
    {
     "id": "c5-p3-m2",
     "type": "mcq",
     "kind": "First step",
     "stem": "The height of a plant is $h(t) = 5 + 3\\sqrt{t}$ centimeters after $t$ days. Its graph is on the screen. Which command finds the height after $20$ days?",
     "opts": [
      {
       "t": "ROOT",
       "fb": "This finds an input that makes the height $0$.",
       "ok": false,
       "y": "Chose the command for zeros, which needs no typed value."
      },
      {
       "t": "X-CAL, then type $20$",
       "fb": "This finds the day when the height is $20$ cm.",
       "ok": false,
       "y": "Used $20$ as a height, although it is a number of days."
      },
      {
       "t": "MAX",
       "fb": "The height keeps growing, so there is no highest point to find.",
       "ok": false,
       "y": "Read \"find the height\" as \"find the greatest height\"."
      },
      {
       "t": "Y-CAL, then type $20$",
       "fb": "You know the input, $20$ days, and want the output.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Sort the known number first: is $20$ an input or an output?"
      },
      {
       "w": "$t = 20$ is an input, so $y$ is unknown.",
       "r": "Decide what is known and what is wanted.",
       "rules": [
        [
         "Domain and range",
         "domain: all the inputs ($x$-values); range: all the outputs ($y$-values)",
         "days are inputs, heights are outputs"
        ]
       ],
       "y": "The domain is read along the horizontal axis and the range along the vertical one."
      },
      {
       "w": "Y-CAL with $20$ gives $h = 18.4$ $(18.416\\ldots)$ cm",
       "r": "Choose the command named after the letter you want."
      },
      {
       "k": "By hand, $5 + 3\\sqrt{20} \\approx 5 + 3(4.472) = 18.4$."
      }
     ],
     "marks": 1
    },
    {
     "id": "c5-p3-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A ball has height $h = 1.8 + 12t - 4.9t^2$ meters after $t$ seconds. A student wants the time when the ball is at $6$ meters on its way down. X-CAL gives this screen.\n\n[[lcd x3-1]]\n\nWhat should the student do?",
     "opts": [
      {
       "t": "Double the time, to get $0.846$ seconds",
       "fb": "At $0.846$ s the ball is still rising.",
       "ok": false,
       "y": "Thought that the way down takes the same time as the way up from this point."
      },
      {
       "t": "Choose MAX",
       "fb": "That finds the highest point, not a height of $6$ m.",
       "ok": false,
       "y": "Mixed up \"on the way down\" with \"at the top\"."
      },
      {
       "t": "Write $t = 0.423$ seconds",
       "fb": "The graph is rising at the marked point.",
       "ok": false,
       "y": "Stopped at the first answer without looking at the graph."
      },
      {
       "t": "Press the right arrow for the second time",
       "fb": "The first crossing is on the way up. The ball passes $6$ m again on the way down.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "\"On the way down\" is a part of the graph. Look at which side of the highest point the marked point is on."
      },
      {
       "w": "The marked point is on the rising part of the graph.",
       "r": "Compare its place with the highest point.",
       "rules": [
        [
         "Increasing and decreasing",
         "rises left to right: increasing. Falls: decreasing. Give intervals of $x$",
         "the graph rises before the highest point and falls after it"
        ]
       ],
       "y": "The interval says for which inputs it happens, and the graph changes direction only at a turning point."
      },
      {
       "f": "[[lcd x3-2]]",
       "c": "Press the right arrow for the next point with height $6$."
      },
      {
       "w": "$t = 2.03$ $(2.0258\\ldots)$ seconds",
       "r": "Read the time on the falling part."
      },
      {
       "k": "The highest point is at $t = \\dfrac{12}{9.8} \\approx 1.22$ s, halfway between $0.423$ s and $2.03$ s."
      }
     ],
     "marks": 1
    },
    {
     "id": "c5-p3-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "A student draws $y = 4 - x^2$ and uses X-CAL with the value $5$. The calculator finds no answer. What does this mean?",
     "opts": [
      {
       "t": "The answer is $x = 0$",
       "fb": "At $x = 0$ the output is $4$, not $5$.",
       "ok": false,
       "y": "Gave the input of the highest point as the nearest thing to an answer."
      },
      {
       "t": "The window is too small, so a larger window will show the answer",
       "fb": "This is worth checking, but the highest point of this graph is $(0, 4)$.",
       "ok": false,
       "y": "Blamed the window without looking at the shape of the graph."
      },
      {
       "t": "The calculator cannot solve quadratic equations",
       "fb": "It can. For example, the value $3$ gives $x = -1$ and $x = 1$.",
       "ok": false,
       "y": "Took a true answer, \"none\", for a failure."
      },
      {
       "t": "No value of $x$ gives $5$, because the greatest value of $4 - x^2$ is $4$",
       "fb": "The whole graph is below $y = 5$, in any window.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Either the answer is outside the window, or there is none. The shape of the graph tells you which."
      },
      {
       "w": "$x^2 \\ge 0$, so $4 - x^2 \\le 4$",
       "r": "Find the greatest output.",
       "rules": [
        [
         "Vertex of a parabola",
         "opens upward: the vertex is the lowest point; opens downward: the highest",
         "it opens downward, with vertex $(0, 4)$"
        ]
       ],
       "y": "A parabola turns only once, and it turns at its vertex."
      },
      {
       "w": "$5 > 4$, so $4 - x^2 = 5$ has no solution.",
       "r": "Compare the value with the greatest output.",
       "rules": [
        [
         "Domain and range",
         "domain: all the inputs ($x$-values); range: all the outputs ($y$-values)",
         "the range is $y \\le 4$"
        ]
       ],
       "y": "The domain is read along the horizontal axis and the range along the vertical one."
      },
      {
       "k": "By algebra, $4 - x^2 = 5$ gives $x^2 = -1$, which no real number satisfies."
      }
     ],
     "marks": 1
    },
    {
     "id": "c5-p3-f1",
     "type": "frq",
     "level": "Basic",
     "title": "A known output",
     "stem": "Let $f(x) = 0.3x^3 + x$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Solve $f(x) = 2$. Give your answer to 3 significant figures.",
       "sol": [
        {
         "p": "The output is known, $2$, and the input is wanted. That is what X-CAL does."
        },
        {
         "w": "$0.3x^3 + x = 2$",
         "r": "Write the equation. Then draw $y = 0.3x^3 + x$, choose X-CAL and type $2$.",
         "m": "M1",
         "rules": [
          [
           "Intersections",
           "$f(x) = g(x)$ where the two graphs meet; the solutions are the $x$-values",
           "$f(x) = 0.3x^3 + x$ and $g(x) = 2$"
          ]
         ],
         "y": "At a meeting point both graphs have the same height for the same input."
        },
        {
         "f": "[[lcd xb]]",
         "c": "The starting window shows the point."
        },
        {
         "w": "$x = 1.32$ $(1.3161\\ldots)$",
         "r": "Read the $x$-coordinate and round it.",
         "m": "A1"
        },
        {
         "k": "$0.3(1.3161)^3 + 1.3161 \\approx 0.6839 + 1.3161 = 2.000$."
        }
       ],
       "ans": "$x = 1.32$"
      }
     ],
     "marks": 2
    },
    {
     "id": "c5-p3-f2",
     "type": "frq",
     "level": "On-level",
     "title": "A growing village",
     "stem": "The population of a village is modeled by $P = 850 \\times 1.042^t$, where $t$ is the number of years after the start of 2020.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find $t$ when the population is $1500$.",
       "sol": [
        {
         "p": "The output is $1500$ people. Choose a window tall enough to contain that height before drawing."
        },
        {
         "w": "$850 \\times 1.042^t = 1500$",
         "r": "Write the equation. Draw $y = 850 \\times 1.042^x$, choose X-CAL and type $1500$.",
         "m": "M1",
         "rules": [
          [
           "Exponential growth",
           "$y = a(1 + r)^t$, where $r$ is the rate as a decimal",
           "$a = 850$, $1 + r = 1.042$"
          ]
         ],
         "y": "Keeping $100\\%$ and adding the rate multiplies the amount by $1 + r$ in every period."
        },
        {
         "f": "[[lcd xo]]",
         "c": "Window: $0 \\le x \\le 25$, $-400 \\le y \\le 2400$."
        },
        {
         "w": "$t = 13.8$ $(13.805\\ldots)$",
         "r": "Read the $x$-coordinate and round it.",
         "m": "A1"
        },
        {
         "k": "Substitute back: $1.042^{13.805} \\approx 1.765$, and $850 \\times 1.765 \\approx 1500$."
        }
       ],
       "ans": "$t = 13.8$"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "In which year does the population reach $1500$?",
       "sol": [
        {
         "p": "$t = 0$ is the start of 2020, so count whole years from there."
        },
        {
         "w": "$2020 + 13.8 = 2033.8$, so during 2033",
         "r": "Add the years, and keep the year that is in progress.",
         "m": "A1"
        },
        {
         "n": "Do not round $13.8$ up to $14$ here. The start of 2034 is $t = 14$, which is later."
        },
        {
         "k": "$850 \\times 1.042^{13} \\approx 1451$ at the start of 2033, and $850 \\times 1.042^{14} \\approx 1512$ at the start of 2034."
        }
       ],
       "ans": "$2033$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Find how long the population takes to double from its value at the start of 2020.",
       "sol": [
        {
         "p": "Double the starting value gives a new output, so the same method works again."
        },
        {
         "w": "$850 \\times 1.042^t = 1700$",
         "r": "Double the starting value: $2 \\times 850 = 1700$.",
         "m": "M1",
         "rules": [
          [
           "Exponential growth",
           "$y = a(1 + r)^t$, where $r$ is the rate as a decimal",
           "the output is $1700$"
          ]
         ],
         "y": "Keeping $100\\%$ and adding the rate multiplies the amount by $1 + r$ in every period."
        },
        {
         "w": "$t = 16.8$ $(16.847\\ldots)$ years",
         "r": "Use X-CAL with $1700$.",
         "m": "A1"
        },
        {
         "k": "$1.042^{16.847} \\approx 2.00$, so the population has doubled."
        }
       ],
       "ans": "$16.8$ years"
      }
     ],
     "marks": 5
    },
    {
     "id": "c5-p3-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "A ship in a harbor",
     "stem": "The depth of water in a harbor is $d = 4 + 2.5\\cos(0.5t)$ meters, where $t$ is the time in hours after midnight and the angle is in radians. A ship needs at least $5.2$ meters of water.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find the four times in the first $24$ hours when the depth is exactly $5.2$ meters.",
       "sol": [
        {
         "p": "The depth goes up and down, so it passes $5.2$ m several times. Expect a new pair of times in every cycle."
        },
        {
         "w": "$4 + 2.5\\cos(0.5t) = 5.2$",
         "r": "Write the equation. Check that the status bar shows Rad. Draw $y = 4 + 2.5\\cos(0.5x)$.",
         "m": "M1",
         "rules": [
          [
           "Period of sine and cosine",
           "period $= \\dfrac{2\\pi}{|b|}$, or $\\dfrac{360^\\circ}{|b|}$",
           "$b = 0.5$, so one cycle takes $4\\pi \\approx 12.6$ hours"
          ]
         ],
         "y": "One cycle is complete when the angle $bx$ has grown by one full turn."
        },
        {
         "f": "[[lcd xa-1]]",
         "c": "Window: $0 \\le x \\le 24$, $-2 \\le y \\le 8$. X-CAL with $5.2$ gives the first time."
        },
        {
         "w": "$t = 2.14$ $(2.1402\\ldots)$ and $t = 10.4$ $(10.426\\ldots)$",
         "r": "Press the right arrow for the second time.",
         "m": "A1"
        },
        {
         "f": "[[lcd xa-4]]",
         "c": "Press the right arrow twice more. This is the last time before $24$ hours."
        },
        {
         "w": "$t = 14.7$ $(14.706\\ldots)$ and $t = 23.0$ $(22.992\\ldots)$",
         "r": "Read the third and fourth times.",
         "m": "A1"
        },
        {
         "k": "The first and third times are one cycle apart: $14.706 - 2.140 = 12.566 = 4\\pi$."
        }
       ],
       "ans": "$t = 2.14$, $t = 10.4$, $t = 14.7$ and $t = 23.0$ hours"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "For how many hours of the first $24$ hours is the water deep enough for the ship?",
       "sol": [
        {
         "p": "The water is deep enough where the graph is on or above $5.2$. Mark those parts on the graph, including the ones at each end of the day."
        },
        {
         "f": "[[plot 0 24 0 8 | fn 4+2.5*cos(0.5x) | fd 5.2 | dots 2.14,5.2 10.43,5.2 14.71,5.2 22.99,5.2 | step 4 2 | xl t | yl d]]",
         "c": "The dashed line is $d = 5.2$. The graph is above it in three parts."
        },
        {
         "w": "$0 \\le t \\le 2.140$, $10.426 \\le t \\le 14.706$ and $22.992 \\le t \\le 24$",
         "r": "Write down the parts where the graph is on or above the line.",
         "m": "M1",
         "rules": [
          [
           "Intersections",
           "$f(x) = g(x)$ where the two graphs meet; the solutions are the $x$-values",
           "$f(t) = 4 + 2.5\\cos(0.5t)$ and $g(t) = 5.2$"
          ]
         ],
         "y": "At a meeting point both graphs have the same height for the same input."
        },
        {
         "w": "$2.1402\\ldots + (14.706\\ldots - 10.426\\ldots) + (24 - 22.992\\ldots)$",
         "r": "Add the lengths of the three parts.",
         "m": "M1",
         "rules": [
          [
           "Keep unrounded values",
           "store a value and use every digit until the final answer",
           "use the values from the calculator, not the rounded times"
          ]
         ],
         "y": "A small rounding error grows when the number is multiplied or raised to a power."
        },
        {
         "w": "$= 7.43$ $(7.4283\\ldots)$ hours",
         "r": "Round at the end.",
         "m": "A1"
        },
        {
         "k": "The other parts add to $8.2858 + 8.2858 = 16.57$ hours, and $24 - 16.57 = 7.43$."
        }
       ],
       "ans": "$7.43$ hours"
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
   "skills": "G-Solv INTSECT",
   "topic": "Two graphs",
   "uses": [],
   "goal": "Solve a trig equation by drawing both sides, and find every solution in the interval you are given.",
   "blocks": [
    {
     "k": "text",
     "h": "When to use it",
     "t": "Use this method when an equation has $\\sin$, $\\cos$ or $\\tan$ in it, the question gives an interval, and it does not ask for an exact answer. Look for:\n\n- \"Solve $3\\sin 2x = 1.5$ for $0 \\le x \\le 2\\pi$\"\n- \"Find all the solutions in the interval\"\n- \"At what times in the first $12$ hours...?\"\n\n[[plot 0 6.2832 -4 4 | fn 3*sin(2x) | fd 1.5 | dots 0.2618,1.5 1.309,1.5 3.4034,1.5 4.4506,1.5 | tag 5.5,1.5 n y = 1.5 | pix 2 | step 1 2]]\n\nThese are $y = 3\\sin 2x$ and $y = 1.5$ for $0 \\le x \\le 2\\pi$. The wave repeats, so the line meets it four times. Each meeting point is one solution."
    },
    {
     "k": "text",
     "h": "Do it on your calculator",
     "t": "Solve $3\\sin 2x = 1.5$ for $0 \\le x \\le 2\\pi$. Set two things before you draw: the angle unit and the window. The window is the interval in the question, so every solution is on the screen and there are no extra ones.\n\n[[gdc trig-equation-graph]]"
    },
    {
     "k": "text",
     "h": "What to write on paper",
     "t": "- **the equation**, or a sketch of both graphs over the interval\n- **every solution, rounded**: $x = 0.262, \\; 1.31, \\; 3.40, \\; 4.45$ (3 s.f.)\n\nBefore you move on, count the crossings on your sketch and count your answers. The two numbers must match."
    },
    {
     "k": "trap",
     "h": "Watch out: degrees or radians",
     "t": "An interval with $\\pi$ in it means radians. An interval such as $0° \\le x \\le 360°$ means degrees. The calculator does not change the unit for you, so look at the status bar at the top of the screen."
    }
   ],
   "graphs": {},
   "qs": [
    {
     "id": "c5-p5-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "The screen shows $y = 2\\cos 3x$ and $y = 1$ in the window $0 \\le x \\le \\pi$.\n\n[[lcd t1]]\n\nHow many solutions does $2\\cos 3x = 1$ have for $0 \\le x \\le \\pi$?",
     "opts": [
      {
       "t": "$2$",
       "fb": "Two is right for one full cycle. This window holds one and a half cycles.",
       "ok": false,
       "y": "Counted the solutions in one cycle and stopped."
      },
      {
       "t": "$3$",
       "fb": "The wave meets the line three times in this window, and each meeting point is a solution.",
       "ok": true
      },
      {
       "t": "$1$",
       "fb": "INTSECT shows one point at a time. The graph shows all of them.",
       "ok": false,
       "y": "Expected one equation to have one solution."
      },
      {
       "t": "$4$",
       "fb": "Count where the wave meets the upper line $y = 1$, not the $x$-axis.",
       "ok": false,
       "y": "Counted a crossing that is not on the line $y = 1$."
      }
     ],
     "sol": [
      {
       "p": "Each solution is a place where the two graphs meet. Count them from left to right."
      },
      {
       "w": "The graphs meet once on the first fall, then once on the rise and once on the next fall.",
       "r": "Follow the wave across the screen.",
       "rules": [
        [
         "Intersections",
         "$f(x) = g(x)$ where the two graphs meet; the solutions are the $x$-values",
         "$f(x) = 2\\cos 3x$ and $g(x) = 1$"
        ]
       ],
       "y": "At a meeting point both graphs have the same height for the same input."
      },
      {
       "w": "There are $3$ solutions.",
       "r": "Count the meeting points."
      },
      {
       "k": "One cycle takes $\\dfrac{2\\pi}{3}$, so the window holds $1.5$ cycles. By hand, the solutions are $\\dfrac{\\pi}{9}$, $\\dfrac{5\\pi}{9}$ and $\\dfrac{7\\pi}{9}$."
      }
     ],
     "marks": 1
    },
    {
     "id": "c5-p5-m2",
     "type": "mcq",
     "kind": "First step",
     "stem": "A question asks for all the solutions of $5\\sin x = 2$ for $0 \\le x \\le 4\\pi$. Which window should be set first?",
     "opts": [
      {
       "t": "$x$ from $-6.3$ to $6.3$, and $y$ from $-3.1$ to $3.1$",
       "fb": "This has negative $x$-values that are not wanted, and it stops at about $2\\pi$.",
       "ok": false,
       "y": "Kept the starting window without comparing it with the interval."
      },
      {
       "t": "$x$ from $0$ to $4\\pi$, and $y$ from $-1$ to $1$",
       "fb": "The line $y = 2$ is above the top of this window.",
       "ok": false,
       "y": "Used the range of $\\sin x$ and forgot the $5$."
      },
      {
       "t": "$x$ from $0$ to $4\\pi$, and $y$ from $-6$ to $6$",
       "fb": "The $x$-values match the interval, and the $y$-values hold a wave that goes from $-5$ to $5$.",
       "ok": true
      },
      {
       "t": "$x$ from $0$ to $2\\pi$, and $y$ from $-6$ to $6$",
       "fb": "This shows only the first of the two cycles.",
       "ok": false,
       "y": "Used the window for one cycle, not the interval in the question."
      }
     ],
     "sol": [
      {
       "p": "Take the $x$-values from the interval and the $y$-values from the height of the wave."
      },
      {
       "w": "$0 \\le x \\le 4\\pi$",
       "r": "Copy the interval into Xmin and max. You can type $4\\pi$ as it is.",
       "rules": [
        [
         "Viewing window",
         "choose $x$ values that cover the inputs and $y$ values that cover the outputs you need",
         "the inputs are given in the question"
        ]
       ],
       "y": "The screen shows only the part of the graph inside the window, so features outside it are invisible."
      },
      {
       "w": "$5\\sin x$ goes from $-5$ to $5$, so $-6 \\le y \\le 6$",
       "r": "Leave a little space above and below the wave.",
       "rules": [
        [
         "Amplitude and midline",
         "amplitude $= \\dfrac{\\max - \\min}{2}$ and midline $y = \\dfrac{\\max + \\min}{2}$",
         "the amplitude is $5$ and the midline is $y = 0$"
        ]
       ],
       "y": "The wave swings equally far above and below its middle."
      },
      {
       "k": "The line $y = 2$ is between $-6$ and $6$, so both graphs will be on the screen."
      }
     ],
     "marks": 1
    },
    {
     "id": "c5-p5-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student wants to solve $\\sin x = 0.5$ for $0° \\le x \\le 360°$. The window is right, but the graph of $y = \\sin x$ looks like this.\n\n[[lcd t3-rad]]\n\nWhat went wrong?",
     "opts": [
      {
       "t": "The function was typed wrongly",
       "fb": "The function is right. Look at the status bar.",
       "ok": false,
       "y": "Looked for the mistake in the function, not in the settings."
      },
      {
       "t": "Nothing, because $\\sin x$ has many waves between $0$ and $360$",
       "fb": "In degrees, one full wave takes $360°$, so there should be just one.",
       "ok": false,
       "y": "Accepted the screen without comparing it with the known graph."
      },
      {
       "t": "The window should be $0 \\le x \\le 2\\pi$",
       "fb": "That window goes with radians, and this question uses degrees.",
       "ok": false,
       "y": "Changed the window to match the calculator, although the question sets the unit."
      },
      {
       "t": "The calculator is in radians, but the interval is in degrees",
       "fb": "The status bar shows Rad, so the calculator draws more than $57$ cycles across this window.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "You know what $\\sin x$ looks like from $0°$ to $360°$: one wave. Ask what would squeeze more waves in."
      },
      {
       "w": "In radians, one cycle is $2\\pi$, and $\\dfrac{360}{2\\pi} \\approx 57.3$",
       "r": "Work out how many cycles are drawn when $360$ means $360$ radians.",
       "rules": [
        [
         "Period of sine and cosine",
         "period $= \\dfrac{2\\pi}{|b|}$, or $\\dfrac{360^\\circ}{|b|}$",
         "$b = 1$, so the period is $2\\pi$ radians or $360°$"
        ]
       ],
       "y": "One cycle is complete when the angle $bx$ has grown by one full turn."
      },
      {
       "f": "[[lcd t3-deg]]",
       "c": "Set Angle to Deg in SET UP and draw again. Now there is one wave."
      },
      {
       "k": "In degrees, $\\sin 90° = 1$, so the top of the wave is a quarter of the way across. The new screen shows that."
      }
     ],
     "marks": 1
    },
    {
     "id": "c5-p5-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "A student solves $3\\sin 2x = 1.5$ for $0 \\le x \\le \\pi$. INTSECT gives $\\text{X} = 0.2617993878$, and the student writes \"$x = 0.262$\". What is missing?",
     "opts": [
      {
       "t": "Nothing, because the calculator found the solution",
       "fb": "It found the first one. The right arrow shows the next.",
       "ok": false,
       "y": "Took the first crossing for the only one."
      },
      {
       "t": "The other solution, $x = 1.31$",
       "fb": "The wave passes $1.5$ on the way up and again on the way down.",
       "ok": true
      },
      {
       "t": "The solution $x = -0.262$",
       "fb": "This is outside the interval, and $\\sin(-0.524)$ is negative.",
       "ok": false,
       "y": "Changed the sign, which works for cosine and not for sine."
      },
      {
       "t": "The solutions $x = 3.40$ and $x = 4.45$",
       "fb": "These are greater than $\\pi \\approx 3.14$, so they are outside the interval.",
       "ok": false,
       "y": "Gave the solutions for $0 \\le x \\le 2\\pi$."
      }
     ],
     "sol": [
      {
       "p": "The interval is one full cycle of $\\sin 2x$. A line below the top of the wave usually meets one cycle twice."
      },
      {
       "w": "$2x = 2(0.26179\\ldots) = \\dfrac{\\pi}{6}$",
       "r": "Find the angle inside the sine."
      },
      {
       "w": "$2x = \\pi - \\dfrac{\\pi}{6} = \\dfrac{5\\pi}{6}$",
       "r": "Find the other angle in the cycle with the same sine.",
       "rules": [
        [
         "General solutions",
         "$\\sin\\theta = k$: $\\theta = \\alpha + 2\\pi n$ or $\\pi - \\alpha + 2\\pi n$; $\\cos\\theta = k$: $\\pm\\alpha + 2\\pi n$; $\\tan\\theta = k$: $\\alpha + \\pi n$",
         "$\\alpha = \\dfrac{\\pi}{6}$, so the partner is $\\pi - \\dfrac{\\pi}{6}$"
        ]
       ],
       "y": "Each value recurs after a full turn, and sine and cosine reach it twice per turn."
      },
      {
       "w": "$x = \\dfrac{5\\pi}{12} \\approx 1.31$",
       "r": "Divide by $2$. This is less than $\\pi$, so it counts."
      },
      {
       "k": "The top of the wave is at $x = \\dfrac{\\pi}{4} \\approx 0.785$, and it is halfway between $0.262$ and $1.31$."
      }
     ],
     "marks": 1
    },
    {
     "id": "c5-p5-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Two solutions",
     "stem": "Consider the equation $4\\cos x = 1$.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Solve the equation for $0 \\le x \\le 2\\pi$. Give your answers to 3 significant figures.",
       "sol": [
        {
         "p": "The interval uses $\\pi$, so work in radians. The window is one full cycle, so expect two solutions."
        },
        {
         "w": "Draw $y = 4\\cos x$ and $y = 1$ for $0 \\le x \\le 2\\pi$",
         "r": "Set Angle to Rad and use the interval as the window.",
         "m": "M1",
         "rules": [
          [
           "Intersections",
           "$f(x) = g(x)$ where the two graphs meet; the solutions are the $x$-values",
           "$f(x) = 4\\cos x$ and $g(x) = 1$"
          ]
         ],
         "y": "At a meeting point both graphs have the same height for the same input."
        },
        {
         "f": "[[lcd tb-1]]",
         "c": "Window: $0 \\le x \\le 2\\pi$, $-5 \\le y \\le 5$. INTSECT gives the first solution."
        },
        {
         "w": "$x = 1.32$ $(1.3181\\ldots)$",
         "r": "Round the first $x$-value.",
         "m": "A1"
        },
        {
         "f": "[[lcd tb-2]]",
         "c": "Press the right arrow."
        },
        {
         "w": "$x = 4.97$ $(4.9650\\ldots)$",
         "r": "Round the second $x$-value.",
         "m": "A1"
        },
        {
         "k": "The cosine graph is symmetric about $x = \\pi$, so the two solutions must add to $2\\pi$: $1.3181 + 4.9651 = 6.2832$."
        }
       ],
       "ans": "$x = 1.32$ and $x = 4.97$"
      }
     ],
     "marks": 3
    },
    {
     "id": "c5-p5-f2",
     "type": "frq",
     "level": "On-level",
     "title": "On the big wheel",
     "stem": "A passenger rides a big wheel. After $t$ minutes, the height of the passenger is $h = 12 - 10\\cos(30t°)$ meters.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find how long one full turn takes.",
       "sol": [
        {
         "p": "One full turn is one cycle of the cosine. The number in front of $t$ controls its length."
        },
        {
         "w": "$\\dfrac{360°}{30°}$",
         "r": "Divide a full turn by the angle turned each minute.",
         "m": "M1",
         "rules": [
          [
           "Period of sine and cosine",
           "period $= \\dfrac{2\\pi}{|b|}$, or $\\dfrac{360^\\circ}{|b|}$",
           "$b = 30$, in degrees"
          ]
         ],
         "y": "One cycle is complete when the angle $bx$ has grown by one full turn."
        },
        {
         "w": "$= 12$ minutes",
         "r": "Work it out.",
         "m": "A1"
        },
        {
         "k": "$h(0) = 12 - 10 = 2$ and $h(12) = 12 - 10\\cos 360° = 2$, so the passenger is back at the bottom."
        }
       ],
       "ans": "$12$ minutes"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Find the two times in the first turn when the passenger is $18$ meters high.",
       "sol": [
        {
         "p": "Draw the height and the line $y = 18$ over one turn. The angle is in degrees, so set the calculator to Deg first."
        },
        {
         "w": "$12 - 10\\cos(30t°) = 18$",
         "r": "Write the equation. Draw $y = 12 - 10\\cos(30x)$ and $y = 18$ for $0 \\le x \\le 12$.",
         "m": "M1",
         "rules": [
          [
           "Intersections",
           "$f(x) = g(x)$ where the two graphs meet; the solutions are the $x$-values",
           "$f(t) = 12 - 10\\cos(30t°)$ and $g(t) = 18$"
          ]
         ],
         "y": "At a meeting point both graphs have the same height for the same input."
        },
        {
         "f": "[[lcd to-1]]",
         "c": "Window: $0 \\le x \\le 12$, $-4 \\le y \\le 25$. The status bar shows Deg."
        },
        {
         "w": "$t = 4.23$ $(4.2289\\ldots)$ minutes",
         "r": "Read the first time, on the way up.",
         "m": "A1"
        },
        {
         "f": "[[lcd to-2]]",
         "c": "Press the right arrow for the second time."
        },
        {
         "w": "$t = 7.77$ $(7.7710\\ldots)$ minutes",
         "r": "Read the second time, on the way down.",
         "m": "A1"
        },
        {
         "k": "The top is at $t = 6$, halfway between the two times: $\\dfrac{4.229 + 7.771}{2} = 6$."
        }
       ],
       "ans": "$t = 4.23$ and $t = 7.77$ minutes"
      },
      {
       "label": "c",
       "marks": 1,
       "text": "For how long in each turn is the passenger more than $18$ meters high?",
       "sol": [
        {
         "p": "The passenger is above $18$ m between the two times."
        },
        {
         "w": "$7.7710\\ldots - 4.2289\\ldots = 3.54$ $(3.5420\\ldots)$ minutes",
         "r": "Subtract the unrounded times.",
         "m": "A1",
         "rules": [
          [
           "Keep unrounded values",
           "store a value and use every digit until the final answer",
           "$4.2289\\ldots$ and $7.7710\\ldots$, not $4.23$ and $7.77$"
          ]
         ],
         "y": "A small rounding error grows when the number is multiplied or raised to a power."
        },
        {
         "k": "The top $4$ m of a $20$ m high circle should take less than half of the $12$ minutes, and $3.54 < 6$."
        }
       ],
       "ans": "$3.54$ minutes"
      }
     ],
     "marks": 6
    },
    {
     "id": "c5-p5-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "A wave and a line",
     "stem": "Consider the equation $\\sin 2x = 0.3x$, where $x$ is in radians.",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "Solve the equation for $-\\pi \\le x \\le \\pi$.",
       "sol": [
        {
         "p": "This equation has $x$ inside and outside the sine, so algebra does not help. Draw both sides and collect every meeting point."
        },
        {
         "w": "Draw $y = \\sin 2x$ and $y = 0.3x$ for $-\\pi \\le x \\le \\pi$",
         "r": "Set Angle to Rad. Use $-1.5 \\le y \\le 1.5$.",
         "m": "M1",
         "rules": [
          [
           "Intersections",
           "$f(x) = g(x)$ where the two graphs meet; the solutions are the $x$-values",
           "$f(x) = \\sin 2x$ and $g(x) = 0.3x$"
          ]
         ],
         "y": "At a meeting point both graphs have the same height for the same input."
        },
        {
         "f": "[[lcd ta-1]]",
         "c": "INTSECT gives the point on the left first."
        },
        {
         "w": "$x = -1.36$ $(-1.3605\\ldots)$",
         "r": "Round the first solution.",
         "m": "A1"
        },
        {
         "w": "$x = 0$",
         "r": "Press the right arrow. The graphs also meet at the origin.",
         "m": "A1"
        },
        {
         "f": "[[lcd ta-3]]",
         "c": "Press the right arrow again."
        },
        {
         "w": "$x = 1.36$ $(1.3605\\ldots)$",
         "r": "Round the last solution.",
         "m": "A1"
        },
        {
         "k": "Both graphs have half-turn symmetry about the origin, so the solutions must come in pairs $\\pm x$, together with $0$."
        }
       ],
       "ans": "$x = -1.36$, $x = 0$ and $x = 1.36$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Explain why the equation has no other solutions for any real value of $x$.",
       "sol": [
        {
         "p": "A sine never goes above $1$ or below $-1$, but the line keeps rising. Find where the line leaves that band."
        },
        {
         "w": "$-1 \\le \\sin 2x \\le 1$, so a solution needs $-1 \\le 0.3x \\le 1$",
         "r": "Compare the possible values of the two sides.",
         "m": "M1",
         "rules": [
          [
           "Domain and range",
           "domain: all the inputs ($x$-values); range: all the outputs ($y$-values)",
           "the outputs of $\\sin 2x$ go from $-1$ to $1$"
          ]
         ],
         "y": "The domain is read along the horizontal axis and the range along the vertical one."
        },
        {
         "w": "$-3.33 \\le x \\le 3.33$",
         "r": "Divide by $0.3$.",
         "m": "A1"
        },
        {
         "w": "For $\\pi < x \\le 3.33$, $\\sin 2x$ is less than $0.4$ but $0.3x$ is more than $0.94$, so they are not equal. By symmetry, the same is true on the left.",
         "r": "Check the narrow strips outside the interval from part (a).",
         "m": "R1"
        },
        {
         "k": "At $x = 3.33$, $\\sin 6.66 \\approx 0.37$ and $0.3 \\times 3.33 \\approx 1.00$, so the line is already far above the wave."
        }
       ],
       "ans": "Outside $-3.33 \\le x \\le 3.33$ the line is beyond the range of the sine, and the strips between $\\pi$ and $3.33$ (and on the left) contain no meeting points."
      }
     ],
     "marks": 7
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 6,
   "title": "Inequalities from a graph",
   "skills": "G-Solv INTSECT",
   "topic": "Two graphs",
   "uses": [],
   "goal": "Solve an inequality by drawing both sides, finding where they meet, and reading which graph is higher.",
   "blocks": [
    {
     "k": "text",
     "h": "When to use it",
     "t": "Use this method for an inequality that is hard to solve by algebra, such as:\n\n- \"Solve $x^3 - 4x > 1$\"\n- \"Find the values of $x$ for which $f(x) \\ge g(x)$\"\n- \"When is plan A worth more than plan B?\"\n\n[[plot -3 3 -5 6 | fn x^3-4x | fd 1 | dots -1.861,1 -0.254,1 2.115,1 | tag 2.6,1 s y = 1 | guide -1.861,1 -1.861,0 | guide -0.254,1 -0.254,0 | guide 2.115,1 2.115,0 | step 1 2]]\n\nThese are $y = x^3 - 4x$ and $y = 1$. \"Greater than\" means \"higher on the graph\". The curve is above the line in two places: between the first two meeting points, and to the right of the third.\n\nThe calculator finds the meeting points, which are the ends of the intervals. You decide which intervals to keep."
    },
    {
     "k": "text",
     "h": "Do it on your calculator",
     "t": "Solve $x^3 - 4x > 1$.\n\n[[gdc inequality-graph]]"
    },
    {
     "k": "text",
     "h": "What to write on paper",
     "t": "- **a sketch** of both graphs, with the meeting points marked\n- **the solution as intervals of $x$**: $-1.86 < x < -0.254$ or $x > 2.11$ (3 s.f.)\n\nUse $<$ and $>$ when the question has $<$ or $>$. Use $\\le$ and $\\ge$ when the question includes \"equal to\"."
    },
    {
     "k": "trap",
     "h": "Watch out: the answer is about x",
     "t": "The solution is a set of $x$-values, so read it along the horizontal axis. The height of a meeting point is not part of the answer."
    }
   ],
   "graphs": {},
   "qs": [
    {
     "id": "c5-p6-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "The screen shows $y = x^2 - 3$ (the parabola) and $y = 2x$ (the line). They meet at $x = -1$ and $x = 3$.\n\n[[lcd i1]]\n\nWhat is the solution of $x^2 - 3 < 2x$?",
     "opts": [
      {
       "t": "$-2 < x < 6$",
       "fb": "These are the heights of the meeting points.",
       "ok": false,
       "y": "Gave $y$-values in place of $x$-values."
      },
      {
       "t": "$x < -1$ or $x > 3$",
       "fb": "There the parabola is above the line.",
       "ok": false,
       "y": "Solved $x^2 - 3 > 2x$."
      },
      {
       "t": "$-1 < x < 3$",
       "fb": "The parabola is below the line between the two meeting points.",
       "ok": true
      },
      {
       "t": "$x < 3$",
       "fb": "At $x = -2$, the left side is $1$ and the right side is $-4$, so it is false there.",
       "ok": false,
       "y": "Used only one of the two meeting points."
      }
     ],
     "sol": [
      {
       "p": "\"Less than\" means \"lower on the graph\". Find where the parabola is lower than the line."
      },
      {
       "w": "Meeting points: $x = -1$ and $x = 3$",
       "r": "These are the only places where the order of the graphs can change.",
       "rules": [
        [
         "Intersections",
         "$f(x) = g(x)$ where the two graphs meet; the solutions are the $x$-values",
         "$f(x) = x^2 - 3$ and $g(x) = 2x$"
        ]
       ],
       "y": "At a meeting point both graphs have the same height for the same input."
      },
      {
       "w": "$-1 < x < 3$",
       "r": "The parabola is lower than the line between them."
      },
      {
       "k": "Try $x = 0$: $0 - 3 < 0$ is true, and $0$ is in the interval."
      }
     ],
     "marks": 1
    },
    {
     "id": "c5-p6-m2",
     "type": "mcq",
     "kind": "First step",
     "stem": "You want to solve $3^x \\ge 10 - x$ with a graph. What should you do first?",
     "opts": [
      {
       "t": "Try whole numbers until one works",
       "fb": "$x = 2$ works, but so do some values below $2$.",
       "ok": false,
       "y": "Found one solution, not the full interval."
      },
      {
       "t": "Draw $y = 3^x$ and $y = 10 - x$, and find where they meet",
       "fb": "The meeting point is the end of the solution interval.",
       "ok": true
      },
      {
       "t": "Draw only $y = 3^x$ and find its zero",
       "fb": "An exponential graph like this never reaches $0$.",
       "ok": false,
       "y": "Forgot the right side of the inequality."
      },
      {
       "t": "Take logarithms of both sides",
       "fb": "This gives $\\log(10 - x)$ on the right, which is no easier.",
       "ok": false,
       "y": "Used a method that needs $x$ in only one place."
      }
     ],
     "sol": [
      {
       "p": "$x$ is in a power and also outside it, so algebra will not separate it. Compare the two sides as graphs."
      },
      {
       "w": "$\\text{Y1} = 3^x$ and $\\text{Y2} = 10 - x$",
       "r": "Enter one side in each line.",
       "rules": [
        [
         "Solution of an inequality",
         "a value that makes the statement true",
         "every $x$ for which $3^x$ is at least $10 - x$"
        ]
       ],
       "y": "Substituting the value shows at once whether the statement holds."
      },
      {
       "w": "INTSECT gives $x = 1.90$ $(1.9036\\ldots)$",
       "r": "Find the end of the interval. Then decide which side to keep.",
       "rules": [
        [
         "Intersections",
         "$f(x) = g(x)$ where the two graphs meet; the solutions are the $x$-values",
         "$f(x) = 3^x$ and $g(x) = 10 - x$"
        ]
       ],
       "y": "At a meeting point both graphs have the same height for the same input."
      },
      {
       "k": "At $x = 2$, $3^2 = 9$ and $10 - 2 = 8$, so $x = 2$ is a solution. It is just to the right of $1.90$."
      }
     ],
     "marks": 1
    },
    {
     "id": "c5-p6-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student solves $\\ln x < 2 - x$. INTSECT gives this screen, and the student writes $x < 1.56$.\n\n[[lcd i3]]\n\nWhat is wrong?",
     "opts": [
      {
       "t": "The answer should be $x > 1.56$",
       "fb": "To the right of the point, the curve is above the line.",
       "ok": false,
       "y": "Read the graphs the wrong way round."
      },
      {
       "t": "Nothing is wrong",
       "fb": "Try $x = -1$: the calculator gives an error for a real logarithm.",
       "ok": false,
       "y": "Forgot that a function may not accept every input."
      },
      {
       "t": "$\\ln x$ exists only for $x > 0$, so the answer is $0 < x < 1.56$",
       "fb": "There is no curve on the left of the $y$-axis, so there is nothing to compare there.",
       "ok": true
      },
      {
       "t": "The answer should be $x < 0.443$",
       "fb": "This is the height of the meeting point.",
       "ok": false,
       "y": "Used the $y$-coordinate for the end of the interval."
      }
     ],
     "sol": [
      {
       "p": "The curve is lower than the line on the left of the point. Ask how far to the left the curve goes."
      },
      {
       "w": "$\\ln x$ needs $x > 0$",
       "r": "Find the inputs that the logarithm accepts.",
       "rules": [
        [
         "Domain and range",
         "domain: all the inputs ($x$-values); range: all the outputs ($y$-values)",
         "the domain of $\\ln x$ is $x > 0$"
        ]
       ],
       "y": "The domain is read along the horizontal axis and the range along the vertical one."
      },
      {
       "w": "$0 < x < 1.56$",
       "r": "Keep only the part where both graphs exist and the curve is lower.",
       "rules": [
        [
         "Intersections",
         "$f(x) = g(x)$ where the two graphs meet; the solutions are the $x$-values",
         "$f(x) = \\ln x$ and $g(x) = 2 - x$"
        ]
       ],
       "y": "At a meeting point both graphs have the same height for the same input."
      },
      {
       "k": "Try $x = 1$: $\\ln 1 = 0$ and $2 - 1 = 1$, so the inequality is true there."
      }
     ],
     "marks": 1
    },
    {
     "id": "c5-p6-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "The graphs of $f$ and $g$ meet only at $x = 2$ and $x = 5$. Between these values the graph of $f$ is above the graph of $g$, and everywhere else it is below. What is the solution of $f(x) \\ge g(x)$?",
     "opts": [
      {
       "t": "$x = 2$ and $x = 5$",
       "fb": "These solve $f(x) = g(x)$ only.",
       "ok": false,
       "y": "Stopped at the equation and did not look at the intervals."
      },
      {
       "t": "$x \\le 2$ or $x \\ge 5$",
       "fb": "In these places $f$ is below $g$, or equal to it at the ends.",
       "ok": false,
       "y": "Solved $f(x) \\le g(x)$."
      },
      {
       "t": "$2 < x < 5$",
       "fb": "At $x = 2$ and $x = 5$ the two values are equal, which $\\ge$ allows.",
       "ok": false,
       "y": "Left out the ends, as for $>$."
      },
      {
       "t": "$2 \\le x \\le 5$",
       "fb": "$f$ is higher between the meeting points, and equal to $g$ at both of them.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Two decisions are left: which interval, and whether its ends count."
      },
      {
       "w": "$f$ is above $g$ for $2 < x < 5$",
       "r": "Choose the interval from the graphs.",
       "rules": [
        [
         "Solution of an inequality",
         "a value that makes the statement true",
         "$f(x) > g(x)$ is true there"
        ]
       ],
       "y": "Substituting the value shows at once whether the statement holds."
      },
      {
       "w": "$2 \\le x \\le 5$",
       "r": "Include both ends, because $f(x) = g(x)$ there.",
       "rules": [
        [
         "Inequality words",
         "more than $>$, less than $<$, at least $\\ge$, at most or no more than $\\le$",
         "$\\ge$ means more than or equal to"
        ]
       ],
       "y": "The words say which side of the limit is allowed and whether the limit counts."
      },
      {
       "k": "At $x = 2$ the statement says $f(2) \\ge g(2)$. The two are equal, so it is true."
      }
     ],
     "marks": 1
    },
    {
     "id": "c5-p6-f1",
     "type": "frq",
     "level": "Basic",
     "title": "One boundary",
     "stem": "Consider the inequality $2^x > 5 - x$.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Solve the inequality. Give your answer to 3 significant figures.",
       "sol": [
        {
         "p": "One side grows and the other falls, so the graphs meet once. The solution is everything on one side of that point."
        },
        {
         "w": "Draw $y = 2^x$ and $y = 5 - x$",
         "r": "Use a window such as $-3 \\le x \\le 6$, $-3 \\le y \\le 8$.",
         "m": "M1",
         "rules": [
          [
           "Intersections",
           "$f(x) = g(x)$ where the two graphs meet; the solutions are the $x$-values",
           "$f(x) = 2^x$ and $g(x) = 5 - x$"
          ]
         ],
         "y": "At a meeting point both graphs have the same height for the same input."
        },
        {
         "f": "[[lcd ib]]",
         "c": "Press {{F5}} {{F5}} (INTSECT)."
        },
        {
         "w": "The graphs meet at $x = 1.72$ $(1.7156\\ldots)$",
         "r": "Round the $x$-value.",
         "m": "A1"
        },
        {
         "w": "$x > 1.72$",
         "r": "The curve $y = 2^x$ is above the line to the right of this point.",
         "m": "A1",
         "rules": [
          [
           "Solution of an inequality",
           "a value that makes the statement true",
           "keep the $x$-values where $2^x$ is higher"
          ]
         ],
         "y": "Substituting the value shows at once whether the statement holds."
        },
        {
         "k": "Try $x = 2$: $2^2 = 4$ and $5 - 2 = 3$, so it is a solution. Try $x = 1$: $2$ is not greater than $4$."
        }
       ],
       "ans": "$x > 1.72$"
      }
     ],
     "marks": 3
    },
    {
     "id": "c5-p6-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Two savings plans",
     "stem": "Two savings plans start at the same time. After $t$ years, plan A is worth $A = 2000 \\times 1.05^t$ dollars and plan B is worth $B = 2600 + 60t$ dollars.",
     "parts": [
      {
       "label": "a",
       "marks": 1,
       "text": "Which plan is worth more at the start? Give a reason.",
       "sol": [
        {
         "p": "The start is $t = 0$, so put $0$ in both formulas."
        },
        {
         "w": "$A = 2000 \\times 1.05^0 = 2000$ and $B = 2600 + 60(0) = 2600$, so plan B",
         "r": "Compare the two values.",
         "m": "R1",
         "rules": [
          [
           "Evaluating an expression",
           "replace each variable with its value, then follow the order of operations",
           "$t = 0$, and $1.05^0 = 1$"
          ]
         ],
         "y": "The expression is a set of instructions, and the values say what to apply them to."
        },
        {
         "k": "The starting value is the number outside the power in $A$, and the number without $t$ in $B$."
        }
       ],
       "ans": "Plan B, because $2600 > 2000$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Find the values of $t$ for which plan A is worth more than plan B.",
       "sol": [
        {
         "p": "\"Worth more\" means \"higher on the graph\". Find where the curve for A passes the line for B."
        },
        {
         "w": "$2000 \\times 1.05^t > 2600 + 60t$",
         "r": "Write the inequality. Draw both sides for $0 \\le x \\le 15$.",
         "m": "M1",
         "rules": [
          [
           "Words for inequalities",
           "at least: $\\ge$; at most: $\\le$; more than: $>$; less than: $<$",
           "\"more than\" is $>$"
          ]
         ],
         "y": "Ask whether the boundary value itself is allowed, then which side of it is allowed."
        },
        {
         "f": "[[lcd io]]",
         "c": "Window: $0 \\le x \\le 15$, $-900 \\le y \\le 4500$."
        },
        {
         "w": "The graphs meet at $t = 9.40$ $(9.4020\\ldots)$",
         "r": "Round the $x$-value to 3 significant figures.",
         "m": "A1",
         "rules": [
          [
           "Intersections",
           "$f(x) = g(x)$ where the two graphs meet; the solutions are the $x$-values",
           "$f(t) = 2000 \\times 1.05^t$ and $g(t) = 2600 + 60t$"
          ]
         ],
         "y": "At a meeting point both graphs have the same height for the same input."
        },
        {
         "w": "$t > 9.40$",
         "r": "The curve is above the line to the right of this point.",
         "m": "A1"
        },
        {
         "n": "The graph of $A$ gets steeper and $B$ is a straight line, so they do not meet again for $t > 0$."
        },
        {
         "k": "At $t = 9$, $A \\approx 3103$ and $B = 3140$. At $t = 10$, $A \\approx 3258$ and $B = 3200$. The order changes between them."
        }
       ],
       "ans": "$t > 9.40$"
      },
      {
       "label": "c",
       "marks": 1,
       "text": "After how many whole years is plan A first worth more than plan B?",
       "sol": [
        {
         "p": "Take the first whole number inside the solution from part (b)."
        },
        {
         "w": "$10$ years",
         "r": "$9$ is less than $9.40$, so plan B is still ahead then.",
         "m": "A1"
        },
        {
         "k": "$3258 > 3200$ at $t = 10$, but $3103 < 3140$ at $t = 9$."
        }
       ],
       "ans": "$10$ years"
      }
     ],
     "marks": 5
    },
    {
     "id": "c5-p6-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "A graph with a gap",
     "stem": "Consider the inequality $\\dfrac{2}{x - 1} \\ge x$, where $x \\ne 1$.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Show that the graphs of $y = \\dfrac{2}{x - 1}$ and $y = x$ meet only at $x = -1$ and $x = 2$.",
       "sol": [
        {
         "p": "At a meeting point the two sides are equal. Solve that equation by algebra."
        },
        {
         "w": "$\\dfrac{2}{x - 1} = x$",
         "r": "Make the two sides equal.",
         "m": "",
         "rules": [
          [
           "Intersections",
           "$f(x) = g(x)$ where the two graphs meet; the solutions are the $x$-values",
           "$f(x) = \\dfrac{2}{x - 1}$ and $g(x) = x$"
          ]
         ],
         "y": "At a meeting point both graphs have the same height for the same input."
        },
        {
         "w": "$2 = x(x - 1)$",
         "r": "Multiply both sides by $x - 1$, which is not $0$.",
         "m": "M1"
        },
        {
         "w": "$x^2 - x - 2 = 0$",
         "r": "Expand and collect the terms on one side.",
         "m": "A1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "$x(x - 1) = x^2 - x$"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "w": "$(x + 1)(x - 2) = 0$, so $x = -1$ or $x = 2$",
         "r": "Factor, then make each factor $0$.",
         "m": "A1",
         "rules": [
          [
           "Zero product property",
           "if $pq = 0$, then $p = 0$ or $q = 0$",
           "the factors are $x + 1$ and $x - 2$"
          ]
         ],
         "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
        },
        {
         "k": "At $x = -1$, $\\dfrac{2}{-2} = -1$. At $x = 2$, $\\dfrac{2}{1} = 2$. Both agree with $y = x$."
        }
       ],
       "ans": "The equation becomes $(x + 1)(x - 2) = 0$, so $x = -1$ or $x = 2$ only."
      },
      {
       "label": "b",
       "marks": 4,
       "text": "Solve the inequality.",
       "sol": [
        {
         "p": "The order of the graphs can change at a meeting point, and also at the gap $x = 1$. Use all three values to cut the $x$-axis into pieces."
        },
        {
         "f": "[[plot -4 5 -5 6 | fn 2/(x-1) ; -4 0.62 | fn 2/(x-1) ; 1.3 5 | line 1,0 | vd 1 | dots -1,-1 2,2 | step 1 2]]",
         "c": "The dashed line marks the gap at $x = 1$."
        },
        {
         "w": "The ends to use are $x = -1$, $x = 1$ and $x = 2$.",
         "r": "Include the gap with the two meeting points.",
         "m": "M1",
         "rules": [
          [
           "Sign of a rational function",
           "a rational function can change sign only at a zero or where it is undefined",
           "$\\dfrac{2}{x-1} - x$ can change sign at $-1$, $1$ and $2$"
          ]
         ],
         "y": "Between those inputs no factor on the top or the bottom changes sign."
        },
        {
         "w": "The curve is above the line for $x < -1$ and for $1 < x < 2$.",
         "r": "Compare the graphs on each piece.",
         "m": "A1",
         "rules": [
          [
           "Solution of an inequality",
           "a value that makes the statement true",
           "keep the pieces where the curve is higher"
          ]
         ],
         "y": "Substituting the value shows at once whether the statement holds."
        },
        {
         "w": "$-1$ and $2$ are included",
         "r": "The two sides are equal there.",
         "m": "A1",
         "rules": [
          [
           "Inequality words",
           "more than $>$, less than $<$, at least $\\ge$, at most or no more than $\\le$",
           "$\\ge$ includes the values where the sides are equal"
          ]
         ],
         "y": "The words say which side of the limit is allowed and whether the limit counts."
        },
        {
         "w": "$x \\le -1$ or $1 < x \\le 2$",
         "r": "Leave out $1$, where the left side does not exist.",
         "m": "A1"
        },
        {
         "n": "Do not multiply an inequality by $x - 1$. It is negative when $x < 1$, and then the sign must turn around."
        },
        {
         "k": "Test one value from each piece: $x = -2$ gives $-0.667 \\ge -2$, true. $x = 0$ gives $-2 \\ge 0$, false. $x = 1.5$ gives $4 \\ge 1.5$, true. $x = 3$ gives $1 \\ge 3$, false."
        }
       ],
       "ans": "$x \\le -1$ or $1 < x \\le 2$"
      }
     ],
     "marks": 7
    }
   ],
   "calc": true,
   "mai": false
  }
 ],
 "set": []
};
