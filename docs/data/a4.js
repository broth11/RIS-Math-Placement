window.UNITS=window.UNITS||{};
window.UNITS.a4={
 "id": "a4",
 "no": 4,
 "title": "Exponential and Logarithmic Functions",
 "pages": [
  {
   "n": 1,
   "title": "Vertical and horizontal line tests",
   "skills": "4.01",
   "topic": "Functions and inverses",
   "uses": [],
   "goal": "Use a graph to decide whether a relation is a function and whether its inverse is a function.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "a4-p1-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "What does it mean when some horizontal line meets the graph of a function $f$ twice?",
     "opts": [
      {
       "t": "The inverse of $f$ is not a function",
       "fb": "Two inputs share one output, so the inverse would need two answers there.",
       "ok": true
      },
      {
       "t": "$f$ is not a function",
       "fb": "That is decided by vertical lines.",
       "ok": false,
       "y": "Swapped the vertical line test with the horizontal one."
      },
      {
       "t": "$f$ has two $y$-intercepts",
       "fb": "A function has at most one $y$-intercept.",
       "ok": false,
       "y": "Read the horizontal line as the $y$-axis."
      },
      {
       "t": "The inverse of $f$ is the same as $f$",
       "fb": "Meeting a line twice says nothing of the kind.",
       "ok": false,
       "y": "Linked the test to self-inverse functions."
      }
     ],
     "sol": [
      {
       "p": "A horizontal line stands for one output. Ask how many inputs reach it."
      },
      {
       "f": "[[plot -4 4 -2 8 | fn x^2 | ha 4 | @ -2,4 2,4]]",
       "c": "The line y = 4 is reached from two inputs."
      },
      {
       "w": "$f(-2) = f(2) = 4$, for example",
       "r": "Read two inputs that give one output.",
       "rules": [
        [
         "Horizontal line test",
         "the inverse is a function if no horizontal line meets the graph twice",
         "$y = 4$ meets this graph twice"
        ]
       ],
       "y": "A horizontal line is one output. Meeting the graph twice would mean the inverse gives two answers."
      },
      {
       "w": "$f^{-1}(4)$ would be both $-2$ and $2$",
       "r": "Ask what the inverse should return.",
       "rules": [
        [
         "One-to-one function",
         "different inputs give different outputs, so the inverse is a function",
         "this $f$ is not one-to-one"
        ]
       ],
       "y": "If two inputs shared an output, the inverse would have no single answer for it."
      },
      {
       "k": "A function sends each input to one output. Here $4$ has no single input to go back to."
      }
     ],
     "marks": 1
    },
    {
     "id": "a4-p1-m2",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "The graph of $y = x^2 - 4$ is shown. Which statement is true?\n\n[[plot -4 4 -5 6 | fn x^2-4]]",
     "opts": [
      {
       "t": "Neither it nor its inverse is a function",
       "fb": "Each $x$ has only one point on this graph.",
       "ok": false,
       "y": "Thought a curve that turns cannot be a function."
      },
      {
       "t": "It is a function, but its inverse is not",
       "fb": "Every vertical line meets it once, and many horizontal lines meet it twice.",
       "ok": true
      },
      {
       "t": "It is not a function, but its inverse is",
       "fb": "Try any vertical line.",
       "ok": false,
       "y": "Swapped the two line tests."
      },
      {
       "t": "It is a function, and so is its inverse",
       "fb": "Try a horizontal line such as $y = 0$.",
       "ok": false,
       "y": "Checked vertical lines only."
      }
     ],
     "sol": [
      {
       "p": "Test both directions, vertical lines first and then horizontal lines."
      },
      {
       "f": "[[plot -4 4 -5 6 | fn x^2-4 | vd 1 | dots 1,-3 -2,0 2,0]]",
       "c": "The dashed vertical line meets the graph once. The $x$-axis, a horizontal line, meets it twice."
      },
      {
       "w": "Every vertical line meets the graph once",
       "r": "Slide a vertical line across the picture.",
       "rules": [
        [
         "Vertical line test",
         "a graph is a function if no vertical line meets it twice",
         "the relation passes"
        ]
       ],
       "y": "A vertical line is one input. Meeting the graph twice would mean two outputs for that input."
      },
      {
       "w": "$y = 0$ meets it at $x = -2$ and $x = 2$",
       "r": "Slide a horizontal line up and down.",
       "rules": [
        [
         "Horizontal line test",
         "the inverse is a function if no horizontal line meets the graph twice",
         "the graph fails"
        ]
       ],
       "y": "A horizontal line is one output. Meeting the graph twice would mean the inverse gives two answers."
      },
      {
       "k": "Solving $x^2 - 4 = 0$ gives two inputs, $\\pm 2$, for the single output $0$."
      }
     ],
     "marks": 1
    },
    {
     "id": "a4-p1-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "Which graph shows a relation that is **not** a function?",
     "opts": [
      {
       "t": "$x = y^2$",
       "fb": "At $x = 4$ the points $(4, 2)$ and $(4, -2)$ are both on it.",
       "ok": true
      },
      {
       "t": "$y = |x|$",
       "fb": "Each $x$ has one absolute value.",
       "ok": false,
       "y": "Thought a corner stops a graph being a function."
      },
      {
       "t": "$y = 3$",
       "fb": "Every input has the single output $3$.",
       "ok": false,
       "y": "Applied the horizontal line test to decide whether it is a function."
      },
      {
       "t": "$y = x^3$",
       "fb": "Each $x$ has one cube.",
       "ok": false,
       "y": "Judged by the shape and did not test a vertical line."
      }
     ],
     "sol": [
      {
       "p": "Look for one input with two outputs."
      },
      {
       "f": "[[plot -2 6 -3 3 | fn sqrt(x) ; 0 6 | fn -sqrt(x) ; 0 6 | vd 4 | @ 4,2 4,-2]]",
       "c": "The curve x = y² with the line x = 4."
      },
      {
       "w": "$y^2 = 4$ gives $y = 2$ or $y = -2$",
       "r": "Put $x = 4$ into $x = y^2$.",
       "rules": [
        [
         "Vertical line test",
         "a graph is a function if no vertical line meets it twice",
         "the line $x = 4$ meets the curve twice"
        ]
       ],
       "y": "A vertical line is one input. Meeting the graph twice would mean two outputs for that input."
      },
      {
       "k": "The other three can each be written as $y$ equals one expression in $x$."
      }
     ],
     "marks": 1
    },
    {
     "id": "a4-p1-m4",
     "type": "mcq",
     "kind": "Definition",
     "stem": "Which function has an inverse function when its domain is all real numbers?",
     "opts": [
      {
       "t": "$f(x) = |x - 1|$",
       "fb": "Compare $f(0)$ with $f(2)$.",
       "ok": false,
       "y": "Missed that the V shape repeats its heights."
      },
      {
       "t": "$f(x) = 5$",
       "fb": "Every input gives the same output.",
       "ok": false,
       "y": "Thought a horizontal line graph passes the horizontal line test."
      },
      {
       "t": "$f(x) = x^2 - 3$",
       "fb": "Compare $f(1)$ with $f(-1)$.",
       "ok": false,
       "y": "Overlooked that opposite inputs share a square."
      },
      {
       "t": "$f(x) = x^3 + 2$",
       "fb": "It increases everywhere, so no output is repeated.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "An inverse function exists only when no output is used twice. Look for a graph that never turns or stays level."
      },
      {
       "w": "$x^3$ increases as $x$ increases",
       "r": "Follow the graph from left to right.",
       "rules": [
        [
         "One-to-one function",
         "different inputs give different outputs, so the inverse is a function",
         "adding $2$ only lifts the graph"
        ]
       ],
       "y": "If two inputs shared an output, the inverse would have no single answer for it."
      },
      {
       "w": "$f(-1) = f(1)$ for $x^2 - 3$ and $f(0) = f(2)$ for $|x - 1|$",
       "r": "Find a repeated output in the others."
      },
      {
       "f": "[[plot -3 3 -9 9 | fn x^3 | ha 4 | dots 1.587,4 | step 1 3]]",
       "c": "Every horizontal line meets $y = x^3$ once."
      },
      {
       "k": "Solving $y = x^3 + 2$ gives exactly one value, $x = \\sqrt[3]{y - 2}$, for every $y$."
      }
     ],
     "marks": 1
    },
    {
     "id": "a4-p1-f1",
     "type": "frq",
     "level": "Basic",
     "title": "A circle",
     "stem": "The graph of $x^2 + y^2 = 9$ is a circle with center $(0, 0)$ and radius $3$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Is this relation a function? Give a reason.",
       "sol": [
        {
         "p": "One vertical line that crosses the circle twice is enough to settle it."
        },
        {
         "w": "$0^2 + y^2 = 9$, so $y = 3$ or $y = -3$",
         "r": "Put $x = 0$ into the equation.",
         "m": "M1",
         "rules": [
          [
           "Vertical line test",
           "a graph is a function if no vertical line meets it twice",
           "use the line $x = 0$"
          ]
         ],
         "y": "A vertical line is one input. Meeting the graph twice would mean two outputs for that input."
        },
        {
         "w": "Not a function, since $x = 0$ has two outputs",
         "r": "State the conclusion with its reason.",
         "m": "R1",
         "rules": [
          [
           "Function",
           "each input has exactly one output",
           "this input has two outputs"
          ]
         ],
         "y": "A function is something you can rely on: the same input must always give the same result."
        },
        {
         "f": "[[plot -6 6 -4 4 | fn sqrt(9-x^2) ; -3 3 | fn -sqrt(9-x^2) ; -3 3 | vd 0 | @ 0,3 0,-3]]",
         "c": ""
        },
        {
         "k": "The line $x = 1$ also crosses twice, at $y = \\pm\\sqrt8$."
        }
       ],
       "ans": "No. The input $0$ has the outputs $3$ and $-3$."
      },
      {
       "label": "b",
       "marks": 2,
       "text": "The top half of the circle is $y = \\sqrt{9 - x^2}$. Is the inverse of this function a function? Give a reason.",
       "sol": [
        {
         "p": "Now test horizontal lines on the upper half only."
        },
        {
         "w": "$\\sqrt{9 - x^2} = 2$ gives $x^2 = 5$, so $x = \\pm\\sqrt5$",
         "r": "Find where one horizontal line, here $y = 2$, meets the graph.",
         "m": "M1",
         "rules": [
          [
           "Horizontal line test",
           "the inverse is a function if no horizontal line meets the graph twice",
           "use the line $y = 2$"
          ]
         ],
         "y": "A horizontal line is one output. Meeting the graph twice would mean the inverse gives two answers."
        },
        {
         "w": "No, two inputs give the output $2$",
         "r": "State the conclusion.",
         "m": "R1",
         "rules": [
          [
           "One-to-one function",
           "different inputs give different outputs, so the inverse is a function",
           "the top half is not one-to-one"
          ]
         ],
         "y": "If two inputs shared an output, the inverse would have no single answer for it."
        },
        {
         "k": "The picture is symmetric in the $y$-axis, so every height below $3$ is reached twice."
        }
       ],
       "ans": "No. The line $y = 2$ meets the graph twice."
      }
     ],
     "marks": 4
    },
    {
     "id": "a4-p1-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Restrict a parabola",
     "stem": "Let $f(x) = x^2 - 6x + 5$, with domain all real numbers.",
     "hint": "sketch",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Show that $f$ does not have an inverse function.",
       "sol": [
        {
         "p": "Two different inputs with the same output are enough. The two zeros are easy to find."
        },
        {
         "w": "$(x - 1)(x - 5) = 0$, so $f(1) = 0$ and $f(5) = 0$",
         "r": "Factor to find two inputs with one output.",
         "m": "M1",
         "rules": [
          [
           "Zero product property",
           "if $pq = 0$, then $p = 0$ or $q = 0$",
           "the factors are $x - 1$ and $x - 5$"
          ]
         ],
         "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
        },
        {
         "w": "$f$ is not one-to-one, so it has no inverse function",
         "r": "Draw the conclusion.",
         "m": "R1",
         "rules": [
          [
           "Horizontal line test",
           "the inverse is a function if no horizontal line meets the graph twice",
           "the line $y = 0$ meets the graph twice"
          ]
         ],
         "y": "A horizontal line is one output. Meeting the graph twice would mean the inverse gives two answers."
        },
        {
         "k": "Direct values agree: $1 - 6 + 5 = 0$ and $25 - 30 + 5 = 0$."
        }
       ],
       "ans": "$f(1) = f(5) = 0$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the smallest value of $k$ for which $f$ with domain $x \\ge k$ has an inverse function.",
       "sol": [
        {
         "p": "The graph must be cut where it turns, so that only one side is left."
        },
        {
         "w": "$k = -\\dfrac{-6}{2(1)} = 3$",
         "r": "Find the $x$-coordinate of the vertex.",
         "m": "M1",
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
         "f": "[[plot -1 7 -5 6 | fd x^2-6x+5 ; -1 3 | fn x^2-6x+5 ; 3 7 | pt 3,-4 s (3, −4)]]",
         "c": "The solid part, x ≥ 3, never repeats a height."
        },
        {
         "w": "$k = 3$",
         "r": "To the right of the vertex the graph only increases.",
         "m": "A1",
         "rules": [
          [
           "One-to-one function",
           "different inputs give different outputs, so the inverse is a function",
           "increasing on $x \\ge 3$"
          ]
         ],
         "y": "If two inputs shared an output, the inverse would have no single answer for it."
        },
        {
         "k": "A smaller start such as $x \\ge 2$ would still hold both $f(2) = -3$ and $f(4) = -3$."
        }
       ],
       "ans": "$k = 3$"
      }
     ],
     "marks": 4
    },
    {
     "id": "a4-p1-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "A cubic with two turns",
     "stem": "The function $f(x) = x^3 - 3x$ has a local maximum at $(-1, 2)$ and a local minimum at $(1, -2)$.\n\n[[plot -3 3 -4 4 | fn x^3-3x | @ -1,2 1,-2]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Use $f(-2)$ and $f(1)$ to explain why $f$ has no inverse function.",
       "sol": [
        {
         "p": "Work out the two values asked for and compare them."
        },
        {
         "f": "[[plot -3 3 -4 4 | fn x^3-3x | ha -2 | dots -2,-2 1,-2]]",
         "c": "The horizontal line $y = -2$ meets the graph twice."
        },
        {
         "w": "$f(-2) = -8 + 6 = -2$ and $f(1) = 1 - 3 = -2$",
         "r": "Substitute both inputs.",
         "m": "M1",
         "rules": [
          [
           "Function notation",
           "$f(a)$ is the output when the input is $a$",
           "the inputs are $-2$ and $1$"
          ]
         ],
         "y": "The brackets name what goes into the rule."
        },
        {
         "w": "Two inputs share the output $-2$, so the inverse is not a function",
         "r": "Explain what the equal values mean.",
         "m": "R1",
         "rules": [
          [
           "One-to-one function",
           "different inputs give different outputs, so the inverse is a function",
           "$f$ repeats an output"
          ]
         ],
         "y": "If two inputs shared an output, the inverse would have no single answer for it."
        },
        {
         "k": "On the graph the level line through the minimum meets the curve again at $x = -2$."
        }
       ],
       "ans": "$f(-2) = f(1) = -2$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the largest interval of $x$ containing $0$ on which $f$ has an inverse function.",
       "sol": [
        {
         "p": "Keep the piece through the origin that runs only one way."
        },
        {
         "f": "[[plot -3 3 -4 4 | fd x^3-3x | fn x^3-3x ; -1 1 | dots -1,2 1,-2]]",
         "c": "The solid piece only falls."
        },
        {
         "w": "$f$ decreases from $x = -1$ to $x = 1$",
         "r": "Read the part of the graph between the two turning points.",
         "m": "M1",
         "rules": [
          [
           "Increasing and decreasing",
           "rises left to right: increasing. Falls: decreasing. Give intervals of $x$",
           "it turns at $x = -1$ and at $x = 1$"
          ]
         ],
         "y": "The interval says for which inputs it happens, and the graph changes direction only at a turning point."
        },
        {
         "w": "$-1 \\le x \\le 1$",
         "r": "Take the whole of that piece.",
         "m": "A1",
         "rules": [
          [
           "Horizontal line test",
           "the inverse is a function if no horizontal line meets the graph twice",
           "each height on this piece is used once"
          ]
         ],
         "y": "A horizontal line is one output. Meeting the graph twice would mean the inverse gives two answers."
        },
        {
         "k": "Going past either end makes the graph turn back, which repeats heights."
        }
       ],
       "ans": "$-1 \\le x \\le 1$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "For this restricted function, state the domain of $f^{-1}$.",
       "sol": [
        {
         "p": "The inverse takes the old outputs as its inputs."
        },
        {
         "w": "Range of the piece: $f(1) = -2$ up to $f(-1) = 2$",
         "r": "Find the lowest and highest outputs on the interval.",
         "m": "M1",
         "rules": [
          [
           "Domain and range",
           "domain: all the inputs ($x$-values); range: all the outputs ($y$-values)",
           "the range of the piece is $[-2, 2]$"
          ]
         ],
         "y": "The domain is read along the horizontal axis and the range along the vertical one."
        },
        {
         "w": "$-2 \\le x \\le 2$",
         "r": "Use that range as the domain of the inverse.",
         "m": "A1",
         "rules": [
          [
           "Inverse domain and range",
           "the domain of $f^{-1}$ is the range of $f$, and the range of $f^{-1}$ is the domain of $f$",
           "domain of $f^{-1}$ is the range of $f$"
          ]
         ],
         "y": "The inverse runs backwards, so the old outputs are the new inputs."
        },
        {
         "k": "The point $(0, 0)$ of $f$ gives $f^{-1}(0) = 0$, and $0$ lies in this domain."
        }
       ],
       "ans": "$-2 \\le x \\le 2$"
      }
     ],
     "marks": 6
    }
   ],
   "calc": false,
   "mai": true
  },
  {
   "n": 2,
   "title": "Composite functions",
   "skills": "4.02",
   "topic": "Composite functions",
   "uses": [],
   "goal": "Put one function inside another, find a value or a formula, and find where the result is defined.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "a4-p2-m1",
     "type": "mcq",
     "kind": "First step",
     "stem": "Let $f(x) = 3x - 1$ and $g(x) = x^2$. What do you work out first to find $(f \\circ g)(4)$?",
     "opts": [
      {
       "t": "$f(4) \\cdot g(4)$",
       "fb": "The small circle is not a multiplication.",
       "ok": false,
       "y": "Read $\\circ$ as a product."
      },
      {
       "t": "$f(4)$",
       "fb": "Read $f(g(4))$ from the inside.",
       "ok": false,
       "y": "Read the symbols from left to right."
      },
      {
       "t": "$g(4)$",
       "fb": "The function written nearest to the input acts first.",
       "ok": true
      },
      {
       "t": "$f(g(x))$ for every $x$",
       "fb": "This works, but it is more than you need first.",
       "ok": false,
       "y": "Thought a formula is needed before any value."
      }
     ],
     "sol": [
      {
       "p": "Rewrite the composite with brackets and start at the innermost one."
      },
      {
       "f": "[[geo auto 330 90 | part 0,0 1.6,0 1.6,1.2 0,1.2 | name 0.8,0.6 4 | arr 1.7,0.6 3.4,0.6 | name 2.55,1.25 g | poly 3.5,0 5.1,0 5.1,1.2 3.5,1.2 | name 4.3,0.6 ? | arr 5.2,0.6 6.9,0.6 | name 6.05,1.25 f | part 7,0 8.6,0 8.6,1.2 7,1.2 | name 7.8,0.6 ?]]",
       "c": "$g$ is inside, so it works first."
      },
      {
       "w": "$(f \\circ g)(4) = f(g(4))$",
       "r": "Rewrite the circle notation.",
       "rules": [
        [
         "Composite function",
         "$(f \\circ g)(x) = f(g(x))$",
         "$g$ is inside $f$"
        ]
       ],
       "y": "The inside function runs first, and its output becomes the input of the outside one."
      },
      {
       "w": "$g(4) = 16$, then $f(16) = 47$",
       "r": "Work from the inside out."
      },
      {
       "k": "In the other order, $g(f(4)) = 121$, which is different, so the order matters."
      }
     ],
     "marks": 1
    },
    {
     "id": "a4-p2-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "Let $f(x) = x + 4$ and $g(x) = x^2$. Which is $(g \\circ f)(x)$?",
     "opts": [
      {
       "t": "$x^2 + 4$",
       "fb": "This puts $g$ inside $f$.",
       "ok": false,
       "y": "Built the composite in the reverse order."
      },
      {
       "t": "$x^2 + 16$",
       "fb": "Squaring a sum gives three terms, not two.",
       "ok": false,
       "y": "Squared each term of the bracket separately."
      },
      {
       "t": "$(x + 4)^2$",
       "fb": "The whole of $f(x)$ is squared.",
       "ok": true
      },
      {
       "t": "$x^3 + 4x^2$",
       "fb": "Composing is not multiplying.",
       "ok": false,
       "y": "Multiplied the two functions."
      }
     ],
     "sol": [
      {
       "p": "The function $f$ is inside, so its whole output goes wherever $g$ has an $x$."
      },
      {
       "f": "[[geo auto 330 90 | part 0,0 1.6,0 1.6,1.2 0,1.2 | name 0.8,0.6 x | arr 1.7,0.6 3.4,0.6 | name 2.55,1.25 f | poly 3.5,0 6.3,0 6.3,1.2 3.5,1.2 | name 4.9,0.6 x + 4 | arr 6.4,0.6 8.1,0.6 | name 7.25,1.25 g | part 8.2,0 9.8,0 9.8,1.2 8.2,1.2 | name 9,0.6 ?]]",
       "c": "Everything that $f$ gives goes into $g$."
      },
      {
       "w": "$g(f(x)) = g(x + 4)$",
       "r": "Replace $f(x)$ by its rule.",
       "rules": [
        [
         "Composite function",
         "$(f \\circ g)(x) = f(g(x))$",
         "the inside is $x + 4$"
        ]
       ],
       "y": "The inside function runs first, and its output becomes the input of the outside one."
      },
      {
       "w": "$g(x + 4) = (x + 4)^2$",
       "r": "Put the bracket into $g$."
      },
      {
       "k": "At $x = 1$: $f(1) = 5$ and $g(5) = 25$, and $(1 + 4)^2 = 25$."
      }
     ],
     "marks": 1
    },
    {
     "id": "a4-p2-m3",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "The table shows two functions. What is $g(f(2))$?\n\n| $x$ ¦ $1$ ¦ $2$ ¦ $3$ ¦ $5$\n| $f(x)$ ¦ $4$ ¦ $5$ ¦ $1$ ¦ $2$\n| $g(x)$ ¦ $5$ ¦ $1$ ¦ $2$ ¦ $3$",
     "opts": [
      {
       "t": "$1$",
       "fb": "This is $g(2)$, with $f$ left out.",
       "ok": false,
       "y": "Read $g(2)$ straight from the table."
      },
      {
       "t": "$5$",
       "fb": "This is only the inside value.",
       "ok": false,
       "y": "Stopped after finding $f(2)$."
      },
      {
       "t": "$3$",
       "fb": "$f(2) = 5$ and $g(5) = 3$.",
       "ok": true
      },
      {
       "t": "$4$",
       "fb": "This starts with $g$.",
       "ok": false,
       "y": "Worked out $f(g(2))$, the reverse order."
      }
     ],
     "sol": [
      {
       "p": "Find the inside value in the $f$ row, then use it as the input in the $g$ row."
      },
      {
       "f": "[[geo auto 330 90 | part 0,0 1.6,0 1.6,1.2 0,1.2 | name 0.8,0.6 2 | arr 1.7,0.6 3.4,0.6 | name 2.55,1.25 f | poly 3.5,0 5.1,0 5.1,1.2 3.5,1.2 | name 4.3,0.6 ? | arr 5.2,0.6 6.9,0.6 | name 6.05,1.25 g | part 7,0 8.6,0 8.6,1.2 7,1.2 | name 7.8,0.6 ?]]",
       "c": "The output of $f$ is the input of $g$."
      },
      {
       "w": "$f(2) = 5$",
       "r": "Read the $f$ row under $x = 2$.",
       "rules": [
        [
         "Function notation",
         "$f(a)$ is the output when the input is $a$",
         "the input is $2$"
        ]
       ],
       "y": "The brackets name what goes into the rule."
      },
      {
       "w": "$g(5) = 3$",
       "r": "Use that output as the next input.",
       "rules": [
        [
         "Composite function",
         "$(f \\circ g)(x) = f(g(x))$",
         "$f$ first, then $g$"
        ]
       ],
       "y": "The inside function runs first, and its output becomes the input of the outside one."
      },
      {
       "k": "Going backward, $g$ gives $3$ only at $x = 5$, and $f$ gives $5$ only at $x = 2$."
      }
     ],
     "marks": 1
    },
    {
     "id": "a4-p2-m4",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "$h(x) = \\sqrt{2x + 7}$ can be written as $f(g(x))$. Which pair works?",
     "opts": [
      {
       "t": "$g(x) = \\sqrt{x}$ and $f(x) = 2x + 7$",
       "fb": "Test this pair at $x = 1$.",
       "ok": false,
       "y": "Put the outside function inside."
      },
      {
       "t": "$g(x) = x + 7$ and $f(x) = \\sqrt{2x}$",
       "fb": "This gives $\\sqrt{2x + 14}$.",
       "ok": false,
       "y": "Did not substitute the whole inside into $f$."
      },
      {
       "t": "$g(x) = 2x$ and $f(x) = \\sqrt{x} + 7$",
       "fb": "The $7$ is under the root in $h$.",
       "ok": false,
       "y": "Took the $7$ out of the root."
      },
      {
       "t": "$g(x) = 2x + 7$ and $f(x) = \\sqrt{x}$",
       "fb": "The inside is under the root, and the root acts last.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Think of the order of the calculation: what is done to $x$ first, and what is done last?"
      },
      {
       "f": "[[geo auto 330 90 | part 0,0 1.6,0 1.6,1.2 0,1.2 | name 0.8,0.6 x | arr 1.7,0.6 3.4,0.6 | name 2.55,1.25 g | poly 3.5,0 6.72,0 6.72,1.2 3.5,1.2 | name 5.11,0.6 2x + 7 | arr 6.82,0.6 8.52,0.6 | name 7.67,1.25 f | part 8.62,0 13.1,0 13.1,1.2 8.62,1.2 | name 10.86,0.6 √(2x + 7)]]",
       "c": "Name what is done first and what is done last."
      },
      {
       "w": "First $2x + 7$, last the square root",
       "r": "List the operations in order.",
       "rules": [
        [
         "Composite function",
         "$(f \\circ g)(x) = f(g(x))$",
         "$g = 2x + 7$, $f = \\sqrt{\\;}$"
        ]
       ],
       "y": "The inside function runs first, and its output becomes the input of the outside one."
      },
      {
       "w": "$f(g(x)) = \\sqrt{2x + 7}$",
       "r": "Put the pair together."
      },
      {
       "k": "At $x = 1$ both sides are $3$."
      }
     ],
     "marks": 1
    },
    {
     "id": "a4-p2-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Two composites",
     "stem": "Let $f(x) = 4x - 3$ and $g(x) = x^2 + 1$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find $(f \\circ g)(3)$.",
       "sol": [
        {
         "p": "Work from the inside: $g$ first, then $f$."
        },
        {
         "f": "[[geo auto 330 90 | part 0,0 1.6,0 1.6,1.2 0,1.2 | name 0.8,0.6 3 | arr 1.7,0.6 3.4,0.6 | name 2.55,1.25 g | poly 3.5,0 5.1,0 5.1,1.2 3.5,1.2 | name 4.3,0.6 ? | arr 5.2,0.6 6.9,0.6 | name 6.05,1.25 f | part 7,0 8.6,0 8.6,1.2 7,1.2 | name 7.8,0.6 ?]]",
         "c": "Work from the inside out."
        },
        {
         "w": "$g(3) = 9 + 1 = 10$",
         "r": "Find the inside value.",
         "m": "M1",
         "rules": [
          [
           "Composite function",
           "$(f \\circ g)(x) = f(g(x))$",
           "$(f \\circ g)(3) = f(g(3))$"
          ]
         ],
         "y": "The inside function runs first, and its output becomes the input of the outside one."
        },
        {
         "w": "$f(10) = 40 - 3 = 37$",
         "r": "Put that value into $f$.",
         "m": "A1"
        },
        {
         "k": "The formula $4(x^2 + 1) - 3 = 4x^2 + 1$ also gives $37$ at $x = 3$."
        }
       ],
       "ans": "$37$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find $(g \\circ f)(x)$ in expanded form.",
       "sol": [
        {
         "p": "This time all of $f(x)$ goes into $g$."
        },
        {
         "w": "$g(4x - 3) = (4x - 3)^2 + 1$",
         "r": "Replace every $x$ in $g$ by $4x - 3$.",
         "m": "M1",
         "rules": [
          [
           "Composite function",
           "$(f \\circ g)(x) = f(g(x))$",
           "the inside is $4x - 3$"
          ]
         ],
         "y": "The inside function runs first, and its output becomes the input of the outside one."
        },
        {
         "w": "$= 16x^2 - 24x + 10$",
         "r": "Expand the square and add $1$.",
         "m": "A1",
         "rules": [
          [
           "Square of a binomial",
           "$(a \\pm b)^2 = a^2 \\pm 2ab + b^2$",
           "$a = 4x$, $b = 3$"
          ]
         ],
         "y": "The bracket times itself has four products: $a^2$, two matching products $ab$ with the same sign, and $b^2$."
        },
        {
         "k": "At $x = 0$: $f(0) = -3$ and $g(-3) = 10$, which matches the constant term."
        }
       ],
       "ans": "$16x^2 - 24x + 10$"
      }
     ],
     "marks": 4
    },
    {
     "id": "a4-p2-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Solve with a composite",
     "stem": "Let $f(x) = 2x + 5$ and $g(x) = x^2 - x$.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Show that $g(f(x)) = 4x^2 + 18x + 20$.",
       "sol": [
        {
         "p": "Substitute the whole of $2x + 5$ for each $x$ in $g$, using brackets."
        },
        {
         "w": "$g(f(x)) = (2x + 5)^2 - (2x + 5)$",
         "r": "Put $f(x)$ in place of both copies of $x$.",
         "m": "M1",
         "rules": [
          [
           "Composite function",
           "$(f \\circ g)(x) = f(g(x))$",
           "two places take $2x + 5$"
          ]
         ],
         "y": "The inside function runs first, and its output becomes the input of the outside one."
        },
        {
         "w": "$= 4x^2 + 20x + 25 - 2x - 5$",
         "r": "Expand the square and remove the bracket.",
         "m": "A1",
         "rules": [
          [
           "Square of a binomial",
           "$(a \\pm b)^2 = a^2 \\pm 2ab + b^2$",
           "$a = 2x$, $b = 5$"
          ]
         ],
         "y": "The bracket times itself has four products: $a^2$, two matching products $ab$ with the same sign, and $b^2$."
        },
        {
         "w": "$= 4x^2 + 18x + 20$",
         "r": "Collect like terms.",
         "m": "A1"
        },
        {
         "k": "At $x = -1$: $f(-1) = 3$ and $g(3) = 6$, while $4 - 18 + 20 = 6$."
        }
       ],
       "ans": "$4x^2 + 18x + 20$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Solve $g(f(x)) = 0$.",
       "sol": [
        {
         "p": "Use the quadratic from part (a). It factors once the common $2$ is taken out."
        },
        {
         "w": "$2(2x^2 + 9x + 10) = 0$",
         "r": "Set the expression to zero and take out $2$.",
         "m": "M1"
        },
        {
         "w": "$2(2x + 5)(x + 2) = 0$",
         "r": "Factor the trinomial.",
         "m": "A1",
         "rules": [
          [
           "Splitting the middle term",
           "$ax^2 + bx + c$: write $b = p + q$ with $pq = ac$, then group",
           "$9 = 4 + 5$, with $4 \\times 5 = 2 \\times 10$"
          ]
         ],
         "y": "The product $pq = ac$ is what makes the two groups end with the same bracket."
        },
        {
         "w": "$x = -\\dfrac52$ or $x = -2$",
         "r": "Set each factor to zero.",
         "m": "A1",
         "rules": [
          [
           "Zero product property",
           "if $pq = 0$, then $p = 0$ or $q = 0$",
           "the factors are $2x + 5$ and $x + 2$"
          ]
         ],
         "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
        },
        {
         "k": "$g$ is zero at $0$ and $1$, and $f(-2.5) = 0$, $f(-2) = 1$."
        }
       ],
       "ans": "$x = -\\dfrac52$ or $x = -2$"
      }
     ],
     "marks": 6
    },
    {
     "id": "a4-p2-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Domain of a composite",
     "stem": "Let $f(x) = \\dfrac{1}{x - 2}$ and $g(x) = \\sqrt{x + 3}$.",
     "parts": [
      {
       "label": "a",
       "marks": 1,
       "text": "Write down $(f \\circ g)(x)$.",
       "sol": [
        {
         "p": "Put the root wherever $f$ has an $x$."
        },
        {
         "w": "$f(g(x)) = \\dfrac{1}{\\sqrt{x + 3} - 2}$",
         "r": "Replace $x$ in $f$ by $\\sqrt{x + 3}$.",
         "m": "A1",
         "rules": [
          [
           "Composite function",
           "$(f \\circ g)(x) = f(g(x))$",
           "the inside is $\\sqrt{x + 3}$"
          ]
         ],
         "y": "The inside function runs first, and its output becomes the input of the outside one."
        },
        {
         "k": "At $x = 6$ the root is $3$ and the value is $1$, the same as $f(3)$."
        }
       ],
       "ans": "$\\dfrac{1}{\\sqrt{x + 3} - 2}$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Find the domain of $f \\circ g$.",
       "sol": [
        {
         "p": "The root must exist, and then the denominator must not be zero. Both conditions apply."
        },
        {
         "w": "$x + 3 \\ge 0$, so $x \\ge -3$",
         "r": "Make the inside function defined.",
         "m": "M1",
         "rules": [
          [
           "Even root domain",
           "an even root needs $\\text{radicand} \\ge 0$",
           "the radicand is $x + 3$"
          ]
         ],
         "y": "No real number has a negative square or fourth power, so there is no real even root of a negative number."
        },
        {
         "w": "$\\sqrt{x + 3} = 2$ when $x = 1$",
         "r": "Find where the denominator is zero.",
         "m": "A1",
         "rules": [
          [
           "Excluded values",
           "a denominator can never be $0$",
           "$\\sqrt{x + 3} - 2 \\ne 0$"
          ]
         ],
         "y": "Division by $0$ has no value, because no number times $0$ gives back a number such as $5$."
        },
        {
         "w": "$x \\ge -3$, $\\; x \\ne 1$",
         "r": "Join the two conditions.",
         "m": "A1",
         "rules": [
          [
           "Domain and range",
           "domain: all the inputs ($x$-values); range: all the outputs ($y$-values)",
           "the inputs that pass both tests"
          ]
         ],
         "y": "The domain is read along the horizontal axis and the range along the vertical one."
        },
        {
         "f": "[[nl -5 5 1 | [-3,1) U (1,oo)]]",
         "c": "Everything from $-3$ on, except $1$."
        },
        {
         "k": "$x = -3$ is allowed, giving $-\\tfrac12$, but $x = 1$ makes the bottom $0$."
        }
       ],
       "ans": "$x \\ge -3$, $x \\ne 1$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Solve $(f \\circ g)(x) = \\dfrac13$.",
       "sol": [
        {
         "p": "Equal fractions with numerator $1$ have equal denominators."
        },
        {
         "w": "$\\sqrt{x + 3} - 2 = 3$, so $\\sqrt{x + 3} = 5$",
         "r": "Equate the denominators and isolate the root.",
         "m": "M1",
         "rules": [
          [
           "Cross multiplication",
           "if $\\dfrac ab = \\dfrac cd$, then $ad = bc$",
           "$1 \\times 3 = 1 \\times (\\sqrt{x + 3} - 2)$"
          ]
         ],
         "y": "Multiply both sides by $bd$ and each denominator cancels."
        },
        {
         "w": "$x = 22$",
         "r": "Square both sides and subtract $3$.",
         "m": "A1",
         "rules": [
          [
           "Squaring both sides",
           "$A = B$ leads to $A^2 = B^2$, but not the other way round",
           "$x + 3 = 25$"
          ]
         ],
         "y": "Opposite numbers have the same square, so squaring can let in answers that the first equation rejects. Check them."
        },
        {
         "k": "Going forward again, $g(22) = 5$ and then $f$ returns $\\tfrac13$."
        }
       ],
       "ans": "$x = 22$"
      }
     ],
     "marks": 6
    }
   ],
   "calc": false,
   "mai": true
  },
  {
   "n": 3,
   "title": "Inverse functions",
   "skills": "4.03",
   "topic": "Inverse functions",
   "uses": [
    1
   ],
   "goal": "Find an inverse function, restrict a domain when it is needed, and state the domain and range of the inverse.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "a4-p3-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "$f$ has an inverse function and $f(2) = 7$. What must be true?",
     "opts": [
      {
       "t": "$f^{-1}(7) = 2$",
       "fb": "The inverse sends the output $7$ back to the input $2$.",
       "ok": true
      },
      {
       "t": "$f^{-1}(7) = \\dfrac17$",
       "fb": "The $-1$ is not an exponent here.",
       "ok": false,
       "y": "Read $f^{-1}$ as a reciprocal."
      },
      {
       "t": "$f^{-1}(2) = 7$",
       "fb": "This repeats $f$ instead of undoing it.",
       "ok": false,
       "y": "Kept the input and output in their original places."
      },
      {
       "t": "$f^{-1}(2) = \\dfrac17$",
       "fb": "The inverse of a function is not one divided by it.",
       "ok": false,
       "y": "Took the reciprocal of the output."
      }
     ],
     "sol": [
      {
       "p": "An inverse runs the function backward, so swap the input and the output."
      },
      {
       "f": "[[plot -1 9 -1 9 | grid | dash 1,0 | pt 2,7 n (2, 7) | pt 7,2 e (7, 2)]]",
       "c": "The points are mirror images in the line $y = x$."
      },
      {
       "w": "$(2, 7)$ is on $f$, so $(7, 2)$ is on $f^{-1}$",
       "r": "Swap the two coordinates.",
       "rules": [
        [
         "Inverse points",
         "$(a, b)$ on $f$ means $(b, a)$ on $f^{-1}$",
         "$a = 2$, $b = 7$"
        ]
       ],
       "y": "The inverse runs the function backwards, so what went in now comes out."
      },
      {
       "k": "Then $f(f^{-1}(7)) = f(2) = 7$, so the two undo each other."
      }
     ],
     "marks": 1
    },
    {
     "id": "a4-p3-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "Which is the inverse of $f(x) = 3x + 6$?",
     "opts": [
      {
       "t": "$f^{-1}(x) = \\dfrac{x - 6}{3}$",
       "fb": "Undo the steps in reverse order: subtract $6$, then divide by $3$.",
       "ok": true
      },
      {
       "t": "$f^{-1}(x) = \\dfrac{x}{3} - 6$",
       "fb": "Check this with $f(1) = 9$.",
       "ok": false,
       "y": "Undid the steps in the original order."
      },
      {
       "t": "$f^{-1}(x) = -3x - 6$",
       "fb": "Changing signs does not undo the function.",
       "ok": false,
       "y": "Took the negative of $f$."
      },
      {
       "t": "$f^{-1}(x) = \\dfrac{1}{3x + 6}$",
       "fb": "This is the reciprocal.",
       "ok": false,
       "y": "Read the $-1$ as a power."
      }
     ],
     "sol": [
      {
       "p": "Swap $x$ and $y$, then make $y$ the subject."
      },
      {
       "f": "[[geo auto 330 90 | part 0,0 1.6,0 1.6,1.2 0,1.2 | name 0.8,0.6 x | arr 1.7,0.6 3.76,0.6 | name 2.73,1.25 × 3 | poly 3.86,0 5.46,0 5.46,1.2 3.86,1.2 | name 4.66,0.6 3x | arr 5.56,0.6 7.62,0.6 | name 6.59,1.25 + 6 | part 7.72,0 10.94,0 10.94,1.2 7.72,1.2 | name 9.33,0.6 3x + 6]]",
       "c": "To go back, undo the last operation first."
      },
      {
       "w": "$x = 3y + 6$",
       "r": "Write $y = 3x + 6$ and swap the letters.",
       "rules": [
        [
         "Finding an inverse",
         "write $y = f(x)$, swap $x$ and $y$, then solve for $y$",
         "$y = 3x + 6$"
        ]
       ],
       "y": "The swap says that input and output have changed places, and solving for $y$ gives the rule for the new output."
      },
      {
       "w": "$y = \\dfrac{x - 6}{3}$",
       "r": "Subtract $6$, then divide by $3$.",
       "rules": [
        [
         "Balancing an equation",
         "if $a = b$, then $a + c = b + c$, and the same for subtracting",
         "the same step on both sides"
        ]
       ],
       "y": "A balance stays level when the same weight is added to or taken from both sides."
      },
      {
       "k": "The point $(1, 9)$ on $f$ comes back as $1$."
      }
     ],
     "marks": 1
    },
    {
     "id": "a4-p3-m3",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "Let $f(x) = x^3 + 1$. Which point lies on the graph of $y = f^{-1}(x)$?",
     "opts": [
      {
       "t": "$(2, 9)$",
       "fb": "This point is on $f$ itself.",
       "ok": false,
       "y": "Did not swap the coordinates."
      },
      {
       "t": "$(9, 2)$",
       "fb": "Since $f(2) = 9$, the inverse takes $9$ back to $2$.",
       "ok": true
      },
      {
       "t": "$(-2, -9)$",
       "fb": "Changing both signs is a half turn.",
       "ok": false,
       "y": "Reflected through the origin instead of in $y = x$."
      },
      {
       "t": "$(2, \\tfrac19)$",
       "fb": "The inverse is not the reciprocal.",
       "ok": false,
       "y": "Took one over the output."
      }
     ],
     "sol": [
      {
       "p": "Find a point of $f$ first, then mirror it in the line $y = x$."
      },
      {
       "w": "$f(2) = 8 + 1 = 9$",
       "r": "Work out one point of $f$."
      },
      {
       "w": "$(9, 2)$ is on $f^{-1}$",
       "r": "Swap the coordinates.",
       "rules": [
        [
         "Inverse graph",
         "the graph of $f^{-1}$ is the reflection of the graph of $f$ in the line $y = x$",
         "$(2, 9)$ mirrors to $(9, 2)$"
        ]
       ],
       "y": "Swapping the two coordinates of a point gives its mirror image in the line $y = x$."
      },
      {
       "f": "[[plot -2 11 -2 11 | fn x^3+1 ; -1.4 2.15 | fn cbrt(x-1) | fd x | pt 2,9 e (2, 9) | pt 9,2 n (9, 2)]]",
       "c": "The two points are mirror images in the dashed line y = x."
      },
      {
       "k": "Cubing the answer $2$ and adding $1$ rebuilds $9$."
      }
     ],
     "marks": 1
    },
    {
     "id": "a4-p3-m4",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Which restriction of the domain gives $f(x) = (x + 1)^2$ an inverse function?",
     "opts": [
      {
       "t": "All real numbers",
       "fb": "Then $f(-2) = f(0)$.",
       "ok": false,
       "y": "Thought every quadratic has an inverse function."
      },
      {
       "t": "$x \\ge -1$",
       "fb": "The vertex is at $x = -1$, and to its right the graph only increases.",
       "ok": true
      },
      {
       "t": "$x \\ge -2$",
       "fb": "Compare $f(-2)$ with $f(0)$.",
       "ok": false,
       "y": "Started the domain on the far side of the vertex."
      },
      {
       "t": "$x \\le 0$",
       "fb": "Compare $f(-2)$ with $f(0)$.",
       "ok": false,
       "y": "Cut the graph at the origin in place of the vertex."
      }
     ],
     "sol": [
      {
       "p": "Cut the parabola at its vertex, so that no height is used twice. Choose the largest such piece among the options."
      },
      {
       "w": "Vertex $(-1, 0)$",
       "r": "Read the vertex from the square.",
       "rules": [
        [
         "Vertex form",
         "$y = a(x - h)^2 + k$, with vertex $(h, k)$",
         "$h = -1$, $k = 0$"
        ]
       ],
       "y": "$(x - h)^2$ is never negative and is $0$ only at $x = h$, so the turning point is there."
      },
      {
       "f": "[[plot -5 3 -1 6 | fd (x+1)^2 ; -5 -1 | fn (x+1)^2 ; -1 3 | pt -1,0 n (−1, 0)]]",
       "c": ""
      },
      {
       "w": "$x \\ge -1$",
       "r": "Keep one side of the vertex.",
       "rules": [
        [
         "One-to-one function",
         "different inputs give different outputs, so the inverse is a function",
         "increasing on $x \\ge -1$"
        ]
       ],
       "y": "If two inputs shared an output, the inverse would have no single answer for it."
      },
      {
       "k": "On $x \\ge -2$ both $-2$ and $0$ give $1$, so that domain fails."
      }
     ],
     "marks": 1
    },
    {
     "id": "a4-p3-f1",
     "type": "frq",
     "level": "Basic",
     "title": "A linear function",
     "stem": "Let $f(x) = 5 - 3x$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find $f^{-1}(x)$.",
       "sol": [
        {
         "p": "Swap the letters and solve for the new $y$. Watch the negative coefficient."
        },
        {
         "w": "$x = 5 - 3y$",
         "r": "Swap $x$ and $y$ in $y = 5 - 3x$.",
         "m": "M1",
         "rules": [
          [
           "Finding an inverse",
           "write $y = f(x)$, swap $x$ and $y$, then solve for $y$",
           "$y = 5 - 3x$"
          ]
         ],
         "y": "The swap says that input and output have changed places, and solving for $y$ gives the rule for the new output."
        },
        {
         "w": "$f^{-1}(x) = \\dfrac{5 - x}{3}$",
         "r": "Solve for $y$.",
         "m": "A1",
         "rules": [
          [
           "Balancing an equation",
           "if $a = b$, then $a + c = b + c$, and the same for subtracting",
           "add $3y$, subtract $x$, divide by $3$"
          ]
         ],
         "y": "A balance stays level when the same weight is added to or taken from both sides."
        },
        {
         "k": "Feeding $2$ into the original gives $-1$, which the inverse undoes."
        }
       ],
       "ans": "$f^{-1}(x) = \\dfrac{5 - x}{3}$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Show that $f(f^{-1}(x)) = x$.",
       "sol": [
        {
         "p": "Put the inverse inside $f$ and simplify until only $x$ is left."
        },
        {
         "w": "$f\\left(\\dfrac{5 - x}{3}\\right) = 5 - 3 \\cdot \\dfrac{5 - x}{3}$",
         "r": "Substitute $f^{-1}(x)$ into $f$.",
         "m": "M1",
         "rules": [
          [
           "Composite function",
           "$(f \\circ g)(x) = f(g(x))$",
           "the inside is the inverse"
          ]
         ],
         "y": "The inside function runs first, and its output becomes the input of the outside one."
        },
        {
         "w": "$= 5 - (5 - x) = x$",
         "r": "Cancel the $3$ and remove the bracket.",
         "m": "AG"
        },
        {
         "w": "Both functions undo each other",
         "r": "State what has been shown.",
         "m": "R1",
         "rules": [
          [
           "Inverse functions",
           "$f(g(x)) = x$ and $g(f(x)) = x$",
           "$f(f^{-1}(x)) = x$"
          ]
         ],
         "y": "Each function undoes the other, so doing both brings back the starting number."
        },
        {
         "k": "With $x = 8$: $f^{-1}(8) = -1$ and $f(-1) = 8$."
        }
       ],
       "ans": "$f(f^{-1}(x)) = x$"
      }
     ],
     "marks": 4
    },
    {
     "id": "a4-p3-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Half a parabola",
     "stem": "Let $f(x) = (x - 2)^2 + 3$ for $x \\ge 2$.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find $f^{-1}(x)$.",
       "sol": [
        {
         "p": "Swap the letters, then undo the steps. The domain of $f$ decides the sign of the root."
        },
        {
         "w": "$x = (y - 2)^2 + 3$",
         "r": "Swap $x$ and $y$.",
         "m": "M1",
         "rules": [
          [
           "Finding an inverse",
           "write $y = f(x)$, swap $x$ and $y$, then solve for $y$",
           "the old domain becomes $y \\ge 2$"
          ]
         ],
         "y": "The swap says that input and output have changed places, and solving for $y$ gives the rule for the new output."
        },
        {
         "w": "$y - 2 = \\sqrt{x - 3}$",
         "r": "Subtract $3$ and take the root that is not negative, since $y \\ge 2$.",
         "m": "A1",
         "rules": [
          [
           "Square root of a square",
           "$\\sqrt{a^2} = |a|$",
           "$y - 2 \\ge 0$"
          ]
         ],
         "y": "A square root is never negative: $\\sqrt{(-3)^2} = \\sqrt9 = 3$, which is $|-3|$."
        },
        {
         "w": "$f^{-1}(x) = 2 + \\sqrt{x - 3}$",
         "r": "Add $2$.",
         "m": "A1"
        },
        {
         "f": "[[plot -1 9 -1 9 | fn (x-2)^2+3 ; 2 4.45 | fn 2+sqrt(x-3) ; 3 9 | fd x | pt 2,3 w (2, 3) | pt 3,2 s (3, 2)]]",
         "c": "The graphs mirror each other in y = x."
        },
        {
         "k": "Test one pair: $f$ sends $4$ to $7$, and the inverse sends $7$ back."
        }
       ],
       "ans": "$f^{-1}(x) = 2 + \\sqrt{x - 3}$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "State the domain and range of $f^{-1}$.",
       "sol": [
        {
         "p": "They are the range and domain of $f$, swapped."
        },
        {
         "w": "Range of $f$: $y \\ge 3$. Domain of $f$: $x \\ge 2$",
         "r": "Read both from the original function.",
         "m": "M1",
         "rules": [
          [
           "Domain and range",
           "domain: all the inputs ($x$-values); range: all the outputs ($y$-values)",
           "the lowest point is $(2, 3)$"
          ]
         ],
         "y": "The domain is read along the horizontal axis and the range along the vertical one."
        },
        {
         "w": "Domain $x \\ge 3$, range $y \\ge 2$",
         "r": "Swap them.",
         "m": "A1",
         "rules": [
          [
           "Inverse domain and range",
           "the domain of $f^{-1}$ is the range of $f$, and the range of $f^{-1}$ is the domain of $f$",
           "swap the two sets"
          ]
         ],
         "y": "The inverse runs backwards, so the old outputs are the new inputs."
        },
        {
         "k": "The root $\\sqrt{x - 3}$ needs $x \\ge 3$, which agrees."
        }
       ],
       "ans": "Domain $x \\ge 3$, range $y \\ge 2$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Find $a$ such that $f^{-1}(a) = 5$.",
       "sol": [
        {
         "p": "Undoing the inverse means using $f$ itself."
        },
        {
         "w": "$a = f(5)$",
         "r": "Apply $f$ to both sides.",
         "m": "M1",
         "rules": [
          [
           "Inverse points",
           "$(a, b)$ on $f$ means $(b, a)$ on $f^{-1}$",
           "$(a, 5)$ on $f^{-1}$ means $(5, a)$ on $f$"
          ]
         ],
         "y": "The inverse runs the function backwards, so what went in now comes out."
        },
        {
         "w": "$a = 3^2 + 3 = 12$",
         "r": "Substitute $5$.",
         "m": "A1"
        },
        {
         "k": "Substituting $12$ lands on $5$, the input we started from."
        }
       ],
       "ans": "$a = 12$"
      }
     ],
     "marks": 7
    },
    {
     "id": "a4-p3-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "A quotient",
     "stem": "Let $f(x) = \\dfrac{2x + 1}{x - 3}$, for $x \\ne 3$.",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "Find $f^{-1}(x)$.",
       "sol": [
        {
         "p": "After swapping, $y$ appears twice. Clear the fraction, then gather every $y$ on one side."
        },
        {
         "w": "$x = \\dfrac{2y + 1}{y - 3}$",
         "r": "Swap $x$ and $y$.",
         "m": "M1",
         "rules": [
          [
           "Finding an inverse",
           "write $y = f(x)$, swap $x$ and $y$, then solve for $y$",
           "$y = f(x)$ rewritten with the letters swapped"
          ]
         ],
         "y": "The swap says that input and output have changed places, and solving for $y$ gives the rule for the new output."
        },
        {
         "w": "$x(y - 3) = 2y + 1$",
         "r": "Multiply both sides by $y - 3$.",
         "m": "A1"
        },
        {
         "w": "$xy - 2y = 3x + 1$",
         "r": "Expand and collect the terms in $y$ on the left.",
         "m": "M1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "$x(y - 3) = xy - 3x$"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "w": "$f^{-1}(x) = \\dfrac{3x + 1}{x - 2}$",
         "r": "Take out $y$ and divide by $x - 2$.",
         "m": "A1"
        },
        {
         "k": "Round trip from $4$: out to $9$, and back to $4$."
        }
       ],
       "ans": "$f^{-1}(x) = \\dfrac{3x + 1}{x - 2}$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Write down the range of $f$.",
       "sol": [
        {
         "p": "The range of $f$ is the domain of its inverse, so look at the new denominator."
        },
        {
         "w": "$f^{-1}$ is undefined when $x = 2$",
         "r": "Find the value that makes $x - 2$ zero.",
         "m": "M1",
         "rules": [
          [
           "Excluded values",
           "a denominator can never be $0$",
           "$x - 2 \\ne 0$"
          ]
         ],
         "y": "Division by $0$ has no value, because no number times $0$ gives back a number such as $5$."
        },
        {
         "w": "$y \\ne 2$",
         "r": "Every other output is reached by $f$.",
         "m": "A1",
         "rules": [
          [
           "Inverse domain and range",
           "the domain of $f^{-1}$ is the range of $f$, and the range of $f^{-1}$ is the domain of $f$",
           "range of $f$ is the domain of $f^{-1}$"
          ]
         ],
         "y": "The inverse runs backwards, so the old outputs are the new inputs."
        },
        {
         "f": "[[plot -8 14 -8 12 | fn (2*x+1)/(x-3) ; -8 2.3 | fn (2*x+1)/(x-3) ; 3.7 14 | vd 3 | ha 2 | step 2 2]]",
         "c": "The graph of $f$ never reaches the height $2$."
        },
        {
         "k": "Solving $f(x) = 2$ gives $2x + 1 = 2x - 6$, which is impossible."
        }
       ],
       "ans": "$y \\ne 2$"
      }
     ],
     "marks": 6
    }
   ],
   "calc": false,
   "mai": true
  },
  {
   "n": 4,
   "title": "Exponential growth and decay graphs",
   "skills": "4.04",
   "topic": "Exponential functions",
   "uses": [],
   "goal": "Tell growth from decay, find the asymptote and intercepts, and draw the graph.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "a4-p4-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Which function shows exponential decay?",
     "opts": [
      {
       "t": "$y = -4x + 0.7$",
       "fb": "This falls, but not by a constant factor.",
       "ok": false,
       "y": "Chose a decreasing line."
      },
      {
       "t": "$y = 0.7(4)^x$",
       "fb": "Look at the number that is raised to the power $x$.",
       "ok": false,
       "y": "Judged by the number in front instead of the base."
      },
      {
       "t": "$y = 4(0.7)^x$",
       "fb": "The multiplier $0.7$ is between $0$ and $1$.",
       "ok": true
      },
      {
       "t": "$y = 7(1.4)^x$",
       "fb": "The multiplier is above $1$.",
       "ok": false,
       "y": "Missed that a base above $1$ means growth."
      }
     ],
     "sol": [
      {
       "p": "Decay means each step of $1$ multiplies by a number below $1$. Read the base, not the coefficient."
      },
      {
       "w": "Let $b$ be the multiplier, so $b = 0.7$ and $0 < b < 1$",
       "r": "Read the number that carries the exponent $x$.",
       "rules": [
        [
         "Exponential decay",
         "$y = a(1 - r)^t$, where $r$ is the rate as a decimal",
         "$a = 4$, multiplier $0.7$"
        ]
       ],
       "y": "Losing the fraction $r$ leaves $1 - r$ of the amount after each period."
      },
      {
       "f": "[[plot -4 6 -1 5 | fn 0.7^x | pt 0,1 ne (0, 1) | tag 4,3 s b = 0.7]]",
       "c": "The graph of $y = 0.7^x$ falls from left to right."
      },
      {
       "k": "From $x = 0$ to $x = 1$ the value drops from $4$ to $2.8$."
      }
     ],
     "marks": 1
    },
    {
     "id": "a4-p4-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "What is the horizontal asymptote of $y = 2^x - 3$?",
     "opts": [
      {
       "t": "$x = -3$",
       "fb": "A horizontal line has the form $y = $ a number.",
       "ok": false,
       "y": "Wrote a vertical line."
      },
      {
       "t": "$y = 0$",
       "fb": "That is the asymptote of $2^x$ before it is moved.",
       "ok": false,
       "y": "Forgot the shift down."
      },
      {
       "t": "$y = -2$",
       "fb": "This is the $y$-intercept, $2^0 - 3$.",
       "ok": false,
       "y": "Mixed up the intercept with the asymptote."
      },
      {
       "t": "$y = -3$",
       "fb": "As $x$ decreases, $2^x$ gets close to $0$, so $y$ gets close to $-3$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "The graph is $y = 2^x$ moved. See where the original asymptote goes."
      },
      {
       "w": "As $x \\to -\\infty$, $2^x \\to 0$",
       "r": "Look at the far left of the graph.",
       "rules": [
        [
         "Exponential asymptote",
         "$y = ab^x + k$ has the horizontal asymptote $y = k$",
         "$b = 2$, $k = -3$"
        ]
       ],
       "y": "The power $b^x$ gets as close to $0$ as you like but never reaches it, so $y$ gets close to $k$."
      },
      {
       "w": "$y \\to -3$",
       "r": "Subtract $3$ from the values."
      },
      {
       "f": "[[plot -6 4 -5 6 | fn 2^x-3 | ha -3 | name -4,-2.3 y = −3]]",
       "c": ""
      },
      {
       "k": "At $x = -5$ the value is $\\dfrac{1}{32} - 3$, just above $-3$."
      }
     ],
     "marks": 1
    },
    {
     "id": "a4-p4-m3",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "Which equation matches the graph?\n\n[[plot -3 4 -1 9 | fn 3*0.5^x | @ 0,3 -1,6]]",
     "opts": [
      {
       "t": "$y = 3\\left(\\dfrac12\\right)^x$",
       "fb": "It passes through $(0, 3)$ and halves at each step to the right.",
       "ok": true
      },
      {
       "t": "$y = 6\\left(\\dfrac12\\right)^x$",
       "fb": "The point $(0, 6)$ is not on the graph.",
       "ok": false,
       "y": "Used the height at $x = -1$ as the starting value."
      },
      {
       "t": "$y = \\dfrac12(3)^x$",
       "fb": "Check the $y$-intercept.",
       "ok": false,
       "y": "Swapped the starting value and the multiplier."
      },
      {
       "t": "$y = 3(2)^x$",
       "fb": "Does this one fall or rise?",
       "ok": false,
       "y": "Missed that the graph shows decay."
      }
     ],
     "sol": [
      {
       "p": "The point on the $y$-axis gives the number in front, and a second point gives the multiplier."
      },
      {
       "w": "The value at $x = 0$ is $3$",
       "r": "Read the point $(0, 3)$ on the graph.",
       "rules": [
        [
         "Exponential function",
         "$y = ab^x$, where $a$ is the value at $x = 0$ and $b$ is the multiplier",
         "the number in front is $3$"
        ]
       ],
       "y": "Each step of $1$ in $x$ multiplies $y$ by $b$ once more, and $b^0 = 1$ leaves $a$ at the start."
      },
      {
       "w": "The multiplier is $\\dfrac12$",
       "r": "Going right from $(-1, 6)$ to $(0, 3)$ halves the height.",
       "rules": [
        [
         "Exponential decay",
         "$y = a(1 - r)^t$, where $r$ is the rate as a decimal",
         "$6 \\times \\tfrac12 = 3$"
        ]
       ],
       "y": "Losing the fraction $r$ leaves $1 - r$ of the amount after each period."
      },
      {
       "k": "At $x = 1$ the formula gives $1.5$, and the curve is at that height."
      }
     ],
     "marks": 1
    },
    {
     "id": "a4-p4-m4",
     "type": "mcq",
     "kind": "First step",
     "stem": "What is the $y$-intercept of $y = 5(1.2)^x$?",
     "opts": [
      {
       "t": "$1.2$",
       "fb": "This is the multiplier.",
       "ok": false,
       "y": "Gave the base as the intercept."
      },
      {
       "t": "$0$",
       "fb": "An exponential graph of this form does not pass through the origin.",
       "ok": false,
       "y": "Took $1.2^0$ to be $0$."
      },
      {
       "t": "$5$",
       "fb": "$1.2^0 = 1$, so only the $5$ is left.",
       "ok": true
      },
      {
       "t": "$6$",
       "fb": "This is the value at $x = 1$.",
       "ok": false,
       "y": "Used $x = 1$ in place of $x = 0$."
      }
     ],
     "sol": [
      {
       "p": "An intercept on the $y$-axis has $x = 0$."
      },
      {
       "w": "$y = 5(1.2)^0 = 5(1) = 5$",
       "r": "Put $x = 0$ into the equation.",
       "rules": [
        [
         "Zero exponent",
         "$a^0 = 1$ when $a \\ne 0$",
         "$1.2^0 = 1$"
        ]
       ],
       "y": "$\\dfrac{a^3}{a^3}$ is $1$, and the quotient rule writes it as $a^{3-3} = a^0$."
      },
      {
       "f": "[[plot -6 7 -2 18 | fn 5*1.2^x | pt 0,5 nw (0, 5) | step 2 2]]",
       "c": ""
      },
      {
       "k": "At $x = 1$ the value is $6$, which is $5$ grown by $20\\%$."
      }
     ],
     "marks": 1
    },
    {
     "id": "a4-p4-f1",
     "type": "frq",
     "level": "Basic",
     "title": "A table and a sketch",
     "stem": "Let $f(x) = 3 \\cdot 2^x$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find $f(-1)$, $f(0)$ and $f(2)$.",
       "sol": [
        {
         "p": "Substitute each input, taking care with the negative exponent."
        },
        {
         "w": "$f(-1) = 3 \\cdot \\dfrac12 = \\dfrac32$",
         "r": "Use the negative exponent for $2^{-1}$.",
         "m": "M1",
         "rules": [
          [
           "Negative exponent",
           "$a^{-n} = \\dfrac{1}{a^n}$",
           "$a = 2$, $n = 1$"
          ]
         ],
         "y": "Each step down in exponent divides by $a$: $a^1$, then $a^0 = 1$, then $a^{-1} = \\dfrac1a$."
        },
        {
         "w": "$f(0) = 3$ and $f(2) = 12$",
         "r": "Work out the other two powers.",
         "m": "A1"
        },
        {
         "k": "Each step of $1$ doubles: $\\dfrac32$, $3$, $6$, $12$."
        }
       ],
       "ans": "$f(-1) = \\dfrac32$, $f(0) = 3$, $f(2) = 12$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Sketch the graph of $y = f(x)$, showing the asymptote and the $y$-intercept.",
       "sol": [
        {
         "p": "Plot the three values, then let the curve flatten toward the $x$-axis on the left."
        },
        {
         "w": "Asymptote $y = 0$, intercept $(0, 3)$",
         "r": "Read the two key features from the equation.",
         "m": "A1",
         "rules": [
          [
           "Exponential asymptote",
           "$y = ab^x + k$ has the horizontal asymptote $y = k$",
           "nothing is added, so $k = 0$"
          ]
         ],
         "y": "The power $b^x$ gets as close to $0$ as you like but never reaches it, so $y$ gets close to $k$."
        },
        {
         "w": "[[plot -4 3 -1 14 | fn 3*2^x | @ 0,3 2,12 | name -2.8,1.2 y = 0]]",
         "r": "Join the points with a smooth increasing curve that never touches the axis.",
         "m": "A1"
        },
        {
         "k": "The curve passes through $(1, 6)$, which the sketch also shows."
        }
       ],
       "ans": "A rising curve through $(0, 3)$ with asymptote $y = 0$"
      }
     ],
     "marks": 4
    },
    {
     "id": "a4-p4-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Intercepts of a shifted curve",
     "stem": "Let $g(x) = 2^{-x} - 4$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "State whether $g$ shows growth or decay, and give the equation of the asymptote.",
       "sol": [
        {
         "p": "Rewrite the negative exponent as a power of a fraction, and look at what is subtracted."
        },
        {
         "w": "$2^{-x} = \\left(\\dfrac12\\right)^x$, a base below $1$",
         "r": "Write the power with a positive exponent.",
         "m": "M1",
         "rules": [
          [
           "Negative exponent",
           "$a^{-n} = \\dfrac{1}{a^n}$",
           "$2^{-x} = \\dfrac{1}{2^x}$"
          ]
         ],
         "y": "Each step down in exponent divides by $a$: $a^1$, then $a^0 = 1$, then $a^{-1} = \\dfrac1a$."
        },
        {
         "w": "Decay, with asymptote $y = -4$",
         "r": "Read the shift.",
         "m": "A1",
         "rules": [
          [
           "Exponential asymptote",
           "$y = ab^x + k$ has the horizontal asymptote $y = k$",
           "$b = \\dfrac12$, $k = -4$"
          ]
         ],
         "y": "The power $b^x$ gets as close to $0$ as you like but never reaches it, so $y$ gets close to $k$."
        },
        {
         "k": "$g(0) = -3$ and $g(1) = -3.5$, so the values fall toward $-4$."
        }
       ],
       "ans": "Decay, asymptote $y = -4$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Find the coordinates of both intercepts.",
       "sol": [
        {
         "p": "Set $x = 0$ for one intercept and $y = 0$ for the other. Match the bases for the second."
        },
        {
         "w": "$g(0) = 1 - 4 = -3$, giving $(0, -3)$",
         "r": "Put $x = 0$ into $g$.",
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
         "w": "$2^{-x} = 4 = 2^2$",
         "r": "Set $g(x) = 0$ and write $4$ as a power of $2$.",
         "m": "M1",
         "rules": [
          [
           "Matching exponents",
           "if $b^m = b^n$ with $b > 0$ and $b \\ne 1$, then $m = n$",
           "base $2$ on both sides"
          ]
         ],
         "y": "Powers of such a base never repeat a value, so equal powers need equal exponents."
        },
        {
         "w": "$x = -2$, giving $(-2, 0)$",
         "r": "Compare the exponents.",
         "m": "A1"
        },
        {
         "f": "[[plot -5 5 -5 6 | fn 2^(-x)-4 | ha -4 | pt 0,-3 ne (0, −3) | pt -2,0 ne (−2, 0)]]",
         "c": ""
        },
        {
         "k": "$2^{2} - 4 = 0$ confirms the point $(-2, 0)$."
        }
       ],
       "ans": "$(0, -3)$ and $(-2, 0)$"
      },
      {
       "label": "c",
       "marks": 1,
       "text": "State the range of $g$.",
       "sol": [
        {
         "p": "The curve stays above its asymptote."
        },
        {
         "w": "$y > -4$",
         "r": "A power of $2$ is positive, so $g(x)$ is more than $-4$.",
         "m": "A1",
         "rules": [
          [
           "Domain and range",
           "domain: all the inputs ($x$-values); range: all the outputs ($y$-values)",
           "the lowest level is not reached"
          ]
         ],
         "y": "The domain is read along the horizontal axis and the range along the vertical one."
        },
        {
         "k": "The lowest values drawn, far to the right, are just above $-4$."
        }
       ],
       "ans": "$y > -4$"
      }
     ],
     "marks": 6
    },
    {
     "id": "a4-p4-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Find the equation",
     "stem": "The graph of $y = a \\cdot b^x + c$ has the asymptote $y = 1$. It passes through $(0, 5)$ and $(2, 37)$.\n\n[[plot -3 3 -5 45 | fn 4*3^x+1 | ha 1 | pt 0,5 nw (0, 5) | pt 2,37 nw (2, 37)]]",
     "parts": [
      {
       "label": "a",
       "marks": 1,
       "text": "Write down the value of $c$.",
       "sol": [
        {
         "p": "The asymptote is the level that the power term is added to."
        },
        {
         "w": "$c = 1$",
         "r": "Read the asymptote $y = c$.",
         "m": "A1",
         "rules": [
          [
           "Exponential asymptote",
           "$y = ab^x + k$ has the horizontal asymptote $y = k$",
           "the line is $y = 1$"
          ]
         ],
         "y": "The power $b^x$ gets as close to $0$ as you like but never reaches it, so $y$ gets close to $k$."
        },
        {
         "k": "The curve flattens at height $1$ on the left."
        }
       ],
       "ans": "$c = 1$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the value of $a$.",
       "sol": [
        {
         "p": "At $x = 0$ the power is $1$, so the $y$-intercept gives $a$ directly."
        },
        {
         "w": "$5 = a \\cdot b^0 + 1$",
         "r": "Substitute the point $(0, 5)$.",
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
         "w": "$a = 4$",
         "r": "Solve $5 = a + 1$.",
         "m": "A1"
        },
        {
         "k": "The intercept is $4$ above the asymptote."
        }
       ],
       "ans": "$a = 4$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Find the value of $b$.",
       "sol": [
        {
         "p": "Use the second point. The base of an exponential function is positive."
        },
        {
         "w": "$37 = 4b^2 + 1$",
         "r": "Substitute the point $(2, 37)$.",
         "m": "M1",
         "rules": [
          [
           "Exponential function",
           "$y = ab^x$, where $a$ is the value at $x = 0$ and $b$ is the multiplier",
           "$a = 4$, $c = 1$"
          ]
         ],
         "y": "Each step of $1$ in $x$ multiplies $y$ by $b$ once more, and $b^0 = 1$ leaves $a$ at the start."
        },
        {
         "w": "$b = 3$",
         "r": "Then $b^2 = 9$. Take the positive root.",
         "m": "A1",
         "rules": [
          [
           "Solving with even powers",
           "if $x^n = k$, $n$ is even and $k > 0$, then $x = \\pm\\sqrt[n]{k}$",
           "only $b > 0$ is allowed for a base"
          ]
         ],
         "y": "An even power removes the sign, so a positive and a negative number both give $k$."
        },
        {
         "k": "Putting $9$ back into the line reproduces $37$."
        }
       ],
       "ans": "$b = 3$"
      },
      {
       "label": "d",
       "marks": 2,
       "text": "Solve $a \\cdot b^x + c = 325$ using your values.",
       "sol": [
        {
         "p": "Isolate the power, then write the other side as a power of the same base."
        },
        {
         "w": "$4 \\cdot 3^x = 324$, so $3^x = 81$",
         "r": "Subtract $1$ and divide by $4$.",
         "m": "M1",
         "rules": [
          [
           "Balancing an equation",
           "if $a = b$, then $a + c = b + c$, and the same for subtracting",
           "the same steps on both sides"
          ]
         ],
         "y": "A balance stays level when the same weight is added to or taken from both sides."
        },
        {
         "w": "$x = 4$",
         "r": "Write $81$ as $3^4$.",
         "m": "A1",
         "rules": [
          [
           "Matching exponents",
           "if $b^m = b^n$ with $b > 0$ and $b \\ne 1$, then $m = n$",
           "$3^x = 3^4$"
          ]
         ],
         "y": "Powers of such a base never repeat a value, so equal powers need equal exponents."
        },
        {
         "k": "The other order, tried at the same input, ends at $325$."
        }
       ],
       "ans": "$x = 4$"
      }
     ],
     "marks": 7
    }
   ],
   "calc": false,
   "mai": true
  },
  {
   "n": 5,
   "title": "The number e and compound interest",
   "skills": "4.05",
   "topic": "Exponential functions",
   "uses": [
    4
   ],
   "goal": "See where the number e comes from and use it for interest that is compounded continuously.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "a4-p5-m1",
     "type": "mcq",
     "kind": "Definition",
     "stem": "Which value does $\\left(1 + \\dfrac1n\\right)^n$ approach as $n$ becomes very large?",
     "opts": [
      {
       "t": "It grows without limit",
       "fb": "The values level off.",
       "ok": false,
       "y": "Thought a larger exponent always wins."
      },
      {
       "t": "$2$",
       "fb": "This is the value when $n = 1$.",
       "ok": false,
       "y": "Stopped at the first value."
      },
      {
       "t": "$2.718\\ldots$",
       "fb": "This limit is the number $e$.",
       "ok": true
      },
      {
       "t": "$1$",
       "fb": "The base gets close to $1$, but the exponent grows at the same time.",
       "ok": false,
       "y": "Took the limit of the base and ignored the exponent."
      }
     ],
     "sol": [
      {
       "p": "Test the expression for larger and larger $n$ and watch the values."
      },
      {
       "w": "$n = 10$: $2.5937$. $\\; n = 1000$: $2.7169$",
       "r": "Put two large values of $n$ into the calculator."
      },
      {
       "f": "[[plot 0 40 1.8 3 | fn (1+1/x)^x ; 1 40 | ha 2.718 | name 30,2.82 y = e | noyt | name 1,2 2]]",
       "c": "The values rise toward the dashed line."
      },
      {
       "w": "Limit $e = 2.718\\ldots$",
       "r": "Name the number that the values approach.",
       "rules": [
        [
         "The number e",
         "$\\left(1 + \\dfrac1n\\right)^n \\to e = 2.718\\ldots$ as $n \\to \\infty$",
         "$n \\to \\infty$"
        ]
       ],
       "y": "Splitting $100\\%$ growth into more and smaller steps raises the total, but it levels off near $2.718$."
      },
      {
       "k": "At $n = 10^6$ the calculator shows $2.71828$, the start of $e$."
      }
     ],
     "marks": 1
    },
    {
     "id": "a4-p5-m2",
     "type": "mcq",
     "kind": "First step",
     "stem": "$\\$2000$ earns $5\\%$ per year, compounded continuously. Which expression gives the amount after $3$ years?",
     "opts": [
      {
       "t": "$2000e^{0.15}$",
       "fb": "The exponent is the rate times the time, $0.05 \\times 3$.",
       "ok": true
      },
      {
       "t": "$2000e^{15}$",
       "fb": "Write the rate as a decimal.",
       "ok": false,
       "y": "Used $5$ instead of $0.05$."
      },
      {
       "t": "$2000e^{0.05} \\cdot 3$",
       "fb": "The time belongs in the exponent.",
       "ok": false,
       "y": "Multiplied by the time."
      },
      {
       "t": "$2000(1.05)^3$",
       "fb": "This compounds once each year.",
       "ok": false,
       "y": "Used the yearly formula."
      }
     ],
     "sol": [
      {
       "p": "The word continuously points to the formula with $e$."
      },
      {
       "w": "$P = 2000$, $r = 0.05$, $t = 3$",
       "r": "Let $P$ be the start, $r$ the rate and $t$ the years."
      },
      {
       "w": "$2000e^{0.05 \\times 3} = 2000e^{0.15}$",
       "r": "Put the values into the formula.",
       "rules": [
        [
         "Continuous compounding",
         "$A = Pe^{rt}$",
         "$P = 2000$, $r = 0.05$, $t = 3$"
        ]
       ],
       "y": "It is what compound interest tends to as the number of periods in a year grows without limit, because $\\left(1 + \\dfrac1n\\right)^n$ tends to $e$."
      },
      {
       "k": "The result, about $2324$, is a little above $2000(1.05)^3 \\approx 2315$."
      }
     ],
     "marks": 1
    },
    {
     "id": "a4-p5-m3",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "The same rate and time are used. Which way of compounding gives the most money?",
     "opts": [
      {
       "t": "Once a year",
       "fb": "This has the fewest periods.",
       "ok": false,
       "y": "Thought one large payment beats many small ones."
      },
      {
       "t": "All give the same",
       "fb": "Interest on interest differs between them.",
       "ok": false,
       "y": "Assumed the yearly rate alone fixes the result."
      },
      {
       "t": "Monthly",
       "fb": "There is a way with even more periods.",
       "ok": false,
       "y": "Stopped at the most frequent everyday choice."
      },
      {
       "t": "Continuously",
       "fb": "More periods give more interest on interest, and continuous is the limit.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Compare how often interest is added and starts to earn interest itself."
      },
      {
       "w": "$\\left(1 + \\dfrac{0.1}{1}\\right)^1 = 1.1$, $\\; \\left(1 + \\dfrac{0.1}{12}\\right)^{12} = 1.1047$, $\\; e^{0.1} = 1.1052$",
       "r": "Compare one year at $10\\%$.",
       "rules": [
        [
         "Compound interest",
         "$A = P\\left(1 + \\dfrac{r}{n}\\right)^{nt}$",
         "$P = 1$, $r = 0.1$, $t = 1$"
        ]
       ],
       "y": "Each of the $n$ periods in a year adds the fraction $\\dfrac{r}{n}$, so the amount is multiplied by $1 + \\dfrac{r}{n}$ once in every period."
      },
      {
       "k": "The three values rise as the number of periods rises."
      }
     ],
     "marks": 1
    },
    {
     "id": "a4-p5-m4",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "Which is the exact solution of $e^{0.04t} = 2$?",
     "opts": [
      {
       "t": "$t = \\dfrac{2}{0.04e}$",
       "fb": "$e^{0.04t}$ is a power, not a product.",
       "ok": false,
       "y": "Treated the power as $e \\times 0.04t$."
      },
      {
       "t": "$t = \\dfrac{2}{0.04}$",
       "fb": "The exponent cannot be taken down without a logarithm.",
       "ok": false,
       "y": "Dropped the base $e$."
      },
      {
       "t": "$t = \\dfrac{\\ln 2}{0.04}$",
       "fb": "Take the natural logarithm of both sides, then divide.",
       "ok": true
      },
      {
       "t": "$t = \\ln\\dfrac{2}{0.04}$",
       "fb": "Take the logarithm first and divide after.",
       "ok": false,
       "y": "Divided inside the logarithm."
      }
     ],
     "sol": [
      {
       "p": "The unknown is in an exponent of $e$, so the natural logarithm brings it down."
      },
      {
       "f": "[[plot -2 32 -0.4 3.6 | fn e^(0.04*x) ; 0 32 | guide 17.33,0 17.33,2 | guide 0,2 17.33,2 | pt 17.33,2 nw (?, 2) | step 5 1 | xl t]]",
       "c": "Look for the time when the height is $2$."
      },
      {
       "w": "$0.04t = \\ln 2$",
       "r": "Take the natural logarithm of both sides.",
       "rules": [
        [
         "Logarithm undoes exponential",
         "$\\log_b(b^x) = x$ and $b^{\\log_b x} = x$ for $x > 0$",
         "$\\ln(e^u) = u$"
        ]
       ],
       "y": "The two functions are inverses, so each cancels the other."
      },
      {
       "w": "$t = \\dfrac{\\ln 2}{0.04}$",
       "r": "Divide by $0.04$."
      },
      {
       "k": "This is about $17.3$, and $e^{0.693} \\approx 2$."
      }
     ],
     "marks": 1
    },
    {
     "id": "a4-p5-f1",
     "type": "frq",
     "level": "Basic",
     "title": "A deposit",
     "stem": "Ploy deposits $5000$ baht at $3\\%$ per year, compounded continuously.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the value after $8$ years.",
       "sol": [
        {
         "p": "Use the continuous formula with the rate as a decimal."
        },
        {
         "w": "$A = 5000e^{0.03 \\times 8}$",
         "r": "Substitute the amount, rate and time.",
         "m": "M1",
         "rules": [
          [
           "Continuous compounding",
           "$A = Pe^{rt}$",
           "$P = 5000$, $r = 0.03$, $t = 8$"
          ]
         ],
         "y": "It is what compound interest tends to as the number of periods in a year grows without limit, because $\\left(1 + \\dfrac1n\\right)^n$ tends to $e$."
        },
        {
         "w": "$A = 6356.25$ $(6356.245\\ldots)$ baht",
         "r": "Evaluate on the calculator.",
         "m": "A1"
        },
        {
         "k": "Simple interest would give $6200$, and compounding should give a little more."
        }
       ],
       "ans": "$6356.25$ baht"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find how much interest is earned in those $8$ years.",
       "sol": [
        {
         "p": "Interest is what the account holds beyond the first deposit."
        },
        {
         "w": "$6356.25 - 5000$",
         "r": "Subtract the deposit from the final value.",
         "m": "M1",
         "rules": [
          [
           "Compound interest",
           "$A = P\\left(1 + \\dfrac{r}{n}\\right)^{nt}$",
           "the start is $5000$"
          ]
         ],
         "y": "Each of the $n$ periods in a year adds the fraction $\\dfrac{r}{n}$, so the amount is multiplied by $1 + \\dfrac{r}{n}$ once in every period."
        },
        {
         "w": "$= 1356.25$ baht",
         "r": "Give the difference.",
         "m": "A1"
        },
        {
         "k": "$1356$ is about $27\\%$ of $5000$, more than the simple $24\\%$."
        }
       ],
       "ans": "$1356.25$ baht"
      }
     ],
     "marks": 4
    },
    {
     "id": "a4-p5-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Two accounts",
     "stem": "Arun has $20\\,000$ baht to invest at $4.2\\%$ per year for $5$ years.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the value if the interest is compounded quarterly.",
       "sol": [
        {
         "p": "Quarterly means $4$ periods a year, each with a quarter of the rate."
        },
        {
         "w": "$A = 20000\\left(1 + \\dfrac{0.042}{4}\\right)^{4 \\times 5}$",
         "r": "Substitute $n = 4$ into the formula.",
         "m": "M1",
         "rules": [
          [
           "Compound interest",
           "$A = P\\left(1 + \\dfrac{r}{n}\\right)^{nt}$",
           "$P = 20000$, $r = 0.042$, $n = 4$, $t = 5$"
          ]
         ],
         "y": "Each of the $n$ periods in a year adds the fraction $\\dfrac{r}{n}$, so the amount is multiplied by $1 + \\dfrac{r}{n}$ once in every period."
        },
        {
         "w": "$A = 24\\,646.56$ $(24646.562\\ldots)$ baht",
         "r": "Work out the power and multiply.",
         "m": "A1"
        },
        {
         "k": "About $4.2\\%$ a year for $5$ years is near $23$ percent, so about $24\\,600$ is sensible."
        }
       ],
       "ans": "$24\\,646.56$ baht"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the value if the interest is compounded continuously.",
       "sol": [
        {
         "p": "Replace the period formula by the one with $e$."
        },
        {
         "w": "$A = 20000e^{0.042 \\times 5}$",
         "r": "Substitute into the continuous formula.",
         "m": "M1",
         "rules": [
          [
           "Continuous compounding",
           "$A = Pe^{rt}$",
           "$P = 20000$, $r = 0.042$, $t = 5$"
          ]
         ],
         "y": "It is what compound interest tends to as the number of periods in a year grows without limit, because $\\left(1 + \\dfrac1n\\right)^n$ tends to $e$."
        },
        {
         "w": "$A = 24\\,673.56$ $(24673.560\\ldots)$ baht",
         "r": "Work out this power on the calculator.",
         "m": "A1"
        },
        {
         "k": "It must be a little more than the quarterly value, and it is."
        }
       ],
       "ans": "$24\\,673.56$ baht"
      },
      {
       "label": "c",
       "marks": 1,
       "text": "How much more does continuous compounding give?",
       "sol": [
        {
         "p": "Compare the two unrounded values."
        },
        {
         "w": "$24673.561\\ldots - 24646.562\\ldots = 27.00$ baht",
         "r": "Subtract the quarterly value from the continuous one.",
         "m": "A1",
         "rules": [
          [
           "Keep unrounded values",
           "store a value and use every digit until the final answer",
           "round only the difference"
          ]
         ],
         "y": "A small rounding error grows when the number is multiplied or raised to a power."
        },
        {
         "k": "The gap is about $0.1\\%$ of the total, small as expected."
        }
       ],
       "ans": "$27.00$ baht"
      }
     ],
     "marks": 5
    },
    {
     "id": "a4-p5-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Time and rate",
     "stem": "An account pays interest compounded continuously.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "At $5.5\\%$ per year, how long does it take an amount to double?",
       "sol": [
        {
         "p": "The starting amount cancels, so solve for the time when the factor is $2$."
        },
        {
         "w": "Let $t$ be the number of years, so $e^{0.055t} = 2$",
         "r": "The start cancels when the amount is twice the start.",
         "m": "M1",
         "rules": [
          [
           "Continuous compounding",
           "$A = Pe^{rt}$",
           "$r = 0.055$, and the start cancels"
          ]
         ],
         "y": "It is what compound interest tends to as the number of periods in a year grows without limit, because $\\left(1 + \\dfrac1n\\right)^n$ tends to $e$."
        },
        {
         "w": "$0.055t = \\ln 2$",
         "r": "Take the natural logarithm of both sides.",
         "m": "M1",
         "rules": [
          [
           "Logarithm undoes exponential",
           "$\\log_b(b^x) = x$ and $b^{\\log_b x} = x$ for $x > 0$",
           "$\\ln(e^{0.055t}) = 0.055t$"
          ]
         ],
         "y": "The two functions are inverses, so each cancels the other."
        },
        {
         "w": "$t = 12.6$ $(12.603\\ldots)$ years",
         "r": "Divide by $0.055$.",
         "m": "A1"
        },
        {
         "f": "[[plot 0 20 0 3 | fn e^(0.055x) | ha 2 | pt 12.6,2 se (12.6, 2) | xl t (years) | yl times the start]]",
         "c": ""
        },
        {
         "k": "Growing for $12.6$ years multiplies the money by about $2$."
        }
       ],
       "ans": "$12.6$ years"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "What rate is needed for the amount to triple in $15$ years? Give it as a percent.",
       "sol": [
        {
         "p": "Now the time is known and the rate is the unknown in the exponent."
        },
        {
         "w": "$e^{15r} = 3$",
         "r": "Set the growth factor to $3$.",
         "m": "M1",
         "rules": [
          [
           "Continuous compounding",
           "$A = Pe^{rt}$",
           "$t = 15$, final amount $3P$"
          ]
         ],
         "y": "It is what compound interest tends to as the number of periods in a year grows without limit, because $\\left(1 + \\dfrac1n\\right)^n$ tends to $e$."
        },
        {
         "w": "$r = \\dfrac{\\ln 3}{15} = 0.0732408\\ldots$",
         "r": "Take logarithms and divide by $15$.",
         "m": "A1"
        },
        {
         "w": "$7.32\\%$ per year",
         "r": "Write the decimal as a percent.",
         "m": "A1",
         "rules": [
          [
           "Percent as a decimal",
           "$p\\% = \\dfrac{p}{100}$",
           "$0.0732 = 7.32\\%$"
          ]
         ],
         "y": "Percent means out of each hundred, so $7\\%$ is $\\dfrac{7}{100} = 0.07$."
        },
        {
         "k": "Multiplying time by rate gives $1.098$, whose exponential is close to $3$."
        }
       ],
       "ans": "$7.32\\%$"
      }
     ],
     "marks": 6
    }
   ],
   "calc": true,
   "mai": true
  },
  {
   "n": 6,
   "title": "Compound interest with the calculator",
   "skills": "4.06",
   "topic": "Exponential functions",
   "uses": [
    5
   ],
   "goal": "Use the compound interest formula with the calculator to find amounts, times and rates.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "a4-p6-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Money earns $6\\%$ per year, compounded monthly. By what factor is it multiplied each month?",
     "opts": [
      {
       "t": "$1.5$",
       "fb": "$0.5\\%$ is $0.005$ as a decimal.",
       "ok": false,
       "y": "Read $0.5\\%$ as $0.5$."
      },
      {
       "t": "$0.005$",
       "fb": "This is only the interest, not the factor.",
       "ok": false,
       "y": "Left out the money already there."
      },
      {
       "t": "$1.06$",
       "fb": "This is a whole year without monthly compounding.",
       "ok": false,
       "y": "Used the yearly rate each month."
      },
      {
       "t": "$1.005$",
       "fb": "Each month adds $6\\% \\div 12 = 0.5\\%$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Share the yearly rate over the $12$ periods, then add $1$ for the money already there."
      },
      {
       "w": "$\\dfrac{0.06}{12} = 0.005$",
       "r": "Find the rate for one month."
      },
      {
       "w": "$1 + 0.005 = 1.005$",
       "r": "Add the $100\\%$ already there.",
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
       "k": "$1.005^{12} \\approx 1.0617$, a little over $6\\%$ a year."
      }
     ],
     "marks": 1
    },
    {
     "id": "a4-p6-m2",
     "type": "mcq",
     "kind": "First step",
     "stem": "$\\$9000$ is invested at $5\\%$ per year, compounded twice a year, for $4$ years. How many times is interest added?",
     "opts": [
      {
       "t": "$2$",
       "fb": "This is the number each year.",
       "ok": false,
       "y": "Counted one year only."
      },
      {
       "t": "$4$",
       "fb": "This counts the years.",
       "ok": false,
       "y": "Ignored the twice a year."
      },
      {
       "t": "$8$",
       "fb": "There are $2$ periods in each of the $4$ years.",
       "ok": true
      },
      {
       "t": "$24$",
       "fb": "Twice a year is not monthly.",
       "ok": false,
       "y": "Used $12$ periods a year."
      }
     ],
     "sol": [
      {
       "p": "Multiply the periods each year by the number of years."
      },
      {
       "w": "$nt = 2 \\times 4 = 8$",
       "r": "Let $n$ be the periods per year and $t$ the years.",
       "rules": [
        [
         "Compound interest",
         "$A = P\\left(1 + \\dfrac{r}{n}\\right)^{nt}$",
         "$n = 2$, $t = 4$"
        ]
       ],
       "y": "Each of the $n$ periods in a year adds the fraction $\\dfrac{r}{n}$, so the amount is multiplied by $1 + \\dfrac{r}{n}$ once in every period."
      },
      {
       "k": "Listing them, one in June and one in December of each year, gives eight."
      }
     ],
     "marks": 1
    },
    {
     "id": "a4-p6-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "To solve $12000(1.004)^m = 15000$ for the number of months $m$, which is correct?",
     "opts": [
      {
       "t": "$m = \\dfrac{15000}{12000 \\times 1.004}$",
       "fb": "The unknown is an exponent, not a factor.",
       "ok": false,
       "y": "Divided by the base as if it were a coefficient."
      },
      {
       "t": "$m = \\ln\\dfrac{1.25}{1.004}$",
       "fb": "A quotient of logarithms is not the logarithm of a quotient.",
       "ok": false,
       "y": "Combined the two logarithms wrongly."
      },
      {
       "t": "$m = \\dfrac{\\ln 15000}{\\ln 1.004}$",
       "fb": "The $12000$ must be removed first.",
       "ok": false,
       "y": "Took logarithms before isolating the power."
      },
      {
       "t": "$m = \\dfrac{\\ln 1.25}{\\ln 1.004}$",
       "fb": "Divide by $12000$ first, then use logarithms.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Isolate the power first, then bring the exponent down with logarithms."
      },
      {
       "w": "$1.004^m = 1.25$",
       "r": "Divide by $12000$."
      },
      {
       "w": "$m = \\dfrac{\\ln 1.25}{\\ln 1.004}$",
       "r": "Take logarithms and divide.",
       "rules": [
        [
         "Power law of logarithms",
         "$\\log a^n = n \\log a$",
         "$\\ln(1.004^m) = m\\ln 1.004$"
        ]
       ],
       "y": "A logarithm counts factors, and $n$ copies of $a$ carry $n$ times as many."
      },
      {
       "k": "The value is about $56$, and $12000(1.004)^{56} \\approx 15000$."
      }
     ],
     "marks": 1
    },
    {
     "id": "a4-p6-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "A savings goal is first reached when $t = 7.2$ years in the formula, but interest is paid only at the end of each full year. When is the goal reached?",
     "opts": [
      {
       "t": "At the end of year $9$",
       "fb": "Year $8$ is already past $7.2$.",
       "ok": false,
       "y": "Added a whole extra year."
      },
      {
       "t": "At the end of year $8$",
       "fb": "After $7$ years the amount is still short.",
       "ok": true
      },
      {
       "t": "At the end of year $7$",
       "fb": "At $t = 7$ the goal is not yet reached.",
       "ok": false,
       "y": "Rounded to the nearest whole number."
      },
      {
       "t": "After exactly $7.2$ years",
       "fb": "No interest is added between year ends.",
       "ok": false,
       "y": "Ignored when the interest is paid."
      }
     ],
     "sol": [
      {
       "p": "The amount changes only at year ends, so choose the first year end past $7.2$."
      },
      {
       "f": "[[geo auto 340 120 | arr 0,0 12.6,0 | arr 0,0 -.6,0 | seg 0,-0.15 0,0.15 | name 0,-0.65 5 | seg 2.4,-0.15 2.4,0.15 | name 2.4,-0.65 6 | seg 4.8,-0.15 4.8,0.15 | name 4.8,-0.65 7 | seg 7.2,-0.15 7.2,0.15 | name 7.2,-0.65 8 | seg 9.6,-0.15 9.6,0.15 | name 9.6,-0.65 9 | seg 12,-0.15 12,0.15 | name 12,-0.65 10 | arr 5.28,0.75 7.2,0.75 | name 6.24,1.25 wait | dot 5.28,0]]",
       "c": "At $7$ years the goal is not reached yet."
      },
      {
       "w": "$7 < 7.2 < 8$",
       "r": "Place the value between two year ends."
      },
      {
       "w": "The goal is reached at the end of year $8$",
       "r": "Round up to the next payment.",
       "rules": [
        [
         "Rounding to suit the context",
         "items that must cover an amount round up; items that fit inside it round down",
         "$7.2$ years, paid yearly"
        ]
       ],
       "y": "A part of a bus, a can or a ticket cannot be bought, so the situation decides the direction."
      },
      {
       "k": "At year $7$ the time is still short of $7.2$, so the money is short."
      }
     ],
     "marks": 1
    },
    {
     "id": "a4-p6-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Monthly interest",
     "stem": "Mali invests $12\\,000$ baht at $3.6\\%$ per year, compounded monthly.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the value after $6$ years.",
       "sol": [
        {
         "p": "Count the months and find the rate for one month."
        },
        {
         "w": "$A = 12000\\left(1 + \\dfrac{0.036}{12}\\right)^{72}$",
         "r": "Put $n = 12$ and $nt = 72$ into the formula.",
         "m": "M1",
         "rules": [
          [
           "Compound interest",
           "$A = P\\left(1 + \\dfrac{r}{n}\\right)^{nt}$",
           "$P = 12000$, $r = 0.036$, $n = 12$, $t = 6$"
          ]
         ],
         "y": "Each of the $n$ periods in a year adds the fraction $\\dfrac{r}{n}$, so the amount is multiplied by $1 + \\dfrac{r}{n}$ once in every period."
        },
        {
         "w": "$A = 14\\,888.41$ $(14888.413\\ldots)$ baht",
         "r": "Evaluate on the calculator.",
         "m": "A1"
        },
        {
         "k": "Simple interest would give $14\\,592$, so a little more is right."
        }
       ],
       "ans": "$14\\,888.41$ baht"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "How much interest has the account earned in that time?",
       "sol": [
        {
         "p": "Take the original deposit away from the value."
        },
        {
         "w": "$14888.41 - 12000$",
         "r": "Subtract the deposit.",
         "m": "M1",
         "rules": [
          [
           "Compound interest",
           "$A = P\\left(1 + \\dfrac{r}{n}\\right)^{nt}$",
           "the start is $12000$"
          ]
         ],
         "y": "Each of the $n$ periods in a year adds the fraction $\\dfrac{r}{n}$, so the amount is multiplied by $1 + \\dfrac{r}{n}$ once in every period."
        },
        {
         "w": "$= 2888.41$ baht",
         "r": "State the interest.",
         "m": "A1"
        },
        {
         "k": "This is about $24\\%$ of the deposit over $6$ years."
        }
       ],
       "ans": "$2888.41$ baht"
      }
     ],
     "marks": 4
    },
    {
     "id": "a4-p6-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Reaching a target",
     "stem": "Krit invests $12\\,000$ baht at $5\\%$ per year, compounded once a year.",
     "parts": [
      {
       "label": "a",
       "marks": 1,
       "text": "Write an expression for the value after $t$ years.",
       "sol": [
        {
         "p": "Each year multiplies the amount by the same factor."
        },
        {
         "w": "Let $A$ be the value: $A = 12000(1.05)^t$",
         "r": "Write the start times the yearly factor raised to $t$.",
         "m": "A1",
         "rules": [
          [
           "Exponential growth",
           "$y = a(1 + r)^t$, where $r$ is the rate as a decimal",
           "$a = 12000$, $r = 0.05$"
          ]
         ],
         "y": "Keeping $100\\%$ and adding the rate multiplies the amount by $1 + r$ in every period."
        },
        {
         "k": "At $t = 0$ it gives $12\\,000$."
        }
       ],
       "ans": "$12000(1.05)^t$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "After how many full years is the value first more than $20\\,000$ baht?",
       "sol": [
        {
         "p": "Find the exact time when the value equals the target, then round up."
        },
        {
         "w": "$12000(1.05)^t = 20000$, so $1.05^t = \\dfrac53$",
         "r": "Set the value to the target and divide by $12000$.",
         "m": "M1",
         "rules": [
          [
           "Balancing an equation",
           "if $a = b$, then $a + c = b + c$, and the same for subtracting",
           "divide both sides by $12000$"
          ]
         ],
         "y": "A balance stays level when the same weight is added to or taken from both sides."
        },
        {
         "w": "$t = \\dfrac{\\ln(5/3)}{\\ln 1.05} = 10.47\\ldots$",
         "r": "Solve with logarithms, or use the calculator's solver.",
         "m": "A1",
         "rules": [
          [
           "Power law of logarithms",
           "$\\log a^n = n \\log a$",
           "$\\ln(1.05^t) = t\\ln 1.05$"
          ]
         ],
         "y": "A logarithm counts factors, and $n$ copies of $a$ carry $n$ times as many."
        },
        {
         "w": "$11$ years",
         "r": "Round up, since interest is paid at year ends.",
         "m": "A1",
         "rules": [
          [
           "Rounding to suit the context",
           "items that must cover an amount round up; items that fit inside it round down",
           "$10.47$ years"
          ]
         ],
         "y": "A part of a bus, a can or a ticket cannot be bought, so the situation decides the direction."
        },
        {
         "f": "[[plot 0 14 0 26000 | fn 12000*1.05^x | ha 20000 | xl t (years) | yl baht | step 2 5000]]",
         "c": ""
        },
        {
         "k": "After $10$ years the value is $19\\,546.74$, and after $11$ it is $20\\,524.07$."
        }
       ],
       "ans": "$11$ years"
      }
     ],
     "marks": 4
    },
    {
     "id": "a4-p6-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Find the rate",
     "stem": "An investment of $8000$ baht grows to $11\\,500$ baht in $7$ years, with interest compounded quarterly.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find the yearly interest rate.",
       "sol": [
        {
         "p": "There are $28$ equal quarters. Undo the power with a root, then undo the quarter."
        },
        {
         "w": "$8000\\left(1 + \\dfrac r4\\right)^{28} = 11500$",
         "r": "Write the formula with $n = 4$ and $t = 7$.",
         "m": "M1",
         "rules": [
          [
           "Compound interest",
           "$A = P\\left(1 + \\dfrac{r}{n}\\right)^{nt}$",
           "$P = 8000$, $A = 11500$, $nt = 28$"
          ]
         ],
         "y": "Each of the $n$ periods in a year adds the fraction $\\dfrac{r}{n}$, so the amount is multiplied by $1 + \\dfrac{r}{n}$ once in every period."
        },
        {
         "w": "$1 + \\dfrac r4 = 1.4375^{1/28}$",
         "r": "Divide by $8000$ and take the $28$th root.",
         "m": "A1",
         "rules": [
          [
           "Rational exponent",
           "$a^{m/n} = \\left(\\sqrt[n]{a}\\right)^m$",
           "$\\sqrt[28]{1.4375} = 1.4375^{1/28}$"
          ]
         ],
         "y": "$\\left(a^{1/n}\\right)^n = a^1$, so $a^{1/n}$ is the $n$th root. Raising that root to the power $m$ gives $a^{m/n}$."
        },
        {
         "w": "$r = 4(1.4375^{1/28} - 1) = 0.05218\\ldots$, so $5.22\\%$",
         "r": "Subtract $1$ and multiply by $4$.",
         "m": "A1"
        },
        {
         "k": "Running the account for $28$ quarters at that rate reaches the $11\\,500$ target."
        }
       ],
       "ans": "$5.22\\%$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "At that rate, what is the value after $12$ years?",
       "sol": [
        {
         "p": "Keep the unrounded factor and extend the number of quarters."
        },
        {
         "w": "$A = 8000 \\cdot (1.4375^{1/28})^{48}$",
         "r": "Use $48$ quarters with the stored factor.",
         "m": "M1",
         "rules": [
          [
           "Keep unrounded values",
           "store a value and use every digit until the final answer",
           "keep every digit of the quarterly factor"
          ]
         ],
         "y": "A small rounding error grows when the number is multiplied or raised to a power."
        },
        {
         "w": "$A = 14\\,903$ baht $(14903.04\\ldots)$",
         "r": "Work out the value on the calculator.",
         "m": "A1"
        },
        {
         "k": "$5$ more years at about $5.3\\%$ multiplies $11500$ by about $1.3$."
        }
       ],
       "ans": "$14\\,903$ baht"
      }
     ],
     "marks": 5
    }
   ],
   "calc": true,
   "mai": true
  },
  {
   "n": 7,
   "title": "Log functions, graphs and transformations",
   "skills": "4.07",
   "topic": "Logarithmic functions",
   "uses": [
    3,
    4
   ],
   "goal": "Read the domain, asymptote and intercepts of a logarithmic function and describe how its graph has been moved.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "a4-p7-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "What is the domain of $f(x) = \\log_2(x - 5)$?",
     "opts": [
      {
       "t": "$x \\ge 5$",
       "fb": "A logarithm of $0$ has no value.",
       "ok": false,
       "y": "Included the value that makes the input zero."
      },
      {
       "t": "$x > -5$",
       "fb": "Set $x - 5 > 0$.",
       "ok": false,
       "y": "Took the sign from the bracket unchanged."
      },
      {
       "t": "$x > 0$",
       "fb": "That is the domain of $\\log_2 x$ before it is moved.",
       "ok": false,
       "y": "Ignored the shift."
      },
      {
       "t": "$x > 5$",
       "fb": "The input of a logarithm must be positive.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Only positive numbers have logarithms, so require the bracket to be positive."
      },
      {
       "w": "$x - 5 > 0$",
       "r": "Write the condition on the input.",
       "rules": [
        [
         "Positive argument",
         "$\\log_b X$ is defined only when $X > 0$",
         "$X = x - 5$"
        ]
       ],
       "y": "No power of a positive base is zero or negative."
      },
      {
       "w": "$x > 5$",
       "r": "Add $5$ to both sides."
      },
      {
       "f": "[[plot -1 14 -4 5 | fn ln(x-5)/ln(2) ; 5.05 14 | vd 5]]",
       "c": "The graph exists only to the right of $x = 5$."
      },
      {
       "k": "$x = 6$ gives $\\log_2 1 = 0$, while $x = 5$ would need $\\log_2 0$."
      }
     ],
     "marks": 1
    },
    {
     "id": "a4-p7-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "Which is the vertical asymptote of $y = \\ln(x + 4) + 1$?",
     "opts": [
      {
       "t": "$x = -4$",
       "fb": "The input of $\\ln$ reaches $0$ there.",
       "ok": true
      },
      {
       "t": "$x = 0$",
       "fb": "That belongs to $\\ln x$ before it is moved.",
       "ok": false,
       "y": "Forgot the horizontal shift."
      },
      {
       "t": "$y = 1$",
       "fb": "A logarithm has a vertical asymptote, not a horizontal one.",
       "ok": false,
       "y": "Treated the $+1$ as an asymptote."
      },
      {
       "t": "$x = 4$",
       "fb": "$x + 4 = 0$ gives a negative value.",
       "ok": false,
       "y": "Copied the sign from inside the bracket."
      }
     ],
     "sol": [
      {
       "p": "The asymptote is where the input of the logarithm is zero."
      },
      {
       "w": "$x + 4 = 0$",
       "r": "Set the input equal to zero.",
       "rules": [
        [
         "Logarithm graph",
         "$y = a\\log_b x$ has domain $x > 0$ and the vertical asymptote $x = 0$; with $b > 1$ and $a > 0$ it increases and is concave down",
         "the input is $x + 4$"
        ]
       ],
       "y": "It is the reflection of an exponential graph in the line $y = x$."
      },
      {
       "w": "$x = -4$",
       "r": "Subtract $4$ from both sides."
      },
      {
       "f": "[[plot -6 6 -4 5 | fn ln(x+4)+1 ; -3.99 6 | vd -4]]",
       "c": ""
      },
      {
       "k": "At $x = -3.999$ the value is very negative, about $-5.9$."
      }
     ],
     "marks": 1
    },
    {
     "id": "a4-p7-m3",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "Which change takes the graph of $y = \\log x$ to the graph of $y = \\log(x - 3) + 2$?",
     "opts": [
      {
       "t": "$3$ units right and $2$ units up",
       "fb": "Inside moves sideways the opposite way, and outside moves up.",
       "ok": true
      },
      {
       "t": "$3$ units left and $2$ units up",
       "fb": "$x - 3$ moves the graph the other way.",
       "ok": false,
       "y": "Read the minus sign as a move to the left."
      },
      {
       "t": "$3$ units right and $2$ units down",
       "fb": "The $+2$ raises every point.",
       "ok": false,
       "y": "Read the plus sign outside as a move down."
      },
      {
       "t": "$2$ units right and $3$ units down",
       "fb": "The two numbers have different jobs.",
       "ok": false,
       "y": "Swapped the inside and outside numbers."
      }
     ],
     "sol": [
      {
       "p": "Separate the change inside the logarithm from the change outside."
      },
      {
       "w": "$x - 3$ inside: $3$ right. $\\; +2$ outside: $2$ up",
       "r": "Read the two changes.",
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
       "f": "[[plot -1 10 -3 5 | fd ln(x)/ln(10) | fn ln(x-3)/ln(10)+2 | pt 1,0 n (1, 0) | pt 4,2 n (4, 2)]]",
       "c": "The point (1, 0) moves to (4, 2)."
      },
      {
       "k": "The point $(1, 0)$ becomes $(4, 2)$, and $\\log 1 + 2 = 2$."
      }
     ],
     "marks": 1
    },
    {
     "id": "a4-p7-m4",
     "type": "mcq",
     "kind": "First step",
     "stem": "Which point is on the graph of $y = \\log_3 x - 2$ and on the $x$-axis?",
     "opts": [
      {
       "t": "$(6, 0)$",
       "fb": "$3^2$ is not $3 \\times 2$.",
       "ok": false,
       "y": "Multiplied the base by the exponent."
      },
      {
       "t": "$(2, 0)$",
       "fb": "Set $\\log_3 x = 2$ and rewrite it as a power.",
       "ok": false,
       "y": "Read the $2$ as the $x$-value."
      },
      {
       "t": "$(9, 0)$",
       "fb": "There $\\log_3 x = 2$, so $x = 3^2$.",
       "ok": true
      },
      {
       "t": "$(1, 0)$",
       "fb": "That is for $\\log_3 x$ before it is moved.",
       "ok": false,
       "y": "Used the intercept of the parent graph."
      }
     ],
     "sol": [
      {
       "p": "An $x$-intercept has $y = 0$. Then change the logarithm into a power."
      },
      {
       "w": "$\\log_3 x = 2$",
       "r": "Set $y = 0$."
      },
      {
       "w": "$x = 3^2 = 9$",
       "r": "Write the logarithm statement as a power.",
       "rules": [
        [
         "Meaning of a logarithm",
         "$\\log_b c = a$ exactly when $b^a = c$, with $b > 0$, $b \\ne 1$, $c > 0$",
         "$b = 3$, $a = 2$"
        ]
       ],
       "y": "A logarithm is the exponent that the base needs to make $c$."
      },
      {
       "f": "[[plot -1 14 -5 3 | fn ln(x)/ln(3)-2 ; 0.03 14 | pt 9,0 nw (9, 0)]]",
       "c": ""
      },
      {
       "k": "The height at $x = 9$ really is zero."
      }
     ],
     "marks": 1
    },
    {
     "id": "a4-p7-f1",
     "type": "frq",
     "level": "Basic",
     "title": "A table and a sketch",
     "stem": "Let $f(x) = \\log_2 x$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find $f\\left(\\dfrac12\\right)$, $f(1)$ and $f(8)$.",
       "sol": [
        {
         "p": "Ask what power of $2$ gives each number."
        },
        {
         "w": "$2^{-1} = \\dfrac12$, so $f\\left(\\dfrac12\\right) = -1$",
         "r": "Rewrite the first as a power of $2$.",
         "m": "M1",
         "rules": [
          [
           "Meaning of a logarithm",
           "$\\log_b c = a$ exactly when $b^a = c$, with $b > 0$, $b \\ne 1$, $c > 0$",
           "$b = 2$, $c = \\dfrac12$"
          ]
         ],
         "y": "A logarithm is the exponent that the base needs to make $c$."
        },
        {
         "w": "$f(1) = 0$ and $f(8) = 3$",
         "r": "Since $2^0 = 1$ and $2^3 = 8$.",
         "m": "A1"
        },
        {
         "k": "The graph below passes through all three points."
        }
       ],
       "ans": "$f\\left(\\dfrac12\\right) = -1$, $f(1) = 0$, $f(8) = 3$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Sketch the graph of $y = f(x)$, showing the asymptote.",
       "sol": [
        {
         "p": "A logarithm graph is the mirror image of $y = 2^x$ in the line $y = x$."
        },
        {
         "w": "Vertical asymptote $x = 0$, intercept $(1, 0)$",
         "r": "State the key features.",
         "m": "A1",
         "rules": [
          [
           "Logarithm graph",
           "$y = a\\log_b x$ has domain $x > 0$ and the vertical asymptote $x = 0$; with $b > 1$ and $a > 0$ it increases and is concave down",
           "$a = 1$, $b = 2$"
          ]
         ],
         "y": "It is the reflection of an exponential graph in the line $y = x$."
        },
        {
         "w": "[[plot -1 9 -3 4 | fn ln(x)/ln(2) | vd 0 | @ 1,0 8,3 | name 1.2,-2.5 x = 0]]",
         "r": "Draw a smooth increasing curve close to the y-axis on the left.",
         "m": "A1"
        },
        {
         "k": "The points from part (a) lie on the curve."
        }
       ],
       "ans": "An increasing curve through $(1, 0)$ with asymptote $x = 0$"
      }
     ],
     "marks": 4
    },
    {
     "id": "a4-p7-f2",
     "type": "frq",
     "level": "On-level",
     "title": "A moved logarithm",
     "stem": "Let $g(x) = \\log_2(x + 4) - 1$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Write down the domain and the equation of the asymptote.",
       "sol": [
        {
         "p": "The input of the logarithm fixes both."
        },
        {
         "w": "$x + 4 > 0$, so $x > -4$",
         "r": "Require a positive input.",
         "m": "A1",
         "rules": [
          [
           "Positive argument",
           "$\\log_b X$ is defined only when $X > 0$",
           "$X = x + 4$"
          ]
         ],
         "y": "No power of a positive base is zero or negative."
        },
        {
         "w": "$x = -4$",
         "r": "The asymptote is at the edge of the domain.",
         "m": "A1",
         "rules": [
          [
           "Logarithm graph",
           "$y = a\\log_b x$ has domain $x > 0$ and the vertical asymptote $x = 0$; with $b > 1$ and $a > 0$ it increases and is concave down",
           "moved $4$ left"
          ]
         ],
         "y": "It is the reflection of an exponential graph in the line $y = x$."
        },
        {
         "k": "The graph gets steeper toward $x = -4$."
        }
       ],
       "ans": "Domain $x > -4$, asymptote $x = -4$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Find both intercepts.",
       "sol": [
        {
         "p": "Set $x = 0$ for the $y$-intercept, and $y = 0$ for the other."
        },
        {
         "w": "$g(0) = \\log_2 4 - 1 = 1$, giving $(0, 1)$",
         "r": "Substitute $x = 0$.",
         "m": "A1",
         "rules": [
          [
           "Meaning of a logarithm",
           "$\\log_b c = a$ exactly when $b^a = c$, with $b > 0$, $b \\ne 1$, $c > 0$",
           "$\\log_2 4 = 2$"
          ]
         ],
         "y": "A logarithm is the exponent that the base needs to make $c$."
        },
        {
         "w": "$\\log_2(x + 4) = 1$",
         "r": "Set $g(x) = 0$ and isolate the logarithm.",
         "m": "M1"
        },
        {
         "w": "$x + 4 = 2$, so $(-2, 0)$",
         "r": "Write as a power and solve.",
         "m": "A1",
         "rules": [
          [
           "Meaning of a logarithm",
           "$\\log_b c = a$ exactly when $b^a = c$, with $b > 0$, $b \\ne 1$, $c > 0$",
           "$2^1 = x + 4$"
          ]
         ],
         "y": "A logarithm is the exponent that the base needs to make $c$."
        },
        {
         "f": "[[plot -5 8 -4 4 | fn ln(x+4)/ln(2)-1 | vd -4 | pt 0,1 nw (0, 1) | pt -2,0 se (−2, 0)]]",
         "c": ""
        },
        {
         "k": "$\\log_2 2 - 1 = 0$ confirms $(-2, 0)$."
        }
       ],
       "ans": "$(0, 1)$ and $(-2, 0)$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Describe the transformations that take $y = \\log_2 x$ to $y = g(x)$.",
       "sol": [
        {
         "p": "Compare the inside and outside changes with the parent function."
        },
        {
         "w": "$x + 4$ inside moves the graph $4$ units left",
         "r": "Read the change inside.",
         "m": "A1",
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
         "w": "$-1$ outside moves it $1$ unit down",
         "r": "Read the change outside.",
         "m": "A1",
         "rules": [
          [
           "Transformations",
           "$y = a\\,f(b(x - h)) + k$",
           "$k = -1$"
          ]
         ],
         "y": "Changes outside $f$ act on the outputs. Changes inside act on the inputs, so they move the graph sideways and in the opposite sense."
        },
        {
         "k": "The point $(1, 0)$ moves to $(-3, -1)$, and $g(-3) = -1$."
        }
       ],
       "ans": "$4$ units left and $1$ unit down"
      }
     ],
     "marks": 7
    },
    {
     "id": "a4-p7-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Find the function",
     "stem": "The graph of $y = \\log_b(x - h) + k$ has the asymptote $x = 1$. It passes through $(2, 3)$ and $(10, 5)$.\n\n[[plot -1 12 -1 7 | fn ln(x-1)/ln(3)+3 | vd 1 | @ 2,3 10,5]]",
     "parts": [
      {
       "label": "a",
       "marks": 1,
       "text": "Write down $h$.",
       "sol": [
        {
         "p": "The asymptote is where the input is zero."
        },
        {
         "w": "$h = 1$",
         "r": "Read the asymptote $x = h$.",
         "m": "A1",
         "rules": [
          [
           "Logarithm graph",
           "$y = a\\log_b x$ has domain $x > 0$ and the vertical asymptote $x = 0$; with $b > 1$ and $a > 0$ it increases and is concave down",
           "the input $x - h$ is $0$ at $x = 1$"
          ]
         ],
         "y": "It is the reflection of an exponential graph in the line $y = x$."
        },
        {
         "k": "To the left of $x = 1$ there is no curve."
        }
       ],
       "ans": "$h = 1$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find $k$.",
       "sol": [
        {
         "p": "At $x = 2$ the input is $1$, and the logarithm of $1$ is zero."
        },
        {
         "w": "$3 = \\log_b 1 + k$",
         "r": "Substitute the point $(2, 3)$.",
         "m": "M1",
         "rules": [
          [
           "Meaning of a logarithm",
           "$\\log_b c = a$ exactly when $b^a = c$, with $b > 0$, $b \\ne 1$, $c > 0$",
           "$\\log_b 1 = 0$"
          ]
         ],
         "y": "A logarithm is the exponent that the base needs to make $c$."
        },
        {
         "w": "$k = 3$",
         "r": "Read the value.",
         "m": "A1"
        },
        {
         "k": "The point $(2, 3)$ is then on the curve for any base."
        }
       ],
       "ans": "$k = 3$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Find $b$.",
       "sol": [
        {
         "p": "Use the second point and turn the logarithm into a power."
        },
        {
         "w": "$5 = \\log_b 9 + 3$, so $\\log_b 9 = 2$",
         "r": "Substitute $(10, 5)$ and subtract $3$.",
         "m": "M1"
        },
        {
         "w": "$b^2 = 9$, so $b = 3$",
         "r": "Write as a power. A base is positive.",
         "m": "A1",
         "rules": [
          [
           "Meaning of a logarithm",
           "$\\log_b c = a$ exactly when $b^a = c$, with $b > 0$, $b \\ne 1$, $c > 0$",
           "$a = 2$, $c = 9$"
          ]
         ],
         "y": "A logarithm is the exponent that the base needs to make $c$."
        },
        {
         "k": "Testing the second given point, the curve has height $5$ there."
        }
       ],
       "ans": "$b = 3$"
      },
      {
       "label": "d",
       "marks": 2,
       "text": "Find the inverse function, $f^{-1}(x)$, where $f(x) = \\log_b(x - h) + k$ with your values.",
       "sol": [
        {
         "p": "Swap the letters and undo the logarithm with a power."
        },
        {
         "w": "$x = \\log_3(y - 1) + 3$, so $\\log_3(y - 1) = x - 3$",
         "r": "Swap $x$ and $y$ and isolate the logarithm.",
         "m": "M1",
         "rules": [
          [
           "Finding an inverse",
           "write $y = f(x)$, swap $x$ and $y$, then solve for $y$",
           "$f(x) = \\log_3(x - 1) + 3$"
          ]
         ],
         "y": "The swap says that input and output have changed places, and solving for $y$ gives the rule for the new output."
        },
        {
         "w": "$f^{-1}(x) = 3^{x - 3} + 1$",
         "r": "Write as a power and add $1$.",
         "m": "A1",
         "rules": [
          [
           "Meaning of a logarithm",
           "$\\log_b c = a$ exactly when $b^a = c$, with $b > 0$, $b \\ne 1$, $c > 0$",
           "$3^{x - 3} = y - 1$"
          ]
         ],
         "y": "A logarithm is the exponent that the base needs to make $c$."
        },
        {
         "k": "The point $(10, 5)$ on $f$ gives $f^{-1}(5) = 3^2 + 1 = 10$."
        }
       ],
       "ans": "$f^{-1}(x) = 3^{x - 3} + 1$"
      }
     ],
     "marks": 7
    }
   ],
   "calc": false,
   "mai": true
  },
  {
   "n": 8,
   "title": "Using exponent and log rules to solve equations",
   "skills": "4.08",
   "topic": "Logarithmic functions",
   "uses": [
    4,
    7
   ],
   "goal": "Use the laws of exponents and logarithms to rewrite expressions and solve equations.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "a4-p8-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Which is equal to $\\log_b \\dfrac{x^3}{y}$?",
     "opts": [
      {
       "t": "$3(\\log_b x - \\log_b y)$",
       "fb": "Only $x$ is cubed.",
       "ok": false,
       "y": "Applied the power to the whole fraction."
      },
      {
       "t": "$\\dfrac{3\\log_b x}{\\log_b y}$",
       "fb": "A quotient inside is not a quotient outside.",
       "ok": false,
       "y": "Divided the two logarithms."
      },
      {
       "t": "$\\log_b 3x - \\log_b y$",
       "fb": "A power comes down as a factor.",
       "ok": false,
       "y": "Turned the power into a multiplication inside."
      },
      {
       "t": "$3\\log_b x - \\log_b y$",
       "fb": "The quotient gives a subtraction and the power comes down.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Apply the quotient law first, then the power law to the cubed term."
      },
      {
       "w": "$\\log_b x^3 - \\log_b y$",
       "r": "Split the fraction.",
       "rules": [
        [
         "Quotient law of logarithms",
         "$\\log_b\\dfrac{x}{y} = \\log_b x - \\log_b y$",
         "the top is $x^3$"
        ]
       ],
       "y": "Dividing powers of $b$ subtracts their exponents."
      },
      {
       "w": "$3\\log_b x - \\log_b y$",
       "r": "Bring the power down.",
       "rules": [
        [
         "Power law of logarithms",
         "$\\log a^n = n \\log a$",
         "$n = 3$"
        ]
       ],
       "y": "A logarithm counts factors, and $n$ copies of $a$ carry $n$ times as many."
      },
      {
       "k": "With $b = 2$, $x = 4$, $y = 8$: $\\log_2 8 = 3$, and $3(2) - 3 = 3$."
      }
     ],
     "marks": 1
    },
    {
     "id": "a4-p8-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "Which equals $\\log 2 + \\log 50$?",
     "opts": [
      {
       "t": "$\\log 52$",
       "fb": "A sum of logarithms is the logarithm of a product.",
       "ok": false,
       "y": "Added the two numbers."
      },
      {
       "t": "$2$",
       "fb": "$\\log(2 \\times 50) = \\log 100$.",
       "ok": true
      },
      {
       "t": "$\\log 2 \\times \\log 50$",
       "fb": "The laws turn a sum into one logarithm of a product.",
       "ok": false,
       "y": "Changed the addition into multiplying the logs."
      },
      {
       "t": "$\\log 25$",
       "fb": "Adding logarithms multiplies the numbers.",
       "ok": false,
       "y": "Divided instead of multiplying."
      }
     ],
     "sol": [
      {
       "p": "Two logarithms with the same base combine into one."
      },
      {
       "w": "$\\log(2 \\times 50) = \\log 100$",
       "r": "Combine the sum into one logarithm.",
       "rules": [
        [
         "Product law of logarithms",
         "$\\log_b(xy) = \\log_b x + \\log_b y$",
         "$x = 2$, $y = 50$"
        ]
       ],
       "y": "Multiplying two powers of $b$ adds their exponents, and a logarithm is an exponent."
      },
      {
       "w": "$\\log 100 = 2$",
       "r": "Base $10$ and $10^2 = 100$."
      },
      {
       "k": "Estimating each logarithm separately, $0.30 + 1.70$ agrees."
      }
     ],
     "marks": 1
    },
    {
     "id": "a4-p8-m3",
     "type": "mcq",
     "kind": "First step",
     "stem": "What is the best first step to solve $2^{x + 1} = 32$?",
     "opts": [
      {
       "t": "Take the square root of both sides",
       "fb": "The unknown is in the exponent.",
       "ok": false,
       "y": "Treated the equation as a quadratic."
      },
      {
       "t": "Write $32$ as $16 + 16$",
       "fb": "A sum does not help match the powers.",
       "ok": false,
       "y": "Used addition in place of a power."
      },
      {
       "t": "Write $32$ as $2^5$",
       "fb": "With equal bases, the exponents must be equal.",
       "ok": true
      },
      {
       "t": "Divide both sides by $2$ to get $x + 1 = 16$",
       "fb": "The $2$ is a base, not a factor.",
       "ok": false,
       "y": "Divided the base like a coefficient."
      }
     ],
     "sol": [
      {
       "p": "Make both sides powers of the same base."
      },
      {
       "w": "$2^{x + 1} = 2^5$, so $x + 1 = 5$",
       "r": "Write $32$ as a power of $2$ and compare.",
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
       "w": "$x = 4$",
       "r": "Subtract $1$ from both sides."
      },
      {
       "k": "Raising $2$ to the new exponent rebuilds $32$."
      }
     ],
     "marks": 1
    },
    {
     "id": "a4-p8-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "Solving $\\log_2(x - 3) + \\log_2(x + 3) = 4$ leads to $x = 5$ and $x = -5$. Which values are solutions?",
     "opts": [
      {
       "t": "$x = 5$ only",
       "fb": "At $x = -5$ both inputs are negative.",
       "ok": true
      },
      {
       "t": "Neither",
       "fb": "At $x = 5$ the inputs are $2$ and $8$.",
       "ok": false,
       "y": "Rejected a valid root."
      },
      {
       "t": "$x = -5$ only",
       "fb": "Substituting it gives a logarithm of a negative number.",
       "ok": false,
       "y": "Chose the root that does not fit."
      },
      {
       "t": "$x = -5$ and $x = 5$",
       "fb": "Check the inputs of the logarithms.",
       "ok": false,
       "y": "Kept both roots of the quadratic."
      }
     ],
     "sol": [
      {
       "p": "Each logarithm needs a positive input, so test the roots."
      },
      {
       "f": "[[plot -7 9 -4 8 | fn (ln(x-3)+ln(x+3))/ln(2) ; 3.01 9 | vd 3 | ha 4 | pt 5,4 se (5, 4)]]",
       "c": "The left side exists only for $x > 3$."
      },
      {
       "w": "$x = -5$: $x - 3 = -8 < 0$",
       "r": "Test the first root in the inputs.",
       "rules": [
        [
         "Positive argument",
         "$\\log_b X$ is defined only when $X > 0$",
         "$X = x - 3$"
        ]
       ],
       "y": "No power of a positive base is zero or negative."
      },
      {
       "w": "$x = 5$: $\\log_2 2 + \\log_2 8 = 1 + 3 = 4$",
       "r": "Test the other root in the equation.",
       "rules": [
        [
         "Extraneous solution",
         "test each answer in the equation as first written, and reject any that fails",
         "keep only $x = 5$"
        ]
       ],
       "y": "Splitting into cases drops a condition, so a case can produce a number that does not fit the first equation."
      },
      {
       "k": "The product $(x - 3)(x + 3) = 16$ gives $x^2 = 25$, which is where both roots came from."
      }
     ],
     "marks": 1
    },
    {
     "id": "a4-p8-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Two equations",
     "stem": "Solve each equation.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "$5^{2x - 1} = 125$",
       "sol": [
        {
         "p": "Both sides can be powers of $5$."
        },
        {
         "w": "$5^{2x - 1} = 5^3$",
         "r": "Write $125$ as a power of $5$.",
         "m": "M1",
         "rules": [
          [
           "Matching exponents",
           "if $b^m = b^n$ with $b > 0$ and $b \\ne 1$, then $m = n$",
           "base $5$ on both sides"
          ]
         ],
         "y": "Powers of such a base never repeat a value, so equal powers need equal exponents."
        },
        {
         "w": "$2x - 1 = 3$",
         "r": "Compare the exponents.",
         "m": "A1"
        },
        {
         "w": "$x = 2$",
         "r": "Add $1$, then divide by $2$.",
         "m": "A1"
        },
        {
         "k": "With $x = 2$ the left side collapses to $125$."
        }
       ],
       "ans": "$x = 2$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "$\\log_2(x + 3) = 4$",
       "sol": [
        {
         "p": "Rewrite the logarithm statement as a power."
        },
        {
         "w": "$x + 3 = 2^4$",
         "r": "Undo the logarithm.",
         "m": "M1",
         "rules": [
          [
           "Meaning of a logarithm",
           "$\\log_b c = a$ exactly when $b^a = c$, with $b > 0$, $b \\ne 1$, $c > 0$",
           "$b = 2$, $a = 4$"
          ]
         ],
         "y": "A logarithm is the exponent that the base needs to make $c$."
        },
        {
         "w": "$x = 13$",
         "r": "Subtract $3$.",
         "m": "A1"
        },
        {
         "k": "Sixteen is $2$ to the fourth, matching the right side."
        }
       ],
       "ans": "$x = 13$"
      }
     ],
     "marks": 5
    },
    {
     "id": "a4-p8-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Laws of logarithms",
     "stem": "Let $\\log_a 2 = p$ and $\\log_a 5 = q$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Write $\\log_a 50$ in terms of $p$ and $q$.",
       "sol": [
        {
         "p": "Break $50$ into its factors of $2$ and $5$."
        },
        {
         "w": "$50 = 2 \\times 5^2$",
         "r": "Factor the number.",
         "m": "M1",
         "rules": [
          [
           "Product law of logarithms",
           "$\\log_b(xy) = \\log_b x + \\log_b y$",
           "the factors are $2$ and $25$"
          ]
         ],
         "y": "Multiplying two powers of $b$ adds their exponents, and a logarithm is an exponent."
        },
        {
         "w": "$\\log_a 50 = p + 2q$",
         "r": "Split the product and bring the power down.",
         "m": "A1",
         "rules": [
          [
           "Power law of logarithms",
           "$\\log a^n = n \\log a$",
           "$\\log_a 5^2 = 2q$"
          ]
         ],
         "y": "A logarithm counts factors, and $n$ copies of $a$ carry $n$ times as many."
        },
        {
         "k": "Trying base ten, the two sides both come to about $1.699$."
        }
       ],
       "ans": "$p + 2q$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Write $\\log_a \\dfrac45$ in terms of $p$ and $q$.",
       "sol": [
        {
         "p": "Write the fraction using only $2$ and $5$."
        },
        {
         "w": "$\\log_a \\dfrac{2^2}{5} = 2\\log_a 2 - \\log_a 5$",
         "r": "Use the quotient and power laws.",
         "m": "M1",
         "rules": [
          [
           "Quotient law of logarithms",
           "$\\log_b\\dfrac{x}{y} = \\log_b x - \\log_b y$",
           "the top is $2^2$"
          ]
         ],
         "y": "Dividing powers of $b$ subtracts their exponents."
        },
        {
         "w": "$= 2p - q$",
         "r": "Substitute $p$ and $q$.",
         "m": "A1"
        },
        {
         "k": "A numerical test in base ten gives about $-0.097$ on each side."
        }
       ],
       "ans": "$2p - q$"
      },
      {
       "label": "c",
       "marks": 4,
       "text": "Solve $\\log_6 x + \\log_6(x - 5) = 2$.",
       "sol": [
        {
         "p": "Combine the two logarithms into one, then turn it into a quadratic and check the roots."
        },
        {
         "w": "$\\log_6(x(x - 5)) = 2$",
         "r": "Combine the left side.",
         "m": "M1",
         "rules": [
          [
           "Product law of logarithms",
           "$\\log_b(xy) = \\log_b x + \\log_b y$",
           "the two inputs are $x$ and $x - 5$"
          ]
         ],
         "y": "Multiplying two powers of $b$ adds their exponents, and a logarithm is an exponent."
        },
        {
         "w": "$x^2 - 5x = 36$, so $(x - 9)(x + 4) = 0$",
         "r": "Write as a power and factor.",
         "m": "A1",
         "rules": [
          [
           "Meaning of a logarithm",
           "$\\log_b c = a$ exactly when $b^a = c$, with $b > 0$, $b \\ne 1$, $c > 0$",
           "$6^2 = 36$"
          ]
         ],
         "y": "A logarithm is the exponent that the base needs to make $c$."
        },
        {
         "w": "$x = 9$ or $x = -4$",
         "r": "Use the zero product property.",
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
         "w": "$x = 9$ only",
         "r": "Reject $-4$, since $\\log_6(-4)$ is undefined.",
         "m": "R1",
         "rules": [
          [
           "Positive argument",
           "$\\log_b X$ is defined only when $X > 0$",
           "both $x > 0$ and $x > 5$ are needed"
          ]
         ],
         "y": "No power of a positive base is zero or negative."
        },
        {
         "k": "The two logarithms add to $\\log_6 36$, which equals $2$."
        }
       ],
       "ans": "$x = 9$"
      }
     ],
     "marks": 8
    },
    {
     "id": "a4-p8-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Hidden quadratics",
     "stem": "Solve each equation.",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "$9^x - 4 \\cdot 3^x - 45 = 0$",
       "sol": [
        {
         "p": "Since $9^x = (3^x)^2$, the equation is a quadratic in $3^x$."
        },
        {
         "w": "Let $u$ be $3^x$, so $u^2 - 4u - 45 = 0$",
         "r": "Write $9^x$ as $(3^x)^2$.",
         "m": "M1",
         "rules": [
          [
           "Power of a power",
           "$(a^m)^n = a^{mn}$",
           "$9^x = (3^2)^x = (3^x)^2$"
          ]
         ],
         "y": "$(x^2)^3$ is three copies of $x^2$, so there are $2 \\times 3 = 6$ factors of $x$."
        },
        {
         "w": "$(u - 9)(u + 5) = 0$, so $u = 9$ or $u = -5$",
         "r": "Factor and solve.",
         "m": "A1",
         "rules": [
          [
           "Factoring a trinomial",
           "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
           "$p = -9$, $q = 5$"
          ]
         ],
         "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
        },
        {
         "w": "$3^x = 9$, since $3^x$ is never $-5$",
         "r": "Reject the negative value.",
         "m": "R1"
        },
        {
         "w": "$x = 2$",
         "r": "Write $9$ as $3^2$.",
         "m": "A1",
         "rules": [
          [
           "Matching exponents",
           "if $b^m = b^n$ with $b > 0$ and $b \\ne 1$, then $m = n$",
           "$3^x = 3^2$"
          ]
         ],
         "y": "Powers of such a base never repeat a value, so equal powers need equal exponents."
        },
        {
         "f": "[[plot -3 3 -60 60 | fn 9^x-4*3^x-45 ; -3 2.5 | pt 2,0 nw (2, 0) | tag -1.6,-20 n u = 3ˣ | step 1 20]]",
         "c": "The graph of $y = 9^x - 4 \\cdot 3^x - 45$ crosses the $x$-axis once."
        },
        {
         "k": "Back in the original equation, the three terms cancel to nothing."
        }
       ],
       "ans": "$x = 2$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "$(\\ln x)^2 - \\ln x^5 + 6 = 0$",
       "sol": [
        {
         "p": "Rewrite $\\ln x^5$ so that only $\\ln x$ appears, then treat it as one unknown."
        },
        {
         "w": "$(\\ln x)^2 - 5\\ln x + 6 = 0$",
         "r": "Bring the power down.",
         "m": "M1",
         "rules": [
          [
           "Power law of logarithms",
           "$\\log a^n = n \\log a$",
           "$\\ln x^5 = 5\\ln x$"
          ]
         ],
         "y": "A logarithm counts factors, and $n$ copies of $a$ carry $n$ times as many."
        },
        {
         "w": "$(\\ln x - 2)(\\ln x - 3) = 0$, so $\\ln x = 2$ or $3$",
         "r": "Factor in $\\ln x$.",
         "m": "A1",
         "rules": [
          [
           "Zero product property",
           "if $pq = 0$, then $p = 0$ or $q = 0$",
           "the two brackets"
          ]
         ],
         "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
        },
        {
         "w": "$x = e^2$ or $x = e^3$",
         "r": "Undo the natural logarithm.",
         "m": "A1",
         "rules": [
          [
           "Logarithm undoes exponential",
           "$\\log_b(b^x) = x$ and $b^{\\log_b x} = x$ for $x > 0$",
           "$e^{\\ln x} = x$"
          ]
         ],
         "y": "The two functions are inverses, so each cancels the other."
        },
        {
         "k": "At $x = e^2$: $4 - 10 + 6 = 0$."
        }
       ],
       "ans": "$x = e^2$ or $x = e^3$"
      }
     ],
     "marks": 7
    }
   ],
   "calc": false,
   "mai": true
  },
  {
   "n": 9,
   "title": "Change of base",
   "skills": "4.09",
   "topic": "Logarithmic functions",
   "uses": [
    7,
    8
   ],
   "goal": "Rewrite a logarithm in another base, evaluate it with the calculator and solve equations that mix bases.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "a4-p9-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Which expression is equal to $\\log_7 20$?",
     "opts": [
      {
       "t": "$\\dfrac{\\log 20}{\\log 7}$",
       "fb": "The argument goes on top and the old base goes underneath.",
       "ok": true
      },
      {
       "t": "$\\log 20 - \\log 7$",
       "fb": "That is $\\log \\dfrac{20}{7}$.",
       "ok": false,
       "y": "Subtracted the logarithms in place of dividing."
      },
      {
       "t": "$\\dfrac{\\log 7}{\\log 20}$",
       "fb": "This is $\\log_{20} 7$.",
       "ok": false,
       "y": "Turned the fraction upside down."
      },
      {
       "t": "$\\log \\dfrac{20}{7}$",
       "fb": "A quotient of logarithms is not the log of a quotient.",
       "ok": false,
       "y": "Used the quotient law."
      }
     ],
     "sol": [
      {
       "p": "Move to base $10$, which is on the calculator."
      },
      {
       "w": "$\\log_7 20 = \\dfrac{\\log 20}{\\log 7}$",
       "r": "Divide the log of the argument by the log of the base.",
       "rules": [
        [
         "Change of base",
         "$\\log_b x = \\dfrac{\\log_a x}{\\log_a b}$",
         "$a = 20$, $b = 7$"
        ]
       ],
       "y": "If $b^u = x$, taking logarithms to base $a$ gives $u\\log_a b = \\log_a x$."
      },
      {
       "k": "The quotient is about $1.54$, and $7^{1.54}$ is close to $20$."
      }
     ],
     "marks": 1
    },
    {
     "id": "a4-p9-m2",
     "type": "mcq",
     "kind": "Definition",
     "stem": "What is $\\log_4 32$?",
     "opts": [
      {
       "t": "$\\dfrac25$",
       "fb": "The argument goes on top.",
       "ok": false,
       "y": "Inverted the change of base."
      },
      {
       "t": "$28$",
       "fb": "A logarithm is an exponent.",
       "ok": false,
       "y": "Subtracted the base from the argument."
      },
      {
       "t": "$8$",
       "fb": "That is $32 \\div 4$.",
       "ok": false,
       "y": "Divided the two numbers."
      },
      {
       "t": "$\\dfrac52$",
       "fb": "In base $2$ this is $\\dfrac{5}{2}$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Spot that $4$ and $32$ come from $2$, then change base."
      },
      {
       "w": "$\\log_4 32 = \\dfrac{\\log_2 32}{\\log_2 4}$",
       "r": "Change to base $2$.",
       "rules": [
        [
         "Change of base",
         "$\\log_b x = \\dfrac{\\log_a x}{\\log_a b}$",
         "new base $2$"
        ]
       ],
       "y": "If $b^u = x$, taking logarithms to base $a$ gives $u\\log_a b = \\log_a x$."
      },
      {
       "w": "$= \\dfrac{5}{2}$",
       "r": "Since $2^5 = 32$ and $2^2 = 4$."
      },
      {
       "k": "Raising $4$ to the power $\\tfrac52$ gives $32$."
      }
     ],
     "marks": 1
    },
    {
     "id": "a4-p9-m3",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "If $a > 1$ and $b > 1$, what is $(\\log_a b)(\\log_b a)$?",
     "opts": [
      {
       "t": "$1$",
       "fb": "The two logarithms are reciprocals.",
       "ok": true
      },
      {
       "t": "$0$",
       "fb": "Neither logarithm is zero here.",
       "ok": false,
       "y": "Thought the two cancel to nothing."
      },
      {
       "t": "$\\log(ab)$",
       "fb": "The product law needs one base and a sum.",
       "ok": false,
       "y": "Used the product law on a product of logarithms."
      },
      {
       "t": "$ab$",
       "fb": "A logarithm is an exponent, not the number.",
       "ok": false,
       "y": "Multiplied the bases."
      }
     ],
     "sol": [
      {
       "p": "Change both to one common base and see what cancels."
      },
      {
       "w": "$\\dfrac{\\ln b}{\\ln a} \\cdot \\dfrac{\\ln a}{\\ln b} = 1$",
       "r": "Write each logarithm as a quotient and cancel.",
       "rules": [
        [
         "Change of base",
         "$\\log_b x = \\dfrac{\\log_a x}{\\log_a b}$",
         "new base $e$"
        ]
       ],
       "y": "If $b^u = x$, taking logarithms to base $a$ gives $u\\log_a b = \\log_a x$."
      },
      {
       "k": "With $a = 2$, $b = 8$: $3 \\times \\tfrac13 = 1$."
      }
     ],
     "marks": 1
    },
    {
     "id": "a4-p9-m4",
     "type": "mcq",
     "kind": "First step",
     "stem": "What is the best first step to solve $\\log_3 x + \\log_9 x = 3$?",
     "opts": [
      {
       "t": "Raise both sides to the power $12$",
       "fb": "That does not remove the logarithms.",
       "ok": false,
       "y": "Guessed an operation from the two bases."
      },
      {
       "t": "Combine as $\\log_{3} x^2$",
       "fb": "The product law needs equal bases.",
       "ok": false,
       "y": "Used the product law on different bases."
      },
      {
       "t": "Add the arguments to get $\\log_{12}(2x)$",
       "fb": "Bases cannot be added.",
       "ok": false,
       "y": "Added both the bases and the inputs."
      },
      {
       "t": "Write $\\log_9 x$ in base $3$",
       "fb": "Then both terms share a base and can be added.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Logarithm laws need one base, so convert the second term."
      },
      {
       "w": "$\\log_9 x = \\dfrac{\\log_3 x}{2}$",
       "r": "Change the base to $3$.",
       "rules": [
        [
         "Change of base",
         "$\\log_b x = \\dfrac{\\log_a x}{\\log_a b}$",
         "new base $3$, $\\log_3 9 = 2$"
        ]
       ],
       "y": "If $b^u = x$, taking logarithms to base $a$ gives $u\\log_a b = \\log_a x$."
      },
      {
       "k": "At $x = 9$, $\\log_9 9 = 1$ and half of $\\log_3 9$ is $1$."
      }
     ],
     "marks": 1
    },
    {
     "id": "a4-p9-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Calculate in base 2 or 10",
     "stem": "Give exact values where possible.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find $\\log_9 27$.",
       "sol": [
        {
         "p": "Since $9$ and $27$ are both built from $3$, rewrite in base $3$."
        },
        {
         "w": "$\\log_9 27 = \\dfrac{\\log_3 27}{\\log_3 9}$",
         "r": "Change to base $3$.",
         "m": "M1",
         "rules": [
          [
           "Change of base",
           "$\\log_b x = \\dfrac{\\log_a x}{\\log_a b}$",
           "new base $3$"
          ]
         ],
         "y": "If $b^u = x$, taking logarithms to base $a$ gives $u\\log_a b = \\log_a x$."
        },
        {
         "w": "$= \\dfrac32$",
         "r": "Since $3^3 = 27$ and $3^2 = 9$.",
         "m": "A1"
        },
        {
         "k": "A power of $9$ with exponent $1.5$ equals $27$."
        }
       ],
       "ans": "$\\dfrac32$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find $\\log_5 40$ to 3 significant figures.",
       "sol": [
        {
         "p": "The calculator works in base $10$ or $e$."
        },
        {
         "w": "$\\log_5 40 = \\dfrac{\\ln 40}{\\ln 5}$",
         "r": "Change to base $e$.",
         "m": "M1",
         "rules": [
          [
           "Change of base",
           "$\\log_b x = \\dfrac{\\log_a x}{\\log_a b}$",
           "$a = 40$, $b = 5$"
          ]
         ],
         "y": "If $b^u = x$, taking logarithms to base $a$ gives $u\\log_a b = \\log_a x$."
        },
        {
         "w": "$= 2.29$",
         "r": "Evaluate on the calculator.",
         "m": "A1"
        },
        {
         "k": "Since $5^{2.292}$ is very close to $40$, the value fits."
        }
       ],
       "ans": "$2.29$"
      }
     ],
     "marks": 4
    },
    {
     "id": "a4-p9-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Unknown in the exponent",
     "stem": "Solve each equation.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "$3^x = 7^{x - 1}$, giving your answer to 3 significant figures.",
       "sol": [
        {
         "p": "The bases cannot be matched, so take a logarithm of both sides."
        },
        {
         "w": "$x \\ln 3 = (x - 1)\\ln 7$",
         "r": "Take $\\ln$ and bring the powers down.",
         "m": "M1",
         "rules": [
          [
           "Power law of logarithms",
           "$\\log a^n = n \\log a$",
           "each side"
          ]
         ],
         "y": "A logarithm counts factors, and $n$ copies of $a$ carry $n$ times as many."
        },
        {
         "w": "$x(\\ln 7 - \\ln 3) = \\ln 7$",
         "r": "Collect the $x$ terms.",
         "m": "M1"
        },
        {
         "w": "$x = 2.30$",
         "r": "Divide and evaluate.",
         "m": "A1"
        },
        {
         "f": "[[plot -1 3.5 -3 24 | fn 3^x | fd 7^(x-1) | pt 2.297,12.47 nw (2.30, 12.5) | step 1 4]]",
         "c": "$y = 3^x$ is solid and $y = 7^{x - 1}$ is dashed."
        },
        {
         "k": "Both $3^{2.297}$ and $7^{1.297}$ are about $12.5$."
        }
       ],
       "ans": "$x = 2.30$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "$\\log_2 x + \\log_4 x = 9$",
       "sol": [
        {
         "p": "Bring the second logarithm to base $2$, then add."
        },
        {
         "w": "$\\log_4 x = \\dfrac12 \\log_2 x$",
         "r": "Change the base.",
         "m": "M1",
         "rules": [
          [
           "Change of base",
           "$\\log_b x = \\dfrac{\\log_a x}{\\log_a b}$",
           "$\\log_2 4 = 2$"
          ]
         ],
         "y": "If $b^u = x$, taking logarithms to base $a$ gives $u\\log_a b = \\log_a x$."
        },
        {
         "w": "$\\dfrac32 \\log_2 x = 9$, so $\\log_2 x = 6$",
         "r": "Add the two terms and solve.",
         "m": "A1"
        },
        {
         "w": "$x = 64$",
         "r": "Write as a power.",
         "m": "A1",
         "rules": [
          [
           "Meaning of a logarithm",
           "$\\log_b c = a$ exactly when $b^a = c$, with $b > 0$, $b \\ne 1$, $c > 0$",
           "$b = 2$, $a = 6$"
          ]
         ],
         "y": "A logarithm is the exponent that the base needs to make $c$."
        },
        {
         "k": "Adding $6$ from base two and $3$ from base four gives $9$."
        }
       ],
       "ans": "$x = 64$"
      }
     ],
     "marks": 6
    },
    {
     "id": "a4-p9-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Reciprocal logarithms",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Show that $\\log_x 2 = \\dfrac{1}{\\log_2 x}$ for $x > 0$, $x \\neq 1$.",
       "sol": [
        {
         "p": "Change the left side to base $2$."
        },
        {
         "w": "$\\log_x 2 = \\dfrac{\\log_2 2}{\\log_2 x}$",
         "r": "Use base $2$ for both.",
         "m": "M1",
         "rules": [
          [
           "Change of base",
           "$\\log_b x = \\dfrac{\\log_a x}{\\log_a b}$",
           "new base $2$"
          ]
         ],
         "y": "If $b^u = x$, taking logarithms to base $a$ gives $u\\log_a b = \\log_a x$."
        },
        {
         "w": "$= \\dfrac{1}{\\log_2 x}$, as required",
         "r": "Use $\\log_2 2 = 1$.",
         "m": "A1",
         "rules": [
          [
           "Meaning of a logarithm",
           "$\\log_b c = a$ exactly when $b^a = c$, with $b > 0$, $b \\ne 1$, $c > 0$",
           "$2^1 = 2$"
          ]
         ],
         "y": "A logarithm is the exponent that the base needs to make $c$."
        },
        {
         "k": "At $x = 8$: $\\log_8 2 = \\tfrac13$, and $\\log_2 8 = 3$."
        }
       ],
       "ans": "Shown"
      },
      {
       "label": "b",
       "marks": 5,
       "text": "Hence solve $\\log_2 x - 6\\log_x 2 = 1$.",
       "sol": [
        {
         "p": "Replace the reciprocal using part (a), then solve the quadratic in $\\log_2 x$."
        },
        {
         "w": "Let $u$ be $\\log_2 x$, so $u - \\dfrac6u = 1$",
         "r": "Use part (a).",
         "m": "M1",
         "rules": [
          [
           "Change of base",
           "$\\log_b x = \\dfrac{\\log_a x}{\\log_a b}$",
           "$\\log_x 2 = 1/u$"
          ]
         ],
         "y": "If $b^u = x$, taking logarithms to base $a$ gives $u\\log_a b = \\log_a x$."
        },
        {
         "w": "$u^2 - u - 6 = 0$, so $(u - 3)(u + 2) = 0$",
         "r": "Multiply by $u$ and factor.",
         "m": "M1",
         "rules": [
          [
           "Factoring a trinomial",
           "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
           "$-3$ and $2$"
          ]
         ],
         "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
        },
        {
         "w": "$u = 3$ or $u = -2$",
         "r": "Read both roots.",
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
         "w": "$x = 8$ from $\\log_2 x = 3$",
         "r": "Undo the first logarithm.",
         "m": "A1"
        },
        {
         "w": "$x = \\dfrac14$ from $\\log_2 x = -2$",
         "r": "Undo the second in the same way.",
         "m": "A1",
         "rules": [
          [
           "Meaning of a logarithm",
           "$\\log_b c = a$ exactly when $b^a = c$, with $b > 0$, $b \\ne 1$, $c > 0$",
           "$2^3$ and $2^{-2}$"
          ]
         ],
         "y": "A logarithm is the exponent that the base needs to make $c$."
        },
        {
         "k": "Testing $x = \\tfrac14$: $-2 - 6(-\\tfrac12) = 1$."
        }
       ],
       "ans": "$x = 8$ or $x = \\dfrac14$"
      }
     ],
     "marks": 7
    }
   ],
   "calc": true,
   "mai": true
  },
  {
   "n": 10,
   "title": "Modelling with exponential and logarithmic functions",
   "skills": "4.10",
   "topic": "Exponential functions",
   "uses": [
    5,
    8
   ],
   "goal": "Build and use exponential and logistic models, read their parameters and find when a value is reached.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "a4-p10-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "A town has $400\\,(1.08)^t$ homes after $t$ years. What is the best meaning of $1.08$?",
     "opts": [
      {
       "t": "The town gains $108\\%$ each year",
       "fb": "The growth is the part above $100\\%$.",
       "ok": false,
       "y": "Took the factor as the growth rate."
      },
      {
       "t": "The number of homes grows by $8\\%$ each year",
       "fb": "The factor is $1$ plus the rate.",
       "ok": true
      },
      {
       "t": "The town starts with $1.08$ homes",
       "fb": "The start is $400$.",
       "ok": false,
       "y": "Mixed up the start and the factor."
      },
      {
       "t": "The town gains $8$ homes each year",
       "fb": "An exponential model multiplies.",
       "ok": false,
       "y": "Read the factor as a number of homes."
      }
     ],
     "sol": [
      {
       "p": "Compare the base with $1$."
      },
      {
       "f": "[[geo auto 320 100 | poly 0,0 9,0 9,1.2 0,1.2 | name 4.5,0.6 400 | name -1.79,0.6 one year | poly 0,-1.75 9,-1.75 9,-0.55 0,-0.55 | name 4.5,-1.15 400 | part 9,-1.75 9.9,-1.75 9.9,-0.55 9,-0.55 | tag 9.9,-1.15 e 8% more | name -1.79,-1.15 next year]]",
       "c": "Each year has all of the last one and $8\\%$ more."
      },
      {
       "w": "$1.08 = 1 + 0.08$",
       "r": "Split the factor into start and growth.",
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
       "k": "After one year there are $432$ homes, $8\\%$ more than $400$."
      }
     ],
     "marks": 1
    },
    {
     "id": "a4-p10-m2",
     "type": "mcq",
     "kind": "Definition",
     "stem": "The temperature of a drink is $T(t) = 22 + 70e^{-0.05t}$ degrees. What does $22$ represent?",
     "opts": [
      {
       "t": "The room temperature it approaches",
       "fb": "The exponential term dies away, leaving $22$.",
       "ok": true
      },
      {
       "t": "The starting temperature",
       "fb": "At $t = 0$ the value is $92$.",
       "ok": false,
       "y": "Took the constant for the start."
      },
      {
       "t": "The time to cool",
       "fb": "The variable for time is $t$.",
       "ok": false,
       "y": "Read a temperature as a time."
      },
      {
       "t": "The cooling rate",
       "fb": "The rate is in the exponent.",
       "ok": false,
       "y": "Read the constant as the rate."
      }
     ],
     "sol": [
      {
       "p": "See what happens for very large $t$."
      },
      {
       "w": "$70e^{-0.05t} \\to 0$",
       "r": "The exponential part vanishes.",
       "rules": [
        [
         "Exponential limits",
         "for $a > 0$: if $b > 1$, $ab^x$ tends to $\\infty$ as $x \\to \\infty$ and to $0$ as $x \\to -\\infty$; if $0 < b < 1$ the two ends swap",
         "negative exponent"
        ]
       ],
       "y": "Repeated multiplication by more than $1$ grows without bound, and by less than $1$ shrinks toward $0$."
      },
      {
       "w": "$T \\to 22$",
       "r": "The constant is left."
      },
      {
       "f": "[[plot -4 84 -8 100 | fn 22+70*e^(-0.05*x) ; 0 84 | ha 22 | step 20 20 | xl t | yl T]]",
       "c": "The curve levels off at the dashed line."
      },
      {
       "k": "After $200$ minutes the model gives about $22.003$."
      }
     ],
     "marks": 1
    },
    {
     "id": "a4-p10-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A colony has $250(1.6)^t$ cells after $t$ hours. Which equation gives the time when it reaches $5000$?",
     "opts": [
      {
       "t": "$(400)^t = 5000$",
       "fb": "Do not multiply before raising to a power.",
       "ok": false,
       "y": "Multiplied $250$ by $1.6$."
      },
      {
       "t": "$1.6^t = 4750$",
       "fb": "Divide by $250$, do not subtract.",
       "ok": false,
       "y": "Subtracted the starting amount."
      },
      {
       "t": "$1.6^t = 20$",
       "fb": "Divide both sides by $250$ first.",
       "ok": true
      },
      {
       "t": "$1.6t = 20$",
       "fb": "The unknown is the exponent.",
       "ok": false,
       "y": "Treated the power as a product."
      }
     ],
     "sol": [
      {
       "p": "Isolate the power before using logarithms."
      },
      {
       "w": "$250(1.6)^t = 5000$, so $1.6^t = 20$",
       "r": "Divide by the start.",
       "rules": [
        [
         "Exponential function",
         "$y = ab^x$, where $a$ is the value at $x = 0$ and $b$ is the multiplier",
         "$a = 250$"
        ]
       ],
       "y": "Each step of $1$ in $x$ multiplies $y$ by $b$ once more, and $b^0 = 1$ leaves $a$ at the start."
      },
      {
       "k": "Multiplying $20$ by $250$ gives $5000$ again."
      }
     ],
     "marks": 1
    },
    {
     "id": "a4-p10-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "The value of a phone is $900(0.75)^t$ dollars after $t$ years. When is it worth half its price?",
     "opts": [
      {
       "t": "$t = \\dfrac{\\ln 0.75}{\\ln 0.5}$",
       "fb": "The base goes underneath.",
       "ok": false,
       "y": "Turned the fraction upside down."
      },
      {
       "t": "$t = \\dfrac{0.5}{0.75}$",
       "fb": "The unknown is an exponent.",
       "ok": false,
       "y": "Divided the numbers."
      },
      {
       "t": "$t = 2$",
       "fb": "Two years leaves $56\\%$.",
       "ok": false,
       "y": "Assumed half the value after two steps."
      },
      {
       "t": "$t = \\dfrac{\\ln 0.5}{\\ln 0.75}$",
       "fb": "Set the factor to $0.5$ and take logarithms.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Half price means the factor equals one half."
      },
      {
       "f": "[[plot -0.6 9 -80 1000 | fn 900*0.75^x ; 0 9 | guide 2.409,0 2.409,450 | guide 0,450 2.409,450 | pt 2.409,450 ne (?, 450) | step 2 150 | xl t (years) | yl value (dollars)]]",
       "c": "Half of $900$ is $450$."
      },
      {
       "w": "$0.75^t = 0.5$",
       "r": "Divide both sides by $900$.",
       "rules": [
        [
         "Exponential decay",
         "$y = a(1 - r)^t$, where $r$ is the rate as a decimal",
         "$b = 0.75$"
        ]
       ],
       "y": "Losing the fraction $r$ leaves $1 - r$ of the amount after each period."
      },
      {
       "w": "$t = \\dfrac{\\ln 0.5}{\\ln 0.75}$",
       "r": "Take $\\ln$ and divide.",
       "rules": [
        [
         "Power law of logarithms",
         "$\\log a^n = n \\log a$",
         "$\\ln 0.75^t$"
        ]
       ],
       "y": "A logarithm counts factors, and $n$ copies of $a$ carry $n$ times as many."
      },
      {
       "k": "The value is about $2.4$ years, when $0.75^{2.4} \\approx 0.50$."
      }
     ],
     "marks": 1
    },
    {
     "id": "a4-p10-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Reading a model",
     "stem": "A colony has $N(t) = 250(1.6)^t$ cells after $t$ hours.",
     "parts": [
      {
       "label": "a",
       "marks": 1,
       "text": "Write down the number at the start.",
       "sol": [
        {
         "p": "The start is the value at time zero."
        },
        {
         "w": "$N(0) = 250$ cells",
         "r": "Substitute $t = 0$.",
         "m": "A1",
         "rules": [
          [
           "Zero exponent",
           "$a^0 = 1$ when $a \\ne 0$",
           "$1.6^0 = 1$"
          ]
         ],
         "y": "$\\dfrac{a^3}{a^3}$ is $1$, and the quotient rule writes it as $a^{3-3} = a^0$."
        },
        {
         "k": "The coefficient of the power is the starting value."
        }
       ],
       "ans": "$250$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Find the time when there are $5000$ cells.",
       "sol": [
        {
         "p": "Divide first, then use a logarithm."
        },
        {
         "f": "[[plot -0.6 8 -500 7000 | fn 250*1.6^x ; 0 7.1 | guide 6.374,0 6.374,5000 | guide 0,5000 6.374,5000 | pt 6.374,5000 nw (?, 5000) | step 2 1000 | xl t (hours) | yl N (cells)]]",
         "c": "Go across from $5000$ to the curve, then down."
        },
        {
         "w": "$1.6^t = 20$",
         "r": "Divide by $250$.",
         "m": "M1"
        },
        {
         "w": "$t = \\dfrac{\\ln 20}{\\ln 1.6}$",
         "r": "Take $\\ln$ and divide.",
         "m": "M1",
         "rules": [
          [
           "Power law of logarithms",
           "$\\log a^n = n \\log a$",
           "$\\ln 1.6^t = t\\ln 1.6$"
          ]
         ],
         "y": "A logarithm counts factors, and $n$ copies of $a$ carry $n$ times as many."
        },
        {
         "w": "$t = 6.37$ hours",
         "r": "Evaluate on the calculator.",
         "m": "A1"
        },
        {
         "k": "The model gives $250(1.6)^{6.374} \\approx 5000$."
        }
       ],
       "ans": "$t = 6.37$ hours"
      }
     ],
     "marks": 4
    },
    {
     "id": "a4-p10-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Cooling",
     "stem": "A pot of water cools so that $T(t) = 24 + 66e^{-0.08t}$ degrees after $t$ minutes.\n\n[[plot 0 40 0 100 | fn 24+66*e^(-0.08x) | ha 24 | xl t | yl T | step 5 20]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the starting temperature and the room temperature.",
       "sol": [
        {
         "p": "Use time zero and the long run."
        },
        {
         "w": "$T(0) = 24 + 66 = 90$ degrees",
         "r": "Substitute $t = 0$.",
         "m": "A1",
         "rules": [
          [
           "Zero exponent",
           "$a^0 = 1$ when $a \\ne 0$",
           "$e^0 = 1$"
          ]
         ],
         "y": "$\\dfrac{a^3}{a^3}$ is $1$, and the quotient rule writes it as $a^{3-3} = a^0$."
        },
        {
         "w": "Room temperature $24$ degrees",
         "r": "The exponential term tends to $0$.",
         "m": "A1",
         "rules": [
          [
           "Exponential limits",
           "for $a > 0$: if $b > 1$, $ab^x$ tends to $\\infty$ as $x \\to \\infty$ and to $0$ as $x \\to -\\infty$; if $0 < b < 1$ the two ends swap",
           "negative exponent"
          ]
         ],
         "y": "Repeated multiplication by more than $1$ grows without bound, and by less than $1$ shrinks toward $0$."
        },
        {
         "k": "The graph starts at $90$ and flattens toward $24$."
        }
       ],
       "ans": "$90$ and $24$ degrees"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the temperature after $10$ minutes.",
       "sol": [
        {
         "p": "Put the time into the model."
        },
        {
         "w": "$T(10) = 24 + 66e^{-0.8}$",
         "r": "Substitute $t = 10$.",
         "m": "M1"
        },
        {
         "w": "$= 53.7$ degrees",
         "r": "Work it out to 3 significant figures.",
         "m": "A1",
         "rules": [
          [
           "Negative exponent",
           "$a^{-n} = \\dfrac{1}{a^n}$",
           "$e^{-0.8} = 1/e^{0.8}$"
          ]
         ],
         "y": "Each step down in exponent divides by $a$: $a^1$, then $a^0 = 1$, then $a^{-1} = \\dfrac1a$."
        },
        {
         "k": "The graph at $t = 10$ is a little above $50$."
        }
       ],
       "ans": "$53.7$ degrees"
      },
      {
       "label": "c",
       "marks": 3,
       "text": "Find when the temperature reaches $40$ degrees.",
       "sol": [
        {
         "p": "Isolate the power, then take a logarithm."
        },
        {
         "f": "[[plot 0 40 0 100 | fn 24+66*e^(-0.08x) | ha 24 | guide 0,40 17.71,40 | guide 17.71,0 17.71,40 | pt 17.71,40 ne (?, 40) | xl t | yl T | step 5 20]]",
         "c": "Go across from $40$ to the curve, then down."
        },
        {
         "w": "$66e^{-0.08t} = 16$, so $e^{-0.08t} = \\dfrac{8}{33}$",
         "r": "Subtract $24$ and divide.",
         "m": "M1"
        },
        {
         "w": "$-0.08t = \\ln \\dfrac{8}{33}$",
         "r": "Take $\\ln$ of both sides.",
         "m": "M1",
         "rules": [
          [
           "Logarithm undoes exponential",
           "$\\log_b(b^x) = x$ and $b^{\\log_b x} = x$ for $x > 0$",
           "$\\ln e^{-0.08t}$"
          ]
         ],
         "y": "The two functions are inverses, so each cancels the other."
        },
        {
         "w": "$t = 17.7$ minutes",
         "r": "Divide by $-0.08$.",
         "m": "A1"
        },
        {
         "k": "At the found time $66e^{-1.417}$ is about $16$."
        }
       ],
       "ans": "$t = 17.7$ minutes"
      }
     ],
     "marks": 7
    },
    {
     "id": "a4-p10-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Logistic growth",
     "stem": "The number of users of an app is modelled by $U(t) = \\dfrac{900}{1 + 8e^{-0.4t}}$, with $t$ in weeks.\n\n[[plot 0 20 0 1000 | fn 900/(1+8*e^(-0.4x)) | ha 900 | xl t | yl U | step 4 200]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the number of users at the start and the upper limit.",
       "sol": [
        {
         "p": "Try time zero, then very large time."
        },
        {
         "w": "$U(0) = \\dfrac{900}{9} = 100$",
         "r": "Use $e^0 = 1$.",
         "m": "A1",
         "rules": [
          [
           "Zero exponent",
           "$a^0 = 1$ when $a \\ne 0$",
           "$t = 0$"
          ]
         ],
         "y": "$\\dfrac{a^3}{a^3}$ is $1$, and the quotient rule writes it as $a^{3-3} = a^0$."
        },
        {
         "w": "Upper limit $900$",
         "r": "The exponential term in the bottom vanishes.",
         "m": "A1",
         "rules": [
          [
           "Exponential limits",
           "for $a > 0$: if $b > 1$, $ab^x$ tends to $\\infty$ as $x \\to \\infty$ and to $0$ as $x \\to -\\infty$; if $0 < b < 1$ the two ends swap",
           "negative exponent"
          ]
         ],
         "y": "Repeated multiplication by more than $1$ grows without bound, and by less than $1$ shrinks toward $0$."
        },
        {
         "k": "The curve starts at $100$ and levels off under $900$."
        }
       ],
       "ans": "$100$ at the start, limit $900$"
      },
      {
       "label": "b",
       "marks": 4,
       "text": "Find when there are $600$ users.",
       "sol": [
        {
         "p": "Isolate the exponential term before taking a logarithm."
        },
        {
         "f": "[[plot 0 20 0 1000 | fn 900/(1+8*e^(-0.4x)) | ha 900 | guide 0,600 6.931,600 | guide 6.931,0 6.931,600 | pt 6.931,600 se (?, 600) | xl t | yl U | step 4 200]]",
         "c": "Go across from $600$ to the curve, then down."
        },
        {
         "w": "$1 + 8e^{-0.4t} = 1.5$",
         "r": "Swap the value and the bottom.",
         "m": "M1",
         "rules": [
          [
           "Cross multiplication",
           "if $\\dfrac ab = \\dfrac cd$, then $ad = bc$",
           "$900 = 600(1 + 8e^{-0.4t})$"
          ]
         ],
         "y": "Multiply both sides by $bd$ and each denominator cancels."
        },
        {
         "w": "$e^{-0.4t} = \\dfrac{1}{16}$",
         "r": "Subtract $1$ and divide by $8$.",
         "m": "A1"
        },
        {
         "w": "$-0.4t = -\\ln 16$",
         "r": "Take $\\ln$.",
         "m": "M1",
         "rules": [
          [
           "Logarithm undoes exponential",
           "$\\log_b(b^x) = x$ and $b^{\\log_b x} = x$ for $x > 0$",
           "$\\ln e^{-0.4t}$"
          ]
         ],
         "y": "The two functions are inverses, so each cancels the other."
        },
        {
         "w": "$t = 6.93$ weeks",
         "r": "Divide by $-0.4$.",
         "m": "A1"
        },
        {
         "k": "Putting $t = 6.93$ back gives a denominator of $1.5$."
        }
       ],
       "ans": "$t = 6.93$ weeks"
      }
     ],
     "marks": 6
    }
   ],
   "calc": true,
   "mai": true
  }
 ],
 "set": [
  {
   "id": "a4-a-s-m1",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "Which function has an inverse that is also a function, without restricting its domain?",
   "opts": [
    {
     "t": "$y = x^2 - 6x$",
     "fb": "A parabola fails the horizontal line test.",
     "ok": false,
     "y": "Thought every polynomial has an inverse function."
    },
    {
     "t": "$y = 5$",
     "fb": "Every input gives the same output.",
     "ok": false,
     "y": "Confused passing the vertical line test with having an inverse."
    },
    {
     "t": "$y = 2x^3 - 1$",
     "fb": "Every horizontal line meets this graph once.",
     "ok": true
    },
    {
     "t": "$y = |x + 2|$",
     "fb": "A V shape gives some outputs twice.",
     "ok": false,
     "y": "Did not apply the horizontal line test to the V shape."
    }
   ],
   "sol": [
    {
     "p": "An inverse is a function only if no output is used twice."
    },
    {
     "w": "Every output of $2x^3 - 1$ is used once",
     "r": "The cubic always rises, so a horizontal line meets it once.",
     "rules": [
      [
       "Horizontal line test",
       "the inverse is a function if no horizontal line meets the graph twice",
       "applied to $y = 2x^3 - 1$"
      ]
     ],
     "y": "A horizontal line is one output. Meeting the graph twice would mean the inverse gives two answers."
    },
    {
     "f": "[[plot -3 3 -8 8 | fn 2x^3-1 | ha 3]]",
     "c": ""
    },
    {
     "w": "$|x + 2|$, $x^2 - 6x$ and $5$ each repeat an output",
     "r": "Each has two inputs with the same output."
    },
    {
     "k": "$2x^3 - 1 = y$ gives only one $x = \\sqrt[3]{(y + 1)/2}$."
    }
   ],
   "marks": 1,
   "pages": [
    1
   ],
   "calc": false
  },
  {
   "id": "a4-a-s-m2",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "If $f(x) = x^2 + 1$ and $g(x) = 3x - 4$, what is $(f \\circ g)(2)$?",
   "opts": [
    {
     "t": "$5$",
     "fb": "First $g(2) = 2$, then $f(2) = 5$.",
     "ok": true
    },
    {
     "t": "$10$",
     "fb": "A composition is not a product.",
     "ok": false,
     "y": "Multiplied $f(2)$ by $g(2)$."
    },
    {
     "t": "$11$",
     "fb": "That applies $f$ first.",
     "ok": false,
     "y": "Worked out $g(f(2))$ in place of $f(g(2))$."
    },
    {
     "t": "$7$",
     "fb": "A composition is not a sum.",
     "ok": false,
     "y": "Added $f(2)$ and $g(2)$."
    }
   ],
   "sol": [
    {
     "p": "Work from the inside function outward."
    },
    {
     "f": "[[geo auto 330 90 | part 0,0 1.6,0 1.6,1.2 0,1.2 | name 0.8,0.6 2 | arr 1.7,0.6 3.4,0.6 | name 2.55,1.25 g | poly 3.5,0 5.1,0 5.1,1.2 3.5,1.2 | name 4.3,0.6 ? | arr 5.2,0.6 6.9,0.6 | name 6.05,1.25 f | part 7,0 8.6,0 8.6,1.2 7,1.2 | name 7.8,0.6 ?]]",
     "c": "$g$ is inside, so it works first."
    },
    {
     "w": "$g(2) = 3(2) - 4 = 2$",
     "r": "Apply the inside function first.",
     "rules": [
      [
       "Composite function",
       "$(f \\circ g)(x) = f(g(x))$",
       "$x = 2$"
      ]
     ],
     "y": "The inside function runs first, and its output becomes the input of the outside one."
    },
    {
     "w": "$f(2) = 2^2 + 1 = 5$",
     "r": "Feed the result into $f$."
    },
    {
     "k": "$(f \\circ g)(x) = (3x - 4)^2 + 1$ also gives $5$ at $x = 2$."
    }
   ],
   "marks": 1,
   "pages": [
    2
   ],
   "calc": false
  },
  {
   "id": "a4-a-s-m3",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "A function $f$ has an inverse and $f(7) = -2$. Which point must be on the graph of $y = f^{-1}(x)$?",
   "opts": [
    {
     "t": "$\\left(7, -\\dfrac12\\right)$",
     "fb": "The $-1$ in $f^{-1}$ is not a power.",
     "ok": false,
     "y": "Read the inverse as a reciprocal."
    },
    {
     "t": "$(7, -2)$",
     "fb": "That point is on $f$.",
     "ok": false,
     "y": "Did not swap the coordinates."
    },
    {
     "t": "$(-7, 2)$",
     "fb": "An inverse swaps, it does not change signs.",
     "ok": false,
     "y": "Negated both coordinates."
    },
    {
     "t": "$(-2, 7)$",
     "fb": "The inverse swaps input and output.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "An inverse function undoes $f$."
    },
    {
     "f": "[[plot -4 9 -4 9 | grid | dash 1,0 | pt 7,-2 e (7, −2) | pt -2,7 n (−2, 7)]]",
     "c": "The points are mirror images in the line $y = x$."
    },
    {
     "w": "$f(7) = -2$, so $f^{-1}(-2) = 7$",
     "r": "Swap the input and output.",
     "rules": [
      [
       "Inverse points",
       "$(a, b)$ on $f$ means $(b, a)$ on $f^{-1}$",
       "the point $(7, -2)$"
      ]
     ],
     "y": "The inverse runs the function backwards, so what went in now comes out."
    },
    {
     "k": "Applying $f$ to $7$ returns $-2$ again."
    }
   ],
   "marks": 1,
   "pages": [
    3
   ],
   "calc": false
  },
  {
   "id": "a4-a-s-m4",
   "type": "mcq",
   "kind": "Definition",
   "stem": "What is the horizontal asymptote of $y = 4(0.5)^x - 3$?",
   "opts": [
    {
     "t": "$y = -3$",
     "fb": "The exponential part approaches $0$, leaving $-3$.",
     "ok": true
    },
    {
     "t": "$x = -3$",
     "fb": "A horizontal asymptote is a value of $y$.",
     "ok": false,
     "y": "Mixed up horizontal and vertical."
    },
    {
     "t": "$y = 4$",
     "fb": "$4$ stretches the graph.",
     "ok": false,
     "y": "Took the coefficient for the asymptote."
    },
    {
     "t": "$y = 0$",
     "fb": "The graph has been moved down.",
     "ok": false,
     "y": "Used the asymptote of the parent graph."
    }
   ],
   "sol": [
    {
     "p": "See what the power does for large $x$."
    },
    {
     "w": "$(0.5)^x \\to 0$ as $x \\to \\infty$",
     "r": "The exponential part dies away.",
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
     "f": "[[plot -2 5 -5 8 | fn 4*(1/2)^x-3 | ha -3]]",
     "c": ""
    },
    {
     "k": "At $x = 10$ the value is about $-2.996$."
    }
   ],
   "marks": 1,
   "pages": [
    4
   ],
   "calc": false
  },
  {
   "id": "a4-a-s-m5",
   "type": "mcq",
   "kind": "First step",
   "stem": "$3000$ dollars is invested at $5\\%$ a year, compounded continuously. Which gives its value after $6$ years?",
   "opts": [
    {
     "t": "$3000e^{0.3}$",
     "fb": "The exponent is rate times time, $0.05 \\times 6$.",
     "ok": true
    },
    {
     "t": "$3000(1.05)^6$",
     "fb": "That compounds once a year.",
     "ok": false,
     "y": "Used annual compounding."
    },
    {
     "t": "$3000e^{30}$",
     "fb": "The rate must be a decimal.",
     "ok": false,
     "y": "Used $5$ as the rate."
    },
    {
     "t": "$3000 + 6e^{0.05}$",
     "fb": "Growth multiplies the principal.",
     "ok": false,
     "y": "Added growth to the principal."
    }
   ],
   "sol": [
    {
     "p": "Continuous compounding uses the number $e$."
    },
    {
     "w": "$A = Pe^{rt} = 3000e^{0.05 \\times 6}$",
     "r": "Substitute the principal, rate and time.",
     "rules": [
      [
       "Continuous compounding",
       "$A = Pe^{rt}$",
       "$P = 3000$, $r = 0.05$, $t = 6$"
      ]
     ],
     "y": "It is what compound interest tends to as the number of periods in a year grows without limit, because $\\left(1 + \\dfrac1n\\right)^n$ tends to $e$."
    },
    {
     "k": "The value is about $4050$, a little above the annual result of $4020$."
    }
   ],
   "marks": 1,
   "pages": [
    5
   ],
   "calc": true
  },
  {
   "id": "a4-a-s-m6",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "$2500$ dollars earns $6\\%$ a year, compounded quarterly. Which gives its value after $5$ years?",
   "opts": [
    {
     "t": "$2500(1.015)^5$",
     "fb": "There are four periods every year.",
     "ok": false,
     "y": "Used years in place of quarters."
    },
    {
     "t": "$2500(1.015)^{20}$",
     "fb": "Each quarter earns $1.5\\%$, and there are $20$ quarters.",
     "ok": true
    },
    {
     "t": "$2500(1.06)^{20}$",
     "fb": "The yearly rate is shared among four quarters.",
     "ok": false,
     "y": "Did not divide the rate by $4$."
    },
    {
     "t": "$2500(1.24)^5$",
     "fb": "The rate is divided, not multiplied.",
     "ok": false,
     "y": "Multiplied the rate by $4$."
    }
   ],
   "sol": [
    {
     "p": "Change both the rate and the number of periods."
    },
    {
     "w": "$\\dfrac{0.06}{4} = 0.015$, $4 \\times 5 = 20$",
     "r": "Find the rate per period and the number of periods.",
     "rules": [
      [
       "Compound interest",
       "$A = P\\left(1 + \\dfrac{r}{n}\\right)^{nt}$",
       "$P = 2500$, $r = 0.06$, $k = 4$, $t = 5$"
      ]
     ],
     "y": "Each of the $n$ periods in a year adds the fraction $\\dfrac{r}{n}$, so the amount is multiplied by $1 + \\dfrac{r}{n}$ once in every period."
    },
    {
     "k": "The value is about $3367$, between simple interest ($3250$) and $2500(1.06)^{20}$."
    }
   ],
   "marks": 1,
   "pages": [
    6
   ],
   "calc": true
  },
  {
   "id": "a4-a-s-m7",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "What is the vertical asymptote of $y = \\log_5(2x - 8)$?",
   "opts": [
    {
     "t": "$x = 8$",
     "fb": "Solve $2x - 8 = 0$.",
     "ok": false,
     "y": "Forgot to divide by $2$."
    },
    {
     "t": "$x = -4$",
     "fb": "Solve $2x - 8 = 0$ with care.",
     "ok": false,
     "y": "Solved with the wrong sign."
    },
    {
     "t": "$x = 4$",
     "fb": "The input is zero at $x = 4$.",
     "ok": true
    },
    {
     "t": "$y = 4$",
     "fb": "A logarithm has a vertical asymptote.",
     "ok": false,
     "y": "Wrote a horizontal line."
    }
   ],
   "sol": [
    {
     "p": "The asymptote is where the input of the logarithm is zero."
    },
    {
     "w": "$2x - 8 = 0$, so $x = 4$",
     "r": "Set the input equal to zero.",
     "rules": [
      [
       "Logarithm graph",
       "$y = a\\log_b x$ has domain $x > 0$ and the vertical asymptote $x = 0$; with $b > 1$ and $a > 0$ it increases and is concave down",
       "the input is $2x - 8$"
      ]
     ],
     "y": "It is the reflection of an exponential graph in the line $y = x$."
    },
    {
     "f": "[[plot -1 12 -3 3 | fn ln(2*x-8)/ln(5) ; 4.005 12 | vd 4]]",
     "c": ""
    },
    {
     "k": "Just above $4$, at $x = 4.0001$, the value is very negative."
    }
   ],
   "marks": 1,
   "pages": [
    7
   ],
   "calc": false
  },
  {
   "id": "a4-a-s-m8",
   "type": "mcq",
   "kind": "First step",
   "stem": "Solve $\\log_4 x = \\dfrac32$.",
   "opts": [
    {
     "t": "$8$",
     "fb": "$x = 4^{3/2} = (\\sqrt4)^3 = 8$.",
     "ok": true
    },
    {
     "t": "$\\left(\\dfrac32\\right)^4$",
     "fb": "The base is $4$.",
     "ok": false,
     "y": "Swapped the base and the exponent."
    },
    {
     "t": "$\\dfrac{3}{8}$",
     "fb": "Rewrite the statement as a power.",
     "ok": false,
     "y": "Divided the exponent by the base."
    },
    {
     "t": "$6$",
     "fb": "A logarithm is an exponent.",
     "ok": false,
     "y": "Multiplied $4$ by $\\tfrac32$."
    }
   ],
   "sol": [
    {
     "p": "Turn the logarithm statement into a power."
    },
    {
     "w": "$x = 4^{3/2}$",
     "r": "Write as a power.",
     "rules": [
      [
       "Meaning of a logarithm",
       "$\\log_b c = a$ exactly when $b^a = c$, with $b > 0$, $b \\ne 1$, $c > 0$",
       "$b = 4$, $a = \\tfrac32$"
      ]
     ],
     "y": "A logarithm is the exponent that the base needs to make $c$."
    },
    {
     "w": "$= 2^3 = 8$",
     "r": "Take the square root, then cube."
    },
    {
     "k": "$4^{3/2} = 8$, so $\\log_4 8 = \\tfrac32$."
    }
   ],
   "marks": 1,
   "pages": [
    8
   ],
   "calc": false
  },
  {
   "id": "a4-a-s-m9",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "Which is equal to $\\log_5 12$?",
   "opts": [
    {
     "t": "$(\\ln 12)(\\ln 5)$",
     "fb": "Change of base divides.",
     "ok": false,
     "y": "Multiplied the two logarithms."
    },
    {
     "t": "$\\dfrac{\\ln 12}{\\ln 5}$",
     "fb": "The argument goes on top and the old base underneath.",
     "ok": true
    },
    {
     "t": "$\\dfrac{\\ln 5}{\\ln 12}$",
     "fb": "The base goes underneath.",
     "ok": false,
     "y": "Turned the fraction upside down."
    },
    {
     "t": "$\\ln \\dfrac{12}{5}$",
     "fb": "A quotient of logarithms is not the logarithm of a quotient.",
     "ok": false,
     "y": "Used the quotient law in place of change of base."
    }
   ],
   "sol": [
    {
     "p": "Change to a base the calculator has."
    },
    {
     "w": "$\\log_5 12 = \\dfrac{\\ln 12}{\\ln 5}$",
     "r": "Divide the logarithm of the argument by that of the base.",
     "rules": [
      [
       "Change of base",
       "$\\log_b x = \\dfrac{\\log_a x}{\\log_a b}$",
       "$a = 12$, $b = 5$"
      ]
     ],
     "y": "If $b^u = x$, taking logarithms to base $a$ gives $u\\log_a b = \\log_a x$."
    },
    {
     "k": "Both sides are about $1.544$."
    }
   ],
   "marks": 1,
   "pages": [
    9
   ],
   "calc": true
  },
  {
   "id": "a4-a-s-m10",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "A population is modelled by $P(t) = 800(0.85)^t$, with $t$ in years. What does $0.85$ mean?",
   "opts": [
    {
     "t": "The population falls by $85\\%$ each year",
     "fb": "$0.85$ is the part that remains.",
     "ok": false,
     "y": "Took the factor as the rate of decrease."
    },
    {
     "t": "The population starts at $0.85$",
     "fb": "The start is $P(0)$.",
     "ok": false,
     "y": "Mixed up the start and the factor."
    },
    {
     "t": "The population falls by $0.85$ each year",
     "fb": "An exponential model multiplies.",
     "ok": false,
     "y": "Read it as a linear change."
    },
    {
     "t": "The population falls by $15\\%$ each year",
     "fb": "Each year $85\\%$ remains.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "The base is the factor the population is multiplied by each year."
    },
    {
     "w": "$0.85 = 1 - 0.15$",
     "r": "Compare the base with $1$.",
     "rules": [
      [
       "Exponential decay",
       "$y = a(1 - r)^t$, where $r$ is the rate as a decimal",
       "$b = 0.85$"
      ]
     ],
     "y": "Losing the fraction $r$ leaves $1 - r$ of the amount after each period."
    },
    {
     "f": "[[plot 0 10 0 900 | fn 800*0.85^x | xl t | yl P | step 2 200]]",
     "c": ""
    },
    {
     "k": "$P(1) = 680$, which is $120$ fewer, and $120$ is $15\\%$ of $800$."
    }
   ],
   "marks": 1,
   "pages": [
    10
   ],
   "calc": true
  },
  {
   "id": "a4-a-s-f1",
   "type": "frq",
   "level": "On-level",
   "title": "One-to-one or not",
   "stem": "Let $f(x) = x^3 - 4x$ and $g(x) = (x + 1)^2$.\n\n[[plot -3 3 -5 5 | fn x^3-4x]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "The graph shows $y = f(x)$. State, with a reason, whether $f$ is a function.",
     "sol": [
      {
       "p": "Check how many outputs each input has."
      },
      {
       "w": "Each vertical line meets the graph once",
       "r": "Apply the test to the graph.",
       "m": "M1",
       "rules": [
        [
         "Vertical line test",
         "a graph is a function if no vertical line meets it twice",
         "any line $x = a$"
        ]
       ],
       "y": "A vertical line is one input. Meeting the graph twice would mean two outputs for that input."
      },
      {
       "w": "$f$ is a function",
       "r": "State the conclusion.",
       "m": "A1"
      },
      {
       "k": "The rule $x^3 - 4x$ gives one value for each $x$."
      }
     ],
     "ans": "Yes, $f$ is a function"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Show that $f$ does not have an inverse function.",
     "sol": [
      {
       "p": "Look for one output that comes from more than one input."
      },
      {
       "w": "$f(-2) = f(0) = f(2) = 0$",
       "r": "Find inputs with the same output.",
       "m": "M1",
       "rules": [
        [
         "Horizontal line test",
         "the inverse is a function if no horizontal line meets the graph twice",
         "the line $y = 0$"
        ]
       ],
       "y": "A horizontal line is one output. Meeting the graph twice would mean the inverse gives two answers."
      },
      {
       "w": "$f$ is not one-to-one, so it has no inverse function",
       "r": "Three inputs share an output.",
       "m": "A1"
      },
      {
       "k": "The graph crosses the $x$-axis three times."
      }
     ],
     "ans": "$y = 0$ is reached three times, so $f$ has no inverse function"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "The domain of $g$ is $x \\le k$. Find the greatest value of $k$ for which $g$ has an inverse function.",
     "sol": [
      {
       "p": "A parabola is one-to-one on either side of its turning point."
      },
      {
       "w": "Vertex of $g$ at $x = -1$",
       "r": "Read the turning point from the bracket.",
       "m": "M1",
       "rules": [
        [
         "Vertex form",
         "$y = a(x - h)^2 + k$, with vertex $(h, k)$",
         "$g(x) = (x + 1)^2$"
        ]
       ],
       "y": "$(x - h)^2$ is never negative and is $0$ only at $x = h$, so the turning point is there."
      },
      {
       "w": "$k = -1$",
       "r": "The left branch ends at the vertex.",
       "m": "A1"
      },
      {
       "f": "[[plot -5 3 -1 9 | fn (x+1)^2 ; -5 -1 | fd (x+1)^2 ; -1 3 | pt -1,0 n (−1, 0)]]",
       "c": ""
      },
      {
       "k": "To the right of $-1$ the outputs repeat those on the left."
      }
     ],
     "ans": "$k = -1$"
    }
   ],
   "marks": 6,
   "pages": [
    1
   ],
   "calc": false
  },
  {
   "id": "a4-a-s-f2",
   "type": "frq",
   "level": "On-level",
   "title": "Two orders",
   "stem": "Let $f(x) = 2x - 3$ and $g(x) = x^2 + 4$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find and simplify $(f \\circ g)(x)$ and $(g \\circ f)(x)$.",
     "sol": [
      {
       "p": "Put the whole of the inside function where $x$ was."
      },
      {
       "w": "$(f \\circ g)(x) = 2(x^2 + 4) - 3 = 2x^2 + 5$",
       "r": "Substitute $g(x)$ into $f$.",
       "m": "A1",
       "rules": [
        [
         "Composite function",
         "$(f \\circ g)(x) = f(g(x))$",
         "inside $g(x)$"
        ]
       ],
       "y": "The inside function runs first, and its output becomes the input of the outside one."
      },
      {
       "w": "$(g \\circ f)(x) = (2x - 3)^2 + 4 = 4x^2 - 12x + 13$",
       "r": "Substitute $f(x)$ into $g$.",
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
       "k": "At $x = 1$: $f(g(1)) = f(5) = 7$ and $g(f(1)) = g(-1) = 5$."
      }
     ],
     "ans": "$2x^2 + 5$ and $4x^2 - 12x + 13$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Solve $(f \\circ g)(x) = 23$.",
     "sol": [
      {
       "p": "Set the composition from part (a) equal to the number."
      },
      {
       "w": "$2x^2 + 5 = 23$",
       "r": "Use the expression for $f(g(x))$.",
       "m": "M1"
      },
      {
       "w": "$x^2 = 9$",
       "r": "Isolate $x^2$.",
       "m": "A1"
      },
      {
       "w": "$x = \\pm 3$",
       "r": "Take both square roots.",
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
       "k": "Both roots send $g$ to $13$, and $f$ then gives $23$."
      }
     ],
     "ans": "$x = \\pm 3$"
    }
   ],
   "marks": 5,
   "pages": [
    2
   ],
   "calc": false
  },
  {
   "id": "a4-a-s-f3",
   "type": "frq",
   "level": "On-level",
   "title": "Undo a fraction",
   "stem": "Let $h(x) = \\dfrac{3x + 1}{x - 2}$ for $x \\neq 2$.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find $h^{-1}(x)$.",
     "sol": [
      {
       "p": "Swap the letters, then gather the terms with $y$ on one side."
      },
      {
       "w": "$x = \\dfrac{3y + 1}{y - 2}$, so $xy - 2x = 3y + 1$",
       "r": "Swap $x$ and $y$ and clear the fraction.",
       "m": "M1",
       "rules": [
        [
         "Finding an inverse",
         "write $y = f(x)$, swap $x$ and $y$, then solve for $y$",
         "$y = h(x)$"
        ]
       ],
       "y": "The swap says that input and output have changed places, and solving for $y$ gives the rule for the new output."
      },
      {
       "w": "$y(x - 3) = 2x + 1$",
       "r": "Collect and factor out $y$.",
       "m": "M1",
       "rules": [
        [
         "Greatest common factor",
         "the greatest number, with the lowest power of each variable, that divides every term",
         "the factor $y$"
        ]
       ],
       "y": "A higher power would not fit into the term that has the lowest one."
      },
      {
       "w": "$h^{-1}(x) = \\dfrac{2x + 1}{x - 3}$",
       "r": "Divide by $x - 3$.",
       "m": "A1"
      },
      {
       "k": "Sending $3$ through $h$ and then through the inverse returns $3$."
      }
     ],
     "ans": "$h^{-1}(x) = \\dfrac{2x + 1}{x - 3}$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Write down the domain and range of $h^{-1}$.",
     "sol": [
      {
       "p": "The domain and range of a function swap places for its inverse."
      },
      {
       "w": "Domain $x \\neq 3$",
       "r": "The denominator of $h^{-1}$ cannot be $0$.",
       "m": "A1",
       "rules": [
        [
         "Excluded values",
         "a denominator can never be $0$",
         "$x - 3 \\neq 0$"
        ]
       ],
       "y": "Division by $0$ has no value, because no number times $0$ gives back a number such as $5$."
      },
      {
       "w": "Range $y \\neq 2$",
       "r": "This is the value excluded from the domain of $h$.",
       "m": "A1",
       "rules": [
        [
         "Inverse domain and range",
         "the domain of $f^{-1}$ is the range of $f$, and the range of $f^{-1}$ is the domain of $f$",
         "domain of $h$ is $x \\neq 2$"
        ]
       ],
       "y": "The inverse runs backwards, so the old outputs are the new inputs."
      },
      {
       "f": "[[plot -4 10 -6 10 | fn (3x+1)/(x-2) | va 2 | ha 3]]",
       "c": "The asymptotes of h swap for the inverse."
      },
      {
       "k": "$\\dfrac{2x + 1}{x - 3} = 2$ would need $1 = -6$."
      }
     ],
     "ans": "Domain $x \\neq 3$, range $y \\neq 2$"
    }
   ],
   "marks": 5,
   "pages": [
    3
   ],
   "calc": false
  },
  {
   "id": "a4-a-s-f4",
   "type": "frq",
   "level": "On-level",
   "title": "Read the constants",
   "stem": "The graph shows $y = a \\cdot 2^x + c$. It passes through $(0, 5)$ and has the asymptote $y = 2$.\n\n[[plot -5 4 -1 28 | fn 3*2^x+2 | ha 2 | pt 0,5 nw (0, 5) | step 1 4]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write down $c$ and find $a$.",
     "sol": [
      {
       "p": "The asymptote gives the shift, and the point gives the stretch."
      },
      {
       "w": "$c = 2$",
       "r": "The asymptote of $a \\cdot 2^x + c$ is $y = c$.",
       "m": "A1",
       "rules": [
        [
         "Exponential asymptote",
         "$y = ab^x + k$ has the horizontal asymptote $y = k$",
         "$y = 2$"
        ]
       ],
       "y": "The power $b^x$ gets as close to $0$ as you like but never reaches it, so $y$ gets close to $k$."
      },
      {
       "w": "$5 = a \\cdot 2^0 + 2$, so $a = 3$",
       "r": "Substitute $(0, 5)$.",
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
       "k": "At the start the formula gives $5$, the given point."
      }
     ],
     "ans": "$a = 3$, $c = 2$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find $x$ when $y = 26$.",
     "sol": [
      {
       "p": "Isolate the power, then match bases."
      },
      {
       "f": "[[plot -5 4 -1 28 | fn 3*2^x+2 | ha 2 | guide 0,26 3,26 | guide 3,0 3,26 | pt 3,26 nw (?, 26) | step 1 4]]",
       "c": "Go across from $26$ to the curve, then down."
      },
      {
       "w": "$3 \\cdot 2^x + 2 = 26$, so $2^x = 8$",
       "r": "Subtract $2$ and divide by $3$.",
       "m": "M1"
      },
      {
       "w": "$x = 3$",
       "r": "Write $8 = 2^3$.",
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
       "k": "Three doublings of the stretched power give $26$."
      }
     ],
     "ans": "$x = 3$"
    }
   ],
   "marks": 4,
   "pages": [
    4
   ],
   "calc": false
  },
  {
   "id": "a4-a-s-f5",
   "type": "frq",
   "level": "On-level",
   "title": "Growth at every instant",
   "stem": "$5000$ dollars is invested at $3.6\\%$ a year, compounded continuously.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the value after $4$ years, to the nearest cent.",
     "sol": [
      {
       "p": "Use the continuous formula with the rate as a decimal."
      },
      {
       "w": "$A = 5000e^{0.036 \\times 4}$",
       "r": "Substitute $P$, $r$ and $t$.",
       "m": "M1",
       "rules": [
        [
         "Continuous compounding",
         "$A = Pe^{rt}$",
         "$P = 5000$, $r = 0.036$, $t = 4$"
        ]
       ],
       "y": "It is what compound interest tends to as the number of periods in a year grows without limit, because $\\left(1 + \\dfrac1n\\right)^n$ tends to $e$."
      },
      {
       "w": "$A = 5774.42$",
       "r": "Evaluate on the calculator.",
       "m": "A1"
      },
      {
       "k": "Simple interest would give $5720$, a little less."
      }
     ],
     "ans": "$5774.42$ dollars"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Find how long it takes to reach $6500$ dollars.",
     "sol": [
      {
       "p": "The unknown is in the exponent, so take a natural logarithm."
      },
      {
       "f": "[[plot -0.8 11 -500 8000 | fn 5000*e^(0.036*x) ; 0 11 | guide 7.288,0 7.288,6500 | guide 0,6500 7.288,6500 | pt 7.288,6500 nw (?, 6500) | step 2 1000 | xl years t | yl value (dollars)]]",
       "c": ""
      },
      {
       "w": "$5000e^{0.036t} = 6500$, so $e^{0.036t} = 1.3$",
       "r": "Set up and isolate the power.",
       "m": "M1"
      },
      {
       "w": "$0.036t = \\ln 1.3$",
       "r": "Take $\\ln$ of both sides.",
       "m": "M1",
       "rules": [
        [
         "Logarithm undoes exponential",
         "$\\log_b(b^x) = x$ and $b^{\\log_b x} = x$ for $x > 0$",
         "$\\ln e^{0.036t} = 0.036t$"
        ]
       ],
       "y": "The two functions are inverses, so each cancels the other."
      },
      {
       "w": "$t = 7.29$ years",
       "r": "Divide and round at the end.",
       "m": "A1"
      },
      {
       "k": "Using the found time, the balance comes out near $6500$."
      }
     ],
     "ans": "$t = 7.29$ years"
    }
   ],
   "marks": 5,
   "pages": [
    5
   ],
   "calc": true
  },
  {
   "id": "a4-a-s-f6",
   "type": "frq",
   "level": "On-level",
   "title": "Monthly interest",
   "stem": "$8000$ dollars is put in an account paying $5.4\\%$ a year, compounded monthly.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the value after $3$ years, to the nearest cent.",
     "sol": [
      {
       "p": "Share the rate among twelve months and count the months."
      },
      {
       "w": "$A = 8000\\left(1 + \\dfrac{0.054}{12}\\right)^{36}$",
       "r": "Substitute into the formula.",
       "m": "M1",
       "rules": [
        [
         "Compound interest",
         "$A = P\\left(1 + \\dfrac{r}{n}\\right)^{nt}$",
         "$k = 12$, $t = 3$"
        ]
       ],
       "y": "Each of the $n$ periods in a year adds the fraction $\\dfrac{r}{n}$, so the amount is multiplied by $1 + \\dfrac{r}{n}$ once in every period."
      },
      {
       "w": "$A = 9403.46$",
       "r": "Work out the value and round to cents.",
       "m": "A1"
      },
      {
       "k": "Annual compounding gives $8000(1.054)^3 \\approx 9367$, a little less."
      }
     ],
     "ans": "$9403.46$ dollars"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Find the number of years it takes for the money to double.",
     "sol": [
      {
       "p": "Set the value to twice the start and use a logarithm."
      },
      {
       "w": "$8000(1.0045)^{12t} = 16000$, so $1.0045^{12t} = 2$",
       "r": "Divide by $8000$.",
       "m": "M1"
      },
      {
       "w": "$12t \\ln 1.0045 = \\ln 2$",
       "r": "Take $\\ln$ and bring the power down.",
       "m": "M1",
       "rules": [
        [
         "Power law of logarithms",
         "$\\log a^n = n \\log a$",
         "exponent $12t$"
        ]
       ],
       "y": "A logarithm counts factors, and $n$ copies of $a$ carry $n$ times as many."
      },
      {
       "w": "$t = 12.9$ years",
       "r": "Solve for $t$.",
       "m": "A1"
      },
      {
       "k": "After $12.9$ years of months the balance is about twice $8000$."
      }
     ],
     "ans": "$t = 12.9$ years"
    }
   ],
   "marks": 5,
   "pages": [
    6
   ],
   "calc": true
  },
  {
   "id": "a4-a-s-f7",
   "type": "frq",
   "level": "On-level",
   "title": "A shifted logarithm",
   "stem": "Let $f(x) = \\log_3(x + 9)$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write down the domain of $f$ and the equation of its asymptote.",
     "sol": [
      {
       "p": "The input of the logarithm must be positive."
      },
      {
       "w": "$x > -9$",
       "r": "Require $x + 9 > 0$.",
       "m": "A1",
       "rules": [
        [
         "Positive argument",
         "$\\log_b X$ is defined only when $X > 0$",
         "$X = x + 9$"
        ]
       ],
       "y": "No power of a positive base is zero or negative."
      },
      {
       "w": "$x = -9$",
       "r": "The asymptote is at the edge of the domain.",
       "m": "A1",
       "rules": [
        [
         "Logarithm graph",
         "$y = a\\log_b x$ has domain $x > 0$ and the vertical asymptote $x = 0$; with $b > 1$ and $a > 0$ it increases and is concave down",
         "moved $9$ left"
        ]
       ],
       "y": "It is the reflection of an exponential graph in the line $y = x$."
      },
      {
       "k": "At $x = -8.999$ the value is very negative."
      }
     ],
     "ans": "Domain $x > -9$, asymptote $x = -9$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find both intercepts.",
     "sol": [
      {
       "p": "Set one variable to zero at a time."
      },
      {
       "w": "$f(0) = \\log_3 9 = 2$, giving $(0, 2)$",
       "r": "Find the $y$-intercept.",
       "m": "A1",
       "rules": [
        [
         "Meaning of a logarithm",
         "$\\log_b c = a$ exactly when $b^a = c$, with $b > 0$, $b \\ne 1$, $c > 0$",
         "$3^2 = 9$"
        ]
       ],
       "y": "A logarithm is the exponent that the base needs to make $c$."
      },
      {
       "w": "$x + 9 = 3^0 = 1$, giving $(-8, 0)$",
       "r": "Set $f(x) = 0$.",
       "m": "A1",
       "rules": [
        [
         "Logarithm undoes exponential",
         "$\\log_b(b^x) = x$ and $b^{\\log_b x} = x$ for $x > 0$",
         "$\\log_3 1 = 0$"
        ]
       ],
       "y": "The two functions are inverses, so each cancels the other."
      },
      {
       "f": "[[plot -10 4 -4 4 | fn ln(x+9)/ln(3) | vd -9 | pt 0,2 nw (0, 2) | pt -8,0 se (−8, 0)]]",
       "c": ""
      },
      {
       "k": "On the axis the input is $1$, whose logarithm is zero."
      }
     ],
     "ans": "$(0, 2)$ and $(-8, 0)$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Find $f^{-1}(x)$.",
     "sol": [
      {
       "p": "Swap the letters and undo the logarithm with a power."
      },
      {
       "w": "$x = \\log_3(y + 9)$, so $3^x = y + 9$",
       "r": "Swap and rewrite as a power.",
       "m": "M1",
       "rules": [
        [
         "Meaning of a logarithm",
         "$\\log_b c = a$ exactly when $b^a = c$, with $b > 0$, $b \\ne 1$, $c > 0$",
         "$b = 3$"
        ]
       ],
       "y": "A logarithm is the exponent that the base needs to make $c$."
      },
      {
       "w": "$f^{-1}(x) = 3^x - 9$",
       "r": "Subtract $9$.",
       "m": "A1"
      },
      {
       "k": "$(2, 0)$ is on $f^{-1}$ because $(0, 2)$ is on $f$."
      }
     ],
     "ans": "$f^{-1}(x) = 3^x - 9$"
    }
   ],
   "marks": 6,
   "pages": [
    7
   ],
   "calc": false
  },
  {
   "id": "a4-a-s-f8",
   "type": "frq",
   "level": "On-level",
   "title": "Two equations",
   "stem": "Solve each equation.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "$3^{x + 2} = 27^{x - 2}$",
     "sol": [
      {
       "p": "Write both sides with the same base."
      },
      {
       "w": "$3^{x + 2} = 3^{3(x - 2)}$",
       "r": "Write $27 = 3^3$.",
       "m": "M1",
       "rules": [
        [
         "Power of a power",
         "$(a^m)^n = a^{mn}$",
         "$(3^3)^{x - 2}$"
        ]
       ],
       "y": "$(x^2)^3$ is three copies of $x^2$, so there are $2 \\times 3 = 6$ factors of $x$."
      },
      {
       "w": "$x + 2 = 3x - 6$",
       "r": "Equate the exponents.",
       "m": "M1",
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
       "w": "$x = 4$",
       "r": "Gather the $x$ terms and halve.",
       "m": "A1"
      },
      {
       "k": "Both sides equal $729$ when $x = 4$."
      }
     ],
     "ans": "$x = 4$"
    },
    {
     "label": "b",
     "marks": 4,
     "text": "$\\log_2 x + \\log_2(x - 6) = 4$",
     "sol": [
      {
       "p": "Combine into one logarithm, then check the domain."
      },
      {
       "w": "$\\log_2(x^2 - 6x) = 4$",
       "r": "Combine the logarithms.",
       "m": "M1",
       "rules": [
        [
         "Product law of logarithms",
         "$\\log_b(xy) = \\log_b x + \\log_b y$",
         "inputs $x$ and $x - 6$"
        ]
       ],
       "y": "Multiplying two powers of $b$ adds their exponents, and a logarithm is an exponent."
      },
      {
       "w": "$x^2 - 6x = 16$, so $(x - 8)(x + 2) = 0$",
       "r": "Write as a power and factor.",
       "m": "A1",
       "rules": [
        [
         "Meaning of a logarithm",
         "$\\log_b c = a$ exactly when $b^a = c$, with $b > 0$, $b \\ne 1$, $c > 0$",
         "$2^4 = 16$"
        ]
       ],
       "y": "A logarithm is the exponent that the base needs to make $c$."
      },
      {
       "w": "$x = 8$ or $x = -2$",
       "r": "Set each factor equal to zero.",
       "m": "A1"
      },
      {
       "w": "$x = 8$ only",
       "r": "$-2$ makes both logarithms undefined.",
       "m": "R1",
       "rules": [
        [
         "Positive argument",
         "$\\log_b X$ is defined only when $X > 0$",
         "$x > 6$"
        ]
       ],
       "y": "No power of a positive base is zero or negative."
      },
      {
       "k": "Evaluating each term, $3$ and $1$ total $4$."
      }
     ],
     "ans": "$x = 8$"
    }
   ],
   "marks": 7,
   "pages": [
    8
   ],
   "calc": false
  },
  {
   "id": "a4-a-s-f9",
   "type": "frq",
   "level": "On-level",
   "title": "Change the base",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Solve $\\log_3 x + \\log_9 x = 6$.",
     "sol": [
      {
       "p": "Write both logarithms in base $3$."
      },
      {
       "w": "$\\log_9 x = \\dfrac{\\log_3 x}{\\log_3 9} = \\dfrac12 \\log_3 x$",
       "r": "Change the base.",
       "m": "M1",
       "rules": [
        [
         "Change of base",
         "$\\log_b x = \\dfrac{\\log_a x}{\\log_a b}$",
         "new base $3$"
        ]
       ],
       "y": "If $b^u = x$, taking logarithms to base $a$ gives $u\\log_a b = \\log_a x$."
      },
      {
       "w": "$\\dfrac32 \\log_3 x = 6$, so $\\log_3 x = 4$",
       "r": "Add and solve for the logarithm.",
       "m": "A1"
      },
      {
       "w": "$x = 81$",
       "r": "Write as a power.",
       "m": "A1",
       "rules": [
        [
         "Meaning of a logarithm",
         "$\\log_b c = a$ exactly when $b^a = c$, with $b > 0$, $b \\ne 1$, $c > 0$",
         "$3^4$"
        ]
       ],
       "y": "A logarithm is the exponent that the base needs to make $c$."
      },
      {
       "k": "The two bases give $4$ and $2$, which sum to $6$."
      }
     ],
     "ans": "$x = 81$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Solve $5^x = 2^{x + 3}$, giving your answer to 3 significant figures.",
     "sol": [
      {
       "p": "The bases differ, so take logarithms of both sides."
      },
      {
       "w": "$x \\ln 5 = (x + 3)\\ln 2$",
       "r": "Take $\\ln$ and bring the powers down.",
       "m": "M1",
       "rules": [
        [
         "Power law of logarithms",
         "$\\log a^n = n \\log a$",
         "on each side"
        ]
       ],
       "y": "A logarithm counts factors, and $n$ copies of $a$ carry $n$ times as many."
      },
      {
       "w": "$x(\\ln 5 - \\ln 2) = 3\\ln 2$",
       "r": "Collect the $x$ terms.",
       "m": "M1"
      },
      {
       "w": "$x = 2.27$",
       "r": "Divide and evaluate.",
       "m": "A1"
      },
      {
       "k": "Both powers evaluate to about $38.6$."
      }
     ],
     "ans": "$x = 2.27$"
    }
   ],
   "marks": 6,
   "pages": [
    9
   ],
   "calc": true
  },
  {
   "id": "a4-a-s-f10",
   "type": "frq",
   "level": "On-level",
   "title": "Medicine in the body",
   "stem": "The amount of a medicine in the body $t$ hours after a dose is $A(t) = 240(0.82)^t$ mg.\n\n[[plot 0 12 0 260 | fn 240*0.82^x | xl t | yl A | step 2 40]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "State the size of the dose and the percentage lost each hour.",
     "sol": [
      {
       "p": "Read the start value and the factor."
      },
      {
       "w": "$A(0) = 240$ mg",
       "r": "Substitute $t = 0$.",
       "m": "A1"
      },
      {
       "w": "$1 - 0.82 = 0.18$, so $18\\%$ is lost each hour",
       "r": "Compare the factor with $1$.",
       "m": "A1",
       "rules": [
        [
         "Exponential decay",
         "$y = a(1 - r)^t$, where $r$ is the rate as a decimal",
         "$b = 0.82$"
        ]
       ],
       "y": "Losing the fraction $r$ leaves $1 - r$ of the amount after each period."
      },
      {
       "k": "One hour removes $43.2$ mg, which is $18\\%$ of the dose."
      }
     ],
     "ans": "$240$ mg, $18\\%$ per hour"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the amount after $5$ hours.",
     "sol": [
      {
       "p": "Substitute the time into the model."
      },
      {
       "w": "$A(5) = 240(0.82)^5$",
       "r": "Put $t = 5$ into the model.",
       "m": "M1"
      },
      {
       "w": "$= 89.0$ mg",
       "r": "Work it out to 3 significant figures.",
       "m": "A1",
       "rules": [
        [
         "Exponential function",
         "$y = ab^x$, where $a$ is the value at $x = 0$ and $b$ is the multiplier",
         "$t = 5$"
        ]
       ],
       "y": "Each step of $1$ in $x$ multiplies $y$ by $b$ once more, and $b^0 = 1$ leaves $a$ at the start."
      },
      {
       "k": "The graph at $t = 5$ is just under $90$."
      }
     ],
     "ans": "$89.0$ mg"
    },
    {
     "label": "c",
     "marks": 3,
     "text": "Find when the amount first falls below $50$ mg.",
     "sol": [
      {
       "p": "The unknown is in the exponent, so use logarithms."
      },
      {
       "f": "[[plot 0 12 0 260 | fn 240*0.82^x | guide 0,50 7.904,50 | guide 7.904,0 7.904,50 | pt 7.904,50 ne (?, 50) | xl t | yl A | step 2 40]]",
       "c": "After this time the curve is below $50$."
      },
      {
       "w": "$240(0.82)^t = 50$, so $0.82^t = \\dfrac{5}{24}$",
       "r": "Set up and isolate the power.",
       "m": "M1"
      },
      {
       "w": "$t = \\dfrac{\\ln(5/24)}{\\ln 0.82}$",
       "r": "Take $\\ln$ of both sides.",
       "m": "M1",
       "rules": [
        [
         "Power law of logarithms",
         "$\\log a^n = n \\log a$",
         "exponent $t$"
        ]
       ],
       "y": "A logarithm counts factors, and $n$ copies of $a$ carry $n$ times as many."
      },
      {
       "w": "$t = 7.90$ hours",
       "r": "Work out the quotient of the logarithms.",
       "m": "A1"
      },
      {
       "k": "The amount at hour $7$ is still above $50$, and at hour $8$ it is below."
      }
     ],
     "ans": "After $7.90$ hours"
    }
   ],
   "marks": 7,
   "pages": [
    10
   ],
   "calc": true
  },
  {
   "id": "a4-a-s-f11",
   "type": "frq",
   "level": "Multistage",
   "title": "An exponential function and its inverse",
   "stem": "Let $f(x) = e^{x/2} - 3$ for all real $x$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write down the range of $f$ and the equation of its asymptote.",
     "sol": [
      {
       "p": "The power is always positive."
      },
      {
       "w": "$e^{x/2} > 0$, so $f(x) > -3$",
       "r": "Bound the output.",
       "m": "A1",
       "rules": [
        [
         "Exponential function",
         "$y = ab^x$, where $a$ is the value at $x = 0$ and $b$ is the multiplier",
         "base $e$"
        ]
       ],
       "y": "Each step of $1$ in $x$ multiplies $y$ by $b$ once more, and $b^0 = 1$ leaves $a$ at the start."
      },
      {
       "w": "Asymptote $y = -3$",
       "r": "The power tends to $0$ on the left.",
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
       "k": "Far to the left the height is practically $-3$."
      }
     ],
     "ans": "$f(x) > -3$, asymptote $y = -3$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Find $f^{-1}(x)$ and state its domain.",
     "sol": [
      {
       "p": "Swap the letters and use a natural logarithm to free the exponent."
      },
      {
       "w": "$x = e^{y/2} - 3$, so $e^{y/2} = x + 3$",
       "r": "Swap and isolate the power.",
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
       "w": "$f^{-1}(x) = 2\\ln(x + 3)$",
       "r": "Take $\\ln$ and multiply by $2$.",
       "m": "A1",
       "rules": [
        [
         "Logarithm undoes exponential",
         "$\\log_b(b^x) = x$ and $b^{\\log_b x} = x$ for $x > 0$",
         "$\\ln e^{y/2} = \\tfrac y2$"
        ]
       ],
       "y": "The two functions are inverses, so each cancels the other."
      },
      {
       "w": "Domain $x > -3$",
       "r": "This is the range of $f$.",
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
       "k": "The pair $(0, -2)$ on one graph appears swapped on the other."
      }
     ],
     "ans": "$f^{-1}(x) = 2\\ln(x + 3)$, $x > -3$"
    },
    {
     "label": "c",
     "marks": 3,
     "text": "Find the exact $x$-intercept and $y$-intercept of $y = f(x)$, and sketch $f$ and $f^{-1}$ on one diagram.",
     "sol": [
      {
       "p": "Find where $f$ is zero, then reflect in $y = x$."
      },
      {
       "w": "$f(0) = -2$",
       "r": "The $y$-intercept.",
       "m": "A1"
      },
      {
       "w": "$e^{x/2} = 3$, so $x = 2\\ln 3$",
       "r": "The $x$-intercept.",
       "m": "A1",
       "rules": [
        [
         "Logarithm undoes exponential",
         "$\\log_b(b^x) = x$ and $b^{\\log_b x} = x$ for $x > 0$",
         "$\\tfrac x2 = \\ln 3$"
        ]
       ],
       "y": "The two functions are inverses, so each cancels the other."
      },
      {
       "w": "[[plot -5 6 -5 6 | fn e^(x/2)-3 | fn 2ln(x+3) | fd x | ha -3 | vd -3 | pt 0,-2 se (0, −2) | pt -2,0 nw (−2, 0)]]",
       "r": "The two graphs mirror each other in y = x.",
       "m": "A1",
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
       "k": "The $x$-intercept $2\\ln 3 \\approx 2.20$ matches the $y$-intercept of $f^{-1}$."
      }
     ],
     "ans": "$(2\\ln 3, 0)$ and $(0, -2)$"
    }
   ],
   "marks": 8,
   "pages": [
    3,
    4,
    7
   ],
   "calc": false
  },
  {
   "id": "a4-a-s-f12",
   "type": "frq",
   "level": "Multistage",
   "title": "A logarithm inside and outside",
   "stem": "Let $f(x) = \\log_2 x$ and $g(x) = x^2 - 2x$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find $(f \\circ g)(x)$ and its domain.",
     "sol": [
      {
       "p": "The inside output must be positive for the logarithm."
      },
      {
       "w": "$(f \\circ g)(x) = \\log_2(x^2 - 2x)$",
       "r": "Substitute $g$ into $f$.",
       "m": "A1",
       "rules": [
        [
         "Composite function",
         "$(f \\circ g)(x) = f(g(x))$",
         "inside $g$"
        ]
       ],
       "y": "The inside function runs first, and its output becomes the input of the outside one."
      },
      {
       "w": "$x(x - 2) > 0$, so $x < 0$ or $x > 2$",
       "r": "Solve the condition.",
       "m": "A1",
       "rules": [
        [
         "Positive argument",
         "$\\log_b X$ is defined only when $X > 0$",
         "$x^2 - 2x > 0$"
        ]
       ],
       "y": "No power of a positive base is zero or negative."
      },
      {
       "f": "[[plot -3 5 -2 8 | fn x^2-2x | @ 0,0 2,0]]",
       "c": "g is positive outside the roots."
      },
      {
       "k": "$x = 1$ gives $g(1) = -1$, so it is excluded."
      }
     ],
     "ans": "$\\log_2(x^2 - 2x)$, domain $x < 0$ or $x > 2$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Solve $(f \\circ g)(x) = 3$.",
     "sol": [
      {
       "p": "Undo the logarithm, then solve the quadratic."
      },
      {
       "w": "$x^2 - 2x = 2^3 = 8$",
       "r": "Write as a power.",
       "m": "M1",
       "rules": [
        [
         "Meaning of a logarithm",
         "$\\log_b c = a$ exactly when $b^a = c$, with $b > 0$, $b \\ne 1$, $c > 0$",
         "$a = 3$"
        ]
       ],
       "y": "A logarithm is the exponent that the base needs to make $c$."
      },
      {
       "w": "$(x - 4)(x + 2) = 0$",
       "r": "Find two numbers with product $-8$ and sum $-2$.",
       "m": "M1"
      },
      {
       "w": "$x = 4$ or $x = -2$, both in the domain",
       "r": "Check against part (a).",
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
       "k": "Both inputs make the inner quadratic equal $8$, so the logarithm is $3$."
      }
     ],
     "ans": "$x = 4$ or $x = -2$"
    },
    {
     "label": "c",
     "marks": 3,
     "text": "Solve $(g \\circ f)(x) = 3$.",
     "sol": [
      {
       "p": "This time the logarithm is squared, so treat it as one unknown."
      },
      {
       "w": "$(\\log_2 x)^2 - 2\\log_2 x - 3 = 0$",
       "r": "Write the equation.",
       "m": "M1",
       "rules": [
        [
         "Composite function",
         "$(f \\circ g)(x) = f(g(x))$",
         "inside $f$"
        ]
       ],
       "y": "The inside function runs first, and its output becomes the input of the outside one."
      },
      {
       "w": "$(\\log_2 x - 3)(\\log_2 x + 1) = 0$",
       "r": "Factor in $\\log_2 x$.",
       "m": "M1",
       "rules": [
        [
         "Factoring a trinomial",
         "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
         "unknown $\\log_2 x$"
        ]
       ],
       "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
      },
      {
       "w": "$x = 8$ or $x = \\dfrac12$",
       "r": "Undo each logarithm.",
       "m": "A1",
       "rules": [
        [
         "Meaning of a logarithm",
         "$\\log_b c = a$ exactly when $b^a = c$, with $b > 0$, $b \\ne 1$, $c > 0$",
         "$2^3$ and $2^{-1}$"
        ]
       ],
       "y": "A logarithm is the exponent that the base needs to make $c$."
      },
      {
       "k": "At $x = \\tfrac12$: $(-1)^2 - 2(-1) = 3$."
      }
     ],
     "ans": "$x = 8$ or $x = \\dfrac12$"
    }
   ],
   "marks": 8,
   "pages": [
    2,
    8,
    9
   ],
   "calc": true
  },
  {
   "id": "a4-a-s-f13",
   "type": "frq",
   "level": "Multistage",
   "title": "Which account wins",
   "stem": "Account $P$ holds $4000$ dollars at $4.5\\%$ a year, compounded quarterly. Account $Q$ holds $3800$ dollars at $5.2\\%$ a year, compounded continuously.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find the value of each account after $5$ years, to the nearest cent.",
     "sol": [
      {
       "p": "Each account has its own formula."
      },
      {
       "w": "$P = 4000(1.01125)^{20}$",
       "r": "Use quarterly compounding, with $20$ periods.",
       "m": "M1"
      },
      {
       "w": "$= 5003.00$",
       "r": "Round to the nearest cent.",
       "m": "A1",
       "rules": [
        [
         "Compound interest",
         "$A = P\\left(1 + \\dfrac{r}{n}\\right)^{nt}$",
         "$k = 4$, $t = 5$"
        ]
       ],
       "y": "Each of the $n$ periods in a year adds the fraction $\\dfrac{r}{n}$, so the amount is multiplied by $1 + \\dfrac{r}{n}$ once in every period."
      },
      {
       "w": "$Q = 3800e^{0.26} = 4928.33$",
       "r": "Continuous compounding.",
       "m": "A1",
       "rules": [
        [
         "Continuous compounding",
         "$A = Pe^{rt}$",
         "$r = 0.052$, $t = 5$"
        ]
       ],
       "y": "It is what compound interest tends to as the number of periods in a year grows without limit, because $\\left(1 + \\dfrac1n\\right)^n$ tends to $e$."
      },
      {
       "k": "Both are a little above $4900$, and P is still ahead."
      }
     ],
     "ans": "P: $5003.00$, Q: $4928.33$"
    },
    {
     "label": "b",
     "marks": 4,
     "text": "Using both formulas for any $t \\ge 0$, find the time at which Q becomes worth more than P.",
     "sol": [
      {
       "p": "Set the two formulas equal and take logarithms so that $t$ comes down."
      },
      {
       "w": "$3800e^{0.052t} = 4000(1.01125)^{4t}$",
       "r": "Set the values equal.",
       "m": "M1"
      },
      {
       "w": "$\\ln 3800 + 0.052t = \\ln 4000 + 4t\\ln 1.01125$",
       "r": "Take $\\ln$ of both sides.",
       "m": "M1",
       "rules": [
        [
         "Product law of logarithms",
         "$\\log_b(xy) = \\log_b x + \\log_b y$",
         "on each side"
        ]
       ],
       "y": "Multiplying two powers of $b$ adds their exponents, and a logarithm is an exponent."
      },
      {
       "w": "$t = \\dfrac{\\ln(4000/3800)}{0.052 - 4\\ln 1.01125}$",
       "r": "Collect the $t$ terms.",
       "m": "A1",
       "rules": [
        [
         "Power law of logarithms",
         "$\\log a^n = n \\log a$",
         "$\\ln 1.01125^{4t}$"
        ]
       ],
       "y": "A logarithm counts factors, and $n$ copies of $a$ carry $n$ times as many."
      },
      {
       "w": "$t = 7.07$ years",
       "r": "Work out the quotient at the end.",
       "m": "A1"
      },
      {
       "k": "After $8$ years Q is about $5760$ and P about $5722$."
      }
     ],
     "ans": "After $7.07$ years"
    }
   ],
   "marks": 7,
   "pages": [
    5,
    6,
    10
   ],
   "calc": true
  }
 ],
 "setb": [
  {
   "id": "a4-b-s-m1",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "Which equation does **not** give $y$ as a function of $x$?",
   "opts": [
    {
     "t": "$y = x^2$",
     "fb": "Each $x$ gives one $y$.",
     "ok": false,
     "y": "Confused two inputs sharing an output with two outputs."
    },
    {
     "t": "$x = y^2$",
     "fb": "One positive $x$ gives two values of $y$.",
     "ok": true
    },
    {
     "t": "$y = \\dfrac1x$",
     "fb": "Each allowed $x$ gives one $y$.",
     "ok": false,
     "y": "Thought a gap in the domain stops it being a function."
    },
    {
     "t": "$y = 3$",
     "fb": "Every $x$ gives exactly one $y$.",
     "ok": false,
     "y": "Thought a function must change its output."
    }
   ],
   "sol": [
    {
     "p": "A function gives each input only one output."
    },
    {
     "w": "$x = 4$ gives $y = 2$ and $y = -2$",
     "r": "Find an input with two outputs.",
     "rules": [
      [
       "Vertical line test",
       "a graph is a function if no vertical line meets it twice",
       "the line $x = 4$"
      ]
     ],
     "y": "A vertical line is one input. Meeting the graph twice would mean two outputs for that input."
    },
    {
     "f": "[[plot -1 6 -3 3 | fn sqrt(x) ; 0 6 | fn -sqrt(x) ; 0 6 | vd 4]]",
     "c": "The line x = 4 meets the graph twice."
    },
    {
     "k": "The other three give one value of $y$ for each $x$."
    }
   ],
   "marks": 1,
   "pages": [
    1
   ],
   "calc": false
  },
  {
   "id": "a4-b-s-m2",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "Let $f(x) = \\sqrt x$ and $g(x) = x - 9$. What is the domain of $(f \\circ g)(x)$?",
   "opts": [
    {
     "t": "$x \\ge -9$",
     "fb": "Solve $x - 9 \\ge 0$.",
     "ok": false,
     "y": "Moved the $9$ with the wrong sign."
    },
    {
     "t": "$x \\ge 9$",
     "fb": "The square root needs $x - 9 \\ge 0$.",
     "ok": true
    },
    {
     "t": "$x \\ge 3$",
     "fb": "The condition is on $x - 9$.",
     "ok": false,
     "y": "Took a square root of the shift."
    },
    {
     "t": "$x \\ge 0$",
     "fb": "That is the domain of $f$ alone.",
     "ok": false,
     "y": "Ignored the inside function."
    }
   ],
   "sol": [
    {
     "p": "The output of $g$ must be allowed as an input of $f$."
    },
    {
     "w": "$(f \\circ g)(x) = \\sqrt{x - 9}$",
     "r": "Substitute $g$ into $f$.",
     "rules": [
      [
       "Composite function",
       "$(f \\circ g)(x) = f(g(x))$",
       "inside $x - 9$"
      ]
     ],
     "y": "The inside function runs first, and its output becomes the input of the outside one."
    },
    {
     "w": "$x - 9 \\ge 0$, so $x \\ge 9$",
     "r": "Require a number that is not negative under the root."
    },
    {
     "f": "[[plot -1 20 -2 5 | fn sqrt(x-9) ; 9 20 | pt 9,0 nw (9, 0) | step 3 1]]",
     "c": "The graph of $y = \\sqrt{x - 9}$ starts at $x = 9$."
    },
    {
     "k": "$x = 8$ gives $\\sqrt{-1}$, which is not real."
    }
   ],
   "marks": 1,
   "pages": [
    2
   ],
   "calc": false
  },
  {
   "id": "a4-b-s-m3",
   "type": "mcq",
   "kind": "First step",
   "stem": "If $f(x) = 4x + 3$, what is $f^{-1}(11)$?",
   "opts": [
    {
     "t": "$47$",
     "fb": "That is $f(11)$.",
     "ok": false,
     "y": "Applied $f$ in place of its inverse."
    },
    {
     "t": "$\\dfrac1{47}$",
     "fb": "The inverse is not a reciprocal.",
     "ok": false,
     "y": "Read $-1$ as a power."
    },
    {
     "t": "$\\dfrac72$",
     "fb": "Undo the $+3$ before the $\\times 4$.",
     "ok": false,
     "y": "Added $3$ and then divided by $4$."
    },
    {
     "t": "$2$",
     "fb": "Solve $4x + 3 = 11$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "Ask which input gives $11$."
    },
    {
     "w": "$4x + 3 = 11$, so $x = 2$",
     "r": "Solve for the input.",
     "rules": [
      [
       "Inverse functions",
       "$f(g(x)) = x$ and $g(f(x)) = x$",
       "$f(x) = 11$"
      ]
     ],
     "y": "Each function undoes the other, so doing both brings back the starting number."
    },
    {
     "k": "Going forwards, the input $2$ produces $11$."
    }
   ],
   "marks": 1,
   "pages": [
    3
   ],
   "calc": false
  },
  {
   "id": "a4-b-s-m4",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "Which function shows exponential **decay**?",
   "opts": [
    {
     "t": "$y = 2(1.01)^x$",
     "fb": "The base is above $1$.",
     "ok": false,
     "y": "Took a small rate as decay."
    },
    {
     "t": "$y = 0.2e^x$",
     "fb": "$e > 1$.",
     "ok": false,
     "y": "Looked at the coefficient in place of the base."
    },
    {
     "t": "$y = 3\\left(\\dfrac54\\right)^{-x}$",
     "fb": "It equals $3(0.8)^x$, and the base is below $1$.",
     "ok": true
    },
    {
     "t": "$y = \\dfrac12 (3)^x$",
     "fb": "The base is $3$.",
     "ok": false,
     "y": "Took the small coefficient as decay."
    }
   ],
   "sol": [
    {
     "p": "Rewrite each function so the exponent is $x$, then compare the base with $1$."
    },
    {
     "w": "$\\left(\\dfrac54\\right)^{-x} = \\left(\\dfrac45\\right)^x$",
     "r": "A negative exponent turns the base over.",
     "rules": [
      [
       "Negative exponent",
       "$a^{-n} = \\dfrac{1}{a^n}$",
       "base $\\tfrac54$"
      ]
     ],
     "y": "Each step down in exponent divides by $a$: $a^1$, then $a^0 = 1$, then $a^{-1} = \\dfrac1a$."
    },
    {
     "f": "[[plot -3 5 0 8 | fn 3*(4/5)^x]]",
     "c": "The graph falls from left to right."
    },
    {
     "k": "At $x = 0$ the value is $3$, and at $x = 5$ it is about $0.98$."
    }
   ],
   "marks": 1,
   "pages": [
    4
   ],
   "calc": false
  },
  {
   "id": "a4-b-s-m5",
   "type": "mcq",
   "kind": "Definition",
   "stem": "As $n \\to \\infty$, what does $\\left(1 + \\dfrac1n\\right)^n$ approach?",
   "opts": [
    {
     "t": "$\\infty$",
     "fb": "The values stay below $3$.",
     "ok": false,
     "y": "Thought a growing exponent always wins."
    },
    {
     "t": "$2$",
     "fb": "This is the value at $n = 1$.",
     "ok": false,
     "y": "Used one value of $n$."
    },
    {
     "t": "$e$",
     "fb": "This limit defines the number $e$.",
     "ok": true
    },
    {
     "t": "$1$",
     "fb": "The bracket tends to $1$, but the power grows.",
     "ok": false,
     "y": "Ignored the exponent."
    }
   ],
   "sol": [
    {
     "p": "Test large values of $n$."
    },
    {
     "w": "$n = 10$: $2.594$, $\\; n = 1000$: $2.717$",
     "r": "Evaluate some terms.",
     "rules": [
      [
       "The number e",
       "$\\left(1 + \\dfrac1n\\right)^n \\to e = 2.718\\ldots$ as $n \\to \\infty$",
       "large $n$"
      ]
     ],
     "y": "Splitting $100\\%$ growth into more and smaller steps raises the total, but it levels off near $2.718$."
    },
    {
     "w": "The values approach $e \\approx 2.718$",
     "r": "Compare with the constant."
    },
    {
     "f": "[[plot -1 21 -0.4 3.4 | fn (1+1/x)^x ; 0.3 21 | ha 2.71828 | tag 3,2.75 n e | step 5 1 | xl n]]",
     "c": "The values climb towards the dashed line."
    },
    {
     "k": "At $n = 10^6$ the value is $2.71828$."
    }
   ],
   "marks": 1,
   "pages": [
    5
   ],
   "calc": true
  },
  {
   "id": "a4-b-s-m6",
   "type": "mcq",
   "kind": "First step",
   "stem": "An account is compounded monthly for $7$ years. How many compounding periods are there?",
   "opts": [
    {
     "t": "$19$",
     "fb": "The periods multiply.",
     "ok": false,
     "y": "Added $12$ and $7$."
    },
    {
     "t": "$7$",
     "fb": "Each year has several periods.",
     "ok": false,
     "y": "Counted the years."
    },
    {
     "t": "$84$",
     "fb": "There are $12$ periods in each year.",
     "ok": true
    },
    {
     "t": "$28$",
     "fb": "That counts quarters.",
     "ok": false,
     "y": "Used quarterly in place of monthly."
    }
   ],
   "sol": [
    {
     "p": "Count the periods in one year, then multiply."
    },
    {
     "w": "$12 \\times 7 = 84$",
     "r": "Periods per year times years.",
     "rules": [
      [
       "Compound interest",
       "$A = P\\left(1 + \\dfrac{r}{n}\\right)^{nt}$",
       "$k = 12$, $t = 7$"
      ]
     ],
     "y": "Each of the $n$ periods in a year adds the fraction $\\dfrac{r}{n}$, so the amount is multiplied by $1 + \\dfrac{r}{n}$ once in every period."
    },
    {
     "k": "Seven years is $84$ months."
    }
   ],
   "marks": 1,
   "pages": [
    6
   ],
   "calc": true
  },
  {
   "id": "a4-b-s-m7",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "Where does the graph of $y = \\ln(x - 5)$ cross the $x$-axis?",
   "opts": [
    {
     "t": "$(5, 0)$",
     "fb": "At $x = 5$ there is no value.",
     "ok": false,
     "y": "Used the asymptote as an intercept."
    },
    {
     "t": "$(-4, 0)$",
     "fb": "The shift is to the right.",
     "ok": false,
     "y": "Shifted the wrong way."
    },
    {
     "t": "$(6, 0)$",
     "fb": "$\\ln 1 = 0$, so $x - 5 = 1$.",
     "ok": true
    },
    {
     "t": "$(1, 0)$",
     "fb": "That is for $\\ln x$.",
     "ok": false,
     "y": "Did not move the graph."
    }
   ],
   "sol": [
    {
     "p": "A logarithm is zero when its input is $1$."
    },
    {
     "w": "$x - 5 = 1$, so $x = 6$",
     "r": "Set the input to $1$.",
     "rules": [
      [
       "Meaning of a logarithm",
       "$\\log_b c = a$ exactly when $b^a = c$, with $b > 0$, $b \\ne 1$, $c > 0$",
       "$\\ln 1 = 0$"
      ]
     ],
     "y": "A logarithm is the exponent that the base needs to make $c$."
    },
    {
     "f": "[[plot 4 12 -3 3 | fn ln(x-5) | vd 5 | pt 6,0 se (6, 0)]]",
     "c": ""
    },
    {
     "k": "The logarithm of one is zero, as needed."
    }
   ],
   "marks": 1,
   "pages": [
    7
   ],
   "calc": false
  },
  {
   "id": "a4-b-s-m8",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "Solve $\\ln x + \\ln 3 = \\ln 12$.",
   "opts": [
    {
     "t": "$x = 9$",
     "fb": "Adding logarithms multiplies.",
     "ok": false,
     "y": "Subtracted $3$ from $12$."
    },
    {
     "t": "$x = 4$",
     "fb": "The sum is $\\ln 3x$, so $3x = 12$.",
     "ok": true
    },
    {
     "t": "$x = 36$",
     "fb": "Combine the left side first.",
     "ok": false,
     "y": "Multiplied $12$ by $3$."
    },
    {
     "t": "$x = 15$",
     "fb": "Adding logarithms multiplies.",
     "ok": false,
     "y": "Added $3$ and $12$."
    }
   ],
   "sol": [
    {
     "p": "Write the left side as one logarithm, then compare inputs."
    },
    {
     "w": "$\\ln 3x = \\ln 12$",
     "r": "Combine the two logarithms.",
     "rules": [
      [
       "Product law of logarithms",
       "$\\log_b(xy) = \\log_b x + \\log_b y$",
       "inputs $x$ and $3$"
      ]
     ],
     "y": "Multiplying two powers of $b$ adds their exponents, and a logarithm is an exponent."
    },
    {
     "w": "$x = 4$",
     "r": "Equal logarithms have equal inputs.",
     "rules": [
      [
       "Equal logarithms",
       "if $\\log_b M = \\log_b N$ with $M, N > 0$, then $M = N$",
       "$3x = 12$"
      ]
     ],
     "y": "A logarithm never repeats a value, so equal outputs come from equal inputs."
    },
    {
     "k": "Adding the logarithms multiplies the inputs, giving $12$."
    }
   ],
   "marks": 1,
   "pages": [
    8
   ],
   "calc": false
  },
  {
   "id": "a4-b-s-m9",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "What is $\\log_{25} 125$?",
   "opts": [
    {
     "t": "$\\dfrac32$",
     "fb": "Both are powers of $5$: $\\dfrac{3}{2}$.",
     "ok": true
    },
    {
     "t": "$\\dfrac23$",
     "fb": "Base $5$ puts the argument on top.",
     "ok": false,
     "y": "Inverted the change of base."
    },
    {
     "t": "$\\dfrac12$",
     "fb": "Count the powers of $5$.",
     "ok": false,
     "y": "Took the square root of $25$ as the answer."
    },
    {
     "t": "$5$",
     "fb": "That is $125 \\div 25$.",
     "ok": false,
     "y": "Divided the numbers."
    }
   ],
   "sol": [
    {
     "p": "Both numbers are powers of $5$."
    },
    {
     "w": "$\\log_{25} 125 = \\dfrac{\\log_5 125}{\\log_5 25}$",
     "r": "Change to base $5$.",
     "rules": [
      [
       "Change of base",
       "$\\log_b x = \\dfrac{\\log_a x}{\\log_a b}$",
       "new base $5$"
      ]
     ],
     "y": "If $b^u = x$, taking logarithms to base $a$ gives $u\\log_a b = \\log_a x$."
    },
    {
     "w": "$= \\dfrac{3}{2}$",
     "r": "Since $5^3 = 125$ and $5^2 = 25$."
    },
    {
     "k": "The power form, a base of $25$ with exponent $\\tfrac32$, is $125$."
    }
   ],
   "marks": 1,
   "pages": [
    9
   ],
   "calc": true
  },
  {
   "id": "a4-b-s-m10",
   "type": "mcq",
   "kind": "Definition",
   "stem": "The temperature of a cup is $C(t) = 15 + 60e^{-0.2t}$ degrees. What temperature does it approach?",
   "opts": [
    {
     "t": "$75$",
     "fb": "That is the start, $C(0)$.",
     "ok": false,
     "y": "Gave the initial temperature."
    },
    {
     "t": "$60$",
     "fb": "$60$ is the starting difference.",
     "ok": false,
     "y": "Took the coefficient as the limit."
    },
    {
     "t": "$15$",
     "fb": "The exponential term tends to $0$.",
     "ok": true
    },
    {
     "t": "$0$",
     "fb": "The constant $15$ remains.",
     "ok": false,
     "y": "Ignored the vertical shift."
    }
   ],
   "sol": [
    {
     "p": "See which part of the model dies away."
    },
    {
     "w": "$e^{-0.2t} \\to 0$ as $t \\to \\infty$",
     "r": "The exponential term vanishes.",
     "rules": [
      [
       "Exponential limits",
       "for $a > 0$: if $b > 1$, $ab^x$ tends to $\\infty$ as $x \\to \\infty$ and to $0$ as $x \\to -\\infty$; if $0 < b < 1$ the two ends swap",
       "negative exponent"
      ]
     ],
     "y": "Repeated multiplication by more than $1$ grows without bound, and by less than $1$ shrinks toward $0$."
    },
    {
     "w": "$C(t) \\to 15$",
     "r": "The constant remains."
    },
    {
     "f": "[[plot -1 22 -6 82 | fn 15+60*e^(-0.2*x) ; 0 22 | ha 15 | step 5 15 | xl t | yl C]]",
     "c": "The curve levels off at the dashed line."
    },
    {
     "k": "After $30$ time units the reading is almost $15$."
    }
   ],
   "marks": 1,
   "pages": [
    10
   ],
   "calc": true
  },
  {
   "id": "a4-b-s-f1",
   "type": "frq",
   "level": "On-level",
   "title": "A circle",
   "stem": "The relation $x^2 + y^2 = 25$ is a circle of radius $5$.\n\n[[plot -7 7 -6 6 | fn sqrt(25-x^2) ; -5 5 | fn -sqrt(25-x^2) ; -5 5 | step 1 1]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Show that $y$ is not a function of $x$.",
     "sol": [
      {
       "p": "Find an input with two outputs."
      },
      {
       "w": "$x = 3$ gives $y^2 = 16$, so $y = 4$ or $y = -4$",
       "r": "Substitute a value.",
       "m": "M1",
       "rules": [
        [
         "Vertical line test",
         "a graph is a function if no vertical line meets it twice",
         "the line $x = 3$"
        ]
       ],
       "y": "A vertical line is one input. Meeting the graph twice would mean two outputs for that input."
      },
      {
       "w": "$y$ is not a function of $x$",
       "r": "One input has two outputs.",
       "m": "A1"
      },
      {
       "k": "The line $x = 3$ meets the circle twice."
      }
     ],
     "ans": "Two outputs for $x = 3$, so it is not a function"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Let $f(x) = \\sqrt{25 - x^2}$, the upper half. Explain why $f$ has no inverse function on $-5 \\le x \\le 5$.",
     "sol": [
      {
       "p": "Look for two inputs with one output."
      },
      {
       "w": "$f(3) = f(-3) = 4$",
       "r": "Find two inputs with the same output.",
       "m": "M1",
       "rules": [
        [
         "Horizontal line test",
         "the inverse is a function if no horizontal line meets the graph twice",
         "the line $y = 4$"
        ]
       ],
       "y": "A horizontal line is one output. Meeting the graph twice would mean the inverse gives two answers."
      },
      {
       "w": "$f$ is not one-to-one",
       "r": "So the inverse would not be a function.",
       "m": "A1"
      },
      {
       "k": "The line $y = 4$ meets the semicircle twice."
      }
     ],
     "ans": "$f(3) = f(-3)$, so there is no inverse function"
    },
    {
     "label": "c",
     "marks": 3,
     "text": "For $0 \\le x \\le 5$, find $f^{-1}(x)$ and state its domain.",
     "sol": [
      {
       "p": "Swap the letters, solve for $y$, and choose the sign that fits the restricted domain."
      },
      {
       "w": "$x = \\sqrt{25 - y^2}$, so $y^2 = 25 - x^2$",
       "r": "Swap and square.",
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
       "w": "$f^{-1}(x) = \\sqrt{25 - x^2}$",
       "r": "Take $y \\ge 0$, matching the domain of $f$.",
       "m": "A1"
      },
      {
       "w": "Domain $0 \\le x \\le 5$",
       "r": "This is the range of $f$.",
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
       "f": "[[plot -1 6 -1 6 | fn sqrt(25-x^2) ; 0 5 | fd x]]",
       "c": "The quarter circle is its own reflection."
      },
      {
       "k": "Applying it twice to $3$ returns $3$."
      }
     ],
     "ans": "$f^{-1}(x) = \\sqrt{25 - x^2}$, $0 \\le x \\le 5$"
    }
   ],
   "marks": 7,
   "pages": [
    1
   ],
   "calc": false
  },
  {
   "id": "a4-b-s-f2",
   "type": "frq",
   "level": "On-level",
   "title": "Find the outer function",
   "stem": "It is given that $g(x) = x + 5$ and $(f \\circ g)(x) = x^2 + 10x + 18$.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find $f(x)$.",
     "sol": [
      {
       "p": "Write the result in terms of the inside function."
      },
      {
       "w": "$x^2 + 10x + 18 = (x + 5)^2 - 7$",
       "r": "Complete the square.",
       "m": "M1",
       "rules": [
        [
         "Completing the square",
         "$x^2 + bx + \\left(\\dfrac{b}{2}\\right)^2 = \\left(x + \\dfrac{b}{2}\\right)^2$",
         "coefficient $10$"
        ]
       ],
       "y": "A square of side $x + \\tfrac b2$ is made of $x^2$, two strips of $\\tfrac b2$ by $x$, and a corner square of side $\\tfrac b2$."
      },
      {
       "w": "Let $u$ be $x + 5$, so $f(u) = u^2 - 7$",
       "r": "Replace the inside function.",
       "m": "M1",
       "rules": [
        [
         "Composite function",
         "$(f \\circ g)(x) = f(g(x))$",
         "inside $u = g(x)$"
        ]
       ],
       "y": "The inside function runs first, and its output becomes the input of the outside one."
      },
      {
       "w": "$f(x) = x^2 - 7$",
       "r": "Rename the variable.",
       "m": "A1"
      },
      {
       "k": "Expanding the square and subtracting $7$ recovers the given expression."
      }
     ],
     "ans": "$f(x) = x^2 - 7$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Solve $(g \\circ f)(x) = 14$.",
     "sol": [
      {
       "p": "Build the new composition from the inside outward."
      },
      {
       "w": "$(g \\circ f)(x) = x^2 - 7 + 5 = x^2 - 2$",
       "r": "Put $f(x)$ into $g$.",
       "m": "M1",
       "rules": [
        [
         "Composite function",
         "$(f \\circ g)(x) = f(g(x))$",
         "inside $f(x)$"
        ]
       ],
       "y": "The inside function runs first, and its output becomes the input of the outside one."
      },
      {
       "w": "$x^2 - 2 = 14$, so $x^2 = 16$",
       "r": "Set equal to $14$.",
       "m": "A1"
      },
      {
       "w": "$x = \\pm 4$",
       "r": "Both roots.",
       "m": "A1",
       "rules": [
        [
         "Square roots of a number",
         "$x^2 = a$ with $a > 0$ gives $x = \\pm\\sqrt{a}$",
         "$x^2 = 16$"
        ]
       ],
       "y": "A negative number squared is positive, so both signs give back $a$."
      },
      {
       "k": "Either root makes the inner function $9$, and then $g$ gives $14$."
      }
     ],
     "ans": "$x = \\pm 4$"
    }
   ],
   "marks": 6,
   "pages": [
    2
   ],
   "calc": false
  },
  {
   "id": "a4-b-s-f3",
   "type": "frq",
   "level": "On-level",
   "title": "Undo a cube",
   "stem": "Let $f(x) = 2(x - 1)^3 + 5$.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find $f^{-1}(x)$.",
     "sol": [
      {
       "p": "Undo the operations in reverse order."
      },
      {
       "w": "$x = 2(y - 1)^3 + 5$, so $(y - 1)^3 = \\dfrac{x - 5}{2}$",
       "r": "Swap and isolate the cube.",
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
       "w": "$y - 1 = \\sqrt[3]{\\dfrac{x - 5}{2}}$",
       "r": "Take the cube root.",
       "m": "M1"
      },
      {
       "w": "$f^{-1}(x) = \\sqrt[3]{\\dfrac{x - 5}{2}} + 1$",
       "r": "Add $1$.",
       "m": "A1"
      },
      {
       "k": "The point $(3, 21)$ on the cubic comes back to $3$."
      }
     ],
     "ans": "$f^{-1}(x) = \\sqrt[3]{\\dfrac{x - 5}{2}} + 1$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Solve $f^{-1}(x) = 3$.",
     "sol": [
      {
       "p": "An inverse value of $3$ means $f$ takes $3$ to $x$."
      },
      {
       "w": "$x = f(3)$",
       "r": "Apply $f$ to both sides.",
       "m": "M1",
       "rules": [
        [
         "Inverse functions",
         "$f(g(x)) = x$ and $g(f(x)) = x$",
         "$f(f^{-1}(x)) = x$"
        ]
       ],
       "y": "Each function undoes the other, so doing both brings back the starting number."
      },
      {
       "w": "$x = 2(2)^3 + 5 = 21$",
       "r": "Put $3$ into $f$.",
       "m": "A1"
      },
      {
       "k": "Solving the other way also lands on $3$."
      }
     ],
     "ans": "$x = 21$"
    }
   ],
   "marks": 5,
   "pages": [
    3
   ],
   "calc": false
  },
  {
   "id": "a4-b-s-f4",
   "type": "frq",
   "level": "On-level",
   "title": "Two points on a curve",
   "stem": "The graph of $y = a \\cdot b^x$ with $a > 0$ and $b > 0$ passes through $(1, 12)$ and $(3, 108)$.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find $a$ and $b$.",
     "sol": [
      {
       "p": "Divide the two equations to remove $a$."
      },
      {
       "w": "$ab = 12$ and $ab^3 = 108$",
       "r": "Substitute both points.",
       "m": "M1",
       "rules": [
        [
         "Exponential function",
         "$y = ab^x$, where $a$ is the value at $x = 0$ and $b$ is the multiplier",
         "two points"
        ]
       ],
       "y": "Each step of $1$ in $x$ multiplies $y$ by $b$ once more, and $b^0 = 1$ leaves $a$ at the start."
      },
      {
       "w": "$b^2 = 9$, so $b = 3$",
       "r": "Divide and keep the positive root.",
       "m": "A1"
      },
      {
       "w": "$a = 4$",
       "r": "Since $ab = 12$.",
       "m": "A1"
      },
      {
       "k": "The second point fits, since $4$ times $27$ is $108$."
      }
     ],
     "ans": "$a = 4$, $b = 3$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find $x$ when $y = 972$.",
     "sol": [
      {
       "p": "Isolate the power and match bases."
      },
      {
       "w": "$4 \\cdot 3^x = 972$, so $3^x = 243$",
       "r": "Divide by $4$.",
       "m": "M1"
      },
      {
       "w": "$x = 5$",
       "r": "Since $243 = 3^5$.",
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
       "f": "[[plot 0 6 0 1100 | fn 4*3^x | step 1 200 | @ 1,12 3,108 5,972]]",
       "c": ""
      },
      {
       "k": "Multiplying $243$ by the coefficient gives the target."
      }
     ],
     "ans": "$x = 5$"
    }
   ],
   "marks": 5,
   "pages": [
    4
   ],
   "calc": false
  },
  {
   "id": "a4-b-s-f5",
   "type": "frq",
   "level": "On-level",
   "title": "Plan a deposit",
   "stem": "Money earns $4.2\\%$ a year, compounded continuously.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find the amount to invest now to have $10\\,000$ dollars after $6$ years, to the nearest cent.",
     "sol": [
      {
       "p": "Solve the continuous formula for the principal."
      },
      {
       "w": "$10\\,000 = Pe^{0.042 \\times 6}$",
       "r": "Substitute the target.",
       "m": "M1",
       "rules": [
        [
         "Continuous compounding",
         "$A = Pe^{rt}$",
         "$r = 0.042$, $t = 6$"
        ]
       ],
       "y": "It is what compound interest tends to as the number of periods in a year grows without limit, because $\\left(1 + \\dfrac1n\\right)^n$ tends to $e$."
      },
      {
       "w": "$P = 10\\,000e^{-0.252}$",
       "r": "Divide both sides by the power.",
       "m": "M1"
      },
      {
       "w": "$= 7772.45$",
       "r": "Round to the nearest cent.",
       "m": "A1",
       "rules": [
        [
         "Negative exponent",
         "$a^{-n} = \\dfrac{1}{a^n}$",
         "$1/e^{0.252}$"
        ]
       ],
       "y": "Each step down in exponent divides by $a$: $a^1$, then $a^0 = 1$, then $a^{-1} = \\dfrac1a$."
      },
      {
       "k": "Growing the deposit forward for six years reaches $10\\,000$."
      }
     ],
     "ans": "$7772.45$ dollars"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the continuous rate needed to double money in $12$ years, as a percentage.",
     "sol": [
      {
       "p": "Set the value to twice the start and use a logarithm."
      },
      {
       "w": "$e^{12r} = 2$, so $12r = \\ln 2$",
       "r": "Take $\\ln$ of both sides.",
       "m": "M1",
       "rules": [
        [
         "Logarithm undoes exponential",
         "$\\log_b(b^x) = x$ and $b^{\\log_b x} = x$ for $x > 0$",
         "$\\ln e^{12r} = 12r$"
        ]
       ],
       "y": "The two functions are inverses, so each cancels the other."
      },
      {
       "w": "$r = 0.0578$, or $5.78\\%$",
       "r": "Divide by $12$.",
       "m": "A1"
      },
      {
       "k": "Twelve years at that rate gives a growth factor of two."
      }
     ],
     "ans": "$5.78\\%$"
    }
   ],
   "marks": 5,
   "pages": [
    5
   ],
   "calc": true
  },
  {
   "id": "a4-b-s-f6",
   "type": "frq",
   "level": "On-level",
   "title": "Monthly or yearly",
   "stem": "$7000$ dollars is invested for $5$ years. Account $A$ pays $4.8\\%$ a year, compounded monthly. Account $B$ pays $4.9\\%$ a year, compounded annually.",
   "parts": [
    {
     "label": "a",
     "marks": 4,
     "text": "Find the value of each account, to the nearest cent.",
     "sol": [
      {
       "p": "Each account has its own number of periods."
      },
      {
       "w": "$A = 7000(1.004)^{60}$",
       "r": "Monthly: rate $0.004$, $60$ periods.",
       "m": "M1",
       "rules": [
        [
         "Compound interest",
         "$A = P\\left(1 + \\dfrac{r}{n}\\right)^{nt}$",
         "$k = 12$"
        ]
       ],
       "y": "Each of the $n$ periods in a year adds the fraction $\\dfrac{r}{n}$, so the amount is multiplied by $1 + \\dfrac{r}{n}$ once in every period."
      },
      {
       "w": "$A = 8894.49$",
       "r": "Work out account A to the nearest cent.",
       "m": "A1"
      },
      {
       "w": "$B = 7000(1.049)^5$",
       "r": "Annual: $5$ periods.",
       "m": "M1",
       "rules": [
        [
         "Compound interest",
         "$A = P\\left(1 + \\dfrac{r}{n}\\right)^{nt}$",
         "$k = 1$"
        ]
       ],
       "y": "Each of the $n$ periods in a year adds the fraction $\\dfrac{r}{n}$, so the amount is multiplied by $1 + \\dfrac{r}{n}$ once in every period."
      },
      {
       "w": "$B = 8891.51$",
       "r": "Work out account B to the nearest cent.",
       "m": "A1"
      },
      {
       "k": "Both are near $7000 \\times 1.27$."
      }
     ],
     "ans": "A: $8894.49$, B: $8891.51$"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "State which account is worth more, and by how much.",
     "sol": [
      {
       "p": "Subtract the two values."
      },
      {
       "w": "A, by $2.98$ dollars",
       "r": "Subtract the unrounded values.",
       "m": "A1",
       "rules": [
        [
         "Keep unrounded values",
         "store a value and use every digit until the final answer",
         "subtract before rounding"
        ]
       ],
       "y": "A small rounding error grows when the number is multiplied or raised to a power."
      },
      {
       "k": "The lower rate wins because it compounds more often."
      }
     ],
     "ans": "Account A, by $2.98$ dollars"
    }
   ],
   "marks": 5,
   "pages": [
    6
   ],
   "calc": true
  },
  {
   "id": "a4-b-s-f7",
   "type": "frq",
   "level": "On-level",
   "title": "A reflected logarithm",
   "stem": "Let $g(x) = \\log_2(8 - x)$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the domain and the equation of the asymptote.",
     "sol": [
      {
       "p": "Require a positive input."
      },
      {
       "w": "$8 - x > 0$, so $x < 8$",
       "r": "Solve the inequality.",
       "m": "A1",
       "rules": [
        [
         "Positive argument",
         "$\\log_b X$ is defined only when $X > 0$",
         "$X = 8 - x$"
        ]
       ],
       "y": "No power of a positive base is zero or negative."
      },
      {
       "w": "$x = 8$",
       "r": "The asymptote is where the input is zero.",
       "m": "A1",
       "rules": [
        [
         "Logarithm graph",
         "$y = a\\log_b x$ has domain $x > 0$ and the vertical asymptote $x = 0$; with $b > 1$ and $a > 0$ it increases and is concave down",
         "reflected"
        ]
       ],
       "y": "It is the reflection of an exponential graph in the line $y = x$."
      },
      {
       "k": "$g(9)$ would be $\\log_2(-1)$."
      }
     ],
     "ans": "Domain $x < 8$, asymptote $x = 8$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find both intercepts.",
     "sol": [
      {
       "p": "Set each variable to zero in turn."
      },
      {
       "w": "$g(0) = \\log_2 8 = 3$, giving $(0, 3)$",
       "r": "The $y$-intercept.",
       "m": "A1",
       "rules": [
        [
         "Meaning of a logarithm",
         "$\\log_b c = a$ exactly when $b^a = c$, with $b > 0$, $b \\ne 1$, $c > 0$",
         "$2^3 = 8$"
        ]
       ],
       "y": "A logarithm is the exponent that the base needs to make $c$."
      },
      {
       "w": "$8 - x = 1$, giving $(7, 0)$",
       "r": "The $x$-intercept.",
       "m": "A1",
       "rules": [
        [
         "Logarithm undoes exponential",
         "$\\log_b(b^x) = x$ and $b^{\\log_b x} = x$ for $x > 0$",
         "$\\log_2 1 = 0$"
        ]
       ],
       "y": "The two functions are inverses, so each cancels the other."
      },
      {
       "f": "[[plot -6 10 -4 5 | fn ln(8-x)/ln(2) | vd 8 | @ 0,3 7,0]]",
       "c": ""
      },
      {
       "k": "The intercept input is $1$, so the height is zero."
      }
     ],
     "ans": "$(0, 3)$ and $(7, 0)$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Describe how to get the graph of $g$ from $y = \\log_2 x$.",
     "sol": [
      {
       "p": "Rewrite the input as a shift of a reflection."
      },
      {
       "w": "$8 - x = -(x - 8)$",
       "r": "Factor out the negative.",
       "m": "M1"
      },
      {
       "w": "Reflect in the $y$-axis, then shift $8$ units right",
       "r": "Read the two changes in order.",
       "m": "A1",
       "rules": [
        [
         "Transformations",
         "$y = a\\,f(b(x - h)) + k$",
         "reflection then shift"
        ]
       ],
       "y": "Changes outside $f$ act on the outputs. Changes inside act on the inputs, so they move the graph sideways and in the opposite sense."
      },
      {
       "k": "$(1, 0)$ goes to $(-1, 0)$ and then $(7, 0)$."
      }
     ],
     "ans": "Reflect in the $y$-axis, then move $8$ right"
    }
   ],
   "marks": 6,
   "pages": [
    7
   ],
   "calc": false
  },
  {
   "id": "a4-b-s-f8",
   "type": "frq",
   "level": "On-level",
   "title": "One unknown",
   "stem": "Let $\\log_3 x = p$.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Write $\\log_3(9x^2)$ and $\\log_3 \\dfrac{\\sqrt x}{27}$ in terms of $p$.",
     "sol": [
      {
       "p": "Split with the product, quotient and power laws."
      },
      {
       "w": "$\\log_3 9 + \\log_3 x^2$",
       "r": "Split the product with the product law.",
       "m": "M1",
       "rules": [
        [
         "Product law of logarithms",
         "$\\log_b(xy) = \\log_b x + \\log_b y$",
         "factors $9$ and $x^2$"
        ]
       ],
       "y": "Multiplying two powers of $b$ adds their exponents, and a logarithm is an exponent."
      },
      {
       "w": "$= 2 + 2p$",
       "r": "Use $\\log_3 9 = 2$ and the power law.",
       "m": "A1",
       "rules": [
        [
         "Power law of logarithms",
         "$\\log a^n = n \\log a$",
         "$\\log_3 x^2 = 2p$"
        ]
       ],
       "y": "A logarithm counts factors, and $n$ copies of $a$ carry $n$ times as many."
      },
      {
       "w": "$\\dfrac12 \\log_3 x - \\log_3 27 = \\dfrac p2 - 3$",
       "r": "Quotient and power laws.",
       "m": "A1",
       "rules": [
        [
         "Quotient law of logarithms",
         "$\\log_b\\dfrac{x}{y} = \\log_b x - \\log_b y$",
         "top $\\sqrt x$"
        ]
       ],
       "y": "Dividing powers of $b$ subtracts their exponents."
      },
      {
       "k": "A concrete choice, $x = 9$, agrees with both formulas."
      }
     ],
     "ans": "$2 + 2p$ and $\\dfrac p2 - 3$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Hence solve $\\log_3(9x^2) = 8$, where $x > 0$.",
     "sol": [
      {
       "p": "Use the expression from part (a)."
      },
      {
       "w": "$2 + 2p = 8$",
       "r": "Substitute the expression.",
       "m": "M1"
      },
      {
       "w": "$p = 3$",
       "r": "Solve for $p$.",
       "m": "A1"
      },
      {
       "w": "$x = 3^3 = 27$",
       "r": "Undo the logarithm.",
       "m": "A1",
       "rules": [
        [
         "Meaning of a logarithm",
         "$\\log_b c = a$ exactly when $b^a = c$, with $b > 0$, $b \\ne 1$, $c > 0$",
         "$\\log_3 x = 3$"
        ]
       ],
       "y": "A logarithm is the exponent that the base needs to make $c$."
      },
      {
       "k": "The left side becomes the logarithm of $6561$, which is $8$."
      }
     ],
     "ans": "$x = 27$"
    }
   ],
   "marks": 6,
   "pages": [
    8
   ],
   "calc": false
  },
  {
   "id": "a4-b-s-f9",
   "type": "frq",
   "level": "On-level",
   "title": "Different bases",
   "stem": "Solve each equation.",
   "parts": [
    {
     "label": "a",
     "marks": 4,
     "text": "$\\log_2 x = \\log_4(3x + 10)$",
     "sol": [
      {
       "p": "Change the right side to base $2$, then compare inputs."
      },
      {
       "w": "$\\log_4(3x + 10) = \\dfrac12 \\log_2(3x + 10)$",
       "r": "Change the base.",
       "m": "M1",
       "rules": [
        [
         "Change of base",
         "$\\log_b x = \\dfrac{\\log_a x}{\\log_a b}$",
         "new base $2$"
        ]
       ],
       "y": "If $b^u = x$, taking logarithms to base $a$ gives $u\\log_a b = \\log_a x$."
      },
      {
       "w": "$2\\log_2 x = \\log_2(3x + 10)$, so $x^2 = 3x + 10$",
       "r": "Multiply by $2$ and compare.",
       "m": "M1",
       "rules": [
        [
         "Equal logarithms",
         "if $\\log_b M = \\log_b N$ with $M, N > 0$, then $M = N$",
         "base $2$"
        ]
       ],
       "y": "A logarithm never repeats a value, so equal outputs come from equal inputs."
      },
      {
       "w": "$(x - 5)(x + 2) = 0$",
       "r": "Bring every term to one side and factor.",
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
       "w": "$x = 5$ only",
       "r": "$\\log_2(-2)$ is undefined.",
       "m": "R1",
       "rules": [
        [
         "Positive argument",
         "$\\log_b X$ is defined only when $X > 0$",
         "$x > 0$"
        ]
       ],
       "y": "No power of a positive base is zero or negative."
      },
      {
       "f": "[[plot -4 9 -3 5 | fn ln(x)/ln(2) ; 0.13 9 | fd ln(3*x+10)/ln(4) ; -3.3 9 | pt 5,2.322 se x = 5]]",
       "c": "The graphs of the two sides meet once."
      },
      {
       "k": "Both logarithms have the same value, about $2.32$."
      }
     ],
     "ans": "$x = 5$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "$\\log_5 (2x + 1) = 1.4$, giving your answer to 3 significant figures.",
     "sol": [
      {
       "p": "Write the statement as a power."
      },
      {
       "w": "$2x + 1 = 5^{1.4}$",
       "r": "Undo the logarithm.",
       "m": "M1",
       "rules": [
        [
         "Meaning of a logarithm",
         "$\\log_b c = a$ exactly when $b^a = c$, with $b > 0$, $b \\ne 1$, $c > 0$",
         "$b = 5$, $a = 1.4$"
        ]
       ],
       "y": "A logarithm is the exponent that the base needs to make $c$."
      },
      {
       "w": "$x = \\dfrac{5^{1.4} - 1}{2}$",
       "r": "Isolate $x$.",
       "m": "A1"
      },
      {
       "w": "$x = 4.26$",
       "r": "Work it out to 3 significant figures.",
       "m": "A1"
      },
      {
       "k": "Rebuilding the input gives about $9.518$, with logarithm $1.40$."
      }
     ],
     "ans": "$x = 4.26$"
    }
   ],
   "marks": 7,
   "pages": [
    9
   ],
   "calc": true
  },
  {
   "id": "a4-b-s-f10",
   "type": "frq",
   "level": "On-level",
   "title": "Bacteria",
   "stem": "A culture has $500$ bacteria at $t = 0$ and $1400$ at $t = 3$ hours, with $N(t) = 500e^{kt}$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find $k$.",
     "sol": [
      {
       "p": "Use the second reading to make an equation for $k$."
      },
      {
       "w": "$1400 = 500e^{3k}$, so $e^{3k} = 2.8$",
       "r": "Substitute and divide.",
       "m": "M1"
      },
      {
       "w": "$k = \\dfrac{\\ln 2.8}{3} = 0.343$",
       "r": "Take $\\ln$ and divide.",
       "m": "A1",
       "rules": [
        [
         "Logarithm undoes exponential",
         "$\\log_b(b^x) = x$ and $b^{\\log_b x} = x$ for $x > 0$",
         "$\\ln e^{3k} = 3k$"
        ]
       ],
       "y": "The two functions are inverses, so each cancels the other."
      },
      {
       "k": "The model returns the $1400$ reading at three hours."
      }
     ],
     "ans": "$k = 0.343$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the number of bacteria at $t = 5$.",
     "sol": [
      {
       "p": "Substitute the time with the unrounded $k$."
      },
      {
       "w": "$N(5) = 500e^{5k}$",
       "r": "Put in $t = 5$ with the stored $k$.",
       "m": "M1"
      },
      {
       "w": "$= 2781$",
       "r": "Round the count at the end.",
       "m": "A1",
       "rules": [
        [
         "Keep unrounded values",
         "store a value and use every digit until the final answer",
         "$k = \\ln 2.8 / 3$"
        ]
       ],
       "y": "A small rounding error grows when the number is multiplied or raised to a power."
      },
      {
       "k": "The count is a little under double $1400$."
      }
     ],
     "ans": "About $2780$ bacteria"
    },
    {
     "label": "c",
     "marks": 3,
     "text": "Find when there are $10\\,000$ bacteria.",
     "sol": [
      {
       "p": "Solve for the time using a logarithm."
      },
      {
       "w": "$500e^{kt} = 10\\,000$, so $e^{kt} = 20$",
       "r": "Divide by $500$.",
       "m": "M1"
      },
      {
       "w": "$t = \\dfrac{\\ln 20}{k}$",
       "r": "Take $\\ln$ of both sides.",
       "m": "M1",
       "rules": [
        [
         "Logarithm undoes exponential",
         "$\\log_b(b^x) = x$ and $b^{\\log_b x} = x$ for $x > 0$",
         "$\\ln e^{kt} = kt$"
        ]
       ],
       "y": "The two functions are inverses, so each cancels the other."
      },
      {
       "w": "$t = 8.73$ hours",
       "r": "Divide by the unrounded value of $k$.",
       "m": "A1"
      },
      {
       "f": "[[plot 0 10 0 12000 | fn 500*e^(0.34320x) | ha 10000 | xl t | yl N | step 2 2000]]",
       "c": ""
      },
      {
       "k": "Reading the model at that time shows about ten thousand."
      }
     ],
     "ans": "$t = 8.73$ hours"
    }
   ],
   "marks": 7,
   "pages": [
    10
   ],
   "calc": true
  },
  {
   "id": "a4-b-s-f11",
   "type": "frq",
   "level": "Multistage",
   "title": "A moved exponential",
   "stem": "Let $f(x) = 3 \\cdot 2^x - 6$.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "State the range, the asymptote and the $x$-intercept of $f$.",
     "sol": [
      {
       "p": "The power is positive, and zero output gives the intercept."
      },
      {
       "w": "$3 \\cdot 2^x > 0$, so $f(x) > -6$",
       "r": "Bound the output.",
       "m": "A1",
       "rules": [
        [
         "Exponential function",
         "$y = ab^x$, where $a$ is the value at $x = 0$ and $b$ is the multiplier",
         "base $2$"
        ]
       ],
       "y": "Each step of $1$ in $x$ multiplies $y$ by $b$ once more, and $b^0 = 1$ leaves $a$ at the start."
      },
      {
       "w": "Asymptote $y = -6$",
       "r": "The power tends to $0$.",
       "m": "A1",
       "rules": [
        [
         "Exponential asymptote",
         "$y = ab^x + k$ has the horizontal asymptote $y = k$",
         "$k = -6$"
        ]
       ],
       "y": "The power $b^x$ gets as close to $0$ as you like but never reaches it, so $y$ gets close to $k$."
      },
      {
       "w": "$2^x = 2$, so $(1, 0)$",
       "r": "Solve $f(x) = 0$.",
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
       "k": "The curve passes through $(1, 0)$ because the two terms cancel."
      }
     ],
     "ans": "$f(x) > -6$, $y = -6$, $(1, 0)$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Find $f^{-1}(x)$ and its domain.",
     "sol": [
      {
       "p": "Isolate the power and take a logarithm."
      },
      {
       "w": "$x = 3 \\cdot 2^y - 6$, so $2^y = \\dfrac{x + 6}{3}$",
       "r": "Swap and isolate.",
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
       "w": "$f^{-1}(x) = \\log_2 \\dfrac{x + 6}{3}$",
       "r": "Write as a logarithm.",
       "m": "A1",
       "rules": [
        [
         "Meaning of a logarithm",
         "$\\log_b c = a$ exactly when $b^a = c$, with $b > 0$, $b \\ne 1$, $c > 0$",
         "base $2$"
        ]
       ],
       "y": "A logarithm is the exponent that the base needs to make $c$."
      },
      {
       "w": "Domain $x > -6$",
       "r": "The range of $f$.",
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
       "k": "The pair $(2, 6)$ reverses correctly to $(6, 2)$."
      }
     ],
     "ans": "$f^{-1}(x) = \\log_2 \\dfrac{x + 6}{3}$, $x > -6$"
    },
    {
     "label": "c",
     "marks": 3,
     "text": "Solve $f^{-1}(x) = 3$, and sketch $f$ and $f^{-1}$ on one diagram.",
     "sol": [
      {
       "p": "An inverse value of $3$ means $x$ is $f$ at $3$."
      },
      {
       "w": "$x = f(3)$",
       "r": "Apply $f$ to both sides of the equation.",
       "m": "M1"
      },
      {
       "w": "$= 3 \\cdot 2^3 - 6 = 18$",
       "r": "Work out $f$ at $3$.",
       "m": "A1",
       "rules": [
        [
         "Inverse functions",
         "$f(g(x)) = x$ and $g(f(x)) = x$",
         "$f(f^{-1}(x)) = x$"
        ]
       ],
       "y": "Each function undoes the other, so doing both brings back the starting number."
      },
      {
       "w": "[[plot -8 8 -8 8 | fn 3*2^x-6 | fn ln((x+6)/3)/ln(2) | fd x | ha -6 | vd -6 | pt 1,0 se (1, 0) | pt 0,1 nw (0, 1)]]",
       "r": "The two graphs mirror each other in y = x.",
       "m": "A1",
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
       "k": "Reversing the substitution, the argument $8$ has logarithm $3$."
      }
     ],
     "ans": "$x = 18$"
    }
   ],
   "marks": 9,
   "pages": [
    3,
    4,
    7
   ],
   "calc": false
  },
  {
   "id": "a4-b-s-f12",
   "type": "frq",
   "level": "Multistage",
   "title": "Power and line",
   "stem": "Let $f(x) = 3^x$ and $g(x) = 2x - 1$.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Solve $(f \\circ g)(x) = 27$.",
     "sol": [
      {
       "p": "Build the composition and match bases."
      },
      {
       "w": "$3^{2x - 1} = 27 = 3^3$",
       "r": "Substitute $g$ into $f$.",
       "m": "M1",
       "rules": [
        [
         "Composite function",
         "$(f \\circ g)(x) = f(g(x))$",
         "inside $2x - 1$"
        ]
       ],
       "y": "The inside function runs first, and its output becomes the input of the outside one."
      },
      {
       "w": "$2x - 1 = 3$",
       "r": "Compare exponents.",
       "m": "M1",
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
       "w": "$x = 2$",
       "r": "Add $1$, then divide by $2$.",
       "m": "A1"
      },
      {
       "k": "Inner value $3$ then outer value $27$, as required."
      }
     ],
     "ans": "$x = 2$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Solve $(g \\circ f)(x) = 53$.",
     "sol": [
      {
       "p": "Now the line acts on the power."
      },
      {
       "w": "$2 \\cdot 3^x - 1 = 53$",
       "r": "Substitute $f$ into $g$.",
       "m": "M1",
       "rules": [
        [
         "Composite function",
         "$(f \\circ g)(x) = f(g(x))$",
         "inside $3^x$"
        ]
       ],
       "y": "The inside function runs first, and its output becomes the input of the outside one."
      },
      {
       "w": "$3^x = 27$",
       "r": "Isolate the power.",
       "m": "A1"
      },
      {
       "w": "$x = 3$",
       "r": "Since $27 = 3^3$.",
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
       "k": "The inner power is $27$ and the line then gives $53$."
      }
     ],
     "ans": "$x = 3$"
    },
    {
     "label": "c",
     "marks": 4,
     "text": "Solve $f(2x) - 6f(x) - 27 = 0$.",
     "sol": [
      {
       "p": "Since $f(2x)$ is the square of $f(x)$, this is a quadratic."
      },
      {
       "w": "Let $u$ be $3^x$, so $u^2 - 6u - 27 = 0$",
       "r": "Use $3^{2x} = (3^x)^2$.",
       "m": "M1",
       "rules": [
        [
         "Power of a power",
         "$(a^m)^n = a^{mn}$",
         "$3^{2x} = (3^x)^2$"
        ]
       ],
       "y": "$(x^2)^3$ is three copies of $x^2$, so there are $2 \\times 3 = 6$ factors of $x$."
      },
      {
       "w": "$(u - 9)(u + 3) = 0$",
       "r": "Find two numbers with product $-27$ and sum $-6$.",
       "m": "M1",
       "rules": [
        [
         "Factoring a trinomial",
         "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
         "$-9$ and $3$"
        ]
       ],
       "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
      },
      {
       "w": "$3^x = 9$, since $3^x > 0$",
       "r": "Reject $-3$.",
       "m": "R1"
      },
      {
       "w": "$x = 2$",
       "r": "Since $9 = 3^2$.",
       "m": "A1"
      },
      {
       "k": "Substituting back: $81 - 54 - 27$ leaves nothing."
      }
     ],
     "ans": "$x = 2$"
    }
   ],
   "marks": 10,
   "pages": [
    2,
    8,
    9
   ],
   "calc": true
  },
  {
   "id": "a4-b-s-f13",
   "type": "frq",
   "level": "Multistage",
   "title": "A car and a savings plan",
   "stem": "A car costs $24\\,000$ dollars and loses $12\\%$ of its value each year. A savings account holds $9000$ dollars at $6\\%$ a year, compounded monthly.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write expressions for the car's value $C$ and the savings $S$ after $t$ years.",
     "sol": [
      {
       "p": "One quantity decays and the other grows by months."
      },
      {
       "w": "$C = 24\\,000(0.88)^t$",
       "r": "A loss of $12\\%$ leaves $0.88$.",
       "m": "A1",
       "rules": [
        [
         "Exponential decay",
         "$y = a(1 - r)^t$, where $r$ is the rate as a decimal",
         "$b = 0.88$"
        ]
       ],
       "y": "Losing the fraction $r$ leaves $1 - r$ of the amount after each period."
      },
      {
       "w": "$S = 9000(1.005)^{12t}$",
       "r": "The monthly rate is $0.005$.",
       "m": "A1",
       "rules": [
        [
         "Compound interest",
         "$A = P\\left(1 + \\dfrac{r}{n}\\right)^{nt}$",
         "$k = 12$"
        ]
       ],
       "y": "Each of the $n$ periods in a year adds the fraction $\\dfrac{r}{n}$, so the amount is multiplied by $1 + \\dfrac{r}{n}$ once in every period."
      },
      {
       "k": "At $t = 0$ these give $24\\,000$ and $9000$."
      }
     ],
     "ans": "$C = 24\\,000(0.88)^t$, $S = 9000(1.005)^{12t}$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Find the value of each after $5$ years.",
     "sol": [
      {
       "p": "Substitute the time into both."
      },
      {
       "w": "$C = 24\\,000(0.88)^5$",
       "r": "Put $t = 5$ into the car's value.",
       "m": "M1"
      },
      {
       "w": "$= 12\\,665.57$",
       "r": "Round to the nearest cent.",
       "m": "A1",
       "rules": [
        [
         "Exponential function",
         "$y = ab^x$, where $a$ is the value at $x = 0$ and $b$ is the multiplier",
         "$t = 5$"
        ]
       ],
       "y": "Each step of $1$ in $x$ multiplies $y$ by $b$ once more, and $b^0 = 1$ leaves $a$ at the start."
      },
      {
       "w": "$S = 9000(1.005)^{60} = 12\\,139.65$",
       "r": "Use $60$ monthly periods for the savings.",
       "m": "A1",
       "rules": [
        [
         "Keep unrounded values",
         "store a value and use every digit until the final answer",
         "$t = 5$"
        ]
       ],
       "y": "A small rounding error grows when the number is multiplied or raised to a power."
      },
      {
       "k": "The car is still worth a little more."
      }
     ],
     "ans": "Car $12\\,665.57$, savings $12\\,139.65$"
    },
    {
     "label": "c",
     "marks": 4,
     "text": "Find when the savings first equal the car's value.",
     "sol": [
      {
       "p": "Set the expressions equal and take logarithms to free $t$."
      },
      {
       "w": "$9000(1.005)^{12t} = 24\\,000(0.88)^t$",
       "r": "Set equal.",
       "m": "M1"
      },
      {
       "w": "$\\ln 9000 + 12t\\ln 1.005 = \\ln 24\\,000 + t\\ln 0.88$",
       "r": "Take $\\ln$ of both sides.",
       "m": "M1"
      },
      {
       "w": "$t(12\\ln 1.005 - \\ln 0.88) = \\ln \\dfrac{24\\,000}{9000}$",
       "r": "Collect the $t$ terms.",
       "m": "A1",
       "rules": [
        [
         "Power law of logarithms",
         "$\\log a^n = n \\log a$",
         "on each side"
        ]
       ],
       "y": "A logarithm counts factors, and $n$ copies of $a$ carry $n$ times as many."
      },
      {
       "w": "$t = 5.23$ years",
       "r": "Divide and evaluate.",
       "m": "A1"
      },
      {
       "f": "[[plot 0 8 6000 26000 | fn 24000*0.88^x | fn 9000*1.005^(12x) | xl t | yl value | step 1 4000]]",
       "c": ""
      },
      {
       "k": "At $t = 5.23$ both are near $12\\,300$."
      }
     ],
     "ans": "$t = 5.23$ years"
    }
   ],
   "marks": 9,
   "pages": [
    5,
    6,
    10
   ],
   "calc": true
  }
 ]
};
