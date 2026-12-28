window.UNITS=window.UNITS||{};
window.UNITS.r7={
 "id": "r7",
 "no": 7,
 "title": "Calculator Graphs, Regression and Piecewise Functions",
 "pages": [
  {
   "n": 1,
   "title": "Lines on the calculator",
   "skills": "6.03, 6.04",
   "topic": "Graphs on the calculator",
   "uses": [],
   "goal": "Graph a line on the calculator to find values, solutions and intercepts.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "r7-p1-m1",
     "type": "mcq",
     "kind": "First step",
     "stem": "You want to solve $2.4x - 7.1 = 3$ from a graph. What do you graph?",
     "opts": [
      {
       "t": "$y = 2.4x - 7.1$ and $x = 3$",
       "fb": "The output must be $3$, not the input.",
       "ok": false,
       "y": "Drew a vertical line for an output value."
      },
      {
       "t": "$y = 2.4x - 7.1$ and $y = 3$",
       "fb": "The solution is the $x$-value where the two graphs meet.",
       "ok": true
      },
      {
       "t": "$y = 2.4x - 4.1$",
       "fb": "Subtract $3$ from both sides to use one graph; do not add it.",
       "ok": false,
       "y": "Added $3$ to move it across."
      },
      {
       "t": "$y = 2.4x$ and $y = 7.1$",
       "fb": "This leaves out the $3$.",
       "ok": false,
       "y": "Used only one of the two constants."
      }
     ],
     "sol": [
      {
       "p": "Each side of the equation can be its own graph."
      },
      {
       "w": "$y = 2.4x - 7.1$ and $y = 3$",
       "r": "Graph the left side and the right side.",
       "rules": [
        [
         "Solution of a system",
         "the values that make both equations true at once",
         "the point where both equations are true"
        ]
       ],
       "y": "On a graph those values are a point on both lines, which is where the lines cross."
      },
      {
       "f": "[[plot -1 7 -8 6 | line 2.4,-7.1 | ha 3 | pt 4.21,3 nw (4.21, 3) | step 1 2]]",
       "c": "The solution is $x = 4.21$."
      },
      {
       "k": "By algebra, $x = \\dfrac{3 + 7.1}{2.4} = 4.21$."
      }
     ],
     "marks": 1
    },
    {
     "id": "r7-p1-m2",
     "type": "mcq",
     "kind": "Definition",
     "stem": "On the calculator, which $x$-value does the ROOT (or ZERO) command give?",
     "opts": [
      {
       "t": "The $x$-value where the graph crosses the $x$-axis",
       "fb": "A root is an input with output $0$.",
       "ok": true
      },
      {
       "t": "The $x$-value where two graphs cross",
       "fb": "Use INTSECT for two graphs.",
       "ok": false,
       "y": "Mixed up ROOT and INTSECT."
      },
      {
       "t": "The $x$-value where the graph crosses the $y$-axis",
       "fb": "That $x$-value is always $0$.",
       "ok": false,
       "y": "Mixed up the two intercepts."
      },
      {
       "t": "The $x$-value of the highest point",
       "fb": "Use MAX for the highest point.",
       "ok": false,
       "y": "Mixed up ROOT and MAX."
      }
     ],
     "sol": [
      {
       "p": "Say what is special about the output at a root."
      },
      {
       "w": "A root of $f$ is a solution of $f(x) = 0$",
       "r": "This is the meaning of the word.",
       "rules": [
        [
         "Zeros of a function",
         "the $x$-intercepts of $y = f(x)$ are the solutions of $f(x) = 0$",
         "$f(x) = 0$ on the $x$-axis"
        ]
       ],
       "y": "The height of the graph is the output, and it is $0$ exactly on the $x$-axis."
      },
      {
       "k": "Try an example. For $y = x - 4$ the command gives $x = 4$, and $4 - 4 = 0$."
      }
     ],
     "marks": 1
    },
    {
     "id": "r7-p1-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student graphs $f(x) = 0.8x - 6$ and is asked for the $x$-intercept. The student writes $-6$. What went wrong?",
     "opts": [
      {
       "t": "Nothing went wrong.",
       "fb": "$f(-6) = -10.8$, which is not $0$.",
       "ok": false,
       "y": "Did not test the value."
      },
      {
       "t": "$-6$ is the $y$-intercept. The $x$-intercept is $7.5$.",
       "fb": "At the $x$-intercept the output is $0$.",
       "ok": true
      },
      {
       "t": "The sign is wrong. It should be $6$.",
       "fb": "Changing the sign does not give a point on the $x$-axis.",
       "ok": false,
       "y": "Changed the sign of the $y$-intercept."
      },
      {
       "t": "It should be $0.8$.",
       "fb": "That is the slope.",
       "ok": false,
       "y": "Mixed up slope and intercept."
      }
     ],
     "sol": [
      {
       "p": "Test the student's value: the output at an $x$-intercept must be $0$."
      },
      {
       "w": "$0.8x - 6 = 0$",
       "r": "Put $y = 0$.",
       "rules": [
        [
         "Intercepts",
         "on the $x$-axis $y = 0$, and on the $y$-axis $x = 0$",
         "$y = 0$ on the $x$-axis"
        ]
       ],
       "y": "Every point on an axis has no distance from that axis."
      },
      {
       "w": "$x = \\dfrac{6}{0.8} = 7.5$",
       "r": "Solve for $x$."
      },
      {
       "k": "Put $7.5$ back in the rule: $f(7.5) = 0.8(7.5) - 6 = 0$."
      }
     ],
     "marks": 1
    },
    {
     "id": "r7-p1-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "The height of a candle is $h = 24 - 1.6t$ cm after $t$ hours. A graph shows an $x$-intercept of $15$. What does this mean?",
     "opts": [
      {
       "t": "The candle has burned out after $15$ hours.",
       "fb": "The height is $0$ when $t = 15$.",
       "ok": true
      },
      {
       "t": "The candle is $15$ cm tall after one hour.",
       "fb": "After one hour it is $22.4$ cm tall.",
       "ok": false,
       "y": "Read the intercept as an output."
      },
      {
       "t": "The candle loses $15$ cm each hour.",
       "fb": "It loses $1.6$ cm each hour.",
       "ok": false,
       "y": "Mixed up intercept and slope."
      },
      {
       "t": "The candle is $15$ cm tall at the start.",
       "fb": "The height at the start is $24$ cm.",
       "ok": false,
       "y": "Read the wrong intercept."
      }
     ],
     "sol": [
      {
       "p": "The $x$-intercept has a time and a height. Say both."
      },
      {
       "w": "At $(15, 0)$ the time is $15$ hours and the height is $0$ cm",
       "r": "Say what each coordinate of the point means.",
       "rules": [
        [
         "Intercepts",
         "on the $x$-axis $y = 0$, and on the $y$-axis $x = 0$",
         "$h = 0$ on the horizontal axis"
        ]
       ],
       "y": "Every point on an axis has no distance from that axis."
      },
      {
       "k": "In $15$ hours the candle loses $1.6 \\times 15 = 24$ cm, its whole height."
      }
     ],
     "marks": 1
    },
    {
     "id": "r7-p1-f1",
     "type": "frq",
     "level": "Basic",
     "title": "One line, three readings",
     "stem": "Let $f(x) = 0.35x - 2.6$. Use a graphing calculator. Round to the nearest hundredth where needed.",
     "parts": [
      {
       "label": "a",
       "marks": 1,
       "text": "Find $f(12.5)$.",
       "sol": [
        {
         "p": "$12.5$ is an input, so find the height of the graph there (Y-CAL)."
        },
        {
         "w": "$f(12.5) = 0.35(12.5) - 2.6 = 1.775 \\approx 1.78$",
         "r": "Substitute, or read the graph at $x = 12.5$.",
         "m": "A1",
         "rules": [
          [
           "Function notation",
           "$f(a)$ is the output when the input is $a$",
           "$a = 12.5$"
          ]
         ],
         "y": "The brackets name what goes into the rule."
        },
        {
         "k": "The slope is positive and small, so a small positive value far to the right makes sense."
        }
       ],
       "ans": "$1.78$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the $x$-intercept.",
       "sol": [
        {
         "p": "The output is $0$ on the $x$-axis. Use ROOT."
        },
        {
         "w": "$0.35x - 2.6 = 0$",
         "r": "Write down the equation that the calculator solves.",
         "m": "M1",
         "rules": [
          [
           "Zeros of a function",
           "the $x$-intercepts of $y = f(x)$ are the solutions of $f(x) = 0$",
           "$f(x) = 0$"
          ]
         ],
         "y": "The height of the graph is the output, and it is $0$ exactly on the $x$-axis."
        },
        {
         "f": "[[plot -2 14 -4 3 | line 0.35,-2.6 | pt 7.43,0 se 7.43 | step 2 1]]",
         "c": ""
        },
        {
         "w": "$x = 7.43$",
         "r": "Round to the nearest hundredth.",
         "m": "A1"
        },
        {
         "k": "Substitute the root: $0.35(7.43) = 2.6005$, which is $2.6$ to one decimal place."
        }
       ],
       "ans": "$x = 7.43$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Solve $f(x) = 4$.",
       "sol": [
        {
         "p": "Now the output is given. Add the line $y = 4$ to the graph."
        },
        {
         "w": "$0.35x - 2.6 = 4$",
         "r": "Set the output equal to $4$.",
         "m": "M1",
         "rules": [
          [
           "Solution of a system",
           "the values that make both equations true at once",
           "meeting point of $y = 0.35x - 2.6$ and $y = 4$"
          ]
         ],
         "y": "On a graph those values are a point on both lines, which is where the lines cross."
        },
        {
         "w": "$x = 18.86$",
         "r": "Use INTSECT. You may need a wider window.",
         "m": "A1"
        },
        {
         "k": "Substitute again: $0.35(18.86) - 2.6 = 4.001$, very close to the output we want."
        }
       ],
       "ans": "$x = 18.86$"
      }
     ],
     "marks": 5
    },
    {
     "id": "r7-p1-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Emptying a tank",
     "stem": "A tank is being emptied. The volume of water after $t$ minutes is $V(t) = 850 - 23.5t$ liters.",
     "parts": [
      {
       "label": "a",
       "marks": 1,
       "text": "Find $V(12)$ and say what it means.",
       "sol": [
        {
         "p": "$12$ is a time. The output is a volume."
        },
        {
         "w": "$V(12) = 850 - 23.5(12) = 568$: after $12$ minutes $568$ liters are left",
         "r": "Give the value and its meaning.",
         "m": "A1",
         "rules": [
          [
           "Function notation",
           "$f(a)$ is the output when the input is $a$",
           "$a = 12$"
          ]
         ],
         "y": "The brackets name what goes into the rule."
        },
        {
         "k": "In $12$ minutes $282$ liters leave, and $850 - 282 = 568$."
        }
       ],
       "ans": "$568$; after $12$ minutes there are $568$ liters left"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "When are there $200$ liters left? Round to one decimal place.",
       "sol": [
        {
         "p": "The output is $200$. Find where the graph meets the line $V = 200$."
        },
        {
         "f": "[[plot 0 40 0 900 | fn 850-23.5x ; 0 36.17 | ha 200 | pt 27.66,200 ne 27.7 | xl t | yl V | step 10 200]]",
         "c": ""
        },
        {
         "w": "$850 - 23.5t = 200$",
         "r": "Write the equation.",
         "m": "M1",
         "rules": [
          [
           "Solution of a system",
           "the values that make both equations true at once",
           "meeting point of $V = 850 - 23.5t$ and $V = 200$"
          ]
         ],
         "y": "On a graph those values are a point on both lines, which is where the lines cross."
        },
        {
         "w": "$t = 27.7$ minutes",
         "r": "Read the $t$-value of the intersection.",
         "m": "A1"
        },
        {
         "k": "$650$ liters must leave at $23.5$ liters a minute, and $650 \\div 23.5 = 27.7$."
        }
       ],
       "ans": "$27.7$ minutes"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Find the horizontal intercept and say what it means.",
       "sol": [
        {
         "p": "The volume is $0$ on the horizontal axis."
        },
        {
         "w": "$850 - 23.5t = 0$ gives $t = 36.2$",
         "r": "Use ROOT.",
         "m": "A1",
         "rules": [
          [
           "Zeros of a function",
           "the $x$-intercepts of $y = f(x)$ are the solutions of $f(x) = 0$",
           "$V(t) = 0$"
          ]
         ],
         "y": "The height of the graph is the output, and it is $0$ exactly on the $x$-axis."
        },
        {
         "w": "The tank is empty after about $36.2$ minutes",
         "r": "Name the quantity and its unit.",
         "m": "A1"
        },
        {
         "k": "It takes $27.7$ minutes to reach $200$ liters and $200 \\div 23.5 = 8.5$ more to empty."
        }
       ],
       "ans": "$36.2$: the tank is empty after about $36.2$ minutes"
      }
     ],
     "marks": 5
    },
    {
     "id": "r7-p1-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "A line from two points",
     "stem": "A line passes through $(3.2, 7.1)$ and $(8.7, -4.5)$. Let $f$ be the function with this graph.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find a rule for $f(x)$. Give the slope and the intercept to $3$ significant figures.",
       "sol": [
        {
         "p": "Two points fix the slope. The slope and one point fix the intercept."
        },
        {
         "w": "$m = \\dfrac{-4.5 - 7.1}{8.7 - 3.2} = \\dfrac{-11.6}{5.5} = -2.1090\\ldots$",
         "r": "Find the slope and store it.",
         "m": "M1",
         "rules": [
          [
           "Slope",
           "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
           "$(3.2, 7.1)$ and $(8.7, -4.5)$"
          ]
         ],
         "y": "Slope is the change in $y$ for each step of $1$ in $x$, so share the total change in $y$ over the total change in $x$."
        },
        {
         "w": "$b = 7.1 - (-2.1090\\ldots)(3.2) = 13.849\\ldots$",
         "r": "Use the first point.",
         "m": "M1",
         "rules": [
          [
           "Slope-intercept form",
           "$y = mx + b$",
           "$7.1 = m(3.2) + b$"
          ]
         ],
         "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
        },
        {
         "w": "$f(x) = -2.11x + 13.8$",
         "r": "Round both numbers at the end.",
         "m": "A1"
        },
        {
         "k": "The line falls, as it should: the second point is lower and further right."
        }
       ],
       "ans": "$f(x) = -2.11x + 13.8$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Solve $f(x) = 5$. Use unrounded values, and give the answer to $3$ significant figures.",
       "sol": [
        {
         "p": "Graph the line with the stored values and add $y = 5$."
        },
        {
         "w": "$-2.1090\\ldots x + 13.849\\ldots = 5$",
         "r": "Write the equation with unrounded numbers.",
         "m": "M1",
         "rules": [
          [
           "Keep unrounded values",
           "store a value and use every digit until the final answer",
           "store $m$ and $b$"
          ]
         ],
         "y": "A small rounding error grows when the number is multiplied or raised to a power."
        },
        {
         "w": "$x = 4.20$",
         "r": "Read the intersection.",
         "m": "A1"
        },
        {
         "k": "$5$ is between $7.1$ and $-4.5$, and $4.20$ is between $3.2$ and $8.7$."
        }
       ],
       "ans": "$x = 4.20$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "For which values of $x$ is $f(x) < 0$?",
       "sol": [
        {
         "p": "Find where the graph crosses the $x$-axis, then choose the side below the axis."
        },
        {
         "f": "[[plot -1 10 -6 16 | line -2.10909,13.84909 | dots 3.2,7.1 8.7,-4.5 | pt 6.57,0 ne 6.57 | step 1 2]]",
         "c": ""
        },
        {
         "w": "The $x$-intercept is $6.57$",
         "r": "Use ROOT.",
         "m": "M1"
        },
        {
         "w": "$x > 6.57$",
         "r": "The line falls, so it is below the axis to the right.",
         "m": "A1",
         "rules": [
          [
           "Sign from a graph",
           "$f(x) > 0$ where the graph is above the $x$-axis, and $f(x) < 0$ where it is below",
           "$f(x) < 0$"
          ]
         ],
         "y": "The height of a point is the value of $f$ there."
        },
        {
         "k": "$f(8.7) = -4.5$ is negative, and $8.7 > 6.57$."
        }
       ],
       "ans": "$x > 6.57$"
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
   "title": "Parabolas on the calculator",
   "skills": "6.05, 6.06",
   "topic": "Graphs on the calculator",
   "uses": [
    1
   ],
   "goal": "Use a graph to find the intercepts, the greatest or least value, and where a quadratic function is positive or negative.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "r7-p2-m1",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student graphs $h(t) = -5t^2 + 20t + 1$, uses G-Solv, MAX, and says the greatest height is $2$ m. What went wrong?",
     "opts": [
      {
       "t": "The command should be MIN",
       "fb": "Look at which way the parabola opens.",
       "ok": false,
       "y": "Chose the command for the lowest point."
      },
      {
       "t": "$2$ is the time; the height is the $y$-value",
       "fb": "MAX shows both coordinates, and the height is the second one.",
       "ok": true
      },
      {
       "t": "The height is $1$ m, the constant term",
       "fb": "That is the height at $t = 0$.",
       "ok": false,
       "y": "Took the starting height for the greatest one."
      },
      {
       "t": "The calculator cannot find a maximum for a negative $a$",
       "fb": "A parabola that opens downward has a highest point.",
       "ok": false,
       "y": "Blamed the tool instead of reading the screen."
      }
     ],
     "sol": [
      {
       "p": "Decide what each coordinate of the point on the screen measures."
      },
      {
       "f": "[[plot 0 5 0 25 | fn -5*x^2+20*x+1 ; 0 4.05 | guide 2,0 2,21 | guide 0,21 2,21 | pt 2,21 ne (2, 21) | xl time t (s) | yl height h (m)]]",
       "c": "The time is read on the horizontal axis and the height on the vertical axis."
      },
      {
       "w": "The maximum is at $(2, 21)$, so the height is $21$ m after $2$ s",
       "r": "Take the second coordinate as the height.",
       "rules": [
        [
         "Vertex of a parabola",
         "opens upward: the vertex is the lowest point; opens downward: the highest",
         "$a = -5 < 0$, so the vertex is the highest point"
        ]
       ],
       "y": "A parabola turns only once, and it turns at its vertex."
      },
      {
       "k": "Substituting, $h(2) = -20 + 40 + 1 = 21$."
      }
     ],
     "marks": 1
    },
    {
     "id": "r7-p2-m2",
     "type": "mcq",
     "kind": "Definition",
     "stem": "Which G-Solv command finds the $x$-intercepts of a graph on the calculator?",
     "opts": [
      {
       "t": "Y-CAL",
       "fb": "This finds $y$ for a chosen $x$.",
       "ok": false,
       "y": "Chose the command that goes from $x$ to $y$."
      },
      {
       "t": "MAX",
       "fb": "This finds the highest point.",
       "ok": false,
       "y": "Confused the intercepts with the turning point."
      },
      {
       "t": "ROOT",
       "fb": "A root is an input that gives $y = 0$.",
       "ok": true
      },
      {
       "t": "ISCT",
       "fb": "This finds where two graphs cross.",
       "ok": false,
       "y": "Used the command for two graphs on one."
      }
     ],
     "sol": [
      {
       "p": "An intercept on the $x$-axis is where the function equals zero."
      },
      {
       "f": "[[plot -3 6 -6 6 | grid | fn (x+1)*(x-4)*0.7 | pt -1,0 ne ROOT | pt 4,0 nw ROOT]]",
       "c": "ROOT finds the points where a graph crosses the $x$-axis."
      },
      {
       "w": "Use ROOT",
       "r": "It finds the inputs with output zero.",
       "rules": [
        [
         "Zeros of a function",
         "the $x$-intercepts of $y = f(x)$ are the solutions of $f(x) = 0$",
         "ROOT looks for $f(x) = 0$"
        ]
       ],
       "y": "The height of the graph is the output, and it is $0$ exactly on the $x$-axis."
      },
      {
       "k": "For $y = x - 3$ the command reports $x = 3$, its only intercept."
      }
     ],
     "marks": 1
    },
    {
     "id": "r7-p2-m3",
     "type": "mcq",
     "kind": "First step",
     "stem": "You want to solve $x^2 - 3x = 10$ with the root command of the calculator. What do you graph first?",
     "opts": [
      {
       "t": "$y = 10$",
       "fb": "A single flat line has no roots.",
       "ok": false,
       "y": "Graphed only one side of the equation."
      },
      {
       "t": "$y = x^2 - 3x - 10$",
       "fb": "Its roots are the solutions of the equation.",
       "ok": true
      },
      {
       "t": "$y = x^2 - 3x + 10$",
       "fb": "Move the $10$ to the left and check its sign.",
       "ok": false,
       "y": "Added the $10$ instead of subtracting it."
      },
      {
       "t": "$y = x^2 - 3x$",
       "fb": "The roots of that graph solve a different equation.",
       "ok": false,
       "y": "Left the $10$ behind."
      }
     ],
     "sol": [
      {
       "p": "The root command finds where a graph has height zero, so make one side of the equation zero."
      },
      {
       "w": "$x^2 - 3x - 10 = 0$",
       "r": "Subtract $10$ from both sides.",
       "rules": [
        [
         "Zeros of a function",
         "the $x$-intercepts of $y = f(x)$ are the solutions of $f(x) = 0$",
         "ROOT looks for $y = 0$"
        ]
       ],
       "y": "The height of the graph is the output, and it is $0$ exactly on the $x$-axis."
      },
      {
       "f": "[[plot -5 8 -14 10 | grid | fn x^2-3*x-10 | pt -2,0 ne (−2, 0) | pt 5,0 nw (5, 0)]]",
       "c": "The roots of this graph are the solutions."
      },
      {
       "k": "At $x = 5$ and $x = -2$ the new expression is $0$."
      }
     ],
     "marks": 1
    },
    {
     "id": "r7-p2-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "The graph of $y = f(x)$ is shown. For which values of $x$ is $f(x) < 0$?\n\n[[plot -4 7 -8 6 | fn 0.9(x+1.4)(x-4.2) | pt -1.4,0 nw −1.4 | pt 4.2,0 ne 4.2 | step 1 2]]",
     "opts": [
      {
       "t": "$x < 0$",
       "fb": "Look at the height of the graph, not at the sign of $x$.",
       "ok": false,
       "y": "Mixed up $x < 0$ and $f(x) < 0$."
      },
      {
       "t": "$x < -1.4$ or $x > 4.2$",
       "fb": "There the graph is above the axis.",
       "ok": false,
       "y": "Chose where $f(x) > 0$."
      },
      {
       "t": "$-1.4 < x < 4.2$",
       "fb": "Between the zeros the graph is below the $x$-axis.",
       "ok": true
      },
      {
       "t": "$x < 1.4$",
       "fb": "That is about where the graph turns.",
       "ok": false,
       "y": "Found where the graph falls."
      }
     ],
     "sol": [
      {
       "p": "$f(x)$ is the height of the graph. Look for the part below the $x$-axis."
      },
      {
       "w": "The graph is below the axis between its two zeros",
       "r": "Read the graph from left to right.",
       "rules": [
        [
         "Sign from a graph",
         "$f(x) > 0$ where the graph is above the $x$-axis, and $f(x) < 0$ where it is below",
         "$f(x) < 0$"
        ]
       ],
       "y": "The height of a point is the value of $f$ there."
      },
      {
       "w": "$-1.4 < x < 4.2$",
       "r": "The zeros are not included, because $f(x) = 0$ there."
      },
      {
       "k": "At $x = 0$ the graph is about $5$ below the axis, and $0$ is in this interval."
      }
     ],
     "marks": 1
    },
    {
     "id": "r7-p2-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Vertex and roots",
     "stem": "Let $f(x) = x^2 - 7x + 4$. Use a graphing calculator. Give answers to 3 significant figures.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the coordinates of the vertex.",
       "sol": [
        {
         "p": "The lowest point of an upward parabola is found with the minimum command."
        },
        {
         "w": "Graph $y = x^2 - 7x + 4$ and use G-Solv, MIN",
         "r": "Enter the function and find the lowest point.",
         "m": "M1",
         "rules": [
          [
           "Vertex of a parabola",
           "opens upward: the vertex is the lowest point; opens downward: the highest",
           "$a = 1 > 0$, so the vertex is a minimum"
          ]
         ],
         "y": "A parabola turns only once, and it turns at its vertex."
        },
        {
         "w": "$(3.50, -8.25)$",
         "r": "Read the coordinates.",
         "m": "A1"
        },
        {
         "f": "[[plot -1 8 -10 6 | fn x^2-7x+4 | pt 3.5,-8.25 s (3.5, −8.25)]]",
         "c": ""
        },
        {
         "k": "The formula $-\\tfrac{b}{2a}$ gives $3.5$ as well."
        }
       ],
       "ans": "$(3.50, -8.25)$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the roots.",
       "sol": [
        {
         "p": "The roots are the two places where the graph crosses the $x$-axis."
        },
        {
         "w": "Use G-Solv, ROOT, then move right for the second",
         "r": "Read each crossing in turn.",
         "m": "M1",
         "rules": [
          [
           "Zeros of a function",
           "the $x$-intercepts of $y = f(x)$ are the solutions of $f(x) = 0$",
           "the same graph as before"
          ]
         ],
         "y": "The height of the graph is the output, and it is $0$ exactly on the $x$-axis."
        },
        {
         "w": "$x = 0.628$ $(0.62771\\ldots)$ and $x = 6.37$ $(6.37228\\ldots)$",
         "r": "Round to 3 significant figures.",
         "m": "A1"
        },
        {
         "k": "The two roots add to $7$, which is $-\\tfrac{b}{a}$."
        }
       ],
       "ans": "$x = 0.628$ or $x = 6.37$"
      }
     ],
     "marks": 4
    },
    {
     "id": "r7-p2-f2",
     "type": "frq",
     "level": "On-level",
     "title": "A thrown ball",
     "stem": "The height of a ball in meters after $t$ seconds is $h(t) = -4.9t^2 + 14t + 1.5$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the maximum height of the ball and when it occurs.",
       "sol": [
        {
         "p": "The highest point of the graph gives both numbers at once."
        },
        {
         "w": "Graph $h$ with $t$ from $0$ to $4$ and use G-Solv, MAX",
         "r": "Choose a window that shows the peak.",
         "m": "M1",
         "rules": [
          [
           "Vertex of a parabola",
           "opens upward: the vertex is the lowest point; opens downward: the highest",
           "$a < 0$, so the vertex is a maximum"
          ]
         ],
         "y": "A parabola turns only once, and it turns at its vertex."
        },
        {
         "w": "$11.5$ m at $t = 1.43$ s",
         "r": "Read the point.",
         "m": "A1"
        },
        {
         "k": "The formula gives $t = \\tfrac{14}{9.8}$, the same time."
        }
       ],
       "ans": "$11.5$ m after $1.43$ s"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "When does the ball hit the ground? Round to two decimal places.",
       "sol": [
        {
         "p": "The ground is height zero, and only a positive time makes sense."
        },
        {
         "w": "Use G-Solv, ROOT: $t = -0.104$ or $t = 2.96$ $(2.96059\\ldots)$",
         "r": "Find where the height is $0$.",
         "m": "M1",
         "rules": [
          [
           "Zeros of a function",
           "the $x$-intercepts of $y = f(x)$ are the solutions of $f(x) = 0$",
           "$h(t) = 0$ at ground level"
          ]
         ],
         "y": "The height of the graph is the output, and it is $0$ exactly on the $x$-axis."
        },
        {
         "w": "$t = 2.96$ s; reject the negative time",
         "r": "The ball is thrown at $t = 0$.",
         "m": "A1"
        },
        {
         "f": "[[plot -0.5 3.5 -2 14 | fn -4.9x^2+14x+1.5 ; 0 2.96 | pt 1.4286,11.5 n (1.43, 11.5) | pt 2.96,0 ne 2.96 | xl t (s) | yl h (m) | step 1 2]]",
         "c": ""
        },
        {
         "k": "Putting $t = 2.96$ into the formula gives a height near $0$."
        }
       ],
       "ans": "$2.96$ s"
      }
     ],
     "marks": 4
    },
    {
     "id": "r7-p2-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Profit from a stall",
     "stem": "A stall's daily profit in dollars at a price of $p$ dollars is $P(p) = -0.8p^2 + 96p - 1500$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the profit at a price of $40$ dollars and at a price of $80$ dollars.",
       "sol": [
        {
         "p": "Each price goes into the same rule."
        },
        {
         "w": "$P(40) = -0.8(1600) + 96(40) - 1500 = 1060$",
         "r": "Substitute $p = 40$.",
         "m": "A1",
         "rules": [
          [
           "Function notation",
           "$f(a)$ is the output when the input is $a$",
           "$P(40)$"
          ]
         ],
         "y": "The brackets name what goes into the rule."
        },
        {
         "w": "$P(80) = -0.8(6400) + 96(80) - 1500 = 1060$",
         "r": "Substitute $p = 80$.",
         "m": "A1"
        },
        {
         "k": "The two prices are $20$ each side of $60$, so a parabola gives them the same profit."
        }
       ],
       "ans": "$\\$1060$ at both prices"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the greatest profit and the price that gives it.",
       "sol": [
        {
         "p": "The maximum command on the calculator locates the top of the hill."
        },
        {
         "w": "G-Solv, MAX on $y = -0.8x^2 + 96x - 1500$",
         "r": "Find the highest point.",
         "m": "M1",
         "rules": [
          [
           "Vertex of a parabola",
           "opens upward: the vertex is the lowest point; opens downward: the highest",
           "maximum, since $a = -0.8$"
          ]
         ],
         "y": "A parabola turns only once, and it turns at its vertex."
        },
        {
         "w": "Profit $1380$ dollars at a price of $60$ dollars",
         "r": "Read the coordinates.",
         "m": "A1"
        },
        {
         "k": "The axis $-\\tfrac{96}{2(-0.8)} = 60$ agrees with the calculator."
        }
       ],
       "ans": "$\\$1380$ at $\\$60$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "For which prices does the stall break even? Give answers to the nearest cent.",
       "sol": [
        {
         "p": "Breaking even means a profit of exactly zero."
        },
        {
         "w": "G-Solv, ROOT: $p = 18.47$ and $p = 101.53$",
         "r": "Find both crossings of the price axis.",
         "m": "M1",
         "rules": [
          [
           "Zeros of a function",
           "the $x$-intercepts of $y = f(x)$ are the solutions of $f(x) = 0$",
           "$P(p) = 0$"
          ]
         ],
         "y": "The height of the graph is the output, and it is $0$ exactly on the $x$-axis."
        },
        {
         "w": "Prices $18.47$ dollars and $101.53$ dollars",
         "r": "State both prices.",
         "m": "A1"
        },
        {
         "f": "[[plot -5 125 -300 1700 | fn -0.8x^2+96x-1500 | pt 60,1380 n (60, 1380) | pt 18.47,0 nw 18.47 | pt 101.53,0 ne 101.53 | step 20 500]]",
         "c": ""
        },
        {
         "k": "The two prices are equally far from $60$, about $41.53$ each."
        }
       ],
       "ans": "$\\$18.47$ and $\\$101.53$"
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
   "title": "Where graphs meet",
   "skills": "6.07",
   "topic": "Graphs on the calculator",
   "uses": [
    1,
    2
   ],
   "goal": "Solve systems with two lines, or a line and a parabola, by finding points of intersection.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "r7-p3-m1",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "How many points can a straight line and a parabola have in common?",
     "opts": [
      {
       "t": "$0$, $1$ or $2$",
       "fb": "A line can miss it, touch it, or cross it twice.",
       "ok": true
      },
      {
       "t": "$0$ or $2$ only",
       "fb": "A tangent line meets it once.",
       "ok": false,
       "y": "Forgot the tangent case."
      },
      {
       "t": "Exactly $2$",
       "fb": "A line far below a parabola that opens upward misses it.",
       "ok": false,
       "y": "Assumed every line crosses twice."
      },
      {
       "t": "Up to $4$",
       "fb": "Solving gives a quadratic equation, with at most two roots.",
       "ok": false,
       "y": "Counted as if the line bent."
      }
     ],
     "sol": [
      {
       "p": "Setting the two expressions equal gives a quadratic equation, so count its possible roots."
      },
      {
       "f": "[[plot -4 5 -4 9 | grid | fn x^2 | fd x+2 | fd 2*x-1 | fd x-3 | tag -3.2,-1.4 se two | tag 4.1,7.8 nw one | tag 2,-1.3 se none]]",
       "c": "Three dashed lines: one meets the curve twice, one touches it and one misses it."
      },
      {
       "w": "Parabola $=$ line is a quadratic equation, such as $x^2 = 2x + 3$",
       "r": "Set the parabola equal to the line.",
       "rules": [
        [
         "Discriminant test",
         "$b^2 - 4ac > 0$: two real solutions; $= 0$: one; $< 0$: none",
         "zero, one or two real roots"
        ]
       ],
       "y": "The solutions use $\\pm\\sqrt{b^2 - 4ac}$, and a negative number has no real square root."
      },
      {
       "k": "With $y = x^2$, the lines $y = -1$, $y = 0$ and $y = 1$ give $0$, $1$ and $2$ points."
      }
     ],
     "marks": 1
    },
    {
     "id": "r7-p3-m2",
     "type": "mcq",
     "kind": "First step",
     "stem": "You want to solve $3x + 2y = 14$ and $y = 1.5x - 4$ with a graph. What do you do first?",
     "opts": [
      {
       "t": "Write the first equation as $y = 14 - 3x$",
       "fb": "Divide everything by $2$ as well.",
       "ok": false,
       "y": "Forgot the coefficient of $y$."
      },
      {
       "t": "Write the first equation as $y = \\dfrac{14 - 3x}{2}$",
       "fb": "The calculator graphs equations that start with $y =$.",
       "ok": true
      },
      {
       "t": "Write the second equation as $x = 1.5y - 4$",
       "fb": "Swapping $x$ and $y$ changes the line.",
       "ok": false,
       "y": "Swapped the letters."
      },
      {
       "t": "Graph $y = 3x + 2$ and $y = 14$",
       "fb": "These are not the given lines.",
       "ok": false,
       "y": "Read $3x + 2y$ as $3x + 2$."
      }
     ],
     "sol": [
      {
       "p": "Get $y$ alone in the equation that is in standard form."
      },
      {
       "w": "$2y = 14 - 3x$",
       "r": "Subtract $3x$ from both sides.",
       "rules": [
        [
         "Balancing an equation",
         "if $a = b$, then $a + c = b + c$, and the same for subtracting",
         "the same change on both sides"
        ]
       ],
       "y": "A balance stays level when the same weight is added to or taken from both sides."
      },
      {
       "w": "$y = \\dfrac{14 - 3x}{2}$",
       "r": "Divide both sides by $2$. Use brackets on the calculator."
      },
      {
       "k": "The point $(4, 1)$ is on both forms: $3(4) + 2(1) = 14$ and $\\dfrac{14 - 12}{2} = 1$."
      }
     ],
     "marks": 1
    },
    {
     "id": "r7-p3-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "Plan A costs $y = 9x + 30$ dollars and plan B costs $y = 14x + 5$ dollars for $x$ months. The graphs meet at $(5, 75)$. A student says, \"The plans cost the same: $5$ dollars.\" What is wrong?",
     "opts": [
      {
       "t": "$5$ is the number of months. The cost is $75$ dollars.",
       "fb": "The $x$-value is the time and the $y$-value is the cost.",
       "ok": true
      },
      {
       "t": "The student should add $5$ and $75$.",
       "fb": "The two coordinates measure different things.",
       "ok": false,
       "y": "Combined the coordinates."
      },
      {
       "t": "The plans never cost the same.",
       "fb": "At $5$ months both cost $75$ dollars.",
       "ok": false,
       "y": "Did not test the point."
      },
      {
       "t": "Nothing is wrong.",
       "fb": "$5$ is an $x$-value, and $x$ is a time.",
       "ok": false,
       "y": "Read the wrong coordinate."
      }
     ],
     "sol": [
      {
       "p": "Go back to what $x$ and $y$ stand for."
      },
      {
       "w": "$x = 5$ months and $y = 75$ dollars",
       "r": "Name each coordinate with its unit.",
       "rules": [
        [
         "Solution of a system",
         "the values that make both equations true at once",
         "$(5, 75)$ is on both graphs"
        ]
       ],
       "y": "On a graph those values are a point on both lines, which is where the lines cross."
      },
      {
       "k": "$9(5) + 30 = 75$ and $14(5) + 5 = 75$."
      }
     ],
     "marks": 1
    },
    {
     "id": "r7-p3-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "A line and a parabola meet at $(-0.6, 2.3)$ and $(3.1, 5.8)$ only. The parabola opens upward. Where is the line above the parabola?\n\n[[plot -3 6 -1 11 | fn 1.1x^2-1.804x+0.8216 | line 0.9459,2.8676 | dots -0.6,2.3 3.1,5.8 | step 1 2]]",
     "opts": [
      {
       "t": "$x < -0.6$ or $x > 3.1$",
       "fb": "Outside, the parabola rises above the line.",
       "ok": false,
       "y": "Chose the other region."
      },
      {
       "t": "Everywhere",
       "fb": "The parabola is above the line far to the left and right.",
       "ok": false,
       "y": "Looked only at the middle."
      },
      {
       "t": "$-0.6 < x < 3.1$",
       "fb": "Between the meeting points the parabola is below the line.",
       "ok": true
      },
      {
       "t": "$2.3 < x < 5.8$",
       "fb": "These are $y$-values.",
       "ok": false,
       "y": "Used the wrong coordinates."
      }
     ],
     "sol": [
      {
       "p": "Compare the heights of the two graphs in each part between and outside the meeting points."
      },
      {
       "w": "The line is higher only between the two meeting points",
       "r": "Read the graph.",
       "rules": [
        [
         "Vertical distance",
         "$d(x) = \\text{upper height} - \\text{lower height}$, taken at the same $x$",
         "upper height minus lower height is positive"
        ]
       ],
       "y": "Both points are straight above one another, so their gap is the difference of their $y$-values."
      },
      {
       "w": "$-0.6 < x < 3.1$",
       "r": "Use the $x$-values of the two points."
      },
      {
       "k": "At $x = 1$ the line is near $3.8$ and the parabola is near $0.1$."
      }
     ],
     "marks": 1
    },
    {
     "id": "r7-p3-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Two lines",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Solve the system $y = 1.7x - 3.2$ and $y = 4.5 - 0.6x$. Round to the nearest tenth.",
       "sol": [
        {
         "p": "Graph both lines and use INTSECT. The solution has two coordinates."
        },
        {
         "w": "[[plot -1 7 -4 6 | line 1.7,-3.2 | dash -0.6,4.5 | pt 3.35,2.49 e (3.3, 2.5) | step 1 1]]",
         "r": "The lines cross once.",
         "m": "M1",
         "rules": [
          [
           "Solution of a system",
           "the values that make both equations true at once",
           "on both lines"
          ]
         ],
         "y": "On a graph those values are a point on both lines, which is where the lines cross."
        },
        {
         "w": "$x = 3.3478\\ldots \\approx 3.3$",
         "r": "Read the first coordinate.",
         "m": "A1"
        },
        {
         "w": "$y = 2.4913\\ldots \\approx 2.5$",
         "r": "Read the second coordinate.",
         "m": "A1"
        },
        {
         "k": "By algebra $2.3x = 7.7$, so $x = 3.35$ to two decimal places."
        }
       ],
       "ans": "$(3.3, 2.5)$"
      }
     ],
     "marks": 3
    },
    {
     "id": "r7-p3-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Two lines in standard form",
     "stem": "Two lines have equations $5x + 3y = 26$ and $2x - 7y = 9$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Write each equation in the form $y = \\ldots$ so that it can be graphed.",
       "sol": [
        {
         "p": "Move the $x$-term first, then divide by the coefficient of $y$."
        },
        {
         "w": "$3y = 26 - 5x$, so $y = \\dfrac{26 - 5x}{3}$",
         "r": "Divide both terms by $3$.",
         "m": "A1",
         "rules": [
          [
           "Balancing an equation",
           "if $a = b$, then $a + c = b + c$, and the same for subtracting",
           "the same change on both sides"
          ]
         ],
         "y": "A balance stays level when the same weight is added to or taken from both sides."
        },
        {
         "w": "$-7y = 9 - 2x$, so $y = \\dfrac{2x - 9}{7}$",
         "r": "Divide by $-7$, which changes both signs.",
         "m": "A1"
        },
        {
         "k": "Test a point on each: $(4, 2)$ on the first gives $5(4) + 3(2) = 26$, and $(1, -1)$ on the second gives $2(1) - 7(-1) = 9$."
        }
       ],
       "ans": "$y = \\dfrac{26 - 5x}{3}$ and $y = \\dfrac{2x - 9}{7}$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the point where the lines meet. Round to the nearest hundredth.",
       "sol": [
        {
         "p": "Graph both lines and find the intersection."
        },
        {
         "w": "[[plot -1 9 -3 9 | line -1.66667,8.66667 | dash 0.285714,-1.285714 | pt 5.10,0.17 s (5.10, 0.17) | step 1 1]]",
         "r": "One line falls and the other rises.",
         "m": "M1",
         "rules": [
          [
           "Solution of a system",
           "the values that make both equations true at once",
           "on both lines"
          ]
         ],
         "y": "On a graph those values are a point on both lines, which is where the lines cross."
        },
        {
         "w": "$(5.10, 0.17)$",
         "r": "Round each coordinate.",
         "m": "A1"
        },
        {
         "k": "Substitute in the first equation: $5(5.10) + 3(0.17) = 26.01$."
        }
       ],
       "ans": "$(5.10, 0.17)$"
      }
     ],
     "marks": 4
    },
    {
     "id": "r7-p3-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Water on a slope",
     "stem": "A sprinkler stands at the bottom of a slope. The path of the water is $y = -0.4x^2 + 3x + 1$ and the slope is $y = 0.5x$, where $x$ and $y$ are in meters and $x \\geq 0$.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find the point where the water lands. Round to two decimal places.",
       "sol": [
        {
         "p": "The water lands where the path meets the slope. Only the point with $x > 0$ makes sense."
        },
        {
         "w": "[[plot 0 9 0 8 | fn -0.4x^2+3x+1 ; 0 6.627 | fn 0.5x ; 0 9 | pt 6.63,3.31 e (6.63, 3.31) | pt 0,1 e 1 | xl x (m) | yl y (m) | step 1 1]]",
         "r": "Graph both and use INTSECT.",
         "m": "M1",
         "rules": [
          [
           "Solution of a system",
           "the values that make both equations true at once",
           "$-0.4x^2 + 3x + 1 = 0.5x$"
          ]
         ],
         "y": "On a graph those values are a point on both lines, which is where the lines cross."
        },
        {
         "w": "$(6.63, 3.31)$",
         "r": "Read both coordinates of the point on the right.",
         "m": "A1A1"
        },
        {
         "k": "The height of the slope there is $0.5(6.63) = 3.31$."
        }
       ],
       "ans": "$(6.63, 3.31)$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the greatest value of $y$ on the path and the $x$-value where it happens.",
       "sol": [
        {
         "p": "The path is a parabola that opens downward. Use MAX."
        },
        {
         "w": "vertex $(3.75, 6.625)$",
         "r": "Use MAX, or $x = -\\dfrac{3}{2(-0.4)}$.",
         "m": "M1",
         "rules": [
          [
           "Vertex of a parabola",
           "opens upward: the vertex is the lowest point; opens downward: the highest",
           "opens downward, so the vertex is the highest point"
          ]
         ],
         "y": "A parabola turns only once, and it turns at its vertex."
        },
        {
         "w": "greatest height $6.63$ m, at $x = 3.75$ m",
         "r": "Give both, with units.",
         "m": "A1"
        },
        {
         "k": "The path starts at $x = 0$ with height $1$ and has height $1$ again at $x = 7.5$. Halfway is $3.75$."
        }
       ],
       "ans": "$6.63$ m at $x = 3.75$ m"
      },
      {
       "label": "c",
       "marks": 3,
       "text": "Let $d(x)$ be the vertical height of the water above the slope. Find its greatest value.",
       "sol": [
        {
         "p": "The slope rises too, so this is not the same point as in (b). Graph the difference of the two heights."
        },
        {
         "w": "$d(x) = (-0.4x^2 + 3x + 1) - 0.5x = -0.4x^2 + 2.5x + 1$",
         "r": "Subtract the lower height from the upper one.",
         "m": "M1",
         "rules": [
          [
           "Vertical distance",
           "$d(x) = \\text{upper height} - \\text{lower height}$, taken at the same $x$",
           "upper $-0.4x^2 + 3x + 1$, lower $0.5x$"
          ]
         ],
         "y": "Both points are straight above one another, so their gap is the difference of their $y$-values."
        },
        {
         "w": "[[plot 0 7.5 0 6 | fn -0.4x^2+2.5x+1 ; 0 6.627 | pt 3.125,4.906 n (3.13, 4.91) | xl x | yl d | step 1 1]]",
         "r": "The greatest gap is the vertex of this parabola.",
         "m": "M1"
        },
        {
         "w": "$4.91$ m",
         "r": "Read the $y$-value of the maximum.",
         "m": "A1"
        },
        {
         "k": "At $x = 3.125$ the water is at $6.469$ m and the slope at $1.563$ m, a gap of $4.91$ m."
        }
       ],
       "ans": "$4.91$ m"
      }
     ],
     "marks": 8
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 4,
   "title": "Correlation and the regression line",
   "skills": "6.08",
   "topic": "Linear regression",
   "uses": [],
   "goal": "Describe a scatter plot, find the correlation coefficient and the line of best fit with a calculator.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "r7-p4-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "For $30$ towns, the correlation between distance from the sea and average rainfall is $r = -0.91$. What does this mean?",
     "opts": [
      {
       "t": "The relationship is weak, because $r$ is negative.",
       "fb": "Strength depends on the distance from $0$.",
       "ok": false,
       "y": "Read a negative value as \"little\"."
      },
      {
       "t": "Towns farther from the sea tend to have less rain, and the points are close to a line.",
       "fb": "The sign gives the direction and the size gives the strength.",
       "ok": true
      },
      {
       "t": "$91\\%$ of the towns have less rain than average.",
       "fb": "$r$ is not a percent of anything.",
       "ok": false,
       "y": "Read $r$ as a percent."
      },
      {
       "t": "Each extra kilometer lowers the rainfall by $0.91$ mm.",
       "fb": "That would be a slope.",
       "ok": false,
       "y": "Took the correlation as a slope."
      }
     ],
     "sol": [
      {
       "p": "Read the two parts of $r$ separately: first the sign, then the distance from $0$."
      },
      {
       "w": "Negative: more distance goes with less rain",
       "r": "Use the sign for the direction."
      },
      {
       "w": "$0.91$ is close to $1$: strong and linear",
       "r": "Use the size for the strength.",
       "rules": [
        [
         "Correlation coefficient",
         "$-1 \\le r \\le 1$: the sign gives the direction, and $|r|$ near $1$ means a strong linear pattern",
         ""
        ]
       ],
       "y": "It measures how closely the points gather around one straight line."
      },
      {
       "k": "A value of $-0.1$ would have the same direction, but the points would be spread all over the graph."
      }
     ],
     "marks": 1
    },
    {
     "id": "r7-p4-m2",
     "type": "mcq",
     "kind": "Exam style",
     "stem": "Match the graphs with the correlations $0.77$, $-0.39$ and $-0.997$.\n\n[[scatter 0 10 2 0 10 2 | dots 1,9 2,7.8 3,7.4 4,6 5,5.2 6,4.5 7,3.1 8,2.4 9,1.2 | xl Graph P]]\n\n[[scatter 0 10 2 0 10 2 | dots 1,6 2,8 3,3.5 4,7 5,4.5 6,7 7,3 8,6 9,4 | xl Graph Q]]\n\n[[scatter 0 10 2 0 10 2 | dots 1,3 2,2 3,4.5 4,3 5,6 6,4 7,7.5 8,5 9,7 | xl Graph R]]",
     "opts": [
      {
       "t": "P: $-0.39$, Q: $-0.997$, R: $0.77$",
       "fb": "P is much closer to a line than Q.",
       "ok": false,
       "y": "Took the largest scatter for the largest value."
      },
      {
       "t": "P: $-0.997$, Q: $0.77$, R: $-0.39$",
       "fb": "Q drifts down and R goes up.",
       "ok": false,
       "y": "Checked only the strongest graph."
      },
      {
       "t": "P: $-0.997$, Q: $-0.39$, R: $0.77$",
       "fb": "P is almost a line, and R is the only one that rises.",
       "ok": true
      },
      {
       "t": "P: $0.77$, Q: $-0.39$, R: $-0.997$",
       "fb": "P falls from left to right.",
       "ok": false,
       "y": "Mixed up the direction of P and R."
      }
     ],
     "sol": [
      {
       "p": "The sign settles the direction, so begin with the only positive value. Then compare how close the other two are to a line."
      },
      {
       "w": "R rises: $0.77$",
       "r": "Use the positive value."
      },
      {
       "w": "P is almost on a line: $-0.997$. Q is spread out: $-0.39$",
       "r": "Use the strength.",
       "rules": [
        [
         "Correlation coefficient",
         "$-1 \\le r \\le 1$: the sign gives the direction, and $|r|$ near $1$ means a strong linear pattern",
         ""
        ]
       ],
       "y": "It measures how closely the points gather around one straight line."
      },
      {
       "k": "For Q, the line of best fit would drop only about $2$ units from left to right while the points jump up and down by $4$."
      }
     ],
     "marks": 1
    },
    {
     "id": "r7-p4-m3",
     "type": "mcq",
     "kind": "First step",
     "stem": "You have the ages and the values of $10$ motorbikes. You want to predict the value of a motorbike from its age. What do you do first on the calculator?",
     "opts": [
      {
       "t": "Enter all $20$ numbers in one list",
       "fb": "Each motorbike needs its own pair.",
       "ok": false,
       "y": "Lost the link between age and value."
      },
      {
       "t": "Enter the values in List 1 as $x$ and the ages in List 2 as $y$",
       "fb": "This line would predict age from value.",
       "ok": false,
       "y": "Swapped the two variables."
      },
      {
       "t": "Sort both lists from small to large",
       "fb": "Sorting each list alone breaks the pairs.",
       "ok": false,
       "y": "Used a step from finding a median."
      },
      {
       "t": "Enter the ages in List 1 as $x$ and the values in List 2 as $y$",
       "fb": "The variable you predict from is $x$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "The line has the form \"predicted $y$ from $x$\", so match your variables with those two roles."
      },
      {
       "w": "$x$: age, $y$: value",
       "r": "The question predicts value from age."
      },
      {
       "w": "Statistics menu: CALC, REG, X, ax+b",
       "r": "Then run the linear regression.",
       "rules": [
        [
         "Line from the calculator",
         "Statistics menu: lists, then CALC, REG, X, ax+b; \"a\" is the slope and \"b\" the intercept",
         ""
        ]
       ],
       "y": "It works out the least-squares line from every point in the lists, so nothing is read by eye."
      },
      {
       "k": "The answer on the screen should have a negative slope, since older motorbikes are worth less."
      }
     ],
     "marks": 1
    },
    {
     "id": "r7-p4-m4",
     "type": "mcq",
     "kind": "Exam style",
     "stem": "A stall records the temperature and the number of iced teas sold.\n\n| Temperature ($^\\circ$C) ¦ $26$ ¦ $28$ ¦ $30$ ¦ $31$ ¦ $33$ ¦ $35$\n| Iced teas ¦ $52$ ¦ $60$ ¦ $71$ ¦ $74$ ¦ $85$ ¦ $90$\n\nWhich is the least-squares line that predicts sales from temperature?",
     "opts": [
      {
       "t": "$\\hat{y} = -62.0x + 4.39$",
       "fb": "The sales rise with temperature.",
       "ok": false,
       "y": "Swapped slope and intercept."
      },
      {
       "t": "$\\hat{y} = 0.995x + 72$",
       "fb": "$0.995$ is the correlation.",
       "ok": false,
       "y": "Used $r$ as the slope."
      },
      {
       "t": "$\\hat{y} = 0.226x + 14.3$",
       "fb": "This line predicts temperature from sales.",
       "ok": false,
       "y": "Entered the lists the wrong way around."
      },
      {
       "t": "$\\hat{y} = 4.39x - 62.0$",
       "fb": "The slope is positive and the line passes close to all the points.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Enter temperature as $x$ and sales as $y$, then read the slope and the intercept in the right places."
      },
      {
       "w": "Slope $4.39252\\ldots$, intercept $-61.9719\\ldots$",
       "r": "Use CALC, REG, X, ax+b.",
       "rules": [
        [
         "Line from the calculator",
         "Statistics menu: lists, then CALC, REG, X, ax+b; \"a\" is the slope and \"b\" the intercept",
         ""
        ]
       ],
       "y": "It works out the least-squares line from every point in the lists, so nothing is read by eye."
      },
      {
       "f": "[[scatter 24 36 2 40 100 20 | dots 26,52 28,60 30,71 31,74 33,85 35,90 | line 4.3925,-61.972 | xl Temperature (degrees C) | yl Iced teas]]",
       "c": "The line follows the points."
      },
      {
       "k": "At $30$ degrees the line gives $4.39(30) - 62.0 = 69.7$, close to the $71$ in the table."
      }
     ],
     "marks": 1
    },
    {
     "id": "r7-p4-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Study time",
     "stem": "Six students' study hours $x$ and test scores $y$ are shown.\n\n| $x$ ¦ $1$ ¦ $2$ ¦ $3$ ¦ $4$ ¦ $5$ ¦ $6$\n| $y$ ¦ $52$ ¦ $57$ ¦ $65$ ¦ $68$ ¦ $74$ ¦ $79$",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the line of best fit, to 3 significant figures.",
       "sol": [
        {
         "p": "The calculator fits a line once the two lists are entered."
        },
        {
         "w": "In STAT, enter List 1 and List 2, then CALC, REG, X, ax+b",
         "r": "Run linear regression.",
         "m": "M1",
         "rules": [
          [
           "Linear function",
           "equal steps in $x$ give equal changes in $y$, so $y = mx + b$",
           "the model is a straight line"
          ]
         ],
         "y": "Each step of $1$ across adds the same $m$, which keeps every point on one straight line."
        },
        {
         "w": "$y = 5.40x + 46.9$",
         "r": "Round the coefficients.",
         "m": "A1"
        },
        {
         "k": "At the middle $x = 3.5$ the line gives $65.8$, close to the mean score $65.8$."
        }
       ],
       "ans": "$y = 5.40x + 46.9$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "State $r$ and describe the relationship.",
       "sol": [
        {
         "p": "The same regression screen reports the correlation."
        },
        {
         "w": "$r = 0.996$",
         "r": "Read $r$ from the output.",
         "m": "A1",
         "rules": [
          [
           "Correlation coefficient",
           "$-1 \\le r \\le 1$: the sign gives the direction, and $|r|$ near $1$ means a strong linear pattern",
           "$r = 0.996$"
          ]
         ],
         "y": "It measures how closely the points gather around one straight line."
        },
        {
         "w": "A very strong positive linear relationship",
         "r": "Interpret the sign and size.",
         "m": "A1",
         "rules": [
          [
           "Association",
           "positive: $y$ tends to rise as $x$ rises; negative: $y$ tends to fall",
           "$y$ rises with $x$"
          ]
         ],
         "y": "Reading the cloud of points from left to right shows which way the second quantity drifts."
        },
        {
         "k": "The plotted points rise almost in a straight line."
        }
       ],
       "ans": "$r = 0.996$, very strong and positive"
      }
     ],
     "marks": 4
    },
    {
     "id": "r7-p4-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Drinks and heat",
     "stem": "The table shows the temperature $x$ in °C and the number $y$ of cold drinks sold.\n\n| $x$ ¦ $20$ ¦ $23$ ¦ $25$ ¦ $28$ ¦ $31$ ¦ $34$\n| $y$ ¦ $41$ ¦ $52$ ¦ $60$ ¦ $69$ ¦ $83$ ¦ $94$",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the line of best fit, to 3 significant figures.",
       "sol": [
        {
         "p": "Enter the two lists and ask for a linear model."
        },
        {
         "w": "Run linear regression on the two lists",
         "r": "Use STAT, CALC, REG, X.",
         "m": "M1",
         "rules": [
          [
           "Linear function",
           "equal steps in $x$ give equal changes in $y$, so $y = mx + b$",
           "a constant change for each degree"
          ]
         ],
         "y": "Each step of $1$ across adds the same $m$, which keeps every point on one straight line."
        },
        {
         "w": "$y = 3.79x - 35.1$",
         "r": "Record the coefficients.",
         "m": "A1"
        },
        {
         "k": "The slope means about $3.8$ more drinks for each extra degree."
        }
       ],
       "ans": "$y = 3.79x - 35.1$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Estimate the sales at $27$ °C and say whether this is interpolation.",
       "sol": [
        {
         "p": "Substitute into the model and compare the input with the data."
        },
        {
         "w": "$3.79(27) - 35.1 = 67.2$, so about $67$ drinks",
         "r": "Substitute $x = 27$.",
         "m": "A1",
         "rules": [
          [
           "Point on a line",
           "a point is on a line when its coordinates make the equation true",
           "on the line of fit"
          ]
         ],
         "y": "The line is the picture of every pair $(x, y)$ that satisfies the equation."
        },
        {
         "w": "Interpolation, since $27$ is between $20$ and $34$",
         "r": "State why.",
         "m": "R1",
         "rules": [
          [
           "Interpolation and extrapolation",
           "inside the data range: interpolation. Outside: extrapolation",
           "inside the data range"
          ]
         ],
         "y": "The data only shows the pattern where it was measured, and nothing promises that it continues."
        },
        {
         "k": "The value lies between the sales at $25$ and $28$ °C."
        }
       ],
       "ans": "About $67$ drinks; interpolation"
      }
     ],
     "marks": 4
    },
    {
     "id": "r7-p4-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "One point changes everything",
     "stem": "A researcher studies $7$ stores: the number of staff $x$ and the number of customers served in an hour $y$.\n\n| $x$ ¦ $2$ ¦ $3$ ¦ $4$ ¦ $5$ ¦ $6$ ¦ $7$ ¦ $14$\n| $y$ ¦ $14$ ¦ $17$ ¦ $16$ ¦ $20$ ¦ $21$ ¦ $24$ ¦ $8$",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Use your calculator to find $r$ for all $7$ stores, and again without the store with $14$ staff. Give rounded answers to $3$ significant figures.",
       "sol": [
        {
         "p": "Run the calculator twice, once with the full lists and once with the last pair deleted."
        },
        {
         "f": "[[scatter 0 16 2 0 28 4 | dots 2,14 3,17 4,16 5,20 6,21 7,24 | open 14,8 | xl Number of staff | yl Customers in an hour]]",
         "c": "The open point is the store with $14$ staff."
        },
        {
         "w": "All stores: $r = -0.431$ $(-0.430680\\ldots)$",
         "r": "Use CALC, REG, X, ax+b.",
         "m": "A1",
         "rules": [
          [
           "Line from the calculator",
           "Statistics menu: lists, then CALC, REG, X, ax+b; \"a\" is the slope and \"b\" the intercept",
           ""
          ]
         ],
         "y": "It works out the least-squares line from every point in the lists, so nothing is read by eye."
        },
        {
         "w": "Without it: $r = 0.961$ $(0.961346\\ldots)$",
         "r": "Delete the last pair and repeat.",
         "m": "A1"
        },
        {
         "k": "The six filled points rise in a narrow band, which fits a value close to $1$."
        }
       ],
       "ans": "$-0.431$ with all stores, $0.961$ without the last one"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Explain why a single store has such a large effect on $r$.",
       "sol": [
        {
         "p": "Compare the position of the last store with the center of the others, in both directions."
        },
        {
         "w": "Its $x$-value, $14$, is far to the right of the others",
         "r": "Look at the $x$-direction.",
         "m": "R1"
        },
        {
         "w": "Its $y$-value is the lowest, although the pattern would suggest a very high one, so it pulls the line down",
         "r": "Look at the $y$-direction.",
         "m": "R1",
         "rules": [
          [
           "Outlier",
           "a point that lies far from the pattern of the others",
           ""
          ]
         ],
         "y": "One unusual point can be spotted only by comparing it with where the rest lie."
        },
        {
         "k": "Following the pattern of the six, $14$ staff would serve about $37$ customers, not $8$."
        }
       ],
       "ans": "It is far from the others in $x$ and far below the pattern in $y$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "The researcher reports only \"$r = -0.431$, so stores with more staff serve fewer customers.\" Give a better report.",
       "sol": [
        {
         "p": "A fair report shows the main pattern and the unusual store, not one number that describes neither."
        },
        {
         "w": "For the six stores with $2$ to $7$ staff, there is a strong positive relationship, $r = 0.961$",
         "r": "Report the main pattern.",
         "m": "A1",
         "rules": [
          [
           "Describing a scatterplot",
           "direction, form, strength and unusual features, in context",
           ""
          ]
         ],
         "y": "Together these say what a person who cannot see the graph needs to know."
        },
        {
         "w": "One store with $14$ staff is an outlier with only $8$ customers, and it should be looked at separately",
         "r": "Report the outlier too.",
         "m": "A1"
        },
        {
         "k": "This statement agrees with the graph, while the first report is wrong for six stores out of seven."
        }
       ],
       "ans": "Strong positive for six stores ($r = 0.961$), with one outlier that needs its own explanation"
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
   "title": "Reading and using a regression line",
   "skills": "6.10, 6.11",
   "topic": "Linear regression",
   "uses": [
    4
   ],
   "goal": "Say what the slope and intercept mean, make predictions, and decide when to trust them.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "r7-p5-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "The regression line for the mass of a puppy is predicted mass $= 1.2 + 0.45(\\text{age})$, with mass in kilograms and age in weeks. What does $0.45$ mean?",
     "opts": [
      {
       "t": "The correlation between age and mass is $0.45$.",
       "fb": "The slope has units and $r$ does not.",
       "ok": false,
       "y": "Took the slope as the correlation."
      },
      {
       "t": "Every puppy gains exactly $0.45$ kg each week.",
       "fb": "The line gives predictions, not facts about each puppy.",
       "ok": false,
       "y": "Left out the word \"predicted\"."
      },
      {
       "t": "The predicted mass increases by $0.45$ kg for each extra week of age.",
       "fb": "The slope is a change per unit of $x$.",
       "ok": true
      },
      {
       "t": "A newborn puppy is predicted to have a mass of $0.45$ kg.",
       "fb": "That is the intercept, $1.2$ kg.",
       "ok": false,
       "y": "Swapped slope and intercept."
      }
     ],
     "sol": [
      {
       "p": "$0.45$ multiplies the age, so ask what happens to the prediction when the age goes up by $1$."
      },
      {
       "w": "$0.45$ kg for each week",
       "r": "Read the units of the slope: units of $y$ per unit of $x$.",
       "rules": [
        [
         "Slope of a regression line",
         "the predicted change in $y$ for each increase of $1$ in $x$",
         "$b = 0.45$"
        ]
       ],
       "y": "One more unit of $x$ adds $b$ to $a + bx$, whatever the starting value."
      },
      {
       "k": "At $4$ weeks the prediction is $3$ kg and at $5$ weeks it is $3.45$ kg, a change of $0.45$ kg."
      }
     ],
     "marks": 1
    },
    {
     "id": "r7-p5-m2",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "A line is fitted to the heights of children from $2$ to $10$ years old: predicted height $= 77 + 6.2(\\text{age})$, in centimeters. It gives $201$ cm for a person of $20$. What should you conclude?",
     "opts": [
      {
       "t": "The prediction cannot be trusted, because $20$ is far outside the ages in the data.",
       "fb": "Children stop growing, so the pattern changes.",
       "ok": true
      },
      {
       "t": "The arithmetic must be wrong.",
       "fb": "$77 + 6.2(20) = 201$.",
       "ok": false,
       "y": "Looked for a mistake in the calculation instead of in the use."
      },
      {
       "t": "People of $20$ are about $201$ cm tall.",
       "fb": "This is far above a usual adult height.",
       "ok": false,
       "y": "Used the line without checking the range."
      },
      {
       "t": "The line is wrong for children too.",
       "fb": "It may be very good between $2$ and $10$ years.",
       "ok": false,
       "y": "Threw away the model because of a bad use of it."
      }
     ],
     "sol": [
      {
       "p": "Compare the $x$-value with the range of the data before you believe a prediction."
      },
      {
       "w": "$20$ is not between $2$ and $10$",
       "r": "Check the range of $x$.",
       "rules": [
        [
         "Line of fit predictions",
         "trust them inside the range of the data; far outside it the trend may change",
         ""
        ]
       ],
       "y": "The line is built only from what was measured, so beyond that nothing supports it."
      },
      {
       "k": "By the same line a person of $50$ would be $387$ cm tall, which is impossible."
      }
     ],
     "marks": 1
    },
    {
     "id": "r7-p5-m3",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "Ice cream sales and sunburns are strongly correlated. What follows?",
     "opts": [
      {
       "t": "Sunburn causes ice cream sales",
       "fb": "Neither direction is shown.",
       "ok": false,
       "y": "Reversed an unsupported cause."
      },
      {
       "t": "A third factor, such as hot weather, may explain both",
       "fb": "Correlation alone does not show cause.",
       "ok": true
      },
      {
       "t": "Ice cream causes sunburn",
       "fb": "Eating does not burn skin.",
       "ok": false,
       "y": "Treated correlation as cause."
      },
      {
       "t": "There is no link at all",
       "fb": "The data show a link.",
       "ok": false,
       "y": "Rejected the correlation itself."
      }
     ],
     "sol": [
      {
       "p": "Ask what else changes when both quantities rise."
      },
      {
       "w": "Hot, sunny days raise both",
       "r": "Look for a shared cause.",
       "rules": [
        [
         "Association and cause",
         "an association alone does not show that one quantity causes the other",
         "correlation is not cause"
        ]
       ],
       "y": "A third thing can push both quantities the same way, with no link between the two themselves."
      },
      {
       "k": "On cold days both would fall together."
      }
     ],
     "marks": 1
    },
    {
     "id": "r7-p5-m4",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "A regression line was made from data with $x$ from $4$ to $15$. Which prediction is an interpolation?",
     "opts": [
      {
       "t": "The value of $y$ when $x = 2$",
       "fb": "$2$ is below $4$.",
       "ok": false,
       "y": "Looked only at the largest value."
      },
      {
       "t": "The value of $y$ when $x = 20$",
       "fb": "$20$ is above the largest data value.",
       "ok": false,
       "y": "Chose an extrapolation."
      },
      {
       "t": "The value of $y$ when $x = 11$",
       "fb": "$11$ is between $4$ and $15$.",
       "ok": true
      },
      {
       "t": "The value of $y$ when $x = 0$",
       "fb": "$0$ is below the smallest data value.",
       "ok": false,
       "y": "Thought the intercept is always inside the data."
      }
     ],
     "sol": [
      {
       "p": "Compare each $x$ with the smallest and largest $x$ in the data."
      },
      {
       "w": "$4 \\leq 11 \\leq 15$",
       "r": "Only $11$ is in the range of the data.",
       "rules": [
        [
         "Interpolation and extrapolation",
         "inside the data range: interpolation. Outside: extrapolation",
         "the data range is $4$ to $15$"
        ]
       ],
       "y": "The data only shows the pattern where it was measured, and nothing promises that it continues."
      },
      {
       "k": "The other three values, $0$, $2$ and $20$, all lie outside."
      }
     ],
     "marks": 1
    },
    {
     "id": "r7-p5-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Steps and energy",
     "stem": "A watch shows the number of steps on $30$ days, from $2000$ to $12\\,000$ steps. The regression line for the energy used is $E = 0.042s + 18$, where $s$ is the number of steps and $E$ is in kilocalories.",
     "parts": [
      {
       "label": "a",
       "marks": 1,
       "text": "Predict the energy used for $8000$ steps.",
       "sol": [
        {
         "p": "$8000$ is a value of $s$."
        },
        {
         "w": "$E = 0.042(8000) + 18 = 354$ kcal",
         "r": "Substitute in the line.",
         "m": "A1",
         "rules": [
          [
           "Least-squares line",
           "$\\hat{y} = a + bx$ makes the sum of the squared residuals as small as possible",
           "$x = 8000$, slope $0.042$, intercept $18$"
          ]
         ],
         "y": "It balances the misses of all the points at once, so no other line misses by less overall."
        },
        {
         "k": "$1000$ steps use about $42$ kcal, and $8 \\times 42 = 336$, close to $354$."
        }
       ],
       "ans": "$354$ kcal"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "What does the slope mean? Use $1000$ steps in your answer.",
       "sol": [
        {
         "p": "The slope is the change in $E$ for one more step. Multiply it by $1000$."
        },
        {
         "w": "$0.042 \\times 1000 = 42$",
         "r": "One step is too small to notice, so use $1000$.",
         "m": "M1",
         "rules": [
          [
           "Slope of a regression line",
           "the predicted change in $y$ for each increase of $1$ in $x$",
           "$0.042$ kcal for each extra step"
          ]
         ],
         "y": "One more unit of $x$ adds $b$ to $a + bx$, whatever the starting value."
        },
        {
         "w": "Each extra $1000$ steps adds about $42$ kcal to the prediction",
         "r": "Say what changes, by how much, and the units.",
         "m": "A1"
        },
        {
         "k": "From $8000$ to $9000$ steps the prediction goes from $354$ to $396$, which is $42$ more."
        }
       ],
       "ans": "Each extra $1000$ steps adds about $42$ kcal"
      },
      {
       "label": "c",
       "marks": 1,
       "text": "Should the line be used for a day with $25\\,000$ steps? Give a reason.",
       "sol": [
        {
         "p": "Compare the value with the range of the data."
        },
        {
         "w": "No: $25\\,000$ is far above $12\\,000$, the most steps in the data",
         "r": "Name the range in your reason.",
         "m": "R1",
         "rules": [
          [
           "Interpolation and extrapolation",
           "inside the data range: interpolation. Outside: extrapolation",
           "$25\\,000$ is outside $2000$ to $12\\,000$"
          ]
         ],
         "y": "The data only shows the pattern where it was measured, and nothing promises that it continues."
        },
        {
         "k": "It is more than double the largest value that was measured."
        }
       ],
       "ans": "No, it is an extrapolation far outside the data"
      }
     ],
     "marks": 4
    },
    {
     "id": "r7-p5-f2",
     "type": "frq",
     "level": "On-level",
     "title": "An aging car",
     "stem": "A car's value $y$, in thousands of baht, after $x$ years is shown.\n\n| $x$ ¦ $1$ ¦ $2$ ¦ $3$ ¦ $4$ ¦ $5$\n| $y$ ¦ $610$ ¦ $552$ ¦ $498$ ¦ $431$ ¦ $385$",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the line of best fit.",
       "sol": [
        {
         "p": "A linear regression gives the yearly loss and the starting value."
        },
        {
         "w": "Run linear regression",
         "r": "Enter the lists.",
         "m": "M1",
         "rules": [
          [
           "Linear function",
           "equal steps in $x$ give equal changes in $y$, so $y = mx + b$",
           "value against years"
          ]
         ],
         "y": "Each step of $1$ across adds the same $m$, which keeps every point on one straight line."
        },
        {
         "w": "$y = -57.1x + 667$",
         "r": "Round to 3 significant figures.",
         "m": "A1"
        },
        {
         "k": "The line gives about $495$ at $x = 3$, close to $498$."
        }
       ],
       "ans": "$y = -57.1x + 667$"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "Interpret the slope.",
       "sol": [
        {
         "p": "Name what changes for each extra year."
        },
        {
         "w": "The car loses about $57{,}100$ baht each year",
         "r": "State the meaning with units.",
         "m": "A1",
         "rules": [
          [
           "Slope-intercept form",
           "$y = mx + b$",
           "$m = -57.1$"
          ]
         ],
         "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
        },
        {
         "k": "The data drop by about $56$ each year on average."
        }
       ],
       "ans": "It loses about $57$ thousand baht a year"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Use the model to predict the value after $8$ years, and comment on the prediction.",
       "sol": [
        {
         "p": "Substitute, then ask whether the input lies within the data."
        },
        {
         "w": "$-57.1(8) + 667 = 210$, using unrounded values $210$",
         "r": "Substitute $x = 8$.",
         "m": "A1",
         "rules": [
          [
           "Point on a line",
           "a point is on a line when its coordinates make the equation true",
           "on the line of fit"
          ]
         ],
         "y": "The line is the picture of every pair $(x, y)$ that satisfies the equation."
        },
        {
         "w": "Unreliable: $8$ years is outside the data",
         "r": "Comment on extrapolation.",
         "m": "R1",
         "rules": [
          [
           "Interpolation and extrapolation",
           "inside the data range: interpolation. Outside: extrapolation",
           "beyond $5$ years"
          ]
         ],
         "y": "The data only shows the pattern where it was measured, and nothing promises that it continues."
        },
        {
         "k": "A line would eventually predict a negative value, which a car cannot have."
        }
       ],
       "ans": "About $210$ thousand baht, but it is an extrapolation"
      },
      {
       "label": "d",
       "marks": 2,
       "text": "Find the residual at $x = 4$.",
       "sol": [
        {
         "p": "A residual compares the real value with the model."
        },
        {
         "w": "Predicted: $-57.1(4) + 666.5 = 438.1$",
         "r": "Find the model value.",
         "m": "M1",
         "rules": [
          [
           "Residual",
           "residual $=$ actual value $-$ predicted value",
           "actual minus predicted"
          ]
         ],
         "y": "It is the vertical gap between a data point and the model."
        },
        {
         "w": "$431 - 438.1 = -7.1$",
         "r": "Subtract from the actual value.",
         "m": "A1"
        },
        {
         "k": "The negative sign says the point lies below the line."
        }
       ],
       "ans": "$-7.1$ thousand baht"
      }
     ],
     "marks": 7
    },
    {
     "id": "r7-p5-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Deliveries by bicycle",
     "stem": "A shop delivers food by bicycle. The table shows the distance $x$ in kilometers and the time $y$ in minutes for $6$ deliveries.\n\n| $x$ ¦ $1$ ¦ $2$ ¦ $4$ ¦ $5$ ¦ $7$ ¦ $9$\n| $y$ ¦ $9$ ¦ $12$ ¦ $19$ ¦ $21$ ¦ $29$ ¦ $34$",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the regression line of $y$ on $x$, with both numbers to $3$ significant figures.",
       "sol": [
        {
         "p": "Enter the distances in List 1 and the times in List 2, then use linear regression."
        },
        {
         "w": "[[scatter 0 10 1 0 40 10 | dots 1,9 2,12 4,19 5,21 7,29 9,34 | line 3.184,5.809 | xl Distance (km) | yl Time (min)]]",
         "r": "The points are close to a line, so a linear model is suitable.",
         "m": "M1",
         "rules": [
          [
           "Line from the calculator",
           "Statistics menu: lists, then CALC, REG, X, ax+b; \"a\" is the slope and \"b\" the intercept",
           "$a = 3.1838\\ldots$ is the slope, $b = 5.8088\\ldots$ the intercept"
          ]
         ],
         "y": "It works out the least-squares line from every point in the lists, so nothing is read by eye."
        },
        {
         "w": "$y = 3.18x + 5.81$",
         "r": "Round only when you write the answer.",
         "m": "A1"
        },
        {
         "k": "At $x = 5$ the line gives $21.7$, close to the $21$ in the table."
        }
       ],
       "ans": "$y = 3.18x + 5.81$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Explain what the slope and the intercept mean here.",
       "sol": [
        {
         "p": "The slope goes with the distance. The intercept is the time for $0$ km."
        },
        {
         "w": "Slope: each extra kilometer adds about $3.18$ minutes",
         "r": "Use the units minutes per kilometer.",
         "m": "A1",
         "rules": [
          [
           "Slope of a regression line",
           "the predicted change in $y$ for each increase of $1$ in $x$",
           "$3.18$ minutes for each kilometer"
          ]
         ],
         "y": "One more unit of $x$ adds $b$ to $a + bx$, whatever the starting value."
        },
        {
         "w": "Intercept: a delivery of $0$ km would take about $5.81$ minutes",
         "r": "Put $x = 0$.",
         "m": "A1",
         "rules": [
          [
           "Intercept of a regression line",
           "the predicted $y$ when $x = 0$",
           "$5.81$ minutes at $x = 0$"
          ]
         ],
         "y": "The term $bx$ is $0$ there, so only $a$ is left."
        },
        {
         "w": "This can be the time to collect the food and find the customer",
         "r": "Say if the number makes sense here.",
         "m": "R1"
        },
        {
         "k": "A $1$ km delivery took $9$ minutes, and $5.81 + 3.18 = 8.99$."
        }
       ],
       "ans": "Slope: about $3.18$ min for each extra km. Intercept: about $5.81$ min that does not depend on the distance"
      },
      {
       "label": "c",
       "marks": 3,
       "text": "Predict the time for $6$ km and for $30$ km. Which prediction do you trust more, and why?",
       "sol": [
        {
         "p": "Use the unrounded line for both, then compare each distance with the data."
        },
        {
         "w": "$6$ km: $24.9$ minutes",
         "r": "$3.1838\\ldots(6) + 5.8088\\ldots$",
         "m": "A1",
         "rules": [
          [
           "Keep unrounded values",
           "store a value and use every digit until the final answer",
           "use the regression equation stored in the calculator"
          ]
         ],
         "y": "A small rounding error grows when the number is multiplied or raised to a power."
        },
        {
         "w": "$30$ km: $101$ minutes",
         "r": "$3.1838\\ldots(30) + 5.8088\\ldots$",
         "m": "A1"
        },
        {
         "w": "Trust $6$ km more: it is inside the data, from $1$ to $9$ km, and $30$ km is far outside",
         "r": "A long ride may be slower, because the rider gets tired.",
         "m": "R1",
         "rules": [
          [
           "Interpolation and extrapolation",
           "inside the data range: interpolation. Outside: extrapolation",
           "the data range is $1$ to $9$ km"
          ]
         ],
         "y": "The data only shows the pattern where it was measured, and nothing promises that it continues."
        },
        {
         "k": "$24.9$ is between the times for $5$ km and $7$ km, $21$ and $29$ minutes."
        }
       ],
       "ans": "$24.9$ min and $101$ min; $6$ km is more reliable because it is an interpolation"
      }
     ],
     "marks": 8
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 6,
   "title": "Residuals",
   "skills": "6.09",
   "topic": "Linear regression",
   "uses": [
    5
   ],
   "goal": "Find residuals, read a residual plot and decide if a line is a good model.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "r7-p6-m1",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A regression line gives $\\hat{y} = 20 + 3x$. One of the data points is $(8, 41)$. What is its residual?",
     "opts": [
      {
       "t": "$-3$",
       "fb": "Actual minus predicted is $41 - 44$.",
       "ok": true
      },
      {
       "t": "$44$",
       "fb": "This is the predicted value.",
       "ok": false,
       "y": "Stopped after the prediction."
      },
      {
       "t": "$3$",
       "fb": "Check the order of the subtraction.",
       "ok": false,
       "y": "Subtracted actual from predicted."
      },
      {
       "t": "$41$",
       "fb": "This is the actual value.",
       "ok": false,
       "y": "Gave $y$ in place of the gap to the line."
      }
     ],
     "sol": [
      {
       "p": "A residual compares the real $y$ with the line's $y$ at the same $x$. Find the prediction first."
      },
      {
       "w": "$\\hat{y} = 20 + 3(8) = 44$",
       "r": "Put $x = 8$ into the line.",
       "rules": [
        [
         "Least-squares line",
         "$\\hat{y} = a + bx$ makes the sum of the squared residuals as small as possible",
         "$a = 20$, $b = 3$, $x = 8$"
        ]
       ],
       "y": "It balances the misses of all the points at once, so no other line misses by less overall."
      },
      {
       "w": "$41 - 44 = -3$",
       "r": "Take actual minus predicted.",
       "rules": [
        [
         "Residual",
         "residual $=$ actual value $-$ predicted value",
         "actual $41$, predicted $44$"
        ]
       ],
       "y": "It is the vertical gap between a data point and the model."
      },
      {
       "f": "[[scatter 0 12 2 0 60 10 | line 3,20 | dots 8,41 | res 8,41 3,20 $-3$ | xl $x$ | yl $y$]]",
       "c": "The point is $3$ below the line."
      },
      {
       "k": "A point below the line must have a negative residual."
      }
     ],
     "marks": 1
    },
    {
     "id": "r7-p6-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Which residual plot shows that a line is a suitable model?\n\n[[scatter 0 10 2 -4 4 2 | zero | dots 1,1.5 2,-2 3,0.5 4,2.2 5,-1.2 6,-2.4 7,1.8 8,-0.6 9,1 | xl Plot P]]\n\n[[scatter 0 10 2 -4 4 2 | zero | dots 1,3 2,1.2 3,-0.4 4,-1.8 5,-2.4 6,-1.9 7,-0.5 8,1 9,2.8 | xl Plot Q]]\n\n[[scatter 0 10 2 -4 4 2 | zero | dots 1,-2.6 2,-1 3,0.6 4,1.8 5,2.3 6,1.7 7,0.5 8,-1.1 9,-2.4 | xl Plot R]]",
     "opts": [
      {
       "t": "Plot P only",
       "fb": "The points are scattered with no pattern.",
       "ok": true
      },
      {
       "t": "Plots Q and R",
       "fb": "Both are curved.",
       "ok": false,
       "y": "Thought that a neat pattern means a good model."
      },
      {
       "t": "Plot Q only",
       "fb": "The points make a U shape.",
       "ok": false,
       "y": "Looked for a clear shape in place of no shape."
      },
      {
       "t": "None of them, because no residual is $0$",
       "fb": "Real data almost never lie exactly on a line.",
       "ok": false,
       "y": "Expected a perfect fit."
      }
     ],
     "sol": [
      {
       "p": "Residuals are what the line leaves behind. If the line has caught the whole pattern, nothing with a shape should remain."
      },
      {
       "w": "Q and R have a curve left over, P does not",
       "r": "Look for a leftover pattern.",
       "rules": [
        [
         "Residual plot",
         "a model is suitable when its residuals show no pattern",
         ""
        ]
       ],
       "y": "A curve left in the residuals is structure that the model missed."
      },
      {
       "k": "In Q the line is too low at both ends and too high in the middle, which happens when the data curve upward."
      }
     ],
     "marks": 1
    },
    {
     "id": "r7-p6-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A line is fitted to some data, and $r = 0.96$. The residual plot has a clear U shape. What should you conclude?",
     "opts": [
      {
       "t": "The line is the right model, because $r$ is close to $1$.",
       "fb": "$r$ can be large for a curve that keeps rising.",
       "ok": false,
       "y": "Trusted $r$ without the residual plot."
      },
      {
       "t": "$r$ was worked out wrongly.",
       "fb": "Both facts can be true together.",
       "ok": false,
       "y": "Thought that a high $r$ and a curve cannot go together."
      },
      {
       "t": "The data have no relationship.",
       "fb": "The relationship is strong, but not linear.",
       "ok": false,
       "y": "Took a pattern in the residuals as a sign of no link."
      },
      {
       "t": "A curved model would fit better than the line.",
       "fb": "The leftover curve shows what the line has missed.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "$r$ says how close the points are to a line. The residual plot says if a line is the right shape. Use the second for the choice of model."
      },
      {
       "w": "A U shape is a pattern, so the line is not suitable",
       "r": "Read the residual plot.",
       "rules": [
        [
         "Residual plot",
         "a model is suitable when its residuals show no pattern",
         ""
        ]
       ],
       "y": "A curve left in the residuals is structure that the model missed."
      },
      {
       "k": "For $1, 2, 4, 8, 16$ at $x = 1$ to $5$, $r$ is $0.933$, but the numbers double each time and are not linear."
      }
     ],
     "marks": 1
    },
    {
     "id": "r7-p6-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Battery level",
     "stem": "The regression line for the battery of a phone is predicted level $= 98 - 7.5(\\text{hours})$, where the level is a percent.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Predict the battery level after $6$ hours of use.",
       "sol": [
        {
         "p": "Put the number of hours into the line."
        },
        {
         "w": "$98 - 7.5(6)$",
         "r": "Replace the hours by $6$.",
         "m": "M1",
         "rules": [
          [
           "Least-squares line",
           "$\\hat{y} = a + bx$ makes the sum of the squared residuals as small as possible",
           "$a = 98$, $b = -7.5$, $x = 6$"
          ]
         ],
         "y": "It balances the misses of all the points at once, so no other line misses by less overall."
        },
        {
         "w": "$= 53$",
         "r": "Work out $98 - 45$.",
         "m": "A1"
        },
        {
         "k": "$6$ hours lose $45$ points, a little less than half of the battery."
        }
       ],
       "ans": "$53\\%$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "After $6$ hours the real level is $56\\%$. Find the residual and say what it means.",
       "sol": [
        {
         "p": "Compare the real level with the prediction from part (a), in the order actual minus predicted."
        },
        {
         "w": "$56 - 53 = 3$",
         "r": "Subtract the prediction.",
         "m": "A1",
         "rules": [
          [
           "Residual",
           "residual $=$ actual value $-$ predicted value",
           "actual $56$, predicted $53$"
          ]
         ],
         "y": "It is the vertical gap between a data point and the model."
        },
        {
         "w": "The battery has $3$ percentage points more than the line predicts",
         "r": "The sign is positive, so the real value is above the line.",
         "m": "A1"
        },
        {
         "k": "Adding the residual to the prediction gives back the real level: $53 + 3 = 56$."
        }
       ],
       "ans": "$3$: the real level is $3$ points higher than predicted"
      }
     ],
     "marks": 4
    },
    {
     "id": "r7-p6-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Reading a residual plot",
     "stem": "A line predicts the height of a tomato plant from its age. The graph shows the residuals.\n\n[[scatter 0 40 5 -6 6 2 | zero | dots 5,2 10,-3 15,1 20,4 25,-1 30,-4 35,1 | xl Age (days) | yl Residual (cm)]]",
     "parts": [
      {
       "label": "a",
       "marks": 1,
       "text": "At which age is the plant's actual height farthest above the predicted height?",
       "sol": [
        {
         "p": "\"Above the prediction\" means a positive residual, so look for the highest point."
        },
        {
         "w": "$20$ days",
         "r": "Read the age of the highest point.",
         "m": "A1",
         "rules": [
          [
           "Over and under estimates",
           "a positive residual means the model is too low, and a negative residual means it is too high",
           ""
          ]
         ],
         "y": "The residual is actual minus predicted."
        },
        {
         "k": "Its residual is $4$ cm, and no other point is higher than $2$ cm."
        }
       ],
       "ans": "$20$ days"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "The line predicts $62$ cm at $30$ days. Find the actual height.",
       "sol": [
        {
         "p": "Read the residual at $30$ days and add it to the prediction."
        },
        {
         "w": "The residual at $30$ days is $-4$",
         "r": "Read the graph.",
         "m": "M1",
         "rules": [
          [
           "Residual",
           "residual $=$ actual value $-$ predicted value",
           "predicted $62$, residual $-4$"
          ]
         ],
         "y": "It is the vertical gap between a data point and the model."
        },
        {
         "w": "$62 + (-4) = 58$",
         "r": "Actual is predicted plus residual.",
         "m": "A1"
        },
        {
         "k": "The point lies below $0$, so the actual height must be smaller than $62$ cm."
        }
       ],
       "ans": "$58$ cm"
      },
      {
       "label": "c",
       "marks": 1,
       "text": "Is a linear model suitable? Give a reason.",
       "sol": [
        {
         "p": "Look for a pattern in the residuals."
        },
        {
         "w": "Yes, the points are scattered above and below $0$ with no curve",
         "r": "Give the reason from the plot.",
         "m": "R1",
         "rules": [
          [
           "Residual plot",
           "a model is suitable when its residuals show no pattern",
           ""
          ]
         ],
         "y": "A curve left in the residuals is structure that the model missed."
        },
        {
         "k": "Three points are clearly above $0$ and three below, in mixed order."
        }
       ],
       "ans": "Yes, because the residual plot shows no pattern"
      }
     ],
     "marks": 4
    },
    {
     "id": "r7-p6-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Make a residual plot",
     "stem": "A ball rolls down a ramp. The table shows the distance $y$ in centimeters after $x$ seconds. The line of best fit is $\\hat{y} = 14x - 14$.\n\n| $x$ ¦ $1$ ¦ $2$ ¦ $3$ ¦ $4$ ¦ $5$\n| $y$ ¦ $4$ ¦ $12$ ¦ $24$ ¦ $42$ ¦ $58$",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Copy and complete the table of predicted values and residuals.\n\n| $x$ ¦ $1$ ¦ $2$ ¦ $3$ ¦ $4$ ¦ $5$\n| predicted ¦ $0$ ¦ $14$ ¦ ? ¦ ? ¦ ?\n| residual ¦ $4$ ¦ $-2$ ¦ ? ¦ ? ¦ ?",
       "sol": [
        {
         "p": "Use the line for each prediction. Then take actual minus predicted, in that order."
        },
        {
         "w": "$\\hat{y} = 14(3) - 14 = 28$, then $42$ and $56$",
         "r": "The prediction goes up by $14$ each second.",
         "m": "A1",
         "rules": [
          [
           "Least-squares line",
           "$\\hat{y} = a + bx$ makes the sum of the squared residuals as small as possible",
           "slope $14$, intercept $-14$"
          ]
         ],
         "y": "It balances the misses of all the points at once, so no other line misses by less overall."
        },
        {
         "w": "$24 - 28 = -4$",
         "r": "The third point is below the line.",
         "m": "M1",
         "rules": [
          [
           "Residual",
           "residual $=$ actual value $-$ predicted value",
           "actual $24$, predicted $28$"
          ]
         ],
         "y": "It is the vertical gap between a data point and the model."
        },
        {
         "w": "$42 - 42 = 0$ and $58 - 56 = 2$",
         "r": "Do the same for the last two.",
         "m": "A1"
        },
        {
         "k": "The residuals of a line of best fit add to $0$: $4 - 2 - 4 + 0 + 2 = 0$."
        }
       ],
       "ans": "Predicted $28$, $42$, $56$; residuals $-4$, $0$, $2$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Draw the residual plot.",
       "sol": [
        {
         "p": "Keep $x$ on the horizontal axis. The height of each point is its residual."
        },
        {
         "w": "$(1, 4), (2, -2), (3, -4), (4, 0), (5, 2)$",
         "r": "Pair each time with its residual.",
         "m": "A1",
         "rules": [
          [
           "Residual",
           "residual $=$ actual value $-$ predicted value",
           "height of each point in the plot"
          ]
         ],
         "y": "It is the vertical gap between a data point and the model."
        },
        {
         "w": "[[scatter 0 6 1 -6 6 2 | zero | dots 1,4 2,-2 3,-4 4,0 5,2 | xl x (s) | yl Residual (cm)]]",
         "r": "Points above the zero line are above the regression line.",
         "m": "A1"
        },
        {
         "k": "There are $5$ points, one for each pair in the table."
        }
       ],
       "ans": "Points $(1, 4)$, $(2, -2)$, $(3, -4)$, $(4, 0)$ and $(5, 2)$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Is a line a good model? Use the residual plot.",
       "sol": [
        {
         "p": "Look for a pattern in the signs from left to right."
        },
        {
         "w": "The residuals are positive, then negative, then positive: a U shape",
         "r": "Describe what you see.",
         "m": "R1",
         "rules": [
          [
           "Residual plot",
           "a model is suitable when its residuals show no pattern",
           "a pattern means the model is not suitable"
          ]
         ],
         "y": "A curve left in the residuals is structure that the model missed."
        },
        {
         "w": "No, a curve would fit better",
         "r": "Give the conclusion.",
         "m": "A1"
        },
        {
         "k": "The distance grows by $8$, $12$, $18$ and $16$ cm, not by a steady amount, which agrees with a curve."
        }
       ],
       "ans": "No: the residual plot has a U shape"
      }
     ],
     "marks": 7
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 7,
   "title": "Values of a piecewise function",
   "skills": "6.01",
   "topic": "Piecewise functions",
   "uses": [],
   "goal": "Evaluate a piecewise function from its rule or its graph, and find the inputs that give an output.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "r7-p7-m1",
     "type": "mcq",
     "kind": "First step",
     "stem": "For $f(x) = \\begin{cases} 2x & x < 3 \\\\ x - 1 & x \\ge 3 \\end{cases}$, what is $f(3)$?",
     "opts": [
      {
       "t": "$6$",
       "fb": "$x < 3$ does not include $3$.",
       "ok": false,
       "y": "Used the rule that excludes the input."
      },
      {
       "t": "Both $6$ and $2$",
       "fb": "A function gives one value.",
       "ok": false,
       "y": "Applied both rules."
      },
      {
       "t": "$2$",
       "fb": "$3$ belongs to the second rule.",
       "ok": true
      },
      {
       "t": "$4$",
       "fb": "Adding or mixing the rules is not allowed.",
       "ok": false,
       "y": "Combined the two outputs."
      }
     ],
     "sol": [
      {
       "p": "Check which inequality the input satisfies before substituting."
      },
      {
       "w": "$3 \\ge 3$, so $f(3) = 3 - 1 = 2$",
       "r": "Pick the second piece.",
       "rules": [
        [
         "Piecewise function",
         "use the rule whose part of the domain contains the input",
         "$x \\ge 3$ contains $3$"
        ]
       ],
       "y": "Each rule only describes the function on its own part, so the input decides which rule applies."
      },
      {
       "f": "[[plot -2 6 -4 7 | grid | fn 2*x ; -2 3 | open 3,6 | fn x-1 ; 3 6 | pt 3,2 se (3, 2)]]",
       "c": "At $x = 3$ only the second piece has a filled point."
      },
      {
       "k": "Just below $3$ the other rule gives about $6$, a jump down to $2$."
      }
     ],
     "marks": 1
    },
    {
     "id": "r7-p7-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "For $g(x) = \\begin{cases} 5 - x & x < 2 \\\\ 2x - 1 & x \\ge 2 \\end{cases}$, how many solutions does $g(x) = 1$ have?",
     "opts": [
      {
       "t": "One, $x = 4$",
       "fb": "$4$ is not less than $2$.",
       "ok": false,
       "y": "Accepted an answer outside its domain."
      },
      {
       "t": "One, $x = 1$",
       "fb": "$1$ is not at least $2$.",
       "ok": false,
       "y": "Accepted the other rejected answer."
      },
      {
       "t": "None",
       "fb": "The first piece gives $x = 4$ and the second $x = 1$, both outside their own pieces.",
       "ok": true
      },
      {
       "t": "Two",
       "fb": "Test $4 < 2$ and $1 \\ge 2$.",
       "ok": false,
       "y": "Counted roots without testing them."
      }
     ],
     "sol": [
      {
       "p": "Solve both rules and then ask whether each result is allowed."
      },
      {
       "w": "$x = 4$ from $5 - x = 1$, rejected; $x = 1$ from $2x - 1 = 1$, rejected",
       "r": "Test each against its domain.",
       "rules": [
        [
         "Extraneous solution",
         "test each answer in the equation as first written, and reject any that fails",
         "an answer outside its piece is rejected"
        ]
       ],
       "y": "Splitting into cases drops a condition, so a case can produce a number that does not fit the first equation."
      },
      {
       "f": "[[plot -3 6 -1 9 | grid | fn 5-x ; -3 2 | fn 2*x-1 ; 2 5 | ha 1 | pt 2,3 s (2, 3)]]",
       "c": "The whole graph is above the dashed line $y = 1$."
      },
      {
       "k": "The lowest value of $g$ is above $1$: the first piece stays above $3$ and the second starts at $3$."
      }
     ],
     "marks": 1
    },
    {
     "id": "r7-p7-m3",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "The graph of $f$ is shown. What is $f(1)$?\n\n[[plot -4 5 -3 5 | seg -3,-1 1,3 co | seg 1,-2 4,1 cc | step 1 1]]",
     "opts": [
      {
       "t": "$-2$",
       "fb": "The closed circle at $x = 1$ is at height $-2$.",
       "ok": true
      },
      {
       "t": "$3$",
       "fb": "The circle at $(1, 3)$ is open, so that point is not on the graph.",
       "ok": false,
       "y": "Read the open circle."
      },
      {
       "t": "Both $3$ and $-2$",
       "fb": "A function has only one output for each input.",
       "ok": false,
       "y": "Used both ends."
      },
      {
       "t": "$0$",
       "fb": "The graph is not at height $0$ when $x = 1$.",
       "ok": false,
       "y": "Read where the graph crosses an axis."
      }
     ],
     "sol": [
      {
       "p": "Go to $x = 1$ and look for the filled point."
      },
      {
       "w": "The filled point above or below $x = 1$ is $(1, -2)$",
       "r": "An open circle marks a point that is left out.",
       "rules": [
        [
         "Function notation",
         "$f(a)$ is the output when the input is $a$",
         "$a = 1$"
        ]
       ],
       "y": "The brackets name what goes into the rule."
      },
      {
       "k": "The open point $(1, 3)$ belongs to the left piece, which stops just before $x = 1$."
      }
     ],
     "marks": 1
    },
    {
     "id": "r7-p7-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "The graph of $g$ is shown. How many solutions does $g(x) = 2$ have?\n\n[[plot -5 6 -2 6 | seg -4,4 0,0 cc | seg 0,1 3,4 oc | seg 3,2 5,2 oc | ha 2 | step 1 1]]",
     "opts": [
      {
       "t": "More than two",
       "fb": "Every $x$ from just after $3$ to $5$ gives $2$, as well as two single points.",
       "ok": true
      },
      {
       "t": "$1$",
       "fb": "The line $y = 2$ meets more than one piece.",
       "ok": false,
       "y": "Used only one piece."
      },
      {
       "t": "$2$",
       "fb": "The flat piece also has the output $2$.",
       "ok": false,
       "y": "Left out the flat piece."
      },
      {
       "t": "$0$",
       "fb": "The line $y = 2$ meets the graph.",
       "ok": false,
       "y": "Looked at $x = 2$."
      }
     ],
     "sol": [
      {
       "p": "The output is $2$. Follow the horizontal line $y = 2$ across the whole graph."
      },
      {
       "w": "It meets the left piece at $x = -2$ and the middle piece at $x = 1$",
       "r": "One point on each sloping piece.",
       "rules": [
        [
         "Solution of a system",
         "the values that make both equations true at once",
         "graph of $g$ and the line $y = 2$"
        ]
       ],
       "y": "On a graph those values are a point on both lines, which is where the lines cross."
      },
      {
       "w": "It also lies along the flat piece, for $3 < x \\leq 5$",
       "r": "Every input there gives $2$."
      },
      {
       "k": "$x = 4$ is one of these inputs, and the graph is at height $2$ there."
      }
     ],
     "marks": 1
    },
    {
     "id": "r7-p7-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Three inputs",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "For $f(x) = \\begin{cases} x + 5 & x < -1 \\\\ x^2 & -1 \\le x \\le 3 \\\\ 2x & x > 3 \\end{cases}$, find $f(-3)$, $f(0)$ and $f(6)$.",
       "sol": [
        {
         "p": "Place each input in its interval before substituting."
        },
        {
         "f": "[[plot -5 8 -2 14 | grid | fn x+5 ; -5 -1 | open -1,4 | fn x^2 ; -1 3 | dots -1,1 3,9 | fn 2*x ; 3 7 | open 3,6 | pt -3,2 nw (−3, ?) | pt 0,0 se (0, ?) | pt 6,12 e (6, ?)]]",
         "c": "Each input is on a different piece."
        },
        {
         "w": "$f(-3) = -3 + 5 = 2$",
         "r": "$-3$ is less than $-1$.",
         "m": "A1",
         "rules": [
          [
           "Piecewise function",
           "use the rule whose part of the domain contains the input",
           "first piece"
          ]
         ],
         "y": "Each rule only describes the function on its own part, so the input decides which rule applies."
        },
        {
         "w": "$f(0) = 0^2 = 0$",
         "r": "$0$ lies between $-1$ and $3$.",
         "m": "A1",
         "rules": [
          [
           "Piecewise function",
           "use the rule whose part of the domain contains the input",
           "second piece"
          ]
         ],
         "y": "Each rule only describes the function on its own part, so the input decides which rule applies."
        },
        {
         "w": "$f(6) = 2(6) = 12$",
         "r": "$6$ is greater than $3$.",
         "m": "A1"
        },
        {
         "k": "Each input was checked against the three conditions before use."
        }
       ],
       "ans": "$f(-3) = 2$, $f(0) = 0$, $f(6) = 12$"
      }
     ],
     "marks": 3
    },
    {
     "id": "r7-p7-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Solve in pieces",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 5,
       "text": "Let $f(x) = \\begin{cases} x^2 - 1 & x < 0 \\\\ 2x + 1 & 0 \\le x \\le 3 \\\\ \\sqrt{x + 6} & x > 3 \\end{cases}$. Solve $f(x) = 3$.",
       "sol": [
        {
         "p": "Treat the three rules one at a time, and reject answers outside their intervals."
        },
        {
         "w": "$x^2 - 1 = 3$, so $x = \\pm 2$; only $x = -2$ is in $x < 0$",
         "r": "Solve the first piece.",
         "m": "M1",
         "rules": [
          [
           "Piecewise function",
           "use the rule whose part of the domain contains the input",
           "$x < 0$"
          ]
         ],
         "y": "Each rule only describes the function on its own part, so the input decides which rule applies."
        },
        {
         "w": "$2x + 1 = 3$, so $x = 1$, which is in $0 \\le x \\le 3$",
         "r": "Solve the second piece.",
         "m": "A1",
         "rules": [
          [
           "Solution of an equation",
           "a value that makes both sides equal",
           "$x = 1$"
          ]
         ],
         "y": "Putting that value in turns the equation into a true statement, so substituting is the test."
        },
        {
         "w": "$\\sqrt{x + 6} = 3$, so $x = 3$",
         "r": "Square both sides in the third piece.",
         "m": "M1",
         "rules": [
          [
           "Squaring both sides",
           "$A = B$ leads to $A^2 = B^2$, but not the other way round",
           "$\\sqrt{x + 6} = 3$"
          ]
         ],
         "y": "Opposite numbers have the same square, so squaring can let in answers that the first equation rejects. Check them."
        },
        {
         "f": "[[plot -4 9 -2 8 | grid | fn x^2-1 ; -3 0 | open 0,-1 | seg 0,1 3,7 cc | fn (x+6)^0.5 ; 3 9 | open 3,3 | ha 3 | pt -2,3 ne (−2, 3) | pt 1,3 se (1, 3)]]",
         "c": "The dashed line $y = 3$ meets the graph at $x = -2$ and $x = 1$. At $x = 3$ the last piece has only an open circle."
        },
        {
         "w": "$x = 3$ is not in $x > 3$, so reject it",
         "r": "Test against the domain.",
         "m": "R1",
         "rules": [
          [
           "Extraneous solution",
           "test each answer in the equation as first written, and reject any that fails",
           "outside the third piece"
          ]
         ],
         "y": "Splitting into cases drops a condition, so a case can produce a number that does not fit the first equation."
        },
        {
         "w": "$x = -2$ or $x = 1$",
         "r": "State the solutions.",
         "m": "A1"
        },
        {
         "k": "$f(-2) = 3$ and $f(1) = 3$, and no other input gives $3$."
        }
       ],
       "ans": "$x = -2$ or $x = 1$"
      }
     ],
     "marks": 5
    },
    {
     "id": "r7-p7-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "The price of electricity",
     "stem": "A town charges for electricity in steps. Let $C(x)$ be the monthly cost, in baht, for $x$ units:\n$$C(x) = \\begin{cases} 4x & 0 \\leq x \\leq 50 \\\\ 200 + 6(x - 50) & x > 50 \\end{cases}$$",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the cost of $30$ units and of $80$ units.",
       "sol": [
        {
         "p": "Choose the rule for each input before you calculate."
        },
        {
         "w": "$C(30) = 4(30) = 120$ baht",
         "r": "$30$ is not more than $50$.",
         "m": "A1",
         "rules": [
          [
           "Piecewise function",
           "use the rule whose part of the domain contains the input",
           "$30 \\leq 50$, so use $4x$"
          ]
         ],
         "y": "Each rule only describes the function on its own part, so the input decides which rule applies."
        },
        {
         "w": "$C(80) = 200 + 6(80 - 50) = 380$ baht",
         "r": "$80$ is more than $50$.",
         "m": "A1"
        },
        {
         "k": "The first $50$ units cost $200$ baht and the other $30$ cost $180$ baht, which is $380$ in total."
        }
       ],
       "ans": "$120$ baht and $380$ baht"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "A family pays $500$ baht. How many units did they use?",
       "sol": [
        {
         "p": "Find which rule can give $500$, then solve."
        },
        {
         "w": "$4x$ gives at most $4(50) = 200$",
         "r": "So $500$ comes from the other rule.",
         "m": "R1",
         "rules": [
          [
           "Domain and range",
           "domain: all the inputs ($x$-values); range: all the outputs ($y$-values)",
           "$4x$ with $0 \\leq x \\leq 50$ has outputs from $0$ to $200$"
          ]
         ],
         "y": "The domain is read along the horizontal axis and the range along the vertical one."
        },
        {
         "w": "$200 + 6(x - 50) = 500$",
         "r": "Set the cost equal to $500$.",
         "m": "M1"
        },
        {
         "w": "$x - 50 = 50$, so $x = 100$ units",
         "r": "Subtract $200$, then divide by $6$.",
         "m": "A1"
        },
        {
         "k": "$100$ is more than $50$, so the second rule was the right one, and $200 + 6(50) = 500$."
        }
       ],
       "ans": "$100$ units"
      },
      {
       "label": "c",
       "marks": 3,
       "text": "Another company charges $4.8$ baht for every unit. For how many units, more than $0$, do the two cost the same?",
       "sol": [
        {
         "p": "Compare $4.8x$ with each rule. Below $50$ units the town charges only $4$ baht a unit."
        },
        {
         "w": "[[plot 0 120 0 600 | seg 0,0 50,200 cc | seg 50,200 110,560 cn | fd 4.8x ; 0 115 | pt 83.3,400 nw (83.3, 400) | xl x | yl Cost | step 20 100]]",
         "r": "The dashed line is the other company.",
         "m": "M1"
        },
        {
         "w": "$4.8x = 200 + 6(x - 50)$",
         "r": "They can be equal only on the second rule.",
         "m": "M1",
         "rules": [
          [
           "Solution of a system",
           "the values that make both equations true at once",
           "$C(x) = 4.8x$ with $x > 50$"
          ]
         ],
         "y": "On a graph those values are a point on both lines, which is where the lines cross."
        },
        {
         "w": "$100 = 1.2x$, so $x = 83.3$ units",
         "r": "Expand, then collect like terms.",
         "m": "A1"
        },
        {
         "k": "The town charges $200 + 6(33.3) = 400$ baht and the other company $4.8(83.3) = 400$ baht."
        }
       ],
       "ans": "About $83.3$ units"
      }
     ],
     "marks": 8
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 8,
   "title": "Graph and write piecewise functions",
   "skills": "6.01, 6.02",
   "topic": "Piecewise functions",
   "uses": [
    7
   ],
   "goal": "Draw a piecewise function with open and closed ends, and write the rule from a graph or a situation.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "r7-p8-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "On the graph of $f(x) = \\begin{cases} x + 1 & x < 2 \\\\ 5 & x \\ge 2 \\end{cases}$, how is the end of each piece drawn at $x = 2$?",
     "opts": [
      {
       "t": "Open circle at $(2, 3)$ and closed circle at $(2, 5)$",
       "fb": "Only $x \\ge 2$ includes the input $2$.",
       "ok": true
      },
      {
       "t": "Open circle at both points",
       "fb": "One piece must give $f(2)$.",
       "ok": false,
       "y": "Left $f(2)$ without a value."
      },
      {
       "t": "Closed circle at both points",
       "fb": "That would give $f(2)$ two values.",
       "ok": false,
       "y": "Included the boundary in both pieces."
      },
      {
       "t": "Closed circle at $(2, 3)$ and open circle at $(2, 5)$",
       "fb": "$x < 2$ does not include $2$.",
       "ok": false,
       "y": "Swapped which piece owns the boundary."
      }
     ],
     "sol": [
      {
       "p": "Look at which inequality includes the boundary."
      },
      {
       "f": "[[plot -2 6 -1 8 | seg -2,-1 2,3 co | seg 2,5 6,5 cc | tag 2,3 se (2, 3) | pt 2,5 nw (2, 5)]]",
       "c": ""
      },
      {
       "w": "$x < 2$ excludes $2$, so $(2, 3)$ is open; $x \\ge 2$ includes it, so $(2, 5)$ is closed",
       "r": "Read both conditions.",
       "rules": [
        [
         "Piecewise function",
         "use the rule whose part of the domain contains the input",
         "the input $2$ belongs to the second piece"
        ]
       ],
       "y": "Each rule only describes the function on its own part, so the input decides which rule applies."
      },
      {
       "k": "$f(2) = 5$ is one single value, as a function needs."
      }
     ],
     "marks": 1
    },
    {
     "id": "r7-p8-m2",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "Which function has this graph?\n\n[[plot -4 5 -2 6 | seg -3,3 0,0 co | seg 0,1 4,3 cc | pt -3,3 nw (−3, 3) | pt 4,3 ne (4, 3)]]",
     "opts": [
      {
       "t": "$f(x) = \\begin{cases} -x & -3 \\le x < 0 \\\\ 2x + 1 & 0 \\le x \\le 4 \\end{cases}$",
       "fb": "At $x = 4$ that gives $9$, not $3$.",
       "ok": false,
       "y": "Turned the slope of the right piece upside down."
      },
      {
       "t": "$f(x) = \\begin{cases} -x & -3 \\le x < 0 \\\\ \\dfrac12x + 1 & 0 \\le x \\le 4 \\end{cases}$",
       "fb": "Both pieces match the slopes and the endpoints.",
       "ok": true
      },
      {
       "t": "$f(x) = \\begin{cases} x & -3 \\le x < 0 \\\\ \\dfrac12x + 1 & 0 \\le x \\le 4 \\end{cases}$",
       "fb": "The left piece goes down to the right.",
       "ok": false,
       "y": "Lost the negative slope of the left piece."
      },
      {
       "t": "$f(x) = \\begin{cases} -x & -3 \\le x \\le 0 \\\\ \\dfrac12x + 1 & 0 < x \\le 4 \\end{cases}$",
       "fb": "The filled dot at $x = 0$ is on the right piece.",
       "ok": false,
       "y": "Gave the boundary to the wrong piece."
      }
     ],
     "sol": [
      {
       "p": "Treat each segment separately: its slope, its intercept and its ends."
      },
      {
       "f": "[[plot -4 5 -2 6 | seg -3,3 0,0 co | seg 0,1 4,3 cc | slope 0,1 4,3 | slope -3,3 0,0 | pt -3,3 nw (−3, 3) | pt 4,3 ne (4, 3)]]",
       "c": ""
      },
      {
       "w": "Left: slope $-1$ through $(0, 0)$; right: slope $\\dfrac12$ from $(0, 1)$",
       "r": "Find each line.",
       "rules": [
        [
         "Slope-intercept form",
         "$y = mx + b$",
         "$b = 0$ and $b = 1$"
        ]
       ],
       "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
      },
      {
       "k": "At $x = -3$ the first rule gives $3$, and at $x = 4$ the second gives $3$."
      }
     ],
     "marks": 1
    },
    {
     "id": "r7-p8-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "For $f(x) = \\begin{cases} x + 4 & x < 1 \\\\ x^2 & x \\ge 1 \\end{cases}$, which statement about $x = 1$ is correct?",
     "opts": [
      {
       "t": "$f(1) = 5$",
       "fb": "The first rule does not include $1$.",
       "ok": false,
       "y": "Used the rule that excludes the input."
      },
      {
       "t": "The pieces join at $(1, 1)$",
       "fb": "The left piece approaches $(1, 5)$.",
       "ok": false,
       "y": "Checked only one rule at the boundary."
      },
      {
       "t": "The graph jumps: the left piece approaches $5$ while $f(1) = 1$",
       "fb": "The two rules give different heights there.",
       "ok": true
      },
      {
       "t": "$f(1)$ has two values",
       "fb": "A function gives one value.",
       "ok": false,
       "y": "Used both rules at the same input."
      }
     ],
     "sol": [
      {
       "p": "Evaluate both rules at the boundary, then see which one owns it."
      },
      {
       "f": "[[plot -4 4 -1 10 | grid | fn x+4 ; -4 1 | open 1,5 | fn x^2 ; 1 3.1 | pt 1,1 se (1, 1) | tag 1,5 nw (1, 5)]]",
       "c": "The open circle shows where the first piece stops. The filled point belongs to the second piece."
      },
      {
       "w": "$1 + 4 = 5$ and $1^2 = 1$",
       "r": "Compare the two heights.",
       "rules": [
        [
         "Piecewise function",
         "use the rule whose part of the domain contains the input",
         "$x = 1$ belongs to $x \\ge 1$"
        ]
       ],
       "y": "Each rule only describes the function on its own part, so the input decides which rule applies."
      },
      {
       "k": "Just left of $1$, such as $0.9$, the value is $4.9$."
      }
     ],
     "marks": 1
    },
    {
     "id": "r7-p8-m4",
     "type": "mcq",
     "kind": "First step",
     "stem": "You want to write a rule for this graph. What do you do first?\n\n[[plot -5 6 -3 5 | seg -4,-2 -1,4 co | seg -1,1 5,1 cc | step 1 1]]",
     "opts": [
      {
       "t": "Find one line through all the points",
       "fb": "One line cannot fit two pieces.",
       "ok": false,
       "y": "Treated it as one function rule."
      },
      {
       "t": "Split the graph at $x = 0$",
       "fb": "The graph does not change there.",
       "ok": false,
       "y": "Used the $y$-axis as the split."
      },
      {
       "t": "Find the $y$-intercept of the whole graph",
       "fb": "This gives one point, not the pieces.",
       "ok": false,
       "y": "Started as for one line."
      },
      {
       "t": "Split the domain at $x = -1$, where the graph changes",
       "fb": "Each piece needs its own rule and its own part of the domain.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Look for the $x$-value where one piece ends and the next begins."
      },
      {
       "w": "The left piece stops at $x = -1$ and the right piece starts there",
       "r": "Look at the circles.",
       "rules": [
        [
         "Piecewise function",
         "use the rule whose part of the domain contains the input",
         "one rule for each part of the domain"
        ]
       ],
       "y": "Each rule only describes the function on its own part, so the input decides which rule applies."
      },
      {
       "k": "After the split, the left part has slope $2$ and the right part is flat, so two rules are enough."
      }
     ],
     "marks": 1
    },
    {
     "id": "r7-p8-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Draw two pieces",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Graph $f(x) = \\begin{cases} x + 2 & x < 1 \\\\ 4 & x \\ge 1 \\end{cases}$.",
       "sol": [
        {
         "p": "Draw each piece only on its own part of the axis, marking the ends."
        },
        {
         "w": "Left piece: a line to $(1, 3)$ with an open circle",
         "r": "Substitute $x = 1$ into $x + 2$.",
         "m": "A1",
         "rules": [
          [
           "Piecewise function",
           "use the rule whose part of the domain contains the input",
           "$x < 1$ excludes $1$"
          ]
         ],
         "y": "Each rule only describes the function on its own part, so the input decides which rule applies."
        },
        {
         "w": "Right piece: a flat ray from $(1, 4)$ with a closed circle",
         "r": "Use the constant rule.",
         "m": "A1",
         "rules": [
          [
           "Vertical and horizontal lines",
           "$x = c$ is vertical, and $y = c$ is horizontal",
           "$y = 4$"
          ]
         ],
         "y": "On $x = c$ every point has the same $x$-value and any height. On $y = c$ the height never changes."
        },
        {
         "w": "[[plot -4 6 -3 7 | seg -4,-2 1,3 co | seg 1,4 6,4 cc | tag 1,3 se (1, 3) | pt 1,4 nw (1, 4)]]",
         "r": "Show both pieces on one set of axes.",
         "m": "A1"
        },
        {
         "k": "Each input has exactly one point above or below it."
        }
       ],
       "ans": "Line up to an open circle at $(1, 3)$; flat from a closed circle at $(1, 4)$"
      }
     ],
     "marks": 3
    },
    {
     "id": "r7-p8-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Write from a graph",
     "stem": "The graph shows a function $f$ with three pieces.\n\n[[plot -4 6 -4 5 | seg -3,0 0,3 cc | fn 3-x^2 ; 0 2 | seg 2,-1 5,-1 cc | pt -3,0 nw (−3, 0) | pt 0,3 nw (0, 3) | pt 2,-1 sw (2, −1)]]",
     "parts": [
      {
       "label": "a",
       "marks": 5,
       "text": "Write $f(x)$ as a piecewise function. The middle piece is part of $y = 3 - x^2$.",
       "sol": [
        {
         "p": "Find the rule of each straight piece, then give every rule its part of the domain."
        },
        {
         "f": "[[plot -4 6 -4 5 | seg -3,0 0,3 cc | fn 3-x^2 ; 0 2 | seg 2,-1 5,-1 cc | slope -3,0 0,3 | guide 2,-4 2,5 | pt -3,0 nw (−3, 0) | pt 0,3 ne (0, 3) | pt 2,-1 sw (2, −1)]]",
         "c": "The $y$-axis and the dashed line $x = 2$ separate the three pieces."
        },
        {
         "w": "First piece: slope $\\dfrac{3 - 0}{0 - (-3)} = 1$, so $x + 3$ for $-3 \\le x < 0$",
         "r": "Use the two points.",
         "m": "M1",
         "rules": [
          [
           "Slope",
           "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
           "$(-3, 0)$ and $(0, 3)$"
          ]
         ],
         "y": "Slope is the change in $y$ for each step of $1$ in $x$, so share the total change in $y$ over the total change in $x$."
        },
        {
         "w": "Second piece: $3 - x^2$ for $0 \\le x \\le 2$",
         "r": "Use the given curve.",
         "m": "A1",
         "rules": [
          [
           "Function notation",
           "$f(a)$ is the output when the input is $a$",
           "the curve from $x = 0$ to $x = 2$"
          ]
         ],
         "y": "The brackets name what goes into the rule."
        },
        {
         "w": "Third piece: $-1$ for $2 < x \\le 5$",
         "r": "Read the flat segment.",
         "m": "A1",
         "rules": [
          [
           "Vertical and horizontal lines",
           "$x = c$ is vertical, and $y = c$ is horizontal",
           "$y = -1$"
          ]
         ],
         "y": "On $x = c$ every point has the same $x$-value and any height. On $y = c$ the height never changes."
        },
        {
         "w": "$f(x) = \\begin{cases} x + 3 & -3 \\le x < 0 \\\\ 3 - x^2 & 0 \\le x \\le 2 \\\\ -1 & 2 < x \\le 5 \\end{cases}$",
         "r": "Put the three rules together.",
         "m": "A1",
         "rules": [
          [
           "Piecewise function",
           "use the rule whose part of the domain contains the input",
           "each input has one rule"
          ]
         ],
         "y": "Each rule only describes the function on its own part, so the input decides which rule applies."
        },
        {
         "w": "The pieces meet at $(0, 3)$ and $(2, -1)$",
         "r": "Confirm the joints.",
         "m": "R1"
        },
        {
         "k": "$3 - 2^2 = -1$ and $0 + 3 = 3$ agree with the joints."
        }
       ],
       "ans": "$f(x) = x + 3$, then $3 - x^2$, then $-1$"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "Find $f(2)$.",
       "sol": [
        {
         "p": "Decide which piece includes $x = 2$."
        },
        {
         "w": "$f(2) = 3 - 4 = -1$",
         "r": "Use the middle rule.",
         "m": "A1",
         "rules": [
          [
           "Piecewise function",
           "use the rule whose part of the domain contains the input",
           "$0 \\le 2 \\le 2$"
          ]
         ],
         "y": "Each rule only describes the function on its own part, so the input decides which rule applies."
        },
        {
         "k": "The joint at $(2, -1)$ is on the graph."
        }
       ],
       "ans": "$-1$"
      }
     ],
     "marks": 6
    },
    {
     "id": "r7-p8-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Parking",
     "stem": "A car park charges $40$ baht for up to $1$ hour, $70$ baht for more than $1$ hour and up to $3$ hours, and $120$ baht for more than $3$ hours and up to $8$ hours.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Write the cost $C$ baht as a piecewise function of the time $t$ hours.",
       "sol": [
        {
         "p": "There are three prices, so there are three pieces. Decide where each end belongs."
        },
        {
         "w": "$40$ for $0 < t \\leq 1$",
         "r": "\"Up to $1$ hour\" includes $1$.",
         "m": "A1",
         "rules": [
          [
           "Piecewise function",
           "use the rule whose part of the domain contains the input",
           "one constant for each time interval"
          ]
         ],
         "y": "Each rule only describes the function on its own part, so the input decides which rule applies."
        },
        {
         "w": "$70$ for $1 < t \\leq 3$",
         "r": "\"More than $1$\" does not include $1$.",
         "m": "A1"
        },
        {
         "w": "$120$ for $3 < t \\leq 8$",
         "r": "Each time belongs to only one piece.",
         "m": "A1"
        },
        {
         "k": "Test an end: $t = 3$ is only in the second piece, so $3$ hours costs $70$ baht."
        }
       ],
       "ans": "$C(t) = \\begin{cases} 40 & 0 < t \\leq 1 \\\\ 70 & 1 < t \\leq 3 \\\\ 120 & 3 < t \\leq 8 \\end{cases}$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Draw the graph of $C$.",
       "sol": [
        {
         "p": "Each piece is horizontal, with an open left end and a closed right end."
        },
        {
         "w": "Heights: $40$, then $70$, then $120$",
         "r": "The cost stays the same inside each part.",
         "m": "A1"
        },
        {
         "w": "Left ends open, right ends closed",
         "r": "Look at each inequality sign.",
         "m": "A1",
         "rules": [
          [
           "Circles on a number line",
           "$<$ and $>$: open circle; $\\le$ and $\\ge$: closed circle",
           "$<$ gives an open end, $\\leq$ a closed end"
          ]
         ],
         "y": "A closed circle marks an end value that is itself a solution."
        },
        {
         "w": "[[plot 0 9 0 140 | seg 0,40 1,40 oc | seg 1,70 3,70 oc | seg 3,120 8,120 oc | xl t (hours) | yl C (baht) | step 1 20]]",
         "r": "Three separate steps.",
         "m": "A1"
        },
        {
         "k": "A vertical line at $t = 1$ or $t = 3$ meets only one filled point, so this is a function."
        }
       ],
       "ans": "Three steps at $40$, $70$ and $120$, open on the left and closed on the right"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Sam needs $3$ hours in town. Is one visit of $3$ hours cheaper than two visits of $1.5$ hours? By how much?",
       "sol": [
        {
         "p": "Find the cost of each choice from the graph."
        },
        {
         "w": "two visits: $70 + 70 = 140$ baht; one visit: $70$ baht",
         "r": "$1.5$ and $3$ are both on the second step.",
         "m": "M1",
         "rules": [
          [
           "Function notation",
           "$f(a)$ is the output when the input is $a$",
           "$C(1.5) = 70$ and $C(3) = 70$"
          ]
         ],
         "y": "The brackets name what goes into the rule."
        },
        {
         "w": "One visit is $70$ baht cheaper",
         "r": "Subtract.",
         "m": "A1"
        },
        {
         "k": "One visit costs half as much as two visits at the same price."
        }
       ],
       "ans": "Yes, $70$ baht cheaper"
      }
     ],
     "marks": 8
    }
   ],
   "calc": true,
   "mai": false
  }
 ],
 "set": [
  {
   "id": "r7-a-s-m1",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "The graph of $y = 0.6x - 2.7$ and the line $y = 1.5$ meet at $x = 7$. Which equation has the solution $x = 7$?",
   "opts": [
    {
     "t": "$0.6x - 2.7 = 1.5$",
     "fb": "At the meeting point the two outputs are equal.",
     "ok": true
    },
    {
     "t": "$0.6x - 2.7 = 0$",
     "fb": "That gives the $x$-intercept, $4.5$.",
     "ok": false,
     "y": "Mixed up a root and an intersection."
    },
    {
     "t": "$0.6x - 2.7 = 7$",
     "fb": "$7$ is the input here.",
     "ok": false,
     "y": "Used the solution as the output."
    },
    {
     "t": "$0.6(1.5) - 2.7 = x$",
     "fb": "$1.5$ is an output, not an input.",
     "ok": false,
     "y": "Swapped input and output."
    }
   ],
   "sol": [
    {
     "p": "At a point of intersection the two $y$-values are the same."
    },
    {
     "w": "$0.6x - 2.7 = 1.5$",
     "r": "Set the two rules equal.",
     "rules": [
      [
       "Solution of a system",
       "the values that make both equations true at once",
       "meeting point of the two graphs"
      ]
     ],
     "y": "On a graph those values are a point on both lines, which is where the lines cross."
    },
    {
     "k": "Replace $x$ by $7$ on the left side: $4.2 - 2.7 = 1.5$."
    }
   ],
   "marks": 1,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "r7-a-s-m2",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "The height of a kicked ball after $t$ seconds is $h$ meters. The calculator shows MAX at $(1.8, 17.4)$. What is the greatest height of the ball?",
   "opts": [
    {
     "t": "$3.6$ m",
     "fb": "Doubling the time gives when the ball returns to its first height.",
     "ok": false,
     "y": "Doubled the time."
    },
    {
     "t": "$19.2$ m",
     "fb": "The coordinates measure different things, so do not add them.",
     "ok": false,
     "y": "Added the coordinates."
    },
    {
     "t": "$17.4$ m",
     "fb": "The height is the second coordinate.",
     "ok": true
    },
    {
     "t": "$1.8$ m",
     "fb": "That is the time in seconds.",
     "ok": false,
     "y": "Read the wrong coordinate."
    }
   ],
   "sol": [
    {
     "p": "Match each coordinate with its letter: $t$ first, then $h$."
    },
    {
     "w": "$(1.8, 17.4)$ means $t = 1.8$ and $h = 17.4$",
     "r": "Name each coordinate.",
     "rules": [
      [
       "Vertex of a parabola",
       "opens upward: the vertex is the lowest point; opens downward: the highest",
       "opens downward, so the vertex is the highest point"
      ]
     ],
     "y": "A parabola turns only once, and it turns at its vertex."
    },
    {
     "k": "$1.8$ m would be a very low kick, and a height needs the unit of $h$."
    }
   ],
   "marks": 1,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "r7-a-s-m3",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "Two lines are graphed on a calculator, and no intersection is found in any window. What is the best explanation?",
   "opts": [
    {
     "t": "The lines are the same.",
     "fb": "The same line meets itself at every point.",
     "ok": false,
     "y": "Mixed up no solutions and infinitely many."
    },
    {
     "t": "One line has a negative slope.",
     "fb": "That does not stop the lines from meeting.",
     "ok": false,
     "y": "Thought the sign decides."
    },
    {
     "t": "The lines have different slopes.",
     "fb": "Lines with different slopes always meet once.",
     "ok": false,
     "y": "Mixed up parallel and crossing lines."
    },
    {
     "t": "The lines have the same slope and different intercepts.",
     "fb": "Parallel lines never meet.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "Think about when two lines never meet."
    },
    {
     "w": "No point of intersection means that the lines are parallel",
     "r": "Their gap stays the same.",
     "rules": [
      [
       "Parallel lines",
       "$m_2 = m_1$",
       "equal slopes, different intercepts"
      ]
     ],
     "y": "Parallel lines rise by the same amount for each step across, so they never get closer or farther apart."
    },
    {
     "k": "For $y = 2x + 1$ and $y = 2x + 5$, the second is always $4$ higher."
    }
   ],
   "marks": 1,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "r7-a-s-m4",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "A regression line has $r = -0.96$. What does this show?",
   "opts": [
    {
     "t": "The slope of the line is $-0.96$",
     "fb": "$r$ measures fit, not slope.",
     "ok": false,
     "y": "Confused $r$ with the slope."
    },
    {
     "t": "$96\\%$ of the points lie below the line",
     "fb": "$r$ does not count points.",
     "ok": false,
     "y": "Read $r$ as a percentage of points."
    },
    {
     "t": "A strong negative linear association",
     "fb": "The value is close to $-1$.",
     "ok": true
    },
    {
     "t": "A weak association",
     "fb": "$0.96$ is very close to $1$.",
     "ok": false,
     "y": "Treated a negative value as small."
    }
   ],
   "sol": [
    {
     "p": "The sign gives the direction and the size gives the strength."
    },
    {
     "f": "[[plot 0 9 0 10 | noxt | noyt | dots 1,8.8 2,7.9 2.6,7.2 3.4,6.7 4.2,5.6 5,5 5.8,3.9 6.6,3.3 7.4,2.3 | fd 9.8-1*x]]",
     "c": "An example. The points fall and stay close to a line."
    },
    {
     "w": "Near $-1$: strong and decreasing",
     "r": "Read the sign and the size.",
     "rules": [
      [
       "Correlation coefficient",
       "$-1 \\le r \\le 1$: the sign gives the direction, and $|r|$ near $1$ means a strong linear pattern",
       "$r = -0.96$"
      ]
     ],
     "y": "It measures how closely the points gather around one straight line."
    },
    {
     "k": "A value near $0$ would mean almost no linear pattern."
    }
   ],
   "marks": 1,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "r7-a-s-m5",
   "type": "mcq",
   "kind": "Exam style",
   "stem": "A line that predicts the monthly water bill $y$, in baht, from the number of people $x$ in a home is $\\hat{y} = 85 + 62x$. Which statement is right?",
   "opts": [
    {
     "t": "$62\\%$ of the homes have a bill above $85$ baht.",
     "fb": "The line says nothing about percents of homes.",
     "ok": false,
     "y": "Read the slope as a percent."
    },
    {
     "t": "A home with $1$ person has a predicted bill of $62$ baht.",
     "fb": "It is $85 + 62 = 147$ baht.",
     "ok": false,
     "y": "Left out the intercept."
    },
    {
     "t": "Each extra person raises the predicted bill by $62$ baht.",
     "fb": "The slope is the change for $1$ more person.",
     "ok": true
    },
    {
     "t": "Each extra person raises the predicted bill by $85$ baht.",
     "fb": "$85$ is the prediction for $0$ people.",
     "ok": false,
     "y": "Swapped slope and intercept."
    }
   ],
   "sol": [
    {
     "p": "Compare the predictions for $x$ people and $x + 1$ people."
    },
    {
     "w": "$62$ baht for each person",
     "r": "Read the number that multiplies $x$, with its units.",
     "rules": [
      [
       "Slope of a regression line",
       "the predicted change in $y$ for each increase of $1$ in $x$",
       "$b = 62$"
      ]
     ],
     "y": "One more unit of $x$ adds $b$ to $a + bx$, whatever the starting value."
    },
    {
     "k": "$2$ people: $209$ baht. $3$ people: $271$ baht. The difference is $62$."
    }
   ],
   "marks": 1,
   "pages": [
    5
   ],
   "calc": true
  },
  {
   "id": "r7-a-s-m6",
   "type": "mcq",
   "kind": "First step",
   "stem": "A regression line predicts the mass of a melon in kilograms from its width in centimeters. A melon has a residual of $0.4$ kg, and its predicted mass is $2.9$ kg. How do you find its actual mass?",
   "opts": [
    {
     "t": "$2.9 - 0.4$",
     "fb": "This gives a melon below the line.",
     "ok": false,
     "y": "Used the wrong order in the residual."
    },
    {
     "t": "$0.4 - 2.9$",
     "fb": "A mass cannot be negative.",
     "ok": false,
     "y": "Subtracted in the wrong direction."
    },
    {
     "t": "$2.9 \\times 0.4$",
     "fb": "The residual is a difference, not a factor.",
     "ok": false,
     "y": "Multiplied in place of adding."
    },
    {
     "t": "$2.9 + 0.4$",
     "fb": "Actual is predicted plus residual.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "A positive residual means that the melon is heavier than predicted."
    },
    {
     "w": "$0.4 = y - 2.9$",
     "r": "Let $y$ be the actual mass and write the definition.",
     "rules": [
      [
       "Residual",
       "residual $=$ actual value $-$ predicted value",
       "predicted $2.9$"
      ]
     ],
     "y": "It is the vertical gap between a data point and the model."
    },
    {
     "w": "$y = 2.9 + 0.4 = 3.3$",
     "r": "Add $2.9$ to both sides."
    },
    {
     "k": "$3.3$ kg is above $2.9$ kg, as a point above the line should be."
    }
   ],
   "marks": 1,
   "pages": [
    6
   ],
   "calc": true
  },
  {
   "id": "r7-a-s-m7",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "For $h(x) = \\begin{cases} 3x & x < 1 \\\\ x + 4 & x \\ge 1 \\end{cases}$, what is $h(1)$?",
   "opts": [
    {
     "t": "$3$",
     "fb": "The first rule is only for $x < 1$.",
     "ok": false,
     "y": "Used the piece with the open end."
    },
    {
     "t": "Undefined",
     "fb": "$x = 1$ lies in the second domain.",
     "ok": false,
     "y": "Thought the boundary belongs to neither."
    },
    {
     "t": "$8$",
     "fb": "Only one piece applies.",
     "ok": false,
     "y": "Added the two pieces."
    },
    {
     "t": "$5$",
     "fb": "The second rule includes $x = 1$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "Look at which condition the number satisfies."
    },
    {
     "w": "$1 \\ge 1$, so $h(1) = 1 + 4 = 5$",
     "r": "Use the second rule.",
     "rules": [
      [
       "Piecewise function",
       "use the rule whose part of the domain contains the input",
       "the sign $\\ge$ includes the boundary"
      ]
     ],
     "y": "Each rule only describes the function on its own part, so the input decides which rule applies."
    },
    {
     "f": "[[plot -2 4 -5 9 | grid | fn 3*x ; -1.6 1 | open 1,3 | fn x+4 ; 1 4 | pt 1,5 nw (1, 5)]]",
     "c": "At $x = 1$ only the second piece has a filled point."
    },
    {
     "k": "The first rule would need a number smaller than $1$."
    }
   ],
   "marks": 1,
   "pages": [
    7
   ],
   "calc": true
  },
  {
   "id": "r7-a-s-m8",
   "type": "mcq",
   "kind": "First step",
   "stem": "A taxi costs $50$ baht for the first $2$ km, then $8$ baht for each extra kilometer. What is the rule for the cost when $x > 2$?",
   "opts": [
    {
     "t": "$50 + 8x$",
     "fb": "The first $2$ km are already paid for.",
     "ok": false,
     "y": "Charged for every kilometer."
    },
    {
     "t": "$8(x - 2)$",
     "fb": "The first $50$ baht is missing.",
     "ok": false,
     "y": "Left out the fixed cost."
    },
    {
     "t": "$50 + 8(x - 2)$",
     "fb": "Only the kilometers after the first $2$ cost extra.",
     "ok": true
    },
    {
     "t": "$58x$",
     "fb": "The $50$ baht is paid once, not for each kilometer.",
     "ok": false,
     "y": "Added the two prices."
    }
   ],
   "sol": [
    {
     "p": "Count how many kilometers cost extra."
    },
    {
     "w": "extra kilometers $= x - 2$",
     "r": "Take away the first $2$ km."
    },
    {
     "w": "cost $= 50 + 8(x - 2)$",
     "r": "Add the fixed cost.",
     "rules": [
      [
       "Piecewise function",
       "use the rule whose part of the domain contains the input",
       "the rule for the part $x > 2$"
      ]
     ],
     "y": "Each rule only describes the function on its own part, so the input decides which rule applies."
    },
    {
     "k": "A $3$ km ride has one extra kilometer: $50 + 8(1) = 58$ baht."
    }
   ],
   "marks": 1,
   "pages": [
    8
   ],
   "calc": true
  },
  {
   "id": "r7-a-s-f1",
   "type": "frq",
   "level": "On-level",
   "title": "Money left on a card",
   "stem": "A travel card has $620$ baht on it. Each trip costs $34$ baht, so the amount left after $n$ trips is $A = 620 - 34n$.",
   "parts": [
    {
     "label": "a",
     "marks": 1,
     "text": "How much is left after $11$ trips?",
     "sol": [
      {
       "p": "$11$ is the number of trips."
      },
      {
       "w": "$A = 620 - 34(11) = 246$ baht",
       "r": "Substitute, or read the graph at $n = 11$.",
       "m": "A1",
       "rules": [
        [
         "Function notation",
         "$f(a)$ is the output when the input is $a$",
         "$n = 11$"
        ]
       ],
       "y": "The brackets name what goes into the rule."
      },
      {
       "k": "$11$ trips cost $374$ baht, and $374 + 246 = 620$."
      }
     ],
     "ans": "$246$ baht"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Use a graph to find the $n$-intercept, to two decimal places.",
     "sol": [
      {
       "p": "The amount is $0$ on the horizontal axis."
      },
      {
       "f": "[[plot 0 22 0 700 | fn 620-34x ; 0 18.235 | pt 18.24,0 ne 18.24 | xl n | yl A | step 4 100]]",
       "c": ""
      },
      {
       "w": "$620 - 34n = 0$",
       "r": "Write the equation, then use ROOT.",
       "m": "M1",
       "rules": [
        [
         "Zeros of a function",
         "the $x$-intercepts of $y = f(x)$ are the solutions of $f(x) = 0$",
         "$A = 0$"
        ]
       ],
       "y": "The height of the graph is the output, and it is $0$ exactly on the $x$-axis."
      },
      {
       "w": "$n = 18.24$",
       "r": "Round to two decimal places.",
       "m": "A1"
      },
      {
       "k": "$34 \\times 18.24 = 620.2$, close to $620$."
      }
     ],
     "ans": "$n = 18.24$"
    },
    {
     "label": "c",
     "marks": 1,
     "text": "How many trips can be paid for in full?",
     "sol": [
      {
       "p": "The number of trips is a whole number, and the money cannot go below $0$."
      },
      {
       "w": "$18$ trips",
       "r": "Round down, because the $19$th trip costs more than what is left.",
       "m": "A1",
       "rules": [
        [
         "Rounding to suit the context",
         "items that must cover an amount round up; items that fit inside it round down",
         "$18.24$ goes down to $18$"
        ]
       ],
       "y": "A part of a bus, a can or a ticket cannot be bought, so the situation decides the direction."
      },
      {
       "k": "$34 \\times 18 = 612$ is not more than $620$, but $34 \\times 19 = 646$ is."
      }
     ],
     "ans": "$18$ trips"
    }
   ],
   "marks": 4,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "r7-a-s-f2",
   "type": "frq",
   "level": "On-level",
   "title": "Reading a parabola",
   "stem": "Let $f(x) = -0.7x^2 + 2.8x + 3.1$. Use a graphing calculator. Round to the nearest hundredth where needed.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the coordinates of the vertex.",
     "sol": [
      {
       "p": "The number in front of $x^2$ is negative, so the vertex is a maximum."
      },
      {
       "f": "[[plot -3 7 -5 8 | fn -0.7x^2+2.8x+3.1 | pt 2,5.9 n (2, 5.9) | pt -0.90,0 nw −0.90 | pt 4.90,0 ne 4.90 | step 1 1]]",
       "c": ""
      },
      {
       "w": "$x = 2$",
       "r": "Use MAX.",
       "m": "A1",
       "rules": [
        [
         "Vertex of a parabola",
         "opens upward: the vertex is the lowest point; opens downward: the highest",
         "opens downward: highest point"
        ]
       ],
       "y": "A parabola turns only once, and it turns at its vertex."
      },
      {
       "w": "$y = 5.9$",
       "r": "Read the second coordinate.",
       "m": "A1"
      },
      {
       "k": "$f(1) = f(3) = 5.2$, so the graph is symmetric about $x = 2$."
      }
     ],
     "ans": "$(2, 5.9)$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the zeros of $f$.",
     "sol": [
      {
       "p": "Look for the two points on the $x$-axis with ROOT."
      },
      {
       "w": "$x = -0.90$",
       "r": "The first root is on the left.",
       "m": "A1",
       "rules": [
        [
         "Zeros of a function",
         "the $x$-intercepts of $y = f(x)$ are the solutions of $f(x) = 0$",
         "$f(x) = 0$"
        ]
       ],
       "y": "The height of the graph is the output, and it is $0$ exactly on the $x$-axis."
      },
      {
       "w": "$x = 4.90$",
       "r": "Move to the second root.",
       "m": "A1"
      },
      {
       "k": "The zeros are the same distance from $x = 2$: $2 - (-0.90) = 2.90$ and $4.90 - 2 = 2.90$."
      }
     ],
     "ans": "$x = -0.90$ and $x = 4.90$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "For which values of $x$ is $f(x) > 0$?",
     "sol": [
      {
       "p": "Find the part of the graph above the $x$-axis."
      },
      {
       "w": "The graph is above the axis between the zeros",
       "r": "It opens downward.",
       "m": "M1",
       "rules": [
        [
         "Sign from a graph",
         "$f(x) > 0$ where the graph is above the $x$-axis, and $f(x) < 0$ where it is below",
         "$f(x) > 0$"
        ]
       ],
       "y": "The height of a point is the value of $f$ there."
      },
      {
       "w": "$-0.90 < x < 4.90$",
       "r": "Do not include the zeros.",
       "m": "A1"
      },
      {
       "k": "$f(0) = 3.1$ is positive, and $0$ is in this interval."
      }
     ],
     "ans": "$-0.90 < x < 4.90$"
    }
   ],
   "marks": 6,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "r7-a-s-f3",
   "type": "frq",
   "level": "On-level",
   "title": "Two streaming plans",
   "stem": "Plan P costs $y = 4.5x + 12$ dollars and plan Q costs $y = 7.2x + 3$ dollars, where $x$ is the number of films watched.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the point where the graphs meet. Round to one decimal place.",
     "sol": [
      {
       "p": "Graph both lines and use INTSECT."
      },
      {
       "w": "[[plot 0 7 0 50 | line 4.5,12 | dash 7.2,3 | pt 3.33,27 nw (3.3, 27) | xl x | yl y | step 1 10]]",
       "r": "Plan Q is the dashed line.",
       "m": "M1",
       "rules": [
        [
         "Solution of a system",
         "the values that make both equations true at once",
         "$4.5x + 12 = 7.2x + 3$"
        ]
       ],
       "y": "On a graph those values are a point on both lines, which is where the lines cross."
      },
      {
       "w": "$(3.3, 27.0)$",
       "r": "Give the number of films and the cost.",
       "m": "A1"
      },
      {
       "k": "Work out both costs: $4.5(3.33) + 12 = 26.99$ and $7.2(3.33) + 3 = 26.98$, almost the same cost."
      }
     ],
     "ans": "$(3.3, 27.0)$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "A family watches $6$ films. Which plan is cheaper, and by how much?",
     "sol": [
      {
       "p": "To the right of the meeting point, the lower line is the cheaper plan."
      },
      {
       "w": "P: $4.5(6) + 12 = 39$, Q: $7.2(6) + 3 = 46.2$",
       "r": "Find both costs.",
       "m": "M1",
       "rules": [
        [
         "Function notation",
         "$f(a)$ is the output when the input is $a$",
         "$x = 6$ in each rule"
        ]
       ],
       "y": "The brackets name what goes into the rule."
      },
      {
       "w": "Plan P, by $7.20$ dollars",
       "r": "Subtract.",
       "m": "A1"
      },
      {
       "k": "After the meeting point Q gains $2.7$ dollars for each film, and $2.7 \\times 2.67 = 7.2$."
      }
     ],
     "ans": "Plan P, by $7.20$ dollars"
    }
   ],
   "marks": 4,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "r7-a-s-f4",
   "type": "frq",
   "level": "On-level",
   "title": "Phone battery",
   "stem": "A student writes down the battery level of a phone while a video plays.\n\n| Hours ¦ $1$ ¦ $3$ ¦ $4$ ¦ $6$ ¦ $7$ ¦ $9$\n| Level (%) ¦ $94$ ¦ $85$ ¦ $82$ ¦ $70$ ¦ $66$ ¦ $55$",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the regression line that predicts the level from the hours. Give both values to $3$ significant figures.",
     "sol": [
      {
       "p": "The hours are $x$ and the level is $y$. The calculator gives slope and intercept."
      },
      {
       "w": "Slope $-4.90476\\ldots$, intercept $99.8571\\ldots$",
       "r": "Use CALC, REG, X, ax+b.",
       "m": "M1",
       "rules": [
        [
         "Line from the calculator",
         "Statistics menu: lists, then CALC, REG, X, ax+b; \"a\" is the slope and \"b\" the intercept",
         ""
        ]
       ],
       "y": "It works out the least-squares line from every point in the lists, so nothing is read by eye."
      },
      {
       "w": "$\\hat{y} = 99.9 - 4.90x$",
       "r": "Let $x$ be the hours and $\\hat{y}$ the predicted level.",
       "m": "A1"
      },
      {
       "k": "At $4$ hours it gives $80.3$, and the table has $82$."
      }
     ],
     "ans": "$\\hat{y} = 99.9 - 4.90x$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Interpret the slope in context.",
     "sol": [
      {
       "p": "Use one extra hour, the word \"predicted\" and the units of the level."
      },
      {
       "w": "For each extra hour of video",
       "r": "Name the change in $x$.",
       "m": "M1",
       "rules": [
        [
         "Slope of a regression line",
         "the predicted change in $y$ for each increase of $1$ in $x$",
         "$b = -4.90$"
        ]
       ],
       "y": "One more unit of $x$ adds $b$ to $a + bx$, whatever the starting value."
      },
      {
       "w": "The predicted battery level falls by $4.90$ percentage points",
       "r": "Give the change in $y$.",
       "m": "A1"
      },
      {
       "k": "From $1$ to $9$ hours the level drops by $39$ points in $8$ hours, about $4.9$ an hour."
      }
     ],
     "ans": "The predicted level falls by about $4.90$ percentage points for each extra hour"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Find the residual at $4$ hours and say what it means. Use your line from (a).",
     "sol": [
      {
       "p": "Predict the level at $4$ hours and compare it with the table."
      },
      {
       "w": "$82 - 80.3 = 1.7$",
       "r": "Take actual minus predicted.",
       "m": "M1",
       "rules": [
        [
         "Residual",
         "residual $=$ actual value $-$ predicted value",
         "actual $82$, predicted $80.3$"
        ]
       ],
       "y": "It is the vertical gap between a data point and the model."
      },
      {
       "w": "The real level is $1.7$ points higher than predicted",
       "r": "Read the sign.",
       "m": "A1"
      },
      {
       "k": "The point $(4, 82)$ lies slightly above the line, as it should."
      }
     ],
     "ans": "$1.7$: the level is $1.7$ points above the prediction"
    }
   ],
   "marks": 6,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "r7-a-s-f5",
   "type": "frq",
   "level": "On-level",
   "title": "Height of a plant",
   "stem": "The height of a plant, $y$ cm, was recorded $x$ weeks after planting.\n\n| $x$ ¦ $2$ ¦ $4$ ¦ $5$ ¦ $7$ ¦ $9$ ¦ $10$\n| $y$ ¦ $15$ ¦ $21$ ¦ $26$ ¦ $31$ ¦ $38$ ¦ $43$",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the equation of the regression line of $y$ on $x$.",
     "sol": [
      {
       "p": "Let the calculator fit a straight line to the six pairs."
      },
      {
       "w": "Run STAT, CALC, REG, X, ax+b",
       "r": "Enter the data in two lists.",
       "m": "M1",
       "rules": [
        [
         "Linear function",
         "equal steps in $x$ give equal changes in $y$, so $y = mx + b$",
         "$y = ax + b$"
        ]
       ],
       "y": "Each step of $1$ across adds the same $m$, which keeps every point on one straight line."
      },
      {
       "w": "$y = 3.42x + 7.93$",
       "r": "Round to 3 significant figures.",
       "m": "A1"
      },
      {
       "f": "[[plot -1 13 0 55 | line 3.42,7.93 | dots 2,15 4,21 5,26 7,31 9,38 10,43 | xl x (weeks) | yl y (cm) | step 2 10]]",
       "c": ""
      },
      {
       "k": "The line passes close to all six dots."
      }
     ],
     "ans": "$y = 3.42x + 7.93$"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "State the value of $r$ and describe the association.",
     "sol": [
      {
       "p": "Read the second number on the output screen."
      },
      {
       "w": "$r = 0.997$, strong and positive",
       "r": "Read and describe.",
       "m": "A1",
       "rules": [
        [
         "Correlation coefficient",
         "$-1 \\le r \\le 1$: the sign gives the direction, and $|r|$ near $1$ means a strong linear pattern",
         "close to $1$"
        ]
       ],
       "y": "It measures how closely the points gather around one straight line."
      },
      {
       "k": "Taller plants go with later weeks in every step of the table."
      }
     ],
     "ans": "$r = 0.997$, a strong positive linear association"
    },
    {
     "label": "c",
     "marks": 1,
     "text": "What does the number $3.42$ mean here?",
     "sol": [
      {
       "p": "The coefficient of $x$ is a rate."
      },
      {
       "w": "The plant grows about $3.42$ cm each week",
       "r": "Read the slope with units.",
       "m": "A1",
       "rules": [
        [
         "Slope",
         "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
         "cm per week"
        ]
       ],
       "y": "Slope is the change in $y$ for each step of $1$ in $x$, so share the total change in $y$ over the total change in $x$."
      },
      {
       "k": "From week $2$ to week $10$ the rise is $28$ cm, about $3.5$ each week."
      }
     ],
     "ans": "It grows about $3.42$ cm per week"
    },
    {
     "label": "d",
     "marks": 2,
     "text": "Predict the height at $12$ weeks and comment on its reliability.",
     "sol": [
      {
       "p": "Substitute, then ask whether the week is inside the data."
      },
      {
       "w": "$3.416(12) + 7.93 = 48.9$ cm",
       "r": "Use the unrounded line.",
       "m": "A1",
       "rules": [
        [
         "Point on a line",
         "a point is on a line when its coordinates make the equation true",
         "$x = 12$"
        ]
       ],
       "y": "The line is the picture of every pair $(x, y)$ that satisfies the equation."
      },
      {
       "w": "Less reliable, since $12$ weeks is outside $2$ to $10$",
       "r": "State the range of the data.",
       "m": "R1",
       "rules": [
        [
         "Interpolation and extrapolation",
         "inside the data range: interpolation. Outside: extrapolation",
         "beyond the data"
        ]
       ],
       "y": "The data only shows the pattern where it was measured, and nothing promises that it continues."
      },
      {
       "k": "The prediction is a little above the last reading of $43$ cm."
      }
     ],
     "ans": "About $48.9$ cm; an extrapolation, so less reliable"
    }
   ],
   "marks": 6,
   "pages": [
    5
   ],
   "calc": true
  },
  {
   "id": "r7-a-s-f6",
   "type": "frq",
   "level": "On-level",
   "title": "A plant and its residuals",
   "stem": "The line $\\hat{y} = 1.5x + 6$ models the height of a plant, in centimeters, $x$ days after the first measurement. The plot shows the residuals.\n\n[[scatter 0 12 2 -3 3 1 | zero | dots 1,-1 2,0.5 4,1 5,-1.5 7,0.5 8,2 10,-1.5 | xl x (days) | yl Residual (cm)]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the actual height on day $8$.",
     "sol": [
      {
       "p": "Predict the height with the line, then use the residual from the plot."
      },
      {
       "w": "$\\hat{y} = 1.5(8) + 6 = 18$",
       "r": "Find the prediction.",
       "m": "M1",
       "rules": [
        [
         "Least-squares line",
         "$\\hat{y} = a + bx$ makes the sum of the squared residuals as small as possible",
         "$x = 8$"
        ]
       ],
       "y": "It balances the misses of all the points at once, so no other line misses by less overall."
      },
      {
       "w": "$18 + 2 = 20$ cm",
       "r": "The residual on day $8$ is $2$, so the plant is taller than predicted.",
       "m": "A1",
       "rules": [
        [
         "Residual",
         "residual $=$ actual value $-$ predicted value",
         "$2 = \\text{actual} - 18$"
        ]
       ],
       "y": "It is the vertical gap between a data point and the model."
      },
      {
       "k": "$20 - 18 = 2$, the residual in the plot."
      }
     ],
     "ans": "$20$ cm"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "On which days is the plant shorter than the line predicts?",
     "sol": [
      {
       "p": "Shorter than predicted means a negative residual."
      },
      {
       "w": "Days $1$, $5$ and $10$",
       "r": "These points are below the zero line.",
       "m": "A1",
       "rules": [
        [
         "Residual",
         "residual $=$ actual value $-$ predicted value",
         "actual less than predicted"
        ]
       ],
       "y": "It is the vertical gap between a data point and the model."
      },
      {
       "k": "The other four points are above the zero line."
      }
     ],
     "ans": "Days $1$, $5$ and $10$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Is a line a suitable model? Give a reason.",
     "sol": [
      {
       "p": "Look for a pattern in the points of the residual plot."
      },
      {
       "w": "The points are scattered above and below zero with no pattern",
       "r": "Describe the plot.",
       "m": "R1",
       "rules": [
        [
         "Residual plot",
         "a model is suitable when its residuals show no pattern",
         "no pattern means the model is suitable"
        ]
       ],
       "y": "A curve left in the residuals is structure that the model missed."
      },
      {
       "w": "Yes, a line is suitable",
       "r": "Give the conclusion.",
       "m": "A1"
      },
      {
       "k": "All the residuals are at most $2$ cm in size, which is small next to heights from $7$ to $21$ cm."
      }
     ],
     "ans": "Yes: there is no pattern in the residuals"
    }
   ],
   "marks": 5,
   "pages": [
    6
   ],
   "calc": true
  },
  {
   "id": "r7-a-s-f7",
   "type": "frq",
   "level": "On-level",
   "title": "Rule and graph",
   "stem": "Let $f(x) = \\begin{cases} 2x + 5 & x < -1 \\\\ 3 - x & -1 \\leq x < 4 \\\\ 2 & x \\geq 4 \\end{cases}$",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find $f(-3)$, $f(-1)$ and $f(4)$.",
     "sol": [
      {
       "p": "Decide which condition each input satisfies before you substitute."
      },
      {
       "w": "$f(-3) = 2(-3) + 5 = -1$",
       "r": "$-3 < -1$.",
       "m": "A1",
       "rules": [
        [
         "Piecewise function",
         "use the rule whose part of the domain contains the input",
         "choose the rule by the input"
        ]
       ],
       "y": "Each rule only describes the function on its own part, so the input decides which rule applies."
      },
      {
       "w": "$f(-1) = 3 - (-1) = 4$",
       "r": "$-1 \\leq -1 < 4$.",
       "m": "A1"
      },
      {
       "w": "$f(4) = 2$",
       "r": "$4 \\geq 4$.",
       "m": "A1"
      },
      {
       "k": "Each input satisfies only one condition, so each has only one output."
      }
     ],
     "ans": "$f(-3) = -1$, $f(-1) = 4$, $f(4) = 2$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Solve $f(x) = 1$.",
     "sol": [
      {
       "p": "Solve with each rule, then keep a solution only if it fits the condition of its rule."
      },
      {
       "w": "$2x + 5 = 1$ gives $x = -2$",
       "r": "$-2 < -1$, so keep it.",
       "m": "A1",
       "rules": [
        [
         "Piecewise function",
         "use the rule whose part of the domain contains the input",
         "test each solution against its condition"
        ]
       ],
       "y": "Each rule only describes the function on its own part, so the input decides which rule applies."
      },
      {
       "w": "$3 - x = 1$ gives $x = 2$",
       "r": "$-1 \\leq 2 < 4$, so keep it.",
       "m": "A1"
      },
      {
       "w": "The third rule gives $2$, never $1$",
       "r": "No more solutions.",
       "m": "R1"
      },
      {
       "f": "[[plot -5 7 -4 6 | seg -4.5,-4 -1,3 no | seg -1,4 4,-1 co | seg 4,2 6.5,2 cn | fd 1 | pt -2,1 nw (−2, 1) | pt 2,1 ne (2, 1) | step 1 1]]",
       "c": "The dashed line $y = 1$ meets the graph twice."
      },
      {
       "k": "Substitute back: $2(-2) + 5 = 1$ and $3 - 2 = 1$."
      }
     ],
     "ans": "$x = -2$ and $x = 2$"
    }
   ],
   "marks": 6,
   "pages": [
    7
   ],
   "calc": true
  },
  {
   "id": "r7-a-s-f8",
   "type": "frq",
   "level": "On-level",
   "title": "Three pieces to draw",
   "stem": "$$f(x) = \\begin{cases} x + 4 & x < -1 \\\\ x^2 & -1 \\le x \\le 2 \\\\ 4 & x > 2 \\end{cases}$$",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Sketch the graph of $f$.",
     "sol": [
      {
       "p": "Draw each rule only over its own set of inputs."
      },
      {
       "w": "Line up to an open circle at $(-1, 3)$",
       "r": "Draw the first piece.",
       "m": "A1",
       "rules": [
        [
         "Piecewise function",
         "use the rule whose part of the domain contains the input",
         "$x < -1$ leaves the end open"
        ]
       ],
       "y": "Each rule only describes the function on its own part, so the input decides which rule applies."
      },
      {
       "w": "Parabola from $(-1, 1)$ to $(2, 4)$, both closed",
       "r": "Draw the middle piece.",
       "m": "A1",
       "rules": [
        [
         "Vertex of a parabola",
         "opens upward: the vertex is the lowest point; opens downward: the highest",
         "lowest point $(0, 0)$"
        ]
       ],
       "y": "A parabola turns only once, and it turns at its vertex."
      },
      {
       "w": "[[plot -5 6 -2 6 | seg -5,-1 -1,3 co | fn x^2 ; -1 2 | seg 2,4 6,4 oc | tag -1,3 nw (−1, 3) | pt -1,1 sw (−1, 1) | pt 2,4 n (2, 4)]]",
       "r": "Add the flat line.",
       "m": "A1"
      },
      {
       "k": "The parabola and the flat line join at $(2, 4)$ with no gap."
      }
     ],
     "ans": "Line, then parabola, then horizontal line, with a jump at $x = -1$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "State the range, and say at which $x$-value the graph has a jump.",
     "sol": [
      {
       "p": "Collect the heights that any piece reaches."
      },
      {
       "w": "Range $y \\le 4$",
       "r": "The first piece covers all heights below $3$.",
       "m": "A1",
       "rules": [
        [
         "Domain and range",
         "domain: all the inputs ($x$-values); range: all the outputs ($y$-values)",
         "highest height $4$"
        ]
       ],
       "y": "The domain is read along the horizontal axis and the range along the vertical one."
      },
      {
       "w": "Jump at $x = -1$",
       "r": "The two rules give $3$ and $1$ there.",
       "m": "A1",
       "rules": [
        [
         "Piecewise function",
         "use the rule whose part of the domain contains the input",
         "compare the rules at the boundary"
        ]
       ],
       "y": "Each rule only describes the function on its own part, so the input decides which rule applies."
      },
      {
       "k": "At $x = 2$ the parabola gives $4$, so there is no jump there."
      }
     ],
     "ans": "Range $y \\le 4$; jump at $x = -1$"
    }
   ],
   "marks": 5,
   "pages": [
    8
   ],
   "calc": true
  },
  {
   "id": "r7-a-s-f9",
   "type": "frq",
   "level": "Multistage",
   "title": "A bridge over a road",
   "stem": "An arch over a road has the shape $y = -0.12x^2 + 1.5x$, where $x$ and $y$ are in meters and the road is the $x$-axis. A straight cable follows the line $y = 0.3x + 1$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "How wide is the arch at road level?",
     "sol": [
      {
       "p": "The arch touches the road where $y = 0$. The width is the distance between those points."
      },
      {
       "w": "$-0.12x^2 + 1.5x = 0$ at $x = 0$ and $x = 12.5$",
       "r": "Use ROOT twice.",
       "m": "M1",
       "rules": [
        [
         "Zeros of a function",
         "the $x$-intercepts of $y = f(x)$ are the solutions of $f(x) = 0$",
         "$y = 0$"
        ]
       ],
       "y": "The height of the graph is the output, and it is $0$ exactly on the $x$-axis."
      },
      {
       "w": "$12.5$ m",
       "r": "Subtract the two $x$-values.",
       "m": "A1"
      },
      {
       "k": "At $x = 12.5$ the two terms are $-18.75$ and $18.75$, which add to $0$."
      }
     ],
     "ans": "$12.5$ m"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "A truck is $4.5$ m tall. Is there any point where it fits under the arch? Explain.",
     "sol": [
      {
       "p": "Compare the truck with the highest point of the arch."
      },
      {
       "w": "maximum $(6.25, 4.69)$",
       "r": "Use MAX.",
       "m": "M1",
       "rules": [
        [
         "Vertex of a parabola",
         "opens upward: the vertex is the lowest point; opens downward: the highest",
         "opens downward: highest point"
        ]
       ],
       "y": "A parabola turns only once, and it turns at its vertex."
      },
      {
       "w": "Only just: the arch is $4.69$ m high in the middle, but it is lower on both sides",
       "r": "The truck also has a width, so it would hit the sides.",
       "m": "R1"
      },
      {
       "k": "The middle of a $12.5$ m arch is at $x = 6.25$, which agrees with the maximum."
      }
     ],
     "ans": "The arch is $4.69$ m high only in the middle, so a truck $4.5$ m tall does not really fit"
    },
    {
     "label": "c",
     "marks": 3,
     "text": "Find the two points where the cable meets the arch, to two decimal places.",
     "sol": [
      {
       "p": "Graph the line with the arch and find both intersections."
      },
      {
       "w": "[[plot 0 13 0 6 | fn -0.12x^2+1.5x ; 0 12.5 | fn 0.3x+1 ; 0 13 | pt 0.92,1.28 se (0.92, 1.28) | pt 9.08,3.72 e (9.08, 3.72) | step 1 1]]",
       "r": "Use INTSECT for both points.",
       "m": "M1",
       "rules": [
        [
         "Solution of a system",
         "the values that make both equations true at once",
         "on the line and the parabola"
        ]
       ],
       "y": "On a graph those values are a point on both lines, which is where the lines cross."
      },
      {
       "w": "$(0.92, 1.28)$",
       "r": "First point.",
       "m": "A1"
      },
      {
       "w": "$(9.08, 3.72)$",
       "r": "The second point is on the falling side of the arch.",
       "m": "A1"
      },
      {
       "k": "Test the line at the second point: $0.3(9.08) + 1 = 3.72$."
      }
     ],
     "ans": "$(0.92, 1.28)$ and $(9.08, 3.72)$"
    },
    {
     "label": "d",
     "marks": 2,
     "text": "For which values of $x$ is the arch above the cable?",
     "sol": [
      {
       "p": "Use the two $x$-values from (c) and look at which graph is higher."
      },
      {
       "w": "The arch is higher between the two points",
       "r": "Read the graph.",
       "m": "M1",
       "rules": [
        [
         "Vertical distance",
         "$d(x) = \\text{upper height} - \\text{lower height}$, taken at the same $x$",
         "arch minus cable is positive"
        ]
       ],
       "y": "Both points are straight above one another, so their gap is the difference of their $y$-values."
      },
      {
       "w": "$0.92 < x < 9.08$",
       "r": "Write the interval.",
       "m": "A1"
      },
      {
       "k": "At $x = 5$ the arch is $4.5$ m high and the cable is $2.5$ m high."
      }
     ],
     "ans": "$0.92 < x < 9.08$"
    }
   ],
   "marks": 9,
   "pages": [
    1,
    2,
    3
   ],
   "calc": true
  },
  {
   "id": "r7-a-s-f10",
   "type": "frq",
   "level": "Multistage",
   "title": "A coffee bar",
   "stem": "A coffee bar records the number of hours of rain $x$ and the number of hot drinks sold $y$ on $6$ days.\n\n| $x$ ¦ $0$ ¦ $1$ ¦ $3$ ¦ $4$ ¦ $6$ ¦ $7$\n| $y$ ¦ $46$ ¦ $50$ ¦ $67$ ¦ $71$ ¦ $88$ ¦ $92$",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find the regression line of $y$ on $x$ and the value of $r$, to $3$ significant figures.",
     "sol": [
      {
       "p": "Enter both lists and use linear regression. One screen gives all three numbers."
      },
      {
       "w": "[[scatter 0 8 1 0 100 20 | dots 0,46 1,50 3,67 4,71 6,88 7,92 | line 6.88,44.92 | xl Rain (h) | yl Drinks]]",
       "r": "Draw the points first to see that a line makes sense.",
       "m": "M1",
       "rules": [
        [
         "Line from the calculator",
         "Statistics menu: lists, then CALC, REG, X, ax+b; \"a\" is the slope and \"b\" the intercept",
         "$a$ is the slope, $b$ the intercept"
        ]
       ],
       "y": "It works out the least-squares line from every point in the lists, so nothing is read by eye."
      },
      {
       "w": "$y = 6.88x + 44.9$",
       "r": "Round at the end.",
       "m": "A1"
      },
      {
       "w": "$r = 0.996$",
       "r": "Read $r$ on the same screen.",
       "m": "A1"
      },
      {
       "k": "The line must pass near the points: at $x = 3$ it gives $65.6$, and the table has $67$."
      }
     ],
     "ans": "$y = 6.88x + 44.9$ and $r = 0.996$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Interpret the slope and the intercept.",
     "sol": [
      {
       "p": "Put the names and units of the two quantities in your sentences."
      },
      {
       "w": "Each extra hour of rain goes with about $7$ more hot drinks",
       "r": "This is the slope.",
       "m": "A1",
       "rules": [
        [
         "Slope of a regression line",
         "the predicted change in $y$ for each increase of $1$ in $x$",
         "$6.88$ drinks for each hour"
        ]
       ],
       "y": "One more unit of $x$ adds $b$ to $a + bx$, whatever the starting value."
      },
      {
       "w": "On a dry day about $45$ hot drinks are sold",
       "r": "This is the intercept.",
       "m": "A1",
       "rules": [
        [
         "Intercept of a regression line",
         "the predicted $y$ when $x = 0$",
         "$x = 0$ hours of rain"
        ]
       ],
       "y": "The term $bx$ is $0$ there, so only $a$ is left."
      },
      {
       "k": "The dry day in the table had $46$ hot drinks, close to $45$."
      }
     ],
     "ans": "About $7$ more drinks for each hour of rain, and about $45$ on a dry day"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Find the residual for the day with $6$ hours of rain. Use the equation from (a).",
     "sol": [
      {
       "p": "Predict first, then subtract the prediction from the actual value."
      },
      {
       "w": "$6.88(6) + 44.9 = 86.18$",
       "r": "Predicted value.",
       "m": "M1",
       "rules": [
        [
         "Residual",
         "residual $=$ actual value $-$ predicted value",
         "actual $88$, predicted $86.18$"
        ]
       ],
       "y": "It is the vertical gap between a data point and the model."
      },
      {
       "w": "$88 - 86.18 = 1.82$",
       "r": "The bar sold about $2$ more than predicted.",
       "m": "A1"
      },
      {
       "k": "The point $(6, 88)$ is a little above the line on the graph, so the residual is positive."
      }
     ],
     "ans": "$1.82$"
    },
    {
     "label": "d",
     "marks": 2,
     "text": "The manager predicts sales for a day with $20$ hours of rain. Give the prediction and explain why it is not reliable.",
     "sol": [
      {
       "p": "Substitute, then compare $20$ with the hours in the table."
      },
      {
       "w": "$6.88(20) + 44.9 = 182.5$, about $183$ drinks",
       "r": "Substitute $x = 20$.",
       "m": "A1"
      },
      {
       "w": "$20$ is far outside the data, which stop at $7$ hours",
       "r": "Few people may go out in so much rain.",
       "m": "R1",
       "rules": [
        [
         "Interpolation and extrapolation",
         "inside the data range: interpolation. Outside: extrapolation",
         "data range $0$ to $7$ hours"
        ]
       ],
       "y": "The data only shows the pattern where it was measured, and nothing promises that it continues."
      },
      {
       "k": "$183$ is about twice as many as on any day in the table."
      }
     ],
     "ans": "About $183$, but this is an extrapolation"
    }
   ],
   "marks": 9,
   "pages": [
    4,
    5,
    6
   ],
   "calc": true
  },
  {
   "id": "r7-a-s-f11",
   "type": "frq",
   "level": "Multistage",
   "title": "A delivery fee",
   "stem": "An online shop charges for delivery by the mass of the parcel, $m$ kilograms:\n$$F(m) = \\begin{cases} 35 & 0 < m \\leq 2 \\\\ 35 + 12(m - 2) & 2 < m \\leq 10 \\end{cases}$$\nThe fee is in baht.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find $F(1.5)$ and $F(6)$.",
     "sol": [
      {
       "p": "Compare each mass with $2$ kg to choose the rule."
      },
      {
       "w": "$F(1.5) = 35$",
       "r": "The first rule does not depend on the mass.",
       "m": "A1",
       "rules": [
        [
         "Piecewise function",
         "use the rule whose part of the domain contains the input",
         "$1.5 \\leq 2$ and $6 > 2$"
        ]
       ],
       "y": "Each rule only describes the function on its own part, so the input decides which rule applies."
      },
      {
       "w": "$F(6) = 35 + 12(6 - 2) = 83$",
       "r": "$6$ kg is more than $2$ kg.",
       "m": "A1"
      },
      {
       "k": "The last $4$ kg cost $48$ baht, and $35 + 48 = 83$."
      }
     ],
     "ans": "$35$ baht and $83$ baht"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Draw the graph of $F$. Does it have a jump at $m = 2$?",
     "sol": [
      {
       "p": "Find the height at the end of each piece."
      },
      {
       "w": "At $m = 2$ both rules give $35$",
       "r": "$35 + 12(0) = 35$.",
       "m": "M1",
       "rules": [
        [
         "Circles on a number line",
         "$<$ and $>$: open circle; $\\le$ and $\\ge$: closed circle",
         "$\\leq$ gives a closed end"
        ]
       ],
       "y": "A closed circle marks an end value that is itself a solution."
      },
      {
       "w": "At $m = 10$ the fee is $35 + 12(8) = 131$",
       "r": "Find the last point.",
       "m": "A1"
      },
      {
       "w": "[[plot 0 11 0 140 | seg 0,35 2,35 oc | seg 2,35 10,131 cc | pt 10,131 nw (10, 131) | pt 2,35 se (2, 35) | xl m (kg) | yl F (baht) | step 1 20]]",
       "r": "No jump: the pieces join at $(2, 35)$.",
       "m": "A1"
      },
      {
       "k": "The slope of the second piece is $\\dfrac{131 - 35}{10 - 2} = 12$, the price for each extra kilogram."
      }
     ],
     "ans": "Flat to $(2, 35)$, then a line up to $(10, 131)$, with no jump"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "A parcel costs $100$ baht to deliver. Find its mass, to two decimal places.",
     "sol": [
      {
       "p": "$100$ is more than $35$, so use the second rule."
      },
      {
       "w": "$35 + 12(m - 2) = 100$",
       "r": "Or graph $y = 100$ and use INTSECT.",
       "m": "M1",
       "rules": [
        [
         "Solution of a system",
         "the values that make both equations true at once",
         "graph of $F$ and the line $y = 100$"
        ]
       ],
       "y": "On a graph those values are a point on both lines, which is where the lines cross."
      },
      {
       "w": "$m = 7.42$ kg",
       "r": "$m - 2 = 5.4166\\ldots$",
       "m": "A1"
      },
      {
       "k": "$7.42$ is between $2$ and $10$, so the second rule applies."
      }
     ],
     "ans": "$7.42$ kg"
    },
    {
     "label": "d",
     "marks": 2,
     "text": "Another shop charges $15$ baht for each kilogram. For which mass is $F(m)$ the same as this price, when $m > 2$?",
     "sol": [
      {
       "p": "Set the second rule equal to $15m$."
      },
      {
       "w": "$35 + 12(m - 2) = 15m$",
       "r": "Both are prices for the same mass.",
       "m": "M1",
       "rules": [
        [
         "Solution of a system",
         "the values that make both equations true at once",
         "$y = F(m)$ and $y = 15m$"
        ]
       ],
       "y": "On a graph those values are a point on both lines, which is where the lines cross."
      },
      {
       "w": "$11 = 3m$, so $m = 3.67$ kg",
       "r": "Expand and collect like terms.",
       "m": "A1"
      },
      {
       "k": "$15(3.67) = 55.05$ and $35 + 12(1.67) = 55.04$."
      }
     ],
     "ans": "$3.67$ kg"
    }
   ],
   "marks": 9,
   "pages": [
    1,
    7,
    8
   ],
   "calc": true
  }
 ],
 "setb": [
  {
   "id": "r7-b-s-m1",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "A calculator graph of $y = 5.2 - 0.8x$ is shown. Which reading solves $5.2 - 0.8x = 0$?\n\n[[plot -1 9 -2 7 | line -0.8,5.2 | pt 0,5.2 ne A | pt 2,3.6 ne B | pt 6.5,0 ne C | pt 8,-1.2 ne D | step 1 1]]",
   "opts": [
    {
     "t": "The $x$-value at B",
     "fb": "At B the output is $3.6$.",
     "ok": false,
     "y": "Chose any point on the line."
    },
    {
     "t": "The $y$-value at D",
     "fb": "The output at D is negative.",
     "ok": false,
     "y": "Chose a point below the axis."
    },
    {
     "t": "The $x$-value at C",
     "fb": "At C the output is $0$.",
     "ok": true
    },
    {
     "t": "The $y$-value at A",
     "fb": "A shows the output when $x = 0$.",
     "ok": false,
     "y": "Mixed up the two intercepts."
    }
   ],
   "sol": [
    {
     "p": "The left side of the equation is the height of the graph. The height must be $0$."
    },
    {
     "w": "The graph has height $0$ at C",
     "r": "C is on the $x$-axis.",
     "rules": [
      [
       "Zeros of a function",
       "the $x$-intercepts of $y = f(x)$ are the solutions of $f(x) = 0$",
       "$5.2 - 0.8x = 0$"
      ]
     ],
     "y": "The height of the graph is the output, and it is $0$ exactly on the $x$-axis."
    },
    {
     "k": "$x = \\dfrac{5.2}{0.8} = 6.5$, which matches the position of C."
    }
   ],
   "marks": 1,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "r7-b-s-m2",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "A student uses MIN on $y = x^2 - 5x + 2$ and gets $(2.5, -4.25)$. The student says, \"The least value is $2.5$.\" What is the least value of $y$?",
   "opts": [
    {
     "t": "$2.5$",
     "fb": "This tells where the least value happens.",
     "ok": false,
     "y": "Read the wrong coordinate."
    },
    {
     "t": "$-4.25$",
     "fb": "The least value is an output, so read the second coordinate.",
     "ok": true
    },
    {
     "t": "$-1.75$",
     "fb": "Do not add the coordinates.",
     "ok": false,
     "y": "Added the coordinates."
    },
    {
     "t": "$2$",
     "fb": "This is the $y$-intercept.",
     "ok": false,
     "y": "Used the constant term."
    }
   ],
   "sol": [
    {
     "p": "The question asks for a value of $y$."
    },
    {
     "w": "$y = -4.25$ at $x = 2.5$",
     "r": "Read both coordinates and choose $y$.",
     "rules": [
      [
       "Vertex of a parabola",
       "opens upward: the vertex is the lowest point; opens downward: the highest",
       "opens upward: lowest point"
      ]
     ],
     "y": "A parabola turns only once, and it turns at its vertex."
    },
    {
     "k": "Substitute $x = 2.5$: $6.25 - 12.5 + 2 = -4.25$."
    }
   ],
   "marks": 1,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "r7-b-s-m3",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "A calculator shows that $y = x^2 - 3x + 6$ and $y = x + 2$ touch at only one point, $(2, 4)$. How many solutions does the system have?",
   "opts": [
    {
     "t": "Infinitely many",
     "fb": "The graphs share only one point.",
     "ok": false,
     "y": "Mixed up touching and being the same graph."
    },
    {
     "t": "None, because the graphs only touch",
     "fb": "The touching point is on both graphs.",
     "ok": false,
     "y": "Thought that graphs must cross."
    },
    {
     "t": "Two, $x = 2$ and $y = 4$",
     "fb": "Together these are one solution, a point.",
     "ok": false,
     "y": "Counted the coordinates as two solutions."
    },
    {
     "t": "One, $(2, 4)$",
     "fb": "Each common point is one solution, and there is only one.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "A solution of a system is a point that is on both graphs."
    },
    {
     "w": "$(2, 4)$ is the only common point",
     "r": "So there is one solution.",
     "rules": [
      [
       "Solution of a system",
       "the values that make both equations true at once",
       "on the line and the parabola"
      ]
     ],
     "y": "On a graph those values are a point on both lines, which is where the lines cross."
    },
    {
     "k": "At $x = 2$ the parabola has height $4 - 6 + 6 = 4$ and the line has height $2 + 2 = 4$."
    }
   ],
   "marks": 1,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "r7-b-s-m4",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "For $20$ students, the correlation between height in centimeters and arm length in centimeters is $r = 0.88$. The heights are changed to inches by dividing by $2.54$. What is $r$ now?",
   "opts": [
    {
     "t": "$2.24$",
     "fb": "$r$ can never be greater than $1$.",
     "ok": false,
     "y": "Multiplied $r$ by $2.54$."
    },
    {
     "t": "It cannot be found without the data.",
     "fb": "The change of units has no effect at all.",
     "ok": false,
     "y": "Did not use the properties of $r$."
    },
    {
     "t": "$0.88$",
     "fb": "$r$ does not depend on units.",
     "ok": true
    },
    {
     "t": "$0.346$",
     "fb": "Only values with units are divided.",
     "ok": false,
     "y": "Divided $r$ by $2.54$."
    }
   ],
   "sol": [
    {
     "p": "Ask whether the picture changes when the numbers on one axis are replaced by other units."
    },
    {
     "w": "The points keep their places, so $r = 0.88$",
     "r": "Only the labels on the axis change.",
     "rules": [
      [
       "Properties of r",
       "$r$ has no units and stays the same when $x$ and $y$ swap or change units",
       ""
      ]
     ],
     "y": "It is built from $z$-scores, and a $z$-score has no units and treats both variables alike."
    },
    {
     "k": "$r$ is built from $z$-scores, and a person has the same $z$-score for height in both units."
    }
   ],
   "marks": 1,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "r7-b-s-m5",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "A regression line is found from data with $x$ between $5$ and $20$. For which $x$ is its prediction least reliable?",
   "opts": [
    {
     "t": "$x = 19$",
     "fb": "That is still inside the range.",
     "ok": false,
     "y": "Took any value near the edge as outside."
    },
    {
     "t": "$x = 6$",
     "fb": "That is inside the data.",
     "ok": false,
     "y": "Thought small inputs are unreliable."
    },
    {
     "t": "$x = 60$",
     "fb": "This is far beyond the data.",
     "ok": true
    },
    {
     "t": "$x = 12$",
     "fb": "That is inside the data.",
     "ok": false,
     "y": "Thought the middle is uncertain."
    }
   ],
   "sol": [
    {
     "p": "Compare each value with the range of the data."
    },
    {
     "f": "[[geo auto 330 90 | arr 0,0 13,0 | seg 0,-0.15 0,0.15 | name 0,-0.75 0 | seg 2,-0.15 2,0.15 | name 2,-0.75 10 | seg 4,-0.15 4,0.15 | name 4,-0.75 20 | seg 6,-0.15 6,0.15 | name 6,-0.75 30 | seg 8,-0.15 8,0.15 | name 8,-0.75 40 | seg 10,-0.15 10,0.15 | name 10,-0.75 50 | seg 12,-0.15 12,0.15 | name 12,-0.75 60 | part 1,0.25 4,0.25 4,1.05 1,1.05 | name 2.5,0.65 data | dot 12,0 | name 12,0.7 60]]",
     "c": "The farther from the data, the less reliable the prediction."
    },
    {
     "w": "$60 > 20$, so it is an extrapolation",
     "r": "Find which value lies outside.",
     "rules": [
      [
       "Interpolation and extrapolation",
       "inside the data range: interpolation. Outside: extrapolation",
       "data from $5$ to $20$"
      ]
     ],
     "y": "The data only shows the pattern where it was measured, and nothing promises that it continues."
    },
    {
     "k": "The other three values all lie between $5$ and $20$."
    }
   ],
   "marks": 1,
   "pages": [
    5
   ],
   "calc": true
  },
  {
   "id": "r7-b-s-m6",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "On a graph with a regression line, a data point is $3$ units directly below the line. What is its residual?",
   "opts": [
    {
     "t": "$3$",
     "fb": "A point below the line has a negative residual.",
     "ok": false,
     "y": "Lost the sign."
    },
    {
     "t": "$\\dfrac13$",
     "fb": "The residual is a difference, not a ratio.",
     "ok": false,
     "y": "Divided in place of subtracting."
    },
    {
     "t": "$-3$",
     "fb": "The actual value is $3$ less than the predicted value.",
     "ok": true
    },
    {
     "t": "It cannot be found without the equation",
     "fb": "The vertical distance from the line is enough.",
     "ok": false,
     "y": "Thought that both values are needed."
    }
   ],
   "sol": [
    {
     "p": "The residual is the signed vertical distance from the line to the point."
    },
    {
     "w": "actual $=$ predicted $- 3$",
     "r": "The point is below the line.",
     "rules": [
      [
       "Residual",
       "residual $=$ actual value $-$ predicted value",
       "actual minus predicted $= -3$"
      ]
     ],
     "y": "It is the vertical gap between a data point and the model."
    },
    {
     "k": "If the prediction is $10$, the point is at $7$, and $7 - 10 = -3$."
    }
   ],
   "marks": 1,
   "pages": [
    6
   ],
   "calc": true
  },
  {
   "id": "r7-b-s-m7",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "$h(x) = \\begin{cases} x - 1 & x < 4 \\\\ 2x & x \\ge 4 \\end{cases}$. Which values of $x$ give $h(x) = 8$?",
   "opts": [
    {
     "t": "$x = 9$ only",
     "fb": "$9$ is not less than $4$.",
     "ok": false,
     "y": "Used a rule outside its interval."
    },
    {
     "t": "$x = 4$ only",
     "fb": "$2(4) = 8$ and $4 \\ge 4$.",
     "ok": true
    },
    {
     "t": "No value",
     "fb": "$x = 4$ lies in the second interval.",
     "ok": false,
     "y": "Left the boundary out."
    },
    {
     "t": "$x = 4$ and $x = 9$",
     "fb": "$h(9) = 18$.",
     "ok": false,
     "y": "Kept a root that belongs to no piece."
    }
   ],
   "sol": [
    {
     "p": "Solve each rule, then test the answer against its interval."
    },
    {
     "w": "$x - 1 = 8$ gives $9$, rejected; $2x = 8$ gives $4$, kept",
     "r": "Check each root.",
     "rules": [
      [
       "Piecewise function",
       "use the rule whose part of the domain contains the input",
       "the interval decides which root counts"
      ]
     ],
     "y": "Each rule only describes the function on its own part, so the input decides which rule applies."
    },
    {
     "f": "[[plot -1 7 -3 13 | grid | fn x-1 ; -1 4 | open 4,3 | fn 2*x ; 4 6.4 | ha 8 | pt 4,8 nw (4, 8)]]",
     "c": "The dashed line $y = 8$ meets only the second piece."
    },
    {
     "k": "Substituting $4$ into the second rule gives $8$."
    }
   ],
   "marks": 1,
   "pages": [
    7
   ],
   "calc": true
  },
  {
   "id": "r7-b-s-m8",
   "type": "mcq",
   "kind": "First step",
   "stem": "A printer charges $3$ baht a page for up to $20$ pages. For more than $20$ pages, every page costs $2$ baht. Which condition goes with the rule $C = 2n$?",
   "opts": [
    {
     "t": "$n > 0$",
     "fb": "Then small orders would have two prices.",
     "ok": false,
     "y": "Did not split the domain."
    },
    {
     "t": "$n \\leq 20$",
     "fb": "Those pages cost $3$ baht each.",
     "ok": false,
     "y": "Swapped the two rules."
    },
    {
     "t": "$n \\geq 20$",
     "fb": "Exactly $20$ pages is still \"up to $20$\".",
     "ok": false,
     "y": "Put the end in the wrong piece."
    },
    {
     "t": "$n > 20$",
     "fb": "The lower price is only for more than $20$ pages.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "Read the words \"up to\" and \"more than\"."
    },
    {
     "w": "\"More than $20$\" means $n > 20$",
     "r": "$20$ is not included.",
     "rules": [
      [
       "Circles on a number line",
       "$<$ and $>$: open circle; $\\le$ and $\\ge$: closed circle",
       "$>$ does not include $20$"
      ]
     ],
     "y": "A closed circle marks an end value that is itself a solution."
    },
    {
     "k": "For $n = 20$ the price is $3(20) = 60$ baht, from the first rule only."
    }
   ],
   "marks": 1,
   "pages": [
    8
   ],
   "calc": true
  },
  {
   "id": "r7-b-s-f1",
   "type": "frq",
   "level": "On-level",
   "title": "Climbing a hill",
   "stem": "A walker's height above sea level is $h = 9.4t + 128$ meters after $t$ minutes.",
   "parts": [
    {
     "label": "a",
     "marks": 1,
     "text": "Write down the $h$-intercept and say what it means.",
     "sol": [
      {
       "p": "The $h$-intercept is the height when $t = 0$."
      },
      {
       "w": "$128$: the walker starts $128$ m above sea level",
       "r": "Give the number and its meaning.",
       "m": "A1",
       "rules": [
        [
         "Intercepts",
         "on the $x$-axis $y = 0$, and on the $y$-axis $x = 0$",
         "$t = 0$"
        ]
       ],
       "y": "Every point on an axis has no distance from that axis."
      },
      {
       "k": "$9.4(0) + 128 = 128$."
      }
     ],
     "ans": "$128$; the starting height in meters"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Use a graph to find when the walker is $400$ m above sea level. Round to one decimal place.",
     "sol": [
      {
       "p": "The output is $400$. Graph the line $h = 400$ as well."
      },
      {
       "f": "[[plot 0 40 0 500 | fn 9.4x+128 ; 0 38 | ha 400 | pt 28.94,400 nw (28.9, 400) | xl t | yl h | step 10 100]]",
       "c": ""
      },
      {
       "w": "$9.4t + 128 = 400$",
       "r": "Write the equation, then use INTSECT.",
       "m": "M1",
       "rules": [
        [
         "Solution of a system",
         "the values that make both equations true at once",
         "$h = 9.4t + 128$ and $h = 400$"
        ]
       ],
       "y": "On a graph those values are a point on both lines, which is where the lines cross."
      },
      {
       "w": "$t = 28.9$ minutes",
       "r": "Read the $t$-value.",
       "m": "A1"
      },
      {
       "k": "The walker climbs $272$ m at $9.4$ m a minute, and $272 \\div 9.4 = 28.9$."
      }
     ],
     "ans": "$28.9$ minutes"
    },
    {
     "label": "c",
     "marks": 1,
     "text": "How high is the walker after half an hour?",
     "sol": [
      {
       "p": "Half an hour is $30$ minutes."
      },
      {
       "w": "$h = 9.4(30) + 128 = 410$ m",
       "r": "Change hours to minutes first.",
       "m": "A1",
       "rules": [
        [
         "Function notation",
         "$f(a)$ is the output when the input is $a$",
         "$t = 30$"
        ]
       ],
       "y": "The brackets name what goes into the rule."
      },
      {
       "k": "$30$ minutes is just after the time in (b), and $410$ is just above $400$."
      }
     ],
     "ans": "$410$ m"
    }
   ],
   "marks": 4,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "r7-b-s-f2",
   "type": "frq",
   "level": "On-level",
   "title": "Zeros and sign",
   "stem": "Let $g(x) = 1.3x^2 - 4.2x - 6$. Use a graphing calculator. Round to the nearest hundredth.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the coordinates of the lowest point of the graph.",
     "sol": [
      {
       "p": "The coefficient of $x^2$ is positive, so use MIN."
      },
      {
       "f": "[[plot -3 6 -11 8 | fn 1.3x^2-4.2x-6 | pt 1.62,-9.39 s (1.62, −9.39) | pt -1.07,0 sw −1.07 | pt 4.30,0 se 4.30 | step 1 2]]",
       "c": ""
      },
      {
       "w": "$x = 1.62$",
       "r": "Read the first coordinate.",
       "m": "A1",
       "rules": [
        [
         "Vertex of a parabola",
         "opens upward: the vertex is the lowest point; opens downward: the highest",
         "opens upward: lowest point"
        ]
       ],
       "y": "A parabola turns only once, and it turns at its vertex."
      },
      {
       "w": "$y = -9.39$",
       "r": "Read the second coordinate.",
       "m": "A1"
      },
      {
       "k": "$x = \\dfrac{4.2}{2(1.3)} = 1.615$, from the formula for the axis of symmetry."
      }
     ],
     "ans": "$(1.62, -9.39)$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the $x$-intercepts.",
     "sol": [
      {
       "p": "Use ROOT for each point on the $x$-axis."
      },
      {
       "w": "$x = -1.07$",
       "r": "First intercept.",
       "m": "A1",
       "rules": [
        [
         "Zeros of a function",
         "the $x$-intercepts of $y = f(x)$ are the solutions of $f(x) = 0$",
         "$g(x) = 0$"
        ]
       ],
       "y": "The height of the graph is the output, and it is $0$ exactly on the $x$-axis."
      },
      {
       "w": "$x = 4.30$",
       "r": "Second intercept.",
       "m": "A1"
      },
      {
       "k": "Their average is $\\dfrac{-1.07 + 4.30}{2} = 1.615$, the $x$-value of the lowest point."
      }
     ],
     "ans": "$x = -1.07$ and $x = 4.30$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "For which values of $x$ is $g(x) > 0$?",
     "sol": [
      {
       "p": "Look for the parts of the graph above the $x$-axis. There are two."
      },
      {
       "w": "The graph is above the axis outside the zeros",
       "r": "It opens upward.",
       "m": "M1",
       "rules": [
        [
         "Sign from a graph",
         "$f(x) > 0$ where the graph is above the $x$-axis, and $f(x) < 0$ where it is below",
         "$g(x) > 0$"
        ]
       ],
       "y": "The height of a point is the value of $f$ there."
      },
      {
       "w": "$x < -1.07$ or $x > 4.30$",
       "r": "Write two inequalities.",
       "m": "A1"
      },
      {
       "k": "$g(0) = -6$ is negative, and $0$ is not in the answer."
      }
     ],
     "ans": "$x < -1.07$ or $x > 4.30$"
    }
   ],
   "marks": 6,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "r7-b-s-f3",
   "type": "frq",
   "level": "On-level",
   "title": "Meeting points",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Solve the system $4x + 5y = 30$ and $y = 1.2x - 3$. Round to two decimal places.",
     "sol": [
      {
       "p": "Write the first equation with $y$ alone, then graph both lines."
      },
      {
       "w": "$y = \\dfrac{30 - 4x}{5}$",
       "r": "Subtract $4x$ and divide by $5$.",
       "m": "M1",
       "rules": [
        [
         "Balancing an equation",
         "if $a = b$, then $a + c = b + c$, and the same for subtracting",
         "the same change on both sides"
        ]
       ],
       "y": "A balance stays level when the same weight is added to or taken from both sides."
      },
      {
       "w": "[[plot -1 8 -4 8 | line -0.8,6 | dash 1.2,-3 | pt 4.5,2.4 e (4.50, 2.40) | step 1 1]]",
       "r": "Find the intersection.",
       "m": "M1",
       "rules": [
        [
         "Solution of a system",
         "the values that make both equations true at once",
         "on both lines"
        ]
       ],
       "y": "On a graph those values are a point on both lines, which is where the lines cross."
      },
      {
       "w": "$(4.50, 2.40)$",
       "r": "Give both coordinates.",
       "m": "A1"
      },
      {
       "k": "Put the point in the first equation: $4(4.5) + 5(2.4) = 18 + 12 = 30$."
      }
     ],
     "ans": "$(4.50, 2.40)$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Find the points where $y = 1.2x - 3$ meets $y = x^2 - 4x + 1$. Round to the nearest tenth.",
     "sol": [
      {
       "p": "The line is already in the calculator. Graph the parabola with it."
      },
      {
       "w": "[[plot -1 7 -5 8 | line 1.2,-3 | fd x^2-4x+1 | pt 0.94,-1.87 w 0.9 | pt 4.26,2.11 e 4.3 | step 1 1]]",
       "r": "They meet twice.",
       "m": "M1",
       "rules": [
        [
         "Solution of a system",
         "the values that make both equations true at once",
         "on the line and the parabola"
        ]
       ],
       "y": "On a graph those values are a point on both lines, which is where the lines cross."
      },
      {
       "w": "$(0.9, -1.9)$",
       "r": "First point.",
       "m": "A1"
      },
      {
       "w": "$(4.3, 2.1)$",
       "r": "Second point.",
       "m": "A1"
      },
      {
       "k": "The $x$-values solve $x^2 - 5.2x + 4 = 0$, and $0.9 + 4.3 = 5.2$, the sum of the solutions."
      }
     ],
     "ans": "$(0.9, -1.9)$ and $(4.3, 2.1)$"
    }
   ],
   "marks": 6,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "r7-b-s-f4",
   "type": "frq",
   "level": "On-level",
   "title": "Growing bamboo",
   "stem": "A gardener measures a bamboo plant on six days.\n\n| Day ¦ $4$ ¦ $6$ ¦ $7$ ¦ $9$ ¦ $11$ ¦ $13$\n| Height (cm) ¦ $21$ ¦ $25$ ¦ $28$ ¦ $30$ ¦ $35$ ¦ $37$",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the regression line for predicting height from the day. Give both values to $2$ decimal places.",
     "sol": [
      {
       "p": "The day explains the height, so the days go into List 1."
      },
      {
       "w": "Slope $1.79518\\ldots$, intercept $14.3734\\ldots$",
       "r": "Use CALC, REG, X, ax+b.",
       "m": "M1",
       "rules": [
        [
         "Line from the calculator",
         "Statistics menu: lists, then CALC, REG, X, ax+b; \"a\" is the slope and \"b\" the intercept",
         ""
        ]
       ],
       "y": "It works out the least-squares line from every point in the lists, so nothing is read by eye."
      },
      {
       "w": "$\\hat{y} = 14.37 + 1.80x$",
       "r": "Let $x$ be the day and $\\hat{y}$ the predicted height.",
       "m": "A1"
      },
      {
       "k": "On day $9$ the line gives $30.57$ cm, close to the measured $30$ cm."
      }
     ],
     "ans": "$\\hat{y} = 14.37 + 1.80x$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Predict the height on day $10$, to $1$ decimal place.",
     "sol": [
      {
       "p": "Day $10$ lies inside the data, so the line can be used."
      },
      {
       "w": "$14.37 + 1.80(10)$",
       "r": "Put $x = 10$ into the line.",
       "m": "M1",
       "rules": [
        [
         "Least-squares line",
         "$\\hat{y} = a + bx$ makes the sum of the squared residuals as small as possible",
         "$a = 14.37$, $b = 1.80$, $x = 10$"
        ]
       ],
       "y": "It balances the misses of all the points at once, so no other line misses by less overall."
      },
      {
       "w": "$= 32.4$ $(32.37)$",
       "r": "Add and round.",
       "m": "A1"
      },
      {
       "k": "The heights on days $9$ and $11$ are $30$ and $35$ cm, and the middle of these is $32.5$ cm."
      }
     ],
     "ans": "$32.4$ cm"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Interpret the intercept in context, and say if it is reliable.",
     "sol": [
      {
       "p": "Put day $0$ into the line, then compare day $0$ with the data."
      },
      {
       "w": "On day $0$ the predicted height is $14.37$ cm",
       "r": "Read the intercept.",
       "m": "A1",
       "rules": [
        [
         "Intercept of a regression line",
         "the predicted $y$ when $x = 0$",
         "$a = 14.37$"
        ]
       ],
       "y": "The term $bx$ is $0$ there, so only $a$ is left."
      },
      {
       "w": "It is not very reliable, because the first measurement was on day $4$",
       "r": "Check the range.",
       "m": "R1",
       "rules": [
        [
         "Line of fit predictions",
         "trust them inside the range of the data; far outside it the trend may change",
         ""
        ]
       ],
       "y": "The line is built only from what was measured, so beyond that nothing supports it."
      },
      {
       "k": "Four days at $1.80$ cm a day before day $4$ take $7.2$ cm off about $21.6$ cm, which leaves $14.4$ cm."
      }
     ],
     "ans": "$14.37$ cm on day $0$; not very reliable, since the data start on day $4$"
    }
   ],
   "marks": 6,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "r7-b-s-f5",
   "type": "frq",
   "level": "On-level",
   "title": "A battery",
   "stem": "The charge $y$ percent left in a battery after $x$ hours of use was recorded.\n\n| $x$ ¦ $1$ ¦ $3$ ¦ $4$ ¦ $6$ ¦ $8$\n| $y$ ¦ $92$ ¦ $81$ ¦ $74$ ¦ $63$ ¦ $50$",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the equation of the regression line of $y$ on $x$.",
     "sol": [
      {
       "p": "Fit a straight line to the five pairs on the calculator."
      },
      {
       "w": "Run STAT, CALC, REG, X, ax+b",
       "r": "Enter the hours and charges.",
       "m": "M1",
       "rules": [
        [
         "Linear function",
         "equal steps in $x$ give equal changes in $y$, so $y = mx + b$",
         "$y = ax + b$"
        ]
       ],
       "y": "Each step of $1$ across adds the same $m$, which keeps every point on one straight line."
      },
      {
       "w": "$y = -5.99x + 98.4$",
       "r": "Round to 3 significant figures.",
       "m": "A1"
      },
      {
       "f": "[[plot -1 15 0 110 | line -5.99,98.4 | dots 1,92 3,81 4,74 6,63 8,50 | xl x (hours) | yl y (%) | step 2 20]]",
       "c": ""
      },
      {
       "k": "The slope is negative, which matches the falling charge."
      }
     ],
     "ans": "$y = -5.99x + 98.4$"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "State $r$ and describe the association.",
     "sol": [
      {
       "p": "Read the correlation value from the same screen."
      },
      {
       "w": "$r = -0.999$, strong and negative",
       "r": "Read and describe.",
       "m": "A1",
       "rules": [
        [
         "Correlation coefficient",
         "$-1 \\le r \\le 1$: the sign gives the direction, and $|r|$ near $1$ means a strong linear pattern",
         "close to $-1$"
        ]
       ],
       "y": "It measures how closely the points gather around one straight line."
      },
      {
       "k": "More hours go with less charge in every step."
      }
     ],
     "ans": "$r = -0.999$, a strong negative linear association"
    },
    {
     "label": "c",
     "marks": 1,
     "text": "What does $98.4$ mean here?",
     "sol": [
      {
       "p": "It is the value when the input is zero."
      },
      {
       "w": "About $98.4\\%$ charge before any use",
       "r": "Read the intercept with units.",
       "m": "A1",
       "rules": [
        [
         "Intercepts",
         "on the $x$-axis $y = 0$, and on the $y$-axis $x = 0$",
         "at $x = 0$"
        ]
       ],
       "y": "Every point on an axis has no distance from that axis."
      },
      {
       "k": "A new charge should be close to $100\\%$."
      }
     ],
     "ans": "The charge at the start, about $98.4\\%$"
    },
    {
     "label": "d",
     "marks": 2,
     "text": "Predict when the charge is $20\\%$ and comment on its reliability.",
     "sol": [
      {
       "p": "Solve the line for the hour, then compare with the data."
      },
      {
       "w": "$20 = -5.993x + 98.37$ gives $x = 13.1$",
       "r": "Solve with the unrounded line.",
       "m": "A1",
       "rules": [
        [
         "Solution of an equation",
         "a value that makes both sides equal",
         "charge $20$"
        ]
       ],
       "y": "Putting that value in turns the equation into a true statement, so substituting is the test."
      },
      {
       "w": "Less reliable, since $13.1$ hours is beyond $8$ hours",
       "r": "Compare with the data.",
       "m": "R1",
       "rules": [
        [
         "Interpolation and extrapolation",
         "inside the data range: interpolation. Outside: extrapolation",
         "outside $1$ to $8$"
        ]
       ],
       "y": "The data only shows the pattern where it was measured, and nothing promises that it continues."
      },
      {
       "k": "From $50\\%$ at $8$ hours, losing $6$ per hour takes about $5$ more."
      }
     ],
     "ans": "About $13.1$ hours; an extrapolation"
    }
   ],
   "marks": 6,
   "pages": [
    5
   ],
   "calc": true
  },
  {
   "id": "r7-b-s-f6",
   "type": "frq",
   "level": "On-level",
   "title": "Residuals of a taxi model",
   "stem": "A line predicts the price of a taxi ride: $\\hat{y} = 7x + 40$, where $x$ is the distance in kilometers and $y$ is in baht.\n\n| $x$ ¦ $2$ ¦ $4$ ¦ $6$ ¦ $8$ ¦ $10$\n| $y$ ¦ $57$ ¦ $65$ ¦ $80$ ¦ $99$ ¦ $109$",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find the residuals for the five rides.",
     "sol": [
      {
       "p": "Find each predicted price, then calculate actual minus predicted."
      },
      {
       "w": "predictions: $54, 68, 82, 96, 110$",
       "r": "Substitute each distance.",
       "m": "M1",
       "rules": [
        [
         "Least-squares line",
         "$\\hat{y} = a + bx$ makes the sum of the squared residuals as small as possible",
         "slope $7$, intercept $40$"
        ]
       ],
       "y": "It balances the misses of all the points at once, so no other line misses by less overall."
      },
      {
       "w": "$57 - 54 = 3$ and $65 - 68 = -3$",
       "r": "Keep the sign.",
       "m": "A1",
       "rules": [
        [
         "Residual",
         "residual $=$ actual value $-$ predicted value",
         "actual minus predicted"
        ]
       ],
       "y": "It is the vertical gap between a data point and the model."
      },
      {
       "w": "$80 - 82 = -2$, $99 - 96 = 3$ and $109 - 110 = -1$",
       "r": "Do the other three.",
       "m": "A1"
      },
      {
       "k": "The sum is $3 - 3 - 2 + 3 - 1 = 0$, as it should be for a regression line."
      }
     ],
     "ans": "$3$, $-3$, $-2$, $3$, $-1$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Draw the residual plot and say if the line is a suitable model.",
     "sol": [
      {
       "p": "Plot each distance with its residual and look for a pattern."
      },
      {
       "w": "[[scatter 0 12 2 -4 4 1 | zero | dots 2,3 4,-3 6,-2 8,3 10,-1 | xl Distance (km) | yl Residual (baht)]]",
       "r": "Five points around the zero line.",
       "m": "A1",
       "rules": [
        [
         "Residual plot",
         "a model is suitable when its residuals show no pattern",
         "no clear pattern means the line is suitable"
        ]
       ],
       "y": "A curve left in the residuals is structure that the model missed."
      },
      {
       "w": "The signs change with no clear pattern, so the line is suitable",
       "r": "Give the reason with the answer.",
       "m": "R1"
      },
      {
       "k": "Every residual is $3$ baht or less in size, small next to prices of $57$ to $109$ baht."
      }
     ],
     "ans": "Points at $3, -3, -2, 3, -1$; the line is suitable, because there is no clear pattern"
    }
   ],
   "marks": 5,
   "pages": [
    6
   ],
   "calc": true
  },
  {
   "id": "r7-b-s-f7",
   "type": "frq",
   "level": "On-level",
   "title": "Reading a graph in pieces",
   "stem": "The graph of $f$ is shown.\n\n[[plot -6 7 -4 6 | seg -5,-3 -2,3 co | seg -2,1 2,1 cc | seg 2,1 6,5 cc | grid | step 1 1]]",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find $f(-5)$, $f(-2)$ and $f(4)$.",
     "sol": [
      {
       "p": "Go to each $x$-value and read the height of the filled point or line."
      },
      {
       "w": "$f(-5) = -3$",
       "r": "The left end is closed.",
       "m": "A1",
       "rules": [
        [
         "Function notation",
         "$f(a)$ is the output when the input is $a$",
         "input on the $x$-axis, output on the $y$-axis"
        ]
       ],
       "y": "The brackets name what goes into the rule."
      },
      {
       "w": "$f(-2) = 1$",
       "r": "At $x = -2$ the circle at height $3$ is open.",
       "m": "A1"
      },
      {
       "w": "$f(4) = 3$",
       "r": "Read the last piece.",
       "m": "A1"
      },
      {
       "k": "The last piece goes up $1$ for each $1$ across, so from $(2, 1)$ it reaches $(4, 3)$."
      }
     ],
     "ans": "$f(-5) = -3$, $f(-2) = 1$, $f(4) = 3$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find all the values of $x$ for which $f(x) = 5$, and all for which $f(x) = -1$.",
     "sol": [
      {
       "p": "Follow the horizontal lines $y = 5$ and $y = -1$ to the graph."
      },
      {
       "w": "$f(x) = 5$ at $x = 6$",
       "r": "The right end is closed.",
       "m": "A1",
       "rules": [
        [
         "Solution of a system",
         "the values that make both equations true at once",
         "graph of $f$ and a horizontal line"
        ]
       ],
       "y": "On a graph those values are a point on both lines, which is where the lines cross."
      },
      {
       "w": "$f(x) = -1$ at $x = -4$",
       "r": "Only the first piece goes below the axis.",
       "m": "A1"
      },
      {
       "k": "The first piece has slope $\\dfrac{3 - (-3)}{3} = 2$, so one step after $(-5, -3)$ is $(-4, -1)$."
      }
     ],
     "ans": "$x = 6$; $x = -4$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Write down all the values of $x$ for which $f(x) = 1$.",
     "sol": [
      {
       "p": "Two different pieces of the graph reach the height $1$."
      },
      {
       "w": "$-2 \\leq x \\leq 2$",
       "r": "The whole flat piece has the output $1$.",
       "m": "A1",
       "rules": [
        [
         "Solution of a system",
         "the values that make both equations true at once",
         "graph of $f$ and the line $y = 1$"
        ]
       ],
       "y": "On a graph those values are a point on both lines, which is where the lines cross."
      },
      {
       "w": "$x = -3$",
       "r": "The first piece also passes through height $1$.",
       "m": "A1"
      },
      {
       "k": "On the first piece, $(-3, 1)$ is two steps after $(-5, -3)$: $-3 + 2(2) = 1$."
      }
     ],
     "ans": "$x = -3$ and $-2 \\leq x \\leq 2$"
    }
   ],
   "marks": 7,
   "pages": [
    7
   ],
   "calc": true
  },
  {
   "id": "r7-b-s-f8",
   "type": "frq",
   "level": "On-level",
   "title": "Write the rule",
   "stem": "The graph of $f$ is shown.\n\n[[plot -6 9 -3 5 | seg -4,-1 0,3 co | seg 0,1 4,-1 cc | seg 4,2 7,2 oc | pt -4,-1 sw (−4, −1) | tag 0,3 nw (0, 3) | pt 0,1 sw (0, 1) | pt 4,-1 se (4, −1) | tag 4,2 nw (4, 2) | pt 7,2 ne (7, 2)]]",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Write $f$ as a piecewise function.",
     "sol": [
      {
       "p": "Find each line from two of its points and note which end is filled."
      },
      {
       "f": "[[plot -6 9 -3 5 | seg -4,-1 0,3 co | seg 0,1 4,-1 cc | seg 4,2 7,2 oc | slope -4,-1 0,3 | slope 0,1 4,-1 | pt -4,-1 sw (−4, −1) | tag 0,3 nw (0, 3) | pt 0,1 sw (0, 1) | pt 4,-1 se (4, −1) | tag 4,2 nw (4, 2) | pt 7,2 ne (7, 2)]]",
       "c": ""
      },
      {
       "w": "$x + 3$ for $-4 \\le x < 0$",
       "r": "Slope $1$, meeting the axis at $3$.",
       "m": "A1",
       "rules": [
        [
         "Slope-intercept form",
         "$y = mx + b$",
         "$m = 1$, $b = 3$"
        ]
       ],
       "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
      },
      {
       "w": "$1 - \\dfrac12x$ for $0 \\le x \\le 4$",
       "r": "The line falls $2$ over $4$.",
       "m": "A1",
       "rules": [
        [
         "Slope",
         "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
         "$(0, 1)$ and $(4, -1)$"
        ]
       ],
       "y": "Slope is the change in $y$ for each step of $1$ in $x$, so share the total change in $y$ over the total change in $x$."
      },
      {
       "w": "$2$ for $4 < x \\le 7$",
       "r": "Read the flat part.",
       "m": "A1",
       "rules": [
        [
         "Vertical and horizontal lines",
         "$x = c$ is vertical, and $y = c$ is horizontal",
         "a constant height"
        ]
       ],
       "y": "On $x = c$ every point has the same $x$-value and any height. On $y = c$ the height never changes."
      },
      {
       "k": "At $x = 0$ only the second rule claims the point, so it is a function."
      }
     ],
     "ans": "$f(x) = x + 3$, $1 - \\dfrac12x$, $2$ on their intervals"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "State the range.",
     "sol": [
      {
       "p": "Combine the heights each piece covers."
      },
      {
       "w": "The pieces give $[-1, 3)$, $[-1, 1]$ and $\\{2\\}$",
       "r": "List the heights.",
       "m": "M1",
       "rules": [
        [
         "Domain and range",
         "domain: all the inputs ($x$-values); range: all the outputs ($y$-values)",
         "heights from each piece"
        ]
       ],
       "y": "The domain is read along the horizontal axis and the range along the vertical one."
      },
      {
       "w": "$-1 \\le y < 3$",
       "r": "Combine them.",
       "m": "A1",
       "rules": [
        [
         "Interval notation",
         "$[\\,$ or $\\,]$ includes the end; $($ or $)$ leaves it out; $\\infty$ takes $($ or $)$",
         "$3$ is never reached"
        ]
       ],
       "y": "A square bracket holds on to the end value. Infinity is not a number that can be reached, so it is never included."
      },
      {
       "k": "The flat height $2$ already sits inside the first interval."
      }
     ],
     "ans": "$-1 \\le y < 3$"
    }
   ],
   "marks": 5,
   "pages": [
    8
   ],
   "calc": true
  },
  {
   "id": "r7-b-s-f9",
   "type": "frq",
   "level": "Multistage",
   "title": "A water rocket",
   "stem": "A water rocket has height $h = -4.9t^2 + 21t + 1.2$ meters after $t$ seconds. At the same moment a drone starts to rise. Its height is $d = 2.5t + 6$ meters.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the greatest height of the rocket and the time when it happens.",
     "sol": [
      {
       "p": "The path opens downward, so use MAX. Then name each coordinate."
      },
      {
       "w": "$t = 2.14$ s",
       "r": "First coordinate.",
       "m": "A1",
       "rules": [
        [
         "Vertex of a parabola",
         "opens upward: the vertex is the lowest point; opens downward: the highest",
         "opens downward: highest point"
        ]
       ],
       "y": "A parabola turns only once, and it turns at its vertex."
      },
      {
       "w": "$h = 23.7$ m",
       "r": "Second coordinate.",
       "m": "A1"
      },
      {
       "k": "$\\dfrac{21}{2(4.9)} = 2.142\\ldots$, from the formula for the axis of symmetry."
      }
     ],
     "ans": "$23.7$ m, after $2.14$ s"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "When does the rocket hit the ground?",
     "sol": [
      {
       "p": "The height is $0$. Use the positive root."
      },
      {
       "w": "$-4.9t^2 + 21t + 1.2 = 0$",
       "r": "Write the equation, then use ROOT.",
       "m": "M1",
       "rules": [
        [
         "Zeros of a function",
         "the $x$-intercepts of $y = f(x)$ are the solutions of $f(x) = 0$",
         "$h = 0$ with $t > 0$"
        ]
       ],
       "y": "The height of the graph is the output, and it is $0$ exactly on the $x$-axis."
      },
      {
       "w": "$t = 4.34$ s",
       "r": "The negative root is before the start.",
       "m": "A1"
      },
      {
       "k": "This is a little more than double the time of the maximum, because the rocket starts above the ground."
      }
     ],
     "ans": "$4.34$ s"
    },
    {
     "label": "c",
     "marks": 3,
     "text": "At which two times are the rocket and the drone at the same height?",
     "sol": [
      {
       "p": "Graph both rules in one window and use INTSECT twice."
      },
      {
       "w": "[[plot 0 5 0 26 | fn -4.9x^2+21x+1.2 ; 0 4.342 | fn 2.5x+6 ; 0 5 | pt 0.28,6.70 se 0.280 | pt 3.50,14.74 ne 3.50 | xl t | yl Height (m) | step 1 5]]",
       "r": "The curve is the rocket.",
       "m": "M1",
       "rules": [
        [
         "Solution of a system",
         "the values that make both equations true at once",
         "$-4.9t^2 + 21t + 1.2 = 2.5t + 6$"
        ]
       ],
       "y": "On a graph those values are a point on both lines, which is where the lines cross."
      },
      {
       "w": "$t = 0.280$ s",
       "r": "First meeting point.",
       "m": "A1"
      },
      {
       "w": "$t = 3.50$ s",
       "r": "Second meeting point.",
       "m": "A1"
      },
      {
       "k": "At $t = 3.5$ the drone is at $14.75$ m and the rocket at $-4.9(12.25) + 73.5 + 1.2 = 14.68$ m."
      }
     ],
     "ans": "$t = 0.280$ s and $t = 3.50$ s"
    },
    {
     "label": "d",
     "marks": 1,
     "text": "For how long is the rocket higher than the drone?",
     "sol": [
      {
       "p": "Subtract the two times in (c), without rounding first."
      },
      {
       "w": "$3.4952\\ldots - 0.2802\\ldots = 3.21$ s",
       "r": "Use the stored values.",
       "m": "A1",
       "rules": [
        [
         "Keep unrounded values",
         "store a value and use every digit until the final answer",
         "subtract before you round"
        ]
       ],
       "y": "A small rounding error grows when the number is multiplied or raised to a power."
      },
      {
       "k": "The rocket is in the air for $4.34$ s, so $3.21$ s is possible."
      }
     ],
     "ans": "$3.21$ s"
    }
   ],
   "marks": 8,
   "pages": [
    1,
    2,
    3
   ],
   "calc": true
  },
  {
   "id": "r7-b-s-f10",
   "type": "frq",
   "level": "Multistage",
   "title": "Typing practice",
   "stem": "A student practices typing. The table shows the number of weeks of practice $x$ and the speed $y$ in words per minute.\n\n| $x$ ¦ $5$ ¦ $8$ ¦ $10$ ¦ $12$ ¦ $15$ ¦ $18$\n| $y$ ¦ $34$ ¦ $41$ ¦ $44$ ¦ $50$ ¦ $57$ ¦ $66$",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find the regression line of $y$ on $x$ and the value of $r$, to $3$ significant figures. Describe the relationship.",
     "sol": [
      {
       "p": "Use the lists and the linear regression command, then read all three values."
      },
      {
       "w": "$y = 2.44x + 21.0$",
       "r": "The calculator gives $2.4401\\ldots$ and $21.011\\ldots$.",
       "m": "A1",
       "rules": [
        [
         "Line from the calculator",
         "Statistics menu: lists, then CALC, REG, X, ax+b; \"a\" is the slope and \"b\" the intercept",
         "$a$ is the slope, $b$ the intercept"
        ]
       ],
       "y": "It works out the least-squares line from every point in the lists, so nothing is read by eye."
      },
      {
       "w": "$r = 0.997$",
       "r": "Read it from the same screen.",
       "m": "A1"
      },
      {
       "w": "Very strong, positive and linear",
       "r": "$r$ is close to $1$.",
       "m": "A1",
       "rules": [
        [
         "Correlation coefficient",
         "$-1 \\le r \\le 1$: the sign gives the direction, and $|r|$ near $1$ means a strong linear pattern",
         "$r = 0.997$"
        ]
       ],
       "y": "It measures how closely the points gather around one straight line."
      },
      {
       "k": "Test the line at $x = 10$: $2.44(10) + 21.0 = 45.4$, close to $44$."
      }
     ],
     "ans": "$y = 2.44x + 21.0$, $r = 0.997$: very strong, positive and linear"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "What does the slope mean?",
     "sol": [
      {
       "p": "Say what happens to the speed for one more week."
      },
      {
       "w": "Each extra week adds about $2.44$ words per minute",
       "r": "Use the units of both quantities.",
       "m": "A1",
       "rules": [
        [
         "Slope of a regression line",
         "the predicted change in $y$ for each increase of $1$ in $x$",
         "$2.44$ words per minute for each week"
        ]
       ],
       "y": "One more unit of $x$ adds $b$ to $a + bx$, whatever the starting value."
      },
      {
       "k": "From week $5$ to week $18$ the speed went up $32$ in $13$ weeks, about $2.46$ each week."
      }
     ],
     "ans": "The speed goes up by about $2.44$ words per minute each week"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Predict the speed after $9$ weeks and after $60$ weeks. Which one is reliable? Explain.",
     "sol": [
      {
       "p": "Use the line from (a), then compare with the weeks in the table."
      },
      {
       "w": "$43.0$ and $167$ words per minute",
       "r": "$2.44(9) + 21.0$ and $2.44(60) + 21.0$.",
       "m": "A1"
      },
      {
       "w": "Only $9$ weeks is reliable, because it is between $5$ and $18$",
       "r": "Improvement slows down, so $167$ is not realistic.",
       "m": "R1",
       "rules": [
        [
         "Interpolation and extrapolation",
         "inside the data range: interpolation. Outside: extrapolation",
         "data range $5$ to $18$ weeks"
        ]
       ],
       "y": "The data only shows the pattern where it was measured, and nothing promises that it continues."
      },
      {
       "k": "$43.0$ is between the speeds for $8$ and $10$ weeks, $41$ and $44$."
      }
     ],
     "ans": "$43.0$ and $167$; only the first, because it is an interpolation"
    },
    {
     "label": "d",
     "marks": 2,
     "text": "Find the residual for $12$ weeks. Is the point above or below the line? Use your line from (a).",
     "sol": [
      {
       "p": "Actual minus predicted. The sign tells you above or below."
      },
      {
       "w": "$50 - (2.44(12) + 21.0) = 50 - 50.28 = -0.28$",
       "r": "Predict, then subtract.",
       "m": "A1",
       "rules": [
        [
         "Residual",
         "residual $=$ actual value $-$ predicted value",
         "actual $50$, predicted $50.28$"
        ]
       ],
       "y": "It is the vertical gap between a data point and the model."
      },
      {
       "w": "The point is just below the line",
       "r": "The residual is negative.",
       "m": "A1"
      },
      {
       "f": "[[scatter 0 20 5 0 80 20 | dots 5,34 8,41 10,44 15,57 18,66 | open 12,50 | line 2.44,21.0 | xl Weeks | yl Words per minute]]",
       "c": "The open point is very close to the line."
      },
      {
       "k": "A residual of $-0.28$ is much smaller than the speeds, so the point looks as if it is on the line."
      }
     ],
     "ans": "$-0.28$; just below the line"
    }
   ],
   "marks": 8,
   "pages": [
    4,
    5,
    6
   ],
   "calc": true
  },
  {
   "id": "r7-b-s-f11",
   "type": "frq",
   "level": "Multistage",
   "title": "A walk in three parts",
   "stem": "A girl walks away from home, rests, and then walks further. Her distance from home, $d$ kilometers after $t$ hours, is\n$$d(t) = \\begin{cases} 5t & 0 \\leq t \\leq 1.2 \\\\ 6 & 1.2 < t \\leq 2 \\\\ 4t - 2 & 2 < t \\leq 3.5 \\end{cases}$$",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find $d(0.8)$ and $d(3)$.",
     "sol": [
      {
       "p": "Find the part of the domain that holds each time."
      },
      {
       "w": "$d(0.8) = 5(0.8) = 4$",
       "r": "$0.8 \\leq 1.2$.",
       "m": "A1",
       "rules": [
        [
         "Piecewise function",
         "use the rule whose part of the domain contains the input",
         "$0.8$ is in the first part, $3$ in the third"
        ]
       ],
       "y": "Each rule only describes the function on its own part, so the input decides which rule applies."
      },
      {
       "w": "$d(3) = 4(3) - 2 = 10$",
       "r": "$2 < 3 \\leq 3.5$.",
       "m": "A1"
      },
      {
       "k": "She is at $6$ km after $2$ hours and walks $4$ km in the next hour, which gives $10$."
      }
     ],
     "ans": "$4$ km and $10$ km"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Draw the graph of $d$.",
     "sol": [
      {
       "p": "Find the point where each piece starts and ends."
      },
      {
       "w": "$(0, 0)$ to $(1.2, 6)$",
       "r": "$5(1.2) = 6$.",
       "m": "A1",
       "rules": [
        [
         "Point on a line",
         "a point is on a line when its coordinates make the equation true",
         "test the ends of each part in its rule"
        ]
       ],
       "y": "The line is the picture of every pair $(x, y)$ that satisfies the equation."
      },
      {
       "w": "flat from $(1.2, 6)$ to $(2, 6)$",
       "r": "She rests.",
       "m": "A1"
      },
      {
       "w": "[[plot 0 4 0 14 | seg 0,0 1.2,6 cc | seg 1.2,6 2,6 cc | seg 2,6 3.5,12 cc | pt 1.2,6 nw (1.2, 6) | pt 2,6 se (2, 6) | pt 3.5,12 nw (3.5, 12) | xl t (h) | yl d (km) | step 1 2]]",
       "r": "The last piece goes to $(3.5, 12)$.",
       "m": "A1"
      },
      {
       "k": "$4(2) - 2 = 6$, so the third piece starts where the second ends and there is no jump."
      }
     ],
     "ans": "Segments that join $(0, 0)$, $(1.2, 6)$, $(2, 6)$ and $(3.5, 12)$"
    },
    {
     "label": "c",
     "marks": 3,
     "text": "Find both times when she is $3$ km from home or $9$ km from home.",
     "sol": [
      {
       "p": "$3$ is below the rest height and $9$ is above it, so use the first and third rules."
      },
      {
       "w": "$5t = 3$, so $t = 0.6$",
       "r": "First part.",
       "m": "A1",
       "rules": [
        [
         "Piecewise function",
         "use the rule whose part of the domain contains the input",
         "keep a time only if it fits its part"
        ]
       ],
       "y": "Each rule only describes the function on its own part, so the input decides which rule applies."
      },
      {
       "w": "$4t - 2 = 9$",
       "r": "Third part.",
       "m": "M1"
      },
      {
       "w": "$t = 2.75$",
       "r": "$2 < 2.75 \\leq 3.5$, so keep it.",
       "m": "A1"
      },
      {
       "k": "$0.6$ h is half of the first walk, and $3$ km is half of $6$ km."
      }
     ],
     "ans": "$0.6$ h for $3$ km and $2.75$ h for $9$ km"
    },
    {
     "label": "d",
     "marks": 2,
     "text": "In which part does she walk faster, the first or the last? How can you see it on the graph?",
     "sol": [
      {
       "p": "The speed is the slope of the piece."
      },
      {
       "w": "$5$ km/h in the first part and $4$ km/h in the last",
       "r": "Read the slopes from the rules.",
       "m": "A1",
       "rules": [
        [
         "Slope",
         "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
         "change in distance for each hour"
        ]
       ],
       "y": "Slope is the change in $y$ for each step of $1$ in $x$, so share the total change in $y$ over the total change in $x$."
      },
      {
       "w": "The first part is faster, because it is steeper",
       "r": "Compare the pieces of the graph.",
       "m": "R1"
      },
      {
       "k": "In the first part she needs $0.2$ h for $1$ km, and in the last part $0.25$ h."
      }
     ],
     "ans": "The first part: its graph is steeper ($5$ km/h against $4$ km/h)"
    }
   ],
   "marks": 10,
   "pages": [
    1,
    7,
    8
   ],
   "calc": true
  }
 ]
};
