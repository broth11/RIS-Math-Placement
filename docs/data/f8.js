window.UNITS=window.UNITS||{};
window.UNITS.f8={
 "id": "f8",
 "no": 8,
 "title": "Graphing Quadratic Functions",
 "pages": [
  {
   "n": 1,
   "title": "Graphing y = ax²",
   "skills": "Graphing $y = ax^2$",
   "topic": "Quadratic graphs",
   "uses": [],
   "goal": "See how the number $a$ changes the shape and direction of a parabola.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "f8-p1-m1",
     "type": "mcq",
     "kind": "Definition",
     "stem": "The graph of $y = x^2$ is a",
     "opts": [
      {
       "t": "parabola with vertex $(0, 0)$",
       "fb": "It is symmetric about the $y$-axis.",
       "ok": true
      },
      {
       "t": "curve that is always falling",
       "fb": "It falls, then rises.",
       "ok": false,
       "y": "It falls only to the left of the vertex and climbs on the right."
      },
      {
       "t": "V shape",
       "fb": "That is $y = |x|$.",
       "ok": false,
       "y": "A V has two straight arms and a sharp corner, while this curve is rounded."
      },
      {
       "t": "line through the origin",
       "fb": "A squared term gives a curve.",
       "ok": false,
       "y": "A line needs equal rises for equal steps, and squares do not give that."
      }
     ],
     "sol": [
      {
       "p": "A few points show the shape, because opposite inputs have the same square."
      },
      {
       "f": "[[plot -4 4 -1 9 | fn x^2 | pt 0,0 se (0, 0)]]",
       "c": ""
      },
      {
       "w": "Vertex $(0,0)$, axis $x = 0$",
       "r": "Recall the basic parabola."
      },
      {
       "k": "$(-3)^2$ and $3^2$ are both $9$, so the two sides mirror each other."
      }
     ],
     "marks": 1
    },
    {
     "id": "f8-p1-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Compared with $y = x^2$, the graph of $y = -3x^2$ is",
     "opts": [
      {
       "t": "narrower and opens downward",
       "fb": "$|a| = 3 > 1$ and $a < 0$.",
       "ok": true
      },
      {
       "t": "wider and opens downward",
       "fb": "A larger $|a|$ makes it narrower.",
       "ok": false,
       "y": "Thought a bigger number spreads the curve, when it makes it drop faster."
      },
      {
       "t": "shifted down $3$",
       "fb": "That is $y = x^2 - 3$.",
       "ok": false,
       "y": "Treated the multiplier $-3$ as a number taken away."
      },
      {
       "t": "narrower and opens upward",
       "fb": "A negative $a$ opens downward.",
       "ok": false,
       "y": "Ignored the minus sign, which turns every height negative."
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
     "id": "f8-p1-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student says $y = \\dfrac13 x^2$ is narrower than $y = x^2$ because of the fraction. What is true?",
     "opts": [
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
      },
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
     "id": "f8-p1-f1",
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
     "id": "f8-p1-f2",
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
     "id": "f8-p1-f3",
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
   "n": 2,
   "title": "The focus of a parabola",
   "skills": "Focus of a parabola",
   "topic": "Quadratic graphs",
   "uses": [
    1
   ],
   "goal": "Connect $y = ax^2$ with the focus $(0, p)$.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "f8-p2-m1",
     "type": "mcq",
     "kind": "Definition",
     "stem": "A parabola with vertex $(0, 0)$ and focus $(0, p)$ has equation\n\n[[plot -6 6 -3 6 | noxt | noyt | fn x^2/8 | pt 0,2 ne focus (0, p) | tag 0,0 se vertex]]",
     "opts": [
      {
       "t": "$y = 4p x^2$",
       "fb": "The $4p$ goes in the denominator.",
       "ok": false,
       "y": "Put $4p$ on top, so the curve would get narrower as the focus moved away."
      },
      {
       "t": "$y = x^2 + p$",
       "fb": "That shifts the vertex.",
       "ok": false,
       "y": "Added $p$ to the output, which moves the vertex off the origin."
      },
      {
       "t": "$y = p x^2$",
       "fb": "There is a factor of $4$.",
       "ok": false,
       "y": "Used $p$ itself as the multiplier and lost the $4$."
      },
      {
       "t": "$y = \\dfrac{1}{4p} x^2$",
       "fb": "The focus and $a$ are linked by $a = \\tfrac{1}{4p}$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "The focus sits on the axis, and its height $p$ fixes how wide the bowl is."
      },
      {
       "w": "$a = \\dfrac{1}{4p}$",
       "r": "Recall the focus formula.",
       "rules": [
        [
         "Focus of a parabola",
         "$y = \\dfrac{1}{4p}x^2$ has its focus at $(0, p)$",
         "in $y = ax^2$ the multiplier is $a = \\dfrac{1}{4p}$"
        ]
       ],
       "y": "Each point of the curve is as far from the focus as from the line $y = -p$, and squaring that condition gives this equation."
      },
      {
       "k": "At height $y = p$ the equation gives $x = \\pm 2p$, and such a point is $2p$ from both the focus and the line $y = -p$."
      }
     ],
     "marks": 1
    },
    {
     "id": "f8-p2-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Where is the focus of $y = \\dfrac{1}{8} x^2$?",
     "opts": [
      {
       "t": "$(0, 2)$",
       "fb": "$\\tfrac{1}{4p} = \\tfrac18$ gives $p = 2$.",
       "ok": true
      },
      {
       "t": "$(2, 0)$",
       "fb": "The focus is on the $y$-axis.",
       "ok": false,
       "y": "Put the focus sideways, off the axis of symmetry."
      },
      {
       "t": "$(0, \\tfrac18)$",
       "fb": "That is $a$, not $p$.",
       "ok": false,
       "y": "Copied the multiplier, although the focus height has to be worked out from it."
      },
      {
       "t": "$(0, 8)$",
       "fb": "Solve $4p = 8$.",
       "ok": false,
       "y": "Took $8$ to be $p$, but $8$ is $4p$."
      }
     ],
     "sol": [
      {
       "p": "Match $\\dfrac18$ with $\\dfrac{1}{4p}$ and solve for the focus height $p$."
      },
      {
       "f": "[[plot -8 8 -3 9 | fn x^2/8 | pt 0,2 ne (0, 2)]]",
       "c": "The focus is inside the curve, 2 units above the vertex."
      },
      {
       "w": "$4p = 8$, so $p = 2$",
       "r": "Match the formula.",
       "rules": [
        [
         "Focus of a parabola",
         "$y = \\dfrac{1}{4p}x^2$ has its focus at $(0, p)$",
         "$\\dfrac{1}{4p} = \\dfrac18$"
        ]
       ],
       "y": "Each point of the curve is as far from the focus as from the line $y = -p$, and squaring that condition gives this equation."
      },
      {
       "k": "The point $(4, 2)$ is on the curve: it is $4$ from $(0, 2)$ and $4$ above the line $y = -2$."
      }
     ],
     "marks": 1
    },
    {
     "id": "f8-p2-m3",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "The focus of a parabola moves farther from the vertex. The parabola becomes",
     "opts": [
      {
       "t": "a line",
       "fb": "It stays a parabola.",
       "ok": false,
       "y": "However far the focus goes, the equation still has a squared term."
      },
      {
       "t": "turned downward",
       "fb": "The focus is still above.",
       "ok": false,
       "y": "A focus above the vertex always goes with a curve that opens upward."
      },
      {
       "t": "narrower",
       "fb": "A larger $p$ gives a smaller $a$.",
       "ok": false,
       "y": "Got the link backwards, since $p$ is in the denominator of $\\dfrac{1}{4p}$."
      },
      {
       "t": "wider",
       "fb": "$a = \\tfrac{1}{4p}$ gets smaller.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Follow what happens to $a = \\dfrac{1}{4p}$ as the focus height $p$ grows."
      },
      {
       "f": "[[plot -6 6 -1 8 | fn x^2/4 | fd x^2/12 | pt 0,1 e | pt 0,3 e]]",
       "c": "The solid curve has focus (0, 1). The dashed curve has focus (0, 3) and is wider."
      },
      {
       "w": "Larger $p$ means smaller $a$",
       "r": "Link $p$ and $a$.",
       "rules": [
        [
         "Focus of a parabola",
         "$y = \\dfrac{1}{4p}x^2$ has its focus at $(0, p)$",
         "$p$ is in the denominator of $a$"
        ],
        [
         "Stretching a graph",
         "$y = a\\,f(x)$: $|a| > 1$ stretches it, $0 < |a| < 1$ flattens it",
         "a smaller positive $a$ flattens the curve"
        ]
       ],
       "y": "Each point of the curve is as far from the focus as from the line $y = -p$, and squaring that condition gives this equation.\nEvery height is multiplied by $a$ while the inputs stay where they are."
      },
      {
       "k": "Moving the focus from height $1$ to height $3$ lowers the curve at $x = 6$ from $9$ to $3$."
      }
     ],
     "marks": 1
    },
    {
     "id": "f8-p2-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Write the equation",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Write the parabola with vertex $(0,0)$ and focus $(0, 6)$.",
       "sol": [
        {
         "p": "The focus gives its height $p$ at once, and $p$ gives the multiplier of $x^2$."
        },
        {
         "w": "Number on $x^2$: $\\dfrac{1}{4(6)}$",
         "r": "Use $a = \\tfrac{1}{4p}$.",
         "m": "M1",
         "rules": [
          [
           "Focus of a parabola",
           "$y = \\dfrac{1}{4p}x^2$ has its focus at $(0, p)$",
           "$p = 6$"
          ]
         ],
         "y": "Each point of the curve is as far from the focus as from the line $y = -p$, and squaring that condition gives this equation."
        },
        {
         "w": "$y = \\dfrac{1}{24} x^2$",
         "r": "Write the equation.",
         "m": "A1"
        },
        {
         "f": "[[plot -14 14 -3 11 | fn x^2/24 | pt 0,6 ne (0, 6)]]",
         "c": ""
        },
        {
         "k": "At height $6$ the equation gives $x^2 = 144$, so the curve is $12$ from the axis, twice the focus height."
        }
       ],
       "ans": "$y = \\tfrac{1}{24}x^2$"
      }
     ],
     "marks": 2
    },
    {
     "id": "f8-p2-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Find the focus",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find the focus of $y = \\dfrac{5}{12} x^2$.",
       "sol": [
        {
         "p": "Call the height of the focus $p$. The multiplier is a fraction, so flip both sides to free $p$."
        },
        {
         "w": "$\\dfrac{1}{4p} = \\dfrac{5}{12}$",
         "r": "Match the coefficient.",
         "m": "M1",
         "rules": [
          [
           "Focus of a parabola",
           "$y = \\dfrac{1}{4p}x^2$ has its focus at $(0, p)$",
           "the multiplier of $x^2$ is $\\dfrac{5}{12}$"
          ]
         ],
         "y": "Each point of the curve is as far from the focus as from the line $y = -p$, and squaring that condition gives this equation."
        },
        {
         "w": "$4p = \\dfrac{12}{5}$",
         "r": "Take reciprocals.",
         "m": "M1"
        },
        {
         "w": "Focus $\\left(0, \\dfrac35\\right)$",
         "r": "Divide by $4$.",
         "m": "A1"
        },
        {
         "f": "[[plot -4 4 -1 5 | fn 5/12*x^2 | pt 0,0.6 ne (0, p) = (0, ⅗)]]",
         "c": ""
        },
        {
         "k": "Put $p = \\dfrac35$ back: $4p = 2.4$ and $\\dfrac{1}{2.4} = \\dfrac{5}{12}$."
        }
       ],
       "ans": "$(0, \\tfrac35)$"
      }
     ],
     "marks": 3
    },
    {
     "id": "f8-p2-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "A solar cooker",
     "stem": "A solar cooker is a parabolic bowl with vertex at the origin. The pot sits at the focus, $25$ cm above the vertex.\n\n[[plot -50 50 -5 35 | fn x^2/100 ; -40 40 | pt 0,25 e pot (0, 25) | xl x (cm) | yl y (cm)]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Write the equation of the bowl.",
       "sol": [
        {
         "p": "The pot is at the focus, so its height of $25$ cm fixes the shape of the bowl."
        },
        {
         "w": "Number on $x^2$: $\\dfrac{1}{4(25)} = \\dfrac{1}{100}$",
         "r": "Use the focus height in the focus formula.",
         "m": "M1",
         "rules": [
          [
           "Focus of a parabola",
           "$y = \\dfrac{1}{4p}x^2$ has its focus at $(0, p)$",
           "the distance from the vertex to the focus is $25$"
          ]
         ],
         "y": "Each point of the curve is as far from the focus as from the line $y = -p$, and squaring that condition gives this equation."
        },
        {
         "w": "$y = \\dfrac{1}{100} x^2$",
         "r": "Write the equation.",
         "m": "A1"
        },
        {
         "k": "At the pot's height, $y = 25$, the equation gives $x = \\pm 50$, which is twice the focus distance."
        }
       ],
       "ans": "$y = \\tfrac{1}{100}x^2$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "The bowl is $80$ cm wide. How deep is it?",
       "sol": [
        {
         "p": "The depth is the height of the rim, and the rim is half the width from the axis."
        },
        {
         "f": "[[plot -50 50 -5 35 | fn x^2/100 ; -40 40 | pt 0,25 e pot | guide -40,16 40,16 | pt 40,16 ne (40, ?) | xl x (cm) | yl y (cm)]]",
         "c": "The edge of the bowl is 40 cm from the axis."
        },
        {
         "w": "Half the width is $40$ cm",
         "r": "The bowl is symmetric.",
         "m": "M1",
         "rules": [
          [
           "Symmetry of a parabola",
           "points at the same height are equally far from the axis, so the axis is $x = \\dfrac{p + q}{2}$",
           "the axis runs down the middle of the bowl"
          ]
         ],
         "y": "A parabola folds onto itself along its axis, so each point has a partner straight across."
        },
        {
         "w": "$y = \\dfrac{1600}{100}$",
         "r": "Substitute $x = 40$.",
         "m": "M1"
        },
        {
         "w": "$16$ cm",
         "r": "Work out the value.",
         "m": "A1"
        },
        {
         "k": "A bowl $16$ cm deep has its rim below the pot, which sits at $25$ cm, as the picture shows."
        }
       ],
       "ans": "$16$ cm"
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
   "title": "Graphing y = ax² + c",
   "skills": "Graphing $y = ax^2 + c$",
   "topic": "Quadratic graphs",
   "uses": [
    1
   ],
   "goal": "Shift a parabola up or down and find where it crosses the axes.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "f8-p3-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "How does the graph of $y = x^2 - 7$ compare with $y = x^2$?",
     "opts": [
      {
       "t": "It is narrower",
       "fb": "$a$ is still $1$.",
       "ok": false,
       "y": "Only a number that multiplies $x^2$ can change the width."
      },
      {
       "t": "It is shifted right $7$",
       "fb": "The change is to the output.",
       "ok": false,
       "y": "A sideways move needs the change inside the square, as in $(x - 7)^2$."
      },
      {
       "t": "It is shifted up $7$",
       "fb": "Subtracting lowers it.",
       "ok": false,
       "y": "Taking $7$ from an output lowers the point instead of raising it."
      },
      {
       "t": "It is shifted down $7$",
       "fb": "Every $y$-value is $7$ less.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "The $-7$ is applied after squaring, so it acts on the height only."
      },
      {
       "f": "[[plot -5 5 -8 6 | fn x^2-7 | fd x^2 | arr 0,0 0,-6.6]]",
       "c": "Every point of the dashed curve y = x² moves down 7."
      },
      {
       "w": "The constant $-7$ moves the graph down",
       "r": "Look at the constant.",
       "rules": [
        [
         "Shifting a graph",
         "$f(x) + k$ moves it up $k$, and $f(x - h)$ moves it right $h$",
         "every output of $x^2$ has $7$ taken off"
        ]
       ],
       "y": "Adding outside changes each output; taking from $x$ makes the same output happen later."
      },
      {
       "k": "The vertex drops from $(0, 0)$ to $(0, -7)$, and $(2, 4)$ drops to $(2, -3)$."
      }
     ],
     "marks": 1
    },
    {
     "id": "f8-p3-m2",
     "type": "mcq",
     "kind": "First step",
     "stem": "To find the $x$-intercepts of $y = x^2 - 9$,",
     "opts": [
      {
       "t": "add $9$ to $x$",
       "fb": "Solve $x^2 = 9$.",
       "ok": false,
       "y": "The $9$ is added to both sides of the equation, not to $x$ itself."
      },
      {
       "t": "halve $9$",
       "fb": "A square root is needed.",
       "ok": false,
       "y": "Halving undoes doubling, not squaring."
      },
      {
       "t": "set $y = 0$ and solve $x^2 = 9$",
       "fb": "Then $x = \\pm 3$.",
       "ok": true
      },
      {
       "t": "set $x = 0$",
       "fb": "That gives the $y$-intercept.",
       "ok": false,
       "y": "$x = 0$ is the $y$-axis, so that finds where the curve crosses it."
      }
     ],
     "sol": [
      {
       "p": "A point on the $x$-axis has height $0$, so put $y = 0$."
      },
      {
       "f": "[[plot -5 5 -10 6 | fn x^2-9 | pt -3,0 ne (−3, 0) | pt 3,0 nw (3, 0)]]",
       "c": ""
      },
      {
       "w": "$x^2 - 9 = 0$",
       "r": "Set the output to zero.",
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
       "k": "Both $3^2 - 9$ and $(-3)^2 - 9$ come to $0$."
      }
     ],
     "marks": 1
    },
    {
     "id": "f8-p3-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student says $y = -x^2 - 1$ crosses the $x$-axis twice. What is true?",
     "opts": [
      {
       "t": "It never crosses: its highest point is $(0, -1)$",
       "fb": "$-x^2 - 1 < 0$ for all $x$.",
       "ok": true
      },
      {
       "t": "It crosses at $0$",
       "fb": "At $x = 0$, $y = -1$.",
       "ok": false,
       "y": "Putting $x = 0$ gives the crossing with the other axis."
      },
      {
       "t": "It crosses once",
       "fb": "The vertex is below the axis.",
       "ok": false,
       "y": "A single touch needs the vertex on the axis, and this vertex is at height $-1$."
      },
      {
       "t": "It crosses at $\\pm 1$",
       "fb": "At $x = 1$, $y = -2$.",
       "ok": false,
       "y": "At $x = 1$ and $x = -1$ the height is $-2$, not $0$."
      }
     ],
     "sol": [
      {
       "p": "Find the greatest height the curve reaches and compare it with the $x$-axis."
      },
      {
       "f": "[[plot -4 4 -8 3 | fn -x^2-1 | tag 0.1,-1 n (0, −1)]]",
       "c": ""
      },
      {
       "w": "$-x^2 - 1 \\le -1$",
       "r": "Find the largest value.",
       "rules": [
        [
         "A square is never negative",
         "$u^2 \\ge 0$ for every real number $u$",
         "so $-x^2$ is never positive"
        ]
       ],
       "y": "A positive times a positive is positive, and so is a negative times a negative."
      },
      {
       "k": "Setting $y = 0$ would need $x^2 = -1$, which no real number satisfies."
      }
     ],
     "marks": 1
    },
    {
     "id": "f8-p3-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Vertex and intercept",
     "stem": "Let $y = x^2 + 3$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Give the vertex and the $y$-intercept.",
       "sol": [
        {
         "p": "With no $x$ term, the curve is $y = x^2$ moved straight up or down."
        },
        {
         "w": "Vertex $(0, 3)$",
         "r": "A parabola $ax^2 + c$ has vertex $(0, c)$.",
         "m": "A1",
         "rules": [
          [
           "Shifting a graph",
           "$f(x) + k$ moves it up $k$, and $f(x - h)$ moves it right $h$",
           "$x^2 + 3$ lifts $y = x^2$ by $3$"
          ]
         ],
         "y": "Adding outside changes each output; taking from $x$ makes the same output happen later."
        },
        {
         "w": "$y$-intercept $3$",
         "r": "Set $x = 0$.",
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
         "f": "[[plot -4 4 -1 11 | fn x^2+3 | pt 0,3 se (0, 3)]]",
         "c": ""
        },
        {
         "k": "Other inputs give more than $3$, for example $y = 4$ at $x = 1$, so $(0, 3)$ is the lowest point."
        }
       ],
       "ans": "$(0, 3)$, $3$"
      }
     ],
     "marks": 2
    },
    {
     "id": "f8-p3-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Zeros",
     "stem": "Let $y = -2x^2 + 8$.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find the $x$-intercepts.",
       "sol": [
        {
         "p": "The $x$-intercepts are where the height is $0$. Get $x^2$ alone before taking roots."
        },
        {
         "w": "$-2x^2 + 8 = 0$",
         "r": "Set $y = 0$.",
         "m": "M1",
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
         "w": "$x^2 = 4$",
         "r": "Subtract $8$ and divide by $-2$.",
         "m": "M1"
        },
        {
         "w": "$x = \\pm 2$",
         "r": "Take both square roots.",
         "m": "A1",
         "rules": [
          [
           "Solving with even powers",
           "if $x^n = k$, $n$ is even and $k > 0$, then $x = \\pm\\sqrt[n]{k}$",
           "$x^2 = 4$ has a positive and a negative root"
          ]
         ],
         "y": "An even power removes the sign, so a positive and a negative number both give $k$."
        },
        {
         "k": "Factored, $-2(x - 2)(x + 2)$ is zero at exactly these two inputs."
        }
       ],
       "ans": "$x = \\pm 2$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "State the maximum value and the range.",
       "sol": [
        {
         "p": "The curve opens downward, so its vertex is the top and no output goes higher."
        },
        {
         "w": "Maximum $8$ at $x = 0$",
         "r": "The graph opens downward.",
         "m": "A1",
         "rules": [
          [
           "Which way a parabola opens",
           "$y = ax^2 + \\cdots$: $a > 0$ opens upward, $a < 0$ opens downward",
           "$a = -2$ is negative"
          ]
         ],
         "y": "Far from the axis the $x^2$ term outweighs the others, so its sign sets the direction of both ends."
        },
        {
         "w": "$y \\le 8$",
         "r": "All outputs are at most $8$.",
         "m": "A1",
         "rules": [
          [
           "Domain and range",
           "domain: all the inputs ($x$-values); range: all the outputs ($y$-values)",
           "the range lists the outputs"
          ]
         ],
         "y": "The domain is read along the horizontal axis and the range along the vertical one."
        },
        {
         "f": "[[plot -4 4 -6 10 | fn -2x^2+8 | pt -2,0 nw (−2, 0) | pt 2,0 ne (2, 0) | pt 0,8 ne (0, 8)]]",
         "c": ""
        },
        {
         "k": "The values at $x = 1$ and $x = 3$ are $6$ and $-10$, both under the top."
        }
       ],
       "ans": "$8$, $y \\le 8$"
      }
     ],
     "marks": 5
    },
    {
     "id": "f8-p3-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "A dropped ball",
     "stem": "A ball is dropped from $80$ m. Its height after $t$ seconds is $h = 80 - 5t^2$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "When does it hit the ground?",
       "sol": [
        {
         "p": "The ground is height $0$, so find the time at which $h = 0$."
        },
        {
         "w": "$80 - 5t^2 = 0$, so $t^2 = 16$",
         "r": "Set $h = 0$.",
         "m": "M1"
        },
        {
         "w": "$t = 4$ s",
         "r": "Time is positive.",
         "m": "A1",
         "rules": [
          [
           "Solving with even powers",
           "if $x^n = k$, $n$ is even and $k > 0$, then $x = \\pm\\sqrt[n]{k}$",
           "$t = \\pm 4$, and only the positive time fits"
          ]
         ],
         "y": "An even power removes the sign, so a positive and a negative number both give $k$."
        },
        {
         "k": "The distance fallen in $4$ seconds is $5 \\times 16 = 80$ m, the whole starting height."
        }
       ],
       "ans": "$4$ s"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Find the domain and range that make sense.",
       "sol": [
        {
         "p": "The formula accepts any $t$, but the story only runs from the drop to the landing."
        },
        {
         "w": "$0 \\le t \\le 4$",
         "r": "From release to landing.",
         "m": "A1",
         "rules": [
          [
           "Domain and range",
           "domain: all the inputs ($x$-values); range: all the outputs ($y$-values)",
           "the domain is the set of times that happen"
          ]
         ],
         "y": "The domain is read along the horizontal axis and the range along the vertical one."
        },
        {
         "w": "$0 \\le h \\le 80$",
         "r": "From the ground to the start.",
         "m": "A1"
        },
        {
         "w": "Negative times and heights have no meaning here",
         "r": "Explain the limits.",
         "m": "R1"
        },
        {
         "f": "[[plot 0 5 0 90 | fn 80-5x^2 ; 0 4 | pt 0,80 ne (0, 80) | pt 4,0 ne (4, 0) | xl time (s) | yl height (m)]]",
         "c": ""
        },
        {
         "k": "Past the landing, at $t = 5$, the formula would give $-45$ m, a position under the ground."
        }
       ],
       "ans": "$0 \\le t \\le 4$, $0 \\le h \\le 80$"
      }
     ],
     "marks": 5
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 4,
   "title": "Shifting and reflecting parabolas",
   "skills": "Graphing $y = ax^2 + c$",
   "topic": "Quadratic graphs",
   "uses": [
    3
   ],
   "goal": "Read the vertex from $y = a(x - h)^2 + k$.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "f8-p4-m1",
     "type": "mcq",
     "kind": "Definition",
     "stem": "The vertex of $y = a(x - h)^2 + k$ is",
     "opts": [
      {
       "t": "$(-h, k)$",
       "fb": "The sign inside the bracket flips.",
       "ok": false,
       "y": "Copied the minus sign from the bracket into the coordinate."
      },
      {
       "t": "$(a, k)$",
       "fb": "$a$ sets the shape only.",
       "ok": false,
       "y": "$a$ multiplies the square, so it shapes the curve but does not place it."
      },
      {
       "t": "$(h, k)$",
       "fb": "The square is zero when $x = h$.",
       "ok": true
      },
      {
       "t": "$(k, h)$",
       "fb": "The coordinates are swapped.",
       "ok": false,
       "y": "Gave the height first, although the $x$-coordinate comes first."
      }
     ],
     "sol": [
      {
       "p": "Find the input that makes the bracket vanish. The height there is whatever remains."
      },
      {
       "f": "[[plot -1 7 -1 8 | fn 0.6*(x-3)^2+2 | guide 3,0 3,2 | guide 0,2 3,2 | pt 3,2 s (h, k) | noxt | noyt]]",
       "c": "The bracket is zero at $x = h$, and the height there is $k$."
      },
      {
       "w": "$(x - h)^2 = 0$ at $x = h$",
       "r": "Find where the square is zero.",
       "rules": [
        [
         "Vertex form",
         "$y = a(x - h)^2 + k$, with vertex $(h, k)$",
         "at $x = h$ the equation leaves $y = k$"
        ]
       ],
       "y": "$(x - h)^2$ is never negative and is $0$ only at $x = h$, so the turning point is there."
      },
      {
       "k": "Try numbers: $y = (x - 2)^2 + 1$ equals $1$ at $x = 2$, and $2$ at both $x = 1$ and $x = 3$."
      }
     ],
     "marks": 1
    },
    {
     "id": "f8-p4-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "What is the vertex of $y = (x + 6)^2$?",
     "opts": [
      {
       "t": "$(-6, 0)$",
       "fb": "$x + 6 = 0$ at $x = -6$.",
       "ok": true
      },
      {
       "t": "$(0, 6)$",
       "fb": "That is $x^2 + 6$.",
       "ok": false,
       "y": "A number added outside the square moves the curve up, but this $6$ is inside."
      },
      {
       "t": "$(6, 0)$",
       "fb": "The graph moves left, not right.",
       "ok": false,
       "y": "Read $+6$ as a move to the right."
      },
      {
       "t": "$(0, 36)$",
       "fb": "That is the $y$-intercept.",
       "ok": false,
       "y": "That point is where the curve crosses the $y$-axis, not where it is lowest."
      }
     ],
     "sol": [
      {
       "p": "The vertex is where the squared bracket is smallest, which is $0$."
      },
      {
       "f": "[[plot -10 3 -2 9 | fn (x+6)^2 | fd x^2 | pt -6,0 sw (−6, 0)]]",
       "c": "The dashed curve y = x² moves 6 units left."
      },
      {
       "w": "$x + 6 = 0$",
       "r": "Set the bracket to zero.",
       "rules": [
        [
         "Vertex form",
         "$y = a(x - h)^2 + k$, with vertex $(h, k)$",
         "$h = -6$ and $k = 0$, since $x + 6 = x - (-6)$"
        ]
       ],
       "y": "$(x - h)^2$ is never negative and is $0$ only at $x = h$, so the turning point is there."
      },
      {
       "k": "One step either side, at $x = -7$ and $x = -5$, the height is $1$ both times."
      }
     ],
     "marks": 1
    },
    {
     "id": "f8-p4-m3",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "$y = -(x - 5)^2 + 3$ has",
     "opts": [
      {
       "t": "a maximum value of $3$ at $x = 5$",
       "fb": "It opens downward.",
       "ok": true
      },
      {
       "t": "a minimum value of $-5$",
       "fb": "The vertex is $(5, 3)$.",
       "ok": false,
       "y": "The $-5$ inside the bracket places the axis, so it is not a height."
      },
      {
       "t": "a maximum value of $5$ at $x = 3$",
       "fb": "The coordinates are swapped.",
       "ok": false,
       "y": "Swapped the input with the output."
      },
      {
       "t": "a minimum value of $3$ at $x = 5$",
       "fb": "A negative leading sign opens it downward.",
       "ok": false,
       "y": "A minus sign in front makes the vertex the top, not the bottom."
      }
     ],
     "sol": [
      {
       "p": "The sign in front tells which kind of turning point it is, and the two numbers tell where."
      },
      {
       "f": "[[plot -1 10 -7 5 | fn -(x-5)^2+3 | pt 5,3 n (5, 3)]]",
       "c": ""
      },
      {
       "w": "$-(x-5)^2 \\le 0$",
       "r": "The squared term can only lower $y$.",
       "rules": [
        [
         "A square is never negative",
         "$u^2 \\ge 0$ for every real number $u$",
         "so $-(x - 5)^2$ is at most $0$"
        ]
       ],
       "y": "A positive times a positive is positive, and so is a negative times a negative."
      },
      {
       "k": "Neighbors of the turning point, $x = 4$ and $x = 6$, give $2$, one below $3$."
      }
     ],
     "marks": 1
    },
    {
     "id": "f8-p4-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Read the vertex",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Give the vertex and axis of symmetry of $y = (x - 4)^2 - 7$.",
       "sol": [
        {
         "p": "The equation is already in vertex form, so read it and mind the sign in the bracket."
        },
        {
         "w": "$(4, -7)$",
         "r": "Read $h$ and $k$.",
         "m": "A1",
         "rules": [
          [
           "Vertex form",
           "$y = a(x - h)^2 + k$, with vertex $(h, k)$",
           "$h = 4$ and $k = -7$"
          ]
         ],
         "y": "$(x - h)^2$ is never negative and is $0$ only at $x = h$, so the turning point is there."
        },
        {
         "w": "$x = 4$",
         "r": "The axis passes through the vertex.",
         "m": "A1"
        },
        {
         "f": "[[plot -1 9 -8 5 | fn (x-4)^2-7 | va 4 | pt 4,-7 se (4, −7)]]",
         "c": ""
        },
        {
         "k": "Inputs $3$ and $5$ both give $-6$, a matching pair either side of $x = 4$."
        }
       ],
       "ans": "$(4, -7)$, $x = 4$"
      }
     ],
     "marks": 2
    },
    {
     "id": "f8-p4-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Describe the change",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Describe how to get $y = -2(x + 1)^2 + 5$ from $y = x^2$.",
       "sol": [
        {
         "p": "Read each number in turn: the multiplier, then the bracket, then the constant."
        },
        {
         "w": "Reflect in the $x$-axis and stretch by $2$",
         "r": "Read $a = -2$.",
         "m": "A1",
         "rules": [
          [
           "Reflection in the x-axis",
           "$y = -f(x)$",
           "the minus sign changes the sign of every height"
          ],
          [
           "Stretching a graph",
           "$y = a\\,f(x)$: $|a| > 1$ stretches it, $0 < |a| < 1$ flattens it",
           "the $2$ doubles every height"
          ]
         ],
         "y": "Each point $(x, y)$ moves to $(x, -y)$, the same distance on the other side of the axis.\nEvery height is multiplied by $a$ while the inputs stay where they are."
        },
        {
         "w": "Shift left $1$",
         "r": "Read $x + 1$.",
         "m": "A1"
        },
        {
         "w": "Shift up $5$",
         "r": "Read $+5$.",
         "m": "A1",
         "rules": [
          [
           "Shifting a graph",
           "$f(x) + k$ moves it up $k$, and $f(x - h)$ moves it right $h$",
           "left by $1$, then up by $5$"
          ]
         ],
         "y": "Adding outside changes each output; taking from $x$ makes the same output happen later."
        },
        {
         "f": "[[plot -5 4 -5 9 | fn -2(x+1)^2+5 | fd x^2 | pt -1,5 ne (−1, 5)]]",
         "c": ""
        },
        {
         "k": "The point $(1, 1)$ on $y = x^2$ should land at $x = 0$ with height $-2(1) + 5 = 3$, and the new equation gives $3$ there."
        }
       ],
       "ans": "Reflect, stretch $2$, left $1$, up $5$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the $y$-intercept.",
       "sol": [
        {
         "p": "The graph meets the $y$-axis where the input is $0$."
        },
        {
         "w": "$y = -2(0 + 1)^2 + 5$",
         "r": "Set $x = 0$.",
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
         "w": "$3$",
         "r": "Work out the value.",
         "m": "A1"
        },
        {
         "k": "Expanded, the equation is $y = -2x^2 - 4x + 3$, and its constant term is $3$."
        }
       ],
       "ans": "$3$"
      }
     ],
     "marks": 5
    },
    {
     "id": "f8-p4-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Write the equation",
     "stem": "",
     "hint": "sketch",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "A parabola has vertex $(2, -3)$ and passes through $(4, 5)$. Write its equation.",
       "sol": [
        {
         "p": "The vertex supplies two of the three numbers, and the extra point finds the third."
        },
        {
         "f": "[[plot -2 6 -4 8 | fn 2(x-2)^2-3 | pt 2,-3 se (2, −3) | pt 4,5 e (4, 5) | tag 2,7 n y = a(x − 2)² − 3]]",
         "c": "Mark the vertex and the point. The curve opens upward, so expect $a$ to be positive."
        },
        {
         "w": "$y = a(x - 2)^2 - 3$",
         "r": "Use the vertex form.",
         "m": "M1",
         "rules": [
          [
           "Vertex form",
           "$y = a(x - h)^2 + k$, with vertex $(h, k)$",
           "$h = 2$ and $k = -3$, with $a$ still unknown"
          ]
         ],
         "y": "$(x - h)^2$ is never negative and is $0$ only at $x = h$, so the turning point is there."
        },
        {
         "w": "$5 = 4a - 3$, so $a = 2$",
         "r": "Substitute the point.",
         "m": "M1"
        },
        {
         "w": "$y = 2(x - 2)^2 - 3$",
         "r": "Write the equation.",
         "m": "A1"
        },
        {
         "k": "Going $2$ across from the vertex should climb $2 \\times 2^2 = 8$, and $-3 + 8 = 5$."
        }
       ],
       "ans": "$y = 2(x - 2)^2 - 3$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find another point on it with $y = 5$.",
       "sol": [
        {
         "p": "Heights repeat on the two sides of the axis, so step as far left of it as $(4, 5)$ is right."
        },
        {
         "f": "[[plot -2 6 -4 8 | fn 2(x-2)^2-3 | va 2 | pt 2,-3 se (2, −3) | pt 4,5 e (4, 5) | pt 0,5 w (0, 5)]]",
         "c": "The two points at y = 5 are the same distance from the axis of symmetry."
        },
        {
         "w": "By symmetry, $x = 2 - 2$",
         "r": "Reflect in the axis $x = 2$.",
         "m": "M1",
         "rules": [
          [
           "Symmetry of a parabola",
           "points at the same height are equally far from the axis, so the axis is $x = \\dfrac{p + q}{2}$",
           "$(4, 5)$ is $2$ units to the right of the axis"
          ]
         ],
         "y": "A parabola folds onto itself along its axis, so each point has a partner straight across."
        },
        {
         "w": "$(0, 5)$",
         "r": "Write the point.",
         "m": "A1"
        },
        {
         "k": "The new point works, because $2(0 - 2)^2 - 3$ comes to $8 - 3 = 5$."
        }
       ],
       "ans": "$(0, 5)$"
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
   "title": "Graphing y = ax² + bx + c",
   "skills": "Graphing $y = ax^2 + bx + c$",
   "topic": "Quadratic graphs",
   "uses": [
    3
   ],
   "goal": "Find the axis of symmetry, the vertex and the intercepts from standard form.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "f8-p5-m1",
     "type": "mcq",
     "kind": "First step",
     "stem": "The axis of symmetry of $y = ax^2 + bx + c$ is",
     "opts": [
      {
       "t": "$x = -\\dfrac{b}{2a}$",
       "fb": "It is halfway between the zeros.",
       "ok": true
      },
      {
       "t": "$x = c$",
       "fb": "$c$ is the $y$-intercept.",
       "ok": false,
       "y": "The constant only moves the curve up or down, so it cannot place the axis."
      },
      {
       "t": "$x = -\\dfrac{b}{a}$",
       "fb": "Divide by $2a$.",
       "ok": false,
       "y": "Divided by $a$ alone, which gives the sum of the zeros instead of their midpoint."
      },
      {
       "t": "$x = \\dfrac{b}{2a}$",
       "fb": "The sign is negative.",
       "ok": false,
       "y": "Dropped the minus sign at the front of the formula."
      }
     ],
     "sol": [
      {
       "p": "The axis lies midway between the two roots given by the quadratic formula."
      },
      {
       "f": "[[plot -1 7 -2 8 | fn 0.8*(x-3)^2-1 | va 3 | tag 3,6.5 e x = −b/(2a) | noxt | noyt]]",
       "c": "The axis goes through the vertex and cuts the graph in half."
      },
      {
       "w": "$x = -\\dfrac{b}{2a}$",
       "r": "Recall the axis formula.",
       "rules": [
        [
         "Axis of symmetry",
         "$x = -\\dfrac{b}{2a}$",
         "it is the part before $\\pm$ in the quadratic formula"
        ]
       ],
       "y": "The two roots in the quadratic formula sit equally far on each side of $x = -\\dfrac{b}{2a}$."
      },
      {
       "k": "For $y = x^2 - 6x + 8$ the zeros are $2$ and $4$, and the formula gives their middle, $3$."
      }
     ],
     "marks": 1
    },
    {
     "id": "f8-p5-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "What is the $y$-intercept of $y = -3x^2 + 12x - 7$?",
     "opts": [
      {
       "t": "$-3$",
       "fb": "That is $a$.",
       "ok": false,
       "y": "$-3$ multiplies $x^2$, which is $0$ on the $y$-axis."
      },
      {
       "t": "$-7$",
       "fb": "Set $x = 0$.",
       "ok": true
      },
      {
       "t": "$12$",
       "fb": "That is $b$.",
       "ok": false,
       "y": "$12$ multiplies $x$, so that term disappears when $x = 0$."
      },
      {
       "t": "$7$",
       "fb": "The sign stays with the term.",
       "ok": false,
       "y": "Lost the minus sign that belongs to the constant."
      }
     ],
     "sol": [
      {
       "p": "On the $y$-axis $x = 0$, so only the constant survives."
      },
      {
       "f": "[[plot -1 5 -10 7 | grid | fn -3*x^2+12*x-7 | pt 0,-7 se (0, −7)]]",
       "c": "The graph crosses the $y$-axis where $x = 0$."
      },
      {
       "w": "$y = -7$ when $x = 0$",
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
       "k": "Just beside the axis the value is still close: at $x = 0.1$ it is $-5.83$."
      }
     ],
     "marks": 1
    },
    {
     "id": "f8-p5-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "For $y = x^2 - 4x - 3$, a student finds the axis $x = -2$. What went wrong?",
     "opts": [
      {
       "t": "The sign: $x = -\\dfrac{-4}{2} = 2$",
       "fb": "$b$ is $-4$.",
       "ok": true
      },
      {
       "t": "Nothing is wrong",
       "fb": "$-\\tfrac{b}{2a}$ is $+2$.",
       "ok": false,
       "y": "With $b = -4$, the two minus signs make the value positive."
      },
      {
       "t": "They should use $c$",
       "fb": "$c$ does not set the axis.",
       "ok": false,
       "y": "The constant sets where the curve meets the $y$-axis, not where its axis is."
      },
      {
       "t": "The axis is $x = 4$",
       "fb": "Divide by $2a$.",
       "ok": false,
       "y": "Used $-\\dfrac{b}{a}$ and forgot the $2$ in $2a$."
      }
     ],
     "sol": [
      {
       "p": "Put $b$ into the formula with its own sign, after the minus sign that is already there."
      },
      {
       "f": "[[plot -3 7 -8 5 | fn x^2-4x-3 | va 2 | pt 2,-7 se (2, −7)]]",
       "c": ""
      },
      {
       "w": "$-\\dfrac{b}{2a} = -\\dfrac{-4}{2(1)} = 2$",
       "r": "Substitute $b$ with its sign.",
       "rules": [
        [
         "Axis of symmetry",
         "$x = -\\dfrac{b}{2a}$",
         "$a = 1$, $b = -4$"
        ]
       ],
       "y": "The two roots in the quadratic formula sit equally far on each side of $x = -\\dfrac{b}{2a}$."
      },
      {
       "k": "The function equals $-6$ at both $x = 1$ and $x = 3$, which sit either side of $2$."
      }
     ],
     "marks": 1
    },
    {
     "id": "f8-p5-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Vertex",
     "stem": "Let $y = x^2 - 6x + 5$.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find the axis of symmetry and the vertex.",
       "sol": [
        {
         "p": "Find the axis first. The vertex is the point of the curve on that line."
        },
        {
         "w": "$x = -\\dfrac{-6}{2} = 3$",
         "r": "Use $x = -\\tfrac{b}{2a}$.",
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
         "w": "$y = 9 - 18 + 5 = -4$",
         "r": "Put $x = 3$ into the function.",
         "m": "M1"
        },
        {
         "w": "Vertex $(3, -4)$",
         "r": "Write the point.",
         "m": "A1"
        },
        {
         "f": "[[plot -2 8 -5 8 | fn x^2-6x+5 | va 3 | pt 3,-4 se (3, −4)]]",
         "c": ""
        },
        {
         "k": "Factored, $(x - 1)(x - 5)$ has zeros $1$ and $5$, centered on $3$."
        }
       ],
       "ans": "$x = 3$, $(3, -4)$"
      }
     ],
     "marks": 3
    },
    {
     "id": "f8-p5-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Key features",
     "stem": "Let $y = -2x^2 + 8x - 3$.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find the vertex and say whether it is a maximum or minimum.",
       "sol": [
        {
         "p": "Locate the axis, take the height there, then let the sign of $a$ say what kind of point it is."
        },
        {
         "w": "$x = -\\dfrac{8}{2(-2)} = 2$",
         "r": "Use the axis formula.",
         "m": "M1",
         "rules": [
          [
           "Axis of symmetry",
           "$x = -\\dfrac{b}{2a}$",
           "$a = -2$, $b = 8$"
          ]
         ],
         "y": "The two roots in the quadratic formula sit equally far on each side of $x = -\\dfrac{b}{2a}$."
        },
        {
         "w": "$y = -8 + 16 - 3 = 5$",
         "r": "Substitute $x = 2$.",
         "m": "M1"
        },
        {
         "w": "$(2, 5)$, a maximum",
         "r": "Since $a < 0$.",
         "m": "A1",
         "rules": [
          [
           "Which way a parabola opens",
           "$y = ax^2 + \\cdots$: $a > 0$ opens upward, $a < 0$ opens downward",
           "it opens downward, so the vertex is the top"
          ]
         ],
         "y": "Far from the axis the $x^2$ term outweighs the others, so its sign sets the direction of both ends."
        },
        {
         "f": "[[plot -1 6 -5 7 | fn -2x^2+8x-3 | va 2 | pt 2,5 ne (2, 5)]]",
         "c": ""
        },
        {
         "k": "Completing the square gives $5 - 2(x - 2)^2$, which can never exceed $5$."
        }
       ],
       "ans": "Maximum $(2, 5)$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "State the domain and range.",
       "sol": [
        {
         "p": "Any number can be squared, but the outputs stop at the top of the curve."
        },
        {
         "w": "Domain: all real numbers",
         "r": "Every $x$ can be used.",
         "m": "A1",
         "rules": [
          [
           "Domain and range",
           "domain: all the inputs ($x$-values); range: all the outputs ($y$-values)",
           "no input causes division by zero or a root of a negative"
          ]
         ],
         "y": "The domain is read along the horizontal axis and the range along the vertical one."
        },
        {
         "w": "Range: $y \\le 5$",
         "r": "The maximum is $5$.",
         "m": "A1"
        },
        {
         "k": "Far from the axis the values fall without limit, for example $-45$ at $x = 7$."
        }
       ],
       "ans": "All reals, $y \\le 5$"
      }
     ],
     "marks": 5
    },
    {
     "id": "f8-p5-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "A basketball",
     "stem": "A ball's height in meters after $t$ seconds is $h = -5t^2 + 12t + 2$.\n\n[[geo auto 260 130 | seg -2,0 26,0 | bold 0,2 0.9,3.15 1.8,4.2 2.7,5.15 3.6,6 4.5,6.75 5.4,7.4 6.3,7.95 7.2,8.4 8.1,8.75 9,9 9.9,9.15 10.8,9.2 11.7,9.15 12.6,9 13.5,8.75 14.4,8.4 15.3,7.95 16.2,7.4 17.1,6.75 18,6 18.9,5.15 19.8,4.2 20.7,3.15 21.6,2 | seg 0,0 0,2 | dot 0,2 21.6,2 | side 0,2 0,0 2 m | dash 21.6,0 21.6,2 | side 21.6,2 21.6,0 2 m]]",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find the greatest height.",
       "sol": [
        {
         "p": "The greatest height is at the vertex, so find the time there first."
        },
        {
         "w": "$t = -\\dfrac{12}{2(-5)} = 1.2$",
         "r": "Use the axis formula.",
         "m": "M1",
         "rules": [
          [
           "Axis of symmetry",
           "$x = -\\dfrac{b}{2a}$",
           "the input is $t$, with $a = -5$ and $b = 12$"
          ]
         ],
         "y": "The two roots in the quadratic formula sit equally far on each side of $x = -\\dfrac{b}{2a}$."
        },
        {
         "w": "$h = -5(1.44) + 12(1.2) + 2$",
         "r": "Substitute $t = 1.2$.",
         "m": "M1"
        },
        {
         "w": "$9.2$ m",
         "r": "Work out the value.",
         "m": "A1"
        },
        {
         "k": "The height is $9$ m at both $t = 1$ and $t = 1.4$, just under the top."
        }
       ],
       "ans": "$9.2$ m"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "When is it at height $2$ m again?",
       "sol": [
        {
         "p": "The ball starts at $2$ m, so solving $h = 2$ gives that moment and the later one."
        },
        {
         "w": "$-5t^2 + 12t = 0$",
         "r": "Set $h = 2$ and subtract $2$.",
         "m": "M1"
        },
        {
         "w": "$t = 2.4$ s",
         "r": "Factor $t(12 - 5t) = 0$.",
         "m": "A1",
         "rules": [
          [
           "Zero product property",
           "if $pq = 0$, then $p = 0$ or $q = 0$",
           "$t = 0$ is the start, so take $12 - 5t = 0$"
          ]
         ],
         "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
        },
        {
         "f": "[[plot 0 3 0 11 | fn -5x^2+12x+2 ; 0 2.557 | guide 0,2 2.4,2 | pt 1.2,9.2 n (1.2, 9.2) | pt 2.4,2 ne (2.4, 2) | xl time (s) | yl height (m)]]",
         "c": ""
        },
        {
         "k": "$2.4$ s is twice the $1.2$ s taken to reach the top, as symmetry requires."
        }
       ],
       "ans": "$2.4$ s"
      }
     ],
     "marks": 5
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 6,
   "title": "Linear, exponential and quadratic",
   "skills": "Comparing linear, exponential and quadratic functions",
   "topic": "Modeling",
   "uses": [
    5,
    "f6.5"
   ],
   "goal": "Use differences and ratios to choose a model for a table.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "f8-p6-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "For equally spaced $x$, a quadratic table has",
     "opts": [
      {
       "t": "constant ratios",
       "fb": "That is exponential.",
       "ok": false,
       "y": "A constant multiplier is the mark of an exponential."
      },
      {
       "t": "no pattern",
       "fb": "There is a clear one.",
       "ok": false,
       "y": "The first differences change, but they change by a fixed amount."
      },
      {
       "t": "constant second differences",
       "fb": "The differences of the differences are equal.",
       "ok": true
      },
      {
       "t": "constant first differences",
       "fb": "That is linear.",
       "ok": false,
       "y": "Equal first differences mean the same step every time, which is a straight line."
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
     "id": "f8-p6-m2",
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
      },
      {
       "t": "exponential",
       "fb": "Each term is $3$ times the one before.",
       "ok": true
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
     "id": "f8-p6-m3",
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
       "t": "$x^2$",
       "fb": "It is passed by $2^x$.",
       "ok": false,
       "y": "At $x = 20$, $x^2$ is $400$ while $2^x$ is over a million."
      },
      {
       "t": "$2^x$",
       "fb": "Exponential growth passes any line or parabola.",
       "ok": true
      },
      {
       "t": "they are equal",
       "fb": "Their growth differs.",
       "ok": false,
       "y": "They grow in different ways: by equal steps, by growing steps, and by doubling."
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
     "id": "f8-p6-f1",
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
     "id": "f8-p6-f2",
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
     "id": "f8-p6-f3",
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
  }
 ],
 "set": [
  {
   "id": "f8-a-s-m1",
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
     "t": "is wider and opens downward",
     "fb": "A wider graph needs $|a| < 1$.",
     "ok": false,
     "y": "Reasoned that a larger number spreads the curve, but it stretches it away from the axis."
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
    1
   ],
   "calc": true
  },
  {
   "id": "f8-a-s-m2",
   "type": "mcq",
   "kind": "Find the focus",
   "stem": "The focus of $y = \\dfrac{1}{12}x^2$ is",
   "opts": [
    {
     "t": "$(0, \\frac{1}{12})$",
     "fb": "That is the value of $a$.",
     "ok": false,
     "y": "The multiplier is $\\dfrac{1}{4p}$, so it is not the height of the focus."
    },
    {
     "t": "$(0, 12)$",
     "fb": "$12$ is $4p$, not $p$.",
     "ok": false,
     "y": "Stopped at $4p$ without dividing by $4$."
    },
    {
     "t": "$(0, 3)$",
     "fb": "$4p = 12$, so $p = 3$.",
     "ok": true
    },
    {
     "t": "$(3, 0)$",
     "fb": "The focus is on the axis of symmetry, which is the $y$-axis.",
     "ok": false,
     "y": "Placed the focus on the $x$-axis, which is not this curve's axis of symmetry."
    }
   ],
   "sol": [
    {
     "p": "Call the height of the focus $p$. The number under $x^2$ is four times $p$."
    },
    {
     "w": "$y = \\dfrac{1}{4p}x^2$, so $4p = 12$",
     "r": "Compare with the standard form.",
     "rules": [
      [
       "Focus of a parabola",
       "$y = \\dfrac{1}{4p}x^2$ has its focus at $(0, p)$",
       "$\\dfrac{1}{4p} = \\dfrac{1}{12}$"
      ]
     ],
     "y": "Each point of the curve is as far from the focus as from the line $y = -p$, and squaring that condition gives this equation."
    },
    {
     "f": "[[plot -8 8 -1 7 | fn x^2/12 | pt 0,3 e focus (0, p)]]",
     "c": "The focus is inside the curve, $p$ units above the vertex."
    },
    {
     "w": "$p = 3$, focus $(0, 3)$",
     "r": "Divide by $4$."
    },
    {
     "k": "At $x = 6$ the curve is at height $3$, level with the focus and twice $3$ from the axis."
    }
   ],
   "marks": 1,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "f8-a-s-m3",
   "type": "mcq",
   "kind": "Vertex",
   "stem": "The vertex of $y = 2x^2 - 7$ is",
   "opts": [
    {
     "t": "$(0, -7)$",
     "fb": "The constant moves the vertex down $7$.",
     "ok": true
    },
    {
     "t": "$(2, -7)$",
     "fb": "The $2$ changes the width, not the vertex.",
     "ok": false,
     "y": "The $2$ stretches the curve but leaves the vertex on the $y$-axis."
    },
    {
     "t": "$(-7, 0)$",
     "fb": "The constant moves the graph up or down.",
     "ok": false,
     "y": "Wrote the height as an $x$-coordinate."
    },
    {
     "t": "$(0, 7)$",
     "fb": "The sign of the constant matters.",
     "ok": false,
     "y": "Changed the sign of the constant."
    }
   ],
   "sol": [
    {
     "p": "Here $a$ is the multiplier $2$ and $c$ is the constant $-7$. The $x^2$ part is smallest at $x = 0$."
    },
    {
     "f": "[[plot -4 4 -9 8 | grid | fn 2*x^2-7 | pt 0,-7 se (0, c) | tag 1.6,3 e y = a·x² + c]]",
     "c": "Let $a$ be the number on $x^2$ and $c$ the constant. The graph is $y = ax^2$ moved up or down by $c$."
    },
    {
     "w": "$y = ax^2 + c$ has vertex $(0, c)$",
     "r": "Read $c = -7$.",
     "rules": [
      [
       "Shifting a graph",
       "$f(x) + k$ moves it up $k$, and $f(x - h)$ moves it right $h$",
       "the $-7$ moves $y = 2x^2$ down $7$"
      ]
     ],
     "y": "Adding outside changes each output; taking from $x$ makes the same output happen later."
    },
    {
     "k": "At $x = \\pm 1$ the height is $-5$, above $-7$ on both sides."
    }
   ],
   "marks": 1,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "f8-a-s-m4",
   "type": "mcq",
   "kind": "Shift down",
   "stem": "The graph of $y = x^2 + 5$ is moved down $8$ units. The new equation is",
   "opts": [
    {
     "t": "$y = -8x^2 + 5$",
     "fb": "That changes the shape.",
     "ok": false,
     "y": "Multiplied by the size of the shift, which stretches and flips the graph."
    },
    {
     "t": "$y = x^2 + 13$",
     "fb": "That moves the graph up.",
     "ok": false,
     "y": "Added $8$, which lifts the graph."
    },
    {
     "t": "$y = x^2 - 3$",
     "fb": "$5 - 8 = -3$.",
     "ok": true
    },
    {
     "t": "$y = (x - 8)^2 + 5$",
     "fb": "That moves the graph sideways.",
     "ok": false,
     "y": "Put the $8$ inside a bracket, which slides the graph to the right."
    }
   ],
   "sol": [
    {
     "p": "Moving down takes the same amount off every output."
    },
    {
     "f": "[[plot -5 5 -5 13 | grid | fd x^2+5 | fn x^2-3 | guide 0,5 0,-3 | pt 0,5 ne (0, 5) | pt 0,-3 se (0, −3)]]",
     "c": "Every point moves down $8$."
    },
    {
     "w": "$y = x^2 + 5 - 8 = x^2 - 3$",
     "r": "Subtract $8$ from the output.",
     "rules": [
      [
       "Shifting a graph",
       "$f(x) + k$ moves it up $k$, and $f(x - h)$ moves it right $h$",
       "$f(x) - 8$ is $8$ lower than $f(x)$"
      ]
     ],
     "y": "Adding outside changes each output; taking from $x$ makes the same output happen later."
    },
    {
     "k": "The vertex goes from height $5$ to height $-3$, a drop of $8$."
    }
   ],
   "marks": 1,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "f8-a-s-m5",
   "type": "mcq",
   "kind": "Axis of symmetry",
   "stem": "The axis of symmetry of $y = 3x^2 - 12x + 1$ is",
   "opts": [
    {
     "t": "$x = 1$",
     "fb": "That is the constant term.",
     "ok": false,
     "y": "Read the constant, which only raises or lowers the curve."
    },
    {
     "t": "$x = -2$",
     "fb": "There is a minus sign in the formula and $b$ is negative.",
     "ok": false,
     "y": "Used $\\dfrac{b}{2a}$ and left out the minus sign of the formula."
    },
    {
     "t": "$x = 4$",
     "fb": "Divide by $2a = 6$.",
     "ok": false,
     "y": "Divided $12$ by $a$ only."
    },
    {
     "t": "$x = 2$",
     "fb": "$-\\dfrac{-12}{2(3)} = 2$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "Only the coefficients of $x^2$ and $x$ place the axis."
    },
    {
     "f": "[[plot -1 5 -13 5 | grid | fn 3*x^2-12*x+1 | va 2 | pt 2,-11 se]]",
     "c": ""
    },
    {
     "w": "$x = -\\dfrac{b}{2a} = -\\dfrac{-12}{2(3)} = 2$",
     "r": "Substitute $a = 3$ and $b = -12$.",
     "rules": [
      [
       "Axis of symmetry",
       "$x = -\\dfrac{b}{2a}$",
       "$a = 3$, $b = -12$"
      ]
     ],
     "y": "The two roots in the quadratic formula sit equally far on each side of $x = -\\dfrac{b}{2a}$."
    },
    {
     "k": "The inputs $0$ and $4$ both give $1$, and $2$ is halfway between them."
    }
   ],
   "marks": 1,
   "pages": [
    5
   ],
   "calc": true
  },
  {
   "id": "f8-a-s-m6",
   "type": "mcq",
   "kind": "Which model",
   "stem": "For $x = 1, 2, 3, 4$ the values of $y$ are $5, 10, 20, 40$. The best model is",
   "opts": [
    {
     "t": "linear",
     "fb": "The differences $5, 10, 20$ are not constant.",
     "ok": false,
     "y": "A straight line needs equal differences."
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
     "t": "exponential",
     "fb": "Each value is twice the one before.",
     "ok": true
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
   "id": "f8-a-s-f1",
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
    1
   ],
   "calc": true
  },
  {
   "id": "f8-a-s-f2",
   "type": "frq",
   "level": "On-level",
   "title": "From the focus",
   "stem": "",
   "hint": "sketch",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "A parabola has its vertex at the origin and focus $(0, -5)$. Write its equation and say which way it opens.",
     "sol": [
      {
       "p": "The focus is $(0, p)$, so $p$ is its height, which is negative here. Its sign also gives the direction."
      },
      {
       "f": "[[plot -16 16 -12 3 | fn -x^2/20 | pt 0,-5 e focus (0, p), p = −5]]",
       "c": "The curve bends around its focus, so it opens downward."
      },
      {
       "w": "$p = -5$",
       "r": "Read $p$ from the focus.",
       "m": "M1"
      },
      {
       "w": "$y = -\\dfrac{1}{20}x^2$",
       "r": "Use $y = \\dfrac{1}{4p}x^2$.",
       "m": "A1",
       "rules": [
        [
         "Focus of a parabola",
         "$y = \\dfrac{1}{4p}x^2$ has its focus at $(0, p)$",
         "$4p = 4(-5) = -20$"
        ]
       ],
       "y": "Each point of the curve is as far from the focus as from the line $y = -p$, and squaring that condition gives this equation."
      },
      {
       "w": "It opens downward, because the focus is below the vertex",
       "r": "Compare the focus with the vertex.",
       "m": "A1",
       "rules": [
        [
         "Which way a parabola opens",
         "$y = ax^2 + \\cdots$: $a > 0$ opens upward, $a < 0$ opens downward",
         "the multiplier is negative"
        ]
       ],
       "y": "Far from the axis the $x^2$ term outweighs the others, so its sign sets the direction of both ends."
      },
      {
       "k": "The point $(10, -5)$ is on the curve, $10$ from the focus and $10$ below the line $y = 5$."
      }
     ],
     "ans": "$y = -\\dfrac{1}{20}x^2$, opening downward"
    }
   ],
   "marks": 3,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "f8-a-s-f3",
   "type": "frq",
   "level": "On-level",
   "title": "Move it down",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Graph $y = x^2 - 4$ and give its zeros.",
     "sol": [
      {
       "p": "Draw the basic parabola moved down, then read where it meets the $x$-axis."
      },
      {
       "w": "Move the graph of $y = x^2$ down $4$ units",
       "r": "Use the constant $-4$.",
       "m": "M1",
       "rules": [
        [
         "Shifting a graph",
         "$f(x) + k$ moves it up $k$, and $f(x - h)$ moves it right $h$",
         "$x^2 - 4$ is $x^2$ lowered by $4$"
        ]
       ],
       "y": "Adding outside changes each output; taking from $x$ makes the same output happen later."
      },
      {
       "w": "[[plot -5 5 -5 6 | 1,0,-4 | pt -2,0 nw (−2, 0) | pt 2,0 ne (2, 0) | pt 0,-4 se (0, −4)]]",
       "r": "The vertex is (0, −4).",
       "m": "A1"
      },
      {
       "w": "Zeros $x = -2$ and $x = 2$",
       "r": "Read where the graph meets the $x$-axis.",
       "m": "A1",
       "rules": [
        [
         "Zeros of a function",
         "the $x$-intercepts of $y = f(x)$ are the solutions of $f(x) = 0$",
         "they are the $x$-intercepts"
        ]
       ],
       "y": "The height of the graph is the output, and it is $0$ exactly on the $x$-axis."
      },
      {
       "k": "Algebra agrees, since $x^2 - 4 = (x - 2)(x + 2)$."
      }
     ],
     "ans": "$x = -2$ and $x = 2$"
    }
   ],
   "marks": 3,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "f8-a-s-f4",
   "type": "frq",
   "level": "On-level",
   "title": "Reflect and shift",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Describe how to get $y = -x^2 + 6$ from $y = x^2$, and give the range.",
     "sol": [
      {
       "p": "Deal with the sign first and the constant second, in the order the formula applies them."
      },
      {
       "w": "Reflect in the $x$-axis",
       "r": "The minus sign turns the graph over.",
       "m": "A1",
       "rules": [
        [
         "Reflection in the x-axis",
         "$y = -f(x)$",
         "$x^2$ becomes $-x^2$"
        ]
       ],
       "y": "Each point $(x, y)$ moves to $(x, -y)$, the same distance on the other side of the axis."
      },
      {
       "w": "Then move up $6$ units",
       "r": "The constant shifts the graph.",
       "m": "A1",
       "rules": [
        [
         "Shifting a graph",
         "$f(x) + k$ moves it up $k$, and $f(x - h)$ moves it right $h$",
         "adding $6$ lifts every point"
        ]
       ],
       "y": "Adding outside changes each output; taking from $x$ makes the same output happen later."
      },
      {
       "w": "Range $y \\le 6$",
       "r": "The vertex $(0, 6)$ is the highest point.",
       "m": "A1",
       "rules": [
        [
         "A square is never negative",
         "$u^2 \\ge 0$ for every real number $u$",
         "so $6 - x^2$ is at most $6$"
        ]
       ],
       "y": "A positive times a positive is positive, and so is a negative times a negative."
      },
      {
       "f": "[[plot -5 5 -6 8 | -1,0,6 | 1,0,0 | pt 0,6 ne (0, 6)]]",
       "c": "The dashed curve is y = x²."
      },
      {
       "k": "Follow $(3, 9)$ on $y = x^2$: flipped it is at $-9$, lifted it is at $-3$, and $-3^2 + 6 = -3$."
      }
     ],
     "ans": "Reflect in the $x$-axis, move up $6$; $y \\le 6$"
    }
   ],
   "marks": 3,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "f8-a-s-f5",
   "type": "frq",
   "level": "On-level",
   "title": "Key features",
   "stem": "Let $y = x^2 - 6x + 5$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the axis of symmetry and the vertex.",
     "sol": [
      {
       "p": "Use the coefficients for the axis, then evaluate there to get the vertex."
      },
      {
       "w": "$x = -\\dfrac{b}{2a} = -\\dfrac{-6}{2(1)} = 3$",
       "r": "Substitute $a = 1$ and $b = -6$.",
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
       "w": "$9 - 18 + 5 = -4$, vertex $(3, -4)$",
       "r": "Put $x = 3$ into the equation.",
       "m": "A1"
      },
      {
       "k": "Rewritten as $(x - 3)^2 - 4$, the vertex can be read straight off."
      }
     ],
     "ans": "$x = 3$, $(3, -4)$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Give the $y$-intercept and the range.",
     "sol": [
      {
       "p": "The $y$-intercept is the constant, and the range starts at the height of the vertex."
      },
      {
       "w": "$y$-intercept $5$",
       "r": "Put $x = 0$ into the equation.",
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
       "w": "Range $y \\ge -4$",
       "r": "The parabola opens upward.",
       "m": "A1",
       "rules": [
        [
         "Which way a parabola opens",
         "$y = ax^2 + \\cdots$: $a > 0$ opens upward, $a < 0$ opens downward",
         "$a = 1$ is positive, so the vertex is the lowest point"
        ]
       ],
       "y": "Far from the axis the $x^2$ term outweighs the others, so its sign sets the direction of both ends."
      },
      {
       "f": "[[plot -1 7 -5 7 | 1,-6,5 | pt 3,-4 s (3, −4) | pt 0,5 e (0, 5)]]",
       "c": ""
      },
      {
       "k": "No input can go under $-4$, because $(x - 3)^2 - 4$ only adds a square to it."
      }
     ],
     "ans": "$5$ and $y \\ge -4$"
    }
   ],
   "marks": 4,
   "pages": [
    5
   ],
   "calc": true
  },
  {
   "id": "f8-a-s-f6",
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
   "id": "f8-a-s-f7",
   "type": "frq",
   "level": "Multistage",
   "title": "A water jet",
   "stem": "The height $y$ m of water from a fountain, $x$ m from the nozzle, is $y = -0.5x^2 + 3x$.\n\n[[plot 0 7 0 6 | fn -0.5*x^2+3*x ; 0 6 | xl x (m) | yl y (m)]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the axis of symmetry.",
     "sol": [
      {
       "p": "The axis comes straight from the two coefficients, even when one is a decimal."
      },
      {
       "w": "$x = -\\dfrac{3}{2(-0.5)}$",
       "r": "Substitute $a = -0.5$ and $b = 3$.",
       "m": "M1",
       "rules": [
        [
         "Axis of symmetry",
         "$x = -\\dfrac{b}{2a}$",
         "$a = -0.5$, $b = 3$"
        ]
       ],
       "y": "The two roots in the quadratic formula sit equally far on each side of $x = -\\dfrac{b}{2a}$."
      },
      {
       "w": "$x = 3$",
       "r": "Work out the value.",
       "m": "A1"
      },
      {
       "k": "The water is $4$ m high at both $x = 2$ and $x = 4$."
      }
     ],
     "ans": "$x = 3$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the greatest height of the water.",
     "sol": [
      {
       "p": "The water is highest on the axis of symmetry, so find the height at $x = 3$."
      },
      {
       "f": "[[plot 0 7 0 6 | fn -0.5*x^2+3*x ; 0 6 | va 3 | pt 3,4.5 ne (3, ?) | xl x (m) | yl y (m)]]",
       "c": "The highest point is on the axis of symmetry."
      },
      {
       "w": "$y = -0.5(3)^2 + 3(3)$",
       "r": "Put $x = 3$ into the equation.",
       "m": "M1",
       "rules": [
        [
         "Vertex of a parabola",
         "opens upward: the vertex is the lowest point; opens downward: the highest",
         "it opens downward, so the vertex is the top"
        ]
       ],
       "y": "A parabola turns only once, and it turns at its vertex."
      },
      {
       "w": "$4.5$ m",
       "r": "Work out the value.",
       "m": "A1"
      },
      {
       "k": "This beats the $4$ m reached one meter to either side."
      }
     ],
     "ans": "$4.5$ m"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "How far from the nozzle does the water land?",
     "sol": [
      {
       "p": "Landing means height $0$, and factoring shows both places where that happens."
      },
      {
       "f": "[[plot 0 7 0 6 | fn -0.5*x^2+3*x ; 0 6 | pt 0,0 ne nozzle | pt 6,0 ne (?, 0) | xl x (m) | yl y (m)]]",
       "c": ""
      },
      {
       "w": "$-0.5x(x - 6) = 0$",
       "r": "The height is zero at the ground. Factor.",
       "m": "M1",
       "rules": [
        [
         "Zero product property",
         "if $pq = 0$, then $p = 0$ or $q = 0$",
         "$x = 0$ or $x - 6 = 0$"
        ]
       ],
       "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
      },
      {
       "w": "$6$ m",
       "r": "The other root, $x = 0$, is the nozzle.",
       "m": "A1"
      },
      {
       "k": "The zeros $0$ and $6$ have the axis $x = 3$ exactly halfway between them."
      }
     ],
     "ans": "$6$ m"
    }
   ],
   "marks": 6,
   "pages": [
    3,
    5
   ],
   "calc": true
  },
  {
   "id": "f8-a-s-f8",
   "type": "frq",
   "level": "Multistage",
   "title": "A satellite dish",
   "stem": "The cross-section of a dish is the parabola $y = \\dfrac{1}{40}x^2$, in centimeters. The dish is $60$ cm wide.\n\n[[plot -35 35 -4 28 | fn x^2/40 ; -30 30 | seg -30,22.5 30,22.5 | tag 0,23 n 60 cm]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the focus, where the receiver is placed.",
     "sol": [
      {
       "p": "The receiver goes at the focus, and the number under $x^2$ is four times the focus height."
      },
      {
       "w": "$4 \\times (\\text{focus height}) = 40$, so it is $10$",
       "r": "Compare with the focus form.",
       "m": "M1",
       "rules": [
        [
         "Focus of a parabola",
         "$y = \\dfrac{1}{4p}x^2$ has its focus at $(0, p)$",
         "$\\dfrac{1}{40}$ is $1$ divided by $4$ times the focus height"
        ]
       ],
       "y": "Each point of the curve is as far from the focus as from the line $y = -p$, and squaring that condition gives this equation."
      },
      {
       "w": "Focus $(0, 10)$",
       "r": "The focus is $10$ units above the vertex.",
       "m": "A1"
      },
      {
       "k": "At $x = 20$ the curve reaches height $10$, level with the focus and twice $10$ from the axis."
      }
     ],
     "ans": "$(0, 10)$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "How deep is the dish?",
     "sol": [
      {
       "p": "The rim is $30$ cm from the middle, which is half of the $60$ cm width."
      },
      {
       "w": "$y = \\dfrac{1}{40}(30)^2$",
       "r": "The rim is $30$ cm each side of the middle.",
       "m": "M1",
       "rules": [
        [
         "Symmetry of a parabola",
         "points at the same height are equally far from the axis, so the axis is $x = \\dfrac{p + q}{2}$",
         "the axis halves the width"
        ]
       ],
       "y": "A parabola folds onto itself along its axis, so each point has a partner straight across."
      },
      {
       "w": "$22.5$ cm",
       "r": "Work out the value.",
       "m": "A1"
      },
      {
       "k": "Dividing $900$ by $40$ gives $22$ with $20$ left over, which is half of $40$."
      }
     ],
     "ans": "$22.5$ cm"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "How far below the rim is the receiver?",
     "sol": [
      {
       "p": "Both heights are measured from the bottom of the dish, so subtract them."
      },
      {
       "w": "$22.5 - 10$",
       "r": "Subtract the height of the focus from the depth.",
       "m": "M1"
      },
      {
       "w": "$12.5$ cm",
       "r": "Work out the difference.",
       "m": "A1"
      },
      {
       "f": "[[plot -35 35 -4 28 | fn x^2/40 ; -30 30 | seg -30,22.5 30,22.5 | pt 0,10 e focus (0, 10) | tag 0,23 n rim at 22.5 cm]]",
       "c": "The receiver is inside the dish, below the rim."
      },
      {
       "k": "The receiver's $10$ cm plus the $12.5$ cm gap brings you back to the rim at $22.5$ cm."
      }
     ],
     "ans": "$12.5$ cm"
    }
   ],
   "marks": 6,
   "pages": [
    1,
    2
   ],
   "calc": true
  }
 ],
 "setb": [
  {
   "id": "f8-b-s-m1",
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
     "t": "$y = -4x^2$",
     "fb": "That opens downward.",
     "ok": false,
     "y": "Would hang below the axis, while the curve shown rises."
    },
    {
     "t": "$y = 4x^2$",
     "fb": "$4 = a(1)^2$ gives $a = 4$.",
     "ok": true
    },
    {
     "t": "$y = x^2 + 4$",
     "fb": "That has its vertex at $(0, 4)$.",
     "ok": false,
     "y": "Passes through $(0, 4)$, but the curve shown goes through the origin."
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
    1
   ],
   "calc": true
  },
  {
   "id": "f8-b-s-m2",
   "type": "mcq",
   "kind": "From the focus",
   "stem": "A parabola has its vertex at the origin and focus $(0, -2)$. Its equation is",
   "hint": "sketch",
   "opts": [
    {
     "t": "$y = -\\dfrac12 x^2$",
     "fb": "Use $\\dfrac{1}{4p}$, not $\\dfrac{1}{p}$.",
     "ok": false,
     "y": "Left out the $4$ in $4p$."
    },
    {
     "t": "$y = -\\dfrac18 x^2$",
     "fb": "$p = -2$, so $\\dfrac{1}{4p} = -\\dfrac18$.",
     "ok": true
    },
    {
     "t": "$y = \\dfrac18 x^2$",
     "fb": "The focus is below the vertex, so $a$ is negative.",
     "ok": false,
     "y": "Dropped the negative sign of the focus height."
    },
    {
     "t": "$y = -2x^2$",
     "fb": "$-2$ is $p$, not $a$.",
     "ok": false,
     "y": "Used the focus height as the multiplier."
    }
   ],
   "sol": [
    {
     "p": "The focus is $(0, p)$, so read $p$ and put it into the focus form."
    },
    {
     "f": "[[plot -8 8 -6 2 | fn -x^2/8 | pt 0,-2 e focus (0, −2)]]",
     "c": "The curve bends around its focus, so it opens downward and $a$ is negative."
    },
    {
     "w": "$y = \\dfrac{1}{4p}x^2$ with $p = -2$",
     "r": "Substitute into the standard form.",
     "rules": [
      [
       "Focus of a parabola",
       "$y = \\dfrac{1}{4p}x^2$ has its focus at $(0, p)$",
       "$4p = -8$"
      ]
     ],
     "y": "Each point of the curve is as far from the focus as from the line $y = -p$, and squaring that condition gives this equation."
    },
    {
     "k": "The point $(4, -2)$ lies on it, $4$ from the focus and $4$ under the line $y = 2$."
    }
   ],
   "marks": 1,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "f8-b-s-m3",
   "type": "mcq",
   "kind": "Read two features",
   "stem": "Which function has $y$-intercept $4$ and opens downward?",
   "opts": [
    {
     "t": "$y = -4x^2$",
     "fb": "Its $y$-intercept is $0$.",
     "ok": false,
     "y": "The $4$ is a multiplier there, so the curve passes through the origin."
    },
    {
     "t": "$y = -x^2 - 4$",
     "fb": "Its $y$-intercept is $-4$.",
     "ok": false,
     "y": "Opens downward but crosses the $y$-axis below the origin."
    },
    {
     "t": "$y = x^2 + 4$",
     "fb": "It opens upward.",
     "ok": false,
     "y": "Has the right intercept but a positive squared term."
    },
    {
     "t": "$y = -x^2 + 4$",
     "fb": "$a < 0$ and $c = 4$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "Test the two conditions one at a time: the sign in front of $x^2$, then the constant."
    },
    {
     "w": "$y = ax^2 + c$ opens downward when $a < 0$ and crosses at $(0, c)$",
     "r": "Check the sign of $a$ and the value of $c$.",
     "rules": [
      [
       "Which way a parabola opens",
       "$y = ax^2 + \\cdots$: $a > 0$ opens upward, $a < 0$ opens downward",
       "$a$ must be negative"
      ],
      [
       "Intercepts",
       "on the $x$-axis $y = 0$, and on the $y$-axis $x = 0$",
       "at $x = 0$ only $c$ remains"
      ]
     ],
     "y": "Far from the axis the $x^2$ term outweighs the others, so its sign sets the direction of both ends.\nEvery point on an axis has no distance from that axis."
    },
    {
     "k": "The winner, $-x^2 + 4$, is $4$ at $x = 0$ and has dropped to $0$ by $x = 2$."
    }
   ],
   "marks": 1,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "f8-b-s-m4",
   "type": "mcq",
   "kind": "Flip it",
   "stem": "The graph of $y = x^2 + 3$ is reflected in the $x$-axis. The new equation is",
   "opts": [
    {
     "t": "$y = (-x)^2 + 3$",
     "fb": "That reflects in the $y$-axis and gives the same graph.",
     "ok": false,
     "y": "Changed the sign of the input, which mirrors left to right."
    },
    {
     "t": "$y = x^2 - 3$",
     "fb": "That is a shift down, not a reflection.",
     "ok": false,
     "y": "Moved the graph down without turning it over."
    },
    {
     "t": "$y = -x^2 + 3$",
     "fb": "The $3$ changes sign too.",
     "ok": false,
     "y": "Flipped only the squared term and kept the constant."
    },
    {
     "t": "$y = -x^2 - 3$",
     "fb": "Every output changes sign.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "Reflecting in the $x$-axis changes the sign of the whole output."
    },
    {
     "w": "$y = -(x^2 + 3) = -x^2 - 3$",
     "r": "Multiply the whole output by $-1$.",
     "rules": [
      [
       "Reflection in the x-axis",
       "$y = -f(x)$",
       "the output here is $x^2 + 3$"
      ]
     ],
     "y": "Each point $(x, y)$ moves to $(x, -y)$, the same distance on the other side of the axis."
    },
    {
     "f": "[[plot -4 4 -10 10 | 1,0,3 | -1,0,-3]]",
     "c": "The dashed curve is the reflection."
    },
    {
     "k": "The point $(1, 4)$ goes to $(1, -4)$, and $-1 - 3 = -4$."
    }
   ],
   "marks": 1,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "f8-b-s-m5",
   "type": "mcq",
   "kind": "Which axis",
   "stem": "Which function has axis of symmetry $x = -1$?",
   "opts": [
    {
     "t": "$y = x^2 + 2x + 5$",
     "fb": "$-\\dfrac{2}{2(1)} = -1$.",
     "ok": true
    },
    {
     "t": "$y = x^2 + x + 5$",
     "fb": "Its axis is $x = -\\frac12$.",
     "ok": false,
     "y": "With $b = 1$ the axis is only half a unit from the $y$-axis."
    },
    {
     "t": "$y = x^2 - 1$",
     "fb": "Its axis is $x = 0$.",
     "ok": false,
     "y": "Has no $x$ term, so the $y$-axis is its axis."
    },
    {
     "t": "$y = x^2 - 2x + 5$",
     "fb": "Its axis is $x = 1$.",
     "ok": false,
     "y": "The formula flips the sign of $b$, which puts this axis on the right."
    }
   ],
   "sol": [
    {
     "p": "Work backwards: an axis at $x = -1$ with $a = 1$ needs one particular $b$."
    },
    {
     "w": "$x = -\\dfrac{b}{2a}$, so $b = 2a$ is needed",
     "r": "Use the axis formula.",
     "rules": [
      [
       "Axis of symmetry",
       "$x = -\\dfrac{b}{2a}$",
       "set $-\\dfrac{b}{2a} = -1$"
      ]
     ],
     "y": "The two roots in the quadratic formula sit equally far on each side of $x = -\\dfrac{b}{2a}$."
    },
    {
     "k": "For $x^2 + 2x + 5$ the inputs $-2$ and $0$ both give $5$."
    }
   ],
   "marks": 1,
   "pages": [
    5
   ],
   "calc": true
  },
  {
   "id": "f8-b-s-m6",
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
   "id": "f8-b-s-f1",
   "type": "frq",
   "level": "Basic",
   "title": "Find the value of a",
   "stem": "The graph of $y = ax^2$ passes through $(2, -12)$.\n\n[[plot -4 4 -18 3 | -3,0,0 | pt 2,-12 e (2, −12)]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find $a$.",
     "sol": [
      {
       "p": "Substitute the marked point, since $a$ is the only unknown."
      },
      {
       "w": "$-12 = a(2)^2$",
       "r": "Put the point into the equation.",
       "m": "M1"
      },
      {
       "w": "$a = -3$",
       "r": "Divide by $4$.",
       "m": "A1"
      },
      {
       "k": "A negative answer fits the picture, where the curve hangs below the $x$-axis."
      }
     ],
     "ans": "$a = -3$"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "Describe the shape compared with $y = x^2$.",
     "sol": [
      {
       "p": "Read the width from the size of $a$ and the direction from its sign."
      },
      {
       "f": "[[plot -4 4 -18 10 | fn -3*x^2 | fd x^2]]",
       "c": "The dashed curve is $y = x^2$."
      },
      {
       "w": "Narrower and opening downward",
       "r": "$|a| = 3$ and $a < 0$.",
       "m": "A1",
       "rules": [
        [
         "Stretching a graph",
         "$y = a\\,f(x)$: $|a| > 1$ stretches it, $0 < |a| < 1$ flattens it",
         "the size is $3 > 1$"
        ],
        [
         "Which way a parabola opens",
         "$y = ax^2 + \\cdots$: $a > 0$ opens upward, $a < 0$ opens downward",
         "the sign is negative, since $-3 < 0$"
        ]
       ],
       "y": "Every height is multiplied by $a$ while the inputs stay where they are.\nFar from the axis the $x^2$ term outweighs the others, so its sign sets the direction of both ends."
      },
      {
       "k": "At $x = 1$ this graph is $3$ from the axis, where $y = x^2$ is only $1$."
      }
     ],
     "ans": "Narrower, opening downward"
    }
   ],
   "marks": 3,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "f8-b-s-f2",
   "type": "frq",
   "level": "On-level",
   "title": "Level with the focus",
   "stem": "A parabola has equation $y = \\dfrac{1}{16}x^2$.",
   "hint": "sketch",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find its focus.",
     "sol": [
      {
       "p": "Match the number under $x^2$ with $4p$, where $p$ is the height of the focus."
      },
      {
       "f": "[[plot -12 12 -2 9 | fn x^2/16 | guide 0,0 0,4 | pt 0,4 e focus (0, p) | name -0.8,1.7 p]]",
       "c": "The focus is on the axis of symmetry, $p$ above the vertex."
      },
      {
       "w": "$4p = 16$, so $p = 4$",
       "r": "Compare with $y = \\dfrac{1}{4p}x^2$.",
       "m": "M1",
       "rules": [
        [
         "Focus of a parabola",
         "$y = \\dfrac{1}{4p}x^2$ has its focus at $(0, p)$",
         "$\\dfrac{1}{4p} = \\dfrac{1}{16}$"
        ]
       ],
       "y": "Each point of the curve is as far from the focus as from the line $y = -p$, and squaring that condition gives this equation."
      },
      {
       "w": "Focus $(0, 4)$",
       "r": "The focus is $p$ units above the vertex.",
       "m": "A1"
      },
      {
       "k": "Putting $p = 4$ back gives the multiplier $\\dfrac{1}{16}$ in the question."
      }
     ],
     "ans": "$(0, 4)$"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "Show that the point $(8, 4)$ is on the parabola, level with the focus.",
     "sol": [
      {
       "p": "A point is on the curve if its coordinates satisfy the equation."
      },
      {
       "f": "[[plot -12 12 -2 9 | fn x^2/16 | pt 0,4 nw focus | pt 8,4 e (8, 4) | guide 0,4 8,4]]",
       "c": ""
      },
      {
       "w": "$\\dfrac{1}{16}(8)^2 = 4$",
       "r": "Put $x = 8$ into the equation. The result matches the height of the focus.",
       "m": "A1"
      },
      {
       "k": "The point is $8$ from the focus and also $8$ above the line $y = -4$."
      }
     ],
     "ans": "AG"
    }
   ],
   "marks": 3,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "f8-b-s-f3",
   "type": "frq",
   "level": "On-level",
   "title": "A dropped ball",
   "stem": "A ball is dropped from a tower. Its height in meters after $t$ seconds is $h = -5t^2 + 45$.\n\n[[plot 0 4 0 50 | fn -5*x^2+45 ; 0 3 | xl t (s) | yl h (m)]]",
   "parts": [
    {
     "label": "a",
     "marks": 1,
     "text": "From what height is it dropped?",
     "sol": [
      {
       "p": "The starting height is the value at time $0$."
      },
      {
       "w": "$45$ m",
       "r": "Put $t = 0$ into the function.",
       "m": "A1",
       "rules": [
        [
         "Intercepts",
         "on the $x$-axis $y = 0$, and on the $y$-axis $x = 0$",
         "at $t = 0$ only the constant is left"
        ]
       ],
       "y": "Every point on an axis has no distance from that axis."
      },
      {
       "k": "The graph begins on the vertical axis at $45$."
      }
     ],
     "ans": "$45$ m"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "When does it hit the ground?",
     "sol": [
      {
       "p": "The ball lands when $h = 0$. Keep only a time after the drop."
      },
      {
       "f": "[[plot 0 4 0 50 | fn -5*x^2+45 ; 0 3 | pt 0,45 ne (0, 45) | pt 3,0 ne (?, 0) | xl t (s) | yl h (m)]]",
       "c": ""
      },
      {
       "w": "$-5t^2 + 45 = 0$, so $t^2 = 9$",
       "r": "The height is zero on the ground.",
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
       "k": "In $3$ seconds the ball drops $5 \\times 9 = 45$ m, which uses up the tower."
      }
     ],
     "ans": "After $3$ s"
    }
   ],
   "marks": 3,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "f8-b-s-f4",
   "type": "frq",
   "level": "On-level",
   "title": "Write from the graph",
   "stem": "The graph is $y = x^2$ reflected and moved.\n\n[[plot -4 4 -6 6 | -1,0,4 | pt 0,4 ne (0, 4) | pt 2,0 ne (2, 0)]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write its equation.",
     "sol": [
      {
       "p": "Turning the curve over gives $-x^2$, and the height of the vertex gives the number added."
      },
      {
       "w": "$y = -x^2 + (\\text{vertex height}) = -x^2 + 4$",
       "r": "The graph opens downward with vertex $(0, 4)$.",
       "m": "M1",
       "rules": [
        [
         "Shifting a graph",
         "$f(x) + k$ moves it up $k$, and $f(x - h)$ moves it right $h$",
         "$y = -x^2$ lifted by $4$"
        ]
       ],
       "y": "Adding outside changes each output; taking from $x$ makes the same output happen later."
      },
      {
       "w": "$y = -x^2 + 4$",
       "r": "Check with $(2, 0)$: $-4 + 4 = 0$.",
       "m": "A1"
      },
      {
       "k": "The equation also gives $0$ at $x = -2$, the mirror point on the left."
      }
     ],
     "ans": "$y = -x^2 + 4$"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "Give the range.",
     "sol": [
      {
       "p": "A curve that opens downward has no output above its vertex."
      },
      {
       "f": "[[plot -4 4 -6 6 | fn -x^2+4 | ha 4 | pt 0,4 ne (0, 4)]]",
       "c": "No part of the graph is above the dashed line."
      },
      {
       "w": "$y \\le 4$",
       "r": "The vertex is the highest point.",
       "m": "A1",
       "rules": [
        [
         "Vertex of a parabola",
         "opens upward: the vertex is the lowest point; opens downward: the highest",
         "it opens downward, so $(0, 4)$ is the top"
        ]
       ],
       "y": "A parabola turns only once, and it turns at its vertex."
      },
      {
       "k": "Taking a square away from $4$ can only lower it."
      }
     ],
     "ans": "$y \\le 4$"
    }
   ],
   "marks": 3,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "f8-b-s-f5",
   "type": "frq",
   "level": "On-level",
   "title": "Highest point",
   "stem": "Let $y = -2x^2 + 8x$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the zeros.",
     "sol": [
      {
       "p": "Both terms share $-2x$, so factor it out and set each factor to zero."
      },
      {
       "w": "$-2x(x - 4) = 0$",
       "r": "Factor out $-2x$.",
       "m": "M1",
       "rules": [
        [
         "Greatest common factor",
         "the greatest number, with the lowest power of each variable, that divides every term",
         "$-2x$ goes into both $-2x^2$ and $8x$"
        ]
       ],
       "y": "A higher power would not fit into the term that has the lowest one."
      },
      {
       "w": "$x = 0$ and $x = 4$",
       "r": "Set each factor equal to zero.",
       "m": "A1",
       "rules": [
        [
         "Zero product property",
         "if $pq = 0$, then $p = 0$ or $q = 0$",
         "$-2x = 0$ or $x - 4 = 0$"
        ]
       ],
       "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
      },
      {
       "k": "At $x = 4$ the two terms are $-32$ and $32$, which cancel."
      }
     ],
     "ans": "$x = 0$ and $x = 4$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the vertex and the range.",
     "sol": [
      {
       "p": "The axis is midway between the zeros, which is quicker than using the formula."
      },
      {
       "w": "$x = \\dfrac{0 + 4}{2} = 2$, $y = 8$",
       "r": "The vertex is halfway between the zeros.",
       "m": "A1",
       "rules": [
        [
         "Symmetry of a parabola",
         "points at the same height are equally far from the axis, so the axis is $x = \\dfrac{p + q}{2}$",
         "$x = 0$ and $x = 4$ are at the same height"
        ]
       ],
       "y": "A parabola folds onto itself along its axis, so each point has a partner straight across."
      },
      {
       "w": "Range $y \\le 8$",
       "r": "The parabola opens downward.",
       "m": "A1",
       "rules": [
        [
         "Which way a parabola opens",
         "$y = ax^2 + \\cdots$: $a > 0$ opens upward, $a < 0$ opens downward",
         "$a = -2$ is negative"
        ]
       ],
       "y": "Far from the axis the $x^2$ term outweighs the others, so its sign sets the direction of both ends."
      },
      {
       "f": "[[plot -1 5 -3 10 | -2,8,0 | pt 2,8 n (2, 8)]]",
       "c": ""
      },
      {
       "k": "The formula route agrees: $-\\dfrac{8}{2(-2)} = 2$."
      }
     ],
     "ans": "$(2, 8)$ and $y \\le 8$"
    }
   ],
   "marks": 4,
   "pages": [
    5
   ],
   "calc": true
  },
  {
   "id": "f8-b-s-f6",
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
   "id": "f8-b-s-f7",
   "type": "frq",
   "level": "Multistage",
   "title": "A boat under a bridge",
   "stem": "The arch of a bridge is $y = -\\dfrac18 x^2 + x$, where $x$ and $y$ are in meters and $y = 0$ is the water.\n\n[[plot -1 9 -1 4 | fn -x^2/8+x ; 0 8 | xl x (m) | yl y (m)]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find how wide the arch is at water level.",
     "sol": [
      {
       "p": "The water is $y = 0$, so the width is the distance between the two zeros."
      },
      {
       "w": "$-\\dfrac18 x(x - 8) = 0$",
       "r": "The height is zero at the water. Factor.",
       "m": "M1",
       "rules": [
        [
         "Zero product property",
         "if $pq = 0$, then $p = 0$ or $q = 0$",
         "$x = 0$ or $x - 8 = 0$"
        ]
       ],
       "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
      },
      {
       "w": "$8$ m",
       "r": "The zeros are $x = 0$ and $x = 8$.",
       "m": "A1"
      },
      {
       "k": "The far foot of the arch works, because $-8 + 8 = 0$ there."
      }
     ],
     "ans": "$8$ m"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the greatest height of the arch.",
     "sol": [
      {
       "p": "The highest point is on the axis, halfway between the two feet of the arch."
      },
      {
       "f": "[[plot -1 9 -1 4 | fn -x^2/8+x ; 0 8 | va 4 | pt 4,2 ne (4, ?) | xl x (m) | yl y (m)]]",
       "c": "The highest point is halfway between $0$ and $8$."
      },
      {
       "w": "$x = 4$",
       "r": "The axis of symmetry is halfway between the zeros.",
       "m": "M1",
       "rules": [
        [
         "Symmetry of a parabola",
         "points at the same height are equally far from the axis, so the axis is $x = \\dfrac{p + q}{2}$",
         "$\\dfrac{0 + 8}{2} = 4$"
        ]
       ],
       "y": "A parabola folds onto itself along its axis, so each point has a partner straight across."
      },
      {
       "w": "$y = -2 + 4 = 2$ m",
       "r": "Put $x = 4$ into the equation.",
       "m": "A1"
      },
      {
       "k": "A meter off center, at $x = 3$, the arch is slightly lower, at $1.875$ m."
      }
     ],
     "ans": "$2$ m"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "A flat boat stands $1.5$ m above the water. What is the widest it can be to pass through?",
     "sol": [
      {
       "p": "The boat fits where the arch is at least $1.5$ m high, so find where it is exactly that high."
      },
      {
       "f": "[[plot -1 9 -1 4 | fn -x^2/8+x ; 0 8 | poly 2,0 6,0 6,1.5 2,1.5 | tag 4,0.75 n boat | pt 2,1.5 nw (?, 1.5) | pt 6,1.5 ne (?, 1.5) | xl x (m) | yl y (m)]]",
       "c": "The top corners of the widest boat just touch the arch."
      },
      {
       "w": "$-\\dfrac18 x^2 + x = 1.5$, so $x^2 - 8x + 12 = 0$",
       "r": "Set the height equal to $1.5$ and multiply by $-8$.",
       "m": "M1"
      },
      {
       "w": "$x = 2$ and $x = 6$, so just under $4$ m",
       "r": "Factor and subtract the positions.",
       "m": "A1",
       "rules": [
        [
         "Factoring a trinomial",
         "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
         "$(x - 2)(x - 6) = 0$"
        ]
       ],
       "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
      },
      {
       "k": "Midway between $2$ and $6$ is $4$, where the arch is $2$ m high and the boat has room to spare."
      }
     ],
     "ans": "$4$ m"
    }
   ],
   "marks": 6,
   "pages": [
    3,
    5
   ],
   "calc": true
  },
  {
   "id": "f8-b-s-f8",
   "type": "frq",
   "level": "Multistage",
   "title": "A torch reflector",
   "stem": "The cross-section of a reflector is $y = ax^2$. Its rim is $12$ cm wide and it is $3$ cm deep.\n\n[[plot -8 8 -1 5 | fn x^2/12 ; -6 6 | seg -6,3 6,3 | tag 0,3.2 n 12 cm | pt 6,3 e (6, 3)]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find $a$.",
     "sol": [
      {
       "p": "One rim point is known: half the width across and the full depth up."
      },
      {
       "w": "$3 = a(6)^2$",
       "r": "The point $(6, 3)$ is on the rim.",
       "m": "M1",
       "rules": [
        [
         "Symmetry of a parabola",
         "points at the same height are equally far from the axis, so the axis is $x = \\dfrac{p + q}{2}$",
         "each side of the axis takes half of the $12$ cm"
        ]
       ],
       "y": "A parabola folds onto itself along its axis, so each point has a partner straight across."
      },
      {
       "w": "$a = \\dfrac{1}{12}$",
       "r": "Divide by $36$.",
       "m": "A1"
      },
      {
       "k": "The other end of the rim, $x = -6$, gives a height of $3$ too."
      }
     ],
     "ans": "$\\dfrac{1}{12}$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "The bulb goes at the focus. Find the focus.",
     "sol": [
      {
       "p": "Compare the multiplier with the focus form to get the height of the focus."
      },
      {
       "w": "$4 \\times (\\text{focus height}) = 12$, so it is $3$",
       "r": "Compare with the focus form.",
       "m": "M1",
       "rules": [
        [
         "Focus of a parabola",
         "$y = \\dfrac{1}{4p}x^2$ has its focus at $(0, p)$",
         "$\\dfrac{1}{12}$ is $1$ divided by $4$ times the focus height"
        ]
       ],
       "y": "Each point of the curve is as far from the focus as from the line $y = -p$, and squaring that condition gives this equation."
      },
      {
       "w": "Focus $(0, 3)$",
       "r": "The focus is $3$ units above the vertex.",
       "m": "A1"
      },
      {
       "k": "With the focus at height $3$, the point level with it is $6$ across, which is twice $3$."
      }
     ],
     "ans": "$(0, 3)$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Does the bulb stick out past the rim? Explain.",
     "sol": [
      {
       "p": "To stick out, the bulb would have to be higher than the rim."
      },
      {
       "w": "The rim is at height $3$ and so is the focus",
       "r": "Compare the two heights.",
       "m": "M1"
      },
      {
       "w": "No, it sits level with the rim",
       "r": "State the conclusion.",
       "m": "R1"
      },
      {
       "f": "[[plot -8 8 -1 5 | fn x^2/12 ; -6 6 | seg -6,3 6,3 | pt 0,3 n bulb (0, 3)]]",
       "c": ""
      },
      {
       "k": "The depth was given and the focus height was worked out, and both come to $3$ cm."
      }
     ],
     "ans": "No, it is level with the rim"
    }
   ],
   "marks": 6,
   "pages": [
    1,
    2
   ],
   "calc": true
  }
 ]
};
