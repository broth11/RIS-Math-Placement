window.UNITS=window.UNITS||{};
window.UNITS.u4={
 "id": "u4",
 "no": 4,
 "title": "Functions and Transformations",
 "pages": [
  {
   "n": 1,
   "title": "Functions, domain, range and intercepts",
   "skills": "4.01, 4.02, 4.03",
   "topic": "Functions",
   "uses": [
    "u1.4"
   ],
   "goal": "Decide whether a relation is a function, and find its domain, range and intercepts.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "u4-p1-m1",
     "type": "mcq",
     "kind": "Definition",
     "stem": "Which set of ordered pairs is **not** a function?",
     "opts": [
      {
       "t": "$\\{(0, 1), (1, 2), (2, 3)\\}$",
       "fb": "Each input appears once.",
       "ok": false,
       "y": "Looked for a pattern instead of repeated inputs."
      },
      {
       "t": "$\\{(2, 5), (3, 5), (2, 7)\\}$",
       "fb": "The input $2$ has two different outputs.",
       "ok": true
      },
      {
       "t": "$\\{(5, 2), (6, 1), (7, 2)\\}$",
       "fb": "The inputs $5$, $6$ and $7$ are all different.",
       "ok": false,
       "y": "Judged by the outputs rather than the inputs."
      },
      {
       "t": "$\\{(1, 4), (2, 4), (3, 4)\\}$",
       "fb": "Each input still has one output, even if they share it.",
       "ok": false,
       "y": "Thought a repeated output breaks the rule."
      }
     ],
     "sol": [
      {
       "p": "A function sends each input to one output, so hunt for an input that repeats."
      },
      {
       "f": "[[map 1 2 3 | 4 5 7 | 1>4 2>5 2>7 3>4 | Input ; Output]]",
       "c": "Two arrows leave the input $2$. Only the pairs with the input $2$ matter here."
      },
      {
       "w": "Input $2$ pairs with $5$ and with $7$",
       "r": "Compare the first coordinates.",
       "rules": [
        [
         "Function",
         "each input has exactly one output",
         "the input $2$ has two outputs"
        ]
       ],
       "y": "A function is something you can rely on: the same input must always give the same result."
      },
      {
       "k": "Plotting those two points puts them on one vertical line."
      }
     ],
     "marks": 1
    },
    {
     "id": "u4-p1-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "What is the domain of $f(x) = \\sqrt{x - 5}$?",
     "opts": [
      {
       "t": "$x \\ge 5$",
       "fb": "The radicand must not be negative.",
       "ok": true
      },
      {
       "t": "All real numbers",
       "fb": "Negative radicands have no real square root.",
       "ok": false,
       "y": "Ignored the restriction of the root."
      },
      {
       "t": "$x > 5$",
       "fb": "$\\sqrt{0} = 0$ is allowed.",
       "ok": false,
       "y": "Left out the endpoint."
      },
      {
       "t": "$x \\ge -5$",
       "fb": "$x - 5 \\ge 0$ gives $x \\ge 5$.",
       "ok": false,
       "y": "Changed the sign of the $5$."
      }
     ],
     "sol": [
      {
       "p": "An even root limits the inputs, so require the inside to be zero or more."
      },
      {
       "w": "$x - 5 \\ge 0$, so $x \\ge 5$",
       "r": "Solve the condition on the radicand.",
       "rules": [
        [
         "Even root domain",
         "an even root needs $\\text{radicand} \\ge 0$",
         "the radicand is $x - 5$"
        ]
       ],
       "y": "No real number has a negative square or fourth power, so there is no real even root of a negative number."
      },
      {
       "f": "[[plot 0 15 -1 5 | grid | fn (x-5)^0.5 ; 5 15 | pt 5,0 nw (5, 0)]]",
       "c": "The graph starts at $x = 5$ and goes to the right."
      },
      {
       "k": "$x = 5$ gives $0$, but $x = 4$ would need $\\sqrt{-1}$."
      }
     ],
     "marks": 1
    },
    {
     "id": "u4-p1-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "What is the $y$-intercept of $f(x) = x^2 - 4x - 12$?",
     "opts": [
      {
       "t": "$(0, 6)$",
       "fb": "Put $x = 0$ into the whole expression.",
       "ok": false,
       "y": "Used a root as the height."
      },
      {
       "t": "$(-12, 0)$",
       "fb": "The $y$-intercept has $x = 0$.",
       "ok": false,
       "y": "Swapped the coordinates."
      },
      {
       "t": "$(6, 0)$",
       "fb": "That is an $x$-intercept.",
       "ok": false,
       "y": "Found a root instead."
      },
      {
       "t": "$(0, -12)$",
       "fb": "Set $x = 0$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "The $y$-axis is where the input is zero."
      },
      {
       "f": "[[plot -5 9 -18 14 | grid | fn x^2-4*x-12 | pt 0,-12 e (0, ?)]]",
       "c": "On the $y$-axis every point has $x = 0$."
      },
      {
       "w": "$f(0) = -12$",
       "r": "Substitute $x = 0$.",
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
       "k": "The factored form $(x - 6)(x + 2)$ at $0$ also gives $-12$."
      }
     ],
     "marks": 1
    },
    {
     "id": "u4-p1-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "The graph of $f$ is shown. On which interval is $f$ both negative and decreasing?\n\n[[plot -3 7 -10 7 | grid | fn x^2-4x-5 | pt -1,0 ne −1 | pt 5,0 nw 5 | pt 2,-9 s (2, −9)]]",
     "opts": [
      {
       "t": "$x < 2$",
       "fb": "Check where the curve is below the axis.",
       "ok": false,
       "y": "Gave where $f$ is decreasing and ignored negative."
      },
      {
       "t": "$-9 < x < 0$",
       "fb": "An interval for this is a set of $x$-values.",
       "ok": false,
       "y": "Read the interval from the $y$-axis."
      },
      {
       "t": "$-1 < x < 2$",
       "fb": "The curve is below the axis and going down there.",
       "ok": true
      },
      {
       "t": "$-1 < x < 5$",
       "fb": "Check which part of that interval is going down.",
       "ok": false,
       "y": "Gave where $f$ is negative and ignored decreasing."
      }
     ],
     "sol": [
      {
       "p": "Find the $x$-values for each property, then keep the overlap."
      },
      {
       "f": "[[plot -3 7 -10 7 | grid | fn x^2-4*x-5 | vd 2 | pt -1,0 ne −1 | pt 5,0 nw 5 | pt 2,-9 s (2, −9)]]",
       "c": "To the left of the dashed line the graph goes down. Below the axis $f$ is negative."
      },
      {
       "w": "Negative for $-1 < x < 5$; decreasing for $x < 2$",
       "r": "Read below the axis, then the falling side.",
       "rules": [
        [
         "Increasing and decreasing",
         "rises left to right: increasing. Falls: decreasing. Give intervals of $x$",
         "the turning point is at $x = 2$"
        ]
       ],
       "y": "The interval says for which inputs it happens, and the graph changes direction only at a turning point."
      },
      {
       "w": "$-1 < x < 2$",
       "r": "Keep the $x$-values that are in both."
      },
      {
       "k": "At $x = 0$ the value is $-5$ and at $x = 1$ it is $-8$: negative and falling."
      }
     ],
     "marks": 1
    },
    {
     "id": "u4-p1-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Read a relation",
     "stem": "A relation is $\\{(-2, 3), (0, 1), (1, 3), (4, -5)\\}$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "State its domain and range.",
       "sol": [
        {
         "p": "List the first coordinates, then the second ones, each once."
        },
        {
         "w": "Domain $\\{-2, 0, 1, 4\\}$",
         "r": "Collect the inputs.",
         "m": "A1",
         "rules": [
          [
           "Domain and range",
           "domain: all the inputs ($x$-values); range: all the outputs ($y$-values)",
           "first coordinates"
          ]
         ],
         "y": "The domain is read along the horizontal axis and the range along the vertical one."
        },
        {
         "w": "Range $\\{-5, 1, 3\\}$",
         "r": "Collect the outputs, writing $3$ only once.",
         "m": "A1",
         "rules": [
          [
           "Domain and range",
           "domain: all the inputs ($x$-values); range: all the outputs ($y$-values)",
           "second coordinates"
          ]
         ],
         "y": "The domain is read along the horizontal axis and the range along the vertical one."
        },
        {
         "k": "Four pairs give four inputs but only three different outputs."
        }
       ],
       "ans": "Domain $\\{-2, 0, 1, 4\\}$, range $\\{-5, 1, 3\\}$"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "Is this relation a function? Explain.",
       "sol": [
        {
         "p": "Check whether any input appears twice."
        },
        {
         "f": "[[map -2 0 1 4 | -5 1 3 | -2>3 0>1 1>3 4>-5 | Input ; Output]]",
         "c": "One arrow leaves each input."
        },
        {
         "w": "Yes, each input has exactly one output",
         "r": "State the reason.",
         "m": "R1",
         "rules": [
          [
           "Function",
           "each input has exactly one output",
           "no first coordinate repeats"
          ]
         ],
         "y": "A function is something you can rely on: the same input must always give the same result."
        },
        {
         "k": "The inputs $-2, 0, 1, 4$ are all different."
        }
       ],
       "ans": "Yes, it is a function"
      }
     ],
     "marks": 3
    },
    {
     "id": "u4-p1-f2",
     "type": "frq",
     "level": "On-level",
     "title": "A line on an interval",
     "stem": "Let $f(x) = 3x - 4$ for $-1 \\le x \\le 5$.",
     "hint": "sketch",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the range.",
       "sol": [
        {
         "p": "A line keeps rising or falling, so only the two ends need checking."
        },
        {
         "w": "$f(-1) = -7$ and $f(5) = 11$",
         "r": "Evaluate at both ends.",
         "m": "M1",
         "rules": [
          [
           "Function notation",
           "$f(a)$ is the output when the input is $a$",
           "$f(-1)$ and $f(5)$"
          ]
         ],
         "y": "The brackets name what goes into the rule."
        },
        {
         "f": "[[plot -3 7 -9 13 | seg -1,-7 5,11 cc | pt -1,-7 nw (−1, −7) | pt 5,11 nw (5, 11)]]",
         "c": ""
        },
        {
         "w": "$-7 \\le f(x) \\le 11$",
         "r": "Write the range.",
         "m": "A1",
         "rules": [
          [
           "Domain and range",
           "domain: all the inputs ($x$-values); range: all the outputs ($y$-values)",
           "the outputs run between the end values"
          ]
         ],
         "y": "The domain is read along the horizontal axis and the range along the vertical one."
        },
        {
         "k": "The slope $3$ times the $6$ units of the domain matches the rise from $-7$ to $11$."
        }
       ],
       "ans": "$-7 \\le f(x) \\le 11$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the intercepts of the graph.",
       "sol": [
        {
         "p": "Use zero for each coordinate in turn, and keep only points inside the domain."
        },
        {
         "w": "$f(0) = -4$",
         "r": "Find the $y$-intercept.",
         "m": "A1",
         "rules": [
          [
           "Intercepts",
           "on the $x$-axis $y = 0$, and on the $y$-axis $x = 0$",
           "$x = 0$"
          ]
         ],
         "y": "Every point on an axis has no distance from that axis."
        },
        {
         "w": "$3x - 4 = 0$, so $x = \\dfrac43$",
         "r": "Find the $x$-intercept, which lies in the domain.",
         "m": "A1",
         "rules": [
          [
           "Intercepts",
           "on the $x$-axis $y = 0$, and on the $y$-axis $x = 0$",
           "$y = 0$"
          ]
         ],
         "y": "Every point on an axis has no distance from that axis."
        },
        {
         "k": "Both $0$ and $\\tfrac43$ lie between $-1$ and $5$."
        }
       ],
       "ans": "$(0, -4)$ and $\\left(\\dfrac43, 0\\right)$"
      }
     ],
     "marks": 4
    },
    {
     "id": "u4-p1-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "A parabola's features",
     "stem": "Let $g(x) = x^2 - 2x - 8$.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find all the intercepts.",
       "sol": [
        {
         "p": "One intercept comes from $g(0)$; the others from factoring $g(x) = 0$."
        },
        {
         "w": "$g(0) = -8$",
         "r": "Substitute $x = 0$.",
         "m": "A1",
         "rules": [
          [
           "Intercepts",
           "on the $x$-axis $y = 0$, and on the $y$-axis $x = 0$",
           "on the $y$-axis"
          ]
         ],
         "y": "Every point on an axis has no distance from that axis."
        },
        {
         "w": "$(x - 4)(x + 2) = 0$",
         "r": "Find two numbers with product $-8$ and sum $-2$.",
         "m": "M1",
         "rules": [
          [
           "Factoring a trinomial",
           "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
           "product $-8$, sum $-2$"
          ]
         ],
         "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
        },
        {
         "w": "$x = 4$ or $x = -2$",
         "r": "Set each factor to zero.",
         "m": "A1",
         "rules": [
          [
           "Zero product property",
           "if $pq = 0$, then $p = 0$ or $q = 0$",
           "the factors"
          ]
         ],
         "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
        },
        {
         "k": "The roots add to $2$, which is $-\\tfrac{b}{a}$."
        }
       ],
       "ans": "$(0, -8)$, $(4, 0)$ and $(-2, 0)$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "State the domain and range.",
       "sol": [
        {
         "p": "A quadratic accepts every input, and its vertex limits the outputs."
        },
        {
         "w": "Domain: all real numbers",
         "r": "Note that no input is excluded.",
         "m": "A1",
         "rules": [
          [
           "Domain and range",
           "domain: all the inputs ($x$-values); range: all the outputs ($y$-values)",
           "no restriction on a polynomial"
          ]
         ],
         "y": "The domain is read along the horizontal axis and the range along the vertical one."
        },
        {
         "w": "Range: $g(x) \\ge -9$",
         "r": "The vertex at $x = 1$ is the lowest point.",
         "m": "A1",
         "rules": [
          [
           "Vertex of a parabola",
           "opens upward: the vertex is the lowest point; opens downward: the highest",
           "$g(1) = -9$"
          ]
         ],
         "y": "A parabola turns only once, and it turns at its vertex."
        },
        {
         "f": "[[plot -4 6 -11 6 | fn x^2-2x-8 | pt 1,-9 s (1, −9) | pt -2,0 ne −2 | pt 4,0 nw 4]]",
         "c": ""
        },
        {
         "k": "No value of $g$ is below $-9$: $g(x) = (x - 1)^2 - 9$."
        }
       ],
       "ans": "Domain: all real $x$; range $g(x) \\ge -9$"
      }
     ],
     "marks": 5
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 2,
   "title": "Evaluating and combining functions",
   "skills": "4.04, 4.05",
   "topic": "Functions",
   "uses": [
    1
   ],
   "goal": "Evaluate functions from rules, tables and graphs, and add or subtract them.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "u4-p2-m1",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "If $f(x) = x^2 - 3x$, what is $f(-2)$?",
     "opts": [
      {
       "t": "$-10$",
       "fb": "Both terms come out positive.",
       "ok": false,
       "y": "Made both terms negative."
      },
      {
       "t": "$10$",
       "fb": "$(-2)^2 - 3(-2) = 4 + 6$.",
       "ok": true
      },
      {
       "t": "$-2$",
       "fb": "$-3 \\times -2$ is positive.",
       "ok": false,
       "y": "Lost a negative sign when multiplying."
      },
      {
       "t": "$2$",
       "fb": "$(-2)^2 = 4$, not $-4$.",
       "ok": false,
       "y": "Squared without the brackets."
      }
     ],
     "sol": [
      {
       "p": "Put the input in brackets so that its sign travels with it."
      },
      {
       "w": "$f(-2) = (-2)^2 - 3(-2)$",
       "r": "Replace $x$ by $(-2)$.",
       "rules": [
        [
         "Function notation",
         "$f(a)$ is the output when the input is $a$",
         "the input is $-2$"
        ]
       ],
       "y": "The brackets name what goes into the rule."
      },
      {
       "f": "[[plot -4 6 -4 12 | grid | fn x^2-3*x | pt -2,10 e (−2, 10)]]",
       "c": ""
      },
      {
       "k": "Factoring, $f(x) = x(x - 3)$ gives $(-2)(-5) = 10$."
      }
     ],
     "marks": 1
    },
    {
     "id": "u4-p2-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "The table gives two functions.\n\n| $x$ ¦ $0$ ¦ $1$ ¦ $2$\n| $f(x)$ ¦ $4$ ¦ $3$ ¦ $7$\n| $g(x)$ ¦ $1$ ¦ $5$ ¦ $-2$\n\nWhat is $(f + g)(2)$?",
     "opts": [
      {
       "t": "$5$",
       "fb": "$7 + (-2)$.",
       "ok": true
      },
      {
       "t": "$9$",
       "fb": "The value of $g(2)$ is negative.",
       "ok": false,
       "y": "Added $2$ instead of $-2$."
      },
      {
       "t": "$14$",
       "fb": "The $+$ means the outputs are added.",
       "ok": false,
       "y": "Multiplied or doubled the outputs."
      },
      {
       "t": "$8$",
       "fb": "Use the column for $x = 2$.",
       "ok": false,
       "y": "Read the column of the wrong input."
      }
     ],
     "sol": [
      {
       "p": "Adding functions adds their outputs for the same input."
      },
      {
       "w": "$(f + g)(2) = f(2) + g(2)$",
       "r": "Read both values in the column $x = 2$.",
       "rules": [
        [
         "Adding functions",
         "$(f \\pm g)(x) = f(x) \\pm g(x)$",
         "the input is $2$"
        ]
       ],
       "y": "Both functions take the same input, and then their two outputs are added or subtracted."
      },
      {
       "k": "The other columns give $5$, $8$ and $5$, so this is one of those sums."
      }
     ],
     "marks": 1
    },
    {
     "id": "u4-p2-m3",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "If $f(x) = 2x + 1$ and $g(x) = 4 - x$, what is $(f - g)(x)$?",
     "opts": [
      {
       "t": "$3x - 3$",
       "fb": "Every term of $g$ is subtracted.",
       "ok": true
      },
      {
       "t": "$x - 3$",
       "fb": "$2x - (-x) = 3x$.",
       "ok": false,
       "y": "Added $x$ with the wrong sign."
      },
      {
       "t": "$3x + 5$",
       "fb": "The $4$ is subtracted.",
       "ok": false,
       "y": "Changed only the sign of $-x$."
      },
      {
       "t": "$x + 5$",
       "fb": "$-(-x) = +x$.",
       "ok": false,
       "y": "Subtracted only the first term of $g$."
      }
     ],
     "sol": [
      {
       "p": "Subtract the whole second rule, changing each of its signs."
      },
      {
       "w": "$(2x + 1) - (4 - x)$",
       "r": "Place $g$ in brackets."
      },
      {
       "w": "$3x - 3$",
       "r": "Remove the brackets and collect.",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "$-1$ multiplies both $4$ and $-x$"
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "k": "At $x = 1$, $f - g = 3 - 3 = 0$."
      }
     ],
     "marks": 1
    },
    {
     "id": "u4-p2-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Use a rule",
     "stem": "Let $f(x) = 7 - 2x$.",
     "parts": [
      {
       "label": "a",
       "marks": 1,
       "text": "Find $f(3)$.",
       "sol": [
        {
         "p": "Replace the letter with the number given."
        },
        {
         "w": "$f(3) = 7 - 6 = 1$",
         "r": "Substitute $x = 3$.",
         "m": "A1",
         "rules": [
          [
           "Function notation",
           "$f(a)$ is the output when the input is $a$",
           "input $3$"
          ]
         ],
         "y": "The brackets name what goes into the rule."
        },
        {
         "k": "From $f(0) = 7$, three steps of $-2$ lead to $1$."
        }
       ],
       "ans": "$1$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Solve $f(x) = 11$.",
       "sol": [
        {
         "p": "Now the output is known and the input is wanted."
        },
        {
         "f": "[[plot -5 6 -4 15 | fn 7-2*x | guide -2,0 -2,11 | guide 0,11 -2,11 | pt -2,11 ne (?, 11) | grid]]",
         "c": ""
        },
        {
         "w": "$7 - 2x = 11$",
         "r": "Set the rule equal to $11$.",
         "m": "M1",
         "rules": [
          [
           "Solution of an equation",
           "a value that makes both sides equal",
           "the input that makes the output $11$"
          ]
         ],
         "y": "Putting that value in turns the equation into a true statement, so substituting is the test."
        },
        {
         "w": "$x = -2$",
         "r": "Subtract $7$ and divide by $-2$.",
         "m": "A1"
        },
        {
         "k": "Putting $-2$ back into $-2x + 7$ returns $11$, so the input is right."
        }
       ],
       "ans": "$x = -2$"
      }
     ],
     "marks": 3
    },
    {
     "id": "u4-p2-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Subtract and solve",
     "stem": "Let $f(x) = 2x^2 + x - 4$ and $g(x) = 3x + 8$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find $(f - g)(x)$ in simplest form.",
       "sol": [
        {
         "p": "Subtract every term of $g$, then collect like terms."
        },
        {
         "w": "$2x^2 + x - 4 - (3x + 8)$",
         "r": "Write the difference with brackets.",
         "m": "M1",
         "rules": [
          [
           "Adding functions",
           "$(f \\pm g)(x) = f(x) \\pm g(x)$",
           "subtract $g$ from $f$"
          ]
         ],
         "y": "Both functions take the same input, and then their two outputs are added or subtracted."
        },
        {
         "w": "$2x^2 - 2x - 12$",
         "r": "Remove the brackets and collect.",
         "m": "A1",
         "rules": [
          [
           "Like terms",
           "$px^n + qx^n = (p + q)x^n$",
           "$x - 3x = -2x$ and $-4 - 8 = -12$"
          ]
         ],
         "y": "$2x^2 + 3x^2$ is two squares and three more squares, five squares in all."
        },
        {
         "k": "At $x = 0$, $f - g = -4 - 8 = -12$."
        }
       ],
       "ans": "$2x^2 - 2x - 12$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Solve $(f - g)(x) = 0$.",
       "sol": [
        {
         "p": "Divide out a common factor so that the quadratic is simpler to factor."
        },
        {
         "w": "$x^2 - x - 6 = 0$",
         "r": "Divide every term by $2$.",
         "m": "M1",
         "rules": [
          [
           "Scaling an equation",
           "multiplying both sides by the same nonzero number keeps the solutions",
           "dividing by $2$"
          ]
         ],
         "y": "A balance stays level when everything on both sides is scaled alike."
        },
        {
         "w": "$(x - 3)(x + 2) = 0$",
         "r": "Find two numbers with product $-6$ and sum $-1$.",
         "m": "A1",
         "rules": [
          [
           "Factoring a trinomial",
           "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
           "product $-6$, sum $-1$"
          ]
         ],
         "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
        },
        {
         "w": "$x = 3$ or $x = -2$",
         "r": "Set each factor to zero.",
         "m": "A1",
         "rules": [
          [
           "Zero product property",
           "if $pq = 0$, then $p = 0$ or $q = 0$",
           "the two factors"
          ]
         ],
         "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
        },
        {
         "f": "[[plot -5 6 -7 22 | grid | fn 2*x^2+x-4 | fd 3*x+8 | pt 3,17 w (3, 17) | pt -2,2 w (−2, 2)]]",
         "c": "$(f - g)(x) = 0$ where the graphs of $f$ and $g$ meet."
        },
        {
         "k": "Both functions agree at each of the two solutions: $17$ at one and $2$ at the other."
        }
       ],
       "ans": "$x = 3$ or $x = -2$"
      }
     ],
     "marks": 5
    },
    {
     "id": "u4-p2-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "A graph and a table",
     "stem": "The graph of $f$ is shown. The table gives values of $g$.\n\n[[plot -3 6 -3 7 | seg -2,0 2,4 cc | seg 2,4 5,1 cc | pt -2,0 nw (−2, 0) | pt 2,4 n (2, 4) | pt 5,1 ne (5, 1)]]\n\n| $x$ ¦ $0$ ¦ $2$ ¦ $4$\n| $g(x)$ ¦ $3$ ¦ $-1$ ¦ $6$",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find $(f + g)(2)$.",
       "sol": [
        {
         "p": "Read $f$ from the graph and $g$ from the table, at the same input."
        },
        {
         "f": "[[plot -3 6 -3 7 | seg -2,0 2,4 cc | seg 2,4 5,1 cc | guide 2,0 2,4 | guide 0,4 2,4 | pt 2,4 n (2, ?)]]",
         "c": ""
        },
        {
         "w": "$f(2) = 4$ and $g(2) = -1$",
         "r": "Read both values.",
         "m": "M1",
         "rules": [
          [
           "Function notation",
           "$f(a)$ is the output when the input is $a$",
           "input $2$"
          ]
         ],
         "y": "The brackets name what goes into the rule."
        },
        {
         "w": "$(f + g)(2) = 3$",
         "r": "Add them.",
         "m": "A1",
         "rules": [
          [
           "Adding functions",
           "$(f \\pm g)(x) = f(x) \\pm g(x)$",
           "$4 + (-1)$"
          ]
         ],
         "y": "Both functions take the same input, and then their two outputs are added or subtracted."
        },
        {
         "k": "The graph shows a peak of $4$, and $g$ takes $1$ away."
        }
       ],
       "ans": "$3$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find $(g - f)(4)$.",
       "sol": [
        {
         "p": "The second segment of the graph gives $f(4)$."
        },
        {
         "f": "[[plot -3 6 -3 7 | seg -2,0 2,4 cc | seg 2,4 5,1 cc | slope 2,4 5,1 | guide 4,0 4,2 | pt 4,2 w (4, ?)]]",
         "c": ""
        },
        {
         "w": "Slope of the second segment is $-1$, so $f(4) = 2$",
         "r": "Find the point of $f$ at $x = 4$.",
         "m": "M1",
         "rules": [
          [
           "Slope",
           "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
           "from $(2, 4)$ to $(5, 1)$"
          ]
         ],
         "y": "Slope is the change in $y$ for each step of $1$ in $x$, so share the total change in $y$ over the total change in $x$."
        },
        {
         "w": "$(g - f)(4) = 6 - 2 = 4$",
         "r": "Subtract.",
         "m": "A1",
         "rules": [
          [
           "Adding functions",
           "$(f \\pm g)(x) = f(x) \\pm g(x)$",
           "$g(4) - f(4)$"
          ]
         ],
         "y": "Both functions take the same input, and then their two outputs are added or subtracted."
        },
        {
         "k": "From $(5, 1)$, stepping back one unit raises the line by one, to $2$."
        }
       ],
       "ans": "$4$"
      }
     ],
     "marks": 4
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 3,
   "title": "Square root and cube root graphs",
   "skills": "4.06, 4.07",
   "topic": "Root functions and transformations",
   "uses": [
    1
   ],
   "goal": "Graph root functions and read their domain, range and starting point.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "u4-p3-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Where does the graph of $y = \\sqrt{x + 3} - 2$ start?",
     "opts": [
      {
       "t": "$(3, -2)$",
       "fb": "$x + 3 = 0$ gives $-3$.",
       "ok": false,
       "y": "Kept the sign inside the root."
      },
      {
       "t": "$(-2, -3)$",
       "fb": "The first coordinate comes from inside the root.",
       "ok": false,
       "y": "Swapped the two coordinates."
      },
      {
       "t": "$(-3, -2)$",
       "fb": "The root is zero when $x = -3$.",
       "ok": true
      },
      {
       "t": "$(-3, 2)$",
       "fb": "The number after the root is $-2$.",
       "ok": false,
       "y": "Changed the sign of the vertical shift."
      }
     ],
     "sol": [
      {
       "p": "A square root graph begins where its radicand is zero."
      },
      {
       "w": "$x = -3$, $y = -2$",
       "r": "Set the radicand to zero.",
       "rules": [
        [
         "Square root graph",
         "$y = a\\sqrt{x - h} + k$ starts at $(h, k)$",
         "$h = -3$, $k = -2$"
        ]
       ],
       "y": "The root is smallest, $0$, when $x = h$, and there the value of $y$ is $k$."
      },
      {
       "f": "[[plot -5 8 -4 3 | grid | fn (x+3)^0.5-2 ; -3 8 | pt -3,-2 s (−3, −2)]]",
       "c": ""
      },
      {
       "k": "At $x = -3$ the value is $\\sqrt{0} - 2 = -2$."
      }
     ],
     "marks": 1
    },
    {
     "id": "u4-p3-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "What is the domain of $y = \\sqrt[3]{x}$?",
     "opts": [
      {
       "t": "$x \\le 0$",
       "fb": "Positive inputs work as well.",
       "ok": false,
       "y": "Kept only one half."
      },
      {
       "t": "$x \\ge 0$",
       "fb": "$(-2)^3 = -8$, so $\\sqrt[3]{-8} = -2$.",
       "ok": false,
       "y": "Applied the square root rule to a cube root."
      },
      {
       "t": "All real numbers",
       "fb": "Negative numbers have real cube roots.",
       "ok": true
      },
      {
       "t": "$x > 0$",
       "fb": "$\\sqrt[3]{0} = 0$ too.",
       "ok": false,
       "y": "Left out zero and the negatives."
      }
     ],
     "sol": [
      {
       "p": "Ask whether a negative number can be cubed."
      },
      {
       "w": "$\\sqrt[3]{-8} = -2$",
       "r": "Test a negative input.",
       "rules": [
        [
         "Meaning of an nth root",
         "$\\sqrt[n]{a} = b$ when $b^n = a$, with $b \\ge 0$ if $n$ is even",
         "$(-2)^3 = -8$"
        ]
       ],
       "y": "A root undoes a power. Since $2^3 = 8$, the cube root of $8$ is $2$."
      },
      {
       "f": "[[plot -10 10 -4 4 | grid | fn cbrt(x) | pt -8,-2 s (−8, −2) | pt 8,2 n (8, 2)]]",
       "c": "The graph goes on for ever on both sides."
      },
      {
       "k": "The graph extends to the left and right without stopping."
      }
     ],
     "marks": 1
    },
    {
     "id": "u4-p3-m3",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "Which equation does this graph show?\n\n[[plot -1 10 -3 5 | root 2,1,-1 | pt 1,-1 sw (1, −1) | pt 5,3 nw (5, 3)]]",
     "opts": [
      {
       "t": "$y = \\sqrt{x - 1} - 1$",
       "fb": "At $x = 5$ that gives $1$, not $3$.",
       "ok": false,
       "y": "Left out the stretch factor."
      },
      {
       "t": "$y = 2\\sqrt{x - 1} - 1$",
       "fb": "It starts at $(1, -1)$ and rises $4$ over the next $4$ units.",
       "ok": true
      },
      {
       "t": "$y = 2\\sqrt{x + 1} - 1$",
       "fb": "The graph begins at $x = 1$.",
       "ok": false,
       "y": "Read the start on the wrong side of the axis."
      },
      {
       "t": "$y = 2\\sqrt{x - 1} + 1$",
       "fb": "The starting point is below the $x$-axis.",
       "ok": false,
       "y": "Changed the sign of the shift."
      }
     ],
     "sol": [
      {
       "p": "Use the start to fix the shifts and a second point to fix the stretch."
      },
      {
       "w": "Start $(1, -1)$, then $3 = a\\sqrt{5 - 1} - 1$",
       "r": "Let $a$ be the stretch factor and use $(5, 3)$.",
       "rules": [
        [
         "Square root graph",
         "$y = a\\sqrt{x - h} + k$ starts at $(h, k)$",
         "$h = 1$, $k = -1$"
        ]
       ],
       "y": "The root is smallest, $0$, when $x = h$, and there the value of $y$ is $k$."
      },
      {
       "f": "[[plot -1 10 -3 5 | root 2,1,-1 | name 6,0.5 y = a √(x − 1) − 1]]",
       "c": ""
      },
      {
       "w": "$a = 2$",
       "r": "Solve $4 = 2a$."
      },
      {
       "k": "At $x = 10$ the rule gives $5$, on the same curve."
      }
     ],
     "marks": 1
    },
    {
     "id": "u4-p3-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Table and graph",
     "stem": "Consider $y = \\sqrt{x} + 2$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Complete the values for $x = 0, 1, 4, 9$ and sketch the graph.",
       "sol": [
        {
         "p": "Choose inputs whose square roots are whole numbers."
        },
        {
         "w": "$y = 2, 3, 4, 5$",
         "r": "Take each square root and add $2$.",
         "m": "A1",
         "rules": [
          [
           "Meaning of an nth root",
           "$\\sqrt[n]{a} = b$ when $b^n = a$, with $b \\ge 0$ if $n$ is even",
           "$\\sqrt4 = 2$, $\\sqrt9 = 3$"
          ]
         ],
         "y": "A root undoes a power. Since $2^3 = 8$, the cube root of $8$ is $2$."
        },
        {
         "w": "[[plot -1 11 -1 7 | root 1,0,2 | pt 0,2 nw (0, 2) | pt 1,3 n (1, 3) | pt 4,4 n (4, 4) | pt 9,5 n (9, 5)]]",
         "r": "Join the points with a curve from $(0, 2)$.",
         "m": "A1"
        },
        {
         "k": "The curve rises ever more slowly, as root graphs do."
        }
       ],
       "ans": "Points $(0, 2)$, $(1, 3)$, $(4, 4)$, $(9, 5)$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "State the domain and range.",
       "sol": [
        {
         "p": "The root restricts the inputs and sets the lowest output."
        },
        {
         "w": "Domain $x \\ge 0$",
         "r": "The radicand may not be negative.",
         "m": "A1",
         "rules": [
          [
           "Even root domain",
           "an even root needs $\\text{radicand} \\ge 0$",
           "$x \\ge 0$"
          ]
         ],
         "y": "No real number has a negative square or fourth power, so there is no real even root of a negative number."
        },
        {
         "w": "Range $y \\ge 2$",
         "r": "The smallest root is $0$.",
         "m": "A1",
         "rules": [
          [
           "Square root graph",
           "$y = a\\sqrt{x - h} + k$ starts at $(h, k)$",
           "starts at $(0, 2)$"
          ]
         ],
         "y": "The root is smallest, $0$, when $x = h$, and there the value of $y$ is $k$."
        },
        {
         "k": "No point of the graph is to the left of $x = 0$."
        }
       ],
       "ans": "$x \\ge 0$, $y \\ge 2$"
      }
     ],
     "marks": 4
    },
    {
     "id": "u4-p3-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Features of a root function",
     "stem": "Let $f(x) = \\sqrt{3x + 12} - 5$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "State the domain.",
       "sol": [
        {
         "p": "Require the expression under the root to be zero or more."
        },
        {
         "w": "$3x + 12 \\ge 0$",
         "r": "Set up the condition.",
         "m": "M1",
         "rules": [
          [
           "Even root domain",
           "an even root needs $\\text{radicand} \\ge 0$",
           "the radicand is $3x + 12$"
          ]
         ],
         "y": "No real number has a negative square or fourth power, so there is no real even root of a negative number."
        },
        {
         "w": "$x \\ge -4$",
         "r": "Subtract $12$ and divide by $3$.",
         "m": "A1",
         "rules": [
          [
           "Multiplying by a positive number",
           "if $a < b$ and $c > 0$, then $ac < bc$, and the same for dividing",
           "dividing by $3$"
          ]
         ],
         "y": "A positive factor stretches the number line without turning it, so the order stays."
        },
        {
         "k": "At $x = -4$ the radicand is exactly $0$."
        }
       ],
       "ans": "$x \\ge -4$"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "State the range.",
       "sol": [
        {
         "p": "The root is smallest at its start and grows from there."
        },
        {
         "f": "[[plot -6 16 -7 4 | grid | fn (3*x+12)^0.5-5 ; -4 16 | pt -4,-5 s (−4, −5) | ha -5]]",
         "c": "The graph starts at the dashed line and goes up."
        },
        {
         "w": "$f(x) \\ge -5$",
         "r": "The square root is at least $0$.",
         "m": "A1",
         "rules": [
          [
           "Square root graph",
           "$y = a\\sqrt{x - h} + k$ starts at $(h, k)$",
           "the lowest value is $-5$"
          ]
         ],
         "y": "The root is smallest, $0$, when $x = h$, and there the value of $y$ is $k$."
        },
        {
         "k": "$f(-4) = -5$ and $f(8) = 1$ is higher."
        }
       ],
       "ans": "$f(x) \\ge -5$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Find the $x$-intercept.",
       "sol": [
        {
         "p": "Set the function to zero and isolate the root before squaring."
        },
        {
         "f": "[[plot -6 16 -7 4 | grid | fn (3*x+12)^0.5-5 ; -4 16 | pt -4,-5 s (−4, −5) | pt 4.333,0 nw (?, 0)]]",
         "c": ""
        },
        {
         "w": "$\\sqrt{3x + 12} = 5$, so $3x + 12 = 25$",
         "r": "Add $5$ and square both sides.",
         "m": "M1",
         "rules": [
          [
           "Squaring both sides",
           "$A = B$ leads to $A^2 = B^2$, but not the other way round",
           "both sides are positive"
          ]
         ],
         "y": "Opposite numbers have the same square, so squaring can let in answers that the first equation rejects. Check them."
        },
        {
         "w": "$x = \\dfrac{13}{3}$",
         "r": "Subtract $12$ and divide by $3$.",
         "m": "A1"
        },
        {
         "k": "The solved $x$-value makes the square root $5$, which the $-5$ cancels."
        }
       ],
       "ans": "$\\left(\\dfrac{13}{3}, 0\\right)$"
      }
     ],
     "marks": 5
    },
    {
     "id": "u4-p3-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "A cube root",
     "stem": "Let $g(x) = \\sqrt[3]{x - 1} + 2$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find $g(9)$ and $g(-7)$.",
       "sol": [
        {
         "p": "Each input makes the radicand a perfect cube."
        },
        {
         "w": "$g(9) = \\sqrt[3]{8} + 2 = 4$",
         "r": "Substitute $x = 9$.",
         "m": "A1",
         "rules": [
          [
           "Meaning of an nth root",
           "$\\sqrt[n]{a} = b$ when $b^n = a$, with $b \\ge 0$ if $n$ is even",
           "$2^3 = 8$"
          ]
         ],
         "y": "A root undoes a power. Since $2^3 = 8$, the cube root of $8$ is $2$."
        },
        {
         "w": "$g(-7) = \\sqrt[3]{-8} + 2 = 0$",
         "r": "Substitute $x = -7$.",
         "m": "A1",
         "rules": [
          [
           "Meaning of an nth root",
           "$\\sqrt[n]{a} = b$ when $b^n = a$, with $b \\ge 0$ if $n$ is even",
           "$(-2)^3 = -8$"
          ]
         ],
         "y": "A root undoes a power. Since $2^3 = 8$, the cube root of $8$ is $2$."
        },
        {
         "k": "The two inputs are equally far from $1$, and the outputs equally far from $2$."
        }
       ],
       "ans": "$g(9) = 4$, $g(-7) = 0$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Find the intercepts and sketch the graph.",
       "sol": [
        {
         "p": "One intercept is already found; the other comes from $x = 0$."
        },
        {
         "w": "$x$-intercept $(-7, 0)$",
         "r": "Use the value found above, where the output is $0$.",
         "m": "A1",
         "rules": [
          [
           "Intercepts",
           "on the $x$-axis $y = 0$, and on the $y$-axis $x = 0$",
           "$y = 0$"
          ]
         ],
         "y": "Every point on an axis has no distance from that axis."
        },
        {
         "w": "$g(0) = \\sqrt[3]{-1} + 2 = 1$",
         "r": "Substitute $x = 0$.",
         "m": "A1",
         "rules": [
          [
           "Meaning of an nth root",
           "$\\sqrt[n]{a} = b$ when $b^n = a$, with $b \\ge 0$ if $n$ is even",
           "$(-1)^3 = -1$"
          ]
         ],
         "y": "A root undoes a power. Since $2^3 = 8$, the cube root of $8$ is $2$."
        },
        {
         "w": "[[plot -10 12 -2 6 | root 1,1,2,3 | pt -7,0 nw (−7, 0) | pt 0,1 nw (0, 1) | pt 1,2 se (1, 2) | pt 9,4 n (9, 4)]]",
         "r": "Draw the curve through the points, with its center at $(1, 2)$.",
         "m": "A1"
        },
        {
         "k": "The center point is $x = 1$, where the root is $0$."
        }
       ],
       "ans": "$(-7, 0)$ and $(0, 1)$"
      }
     ],
     "marks": 5
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 4,
   "title": "Transformations of functions",
   "skills": "4.08, 4.09",
   "topic": "Root functions and transformations",
   "uses": [
    3
   ],
   "goal": "Write and graph the changes that move, stretch and reflect a graph.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "u4-p4-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "The graph of $y = f(x - 3) + 2$ is the graph of $y = f(x)$ moved how?",
     "opts": [
      {
       "t": "Right $2$ and up $3$",
       "fb": "The numbers belong to different directions.",
       "ok": false,
       "y": "Swapped the two shifts."
      },
      {
       "t": "Right $3$ and up $2$",
       "fb": "Changes inside act oppositely; changes outside act directly.",
       "ok": true
      },
      {
       "t": "Right $3$ and down $2$",
       "fb": "The $+2$ raises the graph.",
       "ok": false,
       "y": "Moved the graph down."
      },
      {
       "t": "Left $3$ and up $2$",
       "fb": "$x - 3$ moves right.",
       "ok": false,
       "y": "Read the minus inside as a move left."
      }
     ],
     "sol": [
      {
       "p": "Look separately at what is inside $f$ and what is outside."
      },
      {
       "w": "Inside $x - 3$: right $3$; outside $+2$: up $2$",
       "r": "Read each change.",
       "rules": [
        [
         "Shifting a graph",
         "$f(x) + k$ moves it up $k$, and $f(x - h)$ moves it right $h$",
         "$h = 3$, $k = 2$"
        ]
       ],
       "y": "Adding outside changes each output; taking from $x$ makes the same output happen later."
      },
      {
       "f": "[[plot -5 8 -2 9 | grid | fd x^2/2 | fn (x-3)^2/2+2 | guide 0,0 3,0 | guide 3,0 3,2 | tag 1.5,0 s 3 | tag 3,1 e 2]]",
       "c": "An example with $f(x) = \\dfrac12x^2$. The dashed graph moves right $3$ and up $2$."
      },
      {
       "k": "The point where $x - 3 = 0$, $x = 3$, now plays the old part of $x = 0$."
      }
     ],
     "marks": 1
    },
    {
     "id": "u4-p4-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "Which describes the graph of $y = f(2x)$?",
     "opts": [
      {
       "t": "Moved right by $2$",
       "fb": "A factor multiplies, it does not add.",
       "ok": false,
       "y": "Confused multiplying with shifting."
      },
      {
       "t": "Stretched horizontally by a factor of $2$",
       "fb": "The factor inside works the opposite way.",
       "ok": false,
       "y": "Took the number inside as the stretch factor."
      },
      {
       "t": "Stretched vertically by $2$",
       "fb": "The $2$ is inside the brackets.",
       "ok": false,
       "y": "Treated an inside factor as outside."
      },
      {
       "t": "Compressed horizontally by a factor of $\\dfrac12$",
       "fb": "Every $x$-value is halved.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Find which $x$ now produces each old output."
      },
      {
       "w": "$f(2x)$ at $x = 1$ uses the old input $2$",
       "r": "Compare inputs.",
       "rules": [
        [
         "Transformations",
         "$y = a\\,f(b(x - h)) + k$",
         "$b = 2$"
        ]
       ],
       "y": "Changes outside $f$ act on the outputs. Changes inside act on the inputs, so they move the graph sideways and in the opposite sense."
      },
      {
       "f": "[[plot -1 8 -1 6 | grid | seg 0,0 2,4 cc | seg 2,4 6,0 cc | seg 0,0 1,4 cc | seg 1,4 3,0 cc | tag 4.2,2.2 e y = f(x) | tag 1,4 n y = f(2x) | guide 1,4 2,4]]",
       "c": "An example. Each point is now half as far from the $y$-axis."
      },
      {
       "k": "If $(4, 7)$ is on $f$, then $(2, 7)$ is on $f(2x)$."
      }
     ],
     "marks": 1
    },
    {
     "id": "u4-p4-m3",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "The point $(4, 1)$ lies on $y = f(x)$. Which point lies on $y = -2f(x) + 5$?",
     "opts": [
      {
       "t": "$(4, 7)$",
       "fb": "The factor is $-2$, not $2$.",
       "ok": false,
       "y": "Ignored the reflection."
      },
      {
       "t": "$(4, -7)$",
       "fb": "The $5$ is added after the multiplication.",
       "ok": false,
       "y": "Added $5$ before multiplying by $-2$."
      },
      {
       "t": "$(4, 3)$",
       "fb": "The output becomes $-2(1) + 5$.",
       "ok": true
      },
      {
       "t": "$(-8, 5)$",
       "fb": "The changes are outside, so $x$ stays.",
       "ok": false,
       "y": "Applied the outside changes to $x$."
      }
     ],
     "sol": [
      {
       "p": "Changes outside $f$ act only on the output."
      },
      {
       "f": "[[plot -1 8 -4 5 | grid | pt 4,1 e (4, 1) | pt 4,-2 e (4, −2) | pt 4,3 e (4, ?) | guide 4,1 4,-2]]",
       "c": "First $\\times (-2)$: from $1$ to $-2$. Then $+ 5$: up to the new point."
      },
      {
       "w": "$-2(1) + 5 = 3$",
       "r": "Apply the factor, then the shift.",
       "rules": [
        [
         "Transformations",
         "$y = a\\,f(b(x - h)) + k$",
         "$a = -2$, $k = 5$"
        ]
       ],
       "y": "Changes outside $f$ act on the outputs. Changes inside act on the inputs, so they move the graph sideways and in the opposite sense."
      },
      {
       "k": "The new graph reflects, stretches, then lifts, so height $1$ becomes $-2$, then $3$."
      }
     ],
     "marks": 1
    },
    {
     "id": "u4-p4-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Reflect and move",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "The graph of $y = \\sqrt{x}$ is reflected in the $x$-axis and then moved $4$ units up. Write its equation.",
       "sol": [
        {
         "p": "Do the reflection first, then add the shift."
        },
        {
         "w": "$y = -\\sqrt{x}$",
         "r": "Reflect by changing the sign of the output.",
         "m": "M1",
         "rules": [
          [
           "Reflection in the x-axis",
           "$y = -f(x)$",
           "$f(x) = \\sqrt x$"
          ]
         ],
         "y": "Each point $(x, y)$ moves to $(x, -y)$, the same distance on the other side of the axis."
        },
        {
         "w": "$y = -\\sqrt{x} + 4$",
         "r": "Raise the graph by $4$.",
         "m": "A1",
         "rules": [
          [
           "Shifting a graph",
           "$f(x) + k$ moves it up $k$, and $f(x - h)$ moves it right $h$",
           "$k = 4$"
          ]
         ],
         "y": "Adding outside changes each output; taking from $x$ makes the same output happen later."
        },
        {
         "f": "[[plot -1 17 -1 6 | fd sqrt(x) ; 0 16 | fn -sqrt(x)+4 ; 0 16 | pt 0,4 nw (0, 4)]]",
         "c": "The original graph is dashed."
        },
        {
         "k": "At $x = 4$ the new height is $-2 + 4 = 2$."
        }
       ],
       "ans": "$y = -\\sqrt{x} + 4$"
      }
     ],
     "marks": 2
    },
    {
     "id": "u4-p4-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Describe the changes",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Describe the transformations that turn the graph of $y = |x|$ into the graph of $y = -\\dfrac12|x + 6| + 3$.",
       "sol": [
        {
         "p": "Read the coefficient, the number inside and the number outside, in that order."
        },
        {
         "w": "Reflected in the $x$-axis and compressed vertically by $\\dfrac12$",
         "r": "Read the coefficient $-\\tfrac12$.",
         "m": "A1",
         "rules": [
          [
           "Stretching a graph",
           "$y = a\\,f(x)$: $|a| > 1$ stretches it, $0 < |a| < 1$ flattens it",
           "$a = -\\tfrac12$"
          ]
         ],
         "y": "Every height is multiplied by $a$ while the inputs stay where they are."
        },
        {
         "w": "Moved $6$ units left",
         "r": "Read the inside: $x + 6 = x - (-6)$.",
         "m": "A1",
         "rules": [
          [
           "Shifting a graph",
           "$f(x) + k$ moves it up $k$, and $f(x - h)$ moves it right $h$",
           "$h = -6$"
          ]
         ],
         "y": "Adding outside changes each output; taking from $x$ makes the same output happen later."
        },
        {
         "w": "Moved $3$ units up",
         "r": "Read the outside.",
         "m": "A1",
         "rules": [
          [
           "Shifting a graph",
           "$f(x) + k$ moves it up $k$, and $f(x - h)$ moves it right $h$",
           "$k = 3$"
          ]
         ],
         "y": "Adding outside changes each output; taking from $x$ makes the same output happen later."
        },
        {
         "f": "[[plot -13 7 -4 8 | grid | fd (x^2)^0.5 | abs -0.5,-6,3 | pt -6,3 n (−6, 3) | pt 0,0 se (0, 0)]]",
         "c": "The dashed V of $y = |x|$ is turned over, made flatter and moved."
        },
        {
         "k": "The vertex moves from $(0, 0)$ to $(-6, 3)$."
        }
       ],
       "ans": "Reflect, compress by $\\dfrac12$, left $6$, up $3$"
      }
     ],
     "marks": 3
    },
    {
     "id": "u4-p4-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Stretch and reflect",
     "stem": "The graph of $y = \\sqrt{x}$ is stretched horizontally by a factor of $4$, reflected in the $x$-axis, then moved $1$ unit left and $6$ units up. The result is $y = g(x)$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Write $g(x)$.",
       "sol": [
        {
         "p": "A horizontal stretch divides the input, and shifts come last."
        },
        {
         "w": "Stretched and reflected: $y = -\\sqrt{\\dfrac{x}{4}}$",
         "r": "Divide the input by $4$ and negate.",
         "m": "M1",
         "rules": [
          [
           "Transformations",
           "$y = a\\,f(b(x - h)) + k$",
           "$b = \\tfrac14$, $a = -1$"
          ]
         ],
         "y": "Changes outside $f$ act on the outputs. Changes inside act on the inputs, so they move the graph sideways and in the opposite sense."
        },
        {
         "w": "$g(x) = -\\sqrt{\\dfrac{x + 1}{4}} + 6$",
         "r": "Replace $x$ by $x + 1$ and add $6$.",
         "m": "A1",
         "rules": [
          [
           "Shifting a graph",
           "$f(x) + k$ moves it up $k$, and $f(x - h)$ moves it right $h$",
           "$h = -1$, $k = 6$"
          ]
         ],
         "y": "Adding outside changes each output; taking from $x$ makes the same output happen later."
        },
        {
         "f": "[[plot -3 40 -1 8 | grid | fd x^0.5 ; 0 40 | fn 6-((x+1)/4)^0.5 ; -1 40 | pt -1,6 n (−1, 6)]]",
         "c": "The dashed graph is $y = \\sqrt x$ and the solid graph is $y = g(x)$."
        },
        {
         "k": "At $x = -1$ the value is $6$, the new starting point."
        }
       ],
       "ans": "$g(x) = -\\sqrt{\\dfrac{x + 1}{4}} + 6$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "The point $(9, 3)$ lies on $y = \\sqrt{x}$. Find its image on the graph of $g$.",
       "sol": [
        {
         "p": "Follow the point through the changes in order."
        },
        {
         "w": "$x$: $9 \\times 4 - 1 = 35$",
         "r": "Stretch the input and shift it left.",
         "m": "M1",
         "rules": [
          [
           "Transformations",
           "$y = a\\,f(b(x - h)) + k$",
           "horizontal changes act on $x$"
          ]
         ],
         "y": "Changes outside $f$ act on the outputs. Changes inside act on the inputs, so they move the graph sideways and in the opposite sense."
        },
        {
         "w": "Image $(35, 3)$, since $y = -3 + 6$",
         "r": "Reflect the output and add $6$.",
         "m": "A1"
        },
        {
         "k": "The image point fits the new rule: at $x = 35$ the root is $3$, and $-3 + 6 = 3$."
        }
       ],
       "ans": "$(35, 3)$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "State the domain and range of $g$.",
       "sol": [
        {
         "p": "The start of the graph limits both the inputs and the outputs."
        },
        {
         "w": "$x \\ge -1$",
         "r": "The radicand must be at least $0$.",
         "m": "A1",
         "rules": [
          [
           "Even root domain",
           "an even root needs $\\text{radicand} \\ge 0$",
           "$\\tfrac{x + 1}{4} \\ge 0$"
          ]
         ],
         "y": "No real number has a negative square or fourth power, so there is no real even root of a negative number."
        },
        {
         "w": "$g(x) \\le 6$",
         "r": "The negative root can only lower the value.",
         "m": "A1",
         "rules": [
          [
           "Square root graph",
           "$y = a\\sqrt{x - h} + k$ starts at $(h, k)$",
           "reflected, so $6$ is the greatest value"
          ]
         ],
         "y": "The root is smallest, $0$, when $x = h$, and there the value of $y$ is $k$."
        },
        {
         "k": "$g(3) = 5$, below $6$."
        }
       ],
       "ans": "$x \\ge -1$, $g(x) \\le 6$"
      }
     ],
     "marks": 6
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 5,
   "title": "Exponential functions and their parameters",
   "skills": "4.10, 4.11",
   "topic": "Exponential functions",
   "uses": [
    "u2.14"
   ],
   "goal": "Write an exponential function from a graph, a situation or a few facts about it.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "u4-p5-m1",
     "type": "mcq",
     "kind": "Definition",
     "stem": "Which situation is modeled by $y = 500(1.08)^x$?",
     "opts": [
      {
       "t": "A balance of $500$ that falls by $8\\%$ each year",
       "fb": "A fall needs a multiplier below $1$.",
       "ok": false,
       "y": "Ignored that $1.08$ is above $1$."
      },
      {
       "t": "A balance of $500$ that grows by $108\\%$ each year",
       "fb": "A $108\\%$ increase would multiply by $2.08$.",
       "ok": false,
       "y": "Read the multiplier as the rate."
      },
      {
       "t": "A balance that grows by $500$ each year",
       "fb": "Adding the same amount makes a line.",
       "ok": false,
       "y": "Described linear growth."
      },
      {
       "t": "A balance of $500$ that grows by $8\\%$ each year",
       "fb": "The multiplier $1.08$ means $8\\%$ is added.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Identify the starting value and what each step multiplies by."
      },
      {
       "w": "Start $500$, multiplier $1.08 = 1 + 0.08$",
       "r": "Split the multiplier.",
       "rules": [
        [
         "Exponential growth",
         "$y = a(1 + r)^t$, where $r$ is the rate as a decimal",
         "$a = 500$, $r = 0.08$"
        ]
       ],
       "y": "Keeping $100\\%$ and adding the rate multiplies the amount by $1 + r$ in every period."
      },
      {
       "k": "After one year the value is $540$, which is $40$ more, $8\\%$ of $500$."
      }
     ],
     "marks": 1
    },
    {
     "id": "u4-p5-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "An exponential graph passes through $(0, 3)$ and $(1, 12)$. Which function is it?",
     "opts": [
      {
       "t": "$y = 4 \\cdot 3^x$",
       "fb": "At $x = 0$ this gives $4$.",
       "ok": false,
       "y": "Swapped the starting value and the multiplier."
      },
      {
       "t": "$y = 3 \\cdot 4^x$",
       "fb": "The value at $0$ is $3$ and each step multiplies by $4$.",
       "ok": true
      },
      {
       "t": "$y = 3 + 9x$",
       "fb": "That is a line, not an exponential.",
       "ok": false,
       "y": "Added the difference each step."
      },
      {
       "t": "$y = 3 \\cdot 9^x$",
       "fb": "$12 \\div 3 = 4$.",
       "ok": false,
       "y": "Subtracted instead of dividing to find the factor."
      }
     ],
     "sol": [
      {
       "p": "The point at $x = 0$ gives the start, and the ratio of the two values gives the base."
      },
      {
       "f": "[[plot -2 3 -2 18 | grid | fn 3*4^x | pt 0,3 nw (0, 3) | pt 1,12 w (1, 12) | tag 0.9,6 e × b]]",
       "c": "Let $b$ be the multiplier for one step to the right."
      },
      {
       "w": "$b = \\dfrac{12}{3} = 4$",
       "r": "Divide the next value by the first.",
       "rules": [
        [
         "Exponential function",
         "$y = ab^x$, where $a$ is the value at $x = 0$ and $b$ is the multiplier",
         "$a = 3$"
        ]
       ],
       "y": "Each step of $1$ in $x$ multiplies $y$ by $b$ once more, and $b^0 = 1$ leaves $a$ at the start."
      },
      {
       "k": "Putting $x = 1$ into the function returns $12$."
      }
     ],
     "marks": 1
    },
    {
     "id": "u4-p5-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "Which function shows exponential decay?",
     "opts": [
      {
       "t": "$y = 7(0.6)^x$",
       "fb": "The base is between $0$ and $1$.",
       "ok": true
      },
      {
       "t": "$y = 7(1.6)^x$",
       "fb": "A base above $1$ grows.",
       "ok": false,
       "y": "Thought any decimal means decay."
      },
      {
       "t": "$y = 7 - 0.6x$",
       "fb": "This falls by the same amount, so it is linear.",
       "ok": false,
       "y": "Mistook a falling line for decay."
      },
      {
       "t": "$y = 0.6(7)^x$",
       "fb": "The base is $7$, so it grows.",
       "ok": false,
       "y": "Looked at the coefficient instead of the base."
      }
     ],
     "sol": [
      {
       "p": "Decay depends only on the number that is raised to the power."
      },
      {
       "f": "[[plot -3 6 -1 6 | grid | fn 2*0.6^x | fd 2*1.3^x | tag 3,1 n base 0.6 | tag 2.6,5 w base > 1]]",
       "c": "A base between $0$ and $1$ makes the graph fall."
      },
      {
       "w": "Base $0.6$ satisfies $0 < 0.6 < 1$",
       "r": "Inspect the base.",
       "rules": [
        [
         "Exponential decay",
         "$y = a(1 - r)^t$, where $r$ is the rate as a decimal",
         "$1 - r = 0.6$"
        ]
       ],
       "y": "Losing the fraction $r$ leaves $1 - r$ of the amount after each period."
      },
      {
       "k": "The values $7$, $4.2$, $2.52$ get smaller."
      }
     ],
     "marks": 1
    },
    {
     "id": "u4-p5-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Two points",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "The graph of $y = ab^x$ passes through $(0, 5)$ and $(3, 40)$. Find $a$ and $b$.",
       "sol": [
        {
         "p": "The point on the $y$-axis gives $a$ straight away."
        },
        {
         "f": "[[plot -2 4 -5 50 | grid | fn 5*2^x | pt 0,5 nw (0, 5) | pt 3,40 w (3, 40)]]",
         "c": "From $x = 0$ to $x = 3$ there are three equal multiplications by $b$."
        },
        {
         "w": "$5 = ab^0$, so $a = 5$",
         "r": "Use $(0, 5)$.",
         "m": "A1",
         "rules": [
          [
           "Zero exponent",
           "$a^0 = 1$ when $a \\ne 0$",
           "$b^0 = 1$"
          ]
         ],
         "y": "$\\dfrac{a^3}{a^3}$ is $1$, and the quotient rule writes it as $a^{3-3} = a^0$."
        },
        {
         "w": "$40 = 5b^3$, so $b^3 = 8$",
         "r": "Use $(3, 40)$ and divide by $5$.",
         "m": "M1",
         "rules": [
          [
           "Point on a line",
           "a point is on a line when its coordinates make the equation true",
           "$(3, 40)$ lies on the curve"
          ]
         ],
         "y": "The line is the picture of every pair $(x, y)$ that satisfies the equation."
        },
        {
         "w": "$b = 2$",
         "r": "Take the cube root.",
         "m": "A1"
        },
        {
         "k": "Doubling $5$ three times gives $10$, $20$, $40$, matching the model."
        }
       ],
       "ans": "$a = 5$, $b = 2$"
      }
     ],
     "marks": 3
    },
    {
     "id": "u4-p5-f2",
     "type": "frq",
     "level": "On-level",
     "title": "No starting value",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "The points $(2, 18)$ and $(5, 486)$ lie on $y = ab^x$. Find $a$ and $b$.",
       "sol": [
        {
         "p": "Dividing the two equations removes $a$ and leaves the base."
        },
        {
         "w": "$18 = ab^2$ and $486 = ab^5$",
         "r": "Write an equation for each point.",
         "m": "M1",
         "rules": [
          [
           "Exponential function",
           "$y = ab^x$, where $a$ is the value at $x = 0$ and $b$ is the multiplier",
           "two points give two equations"
          ]
         ],
         "y": "Each step of $1$ in $x$ multiplies $y$ by $b$ once more, and $b^0 = 1$ leaves $a$ at the start."
        },
        {
         "f": "[[plot -1 6 -50 600 | grid | fn 2*3^x | pt 2,18 n (2, 18) | pt 5,486 w (5, 486)]]",
         "c": "From $x = 2$ to $x = 5$ there are three equal multiplications by $b$."
        },
        {
         "w": "$b^3 = \\dfrac{486}{18} = 27$, so $b = 3$",
         "r": "Divide the second by the first.",
         "m": "A1",
         "rules": [
          [
           "Quotient rule",
           "$\\dfrac{a^m}{a^n} = a^{m-n}$",
           "$b^5 \\div b^2 = b^3$"
          ]
         ],
         "y": "Dividing cancels matching factors: $\\dfrac{5^3}{5^2} = \\dfrac{5 \\cdot 5 \\cdot 5}{5 \\cdot 5} = 5^{3-2}$. Fraction exponents follow the same rule."
        },
        {
         "w": "$a = \\dfrac{18}{9} = 2$",
         "r": "Substitute $b = 3$ into the first equation.",
         "m": "A1"
        },
        {
         "k": "Five trebling steps from $2$ run $6, 18, 54, 162, 486$."
        }
       ],
       "ans": "$a = 2$, $b = 3$"
      }
     ],
     "marks": 3
    },
    {
     "id": "u4-p5-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "An asymptote",
     "stem": "The function $f(x) = a \\cdot b^x + c$, with $b > 0$, has the horizontal asymptote $y = -3$. Its graph passes through $(0, 1)$ and $(2, 33)$.",
     "parts": [
      {
       "label": "a",
       "marks": 1,
       "text": "State the value of $c$.",
       "sol": [
        {
         "p": "The asymptote is the level the powers never let go of."
        },
        {
         "f": "[[plot -4 3 -6 40 | grid | fn 4*3^x-3 | ha -3 | pt 0,1 nw (0, 1) | pt 2,33 w (2, 33)]]",
         "c": "The curve gets close to the dashed line $y = -3$."
        },
        {
         "w": "$c = -3$",
         "r": "Match the asymptote.",
         "m": "A1",
         "rules": [
          [
           "Exponential asymptote",
           "$y = ab^x + k$ has the horizontal asymptote $y = k$",
           "$k = -3$"
          ]
         ],
         "y": "The power $b^x$ gets as close to $0$ as you like but never reaches it, so $y$ gets close to $k$."
        },
        {
         "k": "As $x$ becomes very negative, $a \\cdot b^x$ shrinks toward $0$."
        }
       ],
       "ans": "$c = -3$"
      },
      {
       "label": "b",
       "marks": 4,
       "text": "Find $a$ and $b$.",
       "sol": [
        {
         "p": "With $c$ known, each point gives an equation, and the first one gives $a$."
        },
        {
         "w": "$1 = a \\cdot b^0 - 3$, so $a = 4$",
         "r": "Substitute $(0, 1)$.",
         "m": "M1",
         "rules": [
          [
           "Zero exponent",
           "$a^0 = 1$ when $a \\ne 0$",
           "$b^0 = 1$"
          ]
         ],
         "y": "$\\dfrac{a^3}{a^3}$ is $1$, and the quotient rule writes it as $a^{3-3} = a^0$."
        },
        {
         "w": "$33 = 4b^2 - 3$",
         "r": "Substitute $(2, 33)$.",
         "m": "M1",
         "rules": [
          [
           "Point on a line",
           "a point is on a line when its coordinates make the equation true",
           "$(2, 33)$ lies on the curve"
          ]
         ],
         "y": "The line is the picture of every pair $(x, y)$ that satisfies the equation."
        },
        {
         "w": "$b^2 = 9$",
         "r": "Add $3$ and divide by $4$.",
         "m": "A1"
        },
        {
         "w": "$b = 3$, rejecting $-3$ since $b > 0$",
         "r": "Take the square root.",
         "m": "A1",
         "rules": [
          [
           "Square roots of a number",
           "$x^2 = a$ with $a > 0$ gives $x = \\pm\\sqrt{a}$",
           "$b^2 = 9$"
          ]
         ],
         "y": "A negative number squared is positive, so both signs give back $a$."
        },
        {
         "k": "At $x = 2$, four lots of $9$ make $36$, and taking away $3$ leaves $33$."
        }
       ],
       "ans": "$a = 4$, $b = 3$"
      }
     ],
     "marks": 5
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 6,
   "title": "Graphing exponential functions",
   "skills": "4.12",
   "topic": "Exponential functions",
   "uses": [
    5
   ],
   "goal": "Graph an exponential function and state its domain, range and asymptote.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "u4-p6-m1",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "What is the horizontal asymptote of $y = 2 \\cdot 3^x - 4$?",
     "opts": [
      {
       "t": "$y = -4$",
       "fb": "The power part shrinks to nothing, leaving $-4$.",
       "ok": true
      },
      {
       "t": "$y = -2$",
       "fb": "That is the value at $x = 0$.",
       "ok": false,
       "y": "Read the $y$-intercept as the asymptote."
      },
      {
       "t": "$y = 0$",
       "fb": "The graph is shifted down by $4$.",
       "ok": false,
       "y": "Forgot the vertical shift."
      },
      {
       "t": "$y = 2$",
       "fb": "The $2$ is a stretch factor.",
       "ok": false,
       "y": "Took the coefficient as the level."
      }
     ],
     "sol": [
      {
       "p": "Find what happens to the power when $x$ is very negative."
      },
      {
       "f": "[[plot -5 3 -6 10 | grid | fn 2*3^x-4 | ha -4 | pt 0,-2 e (0, −2)]]",
       "c": "To the left the curve gets closer and closer to the dashed line."
      },
      {
       "w": "$2 \\cdot 3^x \\to 0$ as $x$ decreases, so $y \\to -4$",
       "r": "Watch the power term.",
       "rules": [
        [
         "Exponential asymptote",
         "$y = ab^x + k$ has the horizontal asymptote $y = k$",
         "$k = -4$"
        ]
       ],
       "y": "The power $b^x$ gets as close to $0$ as you like but never reaches it, so $y$ gets close to $k$."
      },
      {
       "k": "At $x = -5$, $y$ is about $-3.99$."
      }
     ],
     "marks": 1
    },
    {
     "id": "u4-p6-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "What is the range of $y = 5 - 2^x$?",
     "opts": [
      {
       "t": "All real numbers",
       "fb": "The graph never goes above $5$.",
       "ok": false,
       "y": "Ignored the restriction of the power."
      },
      {
       "t": "$y \\le 5$",
       "fb": "The power is never $0$, so $5$ is not reached.",
       "ok": false,
       "y": "Included the asymptote."
      },
      {
       "t": "$y > 5$",
       "fb": "Subtracting a positive number lowers the value.",
       "ok": false,
       "y": "Forgot the minus sign in front of the power."
      },
      {
       "t": "$y < 5$",
       "fb": "The positive power is subtracted from $5$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "The power is always positive, so decide what subtracting it does."
      },
      {
       "w": "$2^x > 0$ gives $5 - 2^x < 5$",
       "r": "Subtract from $5$.",
       "rules": [
        [
         "Exponential asymptote",
         "$y = ab^x + k$ has the horizontal asymptote $y = k$",
         "$k = 5$"
        ]
       ],
       "y": "The power $b^x$ gets as close to $0$ as you like but never reaches it, so $y$ gets close to $k$."
      },
      {
       "f": "[[plot -5 4 -5 7 | grid | fn 5-2^x | ha 5 | pt 0,4 sw (0, 4)]]",
       "c": "The whole graph is below the dashed line $y = 5$."
      },
      {
       "k": "At $x = -10$ the value is just below $5$, and at $x = 10$ it is far below."
      }
     ],
     "marks": 1
    },
    {
     "id": "u4-p6-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "What is the $y$-intercept of $y = 3 \\cdot 2^x + 1$?",
     "opts": [
      {
       "t": "$(0, 4)$",
       "fb": "$2^0 = 1$, so $y = 3 + 1$.",
       "ok": true
      },
      {
       "t": "$(0, 3)$",
       "fb": "The $+1$ is added.",
       "ok": false,
       "y": "Read only the coefficient."
      },
      {
       "t": "$(0, 7)$",
       "fb": "$2^0 = 1$, not $2$.",
       "ok": false,
       "y": "Treated $2^0$ as $2$."
      },
      {
       "t": "$(0, 1)$",
       "fb": "The power is $1$, not $0$.",
       "ok": false,
       "y": "Took $2^0$ to be $0$."
      }
     ],
     "sol": [
      {
       "p": "Put zero in the exponent and remember what that power equals."
      },
      {
       "w": "$y = 3 \\cdot 2^0 + 1 = 4$",
       "r": "Substitute $x = 0$.",
       "rules": [
        [
         "Zero exponent",
         "$a^0 = 1$ when $a \\ne 0$",
         "$2^0 = 1$"
        ]
       ],
       "y": "$\\dfrac{a^3}{a^3}$ is $1$, and the quotient rule writes it as $a^{3-3} = a^0$."
      },
      {
       "f": "[[plot -4 3 -2 14 | grid | fn 3*2^x+1 | ha 1 | pt 0,4 e (0, 4)]]",
       "c": ""
      },
      {
       "k": "The next point $x = 1$ gives $7$, and the change from $4$ is $3$."
      }
     ],
     "marks": 1
    },
    {
     "id": "u4-p6-f1",
     "type": "frq",
     "level": "Basic",
     "title": "A table and a graph",
     "stem": "Consider $y = 2^x - 1$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Complete the values for $x = -1, 0, 1, 2$ and sketch the graph.",
       "sol": [
        {
         "p": "Use inputs near zero, including a negative one."
        },
        {
         "w": "$y = -0.5, 0, 1, 3$",
         "r": "Work out each power and subtract $1$.",
         "m": "A1",
         "rules": [
          [
           "Negative exponent",
           "$a^{-n} = \\dfrac{1}{a^n}$",
           "$2^{-1} = \\tfrac12$"
          ]
         ],
         "y": "Each step down in exponent divides by $a$: $a^1$, then $a^0 = 1$, then $a^{-1} = \\dfrac1a$."
        },
        {
         "w": "[[plot -4 4 -2 7 | fn 2^x-1 | ha -1 | pt -1,-0.5 nw (−1, −0.5) | pt 0,0 nw (0, 0) | pt 1,1 se (1, 1) | pt 2,3 se (2, 3)]]",
         "r": "Draw a smooth curve with the asymptote dashed.",
         "m": "A1"
        },
        {
         "k": "The values double their distance from $-1$ at each step."
        }
       ],
       "ans": "Points $(-1, -0.5)$, $(0, 0)$, $(1, 1)$, $(2, 3)$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "State the asymptote and the range.",
       "sol": [
        {
         "p": "The shift of $-1$ moves both the asymptote and the range."
        },
        {
         "w": "Asymptote $y = -1$",
         "r": "Read the vertical shift.",
         "m": "A1",
         "rules": [
          [
           "Exponential asymptote",
           "$y = ab^x + k$ has the horizontal asymptote $y = k$",
           "$k = -1$"
          ]
         ],
         "y": "The power $b^x$ gets as close to $0$ as you like but never reaches it, so $y$ gets close to $k$."
        },
        {
         "w": "Range $y > -1$",
         "r": "The power is always positive.",
         "m": "A1",
         "rules": [
          [
           "Domain and range",
           "domain: all the inputs ($x$-values); range: all the outputs ($y$-values)",
           "outputs above the asymptote"
          ]
         ],
         "y": "The domain is read along the horizontal axis and the range along the vertical one."
        },
        {
         "k": "At $x = -6$ the value is about $-0.98$, still above $-1$."
        }
       ],
       "ans": "$y = -1$; $y > -1$"
      }
     ],
     "marks": 4
    },
    {
     "id": "u4-p6-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Decay with a shift",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "For $y = 3(0.5)^x + 2$, state the asymptote, the $y$-intercept, the domain and the range.",
       "sol": [
        {
         "p": "The base, the coefficient and the added constant each decide one feature."
        },
        {
         "w": "Asymptote $y = 2$",
         "r": "The constant added to the power.",
         "m": "A1",
         "rules": [
          [
           "Exponential asymptote",
           "$y = ab^x + k$ has the horizontal asymptote $y = k$",
           "$k = 2$"
          ]
         ],
         "y": "The power $b^x$ gets as close to $0$ as you like but never reaches it, so $y$ gets close to $k$."
        },
        {
         "w": "$y$-intercept $(0, 5)$",
         "r": "Substitute $x = 0$.",
         "m": "A1",
         "rules": [
          [
           "Zero exponent",
           "$a^0 = 1$ when $a \\ne 0$",
           "$(0.5)^0 = 1$"
          ]
         ],
         "y": "$\\dfrac{a^3}{a^3}$ is $1$, and the quotient rule writes it as $a^{3-3} = a^0$."
        },
        {
         "w": "Domain: all real numbers",
         "r": "Any number may be used as an exponent.",
         "m": "A1",
         "rules": [
          [
           "Domain and range",
           "domain: all the inputs ($x$-values); range: all the outputs ($y$-values)",
           "no restriction on $x$"
          ]
         ],
         "y": "The domain is read along the horizontal axis and the range along the vertical one."
        },
        {
         "w": "Range: $y > 2$",
         "r": "The power term stays positive.",
         "m": "A1",
         "rules": [
          [
           "Exponential decay",
           "$y = a(1 - r)^t$, where $r$ is the rate as a decimal",
           "the values fall toward $2$"
          ]
         ],
         "y": "Losing the fraction $r$ leaves $1 - r$ of the amount after each period."
        },
        {
         "f": "[[plot -3 7 -1 14 | fn 3*0.5^x+2 | ha 2 | pt 0,5 ne (0, 5)]]",
         "c": ""
        },
        {
         "k": "The point $x = 1$ gives $3.5$, between $5$ and $2$."
        }
       ],
       "ans": "$y = 2$, $(0, 5)$, all real $x$, $y > 2$"
      }
     ],
     "marks": 4
    },
    {
     "id": "u4-p6-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Reflected growth",
     "stem": "Consider $y = 8 - 2^x$.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find the intercepts.",
       "sol": [
        {
         "p": "Set each coordinate to zero in turn and use powers of $2$."
        },
        {
         "w": "$x = 0$: $\\; y = 7$",
         "r": "Find the $y$-intercept.",
         "m": "A1",
         "rules": [
          [
           "Zero exponent",
           "$a^0 = 1$ when $a \\ne 0$",
           "$2^0 = 1$"
          ]
         ],
         "y": "$\\dfrac{a^3}{a^3}$ is $1$, and the quotient rule writes it as $a^{3-3} = a^0$."
        },
        {
         "w": "$2^x = 8$",
         "r": "Set $y = 0$.",
         "m": "M1",
         "rules": [
          [
           "Intercepts",
           "on the $x$-axis $y = 0$, and on the $y$-axis $x = 0$",
           "on the $x$-axis"
          ]
         ],
         "y": "Every point on an axis has no distance from that axis."
        },
        {
         "w": "$x = 3$",
         "r": "Write $8$ as $2^3$.",
         "m": "A1",
         "rules": [
          [
           "Matching exponents",
           "if $b^m = b^n$ with $b > 0$ and $b \\ne 1$, then $m = n$",
           "base $2$"
          ]
         ],
         "y": "Powers of such a base never repeat a value, so equal powers need equal exponents."
        },
        {
         "k": "Putting $x = 3$ back gives a height of zero, since $2^3$ uses up the $8$."
        }
       ],
       "ans": "$(0, 7)$ and $(3, 0)$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Sketch the graph, showing the asymptote.",
       "sol": [
        {
         "p": "The graph is $y = 2^x$ turned over and raised by $8$."
        },
        {
         "w": "Asymptote $y = 8$, curve falling through $(0, 7)$ and $(3, 0)$",
         "r": "Draw the features first.",
         "m": "M1",
         "rules": [
          [
           "Reflection in the x-axis",
           "$y = -f(x)$",
           "$-2^x$, then up $8$"
          ]
         ],
         "y": "Each point $(x, y)$ moves to $(x, -y)$, the same distance on the other side of the axis."
        },
        {
         "w": "[[plot -5 5 -6 11 | fn 8-2^x | ha 8 | pt 0,7 sw (0, 7) | pt 3,0 ne (3, 0)]]",
         "r": "Draw the curve down from the asymptote.",
         "m": "A1"
        },
        {
         "k": "Far to the left the curve sits just under $8$."
        }
       ],
       "ans": "A falling curve under $y = 8$ through $(0, 7)$ and $(3, 0)$"
      }
     ],
     "marks": 5
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 7,
   "title": "Growth, decay and half-life",
   "skills": "4.13, 4.14",
   "topic": "Exponential functions",
   "uses": [
    5
   ],
   "goal": "Model amounts that change by a percentage or halve, and use the calculator to find when.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "u4-p7-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "A town's population falls by $6\\%$ each year. By what number is it multiplied each year?",
     "opts": [
      {
       "t": "$6$",
       "fb": "The multiplier for a fall is below $1$.",
       "ok": false,
       "y": "Treated the percentage as a factor."
      },
      {
       "t": "$0.06$",
       "fb": "That is the part lost, not what remains.",
       "ok": false,
       "y": "Used the rate as the multiplier."
      },
      {
       "t": "$0.94$",
       "fb": "What remains is $100\\% - 6\\%$.",
       "ok": true
      },
      {
       "t": "$1.06$",
       "fb": "That would be growth.",
       "ok": false,
       "y": "Added the rate for a fall."
      }
     ],
     "sol": [
      {
       "p": "After one year, ask how much of the whole is left."
      },
      {
       "f": "[[geo auto 330 80 | plain 0,0 12,0 12,1.1 0,1.1 | part 0,0 11.28,0 11.28,1.1 0,1.1 | seg 0,-0.25 0,1.35 | name 0,1.85 0% | seg 11.28,-0.25 11.28,1.35 | name 10.94,1.85 ? | seg 12,-0.25 12,1.35 | name 12.34,1.85 100%]]",
       "c": "The unshaded $6\\%$ is lost. The rest stays."
      },
      {
       "w": "$1 - 0.06 = 0.94$",
       "r": "Subtract the rate from one.",
       "rules": [
        [
         "Exponential decay",
         "$y = a(1 - r)^t$, where $r$ is the rate as a decimal",
         "$r = 0.06$"
        ]
       ],
       "y": "Losing the fraction $r$ leaves $1 - r$ of the amount after each period."
      },
      {
       "k": "$100$ people become $94$, a loss of $6$."
      }
     ],
     "marks": 1
    },
    {
     "id": "u4-p7-m2",
     "type": "mcq",
     "kind": "Definition",
     "stem": "A substance has a half-life of $8$ days and starts at $80$ g. Which formula gives the amount after $t$ days?",
     "opts": [
      {
       "t": "$A = 80(8)^{t/2}$",
       "fb": "The base for halving is $\\tfrac12$.",
       "ok": false,
       "y": "Put the half-life in the base."
      },
      {
       "t": "$A = 80\\left(\\dfrac12\\right)^{t/8}$",
       "fb": "One halving happens every $8$ days.",
       "ok": true
      },
      {
       "t": "$A = 80 - \\dfrac{t}{8}$",
       "fb": "A half-life halves, it does not subtract.",
       "ok": false,
       "y": "Built a linear model."
      },
      {
       "t": "$A = 80\\left(\\dfrac12\\right)^{8t}$",
       "fb": "That halves $8$ times every day.",
       "ok": false,
       "y": "Multiplied by the half-life instead of dividing."
      }
     ],
     "sol": [
      {
       "p": "Count how many half-lives fit into $t$ days."
      },
      {
       "f": "[[plot 0 34 0 90 | fn 80*0.5^(x/8) | dots 0,80 8,40 16,20 24,10 | guide 8,0 8,40 | guide 16,0 16,20 | guide 24,0 24,10 | tag 8,40 ne 40 | tag 16,20 ne 20 | tag 24,10 ne 10 | xl t (days) | yl amount (g) | step 8 20]]",
       "c": "Every $8$ days the amount is halved."
      },
      {
       "w": "Number of halvings $= \\dfrac{t}{8}$",
       "r": "Divide the time by the half-life.",
       "rules": [
        [
         "Half-life",
         "$y = a\\left(\\dfrac12\\right)^{t/h}$, where $h$ is the half-life",
         "$a = 80$, $h = 8$"
        ]
       ],
       "y": "The amount is halved once every $h$ units of time, and $t/h$ counts how many halvings have happened."
      },
      {
       "k": "After $8$ days this gives $40$ g."
      }
     ],
     "marks": 1
    },
    {
     "id": "u4-p7-m3",
     "type": "mcq",
     "kind": "First step",
     "stem": "You want the time for $500(1.07)^t$ to reach $1000$ on the calculator. What should you graph?",
     "opts": [
      {
       "t": "$y = 500(1.07)^x - 1000^x$",
       "fb": "The $1000$ is not raised to a power.",
       "ok": false,
       "y": "Turned a constant into a power."
      },
      {
       "t": "$y = 500x(1.07)$",
       "fb": "The time is in the exponent.",
       "ok": false,
       "y": "Treated the exponent as a factor."
      },
      {
       "t": "$y = 500(1.07)^x$ and $y = 1000$",
       "fb": "Their crossing is the time wanted.",
       "ok": true
      },
      {
       "t": "$y = 1.07^x$ and $y = 1000$",
       "fb": "The $500$ must be included.",
       "ok": false,
       "y": "Dropped the starting amount."
      }
     ],
     "sol": [
      {
       "p": "An equation with the unknown in the exponent is easy to solve from a graph."
      },
      {
       "f": "[[plot 0 16 0 1400 | fn 500*1.07^x | ha 1000 | guide 10.245,0 10.245,1000 | pt 10.245,1000 nw (?, 1000) | xl t | yl value]]",
       "c": "The time is where the curve reaches the dashed line."
      },
      {
       "w": "Graph both sides and use G-Solv, ISCT",
       "r": "Read the $x$-value where they cross.",
       "rules": [
        [
         "Intersections",
         "$f(x) = g(x)$ where the two graphs meet; the solutions are the $x$-values",
         "$f(x) = 500(1.07)^x$, $g(x) = 1000$"
        ]
       ],
       "y": "At a meeting point both graphs have the same height for the same input."
      },
      {
       "k": "At $x = 10$ the first is about $984$, so the crossing is just past $10$."
      }
     ],
     "marks": 1
    },
    {
     "id": "u4-p7-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Savings",
     "stem": "Mai puts $8000$ baht in an account that grows by $3\\%$ each year.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Write a model for the balance, $B$ baht, after $t$ years and find the balance after $5$ years.",
       "sol": [
        {
         "p": "A fixed percentage added each year gives a repeated multiplication."
        },
        {
         "w": "$B = 8000(1.03)^t$",
         "r": "Use start and multiplier.",
         "m": "M1",
         "rules": [
          [
           "Exponential growth",
           "$y = a(1 + r)^t$, where $r$ is the rate as a decimal",
           "$a = 8000$, $r = 0.03$"
          ]
         ],
         "y": "Keeping $100\\%$ and adding the rate multiplies the amount by $1 + r$ in every period."
        },
        {
         "f": "[[plot 0 8 0 12000 | fn 8000*1.03^x | guide 5,0 5,9274 | guide 0,9274 5,9274 | pt 5,9274 nw (5, ?) | xl years t | yl balance B (baht)]]",
         "c": ""
        },
        {
         "w": "$B = 8000(1.03)^5 = 9274.19$",
         "r": "Substitute $t = 5$.",
         "m": "A1"
        },
        {
         "k": "Five years of $240$ baht would be $9200$; compound growth gives a little more."
        }
       ],
       "ans": "$B = 8000(1.03)^t$; about $9274$ baht"
      }
     ],
     "marks": 2
    },
    {
     "id": "u4-p7-f2",
     "type": "frq",
     "level": "On-level",
     "title": "A sample decays",
     "stem": "A laboratory has $96$ g of a substance with a half-life of $5$ days.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Write a formula for the mass $M$ in grams after $t$ days.",
       "sol": [
        {
         "p": "Halving every fixed time is a power of one half."
        },
        {
         "w": "$M = 96\\left(\\dfrac12\\right)^{t/5}$",
         "r": "Use the start and the half-life.",
         "m": "A1",
         "rules": [
          [
           "Half-life",
           "$y = a\\left(\\dfrac12\\right)^{t/h}$, where $h$ is the half-life",
           "$a = 96$, $h = 5$"
          ]
         ],
         "y": "The amount is halved once every $h$ units of time, and $t/h$ counts how many halvings have happened."
        },
        {
         "w": "Check: $t = 5$ gives $48$ g",
         "r": "Test one half-life.",
         "m": "A1"
        },
        {
         "k": "Two half-lives, $10$ days, leave a quarter: $24$ g."
        }
       ],
       "ans": "$M = 96\\left(\\dfrac12\\right)^{t/5}$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "The sample can be used while at least $10$ g remain. For how long can it be used?",
       "sol": [
        {
         "p": "Find the time at which the mass is exactly $10$ g, using a graph."
        },
        {
         "w": "Graph $y = 96(0.5)^{x/5}$ and $y = 10$",
         "r": "Enter both sides.",
         "m": "M1",
         "rules": [
          [
           "Intersections",
           "$f(x) = g(x)$ where the two graphs meet; the solutions are the $x$-values",
           "where the mass is $10$ g"
          ]
         ],
         "y": "At a meeting point both graphs have the same height for the same input."
        },
        {
         "w": "G-Solv, ISCT: $t = 16.3$",
         "r": "Read the crossing.",
         "m": "A1",
         "rules": [
          [
           "Solution of an equation",
           "a value that makes both sides equal",
           "$96(0.5)^{t/5} = 10$"
          ]
         ],
         "y": "Putting that value in turns the equation into a true statement, so substituting is the test."
        },
        {
         "w": "Up to about $16.3$ days",
         "r": "The mass falls below $10$ g after this.",
         "m": "A1"
        },
        {
         "f": "[[plot -1 30 -5 100 | fn 96*0.5^(x/5) ; 0 28 | dash 0,10 | pt 16.3,10 ne (16.3, 10) | xl t (days) | yl M (g) | step 5 20]]",
         "c": ""
        },
        {
         "k": "Three half-lives, $15$ days, leave $12$ g, so falling to $10$ g takes a little longer."
        }
       ],
       "ans": "About $16.3$ days"
      }
     ],
     "marks": 5
    },
    {
     "id": "u4-p7-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Two fish farms",
     "stem": "Farm A has $800$ fish and grows by $9\\%$ each year. Farm B has $2000$ fish and falls by $6\\%$ each year. Let $A$ and $B$ be the numbers of fish on farms A and B after $t$ years.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Write a model for each farm.",
       "sol": [
        {
         "p": "Each farm has a start and a yearly multiplier, one above $1$ and one below."
        },
        {
         "w": "$A = 800(1.09)^t$",
         "r": "Growth of $9\\%$.",
         "m": "A1",
         "rules": [
          [
           "Exponential growth",
           "$y = a(1 + r)^t$, where $r$ is the rate as a decimal",
           "$r = 0.09$"
          ]
         ],
         "y": "Keeping $100\\%$ and adding the rate multiplies the amount by $1 + r$ in every period."
        },
        {
         "w": "$B = 2000(0.94)^t$",
         "r": "Fall of $6\\%$.",
         "m": "A1",
         "rules": [
          [
           "Exponential decay",
           "$y = a(1 - r)^t$, where $r$ is the rate as a decimal",
           "$r = 0.06$"
          ]
         ],
         "y": "Losing the fraction $r$ leaves $1 - r$ of the amount after each period."
        },
        {
         "k": "At $t = 0$ the models give $800$ and $2000$."
        }
       ],
       "ans": "$A = 800(1.09)^t$, $B = 2000(0.94)^t$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "When do the two farms have the same number of fish?",
       "sol": [
        {
         "p": "Equal amounts means the graphs cross."
        },
        {
         "w": "Graph both and use G-Solv, ISCT",
         "r": "Find the crossing.",
         "m": "M1",
         "rules": [
          [
           "Intersections",
           "$f(x) = g(x)$ where the two graphs meet; the solutions are the $x$-values",
           "$A(t) = B(t)$"
          ]
         ],
         "y": "At a meeting point both graphs have the same height for the same input."
        },
        {
         "w": "$t = 6.19$ years, about $1360$ fish",
         "r": "Read the point.",
         "m": "A1"
        },
        {
         "k": "$800(1.09)^{6.19}$ and $2000(0.94)^{6.19}$ are both about $1364$."
        }
       ],
       "ans": "After about $6.19$ years"
      },
      {
       "label": "c",
       "marks": 3,
       "text": "When does farm A first have $500$ more fish than farm B?",
       "sol": [
        {
         "p": "Compare the difference of the two models with $500$."
        },
        {
         "w": "Graph $y = 800(1.09)^x - 2000(0.94)^x$ and $y = 500$",
         "r": "Form the difference.",
         "m": "M1",
         "rules": [
          [
           "Vertical distance",
           "$d(x) = \\text{upper height} - \\text{lower height}$, taken at the same $x$",
           "A above B"
          ]
         ],
         "y": "Both points are straight above one another, so their gap is the difference of their $y$-values."
        },
        {
         "w": "G-Solv, ISCT: $t = 8.58$",
         "r": "Read the crossing.",
         "m": "A1",
         "rules": [
          [
           "Solution of an equation",
           "a value that makes both sides equal",
           "the difference equals $500$"
          ]
         ],
         "y": "Putting that value in turns the equation into a true statement, so substituting is the test."
        },
        {
         "w": "After about $8.58$ years",
         "r": "The difference grows after this time.",
         "m": "A1"
        },
        {
         "f": "[[plot -0.5 12 -1300 1600 | fn 800*1.09^x-2000*0.94^x ; 0 11 | dash 0,500 | pt 8.58,500 nw (8.58, 500) | xl t (years) | yl A − B | step 2 500]]",
         "c": ""
        },
        {
         "k": "At $t = 8.58$ the farms hold about $1676$ and $1176$ fish."
        }
       ],
       "ans": "About $8.58$ years"
      }
     ],
     "marks": 7
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 15,
   "title": "Compound interest",
   "skills": "N4.33",
   "topic": "Exponential functions",
   "uses": [
    7
   ],
   "goal": "Find what money grows to when interest is added at regular intervals, and how long it takes.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "u4-p15-m1",
     "type": "mcq",
     "kind": "Definition",
     "stem": "$5000$ baht is invested at $4\\%$ per year, compounded annually. Which gives the value after $t$ years?",
     "opts": [
      {
       "t": "$5000(1 + 0.04t)$",
       "fb": "That adds the same amount every year.",
       "ok": false,
       "y": "Used simple interest, which ignores interest on interest."
      },
      {
       "t": "$5000(0.04)^t$",
       "fb": "The balance keeps its $100\\%$ as well.",
       "ok": false,
       "y": "Used the rate alone as the multiplier."
      },
      {
       "t": "$5000(1.04)^t$",
       "fb": "Each year the whole balance is multiplied by $1.04$.",
       "ok": true
      },
      {
       "t": "$5000(1.4)^t$",
       "fb": "Write $4\\%$ as a decimal first.",
       "ok": false,
       "y": "Wrote $4\\%$ as $0.4$."
      }
     ],
     "sol": [
      {
       "p": "Ask what one year does to the whole balance."
      },
      {
       "w": "$1 + 0.04 = 1.04$",
       "r": "Add the rate to one.",
       "rules": [
        [
         "Compound interest",
         "$A = P\\left(1 + \\dfrac{r}{n}\\right)^{nt}$",
         "$P = 5000$, $r = 0.04$, $n = 1$"
        ]
       ],
       "y": "Each of the $n$ periods in a year adds the fraction $\\dfrac{r}{n}$, so the amount is multiplied by $1 + \\dfrac{r}{n}$ once in every period."
      },
      {
       "k": "After one year this gives $5200$, which is $200$ of interest."
      }
     ],
     "marks": 1
    },
    {
     "id": "u4-p15-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "A rate of $6\\%$ per year is compounded monthly. By what number is the balance multiplied each month?",
     "opts": [
      {
       "t": "$1.5$",
       "fb": "Change $6\\%$ to a decimal before dividing.",
       "ok": false,
       "y": "Divided $6$ by $12$ without changing it to a decimal."
      },
      {
       "t": "$0.005$",
       "fb": "The balance itself is kept as well.",
       "ok": false,
       "y": "Left out the $1$."
      },
      {
       "t": "$1.005$",
       "fb": "The yearly rate is shared among $12$ months.",
       "ok": true
      },
      {
       "t": "$1.06$",
       "fb": "That is the multiplier for a whole year of annual compounding.",
       "ok": false,
       "y": "Applied the yearly rate every month."
      }
     ],
     "sol": [
      {
       "p": "Find the rate for one month, then add it to one."
      },
      {
       "w": "$1 + \\dfrac{0.06}{12} = 1.005$",
       "r": "Divide the yearly rate by the number of months.",
       "rules": [
        [
         "Compound interest",
         "$A = P\\left(1 + \\dfrac{r}{n}\\right)^{nt}$",
         "$r = 0.06$, $n = 12$"
        ]
       ],
       "y": "Each of the $n$ periods in a year adds the fraction $\\dfrac{r}{n}$, so the amount is multiplied by $1 + \\dfrac{r}{n}$ once in every period."
      },
      {
       "k": "Twelve months give $1.005^{12} \\approx 1.0617$, a little more than $1.06$."
      }
     ],
     "marks": 1
    },
    {
     "id": "u4-p15-m3",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "A balance is modeled by $V = 2000(1.015)^{4t}$, with $t$ in years. What does this describe?",
     "opts": [
      {
       "t": "$1.5\\%$ per year, compounded quarterly",
       "fb": "The $1.015$ is for one quarter.",
       "ok": false,
       "y": "Read the rate of one period as the yearly rate."
      },
      {
       "t": "$6\\%$ per year, compounded quarterly",
       "fb": "Four periods a year, each adding $1.5\\%$.",
       "ok": true
      },
      {
       "t": "$15\\%$ per year, compounded annually",
       "fb": "The exponent $4t$ counts periods.",
       "ok": false,
       "y": "Read $1.015$ as $15\\%$ and ignored the $4$."
      },
      {
       "t": "$1.5\\%$ per year, compounded every $4$ years",
       "fb": "An exponent of $4t$ means four periods each year.",
       "ok": false,
       "y": "Read $4t$ as one period in four years."
      }
     ],
     "sol": [
      {
       "p": "The exponent counts periods and the bracket is the multiplier for one period."
      },
      {
       "w": "$4$ periods a year, each with rate $0.015$, so $0.015 \\times 4 = 0.06$",
       "r": "Read $n$ and the yearly rate.",
       "rules": [
        [
         "Compound interest",
         "$A = P\\left(1 + \\dfrac{r}{n}\\right)^{nt}$",
         "$P = 2000$, $n = 4$"
        ]
       ],
       "y": "Each of the $n$ periods in a year adds the fraction $\\dfrac{r}{n}$, so the amount is multiplied by $1 + \\dfrac{r}{n}$ once in every period."
      },
      {
       "k": "Then $\\dfrac{0.06}{4} = 0.015$, the rate in the bracket."
      }
     ],
     "marks": 1
    },
    {
     "id": "u4-p15-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Annual interest",
     "stem": "$16000$ baht is invested at $3.5\\%$ per year, compounded annually.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the value after $8$ years, to the nearest baht.",
       "sol": [
        {
         "p": "The rate is added once a year, so multiply by the same factor eight times."
        },
        {
         "w": "$16000(1.035)^8$",
         "r": "Substitute into the model.",
         "m": "M1",
         "rules": [
          [
           "Compound interest",
           "$A = P\\left(1 + \\dfrac{r}{n}\\right)^{nt}$",
           "$P = 16000$, $r = 0.035$, $n = 1$, $t = 8$"
          ]
         ],
         "y": "Each of the $n$ periods in a year adds the fraction $\\dfrac{r}{n}$, so the amount is multiplied by $1 + \\dfrac{r}{n}$ once in every period."
        },
        {
         "w": "$21069$ baht $(21068.94\\ldots)$",
         "r": "Evaluate and round.",
         "m": "A1"
        },
        {
         "k": "Simple interest would give $16000 + 8(560) = 20480$, and compound interest gives more."
        }
       ],
       "ans": "$21069$ baht"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "How much interest has been earned?",
       "sol": [
        {
         "p": "Interest is what was added to the money put in."
        },
        {
         "w": "$21069 - 16000 = 5069$ baht",
         "r": "Subtract the starting amount.",
         "m": "A1"
        },
        {
         "k": "Adding $5069$ to $16000$ returns $21069$."
        }
       ],
       "ans": "$5069$ baht"
      }
     ],
     "marks": 3
    },
    {
     "id": "u4-p15-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Monthly compounding",
     "stem": "$2500$ dollars is invested at $4.8\\%$ per year, compounded monthly.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the value after $6$ years.",
       "sol": [
        {
         "p": "Monthly compounding uses a twelfth of the rate, twelve times each year."
        },
        {
         "w": "$2500\\left(1 + \\dfrac{0.048}{12}\\right)^{72}$",
         "r": "Use $12 \\times 6 = 72$ months.",
         "m": "M1",
         "rules": [
          [
           "Compound interest",
           "$A = P\\left(1 + \\dfrac{r}{n}\\right)^{nt}$",
           "$P = 2500$, $r = 0.048$, $n = 12$, $t = 6$"
          ]
         ],
         "y": "Each of the $n$ periods in a year adds the fraction $\\dfrac{r}{n}$, so the amount is multiplied by $1 + \\dfrac{r}{n}$ once in every period."
        },
        {
         "w": "$3332.48$ dollars",
         "r": "Evaluate and round to cents.",
         "m": "A1"
        },
        {
         "k": "Annual compounding would give about $3312$, and monthly compounding gives slightly more."
        }
       ],
       "ans": "$3332.48$ dollars"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "After how many years is the value $4000$ dollars? Give one decimal place.",
       "sol": [
        {
         "p": "The unknown is in the exponent, so graph the model and the target and find where they meet."
        },
        {
         "w": "Graph $y = 2500(1.004)^{12x}$ and $y = 4000$",
         "r": "Enter both sides on the calculator.",
         "m": "M1",
         "rules": [
          [
           "Intersections",
           "$f(x) = g(x)$ where the two graphs meet; the solutions are the $x$-values",
           "the value equals $4000$"
          ]
         ],
         "y": "At a meeting point both graphs have the same height for the same input."
        },
        {
         "w": "G-Solv, ISCT: $x = 9.81$ $(9.8113\\ldots)$",
         "r": "Read the crossing.",
         "m": "A1"
        },
        {
         "w": "About $9.8$ years",
         "r": "Answer in years.",
         "m": "A1"
        },
        {
         "f": "[[plot -1 14 1800 5000 | fn 2500*1.004^(12x) ; 0 13 | dash 0,4000 | pt 9.81,4000 nw (9.81, 4000) | xl t (years) | yl V | step 2 500]]",
         "c": ""
        },
        {
         "k": "At $t = 9.81$, $2500(1.004)^{117.7}$ is about $4000$."
        }
       ],
       "ans": "About $9.8$ years"
      }
     ],
     "marks": 5
    },
    {
     "id": "u4-p15-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Two banks",
     "stem": "Ana has $10000$ baht. Bank A pays $5\\%$ per year, compounded annually. Bank B pays $4.9\\%$ per year, compounded quarterly.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Which bank gives more after $5$ years, and by how much, to the nearest baht?",
       "sol": [
        {
         "p": "Work out each balance with its own number of periods, then compare."
        },
        {
         "w": "Bank A: $10000(1.05)^5 = 12762.82$",
         "r": "Five yearly periods.",
         "m": "M1",
         "rules": [
          [
           "Compound interest",
           "$A = P\\left(1 + \\dfrac{r}{n}\\right)^{nt}$",
           "$r = 0.05$, $n = 1$, $t = 5$"
          ]
         ],
         "y": "Each of the $n$ periods in a year adds the fraction $\\dfrac{r}{n}$, so the amount is multiplied by $1 + \\dfrac{r}{n}$ once in every period."
        },
        {
         "w": "Bank B: $10000(1.01225)^{20} = 12757.21$",
         "r": "Twenty quarterly periods.",
         "m": "A1",
         "rules": [
          [
           "Compound interest",
           "$A = P\\left(1 + \\dfrac{r}{n}\\right)^{nt}$",
           "$r = 0.049$, $n = 4$, $t = 5$"
          ]
         ],
         "y": "Each of the $n$ periods in a year adds the fraction $\\dfrac{r}{n}$, so the amount is multiplied by $1 + \\dfrac{r}{n}$ once in every period."
        },
        {
         "w": "Bank A, by about $6$ baht",
         "r": "Subtract the two balances.",
         "m": "A1"
        },
        {
         "k": "The higher rate at bank A just outweighs the more frequent compounding at bank B."
        }
       ],
       "ans": "Bank A, by about $6$ baht"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Write bank B's balance after $t$ years in the form $ab^t$, with $b$ to 4 decimal places.",
       "sol": [
        {
         "p": "Group the four quarters of each year into a single yearly multiplier."
        },
        {
         "w": "$10000(1.01225)^{4t} = 10000(1.01225^4)^t$",
         "r": "Rewrite the exponent.",
         "m": "M1",
         "rules": [
          [
           "Power of a power",
           "$(a^m)^n = a^{mn}$",
           "$a = 1.01225$, $m = 4$, $n = t$"
          ]
         ],
         "y": "$(x^2)^3$ is three copies of $x^2$, so there are $2 \\times 3 = 6$ factors of $x$."
        },
        {
         "w": "$10000(1.0499)^t$",
         "r": "Work out $1.01225^4$.",
         "m": "A1"
        },
        {
         "k": "The yearly multiplier $1.0499$ is just under bank A's $1.05$, which agrees with part (a)."
        }
       ],
       "ans": "$10000(1.0499)^t$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "At bank A, after how many whole years is the money first doubled?",
       "sol": [
        {
         "p": "Find when the balance reaches twice the start, then round up to a whole year."
        },
        {
         "w": "Graph $y = 1.05^x$ and $y = 2$: $x = 14.2$",
         "r": "Find the crossing.",
         "m": "M1",
         "rules": [
          [
           "Intersections",
           "$f(x) = g(x)$ where the two graphs meet; the solutions are the $x$-values",
           "the multiplier equals $2$"
          ]
         ],
         "y": "At a meeting point both graphs have the same height for the same input."
        },
        {
         "w": "$15$ years",
         "r": "Interest is added at the end of each year.",
         "m": "A1"
        },
        {
         "k": "$1.05^{14} = 1.98$ is under $2$, and $1.05^{15} = 2.08$ is over."
        }
       ],
       "ans": "$15$ years"
      }
     ],
     "marks": 7
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 8,
   "title": "Graphing and writing piecewise functions",
   "skills": "4.15, 4.16",
   "topic": "Piecewise functions",
   "uses": [
    1
   ],
   "goal": "Draw a function made of pieces, and write one from its graph.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "u4-p8-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "On the graph of $f(x) = \\begin{cases} x + 1 & x < 2 \\\\ 5 & x \\ge 2 \\end{cases}$, how is the end of each piece drawn at $x = 2$?",
     "opts": [
      {
       "t": "Closed circle at both points",
       "fb": "That would give $f(2)$ two values.",
       "ok": false,
       "y": "Included the boundary in both pieces."
      },
      {
       "t": "Open circle at both points",
       "fb": "One piece must give $f(2)$.",
       "ok": false,
       "y": "Left $f(2)$ without a value."
      },
      {
       "t": "Closed circle at $(2, 3)$ and open circle at $(2, 5)$",
       "fb": "$x < 2$ does not include $2$.",
       "ok": false,
       "y": "Swapped which piece owns the boundary."
      },
      {
       "t": "Open circle at $(2, 3)$ and closed circle at $(2, 5)$",
       "fb": "Only $x \\ge 2$ includes the input $2$.",
       "ok": true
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
     "id": "u4-p8-m2",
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
       "t": "$f(x) = \\begin{cases} -x & -3 \\le x \\le 0 \\\\ \\dfrac12x + 1 & 0 < x \\le 4 \\end{cases}$",
       "fb": "The filled dot at $x = 0$ is on the right piece.",
       "ok": false,
       "y": "Gave the boundary to the wrong piece."
      },
      {
       "t": "$f(x) = \\begin{cases} x & -3 \\le x < 0 \\\\ \\dfrac12x + 1 & 0 \\le x \\le 4 \\end{cases}$",
       "fb": "The left piece goes down to the right.",
       "ok": false,
       "y": "Lost the negative slope of the left piece."
      },
      {
       "t": "$f(x) = \\begin{cases} -x & -3 \\le x < 0 \\\\ \\dfrac12x + 1 & 0 \\le x \\le 4 \\end{cases}$",
       "fb": "Both pieces match the slopes and the endpoints.",
       "ok": true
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
     "id": "u4-p8-m3",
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
       "t": "The graph jumps: the left piece approaches $5$ while $f(1) = 1$",
       "fb": "The two rules give different heights there.",
       "ok": true
      },
      {
       "t": "The pieces join at $(1, 1)$",
       "fb": "The left piece approaches $(1, 5)$.",
       "ok": false,
       "y": "Checked only one rule at the boundary."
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
     "id": "u4-p8-f1",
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
     "id": "u4-p8-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Three pieces",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "Graph $f(x) = \\begin{cases} -x & x < 0 \\\\ \\sqrt{x} & 0 \\le x \\le 4 \\\\ 2 & x > 4 \\end{cases}$.",
       "sol": [
        {
         "p": "Three rules, three regions: find the value of each rule at every boundary."
        },
        {
         "w": "At $x = 0$: $-x$ gives $0$ and $\\sqrt{0} = 0$",
         "r": "Check the first boundary.",
         "m": "M1",
         "rules": [
          [
           "Piecewise function",
           "use the rule whose part of the domain contains the input",
           "$0$ belongs to the middle piece"
          ]
         ],
         "y": "Each rule only describes the function on its own part, so the input decides which rule applies."
        },
        {
         "w": "At $x = 4$: $\\sqrt{4} = 2$, matching the constant $2$",
         "r": "Check the second boundary.",
         "m": "A1",
         "rules": [
          [
           "Meaning of an nth root",
           "$\\sqrt[n]{a} = b$ when $b^n = a$, with $b \\ge 0$ if $n$ is even",
           "$\\sqrt4 = 2$"
          ]
         ],
         "y": "A root undoes a power. Since $2^3 = 8$, the cube root of $8$ is $2$."
        },
        {
         "w": "A line falling to $(0, 0)$, then a root curve to $(4, 2)$, then a flat ray",
         "r": "Join the pieces.",
         "m": "A1"
        },
        {
         "w": "[[plot -5 8 -1 6 | seg -5,5 0,0 cc | fn sqrt(x) ; 0 4 | seg 4,2 8,2 cc | pt 0,0 s (0, 0) | pt 4,2 n (4, 2)]]",
         "r": "Draw the graph.",
         "m": "A1"
        },
        {
         "k": "No gap appears, since the pieces meet at both boundaries."
        }
       ],
       "ans": "A continuous graph through $(0, 0)$ and $(4, 2)$"
      }
     ],
     "marks": 4
    },
    {
     "id": "u4-p8-f3",
     "type": "frq",
     "level": "Advanced",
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
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 9,
   "title": "Evaluating and solving piecewise functions",
   "skills": "4.17",
   "topic": "Piecewise functions",
   "uses": [
    8,
    "u2.10"
   ],
   "goal": "Choose the right rule for each input, and keep only the solutions that fit their piece.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "u4-p9-m1",
     "type": "mcq",
     "kind": "First step",
     "stem": "For $f(x) = \\begin{cases} 2x & x < 3 \\\\ x - 1 & x \\ge 3 \\end{cases}$, what is $f(3)$?",
     "opts": [
      {
       "t": "$4$",
       "fb": "Adding or mixing the rules is not allowed.",
       "ok": false,
       "y": "Combined the two outputs."
      },
      {
       "t": "$2$",
       "fb": "$3$ belongs to the second rule.",
       "ok": true
      },
      {
       "t": "Both $6$ and $2$",
       "fb": "A function gives one value.",
       "ok": false,
       "y": "Applied both rules."
      },
      {
       "t": "$6$",
       "fb": "$x < 3$ does not include $3$.",
       "ok": false,
       "y": "Used the rule that excludes the input."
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
     "id": "u4-p9-m2",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "For $f(x) = \\begin{cases} x^2 & x < 0 \\\\ x - 1 & x \\ge 0 \\end{cases}$, which are all the solutions of $f(x) = 4$?",
     "opts": [
      {
       "t": "$x = 5$ only",
       "fb": "The first piece also reaches $4$.",
       "ok": false,
       "y": "Solved only one piece."
      },
      {
       "t": "$x = -2$ and $x = 5$",
       "fb": "Each is found in its own piece.",
       "ok": true
      },
      {
       "t": "$x = 2$ and $x = 5$",
       "fb": "$2$ is not less than $0$.",
       "ok": false,
       "y": "Kept a root that is outside its piece."
      },
      {
       "t": "$x = \\pm 2$ and $x = 5$",
       "fb": "Only the negative root lies in $x < 0$.",
       "ok": false,
       "y": "Forgot to test each root against its domain."
      }
     ],
     "sol": [
      {
       "p": "Solve each rule, then keep a solution only if it lies in that rule's domain."
      },
      {
       "f": "[[plot -4 7 -2 7 | grid | fn x^2 ; -2.6 0 | fn x-1 ; 0 7 | dots 0,-1 | ha 4 | pt -2,4 ne (−2, 4) | pt 5,4 se (5, 4) | open 0,0]]",
       "c": "The dashed line $y = 4$ meets each piece once."
      },
      {
       "w": "$x^2 = 4$ with $x < 0$ gives $x = -2$; $x - 1 = 4$ with $x \\ge 0$ gives $x = 5$",
       "r": "Solve both pieces.",
       "rules": [
        [
         "Piecewise function",
         "use the rule whose part of the domain contains the input",
         "test each answer against its domain"
        ]
       ],
       "y": "Each rule only describes the function on its own part, so the input decides which rule applies."
      },
      {
       "k": "The two solutions sit on different pieces and both reach the height $4$."
      }
     ],
     "marks": 1
    },
    {
     "id": "u4-p9-m3",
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
       "t": "None",
       "fb": "The first piece gives $x = 4$ and the second $x = 1$, both outside their own pieces.",
       "ok": true
      },
      {
       "t": "One, $x = 1$",
       "fb": "$1$ is not at least $2$.",
       "ok": false,
       "y": "Accepted the other rejected answer."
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
     "id": "u4-p9-f1",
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
     "id": "u4-p9-f2",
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
     "id": "u4-p9-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "A composite hidden inside",
     "stem": "Let $f(x) = \\begin{cases} 5 - x & x < 2 \\\\ x^2 - 5x + 4 & x \\ge 2 \\end{cases}$.",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "Show that $f(x) = 0$ has exactly one solution, $x = 4$.",
       "sol": [
        {
         "p": "Solve both rules for zero and reject any root that is outside its interval."
        },
        {
         "f": "[[plot -4 7 -4 9 | grid | fn 5-x ; -4 2 | open 2,3 | fn x^2-5*x+4 ; 2 6 | pt 2,-2 sw (2, −2) | pt 4,0 nw (4, 0)]]",
         "c": "The graph reaches the $x$-axis only once."
        },
        {
         "w": "$5 - x = 0$ gives $x = 5$, which is not less than $2$",
         "r": "Test the first piece and reject its root.",
         "m": "M1A1",
         "rules": [
          [
           "Piecewise function",
           "use the rule whose part of the domain contains the input",
           "$x < 2$ rejects $5$"
          ]
         ],
         "y": "Each rule only describes the function on its own part, so the input decides which rule applies."
        },
        {
         "w": "$x^2 - 5x + 4 = (x - 1)(x - 4) = 0$",
         "r": "Factor the second rule.",
         "m": "M1",
         "rules": [
          [
           "Factoring a trinomial",
           "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
           "product $4$, sum $-5$"
          ]
         ],
         "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
        },
        {
         "w": "$x = 1$ is not in $x \\ge 2$, so reject it",
         "r": "Check the first root.",
         "m": "R1",
         "rules": [
          [
           "Extraneous solution",
           "test each answer in the equation as first written, and reject any that fails",
           "outside the second piece"
          ]
         ],
         "y": "Splitting into cases drops a condition, so a case can produce a number that does not fit the first equation."
        },
        {
         "w": "$x = 4$ only",
         "r": "Keep the root that fits.",
         "m": "AG"
        },
        {
         "k": "Substituting $4$ into the second rule gives $16 - 20 + 4 = 0$."
        }
       ],
       "ans": "$x = 4$ is the only solution"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Solve $f(x) = 4$.",
       "sol": [
        {
         "p": "Again take the two rules in turn."
        },
        {
         "f": "[[plot -4 7 -4 9 | grid | fn 5-x ; -4 2 | open 2,3 | fn x^2-5*x+4 ; 2 6 | pt 2,-2 sw (2, −2) | ha 4 | pt 1,4 w (?, 4) | pt 5,4 e (?, 4)]]",
         "c": "The dashed line $y = 4$ meets each piece once."
        },
        {
         "w": "$5 - x = 4$ gives $x = 1$, which fits $x < 2$",
         "r": "Solve the first piece.",
         "m": "M1",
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
         "w": "$x^2 - 5x = 0$ gives $x = 0$ or $x = 5$",
         "r": "Solve the second piece.",
         "m": "A1",
         "rules": [
          [
           "Zero product property",
           "if $pq = 0$, then $p = 0$ or $q = 0$",
           "$x(x - 5) = 0$"
          ]
         ],
         "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
        },
        {
         "w": "$x = 1$ or $x = 5$, rejecting $0$",
         "r": "Keep the values that fit their pieces.",
         "m": "A1"
        },
        {
         "k": "Both inputs found send $f$ to $4$ when put into their own piece."
        }
       ],
       "ans": "$x = 1$ or $x = 5$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Hence solve $f(f(x)) = 0$.",
       "sol": [
        {
         "p": "The only input that gives $0$ is $4$, so the inside must equal $4$."
        },
        {
         "w": "$f(f(x)) = 0$ means $f(x) = 4$",
         "r": "Use part (a).",
         "m": "M1",
         "rules": [
          [
           "Composite function",
           "$(f \\circ g)(x) = f(g(x))$",
           "the inner value must be $4$"
          ]
         ],
         "y": "The inside function runs first, and its output becomes the input of the outside one."
        },
        {
         "w": "$x = 1$ or $x = 5$",
         "r": "Use part (b).",
         "m": "A1"
        },
        {
         "k": "Applying $f$ twice to $1$ and to $5$ lands on $0$ each time."
        }
       ],
       "ans": "$x = 1$ or $x = 5$"
      }
     ],
     "marks": 9
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 10,
   "title": "Composite functions",
   "skills": "4.18",
   "topic": "Composite and inverse functions",
   "uses": [
    2
   ],
   "goal": "Put one function inside another and evaluate or solve the result.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "u4-p10-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "If $f(x) = x + 3$ and $g(x) = x^2$, what is $(f \\circ g)(2)$?",
     "opts": [
      {
       "t": "$25$",
       "fb": "That is $(g \\circ f)(2)$.",
       "ok": false,
       "y": "Ran the functions in the other order."
      },
      {
       "t": "$9$",
       "fb": "That adds the two outputs.",
       "ok": false,
       "y": "Added the two functions."
      },
      {
       "t": "$7$",
       "fb": "First $g(2) = 4$, then $f(4) = 7$.",
       "ok": true
      },
      {
       "t": "$20$",
       "fb": "The functions are not multiplied.",
       "ok": false,
       "y": "Multiplied $f(2)$ by $g(2)$."
      }
     ],
     "sol": [
      {
       "p": "The circle means the right-hand function goes first."
      },
      {
       "f": "[[geo auto 330 90 | part 0,0 1.6,0 1.6,1.2 0,1.2 | name 0.8,0.6 2 | arr 1.7,0.6 3.4,0.6 | name 2.55,1.25 g | poly 3.5,0 5.1,0 5.1,1.2 3.5,1.2 | name 4.3,0.6 ? | arr 5.2,0.6 6.9,0.6 | name 6.05,1.25 f | part 7,0 8.6,0 8.6,1.2 7,1.2 | name 7.8,0.6 ?]]",
       "c": "The inside function acts first."
      },
      {
       "w": "$g(2) = 4$, then $f(4) = 7$",
       "r": "Work from the inside out.",
       "rules": [
        [
         "Composite function",
         "$(f \\circ g)(x) = f(g(x))$",
         "$f(g(x))$"
        ]
       ],
       "y": "The inside function runs first, and its output becomes the input of the outside one."
      },
      {
       "k": "The formula $f(g(x)) = x^2 + 3$ gives $7$ at $x = 2$."
      }
     ],
     "marks": 1
    },
    {
     "id": "u4-p10-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "If $f(x) = 2x$ and $g(x) = x - 5$, what is $(g \\circ f)(x)$?",
     "opts": [
      {
       "t": "$3x - 5$",
       "fb": "Composition puts one rule into the other.",
       "ok": false,
       "y": "Added the two rules."
      },
      {
       "t": "$2x^2 - 10x$",
       "fb": "Composition is not multiplication.",
       "ok": false,
       "y": "Multiplied the two rules."
      },
      {
       "t": "$2x - 10$",
       "fb": "That is $f(g(x))$.",
       "ok": false,
       "y": "Applied $g$ before $f$."
      },
      {
       "t": "$2x - 5$",
       "fb": "$f$ runs first, then subtract $5$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Identify which rule is inside the other."
      },
      {
       "f": "[[geo auto 330 90 | part 0,0 1.6,0 1.6,1.2 0,1.2 | name 0.8,0.6 x | arr 1.7,0.6 3.4,0.6 | name 2.55,1.25 f | poly 3.5,0 5.1,0 5.1,1.2 3.5,1.2 | name 4.3,0.6 2x | arr 5.2,0.6 6.9,0.6 | name 6.05,1.25 g | part 7,0 8.6,0 8.6,1.2 7,1.2 | name 7.8,0.6 ?]]",
       "c": "The inside function acts first."
      },
      {
       "w": "$g(f(x)) = g(2x) = 2x - 5$",
       "r": "Replace the $x$ in $g$.",
       "rules": [
        [
         "Composite function",
         "$(f \\circ g)(x) = f(g(x))$",
         "$f$ is inside"
        ]
       ],
       "y": "The inside function runs first, and its output becomes the input of the outside one."
      },
      {
       "k": "At $x = 4$, $f = 8$ and $g(8) = 3 = 2(4) - 5$."
      }
     ],
     "marks": 1
    },
    {
     "id": "u4-p10-m3",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "The table gives two functions.\n\n| $x$ ¦ $1$ ¦ $2$ ¦ $3$\n| $f(x)$ ¦ $3$ ¦ $1$ ¦ $2$\n| $g(x)$ ¦ $2$ ¦ $3$ ¦ $1$\n\nWhat is $f(g(2))$?",
     "opts": [
      {
       "t": "$3$",
       "fb": "That is $g(2)$ alone.",
       "ok": false,
       "y": "Stopped after the inner function."
      },
      {
       "t": "$1$",
       "fb": "That is $f(2)$.",
       "ok": false,
       "y": "Skipped the inner function."
      },
      {
       "t": "$6$",
       "fb": "The values are not multiplied.",
       "ok": false,
       "y": "Multiplied the two outputs."
      },
      {
       "t": "$2$",
       "fb": "$g(2) = 3$ and $f(3) = 2$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Read the table twice, inside first."
      },
      {
       "f": "[[geo auto 330 90 | part 0,0 1.6,0 1.6,1.2 0,1.2 | name 0.8,0.6 2 | arr 1.7,0.6 3.4,0.6 | name 2.55,1.25 g | poly 3.5,0 5.1,0 5.1,1.2 3.5,1.2 | name 4.3,0.6 ? | arr 5.2,0.6 6.9,0.6 | name 6.05,1.25 f | part 7,0 8.6,0 8.6,1.2 7,1.2 | name 7.8,0.6 ?]]",
       "c": "The output of $g$ is the input of $f$."
      },
      {
       "w": "$g(2) = 3$, then $f(3) = 2$",
       "r": "Follow the output into $f$.",
       "rules": [
        [
         "Composite function",
         "$(f \\circ g)(x) = f(g(x))$",
         "the inner output is $3$"
        ]
       ],
       "y": "The inside function runs first, and its output becomes the input of the outside one."
      },
      {
       "k": "The reversed order $g(f(2)) = g(1) = 2$ happens to give the same here."
      }
     ],
     "marks": 1
    },
    {
     "id": "u4-p10-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Both orders",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "For $f(x) = 2x - 1$ and $g(x) = x^2 + 3$, find $f(g(2))$.",
       "sol": [
        {
         "p": "The inner function acts first."
        },
        {
         "f": "[[geo auto 330 90 | part 0,0 1.6,0 1.6,1.2 0,1.2 | name 0.8,0.6 2 | arr 1.7,0.6 3.4,0.6 | name 2.55,1.25 g | poly 3.5,0 5.1,0 5.1,1.2 3.5,1.2 | name 4.3,0.6 ? | arr 5.2,0.6 6.9,0.6 | name 6.05,1.25 f | part 7,0 8.6,0 8.6,1.2 7,1.2 | name 7.8,0.6 ?]]",
         "c": "First $g$, then $f$."
        },
        {
         "w": "$g(2) = 7$",
         "r": "Evaluate the inside.",
         "m": "M1",
         "rules": [
          [
           "Composite function",
           "$(f \\circ g)(x) = f(g(x))$",
           "$g$ is inside"
          ]
         ],
         "y": "The inside function runs first, and its output becomes the input of the outside one."
        },
        {
         "w": "$f(7) = 13$",
         "r": "Put the result into $f$.",
         "m": "A1"
        },
        {
         "k": "$f(g(x)) = 2x^2 + 5$, which is $13$ at $x = 2$."
        }
       ],
       "ans": "$13$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find $g(f(2))$.",
       "sol": [
        {
         "p": "Swap the order: now $f$ acts first."
        },
        {
         "f": "[[geo auto 330 90 | part 0,0 1.6,0 1.6,1.2 0,1.2 | name 0.8,0.6 2 | arr 1.7,0.6 3.4,0.6 | name 2.55,1.25 f | poly 3.5,0 5.1,0 5.1,1.2 3.5,1.2 | name 4.3,0.6 ? | arr 5.2,0.6 6.9,0.6 | name 6.05,1.25 g | part 7,0 8.6,0 8.6,1.2 7,1.2 | name 7.8,0.6 ?]]",
         "c": "First $f$, then $g$."
        },
        {
         "w": "$f(2) = 3$",
         "r": "Evaluate the inside.",
         "m": "M1",
         "rules": [
          [
           "Composite function",
           "$(f \\circ g)(x) = f(g(x))$",
           "$f$ is inside"
          ]
         ],
         "y": "The inside function runs first, and its output becomes the input of the outside one."
        },
        {
         "w": "$g(3) = 12$",
         "r": "Put the result into $g$.",
         "m": "A1"
        },
        {
         "k": "The two orders give different numbers, $13$ and $12$."
        }
       ],
       "ans": "$12$"
      }
     ],
     "marks": 4
    },
    {
     "id": "u4-p10-f2",
     "type": "frq",
     "level": "On-level",
     "title": "A rule inside a rule",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "For $f(x) = x^2 - x$ and $g(x) = x + 3$, find $(f \\circ g)(x)$ in expanded form.",
       "sol": [
        {
         "p": "Replace every $x$ in $f$ by the whole of $g(x)$."
        },
        {
         "f": "[[geo auto 330 90 | part 0,0 1.6,0 1.6,1.2 0,1.2 | name 0.8,0.6 x | arr 1.7,0.6 3.4,0.6 | name 2.55,1.25 g | poly 3.5,0 6.3,0 6.3,1.2 3.5,1.2 | name 4.9,0.6 x + 3 | arr 6.4,0.6 8.1,0.6 | name 7.25,1.25 f | part 8.2,0 16.46,0 16.46,1.2 8.2,1.2 | name 12.33,0.6 (x + 3)² − (x + 3)]]",
         "c": "First $g$, then $f$."
        },
        {
         "w": "$(x + 3)^2 - (x + 3)$",
         "r": "Substitute $g(x)$ into $f$.",
         "m": "M1",
         "rules": [
          [
           "Composite function",
           "$(f \\circ g)(x) = f(g(x))$",
           "$f(g(x))$"
          ]
         ],
         "y": "The inside function runs first, and its output becomes the input of the outside one."
        },
        {
         "w": "$x^2 + 5x + 6$",
         "r": "Expand and collect.",
         "m": "A1",
         "rules": [
          [
           "Square of a binomial",
           "$(a \\pm b)^2 = a^2 \\pm 2ab + b^2$",
           "$a = x$, $b = 3$"
          ]
         ],
         "y": "The bracket times itself has four products: $a^2$, two matching products $ab$ with the same sign, and $b^2$."
        },
        {
         "k": "At $x = 0$: $f(3) = 6$, matching the constant $6$."
        }
       ],
       "ans": "$x^2 + 5x + 6$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Solve $(f \\circ g)(x) = 0$.",
       "sol": [
        {
         "p": "The composite is a quadratic that factors."
        },
        {
         "w": "$(x + 2)(x + 3) = 0$",
         "r": "Find the factors.",
         "m": "M1",
         "rules": [
          [
           "Factoring a trinomial",
           "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
           "product $6$, sum $5$"
          ]
         ],
         "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
        },
        {
         "w": "$x = -2$ or $x = -3$",
         "r": "Set each factor to zero.",
         "m": "A1"
        },
        {
         "k": "Working from the inside out, $-3$ becomes $0$ and then $f(0) = 0$."
        }
       ],
       "ans": "$x = -2$ or $x = -3$"
      }
     ],
     "marks": 4
    },
    {
     "id": "u4-p10-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "A domain to watch",
     "stem": "Let $f(x) = \\sqrt{x}$ and $g(x) = 10 - 2x$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the domain of $(f \\circ g)(x)$.",
       "sol": [
        {
         "p": "The output of $g$ becomes a radicand, so it may not be negative."
        },
        {
         "f": "[[geo auto 330 90 | part 0,0 1.6,0 1.6,1.2 0,1.2 | name 0.8,0.6 x | arr 1.7,0.6 3.4,0.6 | name 2.55,1.25 g | poly 3.5,0 7.14,0 7.14,1.2 3.5,1.2 | name 5.32,0.6 10 − 2x | arr 7.24,0.6 8.94,0.6 | name 8.09,1.25 f | part 9.04,0 13.94,0 13.94,1.2 9.04,1.2 | name 11.49,0.6 √(10 − 2x)]]",
         "c": "The number in the middle goes under the root, so it cannot be negative."
        },
        {
         "w": "$10 - 2x \\ge 0$",
         "r": "Require the inner output to be at least $0$.",
         "m": "M1",
         "rules": [
          [
           "Even root domain",
           "an even root needs $\\text{radicand} \\ge 0$",
           "radicand $g(x)$"
          ]
         ],
         "y": "No real number has a negative square or fourth power, so there is no real even root of a negative number."
        },
        {
         "w": "$x \\le 5$",
         "r": "Subtract $10$ and divide by $-2$.",
         "m": "A1",
         "rules": [
          [
           "Multiplying by a negative number",
           "if $a < b$ and $c < 0$, then $ac > bc$, and the same for dividing",
           "dividing by $-2$ reverses the sign"
          ]
         ],
         "y": "A negative factor flips the number line about $0$, so the order turns round: $2 < 3$ but $-2 > -3$."
        },
        {
         "k": "$x = 5$ gives $\\sqrt{0}$, and $x = 6$ would give $\\sqrt{-2}$."
        }
       ],
       "ans": "$x \\le 5$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Solve $(f \\circ g)(x) = 4$.",
       "sol": [
        {
         "p": "Undo the square root by squaring, then solve the linear equation."
        },
        {
         "w": "$10 - 2x = 16$",
         "r": "Square both sides.",
         "m": "M1",
         "rules": [
          [
           "Squaring both sides",
           "$A = B$ leads to $A^2 = B^2$, but not the other way round",
           "$\\sqrt{10 - 2x} = 4$"
          ]
         ],
         "y": "Opposite numbers have the same square, so squaring can let in answers that the first equation rejects. Check them."
        },
        {
         "w": "$x = -3$",
         "r": "Subtract $10$ and divide by $-2$.",
         "m": "A1"
        },
        {
         "k": "$\\sqrt{10 + 6} = 4$, and $-3$ lies in the domain."
        }
       ],
       "ans": "$x = -3$"
      }
     ],
     "marks": 4
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 11,
   "title": "Inverses from graphs and tables",
   "skills": "4.19, 4.20, 4.21, 4.22",
   "topic": "Composite and inverse functions",
   "uses": [
    1
   ],
   "goal": "Read an inverse from a table or a graph, and give its domain and range.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "u4-p11-m1",
     "type": "mcq",
     "kind": "Definition",
     "stem": "If $f(3) = 7$, what is $f^{-1}(7)$?",
     "opts": [
      {
       "t": "$\\dfrac17$",
       "fb": "$f^{-1}$ is not a reciprocal.",
       "ok": false,
       "y": "Read the $-1$ as a power."
      },
      {
       "t": "$-7$",
       "fb": "The inverse does not change signs.",
       "ok": false,
       "y": "Read the $-1$ as a negative."
      },
      {
       "t": "$3$",
       "fb": "The inverse takes the output back to the input.",
       "ok": true
      },
      {
       "t": "$7$",
       "fb": "That is what went into the inverse.",
       "ok": false,
       "y": "Repeated the input of the inverse."
      }
     ],
     "sol": [
      {
       "p": "An inverse reverses the arrow from input to output."
      },
      {
       "f": "[[geo auto 280 110 | poly 0,0 1.6,0 1.6,1.2 0,1.2 | poly 6,0 7.6,0 7.6,1.2 6,1.2 | name 0.8,0.6 3 | name 6.8,0.6 7 | arr 1.8,0.9 5.8,0.9 | arr 5.8,0.3 1.8,0.3 | name 3.8,1.5 f | name 3.8,-0.4 f⁻¹]]",
       "c": "The inverse goes back."
      },
      {
       "w": "$f(3) = 7$ means $f^{-1}(7) = 3$",
       "r": "Swap the pair.",
       "rules": [
        [
         "Inverse points",
         "$(a, b)$ on $f$ means $(b, a)$ on $f^{-1}$",
         "the point $(3, 7)$ becomes $(7, 3)$"
        ]
       ],
       "y": "The inverse runs the function backwards, so what went in now comes out."
      },
      {
       "k": "Applying $f$ to $3$ returns $7$, so the pair is consistent."
      }
     ],
     "marks": 1
    },
    {
     "id": "u4-p11-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "The function $f$ has domain $0 \\le x \\le 4$ and range $1 \\le y \\le 9$. What is the domain of $f^{-1}$?",
     "opts": [
      {
       "t": "$0 \\le x \\le 4$",
       "fb": "That is the range of $f^{-1}$.",
       "ok": false,
       "y": "Kept the domain unchanged."
      },
      {
       "t": "$\\dfrac19 \\le x \\le 1$",
       "fb": "Nothing is reciprocated.",
       "ok": false,
       "y": "Took reciprocals of the ends."
      },
      {
       "t": "$1 \\le x \\le 9$",
       "fb": "The outputs of $f$ become the inputs of $f^{-1}$.",
       "ok": true
      },
      {
       "t": "$-4 \\le x \\le 0$",
       "fb": "The inverse does not change signs.",
       "ok": false,
       "y": "Negated the numbers."
      }
     ],
     "sol": [
      {
       "p": "Swapping inputs and outputs swaps the two sets."
      },
      {
       "f": "[[geo auto 300 120 | poly 0,0 3,0 3,1.4 0,1.4 | poly 7,0 10,0 10,1.4 7,1.4 | name 1.5,0.7 0 to 4 | name 8.5,0.7 1 to 9 | arr 3.2,1 6.8,1 | arr 6.8,0.4 3.2,0.4 | name 5,1.6 f | name 5,-0.3 f⁻¹]]",
       "c": "What comes out of $f$ goes into $f^{-1}$."
      },
      {
       "w": "Domain of $f^{-1}$ $=$ range of $f$ $= 1 \\le x \\le 9$",
       "r": "Swap the sets.",
       "rules": [
        [
         "Inverse domain and range",
         "the domain of $f^{-1}$ is the range of $f$, and the range of $f^{-1}$ is the domain of $f$",
         "range of $f$ is $1$ to $9$"
        ]
       ],
       "y": "The inverse runs backwards, so the old outputs are the new inputs."
      },
      {
       "k": "A point such as $(0, 1)$ on $f$ gives $(1, 0)$ on $f^{-1}$, and $1$ is in the new domain."
      }
     ],
     "marks": 1
    },
    {
     "id": "u4-p11-m3",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "The point $(2, 5)$ is on the graph of $f$. Which point is on the graph of $f^{-1}$?",
     "opts": [
      {
       "t": "$(-2, -5)$",
       "fb": "That is a half turn.",
       "ok": false,
       "y": "Changed both signs."
      },
      {
       "t": "$\\left(\\dfrac12, \\dfrac15\\right)$",
       "fb": "Coordinates are not reciprocated.",
       "ok": false,
       "y": "Read the inverse as a reciprocal."
      },
      {
       "t": "$(5, 2)$",
       "fb": "Reflecting in $y = x$ swaps the coordinates.",
       "ok": true
      },
      {
       "t": "$(2, -5)$",
       "fb": "That reflects in the $x$-axis.",
       "ok": false,
       "y": "Reflected across the wrong line."
      }
     ],
     "sol": [
      {
       "p": "The inverse graph mirrors the original in one particular line."
      },
      {
       "f": "[[plot -1 7 -1 7 | dash 1,0 | pt 2,5 nw (2, 5) | pt 5,2 se (5, 2)]]",
       "c": ""
      },
      {
       "w": "Swap to $(5, 2)$",
       "r": "Reflect in $y = x$.",
       "rules": [
        [
         "Inverse graph",
         "the graph of $f^{-1}$ is the reflection of the graph of $f$ in the line $y = x$",
         "the line $y = x$"
        ]
       ],
       "y": "Swapping the two coordinates of a point gives its mirror image in the line $y = x$."
      },
      {
       "k": "The midpoint $(3.5, 3.5)$ of the two points lies on $y = x$."
      }
     ],
     "marks": 1
    },
    {
     "id": "u4-p11-f1",
     "type": "frq",
     "level": "Basic",
     "title": "From a table",
     "stem": "The table gives a function $f$.\n\n| $x$ ¦ $1$ ¦ $2$ ¦ $3$ ¦ $4$ ¦ $5$\n| $f(x)$ ¦ $8$ ¦ $5$ ¦ $3$ ¦ $2$ ¦ $1$",
     "parts": [
      {
       "label": "a",
       "marks": 1,
       "text": "Find $f^{-1}(5)$.",
       "sol": [
        {
         "p": "Look for $5$ among the outputs."
        },
        {
         "w": "$f(2) = 5$, so $f^{-1}(5) = 2$",
         "r": "Find the input with output $5$.",
         "m": "A1",
         "rules": [
          [
           "Inverse points",
           "$(a, b)$ on $f$ means $(b, a)$ on $f^{-1}$",
           "$(2, 5)$ on $f$"
          ]
         ],
         "y": "The inverse runs the function backwards, so what went in now comes out."
        },
        {
         "k": "Feeding $2$ into the table gives $5$."
        }
       ],
       "ans": "$2$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find $f^{-1}(f(4))$.",
       "sol": [
        {
         "p": "First evaluate the inside, then send it back."
        },
        {
         "w": "$f(4) = 2$",
         "r": "Read the table.",
         "m": "M1",
         "rules": [
          [
           "Function notation",
           "$f(a)$ is the output when the input is $a$",
           "input $4$"
          ]
         ],
         "y": "The brackets name what goes into the rule."
        },
        {
         "w": "$f^{-1}(2) = 4$",
         "r": "Find which input gives $2$.",
         "m": "A1",
         "rules": [
          [
           "Inverse functions",
           "$f(g(x)) = x$ and $g(f(x)) = x$",
           "$f^{-1}$ undoes $f$"
          ]
         ],
         "y": "Each function undoes the other, so doing both brings back the starting number."
        },
        {
         "k": "An inverse applied to its function always returns the starting number."
        }
       ],
       "ans": "$4$"
      }
     ],
     "marks": 3
    },
    {
     "id": "u4-p11-f2",
     "type": "frq",
     "level": "On-level",
     "title": "From a graph",
     "stem": "The graph of $f$ is the segment shown.\n\n[[plot -4 6 -5 11 | seg -2,-3 4,9 cc | pt -2,-3 se (−2, −3) | pt 4,9 nw (4, 9) | step 2 2]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "State the domain and range of $f^{-1}$.",
       "sol": [
        {
         "p": "Read the set of inputs and outputs of $f$ and swap them."
        },
        {
         "w": "Domain of $f^{-1}$: $-3 \\le x \\le 9$",
         "r": "Use the range of $f$.",
         "m": "A1",
         "rules": [
          [
           "Inverse domain and range",
           "the domain of $f^{-1}$ is the range of $f$, and the range of $f^{-1}$ is the domain of $f$",
           "range of $f$"
          ]
         ],
         "y": "The inverse runs backwards, so the old outputs are the new inputs."
        },
        {
         "w": "Range of $f^{-1}$: $-2 \\le y \\le 4$",
         "r": "Use the domain of $f$.",
         "m": "A1",
         "rules": [
          [
           "Inverse domain and range",
           "the domain of $f^{-1}$ is the range of $f$, and the range of $f^{-1}$ is the domain of $f$",
           "domain of $f$"
          ]
         ],
         "y": "The inverse runs backwards, so the old outputs are the new inputs."
        },
        {
         "k": "The endpoints $(-3, -2)$ and $(9, 4)$ belong to the inverse."
        }
       ],
       "ans": "Domain $-3 \\le x \\le 9$, range $-2 \\le y \\le 4$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find $f^{-1}(3)$.",
       "sol": [
        {
         "p": "Find the input of $f$ whose output is $3$."
        },
        {
         "f": "[[plot -4 6 -5 11 | seg -2,-3 4,9 cc | step 2 2 | guide 0,3 1,3 | guide 1,0 1,3 | pt 1,3 nw (?, 3) | pt -2,-3 se (−2, −3) | pt 4,9 nw (4, 9)]]",
         "c": "$f^{-1}(3)$ is the input with the output $3$."
        },
        {
         "w": "The line has slope $2$ and passes through $(0, 1)$",
         "r": "Find the rule of the segment.",
         "m": "M1",
         "rules": [
          [
           "Slope",
           "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
           "$(-2, -3)$ and $(4, 9)$"
          ]
         ],
         "y": "Slope is the change in $y$ for each step of $1$ in $x$, so share the total change in $y$ over the total change in $x$."
        },
        {
         "w": "$2x + 1 = 3$, so $f^{-1}(3) = 1$",
         "r": "Solve for the input.",
         "m": "A1"
        },
        {
         "k": "The segment passes through $(1, 3)$."
        }
       ],
       "ans": "$1$"
      }
     ],
     "marks": 4
    },
    {
     "id": "u4-p11-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Graph the inverse",
     "stem": "A relation $f$ consists of the points $(-3, 4)$, $(-1, 0)$, $(0, -2)$, $(2, 1)$ and $(3, 4)$.\n\n[[plot -5 6 -5 6 | grid | dots -3,4 -1,0 0,-2 2,1 3,4]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "List the points of the inverse relation and plot them.",
       "sol": [
        {
         "p": "Every point trades its coordinates."
        },
        {
         "w": "$(4, -3)$, $(0, -1)$, $(-2, 0)$, $(1, 2)$, $(4, 3)$",
         "r": "Swap the coordinates of each point.",
         "m": "M1",
         "rules": [
          [
           "Inverse points",
           "$(a, b)$ on $f$ means $(b, a)$ on $f^{-1}$",
           "each $(a, b)$ becomes $(b, a)$"
          ]
         ],
         "y": "The inverse runs the function backwards, so what went in now comes out."
        },
        {
         "w": "[[plot -5 6 -5 6 | grid | dash 1,0 | dots 4,-3 0,-1 -2,0 1,2 4,3]]",
         "r": "Plot them, with the line of reflection dashed.",
         "m": "A1"
        },
        {
         "k": "Each new point is the mirror image of an old one in the dashed line."
        }
       ],
       "ans": "$(4, -3)$, $(0, -1)$, $(-2, 0)$, $(1, 2)$, $(4, 3)$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "State the domain and range of the inverse.",
       "sol": [
        {
         "p": "The inverse swaps the two sets of the original relation."
        },
        {
         "w": "Domain $\\{-2, 0, 1, 4\\}$",
         "r": "List the new first coordinates.",
         "m": "A1",
         "rules": [
          [
           "Inverse domain and range",
           "the domain of $f^{-1}$ is the range of $f$, and the range of $f^{-1}$ is the domain of $f$",
           "the old range"
          ]
         ],
         "y": "The inverse runs backwards, so the old outputs are the new inputs."
        },
        {
         "w": "Range $\\{-3, -1, 0, 2, 3\\}$",
         "r": "List the new second coordinates.",
         "m": "A1",
         "rules": [
          [
           "Inverse domain and range",
           "the domain of $f^{-1}$ is the range of $f$, and the range of $f^{-1}$ is the domain of $f$",
           "the old domain"
          ]
         ],
         "y": "The inverse runs backwards, so the old outputs are the new inputs."
        },
        {
         "k": "The domain has four numbers because $4$ is repeated."
        }
       ],
       "ans": "Domain $\\{-2, 0, 1, 4\\}$, range $\\{-3, -1, 0, 2, 3\\}$"
      },
      {
       "label": "c",
       "marks": 1,
       "text": "Is the inverse a function? Explain.",
       "sol": [
        {
         "p": "Look for an input that now has two outputs."
        },
        {
         "w": "No, the input $4$ has outputs $-3$ and $3$",
         "r": "Give the pair that fails.",
         "m": "R1",
         "rules": [
          [
           "Horizontal line test",
           "the inverse is a function if no horizontal line meets the graph twice",
           "$f$ takes the value $4$ twice"
          ]
         ],
         "y": "A horizontal line is one output. Meeting the graph twice would mean the inverse gives two answers."
        },
        {
         "k": "A horizontal line through $y = 4$ meets the original points twice."
        }
       ],
       "ans": "No: $4$ gives both $-3$ and $3$"
      }
     ],
     "marks": 5
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 12,
   "title": "Finding inverses algebraically",
   "skills": "4.23",
   "topic": "Composite and inverse functions",
   "uses": [
    11,
    "u2.9"
   ],
   "goal": "Swap the variables and solve to find the inverse of a linear, quadratic or root function.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "u4-p12-m1",
     "type": "mcq",
     "kind": "First step",
     "stem": "What is the inverse of $f(x) = 3x - 6$?",
     "opts": [
      {
       "t": "$f^{-1}(x) = -3x + 6$",
       "fb": "That is $-f(x)$.",
       "ok": false,
       "y": "Changed all the signs."
      },
      {
       "t": "$f^{-1}(x) = \\dfrac{1}{3x - 6}$",
       "fb": "That is the reciprocal.",
       "ok": false,
       "y": "Read $f^{-1}$ as $1/f$."
      },
      {
       "t": "$f^{-1}(x) = \\dfrac{x + 6}{3}$",
       "fb": "Undo the subtraction, then the multiplication.",
       "ok": true
      },
      {
       "t": "$f^{-1}(x) = \\dfrac{x}{3} - 6$",
       "fb": "The $6$ is added back before dividing.",
       "ok": false,
       "y": "Undid the steps in the wrong order."
      }
     ],
     "sol": [
      {
       "p": "An inverse reverses each operation in the opposite order."
      },
      {
       "w": "$x = 3y - 6$, so $y = \\dfrac{x + 6}{3}$",
       "r": "Swap and solve.",
       "rules": [
        [
         "Finding an inverse",
         "write $y = f(x)$, swap $x$ and $y$, then solve for $y$",
         "$f(x) = 3x - 6$"
        ]
       ],
       "y": "The swap says that input and output have changed places, and solving for $y$ gives the rule for the new output."
      },
      {
       "f": "[[plot -7 8 -7 8 | grid | fn 3*x-6 | fn x/3+2 | fd x | pt 0,-6 e (0, −6) | pt -6,0 n (−6, 0)]]",
       "c": "The inverse is the reflection in the dashed line $y = x$."
      },
      {
       "k": "$f(4) = 6$ and the inverse sends $6$ back to $4$."
      }
     ],
     "marks": 1
    },
    {
     "id": "u4-p12-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "$f(x) = x^2 + 2$ for $x \\ge 0$. What is $f^{-1}(x)$?",
     "opts": [
      {
       "t": "$\\sqrt{x} - 2$",
       "fb": "The $2$ is removed before the root.",
       "ok": false,
       "y": "Took the root before undoing the addition."
      },
      {
       "t": "$\\sqrt{x - 2}$",
       "fb": "Subtract $2$, then take the positive root.",
       "ok": true
      },
      {
       "t": "$-\\sqrt{x - 2}$",
       "fb": "The domain of $f$ is $x \\ge 0$, so the output must be too.",
       "ok": false,
       "y": "Took the negative root."
      },
      {
       "t": "$\\dfrac{1}{x^2 + 2}$",
       "fb": "The $-1$ is not a power.",
       "ok": false,
       "y": "Wrote a reciprocal."
      }
     ],
     "sol": [
      {
       "p": "Solve for the old input and choose the root that matches its domain."
      },
      {
       "w": "$x = y^2 + 2$, so $y = \\sqrt{x - 2}$",
       "r": "Swap and solve for $y$.",
       "rules": [
        [
         "Finding an inverse",
         "write $y = f(x)$, swap $x$ and $y$, then solve for $y$",
         "$y \\ge 0$"
        ]
       ],
       "y": "The swap says that input and output have changed places, and solving for $y$ gives the rule for the new output."
      },
      {
       "f": "[[plot -1 9 -1 9 | grid | fn x^2+2 ; 0 2.64 | fn (x-2)^0.5 ; 2 9 | fd x | pt 0,2 e (0, 2) | pt 2,0 ne (2, 0)]]",
       "c": "The inverse is the reflection in the dashed line $y = x$."
      },
      {
       "k": "The function sends $3$ to $11$, and the inverse brings $11$ back to $3$."
      }
     ],
     "marks": 1
    },
    {
     "id": "u4-p12-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "Which is true of the inverse of $f(x) = (x - 1)^2$ for all real $x$?",
     "opts": [
      {
       "t": "It does not exist at all",
       "fb": "The relation exists; it is only not a function.",
       "ok": false,
       "y": "Confused a relation with a function."
      },
      {
       "t": "It is $1 + \\sqrt{x}$ with no restriction needed",
       "fb": "That ignores $x < 1$.",
       "ok": false,
       "y": "Kept one branch without saying so."
      },
      {
       "t": "It is not a function unless the domain of $f$ is restricted",
       "fb": "One output of $f$ comes from two inputs.",
       "ok": true
      },
      {
       "t": "It is $\\dfrac{1}{(x - 1)^2}$",
       "fb": "That is the reciprocal.",
       "ok": false,
       "y": "Read the inverse as a reciprocal."
      }
     ],
     "sol": [
      {
       "p": "Check whether two inputs share one output."
      },
      {
       "f": "[[plot -3 5 -1 7 | grid | fn (x-1)^2 | ha 1 | pt 0,1 w (0, 1) | pt 2,1 e (2, 1)]]",
       "c": "Two inputs give the output $1$, so there is no single way back."
      },
      {
       "w": "$f(0) = f(2) = 1$",
       "r": "Test a symmetric pair.",
       "rules": [
        [
         "Horizontal line test",
         "the inverse is a function if no horizontal line meets the graph twice",
         "the line $y = 1$ meets the graph twice"
        ]
       ],
       "y": "A horizontal line is one output. Meeting the graph twice would mean the inverse gives two answers."
      },
      {
       "k": "Restricting to $x \\ge 1$ leaves only one of those inputs."
      }
     ],
     "marks": 1
    },
    {
     "id": "u4-p12-m4",
     "type": "mcq",
     "kind": "First step",
     "stem": "$f(x) = (x + 3)^2 - 1$. Which restriction on the domain makes $f^{-1}$ a function?",
     "opts": [
      {
       "t": "$x \\ge -4$",
       "fb": "This still includes points on both sides of the vertex.",
       "ok": false,
       "y": "Cut the graph at an intercept instead of the vertex."
      },
      {
       "t": "$x \\ge 3$",
       "fb": "Find the $x$-value of the vertex first.",
       "ok": false,
       "y": "Changed the sign of the vertex's $x$-value and lost part of the branch."
      },
      {
       "t": "$x \\ge -3$",
       "fb": "One side of the vertex meets each height only once.",
       "ok": true
      },
      {
       "t": "$x \\ge -1$",
       "fb": "The split is made at an input, not at an output.",
       "ok": false,
       "y": "Used the height of the vertex as the boundary."
      }
     ],
     "sol": [
      {
       "p": "An inverse needs each output to come from one input, so split the parabola at its turning point."
      },
      {
       "w": "The vertex is $(-3, -1)$",
       "r": "Read the vertex form.",
       "rules": [
        [
         "Vertex form",
         "$y = a(x - h)^2 + k$, with vertex $(h, k)$",
         "$h = -3$, $k = -1$"
        ]
       ],
       "y": "$(x - h)^2$ is never negative and is $0$ only at $x = h$, so the turning point is there."
      },
      {
       "f": "[[plot -8 3 -3 8 | grid | fn (x+3)^2-1 ; -3 0 | fd (x+3)^2-1 ; -6 -3 | pt -3,-1 s (−3, −1)]]",
       "c": "Keep only one side of the vertex. Now each output comes from one input."
      },
      {
       "w": "$x \\ge -3$ keeps one side",
       "r": "Take the values from the vertex onward.",
       "rules": [
        [
         "Horizontal line test",
         "the inverse is a function if no horizontal line meets the graph twice",
         "no height is met twice on one side"
        ]
       ],
       "y": "A horizontal line is one output. Meeting the graph twice would mean the inverse gives two answers."
      },
      {
       "k": "With $x \\ge -3$, only $x = -2$ gives $0$; the other solution $-4$ is left out."
      }
     ],
     "marks": 1
    },
    {
     "id": "u4-p12-f1",
     "type": "frq",
     "level": "Basic",
     "title": "A linear inverse",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "For $f(x) = \\dfrac{x - 5}{4}$, find $f^{-1}(x)$.",
       "sol": [
        {
         "p": "Exchange the variables, then isolate $y$."
        },
        {
         "w": "$x = \\dfrac{y - 5}{4}$",
         "r": "Swap $x$ and $y$.",
         "m": "M1",
         "rules": [
          [
           "Finding an inverse",
           "write $y = f(x)$, swap $x$ and $y$, then solve for $y$",
           "$y = f(x)$"
          ]
         ],
         "y": "The swap says that input and output have changed places, and solving for $y$ gives the rule for the new output."
        },
        {
         "w": "$f^{-1}(x) = 4x + 5$",
         "r": "Multiply by $4$ and add $5$.",
         "m": "A1"
        },
        {
         "f": "[[plot -8 10 -8 10 | grid | fn (x-5)/4 | fn 4*x+5 | fd x | pt 5,0 s (5, 0) | pt 0,5 w (0, 5)]]",
         "c": "The inverse is the reflection in the dashed line $y = x$."
        },
        {
         "k": "$f(13) = 2$ and $4(2) + 5 = 13$."
        }
       ],
       "ans": "$f^{-1}(x) = 4x + 5$"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "Find $f^{-1}(3)$.",
       "sol": [
        {
         "p": "Use the rule just found."
        },
        {
         "w": "$4(3) + 5 = 17$",
         "r": "Substitute $x = 3$.",
         "m": "A1",
         "rules": [
          [
           "Function notation",
           "$f(a)$ is the output when the input is $a$",
           "input $3$"
          ]
         ],
         "y": "The brackets name what goes into the rule."
        },
        {
         "k": "Going forward again, $f(17)$ returns the $3$ we started with."
        }
       ],
       "ans": "$17$"
      }
     ],
     "marks": 3
    },
    {
     "id": "u4-p12-f2",
     "type": "frq",
     "level": "On-level",
     "title": "A root function",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "For $f(x) = \\sqrt{x + 4} + 1$, with $x \\ge -4$, find $f^{-1}(x)$ and state its domain.",
       "sol": [
        {
         "p": "Isolate the root before squaring, and take the domain from the range of $f$."
        },
        {
         "w": "$x = \\sqrt{y + 4} + 1$",
         "r": "Swap the variables.",
         "m": "M1",
         "rules": [
          [
           "Finding an inverse",
           "write $y = f(x)$, swap $x$ and $y$, then solve for $y$",
           "swap $x$ and $y$"
          ]
         ],
         "y": "The swap says that input and output have changed places, and solving for $y$ gives the rule for the new output."
        },
        {
         "w": "$(x - 1)^2 = y + 4$",
         "r": "Subtract $1$ and square both sides.",
         "m": "M1",
         "rules": [
          [
           "Squaring both sides",
           "$A = B$ leads to $A^2 = B^2$, but not the other way round",
           "$\\sqrt{y + 4} = x - 1$"
          ]
         ],
         "y": "Opposite numbers have the same square, so squaring can let in answers that the first equation rejects. Check them."
        },
        {
         "w": "$f^{-1}(x) = (x - 1)^2 - 4$",
         "r": "Subtract $4$.",
         "m": "A1"
        },
        {
         "w": "Domain $x \\ge 1$, the range of $f$",
         "r": "Use the outputs of $f$.",
         "m": "A1",
         "rules": [
          [
           "Inverse domain and range",
           "the domain of $f^{-1}$ is the range of $f$, and the range of $f^{-1}$ is the domain of $f$",
           "range of $f$ is $y \\ge 1$"
          ]
         ],
         "y": "The inverse runs backwards, so the old outputs are the new inputs."
        },
        {
         "f": "[[plot -6 8 -6 8 | grid | fn (x+4)^0.5+1 ; -4 8 | fn (x-1)^2-4 ; 1 4.46 | fd x | pt -4,1 n (−4, 1) | pt 1,-4 s (1, −4)]]",
         "c": "The inverse is the reflection in the dashed line $y = x$. It starts at $x = 1$."
        },
        {
         "k": "Sending $5$ through $f$ gives $4$, and the inverse brings $4$ back to $5$."
        }
       ],
       "ans": "$f^{-1}(x) = (x - 1)^2 - 4$, for $x \\ge 1$"
      }
     ],
     "marks": 4
    },
    {
     "id": "u4-p12-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "A restricted parabola",
     "stem": "Let $f(x) = (x - 3)^2 - 2$ for $x \\ge 3$.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find $f^{-1}(x)$.",
       "sol": [
        {
         "p": "Swap, then undo the shifts and the square, choosing the root that fits the domain."
        },
        {
         "w": "$x = (y - 3)^2 - 2$",
         "r": "Swap the variables.",
         "m": "M1",
         "rules": [
          [
           "Finding an inverse",
           "write $y = f(x)$, swap $x$ and $y$, then solve for $y$",
           "swap"
          ]
         ],
         "y": "The swap says that input and output have changed places, and solving for $y$ gives the rule for the new output."
        },
        {
         "w": "$y - 3 = \\sqrt{x + 2}$",
         "r": "Add $2$ and take the positive root, since $y \\ge 3$.",
         "m": "A1",
         "rules": [
          [
           "Square roots of a number",
           "$x^2 = a$ with $a > 0$ gives $x = \\pm\\sqrt{a}$",
           "$y - 3 \\ge 0$"
          ]
         ],
         "y": "A negative number squared is positive, so both signs give back $a$."
        },
        {
         "w": "$f^{-1}(x) = \\sqrt{x + 2} + 3$",
         "r": "Add $3$.",
         "m": "A1"
        },
        {
         "k": "The point $(5, 2)$ on $f$ reverses to $(2, 5)$ on the inverse."
        }
       ],
       "ans": "$f^{-1}(x) = \\sqrt{x + 2} + 3$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "State the domain and range of $f^{-1}$.",
       "sol": [
        {
         "p": "They are the range and domain of $f$ swapped."
        },
        {
         "w": "Domain $x \\ge -2$",
         "r": "The range of $f$ starts at $-2$.",
         "m": "A1",
         "rules": [
          [
           "Inverse domain and range",
           "the domain of $f^{-1}$ is the range of $f$, and the range of $f^{-1}$ is the domain of $f$",
           "range of $f$"
          ]
         ],
         "y": "The inverse runs backwards, so the old outputs are the new inputs."
        },
        {
         "w": "Range $y \\ge 3$",
         "r": "The domain of $f$ starts at $3$.",
         "m": "A1",
         "rules": [
          [
           "Inverse domain and range",
           "the domain of $f^{-1}$ is the range of $f$, and the range of $f^{-1}$ is the domain of $f$",
           "domain of $f$"
          ]
         ],
         "y": "The inverse runs backwards, so the old outputs are the new inputs."
        },
        {
         "k": "At $x = -2$ the inverse gives exactly $3$."
        }
       ],
       "ans": "Domain $x \\ge -2$, range $y \\ge 3$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Sketch $f$ and $f^{-1}$ on the same axes.",
       "sol": [
        {
         "p": "The graph of an inverse is the reflection of the graph of the function."
        },
        {
         "w": "Draw $f$ from $(3, -2)$ and $f^{-1}$ from $(-2, 3)$",
         "r": "Plot both starting points.",
         "m": "M1",
         "rules": [
          [
           "Inverse graph",
           "the graph of $f^{-1}$ is the reflection of the graph of $f$ in the line $y = x$",
           "reflection in $y = x$"
          ]
         ],
         "y": "Swapping the two coordinates of a point gives its mirror image in the line $y = x$."
        },
        {
         "w": "[[plot -4 9 -4 9 | fn (x-3)^2-2 ; 3 6 | fn sqrt(x+2)+3 ; -2 7 | dash 1,0 | pt 3,-2 se (3, −2) | pt -2,3 nw (−2, 3)]]",
         "r": "Draw both curves and the mirror line.",
         "m": "A1"
        },
        {
         "k": "The points $(5, 2)$ and $(2, 5)$ lie on the two curves."
        }
       ],
       "ans": "Two curves symmetric in $y = x$, starting at $(3, -2)$ and $(-2, 3)$"
      }
     ],
     "marks": 7
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 13,
   "title": "Linear regression",
   "skills": "4.24, 4.27",
   "topic": "Regression",
   "uses": [
    "u1.4"
   ],
   "goal": "Fit a line with the calculator, then judge the fit and use it with care.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "u4-p13-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "A data set has correlation coefficient $r = -0.93$. What does that mean?",
     "opts": [
      {
       "t": "A strong negative linear relationship",
       "fb": "The sign gives the direction and the size the strength.",
       "ok": true
      },
      {
       "t": "A weak relationship, since it is negative",
       "fb": "The sign says nothing about strength.",
       "ok": false,
       "y": "Read a negative sign as weak."
      },
      {
       "t": "$93\\%$ of the points lie on a line",
       "fb": "It does not count points.",
       "ok": false,
       "y": "Read $r$ as a share of points."
      },
      {
       "t": "A strong positive relationship",
       "fb": "The negative sign means $y$ tends to fall.",
       "ok": false,
       "y": "Ignored the sign."
      }
     ],
     "sol": [
      {
       "p": "Separate the sign of $r$ from its size."
      },
      {
       "f": "[[plot 0 9 0 10 | noxt | noyt | dots 1,8.6 2,8.1 2.6,6.9 3.4,7 4.2,5.4 5,5.3 5.8,3.8 6.6,3.6 7.4,2.1 | fd 9.8-1.02*x]]",
       "c": "An example. The points fall and stay close to a line."
      },
      {
       "w": "Negative and close to $1$ in size",
       "r": "Read both features.",
       "rules": [
        [
         "Correlation coefficient",
         "$-1 \\le r \\le 1$: the sign gives the direction, and $|r|$ near $1$ means a strong linear pattern",
         "$|r| = 0.93$"
        ]
       ],
       "y": "It measures how closely the points gather around one straight line."
      },
      {
       "k": "Falling points close to a line would give such a value."
      }
     ],
     "marks": 1
    },
    {
     "id": "u4-p13-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A line fits data for ages $5$ to $12$. Why is a prediction at age $40$ unreliable?",
     "opts": [
      {
       "t": "The calculator cannot compute it",
       "fb": "It computes it easily.",
       "ok": false,
       "y": "Blamed the tool."
      },
      {
       "t": "A line cannot be used for people",
       "fb": "Lines model many things.",
       "ok": false,
       "y": "Rejected the model type altogether."
      },
      {
       "t": "It goes far outside the data",
       "fb": "Nothing shows that the pattern continues.",
       "ok": true
      },
      {
       "t": "$40$ is not a whole multiple of $5$",
       "fb": "That has no effect.",
       "ok": false,
       "y": "Looked for an arithmetic pattern."
      }
     ],
     "sol": [
      {
       "p": "Compare the input with the range of the data."
      },
      {
       "f": "[[plot 0 45 0 340 | dots 5,108 6,115 7,121 8,127 9,133 10,139 11,144 12,151 | fn 6*x+78 ; 5 12 | fd 6*x+78 ; 12 43 | guide 40,0 40,318 | pt 40,318 nw (40, 318) | xl age | yl height (cm)]]",
       "c": "An example with heights. Far from the data the line gives $318$ cm, which is not possible."
      },
      {
       "w": "$40$ is far beyond $12$: extrapolation",
       "r": "Locate the input.",
       "rules": [
        [
         "Interpolation and extrapolation",
         "inside the data range: interpolation. Outside: extrapolation",
         "the data covers $5$ to $12$"
        ]
       ],
       "y": "The data only shows the pattern where it was measured, and nothing promises that it continues."
      },
      {
       "k": "A height model for children would give impossible values for adults."
      }
     ],
     "marks": 1
    },
    {
     "id": "u4-p13-m3",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "Ice cream sales and sunburns are strongly correlated. What follows?",
     "opts": [
      {
       "t": "There is no link at all",
       "fb": "The data show a link.",
       "ok": false,
       "y": "Rejected the correlation itself."
      },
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
     "id": "u4-p13-f1",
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
     "id": "u4-p13-f2",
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
     "id": "u4-p13-f3",
     "type": "frq",
     "level": "Advanced",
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
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 14,
   "title": "Quadratic and exponential regression",
   "skills": "4.25, 4.26, 4.27",
   "topic": "Regression",
   "uses": [
    13,
    7
   ],
   "goal": "Choose a model, fit it, and judge it with $R^2$ and the residuals.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "u4-p14-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Points rise to a peak and then fall in a smooth curve. Which regression fits best?",
     "opts": [
      {
       "t": "Linear",
       "fb": "A line cannot turn.",
       "ok": false,
       "y": "Chose a model that only rises or falls."
      },
      {
       "t": "Quadratic",
       "fb": "A parabola turns once.",
       "ok": true
      },
      {
       "t": "None can fit",
       "fb": "A quadratic has exactly this shape.",
       "ok": false,
       "y": "Gave up although a model matches."
      },
      {
       "t": "Exponential",
       "fb": "An exponential never turns back.",
       "ok": false,
       "y": "Chose a model that only grows or decays."
      }
     ],
     "sol": [
      {
       "p": "Match the shape of the data with the shape of a model."
      },
      {
       "f": "[[plot 0 9 0 10 | noxt | noyt | dots 1,2.6 2,5.1 3,7.2 4,8.1 5,8.4 6,7.4 7,5.6 8,2.7 | fd 8.4-0.48*(x-4.6)^2]]",
       "c": "An example. The curve has one turning point."
      },
      {
       "w": "One turning point suggests a quadratic model",
       "r": "Compare the shapes.",
       "rules": [
        [
         "Vertex of a parabola",
         "opens upward: the vertex is the lowest point; opens downward: the highest",
         "one turn"
        ]
       ],
       "y": "A parabola turns only once, and it turns at its vertex."
      },
      {
       "k": "A parabola opening downward has one highest point."
      }
     ],
     "marks": 1
    },
    {
     "id": "u4-p14-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A model has $R^2 = 0.98$. What does it mean?",
     "opts": [
      {
       "t": "The slope is $0.98$",
       "fb": "$R^2$ is not a slope.",
       "ok": false,
       "y": "Confused it with a coefficient."
      },
      {
       "t": "The prediction is right $98\\%$ of the time",
       "fb": "It is not a probability of being correct.",
       "ok": false,
       "y": "Read it as a success rate."
      },
      {
       "t": "The model accounts for about $98\\%$ of the variation in $y$",
       "fb": "$R^2$ measures explained variation.",
       "ok": true
      },
      {
       "t": "$98\\%$ of the points are on the curve",
       "fb": "It does not count points.",
       "ok": false,
       "y": "Read it as a count of points."
      }
     ],
     "sol": [
      {
       "p": "Recall what $R^2$ compares."
      },
      {
       "w": "$98\\%$ of the variation in $y$ is explained",
       "r": "Interpret.",
       "rules": [
        [
         "Coefficient of determination",
         "$R^2$ is the fraction of the variation in $y$ that the model accounts for",
         "$R^2 = 0.98$"
        ]
       ],
       "y": "It compares the scatter left around the model with the scatter around the mean."
      },
      {
       "k": "A perfect fit would give $1$."
      }
     ],
     "marks": 1
    },
    {
     "id": "u4-p14-m3",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "Two models are fitted to one data set. The residuals of model A are $0.2, -0.3, 0.1, -0.2$ and those of model B are $4, -5, 3, -6$. Which fits better?",
     "opts": [
      {
       "t": "Model B",
       "fb": "A residual is the gap between the data and the model.",
       "ok": false,
       "y": "Thought larger residuals mean a better fit."
      },
      {
       "t": "It cannot be told without the data",
       "fb": "The residuals already measure the misses.",
       "ok": false,
       "y": "Did not see that residuals describe the fit."
      },
      {
       "t": "Both equally, since each has two positive and two negative",
       "fb": "Compare how large the gaps are.",
       "ok": false,
       "y": "Compared the signs and not the sizes."
      },
      {
       "t": "Model A",
       "fb": "Its predictions are much closer to the data.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "A residual measures one miss, so compare the sizes of the misses."
      },
      {
       "w": "Model A misses by at most $0.3$ and model B by up to $6$",
       "r": "Compare sizes, ignoring signs.",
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
       "k": "A perfect model would have every residual equal to $0$."
      }
     ],
     "marks": 1
    },
    {
     "id": "u4-p14-f1",
     "type": "frq",
     "level": "Basic",
     "title": "A thrown object",
     "stem": "A video of a throw was tracked. The height $h$ m at time $t$ s is shown.\n\n| $t$ ¦ $0$ ¦ $0.5$ ¦ $1$ ¦ $1.5$ ¦ $2$ ¦ $2.5$\n| $h$ ¦ $1.2$ ¦ $6.1$ ¦ $8.6$ ¦ $8.4$ ¦ $5.9$ ¦ $1.0$",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find a quadratic model, with coefficients to 3 significant figures.",
       "sol": [
        {
         "p": "Data that rise and fall call for a quadratic regression."
        },
        {
         "w": "Run STAT, CALC, REG, X², on the two lists",
         "r": "Choose quadratic regression.",
         "m": "M1",
         "rules": [
          [
           "Vertex of a parabola",
           "opens upward: the vertex is the lowest point; opens downward: the highest",
           "one peak in the data"
          ]
         ],
         "y": "A parabola turns only once, and it turns at its vertex."
        },
        {
         "f": "[[plot 0 3 0 10 | fn -4.93*x^2+12.2*x+1.22 ; 0 2.57 | xl t (s) | yl h (m)]]",
         "c": "The model is a parabola that opens downward."
        },
        {
         "w": "$h = -4.93t^2 + 12.2t + 1.22$",
         "r": "Round the coefficients.",
         "m": "A1"
        },
        {
         "k": "At $t = 1$ the model gives $8.49$, near the measured $8.6$."
        }
       ],
       "ans": "$h = -4.93t^2 + 12.2t + 1.22$"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "State $R^2$.",
       "sol": [
        {
         "p": "The output screen shows it."
        },
        {
         "w": "$R^2 = 0.9997$",
         "r": "Read the value.",
         "m": "A1",
         "rules": [
          [
           "Coefficient of determination",
           "$R^2$ is the fraction of the variation in $y$ that the model accounts for",
           "nearly all variation explained"
          ]
         ],
         "y": "It compares the scatter left around the model with the scatter around the mean."
        },
        {
         "k": "The residuals are all below $0.1$ m."
        }
       ],
       "ans": "$R^2 = 0.9997$"
      }
     ],
     "marks": 3
    },
    {
     "id": "u4-p14-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Followers",
     "stem": "A page's followers $N$ after $t$ weeks are shown.\n\n| $t$ ¦ $0$ ¦ $1$ ¦ $2$ ¦ $3$ ¦ $4$\n| $N$ ¦ $200$ ¦ $262$ ¦ $338$ ¦ $445$ ¦ $580$",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find an exponential model $N = ab^t$.",
       "sol": [
        {
         "p": "The ratios of successive values are nearly equal, which suggests an exponential."
        },
        {
         "w": "Run STAT, CALC, REG, EXP, ab^x",
         "r": "Choose exponential regression.",
         "m": "M1",
         "rules": [
          [
           "Exponential function",
           "$y = ab^x$, where $a$ is the value at $x = 0$ and $b$ is the multiplier",
           "$N = ab^t$"
          ]
         ],
         "y": "Each step of $1$ in $x$ multiplies $y$ by $b$ once more, and $b^0 = 1$ leaves $a$ at the start."
        },
        {
         "w": "$N = 200(1.30)^t$",
         "r": "Round to 3 significant figures.",
         "m": "A1"
        },
        {
         "k": "$200(1.30)^4 = 571$, near $580$."
        }
       ],
       "ans": "$N = 200(1.30)^t$"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "What does $1.30$ tell you?",
       "sol": [
        {
         "p": "The base says how much each week multiplies the total."
        },
        {
         "w": "The followers grow by about $30\\%$ each week",
         "r": "Read the multiplier.",
         "m": "A1",
         "rules": [
          [
           "Exponential growth",
           "$y = a(1 + r)^t$, where $r$ is the rate as a decimal",
           "$1 + r = 1.30$"
          ]
         ],
         "y": "Keeping $100\\%$ and adding the rate multiplies the amount by $1 + r$ in every period."
        },
        {
         "k": "The table agrees: each week's count is roughly $1.3$ times the one before."
        }
       ],
       "ans": "About $30\\%$ more each week"
      },
      {
       "label": "c",
       "marks": 1,
       "text": "Predict the number after $7$ weeks.",
       "sol": [
        {
         "p": "Use the unrounded model on the calculator."
        },
        {
         "w": "$N(7) = 1290$, using unrounded values",
         "r": "Substitute $t = 7$.",
         "m": "A1",
         "rules": [
          [
           "Interpolation and extrapolation",
           "inside the data range: interpolation. Outside: extrapolation",
           "$7$ is beyond the data"
          ]
         ],
         "y": "The data only shows the pattern where it was measured, and nothing promises that it continues."
        },
        {
         "k": "Rounded values give $1255$, so rounding early matters."
        }
       ],
       "ans": "About $1290$ followers"
      }
     ],
     "marks": 4
    },
    {
     "id": "u4-p14-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "A cooling mug",
     "stem": "The temperature $y$ of a mug above room temperature, $t$ minutes after it is filled, is shown.\n\n| $t$ ¦ $0$ ¦ $2$ ¦ $4$ ¦ $6$ ¦ $8$\n| $y$ ¦ $90$ ¦ $66$ ¦ $49$ ¦ $36$ ¦ $27$",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find an exponential model.",
       "sol": [
        {
         "p": "Each two minutes multiplies by nearly the same number."
        },
        {
         "w": "Run exponential regression",
         "r": "Use ab^x.",
         "m": "M1",
         "rules": [
          [
           "Exponential function",
           "$y = ab^x$, where $a$ is the value at $x = 0$ and $b$ is the multiplier",
           "$y = ab^t$"
          ]
         ],
         "y": "Each step of $1$ in $x$ multiplies $y$ by $b$ once more, and $b^0 = 1$ leaves $a$ at the start."
        },
        {
         "w": "$y = 89.6(0.860)^t$",
         "r": "Round to 3 significant figures.",
         "m": "A1"
        },
        {
         "k": "$89.6(0.860)^4 = 49.0$, matching the table."
        }
       ],
       "ans": "$y = 89.6(0.860)^t$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "When is the mug $10$ degrees above room temperature?",
       "sol": [
        {
         "p": "Find where the model meets the value $10$."
        },
        {
         "f": "[[plot 0 20 0 100 | fn 89.6*0.86^x | ha 10 | guide 14.54,0 14.54,10 | pt 14.54,10 ne (?, 10) | xl t (min) | yl y (°C)]]",
         "c": "The time is where the curve reaches the dashed line."
        },
        {
         "w": "Graph the model and $y = 10$, then G-Solv, ISCT",
         "r": "Find the crossing.",
         "m": "M1",
         "rules": [
          [
           "Intersections",
           "$f(x) = g(x)$ where the two graphs meet; the solutions are the $x$-values",
           "model equals $10$"
          ]
         ],
         "y": "At a meeting point both graphs have the same height for the same input."
        },
        {
         "w": "$t = 14.5$ minutes",
         "r": "Read the point.",
         "m": "A1"
        },
        {
         "k": "Just after $t = 8$ the table shows $27$, so reaching $10$ several minutes later is sensible."
        }
       ],
       "ans": "After about $14.5$ minutes"
      },
      {
       "label": "c",
       "marks": 3,
       "text": "A linear model for the same data is $y = -7.8t + 84.8$. Every residual of the exponential model is smaller than $0.5$ in size. Find the residuals of the linear model at $t = 0$ and $t = 4$, then say which model is better.",
       "sol": [
        {
         "p": "Work out where the line misses, and compare with the size of the exponential model's misses."
        },
        {
         "w": "Predicted by the line: $84.8$ at $t = 0$ and $53.6$ at $t = 4$",
         "r": "Substitute into the line.",
         "m": "M1",
         "rules": [
          [
           "Point on a line",
           "a point is on a line when its coordinates make the equation true",
           "on the linear model"
          ]
         ],
         "y": "The line is the picture of every pair $(x, y)$ that satisfies the equation."
        },
        {
         "w": "Residuals $90 - 84.8 = 5.2$ and $49 - 53.6 = -4.6$",
         "r": "Subtract from the measured values.",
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
         "w": "The exponential model, since its residuals are much smaller",
         "r": "Compare the sizes.",
         "m": "R1"
        },
        {
         "k": "The line is too low at the start and too high in the middle, which shows that the data curve."
        }
       ],
       "ans": "$5.2$ and $-4.6$; the exponential model is better"
      }
     ],
     "marks": 7
    }
   ],
   "calc": true,
   "mai": false
  }
 ],
 "set": [
  {
   "id": "u4-a-s-m1",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "A function is defined by $f(x) = \\dfrac{12}{x - 5}$. Which value is **not** in its domain?",
   "opts": [
    {
     "t": "$-5$",
     "fb": "The denominator is $-10$ there.",
     "ok": false,
     "y": "Changed the sign of the excluded value."
    },
    {
     "t": "$5$",
     "fb": "At $x = 5$ the denominator is $0$.",
     "ok": true
    },
    {
     "t": "$12$",
     "fb": "That gives $\\dfrac{12}{7}$.",
     "ok": false,
     "y": "Took the numerator as the problem value."
    },
    {
     "t": "$0$",
     "fb": "$f(0) = -\\dfrac{12}{5}$ exists.",
     "ok": false,
     "y": "Excluded zero itself rather than what makes the denominator zero."
    }
   ],
   "sol": [
    {
     "p": "A fraction fails only when its bottom is zero."
    },
    {
     "f": "[[plot -4 14 -14 14 | grid | fn 12/(x-5) ; -4 4.15 | fn 12/(x-5) ; 5.85 14 | vd 5]]",
     "c": "The graph has no point at $x = 5$."
    },
    {
     "w": "$x - 5 = 0$ gives $x = 5$",
     "r": "Find what makes the denominator vanish.",
     "rules": [
      [
       "Domain and range",
       "domain: all the inputs ($x$-values); range: all the outputs ($y$-values)",
       "the input $5$ has no output"
      ]
     ],
     "y": "The domain is read along the horizontal axis and the range along the vertical one."
    },
    {
     "k": "Any other number, such as $6$, gives an ordinary value."
    }
   ],
   "marks": 1,
   "pages": [
    1
   ],
   "calc": false
  },
  {
   "id": "u4-a-s-m2",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "$p(x) = 4x - 7$ and $q(x) = 2x + 3$. What is $(p - q)(x)$?",
   "opts": [
    {
     "t": "$6x - 4$",
     "fb": "That is the sum.",
     "ok": false,
     "y": "Added the functions."
    },
    {
     "t": "$2x - 4$",
     "fb": "The $+3$ must be subtracted too.",
     "ok": false,
     "y": "Changed the sign of only the first term."
    },
    {
     "t": "$2x - 10$",
     "fb": "Every term of $q$ is subtracted.",
     "ok": true
    },
    {
     "t": "$-2x + 10$",
     "fb": "That is $q - p$.",
     "ok": false,
     "y": "Subtracted in the wrong order."
    }
   ],
   "sol": [
    {
     "p": "Put brackets around the second function before removing them."
    },
    {
     "w": "$(4x - 7) - (2x + 3) = 2x - 10$",
     "r": "Subtract each term.",
     "rules": [
      [
       "Adding functions",
       "$(f \\pm g)(x) = f(x) \\pm g(x)$",
       "$p - q$"
      ]
     ],
     "y": "Both functions take the same input, and then their two outputs are added or subtracted."
    },
    {
     "k": "At $x = 0$ the values are $-7$ and $3$, with difference $-10$."
    }
   ],
   "marks": 1,
   "pages": [
    2
   ],
   "calc": false
  },
  {
   "id": "u4-a-s-m3",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "What is $\\sqrt[3]{-27} + \\sqrt{49}$?",
   "opts": [
    {
     "t": "$4$",
     "fb": "The cube root is $-3$ and the square root is $7$.",
     "ok": true
    },
    {
     "t": "It does not exist",
     "fb": "Cube roots of negative numbers exist.",
     "ok": false,
     "y": "Treated a cube root like a square root."
    },
    {
     "t": "$10$",
     "fb": "The cube root of a negative number is negative.",
     "ok": false,
     "y": "Dropped the sign of the cube root."
    },
    {
     "t": "$-10$",
     "fb": "The square root symbol gives the positive value.",
     "ok": false,
     "y": "Made the square root negative."
    }
   ],
   "sol": [
    {
     "p": "Evaluate each root separately."
    },
    {
     "w": "$-3 + 7 = 4$",
     "r": "Add the two roots.",
     "rules": [
      [
       "Meaning of an nth root",
       "$\\sqrt[n]{a} = b$ when $b^n = a$, with $b \\ge 0$ if $n$ is even",
       "$(-3)^3 = -27$"
      ]
     ],
     "y": "A root undoes a power. Since $2^3 = 8$, the cube root of $8$ is $2$."
    },
    {
     "k": "Cubing $-3$ returns $-27$ and squaring $7$ returns $49$."
    }
   ],
   "marks": 1,
   "pages": [
    3
   ],
   "calc": false
  },
  {
   "id": "u4-a-s-m4",
   "type": "mcq",
   "kind": "First step",
   "stem": "The graph of $y = x^2$ is changed to $y = (x + 4)^2$. How has it moved?",
   "opts": [
    {
     "t": "$4$ units up",
     "fb": "The number is inside the bracket, so it changes $x$.",
     "ok": false,
     "y": "Treated an inside change as an outside one."
    },
    {
     "t": "$4$ units left",
     "fb": "The vertex is where $x + 4 = 0$.",
     "ok": true
    },
    {
     "t": "$4$ units down",
     "fb": "The height of the vertex stays $0$.",
     "ok": false,
     "y": "Moved the graph vertically."
    },
    {
     "t": "$4$ units right",
     "fb": "The vertex is now at $x = -4$.",
     "ok": false,
     "y": "Read the sign inside as the direction."
    }
   ],
   "sol": [
    {
     "p": "A number added to the input moves the graph sideways."
    },
    {
     "f": "[[plot -8 4 -1 9 | grid | fd x^2 | fn (x+4)^2 | guide 0,0 -4,0 | pt 0,0 se (0, 0) | pt -4,0 s (h, 0)]]",
     "c": "Let $h$ be the $x$-coordinate of the new vertex. The dashed graph moves to the left."
    },
    {
     "w": "$x + 4 = x - (-4)$, so $h = -4$",
     "r": "Match the general form.",
     "rules": [
      [
       "Shifting a graph",
       "$f(x) + k$ moves it up $k$, and $f(x - h)$ moves it right $h$",
       "$h = -4$"
      ]
     ],
     "y": "Adding outside changes each output; taking from $x$ makes the same output happen later."
    },
    {
     "k": "The point $(-4, 0)$ lies on the new curve."
    }
   ],
   "marks": 1,
   "pages": [
    4
   ],
   "calc": false
  },
  {
   "id": "u4-a-s-m5",
   "type": "mcq",
   "kind": "Definition",
   "stem": "Which line is a horizontal asymptote of $y = 5 \\cdot 2^x + 6$?",
   "opts": [
    {
     "t": "$y = 6$",
     "fb": "The power term shrinks to zero.",
     "ok": true
    },
    {
     "t": "$y = 5$",
     "fb": "The $5$ multiplies the power.",
     "ok": false,
     "y": "Took the multiplier."
    },
    {
     "t": "$x = 6$",
     "fb": "A horizontal line has the form $y =$ a number.",
     "ok": false,
     "y": "Named a vertical line."
    },
    {
     "t": "$y = 11$",
     "fb": "That is the value at $x = 0$.",
     "ok": false,
     "y": "Read the $y$-intercept."
    }
   ],
   "sol": [
    {
     "p": "Ask what the output settles toward."
    },
    {
     "f": "[[plot -5 2 -2 20 | grid | fn 5*2^x+6 | ha 6 | pt 0,11 w (0, 11)]]",
     "c": "To the left the curve gets closer and closer to the dashed line."
    },
    {
     "w": "$5 \\cdot 2^x \\to 0$ as $x$ decreases",
     "r": "Watch the power term.",
     "rules": [
      [
       "Exponential asymptote",
       "$y = ab^x + k$ has the horizontal asymptote $y = k$",
       "$k = 6$"
      ]
     ],
     "y": "The power $b^x$ gets as close to $0$ as you like but never reaches it, so $y$ gets close to $k$."
    },
    {
     "k": "At $x = -8$ the value is about $6.02$."
    }
   ],
   "marks": 1,
   "pages": [
    6
   ],
   "calc": false
  },
  {
   "id": "u4-a-s-m6",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "For $h(x) = \\begin{cases} 3x & x < 1 \\\\ x + 4 & x \\ge 1 \\end{cases}$, what is $h(1)$?",
   "opts": [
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
    },
    {
     "t": "Undefined",
     "fb": "$x = 1$ lies in the second domain.",
     "ok": false,
     "y": "Thought the boundary belongs to neither."
    },
    {
     "t": "$3$",
     "fb": "The first rule is only for $x < 1$.",
     "ok": false,
     "y": "Used the piece with the open end."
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
    8
   ],
   "calc": false
  },
  {
   "id": "u4-a-s-m7",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "$f(x) = x - 6$ and $g(x) = x^2$. Which is $(g \\circ f)(x)$?",
   "opts": [
    {
     "t": "$x^2 - 6$",
     "fb": "That is $f(g(x))$.",
     "ok": false,
     "y": "Composed in the wrong order."
    },
    {
     "t": "$x^2 + x - 6$",
     "fb": "That is a sum.",
     "ok": false,
     "y": "Added the functions."
    },
    {
     "t": "$x^2 (x - 6)$",
     "fb": "That is a product.",
     "ok": false,
     "y": "Multiplied the functions."
    },
    {
     "t": "$(x - 6)^2$",
     "fb": "$g$ acts on the output of $f$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "The function written nearest to $x$ acts first."
    },
    {
     "f": "[[geo auto 330 90 | part 0,0 1.6,0 1.6,1.2 0,1.2 | name 0.8,0.6 x | arr 1.7,0.6 3.4,0.6 | name 2.55,1.25 f | poly 3.5,0 6.3,0 6.3,1.2 3.5,1.2 | name 4.9,0.6 x − 6 | arr 6.4,0.6 8.1,0.6 | name 7.25,1.25 g | part 8.2,0 12.26,0 12.26,1.2 8.2,1.2 | name 10.23,0.6 (x − 6)²]]",
     "c": "The inside function acts first."
    },
    {
     "w": "$g(f(x)) = (x - 6)^2$",
     "r": "Put $f(x)$ into $g$.",
     "rules": [
      [
       "Composite function",
       "$(f \\circ g)(x) = f(g(x))$",
       "$g(f(x))$"
      ]
     ],
     "y": "The inside function runs first, and its output becomes the input of the outside one."
    },
    {
     "k": "Trying the number $7$ gives $1$ after subtracting, and squaring keeps it $1$."
    }
   ],
   "marks": 1,
   "pages": [
    10
   ],
   "calc": false
  },
  {
   "id": "u4-a-s-m8",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "A function $f$ has $f(3) = 8$ and $f(8) = -2$. What is $f^{-1}(8)$?",
   "opts": [
    {
     "t": "$-2$",
     "fb": "That is $f(8)$.",
     "ok": false,
     "y": "Evaluated the function instead of reversing it."
    },
    {
     "t": "$\\dfrac18$",
     "fb": "The small $-1$ is not an exponent.",
     "ok": false,
     "y": "Took a reciprocal."
    },
    {
     "t": "$-8$",
     "fb": "An inverse does not change the sign.",
     "ok": false,
     "y": "Negated the value."
    },
    {
     "t": "$3$",
     "fb": "The input that produced $8$ is $3$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "An inverse reads the function backwards."
    },
    {
     "f": "[[geo auto 280 110 | poly 0,0 1.6,0 1.6,1.2 0,1.2 | poly 6,0 7.6,0 7.6,1.2 6,1.2 | name 0.8,0.6 3 | name 6.8,0.6 8 | arr 1.8,0.9 5.8,0.9 | arr 5.8,0.3 1.8,0.3 | name 3.8,1.5 f | name 3.8,-0.4 f⁻¹]]",
     "c": "The inverse goes back."
    },
    {
     "w": "$f(3) = 8$, so $f^{-1}(8) = 3$",
     "r": "Swap input and output.",
     "rules": [
      [
       "Inverse points",
       "$(a, b)$ on $f$ means $(b, a)$ on $f^{-1}$",
       "$(3, 8)$"
      ]
     ],
     "y": "The inverse runs the function backwards, so what went in now comes out."
    },
    {
     "k": "Applying $f$ to the answer gives back $8$."
    }
   ],
   "marks": 1,
   "pages": [
    11
   ],
   "calc": false
  },
  {
   "id": "u4-a-s-m9",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "A regression line has $r = -0.96$. What does this show?",
   "opts": [
    {
     "t": "A strong negative linear association",
     "fb": "The value is close to $-1$.",
     "ok": true
    },
    {
     "t": "$96\\%$ of the points lie below the line",
     "fb": "$r$ does not count points.",
     "ok": false,
     "y": "Read $r$ as a percentage of points."
    },
    {
     "t": "The slope of the line is $-0.96$",
     "fb": "$r$ measures fit, not slope.",
     "ok": false,
     "y": "Confused $r$ with the slope."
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
    13
   ],
   "calc": true
  },
  {
   "id": "u4-a-s-m10",
   "type": "mcq",
   "kind": "First step",
   "stem": "The data points increase, and each value is about twice the one before at equal steps. Which model should be tried first?",
   "opts": [
    {
     "t": "Exponential",
     "fb": "A constant ratio is the mark of an exponential.",
     "ok": true
    },
    {
     "t": "Linear",
     "fb": "A line adds the same amount each step.",
     "ok": false,
     "y": "Looked for a constant difference although the values double."
    },
    {
     "t": "Constant",
     "fb": "The values are clearly changing.",
     "ok": false,
     "y": "Ignored the growth."
    },
    {
     "t": "Quadratic",
     "fb": "Its differences change, but its ratios are not constant.",
     "ok": false,
     "y": "Chose a curve without checking ratios."
    }
   ],
   "sol": [
    {
     "p": "Compare how consecutive values are related."
    },
    {
     "w": "A constant ratio near $2$ suggests $y = ab^x$",
     "r": "Test the ratios.",
     "rules": [
      [
       "Exponential function",
       "$y = ab^x$, where $a$ is the value at $x = 0$ and $b$ is the multiplier",
       "$b$ about $2$"
      ]
     ],
     "y": "Each step of $1$ in $x$ multiplies $y$ by $b$ once more, and $b^0 = 1$ leaves $a$ at the start."
    },
    {
     "k": "Doubling each step is the same as multiplying by $2$ repeatedly."
    }
   ],
   "marks": 1,
   "pages": [
    14
   ],
   "calc": true
  },
  {
   "id": "u4-a-s-m11",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "The graph of $f$ is shown. For which values of $x$ is $f(x)$ positive?\n\n[[plot -4 6 -6 6 | grid | fn -(x-1)^2+4 | pt 1,4 n (1, 4) | pt -1,0 nw −1 | pt 3,0 ne 3]]",
   "opts": [
    {
     "t": "$0 < y < 4$",
     "fb": "The question asks for values of $x$.",
     "ok": false,
     "y": "Gave outputs instead of inputs."
    },
    {
     "t": "$x < -1$ or $x > 3$",
     "fb": "Look at the sign of the height there.",
     "ok": false,
     "y": "Gave where the function is negative."
    },
    {
     "t": "$-1 < x < 3$",
     "fb": "The curve is above the axis between its intercepts.",
     "ok": true
    },
    {
     "t": "$x < 1$",
     "fb": "That is where the curve is rising.",
     "ok": false,
     "y": "Confused positive with increasing."
    }
   ],
   "sol": [
    {
     "p": "Positive means the graph is above the $x$-axis."
    },
    {
     "f": "[[plot -4 6 -6 6 | grid | fn -(x-1)^2+4 | seg -1,0 3,0 oo | pt 1,4 n (1, 4) | tag -1,0 nw −1 | tag 3,0 ne 3 | tag 1,1.6 n +]]",
     "c": "The part above the axis is between the open circles."
    },
    {
     "w": "Above the axis for $-1 < x < 3$",
     "r": "Read between the intercepts.",
     "rules": [
      [
       "Zeros of a function",
       "the $x$-intercepts of $y = f(x)$ are the solutions of $f(x) = 0$",
       "the zeros are $-1$ and $3$"
      ]
     ],
     "y": "The height of the graph is the output, and it is $0$ exactly on the $x$-axis."
    },
    {
     "k": "A test value inside, $0$, gives height $3$, while $4$ lies outside and gives $-5$."
    }
   ],
   "marks": 1,
   "pages": [
    1
   ],
   "calc": false
  },
  {
   "id": "u4-a-s-m12",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "$g(x) = (x - 5)^2$ for $x \\le 5$. What is $g^{-1}(x)$?",
   "opts": [
    {
     "t": "$\\dfrac{1}{(x - 5)^2}$",
     "fb": "An inverse function is not a reciprocal.",
     "ok": false,
     "y": "Read $-1$ as a power."
    },
    {
     "t": "$\\sqrt{x} - 5$",
     "fb": "Undo the subtraction by adding.",
     "ok": false,
     "y": "Undid the operations in the wrong order."
    },
    {
     "t": "$5 - \\sqrt{x}$",
     "fb": "The outputs of $g^{-1}$ must be $5$ or less.",
     "ok": true
    },
    {
     "t": "$5 + \\sqrt{x}$",
     "fb": "Check which side of $5$ the domain keeps.",
     "ok": false,
     "y": "Took the positive root without looking at the domain."
    }
   ],
   "sol": [
    {
     "p": "Solve for the input, and let the domain of $g$ choose the root."
    },
    {
     "w": "$x = (y - 5)^2$, so $y - 5 = -\\sqrt{x}$",
     "r": "Swap and take the root that keeps $y \\le 5$.",
     "rules": [
      [
       "Inverse domain and range",
       "the domain of $f^{-1}$ is the range of $f$, and the range of $f^{-1}$ is the domain of $f$",
       "the range of $g^{-1}$ is $y \\le 5$"
      ]
     ],
     "y": "The inverse runs backwards, so the old outputs are the new inputs."
    },
    {
     "f": "[[plot -1 11 -1 11 | grid | fn (x-5)^2 ; 1.7 5 | fn 5-x^0.5 ; 0 11 | fd x | pt 5,0 s (5, 0) | pt 0,5 w (0, 5)]]",
     "c": "The inverse is the reflection in the dashed line. It goes down from $5$, so the root has a minus sign."
    },
    {
     "k": "Follow one point through: $g$ sends $3$ to $4$, and the inverse sends $4$ back to $3$."
    }
   ],
   "marks": 1,
   "pages": [
    12
   ],
   "calc": false
  },
  {
   "id": "u4-a-s-m13",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "$800$ dollars earns $2\\%$ per year, compounded every half year. Which gives the value after $t$ years?",
   "opts": [
    {
     "t": "$800(1.02)^{t/2}$",
     "fb": "There are more periods than years, not fewer.",
     "ok": false,
     "y": "Divided the time by the number of periods."
    },
    {
     "t": "$800(1.02)^{2t}$",
     "fb": "The yearly rate has to be shared between the two halves.",
     "ok": false,
     "y": "Used the yearly rate in every period."
    },
    {
     "t": "$800(1.01)^{t}$",
     "fb": "Count the periods in $t$ years.",
     "ok": false,
     "y": "Halved the rate but forgot there are two periods a year."
    },
    {
     "t": "$800(1.01)^{2t}$",
     "fb": "Each half year adds $1\\%$, twice a year.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "Find the rate for one period and the number of periods."
    },
    {
     "w": "Rate $0.01$, periods $2t$",
     "r": "Split the year in two.",
     "rules": [
      [
       "Compound interest",
       "$A = P\\left(1 + \\dfrac{r}{n}\\right)^{nt}$",
       "$P = 800$, $r = 0.02$, $n = 2$"
      ]
     ],
     "y": "Each of the $n$ periods in a year adds the fraction $\\dfrac{r}{n}$, so the amount is multiplied by $1 + \\dfrac{r}{n}$ once in every period."
    },
    {
     "k": "After one year the value is $816.08$, a little over $816$."
    }
   ],
   "marks": 1,
   "pages": [
    15
   ],
   "calc": true
  },
  {
   "id": "u4-a-s-f1",
   "type": "frq",
   "level": "On-level",
   "title": "Reading a graph",
   "stem": "The graph of $y = f(x)$ is shown.\n\n[[plot -2 9 -6 14 | fn x^2-6x+5 ; 0 7 | pt 0,5 ne (0, 5) | pt 3,-4 s (3, −4) | pt 7,12 nw (7, 12) | step 1 2]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "State the domain and the range of $f$.",
     "sol": [
      {
       "p": "Read across the graph for the inputs and up it for the outputs."
      },
      {
       "f": "[[plot -2 9 -6 14 | fn x^2-6*x+5 ; 0 7 | step 1 2 | seg 0,0 7,0 cc | guide 7,0 7,12 | guide 3,-4 0,-4 | guide 7,12 0,12 | pt 0,5 ne (0, 5) | pt 3,-4 s (3, −4) | pt 7,12 nw (7, 12)]]",
       "c": "The shadow on the $x$-axis is the domain. The heights go from $-4$ to $12$."
      },
      {
       "w": "Domain $0 \\le x \\le 7$",
       "r": "Use the two ends of the curve.",
       "m": "A1",
       "rules": [
        [
         "Domain and range",
         "domain: all the inputs ($x$-values); range: all the outputs ($y$-values)",
         "ends at $x = 0$ and $x = 7$"
        ]
       ],
       "y": "The domain is read along the horizontal axis and the range along the vertical one."
      },
      {
       "w": "Range $-4 \\le y \\le 12$",
       "r": "Use the lowest and highest points.",
       "m": "A1",
       "rules": [
        [
         "Domain and range",
         "domain: all the inputs ($x$-values); range: all the outputs ($y$-values)",
         "lowest point $(3, -4)$"
        ]
       ],
       "y": "The domain is read along the horizontal axis and the range along the vertical one."
      },
      {
       "k": "The greatest height is at the right end, not at the left end."
      }
     ],
     "ans": "Domain $0 \\le x \\le 7$, range $-4 \\le y \\le 12$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "The rule is $f(x) = x^2 - 6x + 5$. Find the $x$-intercepts.",
     "sol": [
      {
       "p": "Intercepts on the horizontal axis have output zero."
      },
      {
       "w": "$(x - 1)(x - 5) = 0$",
       "r": "Factor the quadratic.",
       "m": "M1",
       "rules": [
        [
         "Factoring a trinomial",
         "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
         "product $5$, sum $-6$"
        ]
       ],
       "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
      },
      {
       "w": "$(1, 0)$ and $(5, 0)$",
       "r": "Set each factor to zero.",
       "m": "A1"
      },
      {
       "k": "Both lie inside the domain, so both appear on the graph."
      }
     ],
     "ans": "$(1, 0)$ and $(5, 0)$"
    },
    {
     "label": "c",
     "marks": 1,
     "text": "Solve $f(x) = 5$.",
     "sol": [
      {
       "p": "Draw an imaginary horizontal line at height five."
      },
      {
       "f": "[[plot -2 9 -6 14 | fn x^2-6*x+5 ; 0 7 | step 1 2 | ha 5 | pt 0,5 ne (?, 5) | pt 6,5 se (?, 5)]]",
       "c": "The dashed line is $y = 5$."
      },
      {
       "w": "$x = 0$ or $x = 6$",
       "r": "Solve $x^2 - 6x = 0$.",
       "m": "A1",
       "rules": [
        [
         "Zero product property",
         "if $pq = 0$, then $p = 0$ or $q = 0$",
         "$x(x - 6) = 0$"
        ]
       ],
       "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
      },
      {
       "k": "The point $(0, 5)$ is marked on the graph, and its mirror is $(6, 5)$."
      }
     ],
     "ans": "$x = 0$ or $x = 6$"
    }
   ],
   "marks": 5,
   "pages": [
    1
   ],
   "calc": false
  },
  {
   "id": "u4-a-s-f2",
   "type": "frq",
   "level": "On-level",
   "title": "Difference of two functions",
   "stem": "Let $f(x) = x^2 + 3x$ and $g(x) = 5x + 8$.",
   "parts": [
    {
     "label": "a",
     "marks": 1,
     "text": "Find $f(-4)$.",
     "sol": [
      {
       "p": "Substitute the number for every letter."
      },
      {
       "w": "$f(-4) = 16 - 12 = 4$",
       "r": "Square first, keeping the bracket.",
       "m": "A1",
       "rules": [
        [
         "Function notation",
         "$f(a)$ is the output when the input is $a$",
         "input $-4$"
        ]
       ],
       "y": "The brackets name what goes into the rule."
      },
      {
       "k": "Writing $f(x) = x(x + 3)$ gives $(-4)(-1) = 4$."
      }
     ],
     "ans": "$4$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find $(f - g)(x)$.",
     "sol": [
      {
       "p": "Subtract the whole of the second rule."
      },
      {
       "w": "$x^2 + 3x - (5x + 8)$",
       "r": "Keep $g$ in brackets.",
       "m": "M1",
       "rules": [
        [
         "Adding functions",
         "$(f \\pm g)(x) = f(x) \\pm g(x)$",
         "$f - g$"
        ]
       ],
       "y": "Both functions take the same input, and then their two outputs are added or subtracted."
      },
      {
       "w": "$x^2 - 2x - 8$",
       "r": "Collect like terms.",
       "m": "A1",
       "rules": [
        [
         "Like terms",
         "$px^n + qx^n = (p + q)x^n$",
         "$3x - 5x = -2x$"
        ]
       ],
       "y": "$2x^2 + 3x^2$ is two squares and three more squares, five squares in all."
      },
      {
       "k": "Testing $x = 1$, the functions give $4$ and $13$, and the answer gives their difference $-9$."
      }
     ],
     "ans": "$x^2 - 2x - 8$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Solve $f(x) = g(x)$.",
     "sol": [
      {
       "p": "Equal outputs mean the difference from part (b) is zero."
      },
      {
       "w": "$(x - 4)(x + 2) = 0$",
       "r": "Factor the difference.",
       "m": "M1",
       "rules": [
        [
         "Factoring a trinomial",
         "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
         "product $-8$, sum $-2$"
        ]
       ],
       "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
      },
      {
       "w": "$x = 4$ or $x = -2$",
       "r": "Solve each factor.",
       "m": "A1"
      },
      {
       "f": "[[plot -6 7 -5 32 | grid | fn x^2+3*x | fd 5*x+8 | pt 4,28 w (4, 28) | pt -2,-2 se (−2, −2)]]",
       "c": "The graphs of $f$ and $g$ meet twice."
      },
      {
       "k": "At $x = 4$ both functions equal $28$."
      }
     ],
     "ans": "$x = 4$ or $x = -2$"
    }
   ],
   "marks": 5,
   "pages": [
    2
   ],
   "calc": false
  },
  {
   "id": "u4-a-s-f3",
   "type": "frq",
   "level": "On-level",
   "title": "A root graph",
   "stem": "Let $f(x) = 2\\sqrt{x + 5} - 4$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "State the domain and the range.",
     "sol": [
      {
       "p": "The expression under the root cannot be negative."
      },
      {
       "w": "Domain $x \\ge -5$",
       "r": "Solve $x + 5 \\ge 0$.",
       "m": "A1",
       "rules": [
        [
         "Even root domain",
         "an even root needs $\\text{radicand} \\ge 0$",
         "$x + 5 \\ge 0$"
        ]
       ],
       "y": "No real number has a negative square or fourth power, so there is no real even root of a negative number."
      },
      {
       "w": "Range $f(x) \\ge -4$",
       "r": "The root term is at least zero.",
       "m": "A1",
       "rules": [
        [
         "Square root graph",
         "$y = a\\sqrt{x - h} + k$ starts at $(h, k)$",
         "starting point $(-5, -4)$"
        ]
       ],
       "y": "The root is smallest, $0$, when $x = h$, and there the value of $y$ is $k$."
      },
      {
       "k": "At $x = -5$ the value is exactly $-4$."
      }
     ],
     "ans": "Domain $x \\ge -5$, range $f(x) \\ge -4$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the $x$-intercept.",
     "sol": [
      {
       "p": "Make the root the subject, then square."
      },
      {
       "w": "$\\sqrt{x + 5} = 2$",
       "r": "Add $4$ and divide by $2$.",
       "m": "M1",
       "rules": [
        [
         "Solution of an equation",
         "a value that makes both sides equal",
         "the output is $0$"
        ]
       ],
       "y": "Putting that value in turns the equation into a true statement, so substituting is the test."
      },
      {
       "w": "$(-1, 0)$",
       "r": "Square and subtract $5$.",
       "m": "A1",
       "rules": [
        [
         "Squaring both sides",
         "$A = B$ leads to $A^2 = B^2$, but not the other way round",
         "$x + 5 = 4$"
        ]
       ],
       "y": "Opposite numbers have the same square, so squaring can let in answers that the first equation rejects. Check them."
      },
      {
       "k": "Twice $\\sqrt{4}$ is $4$, which the $-4$ cancels."
      }
     ],
     "ans": "$(-1, 0)$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Sketch the graph, showing the starting point and both intercepts.",
     "sol": [
      {
       "p": "Mark the three key points, then draw a curve that rises ever more slowly."
      },
      {
       "w": "$y$-intercept $2\\sqrt5 - 4 \\approx 0.472$",
       "r": "Substitute $x = 0$.",
       "m": "M1",
       "rules": [
        [
         "Intercepts",
         "on the $x$-axis $y = 0$, and on the $y$-axis $x = 0$",
         "on the $y$-axis"
        ]
       ],
       "y": "Every point on an axis has no distance from that axis."
      },
      {
       "w": "[[plot -7 8 -6 5 | root 2,-5,-4 | pt -5,-4 se (−5, −4) | pt -1,0 nw (−1, 0) | pt 0,0.47 se (0, 0.47)]]",
       "r": "Draw the curve from the starting point.",
       "m": "A1"
      },
      {
       "k": "The curve passes from below the axis to above it between $-5$ and $0$."
      }
     ],
     "ans": "Curve from $(-5, -4)$ through $(-1, 0)$ and $(0, 0.472)$"
    }
   ],
   "marks": 6,
   "pages": [
    3
   ],
   "calc": false
  },
  {
   "id": "u4-a-s-f4",
   "type": "frq",
   "level": "On-level",
   "title": "Stretch, reflect and move",
   "stem": "The graph of $y = \\sqrt[3]{x}$ is reflected in the $x$-axis, stretched vertically by a factor of $3$, then moved $2$ units right and $5$ units up. The result is $y = g(x)$.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Write down $g(x)$.",
     "sol": [
      {
       "p": "Changes to the output go outside the root and changes to the input go inside."
      },
      {
       "w": "$-\\sqrt[3]{x}$",
       "r": "Reflect in the horizontal axis.",
       "m": "A1",
       "rules": [
        [
         "Reflection in the x-axis",
         "$y = -f(x)$",
         "$y = -f(x)$"
        ]
       ],
       "y": "Each point $(x, y)$ moves to $(x, -y)$, the same distance on the other side of the axis."
      },
      {
       "w": "$-3\\sqrt[3]{x}$",
       "r": "Apply the stretch factor $3$.",
       "m": "A1",
       "rules": [
        [
         "Stretching a graph",
         "$y = a\\,f(x)$: $|a| > 1$ stretches it, $0 < |a| < 1$ flattens it",
         "$a = 3$"
        ]
       ],
       "y": "Every height is multiplied by $a$ while the inputs stay where they are."
      },
      {
       "w": "$g(x) = -3\\sqrt[3]{x - 2} + 5$",
       "r": "Move right $2$ and up $5$.",
       "m": "A1",
       "rules": [
        [
         "Shifting a graph",
         "$f(x) + k$ moves it up $k$, and $f(x - h)$ moves it right $h$",
         "$h = 2$, $k = 5$"
        ]
       ],
       "y": "Adding outside changes each output; taking from $x$ makes the same output happen later."
      },
      {
       "k": "At $x = 2$ the value is $5$, where the old center has moved."
      }
     ],
     "ans": "$g(x) = -3\\sqrt[3]{x - 2} + 5$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "The point $(-8, -2)$ lies on $y = \\sqrt[3]{x}$. Find the image of this point on the graph of $g$.",
     "sol": [
      {
       "p": "Send the input and the output through their own changes."
      },
      {
       "w": "Input: $-8 + 2 = -6$",
       "r": "Move the point right.",
       "m": "M1",
       "rules": [
        [
         "Transformations",
         "$y = a\\,f(b(x - h)) + k$",
         "horizontal changes act on $x$"
        ]
       ],
       "y": "Changes outside $f$ act on the outputs. Changes inside act on the inputs, so they move the graph sideways and in the opposite sense."
      },
      {
       "w": "Image $(-6, 11)$, since $-3(-2) + 5 = 11$",
       "r": "Apply the output changes in order.",
       "m": "A1"
      },
      {
       "k": "Putting $-6$ into $g$ gives $-3\\sqrt[3]{-8} + 5 = 11$."
      }
     ],
     "ans": "$(-6, 11)$"
    },
    {
     "label": "c",
     "marks": 1,
     "text": "State the coordinates of the point where the graph of $g$ has its center of symmetry.",
     "sol": [
      {
       "p": "The center of the parent cube root is the origin."
      },
      {
       "w": "$(2, 5)$",
       "r": "Move the origin by the two shifts.",
       "m": "A1",
       "rules": [
        [
         "Cube root graph",
         "$y = a\\sqrt[3]{x - h} + k$ has its center at $(h, k)$",
         "center $(h, k)$"
        ]
       ],
       "y": "The root is $0$ when $x = h$. Every number has a cube root, so the curve runs on in both directions from that point."
      },
      {
       "f": "[[plot -8 12 -4 13 | root -3,2,5,3 | pt 2,5 ne (2, 5) | pt -6,11 n (−6, 11) | step 2 2]]",
       "c": ""
      },
      {
       "k": "The stretch and reflection leave the origin where it is, so only the shifts matter."
      }
     ],
     "ans": "$(2, 5)$"
    }
   ],
   "marks": 6,
   "pages": [
    4
   ],
   "calc": false
  },
  {
   "id": "u4-a-s-f5",
   "type": "frq",
   "level": "On-level",
   "title": "A curve above its asymptote",
   "stem": "The graph of $y = a \\cdot b^x + c$ is shown, where $b > 0$. The dashed line is its horizontal asymptote $y = 3$.\n\n[[plot -1 6 0 13 | fn 8*0.5^x+3 ; -0.5 5.5 | ha 3 | pt 0,11 ne (0, 11) | pt 2,5 ne (2, 5) | step 1 2]]",
   "parts": [
    {
     "label": "a",
     "marks": 1,
     "text": "Write down the value of $c$.",
     "sol": [
      {
       "p": "The level the curve settles toward is the added constant."
      },
      {
       "w": "$c = 3$",
       "r": "Read the dashed line.",
       "m": "A1",
       "rules": [
        [
         "Exponential asymptote",
         "$y = ab^x + k$ has the horizontal asymptote $y = k$",
         "$y = c$"
        ]
       ],
       "y": "The power $b^x$ gets as close to $0$ as you like but never reaches it, so $y$ gets close to $k$."
      },
      {
       "k": "Far to the right the curve is almost on the line."
      }
     ],
     "ans": "$c = 3$"
    },
    {
     "label": "b",
     "marks": 4,
     "text": "Find $a$ and $b$.",
     "sol": [
      {
       "p": "Each marked point gives one equation, and the first gives $a$ directly."
      },
      {
       "w": "$11 = a \\cdot b^0 + 3$, so $a = 8$",
       "r": "Use $(0, 11)$.",
       "m": "M1A1",
       "rules": [
        [
         "Zero exponent",
         "$a^0 = 1$ when $a \\ne 0$",
         "$b^0 = 1$"
        ]
       ],
       "y": "$\\dfrac{a^3}{a^3}$ is $1$, and the quotient rule writes it as $a^{3-3} = a^0$."
      },
      {
       "w": "$5 = 8b^2 + 3$, so $b^2 = \\dfrac14$",
       "r": "Use $(2, 5)$.",
       "m": "M1",
       "rules": [
        [
         "Point on a line",
         "a point is on a line when its coordinates make the equation true",
         "$(2, 5)$ lies on the curve"
        ]
       ],
       "y": "The line is the picture of every pair $(x, y)$ that satisfies the equation."
      },
      {
       "w": "$b = \\dfrac12$",
       "r": "Take the positive root.",
       "m": "A1",
       "rules": [
        [
         "Square roots of a number",
         "$x^2 = a$ with $a > 0$ gives $x = \\pm\\sqrt{a}$",
         "$b > 0$"
        ]
       ],
       "y": "A negative number squared is positive, so both signs give back $a$."
      },
      {
       "k": "A base smaller than $1$ agrees with a falling curve."
      }
     ],
     "ans": "$a = 8$, $b = \\dfrac12$"
    }
   ],
   "marks": 5,
   "pages": [
    5
   ],
   "calc": false
  },
  {
   "id": "u4-a-s-f6",
   "type": "frq",
   "level": "On-level",
   "title": "An exponential graph",
   "stem": "Let $f(x) = 3^x - 9$.",
   "parts": [
    {
     "label": "a",
     "marks": 1,
     "text": "State the equation of the asymptote.",
     "sol": [
      {
       "p": "The power term fades out on the left."
      },
      {
       "w": "$y = -9$",
       "r": "Keep the constant.",
       "m": "A1",
       "rules": [
        [
         "Exponential asymptote",
         "$y = ab^x + k$ has the horizontal asymptote $y = k$",
         "$k = -9$"
        ]
       ],
       "y": "The power $b^x$ gets as close to $0$ as you like but never reaches it, so $y$ gets close to $k$."
      },
      {
       "k": "At $x = -4$ the value is about $-8.99$."
      }
     ],
     "ans": "$y = -9$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the intercepts with both axes.",
     "sol": [
      {
       "p": "Put zero for one variable at a time."
      },
      {
       "w": "$(0, -8)$",
       "r": "Substitute $x = 0$.",
       "m": "A1",
       "rules": [
        [
         "Zero exponent",
         "$a^0 = 1$ when $a \\ne 0$",
         "$3^0 = 1$"
        ]
       ],
       "y": "$\\dfrac{a^3}{a^3}$ is $1$, and the quotient rule writes it as $a^{3-3} = a^0$."
      },
      {
       "w": "$3^x = 9$, so $(2, 0)$",
       "r": "Set the output to zero.",
       "m": "A1",
       "rules": [
        [
         "Matching exponents",
         "if $b^m = b^n$ with $b > 0$ and $b \\ne 1$, then $m = n$",
         "$9 = 3^2$"
        ]
       ],
       "y": "Powers of such a base never repeat a value, so equal powers need equal exponents."
      },
      {
       "k": "The curve goes up from $-8$ to $0$ between $x = 0$ and $x = 2$."
      }
     ],
     "ans": "$(0, -8)$ and $(2, 0)$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Sketch the graph.",
     "sol": [
      {
       "p": "Use the asymptote as the floor and join the intercepts."
      },
      {
       "w": "[[plot -5 4 -11 9 | fn 3^x-9 ; -5 2.6 | ha -9 | pt 0,-8 nw (0, −8) | pt 2,0 nw (2, 0) | step 1 2]]",
       "r": "Draw the asymptote and both intercepts.",
       "m": "M1",
       "rules": [
        [
         "Exponential function",
         "$y = ab^x$, where $a$ is the value at $x = 0$ and $b$ is the multiplier",
         "base $3 > 1$"
        ]
       ],
       "y": "Each step of $1$ in $x$ multiplies $y$ by $b$ once more, and $b^0 = 1$ leaves $a$ at the start."
      },
      {
       "w": "An increasing curve leaving $y = -9$ on the left",
       "r": "Draw the curve.",
       "m": "A1"
      },
      {
       "k": "The shape rises ever more steeply, as a base above $1$ should."
      }
     ],
     "ans": "A rising curve with asymptote $y = -9$ through $(0, -8)$ and $(2, 0)$"
    }
   ],
   "marks": 5,
   "pages": [
    6
   ],
   "calc": false
  },
  {
   "id": "u4-a-s-f7",
   "type": "frq",
   "level": "On-level",
   "title": "A dose in the body",
   "stem": "A dose of $320$ mg of a medicine leaves the body with a half-life of $4$ hours. Let $M$ be the number of milligrams left after $t$ hours.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write a formula for $M$.",
     "sol": [
      {
       "p": "The same fraction is lost in every block of four hours."
      },
      {
       "w": "Start $320$, multiplier $\\dfrac12$ every $4$ hours",
       "r": "Name the two numbers the model needs.",
       "m": "M1"
      },
      {
       "w": "$M = 320\\left(\\dfrac12\\right)^{t/4}$",
       "r": "Start value times a power of one half.",
       "m": "A1",
       "rules": [
        [
         "Half-life",
         "$y = a\\left(\\dfrac12\\right)^{t/h}$, where $h$ is the half-life",
         "$a = 320$, $h = 4$"
        ]
       ],
       "y": "The amount is halved once every $h$ units of time, and $t/h$ counts how many halvings have happened."
      },
      {
       "k": "After $4$ hours this gives $160$ mg."
      }
     ],
     "ans": "$M = 320\\left(\\dfrac12\\right)^{t/4}$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "How much is left after $10$ hours?",
     "sol": [
      {
       "p": "Ten hours is two and a half half-lives."
      },
      {
       "w": "$320(0.5)^{2.5}$",
       "r": "Substitute $t = 10$.",
       "m": "M1",
       "rules": [
        [
         "Function notation",
         "$f(a)$ is the output when the input is $a$",
         "input $10$"
        ]
       ],
       "y": "The brackets name what goes into the rule."
      },
      {
       "w": "$56.6$ mg",
       "r": "Evaluate on the calculator.",
       "m": "A1"
      },
      {
       "k": "Two half-lives leave $80$ and three leave $40$, so the value lies between."
      }
     ],
     "ans": "About $56.6$ mg"
    },
    {
     "label": "c",
     "marks": 3,
     "text": "The medicine is effective while at least $50$ mg remain. For how long is it effective?",
     "sol": [
      {
       "p": "Find the moment the amount equals $50$ mg."
      },
      {
       "w": "$320(0.5)^{t/4} = 50$",
       "r": "Set up the equation.",
       "m": "M1",
       "rules": [
        [
         "Solution of an equation",
         "a value that makes both sides equal",
         "amount $50$"
        ]
       ],
       "y": "Putting that value in turns the equation into a true statement, so substituting is the test."
      },
      {
       "w": "Graph both sides, then G-Solv, ISCT: $t = 10.7$",
       "r": "Read the crossing.",
       "m": "A1",
       "rules": [
        [
         "Intersections",
         "$f(x) = g(x)$ where the two graphs meet; the solutions are the $x$-values",
         "the two graphs cross once"
        ]
       ],
       "y": "At a meeting point both graphs have the same height for the same input."
      },
      {
       "f": "[[plot -1 16 -30 340 | fn 320*0.5^(x/4) ; 0 15 | dash 0,50 | pt 10.7,50 ne (10.7, 50) | xl t (hours) | yl M (mg) | step 2 50]]",
       "c": ""
      },
      {
       "w": "Effective for about $10.7$ hours",
       "r": "The amount is higher before this time.",
       "m": "A1"
      },
      {
       "k": "The result is a little after the $56.6$ mg found at $10$ hours."
      }
     ],
     "ans": "About $10.7$ hours"
    }
   ],
   "marks": 7,
   "pages": [
    7
   ],
   "calc": true
  },
  {
   "id": "u4-a-s-f8",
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
   "calc": false
  },
  {
   "id": "u4-a-s-f9",
   "type": "frq",
   "level": "On-level",
   "title": "Solving in pieces",
   "stem": "$$f(x) = \\begin{cases} 2x + 9 & x < -2 \\\\ x^2 - 4 & -2 \\le x \\le 3 \\\\ \\sqrt{x + 1} + 3 & x > 3 \\end{cases}$$",
   "hint": "sketch",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find $f(8)$ and $f(f(-5))$.",
     "sol": [
      {
       "p": "Choose the rule by looking at the input each time."
      },
      {
       "w": "$f(8) = \\sqrt9 + 3 = 6$",
       "r": "Use the third rule.",
       "m": "A1",
       "rules": [
        [
         "Piecewise function",
         "use the rule whose part of the domain contains the input",
         "$8 > 3$"
        ]
       ],
       "y": "Each rule only describes the function on its own part, so the input decides which rule applies."
      },
      {
       "w": "$f(-5) = -1$, so $f(f(-5)) = f(-1) = -3$",
       "r": "Work from the inside.",
       "m": "A1",
       "rules": [
        [
         "Composite function",
         "$(f \\circ g)(x) = f(g(x))$",
         "the inner value is the new input"
        ]
       ],
       "y": "The inside function runs first, and its output becomes the input of the outside one."
      },
      {
       "k": "The inner output $-1$ sits in the middle interval."
      }
     ],
     "ans": "$f(8) = 6$ and $f(f(-5)) = -3$"
    },
    {
     "label": "b",
     "marks": 4,
     "text": "Solve $f(x) = 4$.",
     "sol": [
      {
       "p": "Solve each rule separately and test every root against its interval."
      },
      {
       "f": "[[plot -8 9 -8 9 | grid | seg -8,-7 -2,5 -o | fn x^2-4 ; -2 3 | dots -2,0 3,5 | fn sqrt(x+1)+3 ; 3 9 | dash 0,4]]",
       "c": "The line $y = 4$ meets the graph twice, so there are two solutions. Any other value found must be rejected."
      },
      {
       "w": "$2x + 9 = 4$ gives $x = -\\dfrac52$",
       "r": "Solve the first rule.",
       "m": "A1",
       "rules": [
        [
         "Solution of an equation",
         "a value that makes both sides equal",
         "$-\\tfrac52 < -2$"
        ]
       ],
       "y": "Putting that value in turns the equation into a true statement, so substituting is the test."
      },
      {
       "w": "$x^2 = 8$ gives $x = \\pm 2\\sqrt2$; keep $2\\sqrt2$",
       "r": "Solve the second rule.",
       "m": "M1A1",
       "rules": [
        [
         "Extraneous solution",
         "test each answer in the equation as first written, and reject any that fails",
         "$-2\\sqrt2 \\approx -2.83$ is outside"
        ]
       ],
       "y": "Splitting into cases drops a condition, so a case can produce a number that does not fit the first equation."
      },
      {
       "w": "$\\sqrt{x + 1} = 1$ gives $x = 0$, rejected",
       "r": "Solve the third rule.",
       "m": "R1",
       "rules": [
        [
         "Piecewise function",
         "use the rule whose part of the domain contains the input",
         "$0$ is not greater than $3$"
        ]
       ],
       "y": "Each rule only describes the function on its own part, so the input decides which rule applies."
      },
      {
       "k": "Both kept values give $4$ when put into their own rule."
      }
     ],
     "ans": "$x = -\\dfrac52$ or $x = 2\\sqrt2$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "How many solutions does $f(x) = -4$ have?",
     "sol": [
      {
       "p": "Repeat the test with the new height."
      },
      {
       "f": "[[plot -8 9 -8 9 | grid | seg -8,-7 -2,5 -o | fn x^2-4 ; -2 3 | dots -2,0 3,5 | fn sqrt(x+1)+3 ; 3 9 | dash 0,-4]]",
       "c": "The line $y = -4$ meets the first piece and the lowest point of the second."
      },
      {
       "w": "$x = -\\dfrac{13}{2}$ and $x = 0$ are solutions",
       "r": "Solve the first two rules.",
       "m": "M1",
       "rules": [
        [
         "Solution of an equation",
         "a value that makes both sides equal",
         "each in its own interval"
        ]
       ],
       "y": "Putting that value in turns the equation into a true statement, so substituting is the test."
      },
      {
       "w": "Two solutions; the root term can never give $-4$",
       "r": "A square root is at least zero.",
       "m": "A1",
       "rules": [
        [
         "Square root graph",
         "$y = a\\sqrt{x - h} + k$ starts at $(h, k)$",
         "values at least $3$"
        ]
       ],
       "y": "The root is smallest, $0$, when $x = h$, and there the value of $y$ is $k$."
      },
      {
       "k": "The first rule gives $-13 + 9 = -4$ and the second $0 - 4 = -4$."
      }
     ],
     "ans": "Two solutions"
    }
   ],
   "marks": 8,
   "pages": [
    9
   ],
   "calc": false
  },
  {
   "id": "u4-a-s-f10",
   "type": "frq",
   "level": "On-level",
   "title": "Composing two rules",
   "stem": "Let $f(x) = 3x - 2$ and $g(x) = x^2 + 1$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find $(f \\circ g)(x)$.",
     "sol": [
      {
       "p": "The second function goes inside the first."
      },
      {
       "w": "$3(x^2 + 1) - 2$",
       "r": "Substitute $g$ into $f$.",
       "m": "M1",
       "rules": [
        [
         "Composite function",
         "$(f \\circ g)(x) = f(g(x))$",
         "$f(g(x))$"
        ]
       ],
       "y": "The inside function runs first, and its output becomes the input of the outside one."
      },
      {
       "w": "$3x^2 + 1$",
       "r": "Expand and collect.",
       "m": "A1",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "$3$ times each term"
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "k": "At $x = 1$: $g = 2$ and $f(2) = 4$, matching $3 + 1$."
      }
     ],
     "ans": "$3x^2 + 1$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find $(g \\circ f)(2)$.",
     "sol": [
      {
       "p": "Work from the inside out with the number."
      },
      {
       "f": "[[geo auto 330 90 | part 0,0 1.6,0 1.6,1.2 0,1.2 | name 0.8,0.6 2 | arr 1.7,0.6 3.4,0.6 | name 2.55,1.25 f | poly 3.5,0 5.1,0 5.1,1.2 3.5,1.2 | name 4.3,0.6 ? | arr 5.2,0.6 6.9,0.6 | name 6.05,1.25 g | part 7,0 8.6,0 8.6,1.2 7,1.2 | name 7.8,0.6 ?]]",
       "c": "First $f$, then $g$."
      },
      {
       "w": "$f(2) = 4$",
       "r": "Evaluate the inner function.",
       "m": "M1",
       "rules": [
        [
         "Function notation",
         "$f(a)$ is the output when the input is $a$",
         "input $2$"
        ]
       ],
       "y": "The brackets name what goes into the rule."
      },
      {
       "w": "$g(4) = 17$",
       "r": "Put that into the outer function.",
       "m": "A1"
      },
      {
       "k": "The order matters, since $(f \\circ g)(2)$ would be $13$."
      }
     ],
     "ans": "$17$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Solve $(f \\circ g)(x) = 28$.",
     "sol": [
      {
       "p": "Use the simplified form from part (a)."
      },
      {
       "w": "$3x^2 = 27$",
       "r": "Subtract $1$ from both sides.",
       "m": "M1",
       "rules": [
        [
         "Solution of an equation",
         "a value that makes both sides equal",
         "the composite equals $28$"
        ]
       ],
       "y": "Putting that value in turns the equation into a true statement, so substituting is the test."
      },
      {
       "w": "$x = \\pm 3$",
       "r": "Divide by $3$ and take both roots.",
       "m": "A1",
       "rules": [
        [
         "Square roots of a number",
         "$x^2 = a$ with $a > 0$ gives $x = \\pm\\sqrt{a}$",
         "$x^2 = 9$"
        ]
       ],
       "y": "A negative number squared is positive, so both signs give back $a$."
      },
      {
       "k": "Both values give $g = 10$ and then $f(10) = 28$."
      }
     ],
     "ans": "$x = 3$ or $x = -3$"
    }
   ],
   "marks": 6,
   "pages": [
    10
   ],
   "calc": false
  },
  {
   "id": "u4-a-s-f11",
   "type": "frq",
   "level": "On-level",
   "title": "Reversing a graph",
   "stem": "The graph of $f$ consists of two segments.\n\n[[plot -5 7 -3 7 | seg -3,-1 1,1 cc | seg 1,1 3,5 cc | pt -3,-1 sw (−3, −1) | pt 1,1 nw (1, 1) | pt 3,5 nw (3, 5)]]",
   "parts": [
    {
     "label": "a",
     "marks": 1,
     "text": "Find $f^{-1}(5)$.",
     "sol": [
      {
       "p": "Find the point whose height is five."
      },
      {
       "w": "$f^{-1}(5) = 3$",
       "r": "Read the point $(3, 5)$.",
       "m": "A1",
       "rules": [
        [
         "Inverse points",
         "$(a, b)$ on $f$ means $(b, a)$ on $f^{-1}$",
         "$(3, 5)$ on $f$"
        ]
       ],
       "y": "The inverse runs the function backwards, so what went in now comes out."
      },
      {
       "k": "Going across from $5$ meets the graph once."
      }
     ],
     "ans": "$3$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "State the domain and range of $f^{-1}$.",
     "sol": [
      {
       "p": "The roles of the two axes are exchanged."
      },
      {
       "w": "Domain $-1 \\le x \\le 5$",
       "r": "Take the range of $f$.",
       "m": "A1",
       "rules": [
        [
         "Inverse domain and range",
         "the domain of $f^{-1}$ is the range of $f$, and the range of $f^{-1}$ is the domain of $f$",
         "heights of $f$"
        ]
       ],
       "y": "The inverse runs backwards, so the old outputs are the new inputs."
      },
      {
       "w": "Range $-3 \\le y \\le 3$",
       "r": "Take the domain of $f$.",
       "m": "A1",
       "rules": [
        [
         "Inverse domain and range",
         "the domain of $f^{-1}$ is the range of $f$, and the range of $f^{-1}$ is the domain of $f$",
         "inputs of $f$"
        ]
       ],
       "y": "The inverse runs backwards, so the old outputs are the new inputs."
      },
      {
       "k": "The points $(-1, -3)$ and $(5, 3)$ end the inverse."
      }
     ],
     "ans": "Domain $-1 \\le x \\le 5$, range $-3 \\le y \\le 3$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Sketch the graph of $f^{-1}$.",
     "sol": [
      {
       "p": "Swap the coordinates of the three corner points."
      },
      {
       "w": "$(-1, -3)$, $(1, 1)$, $(5, 3)$",
       "r": "Reverse each pair.",
       "m": "M1",
       "rules": [
        [
         "Inverse graph",
         "the graph of $f^{-1}$ is the reflection of the graph of $f$ in the line $y = x$",
         "reflection in $y = x$"
        ]
       ],
       "y": "Swapping the two coordinates of a point gives its mirror image in the line $y = x$."
      },
      {
       "w": "[[plot -5 7 -5 7 | dash 1,0 | seg -1,-3 1,1 cc | seg 1,1 5,3 cc | pt -1,-3 se (−1, −3) | pt 1,1 nw (1, 1) | pt 5,3 ne (5, 3)]]",
       "r": "Join them with segments.",
       "m": "A1"
      },
      {
       "k": "The corner $(1, 1)$ lies on the mirror line and stays put."
      }
     ],
     "ans": "Segments joining $(-1, -3)$, $(1, 1)$ and $(5, 3)$"
    }
   ],
   "marks": 5,
   "pages": [
    11
   ],
   "calc": false
  },
  {
   "id": "u4-a-s-f12",
   "type": "frq",
   "level": "On-level",
   "title": "A root and its inverse",
   "stem": "Let $f(x) = \\sqrt{x - 3} + 4$.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find $f^{-1}(x)$.",
     "sol": [
      {
       "p": "Swap the variables and undo the operations one at a time."
      },
      {
       "w": "$x = \\sqrt{y - 3} + 4$",
       "r": "Exchange $x$ and $y$.",
       "m": "M1",
       "rules": [
        [
         "Finding an inverse",
         "write $y = f(x)$, swap $x$ and $y$, then solve for $y$",
         "$y = f(x)$"
        ]
       ],
       "y": "The swap says that input and output have changed places, and solving for $y$ gives the rule for the new output."
      },
      {
       "w": "$(x - 4)^2 = y - 3$",
       "r": "Subtract $4$ and square.",
       "m": "A1",
       "rules": [
        [
         "Squaring both sides",
         "$A = B$ leads to $A^2 = B^2$, but not the other way round",
         "$\\sqrt{y - 3} = x - 4$"
        ]
       ],
       "y": "Opposite numbers have the same square, so squaring can let in answers that the first equation rejects. Check them."
      },
      {
       "w": "$f^{-1}(x) = (x - 4)^2 + 3$",
       "r": "Add $3$.",
       "m": "A1"
      },
      {
       "f": "[[plot -1 11 -1 11 | grid | fn (x-3)^0.5+4 ; 3 11 | fn (x-4)^2+3 ; 4 6.83 | fd x | pt 3,4 w (3, 4) | pt 4,3 s (4, 3)]]",
       "c": "The inverse is the reflection in the dashed line $y = x$."
      },
      {
       "k": "The input $7$ goes to $6$ and the inverse sends $6$ home to $7$."
      }
     ],
     "ans": "$f^{-1}(x) = (x - 4)^2 + 3$"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "State the domain of $f^{-1}$.",
     "sol": [
      {
       "p": "It is the set of outputs of the original function."
      },
      {
       "w": "$x \\ge 4$",
       "r": "The root term is at least zero.",
       "m": "A1",
       "rules": [
        [
         "Inverse domain and range",
         "the domain of $f^{-1}$ is the range of $f$, and the range of $f^{-1}$ is the domain of $f$",
         "range of $f$"
        ]
       ],
       "y": "The inverse runs backwards, so the old outputs are the new inputs."
      },
      {
       "k": "The lowest value of $f$ is $f(3) = 4$."
      }
     ],
     "ans": "$x \\ge 4$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Solve $f^{-1}(x) = 19$.",
     "sol": [
      {
       "p": "Use the rule and keep only a root from the allowed domain."
      },
      {
       "w": "$(x - 4)^2 = 16$",
       "r": "Subtract $3$.",
       "m": "M1",
       "rules": [
        [
         "Square roots of a number",
         "$x^2 = a$ with $a > 0$ gives $x = \\pm\\sqrt{a}$",
         "$x - 4 = \\pm 4$"
        ]
       ],
       "y": "A negative number squared is positive, so both signs give back $a$."
      },
      {
       "w": "$x = 8$, rejecting $0$",
       "r": "Keep the value with $x \\ge 4$.",
       "m": "A1",
       "rules": [
        [
         "Extraneous solution",
         "test each answer in the equation as first written, and reject any that fails",
         "$0$ is outside the domain"
        ]
       ],
       "y": "Splitting into cases drops a condition, so a case can produce a number that does not fit the first equation."
      },
      {
       "k": "$f(19) = \\sqrt{16} + 4 = 8$."
      }
     ],
     "ans": "$x = 8$"
    }
   ],
   "marks": 6,
   "pages": [
    12
   ],
   "calc": false
  },
  {
   "id": "u4-a-s-f13",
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
    13
   ],
   "calc": true
  },
  {
   "id": "u4-a-s-f14",
   "type": "frq",
   "level": "On-level",
   "title": "A falling count",
   "stem": "The number of birds of one kind counted at a lake $t$ years after $2020$ is shown.\n\n| $t$ ¦ $0$ ¦ $1$ ¦ $2$ ¦ $3$ ¦ $4$\n| $N$ ¦ $500$ ¦ $420$ ¦ $357$ ¦ $300$ ¦ $255$",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find an exponential model $N = ab^t$.",
     "sol": [
      {
       "p": "Each year keeps nearly the same fraction of the birds."
      },
      {
       "w": "Run STAT, CALC, REG, EXP, ab^x",
       "r": "Choose exponential regression.",
       "m": "M1",
       "rules": [
        [
         "Exponential function",
         "$y = ab^x$, where $a$ is the value at $x = 0$ and $b$ is the multiplier",
         "$N = ab^t$"
        ]
       ],
       "y": "Each step of $1$ in $x$ multiplies $y$ by $b$ once more, and $b^0 = 1$ leaves $a$ at the start."
      },
      {
       "w": "$N = 499(0.845)^t$",
       "r": "Round to 3 significant figures.",
       "m": "A1"
      },
      {
       "k": "The model gives about $254$ at $t = 4$."
      }
     ],
     "ans": "$N = 499(0.845)^t$"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "By what percentage does the number fall each year?",
     "sol": [
      {
       "p": "Compare the base with one."
      },
      {
       "w": "$1 - 0.845 = 0.155$, so $15.5\\%$",
       "r": "Subtract the base from $1$.",
       "m": "A1",
       "rules": [
        [
         "Exponential decay",
         "$y = a(1 - r)^t$, where $r$ is the rate as a decimal",
         "$1 - r = 0.845$"
        ]
       ],
       "y": "Losing the fraction $r$ leaves $1 - r$ of the amount after each period."
      },
      {
       "k": "A drop of $80$ from $500$ is about $16\\%$."
      }
     ],
     "ans": "About $15.5\\%$ each year"
    },
    {
     "label": "c",
     "marks": 3,
     "text": "In which year after $2020$ does the model first give fewer than $150$ birds?",
     "sol": [
      {
       "p": "Find where the model reaches the value $150$, then round up to a whole year."
      },
      {
       "w": "$499(0.845)^t = 150$",
       "r": "Set the model equal to $150$.",
       "m": "M1",
       "rules": [
        [
         "Solution of an equation",
         "a value that makes both sides equal",
         "$N = 150$"
        ]
       ],
       "y": "Putting that value in turns the equation into a true statement, so substituting is the test."
      },
      {
       "w": "$t = 7.14$ from the graph",
       "r": "Use G-Solv, ISCT.",
       "m": "A1",
       "rules": [
        [
         "Intersections",
         "$f(x) = g(x)$ where the two graphs meet; the solutions are the $x$-values",
         "the model and $N = 150$"
        ]
       ],
       "y": "At a meeting point both graphs have the same height for the same input."
      },
      {
       "f": "[[plot -1 10 -30 540 | fn 498.78*0.845087^x ; 0 9 | dash 0,150 | pt 7.14,150 ne (7.14, 150) | xl t (years) | yl N | step 2 100]]",
       "c": ""
      },
      {
       "w": "$2028$, when $t = 8$",
       "r": "The count is still above $150$ at $t = 7$.",
       "m": "A1"
      },
      {
       "k": "The model gives $154$ at $t = 7$ and $130$ at $t = 8$."
      }
     ],
     "ans": "$2028$"
    }
   ],
   "marks": 6,
   "pages": [
    14
   ],
   "calc": true
  },
  {
   "id": "u4-a-s-f18",
   "type": "frq",
   "level": "On-level",
   "title": "Quarterly interest",
   "stem": "$15000$ baht is invested at $4\\%$ per year, compounded quarterly.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the value after $3$ years, to the nearest baht.",
     "sol": [
      {
       "p": "Four periods a year, each with a quarter of the rate."
      },
      {
       "w": "$15000(1.01)^{12}$",
       "r": "Use $12$ quarters.",
       "m": "M1",
       "rules": [
        [
         "Compound interest",
         "$A = P\\left(1 + \\dfrac{r}{n}\\right)^{nt}$",
         "$P = 15000$, $r = 0.04$, $n = 4$, $t = 3$"
        ]
       ],
       "y": "Each of the $n$ periods in a year adds the fraction $\\dfrac{r}{n}$, so the amount is multiplied by $1 + \\dfrac{r}{n}$ once in every period."
      },
      {
       "w": "$16902$ baht $(16902.37\\ldots)$",
       "r": "Evaluate and round.",
       "m": "A1"
      },
      {
       "k": "Annual compounding gives about $16873$, a little less."
      }
     ],
     "ans": "$16902$ baht"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "How much interest is that?",
     "sol": [
      {
       "p": "Subtract what was put in."
      },
      {
       "w": "$16902 - 15000 = 1902$ baht",
       "r": "Subtract the start.",
       "m": "A1"
      },
      {
       "k": "Adding it back gives $16902$."
      }
     ],
     "ans": "$1902$ baht"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "After how many years is the value $20000$ baht? Give one decimal place.",
     "sol": [
      {
       "p": "The unknown is in the exponent, so use the calculator graph."
      },
      {
       "f": "[[plot 0 10 10000 24000 | fn 15000*1.01^(4*x) | ha 20000 | guide 7.23,10000 7.23,20000 | pt 7.23,20000 nw (?, 20000) | xl years | yl value (baht)]]",
       "c": "The time is where the curve reaches the dashed line."
      },
      {
       "w": "Graph $y = 15000(1.01)^{4x}$ and $y = 20000$",
       "r": "Enter both sides.",
       "m": "M1",
       "rules": [
        [
         "Intersections",
         "$f(x) = g(x)$ where the two graphs meet; the solutions are the $x$-values",
         "the value equals $20000$"
        ]
       ],
       "y": "At a meeting point both graphs have the same height for the same input."
      },
      {
       "w": "$x = 7.2$ years",
       "r": "G-Solv, ISCT and round.",
       "m": "A1"
      },
      {
       "k": "$15000(1.01)^{28.9}$ is about $20000$."
      }
     ],
     "ans": "About $7.2$ years"
    }
   ],
   "marks": 5,
   "pages": [
    15
   ],
   "calc": true
  },
  {
   "id": "u4-a-s-f15",
   "type": "frq",
   "level": "Multistage",
   "title": "Two websites",
   "stem": "Website X has $3000$ members and gains $8\\%$ each year. Website Y has $7000$ members and loses $5\\%$ each year. Let $X$ and $Y$ be their numbers of members after $t$ years.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write a model for each website.",
     "sol": [
      {
       "p": "Each site has a starting size and a yearly multiplier."
      },
      {
       "w": "$X = 3000(1.08)^t$",
       "r": "Gain of $8\\%$.",
       "m": "A1",
       "rules": [
        [
         "Exponential growth",
         "$y = a(1 + r)^t$, where $r$ is the rate as a decimal",
         "$r = 0.08$"
        ]
       ],
       "y": "Keeping $100\\%$ and adding the rate multiplies the amount by $1 + r$ in every period."
      },
      {
       "w": "$Y = 7000(0.95)^t$",
       "r": "Loss of $5\\%$.",
       "m": "A1",
       "rules": [
        [
         "Exponential decay",
         "$y = a(1 - r)^t$, where $r$ is the rate as a decimal",
         "$r = 0.05$"
        ]
       ],
       "y": "Losing the fraction $r$ leaves $1 - r$ of the amount after each period."
      },
      {
       "k": "Both formulas give the starting sizes when $t = 0$."
      }
     ],
     "ans": "$X = 3000(1.08)^t$, $Y = 7000(0.95)^t$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "After how many years do the two have the same number of members?",
     "sol": [
      {
       "p": "Equal sizes means the two curves cross."
      },
      {
       "w": "Graph both and use G-Solv, ISCT",
       "r": "Locate the crossing.",
       "m": "M1",
       "rules": [
        [
         "Intersections",
         "$f(x) = g(x)$ where the two graphs meet; the solutions are the $x$-values",
         "$X(t) = Y(t)$"
        ]
       ],
       "y": "At a meeting point both graphs have the same height for the same input."
      },
      {
       "w": "$t = 6.61$ years",
       "r": "Read the value.",
       "m": "A1"
      },
      {
       "k": "At that time both sites have about $4990$ members."
      }
     ],
     "ans": "About $6.61$ years"
    },
    {
     "label": "c",
     "marks": 3,
     "text": "After how many years does X first have $2000$ more members than Y?",
     "sol": [
      {
       "p": "Graph the difference and cut it with a horizontal line."
      },
      {
       "w": "Graph $y = 3000(1.08)^x - 7000(0.95)^x$ and $y = 2000$",
       "r": "Subtract the smaller model.",
       "m": "M1",
       "rules": [
        [
         "Vertical distance",
         "$d(x) = \\text{upper height} - \\text{lower height}$, taken at the same $x$",
         "X above Y"
        ]
       ],
       "y": "Both points are straight above one another, so their gap is the difference of their $y$-values."
      },
      {
       "f": "[[plot -1 13 -4500 5000 | fn 3000*1.08^x-7000*0.95^x ; 0 12 | dash 0,2000 | pt 9.6,2000 nw (9.60, 2000) | xl t (years) | yl X − Y | step 2 2000]]",
       "c": ""
      },
      {
       "w": "G-Solv, ISCT: $x = 9.60$",
       "r": "Read the crossing.",
       "m": "A1",
       "rules": [
        [
         "Solution of an equation",
         "a value that makes both sides equal",
         "difference $2000$"
        ]
       ],
       "y": "Putting that value in turns the equation into a true statement, so substituting is the test."
      },
      {
       "w": "About $9.60$ years",
       "r": "The difference keeps growing afterwards.",
       "m": "A1"
      },
      {
       "k": "At $t = 9.60$ the sites have about $6280$ and $4280$ members."
      }
     ],
     "ans": "About $9.60$ years"
    }
   ],
   "marks": 7,
   "pages": [
    5,
    7
   ],
   "calc": true
  },
  {
   "id": "u4-a-s-f16",
   "type": "frq",
   "level": "Multistage",
   "title": "A function and its undoing",
   "stem": "Let $f(x) = 2x + 3$ and $g(x) = x^2 - 4x$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find $f^{-1}(x)$.",
     "sol": [
      {
       "p": "Undo adding three, then undo doubling."
      },
      {
       "w": "$x = 2y + 3$",
       "r": "Swap the variables.",
       "m": "M1",
       "rules": [
        [
         "Finding an inverse",
         "write $y = f(x)$, swap $x$ and $y$, then solve for $y$",
         "$y = f(x)$"
        ]
       ],
       "y": "The swap says that input and output have changed places, and solving for $y$ gives the rule for the new output."
      },
      {
       "w": "$f^{-1}(x) = \\dfrac{x - 3}{2}$",
       "r": "Make $y$ the subject.",
       "m": "A1"
      },
      {
       "f": "[[plot -7 8 -7 8 | grid | fn 2*x+3 | fn (x-3)/2 | fd x | pt 0,3 w (0, 3) | pt 3,0 s (3, 0)]]",
       "c": "The inverse is the reflection in the dashed line $y = x$."
      },
      {
       "k": "Doubling and adding three takes $5$ to $13$, and the new rule takes $13$ back."
      }
     ],
     "ans": "$f^{-1}(x) = \\dfrac{x - 3}{2}$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find $(g \\circ f)(x)$ in expanded form.",
     "sol": [
      {
       "p": "Replace every input of $g$ by the expression for $f$."
      },
      {
       "w": "$(2x + 3)^2 - 4(2x + 3)$",
       "r": "Substitute $f$ into $g$.",
       "m": "M1",
       "rules": [
        [
         "Composite function",
         "$(f \\circ g)(x) = f(g(x))$",
         "$g(f(x))$"
        ]
       ],
       "y": "The inside function runs first, and its output becomes the input of the outside one."
      },
      {
       "w": "$4x^2 + 4x - 3$",
       "r": "Expand and collect.",
       "m": "A1",
       "rules": [
        [
         "Square of a binomial",
         "$(a \\pm b)^2 = a^2 \\pm 2ab + b^2$",
         "$a = 2x$, $b = 3$"
        ]
       ],
       "y": "The bracket times itself has four products: $a^2$, two matching products $ab$ with the same sign, and $b^2$."
      },
      {
       "k": "Zero goes to $3$ under $f$, and $g(3)$ is $9 - 12$, the constant term."
      }
     ],
     "ans": "$4x^2 + 4x - 3$"
    },
    {
     "label": "c",
     "marks": 3,
     "text": "Solve $g(f^{-1}(x)) = 5$.",
     "sol": [
      {
       "p": "First find what value the inner function must take."
      },
      {
       "w": "$u^2 - 4u - 5 = 0$, where $u = f^{-1}(x)$",
       "r": "Let the inner value be $u$.",
       "m": "M1",
       "rules": [
        [
         "Composite function",
         "$(f \\circ g)(x) = f(g(x))$",
         "the outer equation in $u$"
        ]
       ],
       "y": "The inside function runs first, and its output becomes the input of the outside one."
      },
      {
       "w": "$u = 5$ or $u = -1$",
       "r": "Factor as $(u - 5)(u + 1)$.",
       "m": "A1",
       "rules": [
        [
         "Zero product property",
         "if $pq = 0$, then $p = 0$ or $q = 0$",
         "two factors"
        ]
       ],
       "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
      },
      {
       "w": "$x = f(u)$, so $x = 13$ or $x = 1$",
       "r": "Undo the inverse with $f$.",
       "m": "A1",
       "rules": [
        [
         "Inverse functions",
         "$f(g(x)) = x$ and $g(f(x)) = x$",
         "$f$ undoes $f^{-1}$"
        ]
       ],
       "y": "Each function undoes the other, so doing both brings back the starting number."
      },
      {
       "k": "At $x = 13$ the inner value is $5$ and $25 - 20 = 5$."
      }
     ],
     "ans": "$x = 13$ or $x = 1$"
    }
   ],
   "marks": 7,
   "pages": [
    2,
    10,
    12
   ],
   "calc": false
  },
  {
   "id": "u4-a-s-f17",
   "type": "frq",
   "level": "Multistage",
   "title": "A curve that meets a line",
   "stem": "$$f(x) = \\begin{cases} 2^x - 1 & x \\le 2 \\\\ 7 - 2x & x > 2 \\end{cases}$$",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Show that the two pieces join at $x = 2$.",
     "sol": [
      {
       "p": "Compare what each rule gives at the boundary."
      },
      {
       "w": "First rule: $2^2 - 1 = 3$",
       "r": "Evaluate it at $2$.",
       "m": "M1",
       "rules": [
        [
         "Piecewise function",
         "use the rule whose part of the domain contains the input",
         "the boundary belongs to the first rule"
        ]
       ],
       "y": "Each rule only describes the function on its own part, so the input decides which rule applies."
      },
      {
       "w": "Second rule gives $7 - 4 = 3$, so they join",
       "r": "Evaluate the other rule.",
       "m": "R1",
       "rules": [
        [
         "Piecewise function",
         "use the rule whose part of the domain contains the input",
         "equal heights mean no jump"
        ]
       ],
       "y": "Each rule only describes the function on its own part, so the input decides which rule applies."
      },
      {
       "k": "One height from both sides means no jump."
      }
     ],
     "ans": "Both rules give $3$ at $x = 2$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Sketch the graph of $f$.",
     "sol": [
      {
       "p": "An exponential climbs to the joining point and a line then falls away."
      },
      {
       "w": "The asymptote of the first piece is $y = -1$",
       "r": "Read the constant.",
       "m": "A1",
       "rules": [
        [
         "Exponential asymptote",
         "$y = ab^x + k$ has the horizontal asymptote $y = k$",
         "$k = -1$"
        ]
       ],
       "y": "The power $b^x$ gets as close to $0$ as you like but never reaches it, so $y$ gets close to $k$."
      },
      {
       "w": "$(0, 0)$ and $(2, 3)$ on the curve",
       "r": "Plot two points.",
       "m": "M1",
       "rules": [
        [
         "Function notation",
         "$f(a)$ is the output when the input is $a$",
         "inputs $0$ and $2$"
        ]
       ],
       "y": "The brackets name what goes into the rule."
      },
      {
       "w": "[[plot -5 7 -4 5 | fn 2^x-1 ; -5 2 | ha -1 | seg 2,3 7,-7 cc | pt 0,0 nw (0, 0) | pt 2,3 n (2, 3)]]",
       "r": "Draw both pieces.",
       "m": "A1"
      },
      {
       "k": "The line through $(2, 3)$ and $(3, 1)$ has slope $-2$."
      }
     ],
     "ans": "A rising curve to $(2, 3)$, then a falling line"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Solve $f(x) = 1$.",
     "sol": [
      {
       "p": "A horizontal line at height one cuts both pieces."
      },
      {
       "w": "$2^x = 2$ gives $x = 1$",
       "r": "Solve the curved piece.",
       "m": "A1",
       "rules": [
        [
         "Matching exponents",
         "if $b^m = b^n$ with $b > 0$ and $b \\ne 1$, then $m = n$",
         "$2 = 2^1$"
        ]
       ],
       "y": "Powers of such a base never repeat a value, so equal powers need equal exponents."
      },
      {
       "w": "$7 - 2x = 1$ gives $x = 3$",
       "r": "Solve the straight piece.",
       "m": "A1",
       "rules": [
        [
         "Solution of an equation",
         "a value that makes both sides equal",
         "$3 > 2$"
        ]
       ],
       "y": "Putting that value in turns the equation into a true statement, so substituting is the test."
      },
      {
       "k": "Both values lie in the interval of the rule that produced them."
      }
     ],
     "ans": "$x = 1$ or $x = 3$"
    }
   ],
   "marks": 7,
   "pages": [
    6,
    9
   ],
   "calc": false
  }
 ],
 "setb": [
  {
   "id": "u4-b-s-m1",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "Which value **is** in the domain of $f(x) = \\sqrt{x - 7}$?",
   "opts": [
    {
     "t": "$6$",
     "fb": "$6 - 7 = -1$ has no real square root.",
     "ok": false,
     "y": "Chose a value just below the boundary."
    },
    {
     "t": "$-7$",
     "fb": "$-14$ is negative.",
     "ok": false,
     "y": "Changed the sign of the boundary."
    },
    {
     "t": "$7$",
     "fb": "The expression under the root is $0$, which is allowed.",
     "ok": true
    },
    {
     "t": "$0$",
     "fb": "$0 - 7$ is negative.",
     "ok": false,
     "y": "Thought zero is always allowed."
    }
   ],
   "sol": [
    {
     "p": "The quantity under a square root must not be negative."
    },
    {
     "w": "$x - 7 \\ge 0$ gives $x \\ge 7$",
     "r": "Solve the condition for the inside.",
     "rules": [
      [
       "Even root domain",
       "an even root needs $\\text{radicand} \\ge 0$",
       "$x - 7 \\ge 0$"
      ]
     ],
     "y": "No real number has a negative square or fourth power, so there is no real even root of a negative number."
    },
    {
     "f": "[[plot 0 17 -1 5 | grid | fn (x-7)^0.5 ; 7 17 | pt 7,0 nw (7, 0)]]",
     "c": "The graph starts at $x = 7$ and goes to the right."
    },
    {
     "k": "Only the chosen value satisfies the inequality."
    }
   ],
   "marks": 1,
   "pages": [
    1
   ],
   "calc": false
  },
  {
   "id": "u4-b-s-m2",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "$(p + q)(x) = 9x - 1$ and $p(x) = 4x + 5$. What is $q(x)$?",
   "opts": [
    {
     "t": "$5x - 6$",
     "fb": "Subtract all of $p$ from the sum.",
     "ok": true
    },
    {
     "t": "$-5x + 6$",
     "fb": "That is $p - (p + q)$.",
     "ok": false,
     "y": "Subtracted in the wrong order."
    },
    {
     "t": "$5x + 4$",
     "fb": "The $5$ must be subtracted, not added.",
     "ok": false,
     "y": "Subtracted only the first term of $p$."
    },
    {
     "t": "$13x + 4$",
     "fb": "That adds $p$ to the sum.",
     "ok": false,
     "y": "Added instead of undoing the addition."
    }
   ],
   "sol": [
    {
     "p": "Addition is undone by subtraction."
    },
    {
     "w": "$q(x) = (9x - 1) - (4x + 5) = 5x - 6$",
     "r": "Remove the known part.",
     "rules": [
      [
       "Adding functions",
       "$(f \\pm g)(x) = f(x) \\pm g(x)$",
       "$q = (p + q) - p$"
      ]
     ],
     "y": "Both functions take the same input, and then their two outputs are added or subtracted."
    },
    {
     "k": "Adding the answer to $p$ rebuilds $9x - 1$."
    }
   ],
   "marks": 1,
   "pages": [
    2
   ],
   "calc": false
  },
  {
   "id": "u4-b-s-m3",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "What is the domain of $y = \\sqrt[3]{x - 2}$?",
   "opts": [
    {
     "t": "$x \\ge 0$",
     "fb": "The inside is $x - 2$, and it may be negative.",
     "ok": false,
     "y": "Looked at $x$ alone."
    },
    {
     "t": "$x > 2$",
     "fb": "Negative inputs are fine for a cube root.",
     "ok": false,
     "y": "Excluded the boundary and the negatives."
    },
    {
     "t": "All real numbers",
     "fb": "A cube root exists for every number.",
     "ok": true
    },
    {
     "t": "$x \\ge 2$",
     "fb": "That rule belongs to square roots.",
     "ok": false,
     "y": "Treated a cube root like a square root."
    }
   ],
   "sol": [
    {
     "p": "Ask whether an odd root can be taken of a negative number."
    },
    {
     "w": "$\\sqrt[3]{-8} = -2$, so no input is excluded",
     "r": "Test a negative inside.",
     "rules": [
      [
       "Cube root graph",
       "$y = a\\sqrt[3]{x - h} + k$ has its center at $(h, k)$",
       "every real input"
      ]
     ],
     "y": "The root is $0$ when $x = h$. Every number has a cube root, so the curve runs on in both directions from that point."
    },
    {
     "f": "[[plot -10 12 -4 4 | grid | fn cbrt(x-2) | pt 2,0 se (2, 0) | pt -6,-2 s (−6, −2)]]",
     "c": "The graph goes on for ever on both sides."
    },
    {
     "k": "At $x = -6$ the value is the cube root of $-8$."
    }
   ],
   "marks": 1,
   "pages": [
    3
   ],
   "calc": false
  },
  {
   "id": "u4-b-s-m4",
   "type": "mcq",
   "kind": "First step",
   "stem": "The graph of $y = \\sqrt{x}$ is moved $6$ units to the right. Which equation results?",
   "opts": [
    {
     "t": "$y = \\sqrt{x + 6}$",
     "fb": "That starts at $x = -6$.",
     "ok": false,
     "y": "Read the plus sign as a move right."
    },
    {
     "t": "$y = \\sqrt{x} + 6$",
     "fb": "That moves it up.",
     "ok": false,
     "y": "Changed the output."
    },
    {
     "t": "$y = \\sqrt{x - 6}$",
     "fb": "The new start is where $x - 6 = 0$.",
     "ok": true
    },
    {
     "t": "$y = \\sqrt{x} - 6$",
     "fb": "That moves the curve down.",
     "ok": false,
     "y": "Changed the output."
    }
   ],
   "sol": [
    {
     "p": "A move along the horizontal axis changes the input."
    },
    {
     "w": "Replace $x$ by $x - 6$",
     "r": "Apply the change inside the root.",
     "rules": [
      [
       "Shifting a graph",
       "$f(x) + k$ moves it up $k$, and $f(x - h)$ moves it right $h$",
       "$h = 6$"
      ]
     ],
     "y": "Adding outside changes each output; taking from $x$ makes the same output happen later."
    },
    {
     "f": "[[plot -1 15 -1 5 | grid | fd x^0.5 ; 0 15 | fn (x-6)^0.5 ; 6 15 | pt 0,0 se (0, 0) | pt 6,0 se (6, 0)]]",
     "c": "The dashed graph moves $6$ to the right."
    },
    {
     "k": "The new starting point is $(6, 0)$."
    }
   ],
   "marks": 1,
   "pages": [
    4
   ],
   "calc": false
  },
  {
   "id": "u4-b-s-m5",
   "type": "mcq",
   "kind": "Definition",
   "stem": "Which function has the horizontal asymptote $y = -2$?",
   "opts": [
    {
     "t": "$y = 3^{-2x}$",
     "fb": "Its asymptote is $y = 0$.",
     "ok": false,
     "y": "Took the exponent's coefficient as the level."
    },
    {
     "t": "$y = 3^x - 2$",
     "fb": "The constant added after the power is $-2$.",
     "ok": true
    },
    {
     "t": "$y = 3^{x - 2}$",
     "fb": "This shifts sideways; the asymptote is $y = 0$.",
     "ok": false,
     "y": "Took a horizontal shift as vertical."
    },
    {
     "t": "$y = -2 \\cdot 3^x$",
     "fb": "The $-2$ multiplies the power.",
     "ok": false,
     "y": "Took the multiplier as the level."
    }
   ],
   "sol": [
    {
     "p": "Look for the number added outside the power."
    },
    {
     "w": "$3^x \\to 0$, so $3^x - 2 \\to -2$",
     "r": "See what the output approaches.",
     "rules": [
      [
       "Exponential asymptote",
       "$y = ab^x + k$ has the horizontal asymptote $y = k$",
       "$k = -2$"
      ]
     ],
     "y": "The power $b^x$ gets as close to $0$ as you like but never reaches it, so $y$ gets close to $k$."
    },
    {
     "f": "[[plot -5 3 -4 8 | grid | fn 3^x-2 | ha -2 | pt 0,-1 e (0, −1)]]",
     "c": ""
    },
    {
     "k": "At $x = -6$ the value is just above $-2$."
    }
   ],
   "marks": 1,
   "pages": [
    6
   ],
   "calc": false
  },
  {
   "id": "u4-b-s-m6",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "$h(x) = \\begin{cases} x - 1 & x < 4 \\\\ 2x & x \\ge 4 \\end{cases}$. Which values of $x$ give $h(x) = 8$?",
   "opts": [
    {
     "t": "No value",
     "fb": "$x = 4$ lies in the second interval.",
     "ok": false,
     "y": "Left the boundary out."
    },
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
    8
   ],
   "calc": false
  },
  {
   "id": "u4-b-s-m7",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "Which pair of functions gives $(g \\circ f)(x) = (x + 2)^3$?",
   "opts": [
    {
     "t": "$f(x) = x^3$ and $g(x) = x + 2$",
     "fb": "That gives $x^3 + 2$.",
     "ok": false,
     "y": "Put the steps in the wrong order."
    },
    {
     "t": "$f(x) = x + 2$ and $g(x) = x^3$",
     "fb": "$f$ adds first, then $g$ cubes.",
     "ok": true
    },
    {
     "t": "$f(x) = x + 2$ and $g(x) = 3x$",
     "fb": "That gives $3x + 6$.",
     "ok": false,
     "y": "Read the exponent as a multiplier."
    },
    {
     "t": "$f(x) = 3$ and $g(x) = x + 2$",
     "fb": "That gives the constant $5$.",
     "ok": false,
     "y": "Used the exponent as a function."
    }
   ],
   "sol": [
    {
     "p": "Ask which operation is done to $x$ first."
    },
    {
     "f": "[[geo auto 330 90 | part 0,0 1.6,0 1.6,1.2 0,1.2 | name 0.8,0.6 x | arr 1.7,0.6 3.4,0.6 | name 2.55,1.25 f | poly 3.5,0 6.3,0 6.3,1.2 3.5,1.2 | name 4.9,0.6 x + 2 | arr 6.4,0.6 8.1,0.6 | name 7.25,1.25 g | part 8.2,0 12.26,0 12.26,1.2 8.2,1.2 | name 10.23,0.6 (x + 2)³]]",
     "c": "The inside function acts first."
    },
    {
     "w": "Add $2$, then cube, so $f$ adds and $g$ cubes",
     "r": "Read the order.",
     "rules": [
      [
       "Composite function",
       "$(f \\circ g)(x) = f(g(x))$",
       "$g(f(x))$"
      ]
     ],
     "y": "The inside function runs first, and its output becomes the input of the outside one."
    },
    {
     "k": "At $x = 1$: $f(1) = 3$ and $g(3) = 27$."
    }
   ],
   "marks": 1,
   "pages": [
    10
   ],
   "calc": false
  },
  {
   "id": "u4-b-s-m8",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "The point $(2, -5)$ lies on the graph of $f$. Which point lies on the graph of $f^{-1}$?",
   "opts": [
    {
     "t": "$(2, 5)$",
     "fb": "That changes a sign.",
     "ok": false,
     "y": "Reflected in the horizontal axis."
    },
    {
     "t": "$(-5, 2)$",
     "fb": "The coordinates change places.",
     "ok": true
    },
    {
     "t": "$(-2, -5)$",
     "fb": "That changes a sign.",
     "ok": false,
     "y": "Reflected in the vertical axis."
    },
    {
     "t": "$(-2, 5)$",
     "fb": "Both signs are changed.",
     "ok": false,
     "y": "Rotated the point."
    }
   ],
   "sol": [
    {
     "p": "An inverse exchanges inputs and outputs."
    },
    {
     "f": "[[plot -7 6 -7 6 | grid | fd x | guide 2,-5 -5,2 | pt 2,-5 e (2, −5) | pt -5,2 n (−5, 2)]]",
     "c": "Swapping the coordinates reflects the point in the line $y = x$."
    },
    {
     "w": "$(2, -5)$ becomes $(-5, 2)$",
     "r": "Swap the two numbers.",
     "rules": [
      [
       "Inverse points",
       "$(a, b)$ on $f$ means $(b, a)$ on $f^{-1}$",
       "$(2, -5)$ on $f$"
      ]
     ],
     "y": "The inverse runs the function backwards, so what went in now comes out."
    },
    {
     "k": "The two points are mirror images in the line $y = x$."
    }
   ],
   "marks": 1,
   "pages": [
    11
   ],
   "calc": false
  },
  {
   "id": "u4-b-s-m9",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "A regression line is found from data with $x$ between $5$ and $20$. For which $x$ is its prediction least reliable?",
   "opts": [
    {
     "t": "$x = 60$",
     "fb": "This is far beyond the data.",
     "ok": true
    },
    {
     "t": "$x = 19$",
     "fb": "That is still inside the range.",
     "ok": false,
     "y": "Took any value near the edge as outside."
    },
    {
     "t": "$x = 12$",
     "fb": "That is inside the data.",
     "ok": false,
     "y": "Thought the middle is uncertain."
    },
    {
     "t": "$x = 6$",
     "fb": "That is inside the data.",
     "ok": false,
     "y": "Thought small inputs are unreliable."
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
    13
   ],
   "calc": true
  },
  {
   "id": "u4-b-s-m10",
   "type": "mcq",
   "kind": "First step",
   "stem": "The residuals of a linear fit are positive, then negative, then positive again as $x$ increases. What should be tried next?",
   "opts": [
    {
     "t": "A quadratic model",
     "fb": "A U-shaped pattern suggests curvature.",
     "ok": true
    },
    {
     "t": "Remove the negative residuals",
     "fb": "Data should not be deleted to improve a fit.",
     "ok": false,
     "y": "Deleted awkward data."
    },
    {
     "t": "The same linear model",
     "fb": "The pattern shows it misses the shape.",
     "ok": false,
     "y": "Ignored the pattern in the residuals."
    },
    {
     "t": "Nothing, since some are positive",
     "fb": "A pattern matters, not only the signs.",
     "ok": false,
     "y": "Thought mixed signs mean a good fit."
    }
   ],
   "sol": [
    {
     "p": "A random scatter of residuals is good; a pattern is not."
    },
    {
     "f": "[[plot 0 9 0 10 | noxt | noyt | dots 1,4.4 2,2.7 3,1.8 4,1.5 5,1.8 6,2.9 7,4.7 8,7.2 | fd 0.42*x+1.5]]",
     "c": "An example. The points are above the line, then below it, then above it again."
    },
    {
     "w": "A curved pattern suggests a curved model",
     "r": "Read the pattern.",
     "rules": [
      [
       "Residual",
       "residual $=$ actual value $-$ predicted value",
       "signs in a run"
      ]
     ],
     "y": "It is the vertical gap between a data point and the model."
    },
    {
     "k": "A well chosen model leaves residuals with no clear shape."
    }
   ],
   "marks": 1,
   "pages": [
    14
   ],
   "calc": true
  },
  {
   "id": "u4-b-s-m11",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "The graph of $f(x) = |x - 2| - 3$ is shown. On which interval is $f$ increasing?\n\n[[plot -4 8 -5 5 | grid | abs 1,2,-3 | pt 2,-3 s (2, −3) | pt -1,0 sw −1 | pt 5,0 se 5]]",
   "opts": [
    {
     "t": "$x > 2$",
     "fb": "The graph goes up to the right of its lowest point.",
     "ok": true
    },
    {
     "t": "$x < 2$",
     "fb": "Read the graph from left to right.",
     "ok": false,
     "y": "Read the graph from right to left."
    },
    {
     "t": "$x > -3$",
     "fb": "An interval of increase is read along the $x$-axis.",
     "ok": false,
     "y": "Used the height of the vertex."
    },
    {
     "t": "$x > 5$",
     "fb": "The graph starts rising before it crosses the axis.",
     "ok": false,
     "y": "Confused increasing with positive."
    }
   ],
   "sol": [
    {
     "p": "Increasing means going up as $x$ moves to the right."
    },
    {
     "f": "[[plot -4 8 -5 5 | grid | abs 1,2,-3 | vd 2 | pt 2,-3 s (2, −3)]]",
     "c": "To the right of the dashed line the graph goes up."
    },
    {
     "w": "The graph turns at $x = 2$ and then rises",
     "r": "Find the turning point.",
     "rules": [
      [
       "Increasing and decreasing",
       "rises left to right: increasing. Falls: decreasing. Give intervals of $x$",
       "the vertex is at $x = 2$"
      ]
     ],
     "y": "The interval says for which inputs it happens, and the graph changes direction only at a turning point."
    },
    {
     "k": "$f(3) = -2$ and $f(6) = 1$, so it is going up."
    }
   ],
   "marks": 1,
   "pages": [
    1
   ],
   "calc": false
  },
  {
   "id": "u4-b-s-m12",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "What is the smallest $k$ for which $h(x) = x^2 - 6x + 1$, with $x \\ge k$, has an inverse function?",
   "hint": "sketch",
   "opts": [
    {
     "t": "$-8$",
     "fb": "A domain is made of inputs.",
     "ok": false,
     "y": "Used the height of the vertex."
    },
    {
     "t": "$6$",
     "fb": "Halve the coefficient of $x$.",
     "ok": false,
     "y": "Took the coefficient itself as the boundary."
    },
    {
     "t": "$3$",
     "fb": "The parabola turns at $x = 3$.",
     "ok": true
    },
    {
     "t": "$-3$",
     "fb": "Check the sign in the axis formula.",
     "ok": false,
     "y": "Lost a negative sign."
    }
   ],
   "sol": [
    {
     "p": "The domain must start at the turning point or later."
    },
    {
     "f": "[[plot -2 8 -10 6 | fd x^2-6x+1 ; -2 3 | fn x^2-6x+1 ; 3 8 | va 3 | pt 3,-8 s]]",
     "c": "The solid half passes the horizontal line test. It starts at the axis of symmetry."
    },
    {
     "w": "Axis $x = -\\dfrac{-6}{2} = 3$",
     "r": "Find the turning point.",
     "rules": [
      [
       "Axis of symmetry",
       "$x = -\\dfrac{b}{2a}$",
       "$a = 1$, $b = -6$"
      ]
     ],
     "y": "The two roots in the quadratic formula sit equally far on each side of $x = -\\dfrac{b}{2a}$."
    },
    {
     "k": "$h(2) = h(4) = -7$, so values on both sides of $3$ repeat."
    }
   ],
   "marks": 1,
   "pages": [
    12
   ],
   "calc": false
  },
  {
   "id": "u4-b-s-m13",
   "type": "mcq",
   "kind": "Definition",
   "stem": "An account is modeled by $V = 900(1.0025)^{12t}$, with $t$ in years. What is the yearly interest rate?",
   "opts": [
    {
     "t": "$0.25\\%$",
     "fb": "That is the rate for one month.",
     "ok": false,
     "y": "Read the monthly rate as the yearly rate."
    },
    {
     "t": "$3\\%$",
     "fb": "Each month adds $0.25\\%$, twelve times a year.",
     "ok": true
    },
    {
     "t": "$25\\%$",
     "fb": "Change $0.0025$ to a percent.",
     "ok": false,
     "y": "Moved the decimal point one place too few."
    },
    {
     "t": "$12\\%$",
     "fb": "The $12$ counts periods, not percent.",
     "ok": false,
     "y": "Read the number of periods as the rate."
    }
   ],
   "sol": [
    {
     "p": "The bracket holds the rate for one period."
    },
    {
     "w": "$0.0025 \\times 12 = 0.03$",
     "r": "Multiply the monthly rate by the months.",
     "rules": [
      [
       "Compound interest",
       "$A = P\\left(1 + \\dfrac{r}{n}\\right)^{nt}$",
       "$P = 900$, $n = 12$"
      ]
     ],
     "y": "Each of the $n$ periods in a year adds the fraction $\\dfrac{r}{n}$, so the amount is multiplied by $1 + \\dfrac{r}{n}$ once in every period."
    },
    {
     "k": "Over a year the monthly rates add to $3\\%$ before any compounding."
    }
   ],
   "marks": 1,
   "pages": [
    15
   ],
   "calc": true
  },
  {
   "id": "u4-b-s-f1",
   "type": "frq",
   "level": "On-level",
   "title": "A curve on an interval",
   "stem": "Let $h(x) = -x^2 + 4x + 5$ for $-2 \\le x \\le 5$.",
   "hint": "sketch",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the intercepts with both axes.",
     "sol": [
      {
       "p": "Put zero for one variable at a time."
      },
      {
       "f": "[[plot -4 7 -9 11 | fn -x^2+4*x+5 ; -2 5 | dots -1,0 5,0 0,5 | step 1 2]]",
       "c": "A quick sketch shows one $y$-intercept and two $x$-intercepts."
      },
      {
       "w": "$(0, 5)$",
       "r": "Substitute $x = 0$.",
       "m": "A1",
       "rules": [
        [
         "Intercepts",
         "on the $x$-axis $y = 0$, and on the $y$-axis $x = 0$",
         "on the $y$-axis"
        ]
       ],
       "y": "Every point on an axis has no distance from that axis."
      },
      {
       "w": "$-(x - 5)(x + 1) = 0$, so $(-1, 0)$ and $(5, 0)$",
       "r": "Factor out the negative and solve.",
       "m": "A1",
       "rules": [
        [
         "Zero product property",
         "if $pq = 0$, then $p = 0$ or $q = 0$",
         "two factors"
        ]
       ],
       "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
      },
      {
       "k": "Each factor vanishes at one of the two roots."
      }
     ],
     "ans": "$(0, 5)$, $(-1, 0)$ and $(5, 0)$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "State the range of $h$.",
     "sol": [
      {
       "p": "Find the turning point and compare it with both ends."
      },
      {
       "w": "Vertex $(2, 9)$",
       "r": "Use $x = -\\dfrac{b}{2a}$.",
       "m": "M1",
       "rules": [
        [
         "Vertex of a parabola",
         "opens upward: the vertex is the lowest point; opens downward: the highest",
         "$a = -1$, $b = 4$"
        ]
       ],
       "y": "A parabola turns only once, and it turns at its vertex."
      },
      {
       "f": "[[plot -4 7 -9 11 | fn -x^2+4*x+5 ; -2 5 | pt -2,-7 se (−2, −7) | pt 2,9 n (2, 9) | pt 5,0 ne (5, 0) | pt -1,0 nw (−1, 0) | pt 0,5 nw (0, 5) | step 1 2]]",
       "c": "Read the range from the lowest end point to the highest point."
      },
      {
       "w": "$-7 \\le y \\le 9$",
       "r": "The left end gives $-7$, the lowest.",
       "m": "A1",
       "rules": [
        [
         "Domain and range",
         "domain: all the inputs ($x$-values); range: all the outputs ($y$-values)",
         "ends at $x = -2$ and $x = 5$"
        ]
       ],
       "y": "The domain is read along the horizontal axis and the range along the vertical one."
      },
      {
       "k": "The end $x = 5$ gives height $0$, between the two extremes."
      }
     ],
     "ans": "$-7 \\le y \\le 9$"
    },
    {
     "label": "c",
     "marks": 1,
     "text": "For which values of $x$ is $h(x)$ positive?",
     "sol": [
      {
       "p": "Positive values are above the horizontal axis."
      },
      {
       "f": "[[plot -4 7 -9 11 | fn -x^2+4*x+5 ; -2 5 | under -x^2+4*x+5 ; -1 5 | dots -1,0 5,0 | step 1 2]]",
       "c": "The graph is above the axis between the intercepts."
      },
      {
       "w": "$-1 < x < 5$",
       "r": "Take the inputs between the two roots.",
       "m": "A1",
       "rules": [
        [
         "Solution of an inequality",
         "a value that makes the statement true",
         "the curve is above the axis"
        ]
       ],
       "y": "Substituting the value shows at once whether the statement holds."
      },
      {
       "k": "The midpoint $x = 2$ gives $9$, which is positive."
      }
     ],
     "ans": "$-1 < x < 5$"
    }
   ],
   "marks": 5,
   "pages": [
    1
   ],
   "calc": false
  },
  {
   "id": "u4-b-s-f2",
   "type": "frq",
   "level": "On-level",
   "title": "A missing function",
   "stem": "Let $f(x) = 2x^2 - x + 4$. A second function $g$ satisfies $(f + g)(x) = x^2 + 3x$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find $g(x)$.",
     "sol": [
      {
       "p": "Subtract $f$ from the sum."
      },
      {
       "w": "$x^2 + 3x - (2x^2 - x + 4)$",
       "r": "Keep $f$ in brackets.",
       "m": "M1",
       "rules": [
        [
         "Adding functions",
         "$(f \\pm g)(x) = f(x) \\pm g(x)$",
         "$g = (f + g) - f$"
        ]
       ],
       "y": "Both functions take the same input, and then their two outputs are added or subtracted."
      },
      {
       "w": "$g(x) = -x^2 + 4x - 4$",
       "r": "Collect like terms.",
       "m": "A1",
       "rules": [
        [
         "Like terms",
         "$px^n + qx^n = (p + q)x^n$",
         "$3x - (-x) = 4x$"
        ]
       ],
       "y": "$2x^2 + 3x^2$ is two squares and three more squares, five squares in all."
      },
      {
       "k": "Adding $f$ back gives $x^2 + 3x$."
      }
     ],
     "ans": "$g(x) = -x^2 + 4x - 4$"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "Find $g(5)$.",
     "sol": [
      {
       "p": "Replace the letter by five."
      },
      {
       "w": "$-25 + 20 - 4 = -9$",
       "r": "Put $5$ into each term and add.",
       "m": "A1",
       "rules": [
        [
         "Function notation",
         "$f(a)$ is the output when the input is $a$",
         "input $5$"
        ]
       ],
       "y": "The brackets name what goes into the rule."
      },
      {
       "k": "The other two functions give $f(5) = 49$ and a sum of $40$."
      }
     ],
     "ans": "$-9$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Solve $g(x) = 0$.",
     "sol": [
      {
       "p": "The quadratic is a negated perfect square."
      },
      {
       "w": "$-(x - 2)^2 = 0$",
       "r": "Factor out $-1$.",
       "m": "M1",
       "rules": [
        [
         "Square of a binomial",
         "$(a \\pm b)^2 = a^2 \\pm 2ab + b^2$",
         "$a = x$, $b = -2$"
        ]
       ],
       "y": "The bracket times itself has four products: $a^2$, two matching products $ab$ with the same sign, and $b^2$."
      },
      {
       "w": "$x = 2$ only",
       "r": "The square is zero once.",
       "m": "A1",
       "rules": [
        [
         "A square is never negative",
         "$u^2 \\ge 0$ for every real number $u$",
         "$(x - 2)^2$"
        ]
       ],
       "y": "A positive times a positive is positive, and so is a negative times a negative."
      },
      {
       "k": "A repeated root means the graph just touches the axis."
      }
     ],
     "ans": "$x = 2$"
    }
   ],
   "marks": 5,
   "pages": [
    2
   ],
   "calc": false
  },
  {
   "id": "u4-b-s-f3",
   "type": "frq",
   "level": "On-level",
   "title": "Find the root function",
   "stem": "The graph shows $y = a\\sqrt{x - h} + k$.\n\n[[plot -5 8 -4 7 | root -2,-3,5 | pt -3,5 nw (−3, 5) | pt 1,1 ne (1, 1) | step 1 2]]",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find $a$, $h$ and $k$.",
     "sol": [
      {
       "p": "The starting point gives the two shifts, and the other point gives the factor."
      },
      {
       "w": "$h = -3$, $k = 5$",
       "r": "Read the starting point.",
       "m": "A1",
       "rules": [
        [
         "Square root graph",
         "$y = a\\sqrt{x - h} + k$ starts at $(h, k)$",
         "start $(h, k)$"
        ]
       ],
       "y": "The root is smallest, $0$, when $x = h$, and there the value of $y$ is $k$."
      },
      {
       "w": "$1 = a\\sqrt{1 + 3} + 5$",
       "r": "Use $(1, 1)$.",
       "m": "M1",
       "rules": [
        [
         "Point on a line",
         "a point is on a line when its coordinates make the equation true",
         "$(1, 1)$ lies on the curve"
        ]
       ],
       "y": "The line is the picture of every pair $(x, y)$ that satisfies the equation."
      },
      {
       "w": "$a = -2$",
       "r": "Solve $2a = -4$.",
       "m": "A1"
      },
      {
       "k": "A negative factor matches a curve that falls from its start."
      }
     ],
     "ans": "$a = -2$, $h = -3$, $k = 5$"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "State the range.",
     "sol": [
      {
       "p": "The curve starts at its highest point."
      },
      {
       "f": "[[plot -5 8 -4 7 | fn 5-2*(x+3)^0.5 ; -3 8 | step 1 2 | ha 5 | pt -3,5 n (−3, 5)]]",
       "c": "The graph starts at the dashed line and goes down."
      },
      {
       "w": "$y \\le 5$",
       "r": "The root term is subtracted.",
       "m": "A1",
       "rules": [
        [
         "Domain and range",
         "domain: all the inputs ($x$-values); range: all the outputs ($y$-values)",
         "maximum at the start"
        ]
       ],
       "y": "The domain is read along the horizontal axis and the range along the vertical one."
      },
      {
       "k": "Every later point is lower than $(-3, 5)$."
      }
     ],
     "ans": "$y \\le 5$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Find the $x$-intercept.",
     "sol": [
      {
       "p": "Set the height to zero and isolate the root."
      },
      {
       "f": "[[plot -5 8 -4 7 | fn 5-2*(x+3)^0.5 ; -3 8 | step 1 2 | pt -3,5 nw (−3, 5) | pt 3.25,0 ne (?, 0)]]",
       "c": ""
      },
      {
       "w": "$\\sqrt{x + 3} = \\dfrac52$",
       "r": "Subtract $5$ and divide by $-2$.",
       "m": "M1",
       "rules": [
        [
         "Solution of an equation",
         "a value that makes both sides equal",
         "the height is $0$"
        ]
       ],
       "y": "Putting that value in turns the equation into a true statement, so substituting is the test."
      },
      {
       "w": "$x = \\dfrac{13}{4}$",
       "r": "Square and subtract $3$.",
       "m": "A1",
       "rules": [
        [
         "Squaring both sides",
         "$A = B$ leads to $A^2 = B^2$, but not the other way round",
         "the right side is positive"
        ]
       ],
       "y": "Opposite numbers have the same square, so squaring can let in answers that the first equation rejects. Check them."
      },
      {
       "k": "The graph crosses the axis a little to the right of $3$."
      }
     ],
     "ans": "$\\left(\\dfrac{13}{4}, 0\\right)$"
    }
   ],
   "marks": 6,
   "pages": [
    3
   ],
   "calc": false
  },
  {
   "id": "u4-b-s-f4",
   "type": "frq",
   "level": "On-level",
   "title": "Describe the changes",
   "stem": "Let $g(x) = \\dfrac12\\sqrt{4 - x} - 1$.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Describe the transformations that take $y = \\sqrt{x}$ to $y = g(x)$.",
     "sol": [
      {
       "p": "Rewrite the inside to show the reflection and the shift separately."
      },
      {
       "w": "$4 - x = -(x - 4)$",
       "r": "Factor out $-1$.",
       "m": "M1",
       "rules": [
        [
         "Transformations",
         "$y = a\\,f(b(x - h)) + k$",
         "$b = -1$, $h = 4$"
        ]
       ],
       "y": "Changes outside $f$ act on the outputs. Changes inside act on the inputs, so they move the graph sideways and in the opposite sense."
      },
      {
       "w": "Reflection in the $y$-axis, then $4$ units right",
       "r": "Read the input changes.",
       "m": "A1",
       "rules": [
        [
         "Shifting a graph",
         "$f(x) + k$ moves it up $k$, and $f(x - h)$ moves it right $h$",
         "$h = 4$"
        ]
       ],
       "y": "Adding outside changes each output; taking from $x$ makes the same output happen later."
      },
      {
       "w": "Vertical compression by $\\dfrac12$, then $1$ unit down",
       "r": "Read the output changes.",
       "m": "A1",
       "rules": [
        [
         "Stretching a graph",
         "$y = a\\,f(x)$: $|a| > 1$ stretches it, $0 < |a| < 1$ flattens it",
         "$a = \\tfrac12$"
        ]
       ],
       "y": "Every height is multiplied by $a$ while the inputs stay where they are."
      },
      {
       "k": "The start moves to $(4, -1)$."
      }
     ],
     "ans": "Reflection in the $y$-axis, compression $\\dfrac12$, $4$ right, $1$ down"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "The point $(9, 3)$ lies on $y = \\sqrt{x}$. Find its image on the graph of $g$.",
     "sol": [
      {
       "p": "Follow the input and the output separately."
      },
      {
       "w": "$4 - x = 9$ gives $x = -5$",
       "r": "Match the inside to $9$.",
       "m": "M1",
       "rules": [
        [
         "Transformations",
         "$y = a\\,f(b(x - h)) + k$",
         "inputs act inside the root"
        ]
       ],
       "y": "Changes outside $f$ act on the outputs. Changes inside act on the inputs, so they move the graph sideways and in the opposite sense."
      },
      {
       "w": "$\\left(-5, \\dfrac12\\right)$, since $\\dfrac12(3) - 1 = \\dfrac12$",
       "r": "Apply the output changes.",
       "m": "A1"
      },
      {
       "k": "Putting $-5$ into $g$ gives half of $3$, less $1$."
      }
     ],
     "ans": "$\\left(-5, \\dfrac12\\right)$"
    },
    {
     "label": "c",
     "marks": 1,
     "text": "State the domain of $g$.",
     "sol": [
      {
       "p": "The inside cannot be negative."
      },
      {
       "w": "$x \\le 4$",
       "r": "Solve $4 - x \\ge 0$.",
       "m": "A1",
       "rules": [
        [
         "Even root domain",
         "an even root needs $\\text{radicand} \\ge 0$",
         "$4 - x \\ge 0$"
        ]
       ],
       "y": "No real number has a negative square or fourth power, so there is no real even root of a negative number."
      },
      {
       "f": "[[plot -8 6 -3 4 | fn 0.5*sqrt(4-x)-1 ; -8 4 | pt 4,-1 se (4, −1) | pt -5,0.5 n (−5, 0.5)]]",
       "c": ""
      },
      {
       "k": "The reflected curve runs to the left of its start."
      }
     ],
     "ans": "$x \\le 4$"
    }
   ],
   "marks": 6,
   "pages": [
    4
   ],
   "calc": false
  },
  {
   "id": "u4-b-s-f5",
   "type": "frq",
   "level": "On-level",
   "title": "Two points and a level",
   "stem": "The graph of $f(x) = a \\cdot b^x + c$, with $b > 0$, has the horizontal asymptote $y = -4$ and passes through $(1, 2)$ and $(3, 50)$.",
   "parts": [
    {
     "label": "a",
     "marks": 1,
     "text": "Write down the value of $c$.",
     "sol": [
      {
       "p": "The asymptote gives the added constant."
      },
      {
       "f": "[[plot -3 4 -10 60 | grid | fn 2*3^x-4 | ha -4 | pt 1,2 e (1, 2) | pt 3,50 w (3, 50)]]",
       "c": "The curve gets close to the dashed line $y = -4$."
      },
      {
       "w": "$c = -4$",
       "r": "Match the asymptote.",
       "m": "A1",
       "rules": [
        [
         "Exponential asymptote",
         "$y = ab^x + k$ has the horizontal asymptote $y = k$",
         "$k = -4$"
        ]
       ],
       "y": "The power $b^x$ gets as close to $0$ as you like but never reaches it, so $y$ gets close to $k$."
      },
      {
       "k": "Far to the left the powers vanish and only $-4$ remains."
      }
     ],
     "ans": "$c = -4$"
    },
    {
     "label": "b",
     "marks": 4,
     "text": "Find $a$ and $b$.",
     "sol": [
      {
       "p": "Each point gives an equation, and dividing them removes $a$."
      },
      {
       "w": "$2 = ab - 4$ and $50 = ab^3 - 4$",
       "r": "Substitute both points.",
       "m": "M1",
       "rules": [
        [
         "Point on a line",
         "a point is on a line when its coordinates make the equation true",
         "both points lie on the curve"
        ]
       ],
       "y": "The line is the picture of every pair $(x, y)$ that satisfies the equation."
      },
      {
       "w": "$ab = 6$ and $ab^3 = 54$",
       "r": "Add $4$ to each.",
       "m": "A1"
      },
      {
       "w": "$b^2 = 9$, so $b = 3$",
       "r": "Divide, then take the positive root.",
       "m": "A1",
       "rules": [
        [
         "Quotient rule",
         "$\\dfrac{a^m}{a^n} = a^{m-n}$",
         "$b^3 \\div b = b^2$"
        ]
       ],
       "y": "Dividing cancels matching factors: $\\dfrac{5^3}{5^2} = \\dfrac{5 \\cdot 5 \\cdot 5}{5 \\cdot 5} = 5^{3-2}$. Fraction exponents follow the same rule."
      },
      {
       "w": "$a = 2$",
       "r": "Divide $6$ by $3$.",
       "m": "A1"
      },
      {
       "k": "The model $2 \\cdot 3^x - 4$ gives $14$ at $x = 2$, between the two points."
      }
     ],
     "ans": "$a = 2$, $b = 3$"
    }
   ],
   "marks": 5,
   "pages": [
    5
   ],
   "calc": false
  },
  {
   "id": "u4-b-s-f6",
   "type": "frq",
   "level": "On-level",
   "title": "Decay toward a floor",
   "stem": "Let $g(x) = 4\\left(\\dfrac12\\right)^x - 1$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the intercepts with both axes.",
     "sol": [
      {
       "p": "Make one variable zero in turn."
      },
      {
       "w": "$(0, 3)$",
       "r": "Substitute $x = 0$.",
       "m": "A1",
       "rules": [
        [
         "Zero exponent",
         "$a^0 = 1$ when $a \\ne 0$",
         "$\\left(\\tfrac12\\right)^0 = 1$"
        ]
       ],
       "y": "$\\dfrac{a^3}{a^3}$ is $1$, and the quotient rule writes it as $a^{3-3} = a^0$."
      },
      {
       "w": "$\\left(\\dfrac12\\right)^x = \\dfrac14$, so $(2, 0)$",
       "r": "Solve for the exponent.",
       "m": "A1",
       "rules": [
        [
         "Matching exponents",
         "if $b^m = b^n$ with $b > 0$ and $b \\ne 1$, then $m = n$",
         "$\\tfrac14 = \\left(\\tfrac12\\right)^2$"
        ]
       ],
       "y": "Powers of such a base never repeat a value, so equal powers need equal exponents."
      },
      {
       "k": "The heights fall from $3$ to $0$ over two units."
      }
     ],
     "ans": "$(0, 3)$ and $(2, 0)$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "State the domain and the range.",
     "sol": [
      {
       "p": "Any exponent is allowed, and the power stays positive."
      },
      {
       "w": "All real $x$",
       "r": "Any exponent works.",
       "m": "A1",
       "rules": [
        [
         "Exponential function",
         "$y = ab^x$, where $a$ is the value at $x = 0$ and $b$ is the multiplier",
         "base $\\tfrac12$"
        ]
       ],
       "y": "Each step of $1$ in $x$ multiplies $y$ by $b$ once more, and $b^0 = 1$ leaves $a$ at the start."
      },
      {
       "w": "$g(x) > -1$",
       "r": "The power term is always above zero.",
       "m": "A1",
       "rules": [
        [
         "Exponential asymptote",
         "$y = ab^x + k$ has the horizontal asymptote $y = k$",
         "$k = -1$"
        ]
       ],
       "y": "The power $b^x$ gets as close to $0$ as you like but never reaches it, so $y$ gets close to $k$."
      },
      {
       "k": "No input makes the height reach $-1$."
      }
     ],
     "ans": "All real $x$; $g(x) > -1$"
    },
    {
     "label": "c",
     "marks": 1,
     "text": "What happens to $g(x)$ as $x$ becomes very large?",
     "sol": [
      {
       "p": "The base is below one, so the powers shrink."
      },
      {
       "w": "$g(x) \\to -1$",
       "r": "The first term dies away.",
       "m": "A1",
       "rules": [
        [
         "Exponential decay",
         "$y = a(1 - r)^t$, where $r$ is the rate as a decimal",
         "base below $1$"
        ]
       ],
       "y": "Losing the fraction $r$ leaves $1 - r$ of the amount after each period."
      },
      {
       "f": "[[plot -3 6 -3 12 | fn 4*0.5^x-1 ; -1.6 5.5 | ha -1 | pt 0,3 ne (0, 3) | pt 2,0 ne (2, 0) | step 1 2]]",
       "c": ""
      },
      {
       "k": "At $x = 10$ the height is about $-0.996$."
      }
     ],
     "ans": "It approaches $-1$"
    }
   ],
   "marks": 5,
   "pages": [
    6
   ],
   "calc": false
  },
  {
   "id": "u4-b-s-f7",
   "type": "frq",
   "level": "On-level",
   "title": "Find the half-life",
   "stem": "A sample of a substance has $500$ g at the start. After $18$ days only $125$ g remain.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the half-life.",
     "sol": [
      {
       "p": "See how many halvings take $500$ to $125$."
      },
      {
       "w": "$500 \\to 250 \\to 125$ is two halvings",
       "r": "Halve until the value matches.",
       "m": "M1",
       "rules": [
        [
         "Half-life",
         "$y = a\\left(\\dfrac12\\right)^{t/h}$, where $h$ is the half-life",
         "each halving is one half-life"
        ]
       ],
       "y": "The amount is halved once every $h$ units of time, and $t/h$ counts how many halvings have happened."
      },
      {
       "w": "$9$ days",
       "r": "Share $18$ days between two.",
       "m": "A1"
      },
      {
       "k": "Two half-lives of $9$ days make $18$."
      }
     ],
     "ans": "$9$ days"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "How much remains after $30$ days?",
     "sol": [
      {
       "p": "Put the half-life into the model, then use the time."
      },
      {
       "w": "$500\\left(\\dfrac12\\right)^{30/9}$",
       "r": "Write the model at $t = 30$.",
       "m": "M1",
       "rules": [
        [
         "Function notation",
         "$f(a)$ is the output when the input is $a$",
         "input $30$"
        ]
       ],
       "y": "The brackets name what goes into the rule."
      },
      {
       "w": "$49.6$ g",
       "r": "Work out the power on the calculator.",
       "m": "A1"
      },
      {
       "k": "Three half-lives, $27$ days, leave $62.5$ g."
      }
     ],
     "ans": "About $49.6$ g"
    },
    {
     "label": "c",
     "marks": 3,
     "text": "The sample is thrown away when less than $20$ g remain. After how many days is this?",
     "sol": [
      {
       "p": "Find when the mass equals $20$ g."
      },
      {
       "w": "$500(0.5)^{t/9} = 20$",
       "r": "Set up the equation.",
       "m": "M1",
       "rules": [
        [
         "Solution of an equation",
         "a value that makes both sides equal",
         "mass $20$"
        ]
       ],
       "y": "Putting that value in turns the equation into a true statement, so substituting is the test."
      },
      {
       "w": "G-Solv, ISCT: $t = 41.8$",
       "r": "Read the crossing.",
       "m": "A1",
       "rules": [
        [
         "Intersections",
         "$f(x) = g(x)$ where the two graphs meet; the solutions are the $x$-values",
         "the model and $y = 20$"
        ]
       ],
       "y": "At a meeting point both graphs have the same height for the same input."
      },
      {
       "f": "[[plot -3 60 -40 540 | fn 500*0.5^(x/9) ; 0 55 | dash 0,20 | pt 41.8,20 n (41.8, 20) | xl t (days) | yl mass (g) | step 9 100]]",
       "c": ""
      },
      {
       "w": "After about $41.8$ days",
       "r": "The mass keeps falling after this.",
       "m": "A1"
      },
      {
       "k": "Four half-lives, $36$ days, still leave $31$ g."
      }
     ],
     "ans": "After about $41.8$ days"
    }
   ],
   "marks": 7,
   "pages": [
    7
   ],
   "calc": true
  },
  {
   "id": "u4-b-s-f8",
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
   "calc": false
  },
  {
   "id": "u4-b-s-f9",
   "type": "frq",
   "level": "On-level",
   "title": "A join with no gap",
   "stem": "The function $g$ has no jump at $x = 2$.\n\n$$g(x) = \\begin{cases} x^2 + k & x < 2 \\\\ 3x - 1 & x \\ge 2 \\end{cases}$$",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find $k$.",
     "sol": [
      {
       "p": "Both rules must give the same height at the boundary."
      },
      {
       "f": "[[plot -3 5 -2 13 | grid | fn x^2+1 ; -3 2 | fn 3*x-1 ; 2 4.6 | pt 2,5 se (2, 5)]]",
       "c": "The two pieces have to meet at $x = 2$."
      },
      {
       "w": "$4 + k = 5$",
       "r": "Put $x = 2$ into each rule.",
       "m": "M1",
       "rules": [
        [
         "Piecewise function",
         "use the rule whose part of the domain contains the input",
         "the values agree at $x = 2$"
        ]
       ],
       "y": "Each rule only describes the function on its own part, so the input decides which rule applies."
      },
      {
       "w": "$k = 1$",
       "r": "Subtract $4$.",
       "m": "A1"
      },
      {
       "k": "The pieces give $4 + 1$ and $6 - 1$ at the join."
      }
     ],
     "ans": "$k = 1$"
    },
    {
     "label": "b",
     "marks": 4,
     "text": "Solve $g(x) = 10$.",
     "sol": [
      {
       "p": "Solve each rule and keep only roots that lie in its interval."
      },
      {
       "f": "[[plot -4 5 -2 13 | grid | fn x^2+1 ; -3.4 2 | fn 3*x-1 ; 2 4.6 | dots 2,5 | ha 10 | pt -3,10 ne (?, 10) | pt 3.667,10 se (?, 10)]]",
       "c": "The dashed line $y = 10$ meets each piece once."
      },
      {
       "w": "$x^2 + 1 = 10$ gives $x = \\pm 3$",
       "r": "Solve the curved piece.",
       "m": "M1",
       "rules": [
        [
         "Square roots of a number",
         "$x^2 = a$ with $a > 0$ gives $x = \\pm\\sqrt{a}$",
         "$x^2 = 9$"
        ]
       ],
       "y": "A negative number squared is positive, so both signs give back $a$."
      },
      {
       "w": "$x = -3$, since $3$ is not less than $2$",
       "r": "Reject the root outside the interval.",
       "m": "A1",
       "rules": [
        [
         "Extraneous solution",
         "test each answer in the equation as first written, and reject any that fails",
         "$3 \\ge 2$"
        ]
       ],
       "y": "Splitting into cases drops a condition, so a case can produce a number that does not fit the first equation."
      },
      {
       "w": "$3x - 1 = 10$ gives $x = \\dfrac{11}{3}$",
       "r": "Solve the straight piece.",
       "m": "A1",
       "rules": [
        [
         "Solution of an equation",
         "a value that makes both sides equal",
         "$\\tfrac{11}{3} \\ge 2$"
        ]
       ],
       "y": "Putting that value in turns the equation into a true statement, so substituting is the test."
      },
      {
       "w": "Solutions $x = -3$ and $x = \\dfrac{11}{3}$",
       "r": "Collect the answers.",
       "m": "A1"
      },
      {
       "k": "Both inputs return the height $10$ from their own rules."
      }
     ],
     "ans": "$x = -3$ or $x = \\dfrac{11}{3}$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Find $g(g(1))$.",
     "sol": [
      {
       "p": "Evaluate the inside first, then choose the rule again."
      },
      {
       "w": "$g(1) = 2$",
       "r": "Use the first rule.",
       "m": "M1",
       "rules": [
        [
         "Function notation",
         "$f(a)$ is the output when the input is $a$",
         "input $1$"
        ]
       ],
       "y": "The brackets name what goes into the rule."
      },
      {
       "w": "$g(2) = 5$",
       "r": "Use the second rule.",
       "m": "A1",
       "rules": [
        [
         "Composite function",
         "$(f \\circ g)(x) = f(g(x))$",
         "the inner value picks the rule"
        ]
       ],
       "y": "The inside function runs first, and its output becomes the input of the outside one."
      },
      {
       "k": "The inner value sits exactly on the boundary, where both rules agree."
      }
     ],
     "ans": "$5$"
    }
   ],
   "marks": 8,
   "pages": [
    9
   ],
   "calc": false
  },
  {
   "id": "u4-b-s-f10",
   "type": "frq",
   "level": "On-level",
   "title": "A table and a rule",
   "stem": "The function $f$ is given by a table, and $g(x) = 2x - 1$.\n\n| $x$ ¦ $1$ ¦ $2$ ¦ $3$ ¦ $4$ ¦ $5$\n| $f(x)$ ¦ $4$ ¦ $1$ ¦ $5$ ¦ $2$ ¦ $3$",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find $(f \\circ g)(2)$ and $(g \\circ f)(2)$.",
     "sol": [
      {
       "p": "Read the order from right to left."
      },
      {
       "f": "[[geo auto 330 90 | part 0,0 1.6,0 1.6,1.2 0,1.2 | name 0.8,0.6 2 | arr 1.7,0.6 3.4,0.6 | name 2.55,1.25 g | poly 3.5,0 5.1,0 5.1,1.2 3.5,1.2 | name 4.3,0.6 ? | arr 5.2,0.6 6.9,0.6 | name 6.05,1.25 f | part 7,0 8.6,0 8.6,1.2 7,1.2 | name 7.8,0.6 ?]]",
       "c": "For $(f \\circ g)(2)$, first $g$, then $f$. For $(g \\circ f)(2)$ the order is the other way round."
      },
      {
       "w": "$f(g(2)) = f(3) = 5$",
       "r": "Use the rule, then the table.",
       "m": "A1",
       "rules": [
        [
         "Composite function",
         "$(f \\circ g)(x) = f(g(x))$",
         "$g$ acts first"
        ]
       ],
       "y": "The inside function runs first, and its output becomes the input of the outside one."
      },
      {
       "w": "$g(f(2)) = g(1) = 1$",
       "r": "Use the table, then the rule.",
       "m": "A1",
       "rules": [
        [
         "Function notation",
         "$f(a)$ is the output when the input is $a$",
         "input $2$"
        ]
       ],
       "y": "The brackets name what goes into the rule."
      },
      {
       "k": "The two orders give different numbers."
      }
     ],
     "ans": "$(f \\circ g)(2) = 5$, $(g \\circ f)(2) = 1$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Solve $f(g(x)) = 2$.",
     "sol": [
      {
       "p": "First find which input of $f$ gives $2$."
      },
      {
       "w": "$g(x) = 4$",
       "r": "Read the table backwards.",
       "m": "M1",
       "rules": [
        [
         "Inverse points",
         "$(a, b)$ on $f$ means $(b, a)$ on $f^{-1}$",
         "$(4, 2)$ on $f$"
        ]
       ],
       "y": "The inverse runs the function backwards, so what went in now comes out."
      },
      {
       "w": "$x = \\dfrac52$",
       "r": "Solve $2x - 1 = 4$.",
       "m": "A1",
       "rules": [
        [
         "Solution of an equation",
         "a value that makes both sides equal",
         "the input of $g$"
        ]
       ],
       "y": "Putting that value in turns the equation into a true statement, so substituting is the test."
      },
      {
       "k": "Twice $2.5$ less $1$ is $4$, and $f(4) = 2$."
      }
     ],
     "ans": "$x = \\dfrac52$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Solve $(g \\circ g)(x) = 17$.",
     "sol": [
      {
       "p": "Apply the rule twice and then solve."
      },
      {
       "w": "$2(2x - 1) - 1 = 4x - 3$",
       "r": "Substitute the rule into itself.",
       "m": "M1",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "$2$ times each term"
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "w": "$x = 5$",
       "r": "Solve $4x - 3 = 17$.",
       "m": "A1"
      },
      {
       "k": "From $5$ the rule gives $9$, then $17$."
      }
     ],
     "ans": "$x = 5$"
    }
   ],
   "marks": 6,
   "pages": [
    10
   ],
   "calc": false
  },
  {
   "id": "u4-b-s-f11",
   "type": "frq",
   "level": "On-level",
   "title": "Inverses from tables",
   "stem": "The table gives a function $f$.\n\n| $x$ ¦ $-2$ ¦ $0$ ¦ $1$ ¦ $4$\n| $f(x)$ ¦ $7$ ¦ $3$ ¦ $1$ ¦ $-5$",
   "parts": [
    {
     "label": "a",
     "marks": 1,
     "text": "Find $f^{-1}(3)$.",
     "sol": [
      {
       "p": "Look for the number among the outputs."
      },
      {
       "w": "$f^{-1}(3) = 0$",
       "r": "Read the column with output $3$.",
       "m": "A1",
       "rules": [
        [
         "Inverse points",
         "$(a, b)$ on $f$ means $(b, a)$ on $f^{-1}$",
         "$(0, 3)$ on $f$"
        ]
       ],
       "y": "The inverse runs the function backwards, so what went in now comes out."
      },
      {
       "k": "The table sends $0$ to $3$."
      }
     ],
     "ans": "$0$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "A function $g$ has $g(1) = 4$, $g(2) = 9$ and $g(3) = 4$. Explain why $g$ has no inverse function.",
     "sol": [
      {
       "p": "An inverse needs each output to come from one input."
      },
      {
       "f": "[[map 1 2 3 | 4 9 | 1>4 2>9 3>4 | Input ; Output]]",
       "c": "Two arrows arrive at $4$, so there is no single way back."
      },
      {
       "w": "Output $4$ comes from both $1$ and $3$",
       "r": "Find the repeated output.",
       "m": "M1",
       "rules": [
        [
         "Horizontal line test",
         "the inverse is a function if no horizontal line meets the graph twice",
         "one output twice"
        ]
       ],
       "y": "A horizontal line is one output. Meeting the graph twice would mean the inverse gives two answers."
      },
      {
       "w": "So $g^{-1}(4)$ would have two values, which a function cannot",
       "r": "State the failure.",
       "m": "R1",
       "rules": [
        [
         "Function",
         "each input has exactly one output",
         "one output for each input"
        ]
       ],
       "y": "A function is something you can rely on: the same input must always give the same result."
      },
      {
       "k": "On a graph a level line at height $4$ would meet two points."
      }
     ],
     "ans": "Because $4$ is the output of two inputs"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "State the domain and range of $f^{-1}$.",
     "sol": [
      {
       "p": "Exchange the two rows of the table."
      },
      {
       "w": "Domain $\\{-5, 1, 3, 7\\}$",
       "r": "Take the outputs of $f$.",
       "m": "A1",
       "rules": [
        [
         "Inverse domain and range",
         "the domain of $f^{-1}$ is the range of $f$, and the range of $f^{-1}$ is the domain of $f$",
         "outputs of $f$"
        ]
       ],
       "y": "The inverse runs backwards, so the old outputs are the new inputs."
      },
      {
       "w": "Range $\\{-2, 0, 1, 4\\}$",
       "r": "Take the inputs of $f$.",
       "m": "A1",
       "rules": [
        [
         "Inverse domain and range",
         "the domain of $f^{-1}$ is the range of $f$, and the range of $f^{-1}$ is the domain of $f$",
         "inputs of $f$"
        ]
       ],
       "y": "The inverse runs backwards, so the old outputs are the new inputs."
      },
      {
       "k": "Each set has four members, one for each column."
      }
     ],
     "ans": "Domain $\\{-5, 1, 3, 7\\}$, range $\\{-2, 0, 1, 4\\}$"
    }
   ],
   "marks": 5,
   "pages": [
    11
   ],
   "calc": false
  },
  {
   "id": "u4-b-s-f12",
   "type": "frq",
   "level": "On-level",
   "title": "Half a parabola",
   "stem": "Let $g(x) = (x + 5)^2 - 1$ for $x \\ge -5$.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find $g^{-1}(x)$.",
     "sol": [
      {
       "p": "Swap the variables, then undo the shift and the square."
      },
      {
       "w": "$x = (y + 5)^2 - 1$",
       "r": "Exchange $x$ and $y$.",
       "m": "M1",
       "rules": [
        [
         "Finding an inverse",
         "write $y = f(x)$, swap $x$ and $y$, then solve for $y$",
         "$y = g(x)$"
        ]
       ],
       "y": "The swap says that input and output have changed places, and solving for $y$ gives the rule for the new output."
      },
      {
       "w": "$y + 5 = \\sqrt{x + 1}$",
       "r": "Add $1$ and take the positive root.",
       "m": "A1",
       "rules": [
        [
         "Square roots of a number",
         "$x^2 = a$ with $a > 0$ gives $x = \\pm\\sqrt{a}$",
         "$y + 5 \\ge 0$"
        ]
       ],
       "y": "A negative number squared is positive, so both signs give back $a$."
      },
      {
       "w": "$g^{-1}(x) = \\sqrt{x + 1} - 5$",
       "r": "Subtract $5$.",
       "m": "A1"
      },
      {
       "f": "[[plot -7 7 -7 7 | grid | fn (x+5)^2-1 ; -5 -2.17 | fn (x+1)^0.5-5 ; -1 7 | fd x | pt -5,-1 w (−5, −1) | pt -1,-5 s (−1, −5)]]",
       "c": "The inverse is the reflection in the dashed line $y = x$."
      },
      {
       "k": "The pair $(-2, 8)$ on $g$ turns into $(8, -2)$."
      }
     ],
     "ans": "$g^{-1}(x) = \\sqrt{x + 1} - 5$"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "State the domain of $g^{-1}$.",
     "sol": [
      {
       "p": "It equals the range of $g$."
      },
      {
       "w": "$x \\ge -1$",
       "r": "The vertex gives the lowest output.",
       "m": "A1",
       "rules": [
        [
         "Inverse domain and range",
         "the domain of $f^{-1}$ is the range of $f$, and the range of $f^{-1}$ is the domain of $f$",
         "range of $g$"
        ]
       ],
       "y": "The inverse runs backwards, so the old outputs are the new inputs."
      },
      {
       "k": "The lowest point of $g$ is $(-5, -1)$."
      }
     ],
     "ans": "$x \\ge -1$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Solve $g^{-1}(x) = -2$.",
     "sol": [
      {
       "p": "Undoing an inverse means applying the function."
      },
      {
       "w": "$x = g(-2)$",
       "r": "Apply $g$ to both sides.",
       "m": "M1",
       "rules": [
        [
         "Inverse functions",
         "$f(g(x)) = x$ and $g(f(x)) = x$",
         "$g$ undoes $g^{-1}$"
        ]
       ],
       "y": "Each function undoes the other, so doing both brings back the starting number."
      },
      {
       "w": "$x = 8$",
       "r": "Evaluate $g(-2)$.",
       "m": "A1"
      },
      {
       "k": "The rule from part (a) gives $\\sqrt9 - 5 = -2$."
      }
     ],
     "ans": "$x = 8$"
    }
   ],
   "marks": 6,
   "pages": [
    12
   ],
   "calc": false
  },
  {
   "id": "u4-b-s-f13",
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
    13
   ],
   "calc": true
  },
  {
   "id": "u4-b-s-f14",
   "type": "frq",
   "level": "On-level",
   "title": "Price and profit",
   "stem": "A shop records its weekly profit $y$, in thousands of baht, at different prices $x$, in hundreds of baht.\n\n| $x$ ¦ $1$ ¦ $2$ ¦ $3$ ¦ $4$ ¦ $5$\n| $y$ ¦ $7$ ¦ $12$ ¦ $15$ ¦ $14$ ¦ $11$",
   "hint": "units",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find a quadratic regression model.",
     "sol": [
      {
       "p": "The profit rises and then falls, so fit a parabola."
      },
      {
       "w": "Run STAT, CALC, REG, X²,",
       "r": "Enter the five pairs.",
       "m": "M1",
       "rules": [
        [
         "Vertex of a parabola",
         "opens upward: the vertex is the lowest point; opens downward: the highest",
         "one highest point"
        ]
       ],
       "y": "A parabola turns only once, and it turns at its vertex."
      },
      {
       "w": "$y = -1.43x^2 + 9.57x - 1.20$",
       "r": "Round to 3 significant figures.",
       "m": "A1"
      },
      {
       "f": "[[plot -0.5 7 -2 18 | fn -1.42857*x^2+9.57143*x-1.2 ; 0.5 6 | dots 1,7 2,12 3,15 4,14 5,11 | xl x | yl y | step 1 2]]",
       "c": ""
      },
      {
       "k": "The leading coefficient is negative, so the parabola opens downward."
      }
     ],
     "ans": "$y = -1.43x^2 + 9.57x - 1.20$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Which price does the model say gives the largest profit, and what is that profit?",
     "sol": [
      {
       "p": "The top of the parabola is the vertex."
      },
      {
       "w": "$x = 3.35$, a price of $335$ baht",
       "r": "Use G-Solv, MAX.",
       "m": "A1",
       "rules": [
        [
         "Vertex of a parabola",
         "opens upward: the vertex is the lowest point; opens downward: the highest",
         "maximum"
        ]
       ],
       "y": "A parabola turns only once, and it turns at its vertex."
      },
      {
       "w": "About $14.8$ thousand baht",
       "r": "Read the height.",
       "m": "A1"
      },
      {
       "k": "The data peak near price $3$, close to this vertex."
      }
     ],
     "ans": "About $335$ baht, giving about $14\\,800$ baht"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "State $R^2$ and find the residual at $x = 3$.",
     "sol": [
      {
       "p": "Read the fit value, then subtract the prediction from the data."
      },
      {
       "w": "$R^2 = 0.994$",
       "r": "Read the screen.",
       "m": "A1",
       "rules": [
        [
         "Coefficient of determination",
         "$R^2$ is the fraction of the variation in $y$ that the model accounts for",
         "close to $1$"
        ]
       ],
       "y": "It compares the scatter left around the model with the scatter around the mean."
      },
      {
       "w": "$15 - 14.66 = 0.343$ with unrounded values",
       "r": "Actual minus predicted.",
       "m": "A1",
       "rules": [
        [
         "Residual",
         "residual $=$ actual value $-$ predicted value",
         "observed minus predicted"
        ]
       ],
       "y": "It is the vertical gap between a data point and the model."
      },
      {
       "k": "A small positive residual means the point sits just above the curve."
      }
     ],
     "ans": "$R^2 = 0.994$, residual about $0.343$"
    }
   ],
   "marks": 6,
   "pages": [
    14
   ],
   "calc": true
  },
  {
   "id": "u4-b-s-f18",
   "type": "frq",
   "level": "On-level",
   "title": "Money needed now",
   "stem": "Niran wants to have $50000$ baht in $10$ years in an account that pays $3\\%$ per year, compounded annually.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "How much must be invested now, to the nearest baht?",
     "sol": [
      {
       "p": "The final value is known and the starting amount is not, so solve the model for the start."
      },
      {
       "w": "$50000 = P(1.03)^{10}$",
       "r": "Write the model with what is known.",
       "m": "M1",
       "rules": [
        [
         "Compound interest",
         "$A = P\\left(1 + \\dfrac{r}{n}\\right)^{nt}$",
         "$r = 0.03$, $n = 1$, $t = 10$"
        ]
       ],
       "y": "Each of the $n$ periods in a year adds the fraction $\\dfrac{r}{n}$, so the amount is multiplied by $1 + \\dfrac{r}{n}$ once in every period."
      },
      {
       "w": "$P = \\dfrac{50000}{1.03^{10}}$",
       "r": "Divide by the growth factor.",
       "m": "M1"
      },
      {
       "w": "$37205$ baht $(37204.69\\ldots)$",
       "r": "Evaluate and round.",
       "m": "A1"
      },
      {
       "k": "Growing $37205$ for $10$ years gives about $50000$."
      }
     ],
     "ans": "$37205$ baht"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "How much of the $50000$ baht is interest?",
     "sol": [
      {
       "p": "Interest is the part that was not put in."
      },
      {
       "w": "$50000 - 37205 = 12795$ baht",
       "r": "Subtract the investment.",
       "m": "A1"
      },
      {
       "k": "The two parts add to $50000$."
      }
     ],
     "ans": "$12795$ baht"
    },
    {
     "label": "c",
     "marks": 1,
     "text": "By what single number is the investment multiplied over the $10$ years? Give $3$ decimal places.",
     "sol": [
      {
       "p": "Ten yearly multipliers act one after another."
      },
      {
       "w": "$1.03^{10} = 1.344$",
       "r": "Raise the yearly multiplier to the power $10$.",
       "m": "A1",
       "rules": [
        [
         "Compound interest",
         "$A = P\\left(1 + \\dfrac{r}{n}\\right)^{nt}$",
         "$r = 0.03$, $n = 1$, $t = 10$"
        ]
       ],
       "y": "Each of the $n$ periods in a year adds the fraction $\\dfrac{r}{n}$, so the amount is multiplied by $1 + \\dfrac{r}{n}$ once in every period."
      },
      {
       "k": "The amount $37205 \\times 1.344$ is about $50000$."
      }
     ],
     "ans": "$1.344$"
    }
   ],
   "marks": 5,
   "pages": [
    15
   ],
   "calc": true
  },
  {
   "id": "u4-b-s-f15",
   "type": "frq",
   "level": "Multistage",
   "title": "A weed and the plants it replaces",
   "stem": "A weed covers $50$ m² of a pond and spreads by $12\\%$ each month. A native plant covers $400$ m² and shrinks by $7\\%$ each month. Let $W$ and $N$ be the areas in m² after $t$ months.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write a model for each area.",
     "sol": [
      {
       "p": "One area multiplies by more than one each month, the other by less."
      },
      {
       "w": "$W = 50(1.12)^t$",
       "r": "Growth of $12\\%$.",
       "m": "A1",
       "rules": [
        [
         "Exponential growth",
         "$y = a(1 + r)^t$, where $r$ is the rate as a decimal",
         "$r = 0.12$"
        ]
       ],
       "y": "Keeping $100\\%$ and adding the rate multiplies the amount by $1 + r$ in every period."
      },
      {
       "w": "$N = 400(0.93)^t$",
       "r": "Loss of $7\\%$.",
       "m": "A1",
       "rules": [
        [
         "Exponential decay",
         "$y = a(1 - r)^t$, where $r$ is the rate as a decimal",
         "$r = 0.07$"
        ]
       ],
       "y": "Losing the fraction $r$ leaves $1 - r$ of the amount after each period."
      },
      {
       "k": "Month zero returns $50$ m² and $400$ m²."
      }
     ],
     "ans": "$W = 50(1.12)^t$, $N = 400(0.93)^t$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "After how many months are the two areas equal?",
     "sol": [
      {
       "p": "Look for the point where the two curves meet."
      },
      {
       "w": "Graph both, then G-Solv, ISCT",
       "r": "Find the crossing.",
       "m": "M1",
       "rules": [
        [
         "Intersections",
         "$f(x) = g(x)$ where the two graphs meet; the solutions are the $x$-values",
         "$W(t) = N(t)$"
        ]
       ],
       "y": "At a meeting point both graphs have the same height for the same input."
      },
      {
       "w": "$t = 11.2$ months",
       "r": "Read it.",
       "m": "A1"
      },
      {
       "k": "Both areas are then close to $178$ m²."
      }
     ],
     "ans": "About $11.2$ months"
    },
    {
     "label": "c",
     "marks": 3,
     "text": "After how many months is the weed area three times the native area?",
     "sol": [
      {
       "p": "Make the larger area equal to three copies of the smaller."
      },
      {
       "w": "$50(1.12)^t = 1200(0.93)^t$",
       "r": "Write $W = 3N$.",
       "m": "M1",
       "rules": [
        [
         "Solution of an equation",
         "a value that makes both sides equal",
         "$W = 3N$"
        ]
       ],
       "y": "Putting that value in turns the equation into a true statement, so substituting is the test."
      },
      {
       "w": "$t = 17.1$ from the graphs",
       "r": "Use G-Solv, ISCT.",
       "m": "A1",
       "rules": [
        [
         "Intersections",
         "$f(x) = g(x)$ where the two graphs meet; the solutions are the $x$-values",
         "the weed and three times the native"
        ]
       ],
       "y": "At a meeting point both graphs have the same height for the same input."
      },
      {
       "f": "[[plot -1 22 -40 500 | fn 50*1.12^x ; 0 19 | fn 1200*0.93^x ; 12 21 | pt 17.09,347 nw (17.1, 347) | xl t (months) | yl area (m²) | step 3 100]]",
       "c": ""
      },
      {
       "w": "After about $17.1$ months",
       "r": "The ratio grows from then on.",
       "m": "A1"
      },
      {
       "k": "At that time $W$ is about $347$ and $N$ about $116$."
      }
     ],
     "ans": "About $17.1$ months"
    }
   ],
   "marks": 7,
   "pages": [
    5,
    7
   ],
   "calc": true
  },
  {
   "id": "u4-b-s-f16",
   "type": "frq",
   "level": "Multistage",
   "title": "Recover the outer function",
   "stem": "Let $g(x) = 4x - 5$. A function $f$ satisfies $(f \\circ g)(x) = 16x^2 - 40x + 27$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find $g^{-1}(x)$.",
     "sol": [
      {
       "p": "Undo the subtraction, then the multiplication."
      },
      {
       "w": "$x = 4y - 5$",
       "r": "Swap the variables.",
       "m": "M1",
       "rules": [
        [
         "Finding an inverse",
         "write $y = f(x)$, swap $x$ and $y$, then solve for $y$",
         "$y = g(x)$"
        ]
       ],
       "y": "The swap says that input and output have changed places, and solving for $y$ gives the rule for the new output."
      },
      {
       "w": "$g^{-1}(x) = \\dfrac{x + 5}{4}$",
       "r": "Solve for $y$.",
       "m": "A1"
      },
      {
       "k": "Applying the rule to $3$ gives $7$, and the inverse gives $3$ back."
      }
     ],
     "ans": "$g^{-1}(x) = \\dfrac{x + 5}{4}$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Find $f(x)$.",
     "sol": [
      {
       "p": "Replacing the input by $g^{-1}(x)$ cancels the inner function."
      },
      {
       "w": "$f(x) = 16\\left(\\dfrac{x + 5}{4}\\right)^2 - 40\\left(\\dfrac{x + 5}{4}\\right) + 27$",
       "r": "Substitute $g^{-1}(x)$.",
       "m": "M1",
       "rules": [
        [
         "Inverse functions",
         "$f(g(x)) = x$ and $g(f(x)) = x$",
         "$g(g^{-1}(x)) = x$"
        ]
       ],
       "y": "Each function undoes the other, so doing both brings back the starting number."
      },
      {
       "w": "$(x + 5)^2 - 10(x + 5) + 27$",
       "r": "Simplify each fraction.",
       "m": "A1",
       "rules": [
        [
         "Power of a quotient",
         "$\\left(\\dfrac{a}{b}\\right)^n = \\dfrac{a^n}{b^n}$",
         "$4^2 = 16$"
        ]
       ],
       "y": "The fraction is used as a factor $n$ times, so the tops multiply together and so do the bottoms."
      },
      {
       "w": "$f(x) = x^2 + 2$",
       "r": "Expand and collect.",
       "m": "A1",
       "rules": [
        [
         "Square of a binomial",
         "$(a \\pm b)^2 = a^2 \\pm 2ab + b^2$",
         "$a = x$, $b = 5$"
        ]
       ],
       "y": "The bracket times itself has four products: $a^2$, two matching products $ab$ with the same sign, and $b^2$."
      },
      {
       "k": "Putting $g(x)$ into the answer gives $(4x - 5)^2 + 2$, the given expression."
      }
     ],
     "ans": "$f(x) = x^2 + 2$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Solve $f(x) = 11$.",
     "sol": [
      {
       "p": "The function is now a simple quadratic."
      },
      {
       "w": "$x^2 = 9$",
       "r": "Subtract $2$.",
       "m": "M1",
       "rules": [
        [
         "Solution of an equation",
         "a value that makes both sides equal",
         "height $11$"
        ]
       ],
       "y": "Putting that value in turns the equation into a true statement, so substituting is the test."
      },
      {
       "w": "$x = \\pm 3$",
       "r": "Take both roots.",
       "m": "A1",
       "rules": [
        [
         "Square roots of a number",
         "$x^2 = a$ with $a > 0$ gives $x = \\pm\\sqrt{a}$",
         "$x^2 = 9$"
        ]
       ],
       "y": "A negative number squared is positive, so both signs give back $a$."
      },
      {
       "k": "Both roots square to $9$, and adding $2$ gives $11$."
      }
     ],
     "ans": "$x = 3$ or $x = -3$"
    }
   ],
   "marks": 7,
   "pages": [
    2,
    10,
    12
   ],
   "calc": false
  },
  {
   "id": "u4-b-s-f17",
   "type": "frq",
   "level": "Multistage",
   "title": "Find the missing constants",
   "stem": "$$p(x) = \\begin{cases} a \\cdot b^x & x < 1 \\\\ x + 5 & x \\ge 1 \\end{cases}$$\n\nThe graph of $p$ passes through $(0, 2)$ and has no jump at $x = 1$.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find $a$ and $b$.",
     "sol": [
      {
       "p": "One point gives $a$, and matching the pieces at the boundary gives $b$."
      },
      {
       "w": "$a = 2$",
       "r": "Use $(0, 2)$.",
       "m": "A1",
       "rules": [
        [
         "Zero exponent",
         "$a^0 = 1$ when $a \\ne 0$",
         "$b^0 = 1$"
        ]
       ],
       "y": "$\\dfrac{a^3}{a^3}$ is $1$, and the quotient rule writes it as $a^{3-3} = a^0$."
      },
      {
       "w": "$2b = 6$",
       "r": "Make both pieces equal at $x = 1$.",
       "m": "M1",
       "rules": [
        [
         "Piecewise function",
         "use the rule whose part of the domain contains the input",
         "the heights agree"
        ]
       ],
       "y": "Each rule only describes the function on its own part, so the input decides which rule applies."
      },
      {
       "w": "$b = 3$",
       "r": "Divide by $2$.",
       "m": "A1"
      },
      {
       "k": "The curve climbs to height $6$, where the line starts."
      }
     ],
     "ans": "$a = 2$, $b = 3$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Solve $p(x) = \\dfrac29$.",
     "sol": [
      {
       "p": "A small height can only come from the curve."
      },
      {
       "w": "$3^x = \\dfrac19$",
       "r": "Divide by $2$.",
       "m": "M1",
       "rules": [
        [
         "Negative exponent",
         "$a^{-n} = \\dfrac{1}{a^n}$",
         "$3^{-2} = \\tfrac19$"
        ]
       ],
       "y": "Each step down in exponent divides by $a$: $a^1$, then $a^0 = 1$, then $a^{-1} = \\dfrac1a$."
      },
      {
       "w": "$x = -2$",
       "r": "Match the exponents.",
       "m": "A1",
       "rules": [
        [
         "Matching exponents",
         "if $b^m = b^n$ with $b > 0$ and $b \\ne 1$, then $m = n$",
         "base $3$"
        ]
       ],
       "y": "Powers of such a base never repeat a value, so equal powers need equal exponents."
      },
      {
       "k": "The line never goes below $6$, so it gives no solution."
      }
     ],
     "ans": "$x = -2$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "State the range of $p$.",
     "sol": [
      {
       "p": "Find the heights of each piece and join them."
      },
      {
       "w": "The curve covers $0 < y < 6$ and the line $y \\ge 6$",
       "r": "Take each piece in turn.",
       "m": "M1",
       "rules": [
        [
         "Domain and range",
         "domain: all the inputs ($x$-values); range: all the outputs ($y$-values)",
         "heights of each piece"
        ]
       ],
       "y": "The domain is read along the horizontal axis and the range along the vertical one."
      },
      {
       "w": "Range $y > 0$",
       "r": "Join the two sets.",
       "m": "A1",
       "rules": [
        [
         "Interval notation",
         "$[\\,$ or $\\,]$ includes the end; $($ or $)$ leaves it out; $\\infty$ takes $($ or $)$",
         "no gap at $6$"
        ]
       ],
       "y": "A square bracket holds on to the end value. Infinity is not a number that can be reached, so it is never included."
      },
      {
       "f": "[[plot -5 5 -1 11 | fn 2*3^x ; -4 1 | seg 1,6 5,10 cc | pt 0,2 nw (0, 2) | pt 1,6 nw (1, 6)]]",
       "c": ""
      },
      {
       "k": "Very negative inputs give heights close to zero but never zero."
      }
     ],
     "ans": "$y > 0$"
    }
   ],
   "marks": 7,
   "pages": [
    6,
    9
   ],
   "calc": false
  }
 ]
};
