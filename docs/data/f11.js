window.UNITS=window.UNITS||{};
window.UNITS.f11={
 "id": "f11",
 "no": 11,
 "title": "Rational Equations and Functions",
 "pages": [
  {
   "n": 1,
   "title": "Direct and inverse variation",
   "skills": "Direct and inverse variation",
   "topic": "Variation",
   "uses": [
    "f2.3"
   ],
   "goal": "Recognize $y = kx$ and $y = \\dfrac{k}{x}$ and use them.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "f11-p1-m1",
     "type": "mcq",
     "kind": "Definition",
     "stem": "$y$ varies inversely with $x$ when",
     "opts": [
      {
       "t": "$y = kx$",
       "fb": "That is direct variation.",
       "ok": false,
       "y": "There the quotient $y \\div x$ stays fixed, not the product."
      },
      {
       "t": "$y = kx^2$",
       "fb": "That varies with the square.",
       "ok": false,
       "y": "Here a larger input gives a larger output, not a smaller one."
      },
      {
       "t": "$y = x + k$",
       "fb": "That is a shift.",
       "ok": false,
       "y": "Adding a constant moves a line up without fixing any product."
      },
      {
       "t": "$y = \\dfrac{k}{x}$",
       "fb": "The product $xy$ stays constant.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Inverse means that one quantity shrinks as the other grows."
      },
      {
       "f": "[[plot 0 10 0 10 | rat 8,0,0 | fd x]]",
       "c": "The solid curve shows inverse variation. The dashed line shows direct variation."
      },
      {
       "w": "$xy = k$",
       "r": "Recall the inverse form.",
       "rules": [
        [
         "Inverse variation",
         "$y = \\dfrac{k}{x}$, so $xy = k$",
         "the product $xy$ is the constant $k$"
        ]
       ],
       "y": "Doubling $x$ halves $y$, so the product stays at the same number, $k$."
      },
      {
       "k": "When $k = 8$, the pairs $(2, 4)$ and $(4, 2)$ both have product $8$."
      }
     ],
     "marks": 1
    },
    {
     "id": "f11-p1-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "If $y$ varies directly with $x$ and $y = -28$ when $x = 4$, then",
     "opts": [
      {
       "t": "$y = x - 32$",
       "fb": "Direct variation multiplies.",
       "ok": false,
       "y": "Subtracting happens to fit this pair, but direct variation is a multiplication."
      },
      {
       "t": "$y = -7x$",
       "fb": "$k = \\tfrac{-28}{4} = -7$.",
       "ok": true
      },
      {
       "t": "$y = 7x$",
       "fb": "The sign of $k$ is negative.",
       "ok": false,
       "y": "Dropped the negative sign of $-28$."
      },
      {
       "t": "$y = \\dfrac{-112}{x}$",
       "fb": "That is inverse variation.",
       "ok": false,
       "y": "Multiplied $-28$ by $4$, which fixes a product instead of a quotient."
      }
     ],
     "sol": [
      {
       "p": "Direct variation keeps the quotient of $y$ and $x$ the same, so find it."
      },
      {
       "w": "$k = \\dfrac{y}{x} = -7$",
       "r": "Divide to find $k$.",
       "rules": [
        [
         "Direct variation",
         "$y = kx$, so $\\dfrac{y}{x} = k$",
         "$\\dfrac{-28}{4} = -7$"
        ]
       ],
       "y": "Doubling $x$ doubles $y$, so the quotient stays at the same number, $k$."
      },
      {
       "k": "Multiplying $4$ by $-7$ returns $-28$."
      }
     ],
     "marks": 1
    },
    {
     "id": "f11-p1-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student says $y = 2x + 3$ is direct variation. What is wrong?",
     "opts": [
      {
       "t": "The slope should be $1$",
       "fb": "Any $k$ is allowed.",
       "ok": false,
       "y": "Any nonzero constant is allowed as the multiplier."
      },
      {
       "t": "Direct variation must pass through $(0, 0)$",
       "fb": "The $+3$ stops it.",
       "ok": true
      },
      {
       "t": "Nothing is wrong",
       "fb": "The ratio $\\tfrac{y}{x}$ is not constant.",
       "ok": false,
       "y": "The ratio is $5$ at $x = 1$ but $3$ at $x = 3$."
      },
      {
       "t": "It is inverse variation",
       "fb": "$x$ is not in the denominator.",
       "ok": false,
       "y": "Nothing here divides by $x$, so it is not inverse variation."
      }
     ],
     "sol": [
      {
       "p": "Direct variation means $y = kx$, so the graph must go through the origin."
      },
      {
       "f": "[[plot -4 5 -4 9 | grid | line 2,3 | pt 0,3 se (0, 3)]]",
       "c": "The line crosses the y-axis at 3, not at the origin."
      },
      {
       "w": "$y(1)/1 = 5$ but $y(3)/3 = 3$",
       "r": "Check the ratio.",
       "rules": [
        [
         "Direct variation",
         "$y = kx$, so $\\dfrac{y}{x} = k$",
         "the quotient $\\dfrac{y}{x}$ must not change"
        ]
       ],
       "y": "Doubling $x$ doubles $y$, so the quotient stays at the same number, $k$."
      },
      {
       "k": "Putting $x = 0$ gives $y = 3$, while every direct variation gives $0$."
      }
     ],
     "marks": 1
    },
    {
     "id": "f11-p1-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Find k",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "$y$ varies directly with $x$, and $y = 12$ when $x = 4$. Write the equation.",
       "sol": [
        {
         "p": "In direct variation $y \\div x$ never changes, so one pair fixes the equation."
        },
        {
         "w": "$\\dfrac{y}{x} = \\dfrac{12}{4} = 3$",
         "r": "Divide $12$ by $4$.",
         "m": "M1",
         "rules": [
          [
           "Direct variation",
           "$y = kx$, so $\\dfrac{y}{x} = k$",
           "the constant is this quotient"
          ]
         ],
         "y": "Doubling $x$ doubles $y$, so the quotient stays at the same number, $k$."
        },
        {
         "w": "$y = 3x$",
         "r": "Write the equation.",
         "m": "A1"
        },
        {
         "f": "[[plot -1 6 -2 16 | line 3,0 | pt 4,12 nw (4, 12)]]",
         "c": ""
        },
        {
         "k": "At $x = 4$ the equation gives $12$, as required."
        }
       ],
       "ans": "$y = 3x$"
      }
     ],
     "marks": 2
    },
    {
     "id": "f11-p1-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Inverse",
     "stem": "$y$ varies inversely with $x$, and $y = \\dfrac32$ when $x = 6$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Write the equation.",
       "sol": [
        {
         "p": "Let $k$ be the constant product of $x$ and $y$, and use the given pair to find it."
        },
        {
         "w": "$k = 6 \\times \\dfrac32 = 9$",
         "r": "Multiply $x$ by $y$.",
         "m": "M1",
         "rules": [
          [
           "Inverse variation",
           "$y = \\dfrac{k}{x}$, so $xy = k$",
           "$x = 6$ and $y = \\dfrac32$"
          ]
         ],
         "y": "Doubling $x$ halves $y$, so the product stays at the same number, $k$."
        },
        {
         "w": "$y = \\dfrac{9}{x}$",
         "r": "Write the equation.",
         "m": "A1"
        },
        {
         "k": "Dividing $9$ by $6$ brings back $\\dfrac32$."
        }
       ],
       "ans": "$y = \\dfrac9x$"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "Find $y$ when $x = 12$.",
       "sol": [
        {
         "p": "Substitute the new input into the equation from part (a)."
        },
        {
         "w": "$y = \\dfrac34$",
         "r": "Divide $9$ by $12$.",
         "m": "A1"
        },
        {
         "f": "[[plot 0 14 0 5 | fn 9/x ; 1.5 14 | pt 6,1.5 ne (6, 1½) | pt 12,0.75 n (12, ¾)]]",
         "c": ""
        },
        {
         "k": "Doubling $x$ from $6$ to $12$ halves $y$ from $\\dfrac32$ to $\\dfrac34$."
        }
       ],
       "ans": "$\\tfrac34$"
      }
     ],
     "marks": 3
    },
    {
     "id": "f11-p1-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Which variation",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Five notebooks cost $90$ baht and eight cost $144$ baht. Is this direct or inverse variation? Justify and write the equation.",
       "sol": [
        {
         "p": "Test both patterns: a constant quotient means direct, and a constant product means inverse."
        },
        {
         "w": "$\\dfrac{90}{5} = 18$ and $\\dfrac{144}{8} = 18$",
         "r": "Check the ratio $\\tfrac{y}{x}$.",
         "m": "M1",
         "rules": [
          [
           "Direct variation",
           "$y = kx$, so $\\dfrac{y}{x} = k$",
           "both quotients are $18$ baht for each notebook"
          ]
         ],
         "y": "Doubling $x$ doubles $y$, so the quotient stays at the same number, $k$."
        },
        {
         "w": "Direct",
         "r": "The ratio is constant.",
         "m": "R1"
        },
        {
         "w": "$y = 18x$",
         "r": "Write with the constant $18$.",
         "m": "A1"
        },
        {
         "f": "[[plot 0 10 0 180 | line 18,0 | pt 5,90 nw (5, 90) | pt 8,144 nw (8, 144) | xl notebooks | yl cost (baht)]]",
         "c": ""
        },
        {
         "k": "The products $5 \\times 90$ and $8 \\times 144$ differ, so it cannot be inverse."
        }
       ],
       "ans": "Direct, $y = 18x$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "A job takes $6$ workers $8$ days. How long would $4$ workers take at the same rate?",
       "sol": [
        {
         "p": "More workers finish sooner, while the total number of worker days stays the same."
        },
        {
         "w": "Workers times days is constant: $48$",
         "r": "Inverse variation.",
         "m": "M1",
         "rules": [
          [
           "Inverse variation",
           "$y = \\dfrac{k}{x}$, so $xy = k$",
           "$6 \\times 8 = 48$"
          ]
         ],
         "y": "Doubling $x$ halves $y$, so the product stays at the same number, $k$."
        },
        {
         "w": "$12$ days",
         "r": "Divide $48$ by $4$.",
         "m": "A1"
        },
        {
         "f": "[[plot 0 12 0 30 | fn 48/x ; 1.6 12 | pt 6,8 ne (6, 8) | pt 4,12 ne (4, 12) | xl workers | yl days]]",
         "c": ""
        },
        {
         "k": "Fewer workers should need longer, and $12$ days is longer than $8$."
        }
       ],
       "ans": "$12$ days"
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
   "title": "Graphing rational functions",
   "skills": "Graphing rational functions",
   "topic": "Rational functions",
   "uses": [
    1,
    "f8.4"
   ],
   "goal": "Find the asymptotes and describe how the graph of $y = \\dfrac1x$ moves.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "f11-p2-m1",
     "type": "mcq",
     "kind": "Definition",
     "stem": "The vertical asymptote of $y = \\dfrac{1}{x}$ is",
     "opts": [
      {
       "t": "there is none",
       "fb": "The graph approaches the $y$-axis.",
       "ok": false,
       "y": "The graph gets as close as you like to the $y$-axis without meeting it."
      },
      {
       "t": "$x = 0$",
       "fb": "Division by zero is undefined.",
       "ok": true
      },
      {
       "t": "$y = 0$",
       "fb": "That is the horizontal asymptote.",
       "ok": false,
       "y": "That line is horizontal, and the graph levels off toward it."
      },
      {
       "t": "$x = 1$",
       "fb": "$y = 1$ there.",
       "ok": false,
       "y": "The function has the ordinary value $1$ there."
      }
     ],
     "sol": [
      {
       "p": "A vertical asymptote appears where the denominator is $0$."
      },
      {
       "f": "[[plot -6 6 -4.5 4.5 | grid | rat 1,0,0]]",
       "c": "The curve gets closer and closer to the y-axis, x = 0."
      },
      {
       "w": "The denominator is $0$ at $x = 0$",
       "r": "Find where the function is undefined.",
       "rules": [
        [
         "Excluded values",
         "a denominator can never be $0$",
         "$x = 0$ is not allowed"
        ]
       ],
       "y": "Division by $0$ has no value, because no number times $0$ gives back a number such as $5$."
      },
      {
       "k": "Near that line the values grow huge: at $x = 0.01$ the output is $100$."
      }
     ],
     "marks": 1
    },
    {
     "id": "f11-p2-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "How does $y = \\dfrac{1}{x + 6}$ compare with $y = \\dfrac1x$?",
     "opts": [
      {
       "t": "It moves $6$ units left",
       "fb": "The asymptote is $x = -6$.",
       "ok": true
      },
      {
       "t": "It is steeper",
       "fb": "The shape is unchanged.",
       "ok": false,
       "y": "Changing the input only slides the curve, without stretching it."
      },
      {
       "t": "It moves $6$ units up",
       "fb": "Then the form is $\\tfrac1x + 6$.",
       "ok": false,
       "y": "A move up would add $6$ outside the fraction."
      },
      {
       "t": "It moves $6$ units right",
       "fb": "The inside adds, which moves left.",
       "ok": false,
       "y": "Read the $+6$ as a move to the right."
      }
     ],
     "sol": [
      {
       "p": "Find where the new denominator is $0$, since that is where the asymptote moves."
      },
      {
       "f": "[[plot -10 4 -4.5 4.5 | grid | rat 1,-6,0]]",
       "c": "The vertical asymptote has moved to x = −6."
      },
      {
       "w": "$x + 6 = 0$ at $x = -6$",
       "r": "Find the new asymptote.",
       "rules": [
        [
         "Shifting a graph",
         "$f(x) + k$ moves it up $k$, and $f(x - h)$ moves it right $h$",
         "$\\dfrac{1}{x - (-6)}$ moves $\\dfrac1x$ left by $6$"
        ]
       ],
       "y": "Adding outside changes each output; taking from $x$ makes the same output happen later."
      },
      {
       "k": "The value that $\\dfrac1x$ takes at $x = 1$ now appears at $x = -5$."
      }
     ],
     "marks": 1
    },
    {
     "id": "f11-p2-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student says $y = -\\dfrac1x + 6$ has horizontal asymptote $y = 0$. What is true?",
     "opts": [
      {
       "t": "Nothing is wrong",
       "fb": "As $x$ grows, $y$ approaches $6$.",
       "ok": false,
       "y": "Large inputs give outputs near $6$, not near $0$."
      },
      {
       "t": "It is $y = -6$",
       "fb": "The shift is up.",
       "ok": false,
       "y": "A positive number added outside moves the graph upward."
      },
      {
       "t": "The asymptote is $y = 6$",
       "fb": "The graph is shifted up by $6$.",
       "ok": true
      },
      {
       "t": "There is no asymptote",
       "fb": "The graph levels off.",
       "ok": false,
       "y": "The curve still flattens out, so a horizontal asymptote exists."
      }
     ],
     "sol": [
      {
       "p": "See what is left of the expression when $x$ is huge."
      },
      {
       "f": "[[plot -7 7 -2 13 | rat -1,0,6 | tag 5,6 s y = 6]]",
       "c": ""
      },
      {
       "w": "$-\\dfrac1x \\to 0$, so $y \\to 6$",
       "r": "Think about large $x$.",
       "rules": [
        [
         "Reciprocal function",
         "$y = \\dfrac{a}{x - h} + k$ has asymptotes $x = h$ and $y = k$",
         "$h = 0$ and $k = 6$"
        ]
       ],
       "y": "At $x = h$ the denominator is $0$. Far from $h$ the fraction gets close to $0$, which leaves $k$."
      },
      {
       "k": "When $x$ reaches $1000$ the value is already $5.999$."
      }
     ],
     "marks": 1
    },
    {
     "id": "f11-p2-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Values",
     "stem": "Let $y = \\dfrac{1}{x}$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find $y$ at $x = 2$ and $x = -4$.",
       "sol": [
        {
         "p": "Each output is one divided by the input, and the sign carries over."
        },
        {
         "w": "$\\dfrac12$",
         "r": "Take the reciprocal.",
         "m": "A1"
        },
        {
         "w": "$-\\dfrac14$",
         "r": "Take the reciprocal and keep the sign.",
         "m": "A1"
        },
        {
         "f": "[[plot -6 6 -3 3 | grid | rat 1,0,0 | pt 2,0.5 ne (2, ½) | pt -4,-0.25 s (−4, −¼)]]",
         "c": ""
        },
        {
         "k": "Input times output is $1$ for both: $2 \\times \\dfrac12$ and $(-4) \\times (-\\dfrac14)$."
        }
       ],
       "ans": "$\\tfrac12$, $-\\tfrac14$"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "For which $x$ is there no value?",
       "sol": [
        {
         "p": "A fraction has no value when its bottom is $0$."
        },
        {
         "w": "$x = 0$",
         "r": "The denominator cannot be $0$.",
         "m": "A1",
         "rules": [
          [
           "Excluded values",
           "a denominator can never be $0$",
           "the denominator is $x$"
          ]
         ],
         "y": "Division by $0$ has no value, because no number times $0$ gives back a number such as $5$."
        },
        {
         "k": "No number times $0$ can give $1$."
        }
       ],
       "ans": "$x = 0$"
      }
     ],
     "marks": 3
    },
    {
     "id": "f11-p2-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Asymptotes",
     "stem": "Let $y = \\dfrac{1}{x - 3} + 2$.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Give the asymptotes and the domain.",
       "sol": [
        {
         "p": "Read the two shifts: inside moves the vertical asymptote, outside moves the horizontal one."
        },
        {
         "w": "Vertical $x = 3$",
         "r": "The denominator is zero there.",
         "m": "A1",
         "rules": [
          [
           "Reciprocal function",
           "$y = \\dfrac{a}{x - h} + k$ has asymptotes $x = h$ and $y = k$",
           "$h = 3$ and $k = 2$"
          ]
         ],
         "y": "At $x = h$ the denominator is $0$. Far from $h$ the fraction gets close to $0$, which leaves $k$."
        },
        {
         "w": "Horizontal $y = 2$",
         "r": "The fraction tends to $0$.",
         "m": "A1"
        },
        {
         "w": "Domain: all $x \\ne 3$",
         "r": "Leave out the bad value.",
         "m": "A1",
         "rules": [
          [
           "Excluded values",
           "a denominator can never be $0$",
           "$x - 3$ cannot be $0$"
          ]
         ],
         "y": "Division by $0$ has no value, because no number times $0$ gives back a number such as $5$."
        },
        {
         "f": "[[plot -3 9 -3 7 | grid | rat 1,3,2 | tag 3,-2 e x = 3 | tag 7.5,2 s y = 2]]",
         "c": ""
        },
        {
         "k": "Far away, at $x = 103$, the value is $2.01$, very close to $2$."
        }
       ],
       "ans": "$x = 3$, $y = 2$, $x \\ne 3$"
      }
     ],
     "marks": 3
    },
    {
     "id": "f11-p2-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Intercepts",
     "stem": "Let $y = -\\dfrac{3}{x} + 6$.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find the $x$-intercept and describe the change from $y = \\dfrac1x$.",
       "sol": [
        {
         "p": "Set $y = 0$ for the intercept, then read the stretch, flip and shift from the numbers."
        },
        {
         "w": "$-\\dfrac3x + 6 = 0$, so $x = \\dfrac12$",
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
         "w": "Stretched by $3$ and reflected",
         "r": "Read the factor $-3$.",
         "m": "A1",
         "rules": [
          [
           "Reflection in the x-axis",
           "$y = -f(x)$",
           "the minus sign flips the curve"
          ],
          [
           "Stretching a graph",
           "$y = a\\,f(x)$: $|a| > 1$ stretches it, $0 < |a| < 1$ flattens it",
           "the $3$ triples each height"
          ]
         ],
         "y": "Each point $(x, y)$ moves to $(x, -y)$, the same distance on the other side of the axis.\nEvery height is multiplied by $a$ while the inputs stay where they are."
        },
        {
         "w": "Shifted up $6$",
         "r": "Read the $+6$.",
         "m": "A1",
         "rules": [
          [
           "Shifting a graph",
           "$f(x) + k$ moves it up $k$, and $f(x - h)$ moves it right $h$",
           "adding $6$ lifts the curve"
          ]
         ],
         "y": "Adding outside changes each output; taking from $x$ makes the same output happen later."
        },
        {
         "f": "[[plot -6 6 -4 14 | rat -3,0,6 | pt 0.5,0 ne (½, 0)]]",
         "c": ""
        },
        {
         "k": "Putting a half back in, the two terms are $-6$ and $6$."
        }
       ],
       "ans": "$x = \\tfrac12$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Why is there no $y$-intercept?",
       "sol": [
        {
         "p": "A $y$-intercept is the height at which the graph crosses the vertical axis."
        },
        {
         "w": "$x = 0$ makes the denominator zero",
         "r": "Try to evaluate at $0$.",
         "m": "M1"
        },
        {
         "w": "The function is undefined there",
         "r": "Conclude from the domain.",
         "m": "R1",
         "rules": [
          [
           "Excluded values",
           "a denominator can never be $0$",
           "$\\dfrac{3}{0}$ has no value"
          ]
         ],
         "y": "Division by $0$ has no value, because no number times $0$ gives back a number such as $5$."
        },
        {
         "k": "The graph approaches the $y$-axis but never touches it."
        }
       ],
       "ans": "Undefined at $x = 0$"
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
   "title": "Inverse functions",
   "skills": "Inverse functions",
   "topic": "Functions",
   "uses": [
    2,
    "f5.3"
   ],
   "goal": "Swap inputs and outputs to undo a function.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "f11-p3-m1",
     "type": "mcq",
     "kind": "Definition",
     "stem": "The inverse of $f$ is the function that",
     "opts": [
      {
       "t": "has the same graph as $f$",
       "fb": "The graphs are reflections in $y = x$.",
       "ok": false,
       "y": "The two graphs mirror each other, so they are generally different."
      },
      {
       "t": "equals $\\dfrac{1}{f(x)}$",
       "fb": "That is the reciprocal.",
       "ok": false,
       "y": "A reciprocal turns the output upside down and does not swap it with the input."
      },
      {
       "t": "undoes $f$: if $f(a) = b$ then $f^{-1}(b) = a$",
       "fb": "Input and output swap.",
       "ok": true
      },
      {
       "t": "equals $-f(x)$",
       "fb": "That is a reflection in the $x$-axis.",
       "ok": false,
       "y": "Changing the sign reflects the graph without undoing anything."
      }
     ],
     "sol": [
      {
       "p": "An inverse reverses the direction: what came out goes back in."
      },
      {
       "f": "[[plot -2 8 -2 8 | grid | fn 2*x+1 | fn (x-1)/2 | fd x | guide 2,5 5,2 | pt 2,5 nw (a, b) | pt 5,2 se (b, a) | noxt | noyt]]",
       "c": "Swapping the coordinates reflects the graph in the line $y = x$."
      },
      {
       "w": "$(a, b) \\to (b, a)$",
       "r": "Swap the coordinates.",
       "rules": [
        [
         "Inverse points",
         "$(a, b)$ on $f$ means $(b, a)$ on $f^{-1}$",
         "every point is flipped this way"
        ]
       ],
       "y": "The inverse runs the function backwards, so what went in now comes out."
      },
      {
       "k": "If doubling takes $3$ to $6$, the inverse takes $6$ back to $3$."
      }
     ],
     "marks": 1
    },
    {
     "id": "f11-p3-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "If $f(x) = x + 5$, then $f^{-1}(x)$ is",
     "opts": [
      {
       "t": "$x + 5$",
       "fb": "That does the same thing again.",
       "ok": false,
       "y": "Adding $5$ again moves further from the start."
      },
      {
       "t": "$5x$",
       "fb": "The inverse of adding is subtracting.",
       "ok": false,
       "y": "Multiplying does not undo an addition."
      },
      {
       "t": "$\\dfrac{1}{x + 5}$",
       "fb": "That is the reciprocal.",
       "ok": false,
       "y": "Turning the expression upside down does not reverse the step."
      },
      {
       "t": "$x - 5$",
       "fb": "Subtracting undoes adding.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Ask which operation cancels adding $5$."
      },
      {
       "f": "[[plot -7 8 -7 8 | grid | fn x+5 | fn x-5 | fd x | pt 0,5 nw (0, 5) | pt 5,0 se (5, 0)]]",
       "c": "The inverse is the reflection in the dashed line $y = x$."
      },
      {
       "w": "$y = x + 5 \\Rightarrow x = y - 5$",
       "r": "Solve for $x$.",
       "rules": [
        [
         "Inverse functions",
         "$f(g(x)) = x$ and $g(f(x)) = x$",
         "subtracting $5$ undoes adding $5$"
        ]
       ],
       "y": "Each function undoes the other, so doing both brings back the starting number."
      },
      {
       "k": "Start at $8$: the function gives $13$, and subtracting $5$ returns $8$."
      }
     ],
     "marks": 1
    },
    {
     "id": "f11-p3-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student says $f(x) = x^2$ has inverse $\\sqrt{x}$ for all real $x$. What is wrong?",
     "opts": [
      {
       "t": "The inverse is $-\\sqrt{x}$",
       "fb": "That fails for positive inputs.",
       "ok": false,
       "y": "A negative root only returns negative numbers, so positive inputs are lost."
      },
      {
       "t": "Restrict to $x \\ge 0$ first",
       "fb": "$f(-2) = f(2)$, so it cannot be undone for all $x$.",
       "ok": true
      },
      {
       "t": "Nothing is wrong",
       "fb": "Both $2$ and $-2$ give $4$.",
       "ok": false,
       "y": "Two inputs share the output $4$, so one root cannot return both."
      },
      {
       "t": "There is never an inverse",
       "fb": "A restriction gives one.",
       "ok": false,
       "y": "Cutting the domain down to one half gives a perfectly good inverse."
      }
     ],
     "sol": [
      {
       "p": "An inverse needs each output to come from just one input."
      },
      {
       "f": "[[plot -4 6 -1 9 | fn x^2 ; 0 6 | fd x^2 ; -4 0 | root 1,0,0]]",
       "c": "Only the right half of the parabola (solid) is undone by √x. The dashed half would give two inputs for one output."
      },
      {
       "w": "$f(-2) = 4 = f(2)$",
       "r": "Look for two inputs with one output.",
       "rules": [
        [
         "Horizontal line test",
         "the inverse is a function if no horizontal line meets the graph twice",
         "the line $y = 4$ meets the parabola twice"
        ]
       ],
       "y": "A horizontal line is one output. Meeting the graph twice would mean the inverse gives two answers."
      },
      {
       "k": "With $x \\ge 0$ only the input $2$ gives $4$, so the root recovers it."
      }
     ],
     "marks": 1
    },
    {
     "id": "f11-p3-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Undo",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "For $f(x) = 3x$, write $f^{-1}(x)$.",
       "sol": [
        {
         "p": "Undo multiplying by $3$, by solving for the input."
        },
        {
         "w": "$y = 3x$, so $x = \\dfrac{y}{3}$",
         "r": "Solve for $x$.",
         "m": "M1"
        },
        {
         "w": "$f^{-1}(x) = \\dfrac{x}{3}$",
         "r": "Swap the names.",
         "m": "A1",
         "rules": [
          [
           "Inverse functions",
           "$f(g(x)) = x$ and $g(f(x)) = x$",
           "dividing by $3$ undoes multiplying by $3$"
          ]
         ],
         "y": "Each function undoes the other, so doing both brings back the starting number."
        },
        {
         "f": "[[plot -7 8 -7 8 | grid | fn 3*x | fn x/3 | fd x | pt 2,6 nw (2, 6) | pt 6,2 se (6, 2)]]",
         "c": "The inverse is the reflection in the dashed line $y = x$."
        },
        {
         "k": "Sending $7$ through $f$ gives $21$, and the inverse brings it back to $7$."
        }
       ],
       "ans": "$\\dfrac x3$"
      }
     ],
     "marks": 2
    },
    {
     "id": "f11-p3-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Linear inverse",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find the inverse of $f(x) = -3x + 12$.",
       "sol": [
        {
         "p": "Swap $x$ and $y$, then solve for the new $y$."
        },
        {
         "w": "$x = -3y + 12$",
         "r": "Swap $x$ and $y$.",
         "m": "M1",
         "rules": [
          [
           "Inverse points",
           "$(a, b)$ on $f$ means $(b, a)$ on $f^{-1}$",
           "swapping the letters swaps every point"
          ]
         ],
         "y": "The inverse runs the function backwards, so what went in now comes out."
        },
        {
         "w": "$-3y = x - 12$",
         "r": "Subtract $12$.",
         "m": "M1"
        },
        {
         "w": "$f^{-1}(x) = -\\dfrac13 x + 4$",
         "r": "Divide by $-3$.",
         "m": "A1"
        },
        {
         "f": "[[plot -6 14 -3 13 | grid | line -3,12 | dash -0.3333,4 | fd x | pt 3,3 n (3, 3)]]",
         "c": "The inverse is the reflection of f in the line y = x."
        },
        {
         "k": "Since $f(2) = 6$, the inverse should send $6$ to $2$, and $-2 + 4$ does."
        }
       ],
       "ans": "$-\\tfrac13 x + 4$"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "Find $f^{-1}(0)$.",
       "sol": [
        {
         "p": "Substitute $0$ into the inverse."
        },
        {
         "w": "$4$",
         "r": "Substitute into the inverse.",
         "m": "A1"
        },
        {
         "k": "Equivalently the original function takes $4$ to $-12 + 12$, which is zero."
        }
       ],
       "ans": "$4$"
      }
     ],
     "marks": 4
    },
    {
     "id": "f11-p3-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Restricted quadratic",
     "stem": "Let $f(x) = x^2 - 9$ with $x \\ge 0$.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find $f^{-1}(x)$ and its domain.",
       "sol": [
        {
         "p": "Swap, solve for $y$, and let the restriction pick the sign of the root."
        },
        {
         "w": "$x = y^2 - 9$ with $y \\ge 0$",
         "r": "Swap $x$ and $y$.",
         "m": "M1",
         "rules": [
          [
           "Inverse points",
           "$(a, b)$ on $f$ means $(b, a)$ on $f^{-1}$",
           "outputs and inputs trade places"
          ]
         ],
         "y": "The inverse runs the function backwards, so what went in now comes out."
        },
        {
         "w": "$f^{-1}(x) = \\sqrt{x + 9}$",
         "r": "Take the positive root.",
         "m": "A1"
        },
        {
         "w": "Domain $x \\ge -9$",
         "r": "The root needs $x + 9 \\ge 0$.",
         "m": "R1",
         "rules": [
          [
           "Even root domain",
           "an even root needs $\\text{radicand} \\ge 0$",
           "the radicand is $x + 9$"
          ]
         ],
         "y": "No real number has a negative square or fourth power, so there is no real even root of a negative number."
        },
        {
         "f": "[[plot -12 12 -10 8 | grid | fn x^2-9 ; 0 6 | root 1,-9,0 | fd x]]",
         "c": "f with x ≥ 0 and its inverse are reflections in the dashed line y = x."
        },
        {
         "k": "A pair to try: $f(4) = 7$, and $\\sqrt{7 + 9}$ is $4$ again."
        }
       ],
       "ans": "$\\sqrt{x+9}$, $x \\ge -9$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Show $f(f^{-1}(x)) = x$.",
       "sol": [
        {
         "p": "Put the inverse inside $f$ and simplify."
        },
        {
         "w": "$(\\sqrt{x + 9})^2 - 9$",
         "r": "Put the inverse into $f$.",
         "m": "M1",
         "rules": [
          [
           "Composite function",
           "$(f \\circ g)(x) = f(g(x))$",
           "$f$ acts on $\\sqrt{x + 9}$"
          ]
         ],
         "y": "The inside function runs first, and its output becomes the input of the outside one."
        },
        {
         "w": "$= x$",
         "r": "Simplify the square of the root.",
         "m": "A1"
        },
        {
         "k": "With $x = 16$ the root is $5$, and $25 - 9$ is $16$."
        }
       ],
       "ans": "Shown"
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
   "title": "Simplifying rational expressions",
   "skills": "Simplifying rational expressions",
   "topic": "Rational expressions",
   "uses": [
    "f7.8"
   ],
   "goal": "Factor the top and the bottom, then cancel common factors.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "f11-p4-m1",
     "type": "mcq",
     "kind": "First step",
     "stem": "To simplify $\\dfrac{6a^2 + 18a + 12}{3a^2 - 12}$, first",
     "opts": [
      {
       "t": "factor the numerator and the denominator",
       "fb": "Only factors can cancel.",
       "ok": true
      },
      {
       "t": "multiply out more",
       "fb": "Factoring helps.",
       "ok": false,
       "y": "Expanding further creates more terms and hides the common factors."
      },
      {
       "t": "cancel the $a^2$ terms",
       "fb": "Terms in a sum do not cancel.",
       "ok": false,
       "y": "The $a^2$ terms are added to other things, so they cannot be struck out."
      },
      {
       "t": "cancel the $12$ with the $-12$",
       "fb": "They are terms, not factors.",
       "ok": false,
       "y": "Those twelves are separate terms, one in a sum and one in a difference."
      }
     ],
     "sol": [
      {
       "p": "Cancelling works only on factors, so turn top and bottom into products."
      },
      {
       "w": "$\\dfrac{6(a+1)(a+2)}{3(a-2)(a+2)}$",
       "r": "Factor first.",
       "rules": [
        [
         "Cancelling a common factor",
         "$\\dfrac{ac}{bc} = \\dfrac ab$ when $c \\ne 0$",
         "$a + 2$ appears above and below"
        ]
       ],
       "y": "$\\dfrac cc = 1$, and multiplying by $1$ changes nothing. Only factors can cancel, never terms."
      },
      {
       "k": "At $a = 0$ the given fraction and the factored one are both $\\dfrac{12}{-12}$."
      }
     ],
     "marks": 1
    },
    {
     "id": "f11-p4-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "$\\dfrac{x^2 - 9}{x - 3}$ simplifies to",
     "opts": [
      {
       "t": "$x + 3$ for $x \\ne 3$",
       "fb": "$x^2 - 9 = (x-3)(x+3)$.",
       "ok": true
      },
      {
       "t": "$x^2 - 3$",
       "fb": "Factors cancel, not terms.",
       "ok": false,
       "y": "Subtracted term by term, which division never allows."
      },
      {
       "t": "$x - 3$",
       "fb": "The other factor remains.",
       "ok": false,
       "y": "Cancelled the factor $x + 3$ instead of $x - 3$."
      },
      {
       "t": "$x + 3$ for all $x$",
       "fb": "$x = 3$ is not allowed.",
       "ok": false,
       "y": "Forgot that the original has no value at $x = 3$."
      }
     ],
     "sol": [
      {
       "p": "The top is a difference of squares, and one of its factors matches the bottom."
      },
      {
       "w": "$\\dfrac{(x - 3)(x + 3)}{x - 3} = x + 3$",
       "r": "Cancel the common factor.",
       "rules": [
        [
         "Difference of squares",
         "$(a + b)(a - b) = a^2 - b^2$",
         "$x^2 - 9 = (x - 3)(x + 3)$"
        ],
        [
         "Excluded values",
         "a denominator can never be $0$",
         "$x - 3$ cannot be $0$"
        ]
       ],
       "y": "Multiplying out gives $a^2 - ab + ab - b^2$, and the two middle terms cancel.\nDivision by $0$ has no value, because no number times $0$ gives back a number such as $5$."
      },
      {
       "k": "Trying $x = 10$, the fraction is $\\dfrac{91}{7}$, which is $13$."
      }
     ],
     "marks": 1
    },
    {
     "id": "f11-p4-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student cancels $\\dfrac{x + 6}{x + 2}$ to $\\dfrac{6}{2} = 3$. What is wrong?",
     "opts": [
      {
       "t": "$x$ is a term, not a factor",
       "fb": "Only common factors cancel.",
       "ok": true
      },
      {
       "t": "Nothing is wrong",
       "fb": "At $x = 2$ the value is $2$.",
       "ok": false,
       "y": "The value at $x = 2$ is $2$, which shows that $3$ is wrong."
      },
      {
       "t": "It should be $\\dfrac{x}{x}$",
       "fb": "That is also cancelling terms.",
       "ok": false,
       "y": "Striking out the two $x$s has the same fault, since they are terms."
      },
      {
       "t": "The answer should be $\\dfrac62$ for all $x$",
       "fb": "At $x = 0$ it is $3$ but not for $x = 2$.",
       "ok": false,
       "y": "A test at $x = 2$ gives $2$, so $3$ cannot hold for every input."
      }
     ],
     "sol": [
      {
       "p": "Test one value to see whether the student's result holds."
      },
      {
       "w": "$x = 2$: $\\dfrac{8}{4} = 2 \\ne 3$",
       "r": "Test a value.",
       "rules": [
        [
         "Cancelling a common factor",
         "$\\dfrac{ac}{bc} = \\dfrac ab$ when $c \\ne 0$",
         "$x$ is a term of a sum, not a factor"
        ]
       ],
       "y": "$\\dfrac cc = 1$, and multiplying by $1$ changes nothing. Only factors can cancel, never terms."
      },
      {
       "k": "Neither $x + 6$ nor $x + 2$ factors further, so nothing cancels."
      }
     ],
     "marks": 1
    },
    {
     "id": "f11-p4-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Cancel a factor",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Simplify $\\dfrac{36 k^7}{9 k^8}$ with a positive exponent.",
       "sol": [
        {
         "p": "Divide the numbers and the powers of $k$ separately."
        },
        {
         "w": "$\\dfrac{4}{k}$",
         "r": "Divide numbers and subtract exponents.",
         "m": "A1",
         "rules": [
          [
           "Quotient rule",
           "$\\dfrac{a^m}{a^n} = a^{m-n}$",
           "$k^{7-8} = k^{-1}$"
          ]
         ],
         "y": "Dividing cancels matching factors: $\\dfrac{5^3}{5^2} = \\dfrac{5 \\cdot 5 \\cdot 5}{5 \\cdot 5} = 5^{3-2}$. Fraction exponents follow the same rule."
        },
        {
         "w": "$k \\ne 0$",
         "r": "The denominator cannot be zero.",
         "m": "A1",
         "rules": [
          [
           "Excluded values",
           "a denominator can never be $0$",
           "$9k^8$ is $0$ at $k = 0$"
          ]
         ],
         "y": "Division by $0$ has no value, because no number times $0$ gives back a number such as $5$."
        },
        {
         "k": "Putting $k = 2$ into either form gives $2$."
        }
       ],
       "ans": "$\\dfrac4k$"
      }
     ],
     "marks": 2
    },
    {
     "id": "f11-p4-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Factor and cancel",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Simplify $\\dfrac{x^2 + 5x + 6}{x^2 - 4}$.",
       "sol": [
        {
         "p": "Factor both quadratics and cancel the factor they share."
        },
        {
         "w": "$\\dfrac{(x + 2)(x + 3)}{(x - 2)(x + 2)}$",
         "r": "Factor top and bottom.",
         "m": "M1",
         "rules": [
          [
           "Factoring a trinomial",
           "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
           "$x^2 + 5x + 6 = (x + 2)(x + 3)$"
          ],
          [
           "Difference of squares",
           "$(a + b)(a - b) = a^2 - b^2$",
           "$x^2 - 4 = (x - 2)(x + 2)$"
          ]
         ],
         "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end.\nMultiplying out gives $a^2 - ab + ab - b^2$, and the two middle terms cancel."
        },
        {
         "w": "$\\dfrac{x + 3}{x - 2}$",
         "r": "Cancel $x + 2$.",
         "m": "A1"
        },
        {
         "w": "$x \\ne \\pm 2$",
         "r": "The original denominator cannot be zero.",
         "m": "A1",
         "rules": [
          [
           "Excluded values",
           "a denominator can never be $0$",
           "the original bottom is $x^2 - 4$"
          ]
         ],
         "y": "Division by $0$ has no value, because no number times $0$ gives back a number such as $5$."
        },
        {
         "k": "Setting $x = 0$, the given and the simplified fraction both equal $-\\dfrac32$."
        }
       ],
       "ans": "$\\dfrac{x+3}{x-2}$"
      }
     ],
     "marks": 3
    },
    {
     "id": "f11-p4-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Harder factoring",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "Simplify $\\dfrac{2x^2 - 8x}{x^2 - 16}$ and state the excluded values.",
       "sol": [
        {
         "p": "Take out a common factor on top and use a difference of squares below."
        },
        {
         "w": "$2x(x - 4)$ over $(x - 4)(x + 4)$",
         "r": "Factor both.",
         "m": "M1",
         "rules": [
          [
           "Greatest common factor",
           "the greatest number, with the lowest power of each variable, that divides every term",
           "$2x$ divides both $2x^2$ and $8x$"
          ],
          [
           "Difference of squares",
           "$(a + b)(a - b) = a^2 - b^2$",
           "$x^2 - 16 = (x - 4)(x + 4)$"
          ]
         ],
         "y": "A higher power would not fit into the term that has the lowest one.\nMultiplying out gives $a^2 - ab + ab - b^2$, and the two middle terms cancel."
        },
        {
         "w": "$\\dfrac{2x}{x + 4}$",
         "r": "Cancel $x - 4$.",
         "m": "A1"
        },
        {
         "w": "$x \\ne 4$",
         "r": "From the factor cancelled.",
         "m": "A1"
        },
        {
         "w": "$x \\ne -4$",
         "r": "From the factor left.",
         "m": "A1",
         "rules": [
          [
           "Excluded values",
           "a denominator can never be $0$",
           "both factors of the original bottom count"
          ]
         ],
         "y": "Division by $0$ has no value, because no number times $0$ gives back a number such as $5$."
        },
        {
         "k": "At $x = 1$ the given fraction is $\\dfrac{-6}{-15}$, which reduces to $\\dfrac25$."
        }
       ],
       "ans": "$\\dfrac{2x}{x+4}$"
      }
     ],
     "marks": 4
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 5,
   "title": "Multiplying and dividing rational expressions",
   "skills": "Multiplying and dividing rational expressions",
   "topic": "Rational expressions",
   "uses": [
    4
   ],
   "goal": "Factor first, cancel across, and flip the divisor.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "f11-p5-m1",
     "type": "mcq",
     "kind": "First step",
     "stem": "To divide $\\dfrac{a}{b} \\div \\dfrac{c}{d}$,",
     "opts": [
      {
       "t": "multiply $\\dfrac{b}{a}$ by $\\dfrac{c}{d}$",
       "fb": "The first fraction stays as it is.",
       "ok": false,
       "y": "Flipped the first fraction, which gives the result upside down."
      },
      {
       "t": "add the fractions",
       "fb": "This is a division.",
       "ok": false,
       "y": "The sign asks for division, so no common denominator is needed."
      },
      {
       "t": "divide the tops and divide the bottoms only when equal",
       "fb": "Use the reciprocal.",
       "ok": false,
       "y": "That shortcut is not the general rule, which multiplies by the flipped divisor."
      },
      {
       "t": "multiply $\\dfrac{a}{b}$ by $\\dfrac{d}{c}$",
       "fb": "Multiply by the reciprocal of the divisor.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Dividing by a fraction is the same as multiplying by its reciprocal."
      },
      {
       "w": "$\\dfrac{a}{b} \\cdot \\dfrac{d}{c}$",
       "r": "Flip the second fraction.",
       "rules": [
        [
         "Dividing fractions",
         "$\\dfrac ab \\div \\dfrac cd = \\dfrac ab \\cdot \\dfrac dc$",
         "only the divisor is turned over"
        ]
       ],
       "y": "Dividing by $\\dfrac cd$ asks how many of them fit, which is the same as multiplying by $\\dfrac dc$."
      },
      {
       "k": "With numbers, a half divided by a quarter is $\\dfrac12 \\cdot 4 = 2$."
      }
     ],
     "marks": 1
    },
    {
     "id": "f11-p5-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "$\\dfrac{w + 5}{9w^3} \\cdot \\dfrac{3w^3}{w + 5}$ equals",
     "opts": [
      {
       "t": "$\\dfrac{w}{3}$",
       "fb": "The $w^3$ terms cancel completely.",
       "ok": false,
       "y": "The powers of $w$ are equal, so none is left over."
      },
      {
       "t": "$3$",
       "fb": "$\\tfrac39 = \\tfrac13$.",
       "ok": false,
       "y": "Turned $\\dfrac39$ upside down."
      },
      {
       "t": "$\\dfrac{(w+5)^2}{27w^6}$",
       "fb": "Cancel before multiplying.",
       "ok": false,
       "y": "Multiplied before cancelling and then mishandled the powers."
      },
      {
       "t": "$\\dfrac13$",
       "fb": "Cancel $w + 5$ and $3w^3$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Cancel matching factors across the two fractions before multiplying."
      },
      {
       "w": "$\\dfrac{3w^3}{9w^3} = \\dfrac13$",
       "r": "Cancel common factors.",
       "rules": [
        [
         "Multiplying fractions",
         "$\\dfrac ab \\cdot \\dfrac cd = \\dfrac{ac}{bd}$",
         "$w + 5$ is above and below, so it cancels"
        ]
       ],
       "y": "Taking $\\dfrac ab$ of $\\dfrac cd$ cuts into $b$ times as many parts and keeps $a$ times as many of them."
      },
      {
       "k": "Testing $w = 1$, the product $\\dfrac69 \\cdot \\dfrac36$ also comes to a third."
      }
     ],
     "marks": 1
    },
    {
     "id": "f11-p5-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "When dividing $\\dfrac{h - 4}{7h^3} \\div \\dfrac{3h - 12}{14h^2}$, a student flips the first fraction. What is wrong?",
     "opts": [
      {
       "t": "Only the second fraction (the divisor) is flipped",
       "fb": "Division means multiply by its reciprocal.",
       "ok": true
      },
      {
       "t": "The fractions cannot be divided",
       "fb": "They can.",
       "ok": false,
       "y": "Two rational expressions divide like any two fractions."
      },
      {
       "t": "Nothing is wrong",
       "fb": "The result would be the reciprocal.",
       "ok": false,
       "y": "The student's product is the reciprocal of the correct answer."
      },
      {
       "t": "Both must be flipped",
       "fb": "Flip only the divisor.",
       "ok": false,
       "y": "Turning over both fractions gives the quotient upside down."
      }
     ],
     "sol": [
      {
       "p": "Only the expression being divided by is turned over."
      },
      {
       "w": "$\\dfrac{h-4}{7h^3} \\cdot \\dfrac{14h^2}{3h-12}$",
       "r": "Flip the divisor only.",
       "rules": [
        [
         "Dividing fractions",
         "$\\dfrac ab \\div \\dfrac cd = \\dfrac ab \\cdot \\dfrac dc$",
         "the divisor is $\\dfrac{3h - 12}{14h^2}$"
        ]
       ],
       "y": "Dividing by $\\dfrac cd$ asks how many of them fit, which is the same as multiplying by $\\dfrac dc$."
      },
      {
       "k": "Done correctly, it reduces to $\\dfrac{2}{3h}$."
      }
     ],
     "marks": 1
    },
    {
     "id": "f11-p5-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Multiply",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Simplify $\\dfrac{3x}{4} \\cdot \\dfrac{8}{x^2}$.",
       "sol": [
        {
         "p": "Multiply straight across, then reduce."
        },
        {
         "w": "$\\dfrac{24x}{4x^2}$",
         "r": "Multiply tops and bottoms.",
         "m": "M1",
         "rules": [
          [
           "Multiplying fractions",
           "$\\dfrac ab \\cdot \\dfrac cd = \\dfrac{ac}{bd}$",
           "$3x \\cdot 8$ over $4 \\cdot x^2$"
          ]
         ],
         "y": "Taking $\\dfrac ab$ of $\\dfrac cd$ cuts into $b$ times as many parts and keeps $a$ times as many of them."
        },
        {
         "w": "$\\dfrac{6}{x}$",
         "r": "Cancel.",
         "m": "A1",
         "rules": [
          [
           "Cancelling a common factor",
           "$\\dfrac{ac}{bc} = \\dfrac ab$ when $c \\ne 0$",
           "$4x$ divides top and bottom"
          ]
         ],
         "y": "$\\dfrac cc = 1$, and multiplying by $1$ changes nothing. Only factors can cancel, never terms."
        },
        {
         "k": "At $x = 2$ the product is $\\dfrac64 \\cdot 2 = 3$, and $\\dfrac62$ is also $3$."
        }
       ],
       "ans": "$\\dfrac6x$"
      }
     ],
     "marks": 2
    },
    {
     "id": "f11-p5-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Divide",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Simplify $\\dfrac{h - 4}{7h^3} \\div \\dfrac{3h - 12}{14h^2}$.",
       "sol": [
        {
         "p": "Turn division into multiplication, factor, then cancel."
        },
        {
         "w": "$\\dfrac{h - 4}{7h^3} \\cdot \\dfrac{14h^2}{3(h - 4)}$",
         "r": "Flip the divisor and factor.",
         "m": "M1",
         "rules": [
          [
           "Dividing fractions",
           "$\\dfrac ab \\div \\dfrac cd = \\dfrac ab \\cdot \\dfrac dc$",
           "multiply by the reciprocal"
          ],
          [
           "Greatest common factor",
           "the greatest number, with the lowest power of each variable, that divides every term",
           "$3h - 12 = 3(h - 4)$"
          ]
         ],
         "y": "Dividing by $\\dfrac cd$ asks how many of them fit, which is the same as multiplying by $\\dfrac dc$.\nA higher power would not fit into the term that has the lowest one."
        },
        {
         "w": "$\\dfrac{14h^2}{21h^3}$",
         "r": "Cancel $h - 4$.",
         "m": "M1"
        },
        {
         "w": "$\\dfrac{2}{3h}$",
         "r": "Cancel $7h^2$.",
         "m": "A1",
         "rules": [
          [
           "Cancelling a common factor",
           "$\\dfrac{ac}{bc} = \\dfrac ab$ when $c \\ne 0$",
           "$14h^2 = 7h^2 \\cdot 2$"
          ]
         ],
         "y": "$\\dfrac cc = 1$, and multiplying by $1$ changes nothing. Only factors can cancel, never terms."
        },
        {
         "k": "At $h = 1$ the original is $\\dfrac{-3}{7} \\div \\dfrac{-9}{14}$, which is $\\dfrac23$."
        }
       ],
       "ans": "$\\dfrac{2}{3h}$"
      }
     ],
     "marks": 3
    },
    {
     "id": "f11-p5-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "With trinomials",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "Simplify $\\dfrac{x^2 - 1}{x^2 + 3x} \\cdot \\dfrac{x}{x - 1}$.",
       "sol": [
        {
         "p": "Factor every part before touching anything, so that common factors show."
        },
        {
         "w": "$x^2 - 1 = (x - 1)(x + 1)$",
         "r": "Factor the first numerator.",
         "m": "M1",
         "rules": [
          [
           "Difference of squares",
           "$(a + b)(a - b) = a^2 - b^2$",
           "$x^2 - 1^2$"
          ]
         ],
         "y": "Multiplying out gives $a^2 - ab + ab - b^2$, and the two middle terms cancel."
        },
        {
         "w": "$x^2 + 3x = x(x + 3)$",
         "r": "Factor the first denominator.",
         "m": "M1",
         "rules": [
          [
           "Greatest common factor",
           "the greatest number, with the lowest power of each variable, that divides every term",
           "$x$ is in both terms"
          ]
         ],
         "y": "A higher power would not fit into the term that has the lowest one."
        },
        {
         "w": "Cancel $x$ and $x - 1$",
         "r": "Common factors cancel.",
         "m": "A1"
        },
        {
         "w": "$\\dfrac{x + 1}{x + 3}$",
         "r": "Write what remains.",
         "m": "A1",
         "rules": [
          [
           "Cancelling a common factor",
           "$\\dfrac{ac}{bc} = \\dfrac ab$ when $c \\ne 0$",
           "each appears once above and once below"
          ]
         ],
         "y": "$\\dfrac cc = 1$, and multiplying by $1$ changes nothing. Only factors can cancel, never terms."
        },
        {
         "k": "At $x = 2$ the product is $\\dfrac{3}{10} \\cdot 2$, matching $\\dfrac35$ from the answer."
        }
       ],
       "ans": "$\\dfrac{x+1}{x+3}$"
      }
     ],
     "marks": 4
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 6,
   "title": "Dividing polynomials",
   "skills": "Dividing polynomials",
   "topic": "Rational expressions",
   "uses": [
    4
   ],
   "goal": "Divide by factoring or by long division, and write any remainder over the divisor.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "f11-p6-m1",
     "type": "mcq",
     "kind": "First step",
     "stem": "To divide $q^2 + 2q - 35$ by $q - 5$, one method is to",
     "opts": [
      {
       "t": "square the divisor",
       "fb": "That is not division.",
       "ok": false,
       "y": "Squaring the divisor builds a bigger polynomial instead of splitting one."
      },
      {
       "t": "factor the dividend as $(q - 5)(q + 7)$",
       "fb": "Then cancel $q - 5$.",
       "ok": true
      },
      {
       "t": "subtract $q - 5$ from the dividend",
       "fb": "Division is not a single subtraction.",
       "ok": false,
       "y": "Taking the divisor away once is not the same as dividing by it."
      },
      {
       "t": "divide $q^2$ by $-5$",
       "fb": "Start with the leading terms.",
       "ok": false,
       "y": "Division starts from the leading terms, $q^2$ by $q$."
      }
     ],
     "sol": [
      {
       "p": "If the divisor is a factor of the dividend, factoring finishes the division."
      },
      {
       "w": "$(q - 5)(q + 7) = q^2 + 2q - 35$",
       "r": "Check by expanding.",
       "rules": [
        [
         "Factoring a trinomial",
         "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
         "$-5 + 7 = 2$ and $(-5)(7) = -35$"
        ]
       ],
       "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
      },
      {
       "k": "So the quotient is $q + 7$ with nothing left over."
      }
     ],
     "marks": 1
    },
    {
     "id": "f11-p6-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "The remainder when $e^2 - 6e + 13$ is divided by $e - 4$ is",
     "opts": [
      {
       "t": "$53$",
       "fb": "Substitute $e = 4$, not $-4$.",
       "ok": false,
       "y": "Used $e = -4$ in place of $e = 4$."
      },
      {
       "t": "$13$",
       "fb": "That is the constant term.",
       "ok": false,
       "y": "The constant term alone ignores the other terms at $e = 4$."
      },
      {
       "t": "$5$",
       "fb": "Put $e = 4$: $16 - 24 + 13 = 5$.",
       "ok": true
      },
      {
       "t": "$0$",
       "fb": "$e - 4$ is not a factor.",
       "ok": false,
       "y": "A zero remainder would make $e - 4$ a factor, but the value at $4$ is not $0$."
      }
     ],
     "sol": [
      {
       "p": "The remainder equals the value of the polynomial where the divisor is $0$."
      },
      {
       "w": "$16 - 24 + 13 = 5$",
       "r": "Substitute the zero of the divisor.",
       "rules": [
        [
         "Remainder theorem",
         "dividing $p(x)$ by $x - r$ leaves the remainder $p(r)$",
         "the divisor is $0$ at $e = 4$"
        ]
       ],
       "y": "$p(x)$ equals $x - r$ times the quotient, plus the remainder, and at $x = r$ the first part is $0$."
      },
      {
       "k": "Long division agrees: the quotient $e - 2$ leaves $5$ over."
      }
     ],
     "marks": 1
    },
    {
     "id": "f11-p6-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student writes $\\dfrac{x^2 + 5}{x} = x + 5$. What is wrong?",
     "opts": [
      {
       "t": "Nothing is wrong",
       "fb": "At $x = 1$: $6 \\ne 6$ only by chance.",
       "ok": false,
       "y": "The two sides are $4.5$ and $7$ when $x = 2$."
      },
      {
       "t": "The answer is $x^2 + 5$",
       "fb": "Dividing changes it.",
       "ok": false,
       "y": "Dividing by $x$ changes the expression unless $x = 1$."
      },
      {
       "t": "Every term is divided: $x + \\dfrac5x$",
       "fb": "The $5$ must be divided by $x$ too.",
       "ok": true
      },
      {
       "t": "It is $2x + 5$",
       "fb": "That is not division.",
       "ok": false,
       "y": "Adding the pieces is not what a fraction bar means."
      }
     ],
     "sol": [
      {
       "p": "A fraction bar divides the whole top, so every term gets divided."
      },
      {
       "w": "$\\dfrac{x^2}{x} + \\dfrac5x$",
       "r": "Split the numerator.",
       "rules": [
        [
         "Splitting a fraction",
         "$\\dfrac{p + q}{r} = \\dfrac pr + \\dfrac qr$",
         "both terms sit over $x$"
        ]
       ],
       "y": "Dividing a sum by a number divides each part of the sum by it."
      },
      {
       "k": "At $x = 5$ the fraction equals $6$, far from the student's $10$."
      }
     ],
     "marks": 1
    },
    {
     "id": "f11-p6-f1",
     "type": "frq",
     "level": "Basic",
     "title": "By factoring",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Divide $x^2 + 7x + 12$ by $x + 3$.",
       "sol": [
        {
         "p": "Factor the dividend and look for the divisor among the factors."
        },
        {
         "f": "[[area x 4 | x 3 | x² 4x ; 3x 12]]",
         "c": "The area is $x^2 + 7x + 12$ and one side is $x + 3$. Read off the other side."
        },
        {
         "w": "$(x + 3)(x + 4)$",
         "r": "Factor the dividend.",
         "m": "M1",
         "rules": [
          [
           "Factoring a trinomial",
           "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
           "$3 + 4 = 7$ and $3 \\cdot 4 = 12$"
          ]
         ],
         "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
        },
        {
         "w": "$x + 4$",
         "r": "Cancel the divisor.",
         "m": "A1",
         "rules": [
          [
           "Cancelling a common factor",
           "$\\dfrac{ac}{bc} = \\dfrac ab$ when $c \\ne 0$",
           "the factor is $x + 3$"
          ]
         ],
         "y": "$\\dfrac cc = 1$, and multiplying by $1$ changes nothing. Only factors can cancel, never terms."
        },
        {
         "k": "Using $x = 1$, the division is $20 \\div 4$, which agrees with $x + 4$."
        }
       ],
       "ans": "$x + 4$"
      }
     ],
     "marks": 2
    },
    {
     "id": "f11-p6-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Long division",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "Divide $e^2 - 6e + 13$ by $e - 4$.",
       "sol": [
        {
         "p": "Divide leading terms, subtract, and repeat until the degree is too small."
        },
        {
         "w": "$e(e - 4) = e^2 - 4e$",
         "r": "First term of the quotient is $e$.",
         "m": "M1"
        },
        {
         "w": "Subtract: $-2e + 13$",
         "r": "Take away and bring down.",
         "m": "M1"
        },
        {
         "w": "$-2(e - 4) = -2e + 8$, remainder $5$",
         "r": "Next term is $-2$.",
         "m": "A1"
        },
        {
         "w": "$e - 2 + \\dfrac{5}{e - 4}$",
         "r": "Put the remainder over the divisor.",
         "m": "A1"
        },
        {
         "k": "Multiplying back, $(e - 2)(e - 4) + 5$ is $e^2 - 6e + 13$."
        }
       ],
       "ans": "$e - 2 + \\dfrac{5}{e-4}$"
      }
     ],
     "marks": 4
    },
    {
     "id": "f11-p6-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Higher degree",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "Divide $2x^3 + 3x^2 - 5x + 1$ by $x + 2$.",
       "sol": [
        {
         "p": "Work from the highest power down, one term of the quotient at a time."
        },
        {
         "w": "$2x^2(x + 2) = 2x^3 + 4x^2$, leaving $-x^2 - 5x$",
         "r": "First step of long division.",
         "m": "M1"
        },
        {
         "w": "$-x(x + 2) = -x^2 - 2x$, leaving $-3x + 1$",
         "r": "Second step.",
         "m": "M1"
        },
        {
         "w": "$-3(x + 2) = -3x - 6$, remainder $7$",
         "r": "Third step.",
         "m": "A1"
        },
        {
         "w": "$2x^2 - x - 3 + \\dfrac{7}{x + 2}$",
         "r": "Write the answer.",
         "m": "A1",
         "rules": [
          [
           "Remainder theorem",
           "dividing $p(x)$ by $x - r$ leaves the remainder $p(r)$",
           "at $x = -2$ the polynomial equals $7$"
          ]
         ],
         "y": "$p(x)$ equals $x - r$ times the quotient, plus the remainder, and at $x = r$ the first part is $0$."
        },
        {
         "k": "Putting $x = 1$ in, the question and the answer both equal $\\dfrac13$."
        }
       ],
       "ans": "$2x^2 - x - 3 + \\dfrac{7}{x+2}$"
      }
     ],
     "marks": 4
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 7,
   "title": "Adding and subtracting rational expressions",
   "skills": "Adding and subtracting rational expressions",
   "topic": "Rational expressions",
   "uses": [
    4
   ],
   "goal": "Find a common denominator, then add the numerators.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "f11-p7-m1",
     "type": "mcq",
     "kind": "First step",
     "stem": "To add $\\dfrac{c + 5}{c^2 - 4} + \\dfrac{3c}{c - 2}$,",
     "opts": [
      {
       "t": "multiply the numerators",
       "fb": "This is an addition.",
       "ok": false,
       "y": "Multiplying the tops belongs to a product, not a sum."
      },
      {
       "t": "use the denominator $(c - 2)(c + 2)$",
       "fb": "It is a multiple of both.",
       "ok": true
      },
      {
       "t": "cancel the $c$ terms first",
       "fb": "They are terms.",
       "ok": false,
       "y": "The $c$ in $c + 5$ is a term, so it cannot be cancelled."
      },
      {
       "t": "add the denominators",
       "fb": "Denominators are not added.",
       "ok": false,
       "y": "Denominators name the size of the parts, so they are never added."
      }
     ],
     "sol": [
      {
       "p": "Factor the larger denominator and see whether the smaller one is already inside."
      },
      {
       "w": "$c^2 - 4 = (c - 2)(c + 2)$",
       "r": "Factor to find the common denominator.",
       "rules": [
        [
         "Difference of squares",
         "$(a + b)(a - b) = a^2 - b^2$",
         "$c^2 - 2^2$"
        ]
       ],
       "y": "Multiplying out gives $a^2 - ab + ab - b^2$, and the two middle terms cancel."
      },
      {
       "k": "Only the second fraction needs the extra factor $c + 2$."
      }
     ],
     "marks": 1
    },
    {
     "id": "f11-p7-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "$\\dfrac{5x^2}{x + 3} - \\dfrac{x - 7}{x + 3}$ equals",
     "opts": [
      {
       "t": "$\\dfrac{5x^2 - x + 7}{x + 3}$",
       "fb": "Subtract the whole numerator.",
       "ok": true
      },
      {
       "t": "$\\dfrac{5x^2 - x - 7}{x + 3}$",
       "fb": "The minus applies to $-7$ too.",
       "ok": false,
       "y": "Subtracted only the $x$ and left the $-7$ as it was."
      },
      {
       "t": "$\\dfrac{5x^2 - x + 7}{2x + 6}$",
       "fb": "The denominator stays.",
       "ok": false,
       "y": "Added the two denominators together."
      },
      {
       "t": "$\\dfrac{5x^2 + x - 7}{x + 3}$",
       "fb": "The signs flip.",
       "ok": false,
       "y": "Flipped the sign of the wrong term."
      }
     ],
     "sol": [
      {
       "p": "The minus sign applies to the whole second numerator, so bracket it."
      },
      {
       "w": "$5x^2 - (x - 7)$",
       "r": "Distribute the minus sign.",
       "rules": [
        [
         "Adding fractions",
         "$\\dfrac{a}{c} \\pm \\dfrac{b}{c} = \\dfrac{a \\pm b}{c}$",
         "the denominators already match"
        ]
       ],
       "y": "The denominator names the size of the parts, so only the number of parts is added or taken away."
      },
      {
       "k": "When $x = 0$ the given expression is $\\dfrac{7}{3}$, as this numerator gives."
      }
     ],
     "marks": 1
    },
    {
     "id": "f11-p7-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student writes $\\dfrac{1}{x} + \\dfrac{1}{3} = \\dfrac{2}{x + 3}$. What is wrong?",
     "opts": [
      {
       "t": "It should be $\\dfrac{1}{3x}$",
       "fb": "That is the product.",
       "ok": false,
       "y": "That is what the two fractions give when they are multiplied."
      },
      {
       "t": "Use a common denominator: $\\dfrac{3 + x}{3x}$",
       "fb": "Denominators are not added.",
       "ok": true
      },
      {
       "t": "Nothing is wrong",
       "fb": "At $x = 1$: $\\tfrac43 \\ne \\tfrac12$.",
       "ok": false,
       "y": "A test at $x = 1$ gives two different values."
      },
      {
       "t": "The numerators should be multiplied",
       "fb": "They are added after converting.",
       "ok": false,
       "y": "After the denominators match, the numerators are added."
      }
     ],
     "sol": [
      {
       "p": "Fractions can be added only once they share a denominator."
      },
      {
       "w": "$\\dfrac{3}{3x} + \\dfrac{x}{3x}$",
       "r": "Write over $3x$.",
       "rules": [
        [
         "Adding fractions",
         "$\\dfrac{a}{c} \\pm \\dfrac{b}{c} = \\dfrac{a \\pm b}{c}$",
         "both are now over $3x$"
        ]
       ],
       "y": "The denominator names the size of the parts, so only the number of parts is added or taken away."
      },
      {
       "k": "Using $x = 1$, the true sum is $\\dfrac43$ and not $\\dfrac12$."
      }
     ],
     "marks": 1
    },
    {
     "id": "f11-p7-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Same denominator",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Simplify $\\dfrac{5x}{x + 1} + \\dfrac{5}{x + 1}$.",
       "sol": [
        {
         "p": "The denominators match, so add the tops and see whether anything cancels."
        },
        {
         "w": "$\\dfrac{5x + 5}{x + 1}$",
         "r": "Add the numerators.",
         "m": "M1",
         "rules": [
          [
           "Adding fractions",
           "$\\dfrac{a}{c} \\pm \\dfrac{b}{c} = \\dfrac{a \\pm b}{c}$",
           "both are over $x + 1$"
          ]
         ],
         "y": "The denominator names the size of the parts, so only the number of parts is added or taken away."
        },
        {
         "w": "$5$ for $x \\ne -1$",
         "r": "Factor and cancel.",
         "m": "A1",
         "rules": [
          [
           "Greatest common factor",
           "the greatest number, with the lowest power of each variable, that divides every term",
           "$5x + 5 = 5(x + 1)$"
          ]
         ],
         "y": "A higher power would not fit into the term that has the lowest one."
        },
        {
         "k": "With $x = 4$ the two fractions are $4$ and $1$."
        }
       ],
       "ans": "$5$"
      }
     ],
     "marks": 2
    },
    {
     "id": "f11-p7-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Unlike denominators",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Simplify $\\dfrac{2}{x} + \\dfrac{3}{x + 4}$.",
       "sol": [
        {
         "p": "The two denominators share no factor, so use their product."
        },
        {
         "w": "$\\dfrac{2(x + 4)}{x(x + 4)} + \\dfrac{3x}{x(x + 4)}$",
         "r": "Write over $x(x + 4)$.",
         "m": "M1"
        },
        {
         "w": "$\\dfrac{2x + 8 + 3x}{x(x + 4)}$",
         "r": "Add the numerators.",
         "m": "M1",
         "rules": [
          [
           "Adding fractions",
           "$\\dfrac{a}{c} \\pm \\dfrac{b}{c} = \\dfrac{a \\pm b}{c}$",
           "the common denominator is $x(x + 4)$"
          ]
         ],
         "y": "The denominator names the size of the parts, so only the number of parts is added or taken away."
        },
        {
         "w": "$\\dfrac{5x + 8}{x(x + 4)}$",
         "r": "Collect like terms.",
         "m": "A1",
         "rules": [
          [
           "Like terms",
           "$px^n + qx^n = (p + q)x^n$",
           "$2x + 3x = 5x$"
          ]
         ],
         "y": "$2x^2 + 3x^2$ is two squares and three more squares, five squares in all."
        },
        {
         "k": "At $x = 1$ the sum $2 + \\dfrac35$ equals $\\dfrac{13}{5}$."
        }
       ],
       "ans": "$\\dfrac{5x+8}{x(x+4)}$"
      }
     ],
     "marks": 3
    },
    {
     "id": "f11-p7-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Factor first",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "Simplify $\\dfrac{c + 5}{c^2 - 4} + \\dfrac{3c}{c - 2}$.",
       "sol": [
        {
         "p": "Factor, bring both fractions to the same denominator, then add."
        },
        {
         "w": "$\\dfrac{c + 5}{(c - 2)(c + 2)} + \\dfrac{3c(c + 2)}{(c - 2)(c + 2)}$",
         "r": "Use the common denominator.",
         "m": "M1",
         "rules": [
          [
           "Difference of squares",
           "$(a + b)(a - b) = a^2 - b^2$",
           "$c^2 - 4 = (c - 2)(c + 2)$"
          ]
         ],
         "y": "Multiplying out gives $a^2 - ab + ab - b^2$, and the two middle terms cancel."
        },
        {
         "w": "$\\dfrac{c + 5 + 3c^2 + 6c}{(c - 2)(c + 2)}$",
         "r": "Add the numerators.",
         "m": "M1",
         "rules": [
          [
           "Adding fractions",
           "$\\dfrac{a}{c} \\pm \\dfrac{b}{c} = \\dfrac{a \\pm b}{c}$",
           "the denominators now agree"
          ]
         ],
         "y": "The denominator names the size of the parts, so only the number of parts is added or taken away."
        },
        {
         "w": "$\\dfrac{3c^2 + 7c + 5}{(c - 2)(c + 2)}$",
         "r": "Collect like terms.",
         "m": "A1"
        },
        {
         "w": "$c \\ne \\pm2$",
         "r": "Excluded values.",
         "m": "A1",
         "rules": [
          [
           "Excluded values",
           "a denominator can never be $0$",
           "either factor would be $0$"
          ]
         ],
         "y": "Division by $0$ has no value, because no number times $0$ gives back a number such as $5$."
        },
        {
         "k": "At $c = 0$ the question and the result both give $-\\dfrac54$."
        }
       ],
       "ans": "$\\dfrac{3c^2+7c+5}{c^2-4}$"
      }
     ],
     "marks": 4
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 8,
   "title": "Solving rational equations",
   "skills": "Solving rational equations",
   "topic": "Rational equations",
   "uses": [
    5,
    7
   ],
   "goal": "Multiply by the common denominator, solve, and reject values that make a denominator zero.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "f11-p8-m1",
     "type": "mcq",
     "kind": "First step",
     "stem": "To solve $\\dfrac{5}{x + 4} = \\dfrac{3}{x + 10}$,",
     "opts": [
      {
       "t": "add the denominators",
       "fb": "That is not allowed.",
       "ok": false,
       "y": "Adding the bottoms keeps the unknown in a denominator."
      },
      {
       "t": "set the numerators equal",
       "fb": "The denominators differ.",
       "ok": false,
       "y": "Equal fractions need equal tops only when the bottoms match."
      },
      {
       "t": "cross multiply to get $5(x + 10) = 3(x + 4)$",
       "fb": "This clears both denominators.",
       "ok": true
      },
      {
       "t": "subtract $4$ from each denominator",
       "fb": "That changes the fractions.",
       "ok": false,
       "y": "Changing both denominators changes the values of both fractions."
      }
     ],
     "sol": [
      {
       "p": "With one fraction on each side, cross multiply to clear both denominators."
      },
      {
       "w": "$5x + 50 = 3x + 12$",
       "r": "Cross multiply.",
       "rules": [
        [
         "Cross multiplication",
         "if $\\dfrac ab = \\dfrac cd$, then $ad = bc$",
         "$5(x + 10) = 3(x + 4)$"
        ]
       ],
       "y": "Multiply both sides by $bd$ and each denominator cancels."
      },
      {
       "k": "Solving gives $x = -19$, where both fractions equal $-\\dfrac13$."
      }
     ],
     "marks": 1
    },
    {
     "id": "f11-p8-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "A value that makes a denominator zero is",
     "opts": [
      {
       "t": "always the solution",
       "fb": "It cannot be used.",
       "ok": false,
       "y": "Algebra can produce it, but the original equation has no value there."
      },
      {
       "t": "allowed if it is positive",
       "fb": "Sign does not matter.",
       "ok": false,
       "y": "The sign of the value makes no difference."
      },
      {
       "t": "not a solution, even if algebra produces it",
       "fb": "The equation is undefined there.",
       "ok": true
      },
      {
       "t": "a solution for one side",
       "fb": "Both sides must be defined.",
       "ok": false,
       "y": "Both sides must exist for them to be equal."
      }
     ],
     "sol": [
      {
       "p": "Think about what the original equation means at such a value."
      },
      {
       "w": "Check each denominator",
       "r": "Exclude values that give zero.",
       "rules": [
        [
         "Excluded values",
         "a denominator can never be $0$",
         "an undefined side cannot equal anything"
        ]
       ],
       "y": "Division by $0$ has no value, because no number times $0$ gives back a number such as $5$."
      },
      {
       "k": "In $\\dfrac{x}{x - 1}$, trying $x = 1$ asks for $\\dfrac10$."
      }
     ],
     "marks": 1
    },
    {
     "id": "f11-p8-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student solves $\\dfrac{x}{x - 1} = \\dfrac{1}{x - 1}$ and writes $x = 1$. What is wrong?",
     "opts": [
      {
       "t": "Every $x$ works",
       "fb": "Only the excluded value satisfies the numerators.",
       "ok": false,
       "y": "Away from $1$, the numerators $x$ and $1$ are unequal."
      },
      {
       "t": "$x = 1$ makes the denominators zero, so there is no solution",
       "fb": "Always check.",
       "ok": true
      },
      {
       "t": "Nothing is wrong",
       "fb": "The equation is undefined there.",
       "ok": false,
       "y": "The proposed value divides by zero."
      },
      {
       "t": "$x = -1$ is the solution",
       "fb": "$\\tfrac{-1}{-2} \\ne \\tfrac{1}{-2}$.",
       "ok": false,
       "y": "Putting $-1$ in gives $\\dfrac12$ on one side and $-\\dfrac12$ on the other."
      }
     ],
     "sol": [
      {
       "p": "Solve, then test the answer against the denominators."
      },
      {
       "f": "[[plot -4 6 -5 5 | grid | rat 1,1,0]]",
       "c": "The graph of y = 1/(x − 1) has no point at x = 1."
      },
      {
       "w": "$x - 1 = 0$ at $x = 1$",
       "r": "Test the denominator.",
       "rules": [
        [
         "Excluded values",
         "a denominator can never be $0$",
         "$x = 1$ is not allowed"
        ]
       ],
       "y": "Division by $0$ has no value, because no number times $0$ gives back a number such as $5$."
      },
      {
       "k": "Multiplying by $x - 1$ forced $x = 1$, the single value that is barred."
      }
     ],
     "marks": 1
    },
    {
     "id": "f11-p8-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Cross multiply",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Solve $\\dfrac{x}{x - 1} = \\dfrac{12}{x + 5}$.",
       "sol": [
        {
         "p": "Cross multiply, solve the quadratic and check the denominators."
        },
        {
         "w": "$x(x + 5) = 12(x - 1)$",
         "r": "Cross multiply.",
         "m": "M1",
         "rules": [
          [
           "Cross multiplication",
           "if $\\dfrac ab = \\dfrac cd$, then $ad = bc$",
           "there is one fraction on each side"
          ]
         ],
         "y": "Multiply both sides by $bd$ and each denominator cancels."
        },
        {
         "w": "$x^2 - 7x + 12 = 0$",
         "r": "Collect on one side.",
         "m": "M1"
        },
        {
         "w": "$x = 3$ or $x = 4$",
         "r": "Factor; neither makes a denominator $0$.",
         "m": "A1",
         "rules": [
          [
           "Zero product property",
           "if $pq = 0$, then $p = 0$ or $q = 0$",
           "$(x - 3)(x - 4) = 0$"
          ]
         ],
         "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
        },
        {
         "k": "At $x = 3$ each side of the equation is $\\dfrac32$."
        }
       ],
       "ans": "$x = 3, 4$"
      }
     ],
     "marks": 3
    },
    {
     "id": "f11-p8-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Clear denominators",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Solve $\\dfrac{3}{m} + \\dfrac{1}{4} = \\dfrac{m - 6}{m}$.",
       "sol": [
        {
         "p": "Multiply every term by $4m$ to remove all the fractions at once."
        },
        {
         "w": "$12 + m = 4(m - 6)$",
         "r": "Multiply every term by $4m$.",
         "m": "M1",
         "rules": [
          [
           "Least common denominator",
           "multiply every term by the smallest number that all the denominators divide into",
           "$4m$ is divisible by $m$ and by $4$"
          ]
         ],
         "y": "Each denominator divides into that number, so every fraction turns into a whole amount."
        },
        {
         "w": "$12 + m = 4m - 24$",
         "r": "Multiply out.",
         "m": "M1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "$4(m - 6) = 4m - 24$"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "w": "$m = 12$",
         "r": "Solve; $m \\ne 0$.",
         "m": "A1"
        },
        {
         "k": "Both sides equal a half when $m = 12$."
        }
       ],
       "ans": "$12$"
      }
     ],
     "marks": 3
    },
    {
     "id": "f11-p8-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Working together",
     "stem": "One pipe fills a tank in $9$ hours and a second pipe fills it in $18$ hours.",
     "hint": "unknown",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "How long does it take with both pipes open?",
       "sol": [
        {
         "p": "Add the fractions of the tank that each pipe fills in an hour. Let $t$ be the joint time in hours."
        },
        {
         "f": "[[geo auto 330 110 | part 0,0 0.7,0 0.7,1.3 0,1.3 | part 0.7,0 1.4,0 1.4,1.3 0.7,1.3 | poly 1.4,0 2.1,0 2.1,1.3 1.4,1.3 | plain 2.1,0 2.8,0 2.8,1.3 2.1,1.3 | plain 2.8,0 3.5,0 3.5,1.3 2.8,1.3 | plain 3.5,0 4.2,0 4.2,1.3 3.5,1.3 | plain 4.2,0 4.9,0 4.9,1.3 4.2,1.3 | plain 4.9,0 5.6,0 5.6,1.3 4.9,1.3 | plain 5.6,0 6.3,0 6.3,1.3 5.6,1.3 | plain 6.3,0 7,0 7,1.3 6.3,1.3 | plain 7,0 7.7,0 7.7,1.3 7,1.3 | plain 7.7,0 8.4,0 8.4,1.3 7.7,1.3 | plain 8.4,0 9.1,0 9.1,1.3 8.4,1.3 | plain 9.1,0 9.8,0 9.8,1.3 9.1,1.3 | plain 9.8,0 10.5,0 10.5,1.3 9.8,1.3 | plain 10.5,0 11.2,0 11.2,1.3 10.5,1.3 | plain 11.2,0 11.9,0 11.9,1.3 11.2,1.3 | plain 11.9,0 12.6,0 12.6,1.3 11.9,1.3 | arr 0.7,-0.9 0.7,-0.1 | name 0.7,-1.4 first | arr 1.75,-0.9 1.75,-0.1 | name 2.7,-1.4 second | dim 0,1.3 12.6,1.3 full after t hours | seg 6.3,2.753 6.3,2.753]]",
         "c": "Let $t$ be the time to fill the tank. Cut the tank into $18$ parts. In one hour the first pipe fills $2$ parts and the second fills $1$."
        },
        {
         "w": "$\\dfrac19 + \\dfrac{1}{18} = \\dfrac1t$",
         "r": "Add the rates.",
         "m": "M1"
        },
        {
         "w": "$\\dfrac{1}{6} = \\dfrac{1}{t}$",
         "r": "Add the fractions.",
         "m": "M1",
         "rules": [
          [
           "Adding fractions",
           "$\\dfrac{a}{c} \\pm \\dfrac{b}{c} = \\dfrac{a \\pm b}{c}$",
           "$\\dfrac{2}{18} + \\dfrac{1}{18} = \\dfrac{3}{18}$"
          ]
         ],
         "y": "The denominator names the size of the parts, so only the number of parts is added or taken away."
        },
        {
         "w": "$t = 6$ h",
         "r": "Take the reciprocal.",
         "m": "A1"
        },
        {
         "k": "Together the pipes must beat the faster one alone, and $6 < 9$."
        }
       ],
       "ans": "$6$ hours"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Solve $\\tfrac{5}{y - 3} - \\tfrac{2}{y + 4} = \\tfrac{7y + 2}{y^2 + y - 12}$.",
       "sol": [
        {
         "p": "The right denominator is the product of the two left ones, so multiply through by it."
        },
        {
         "w": "$5(y + 4) - 2(y - 3) = 7y + 2$",
         "r": "Multiply by $(y - 3)(y + 4)$.",
         "m": "M1",
         "rules": [
          [
           "Least common denominator",
           "multiply every term by the smallest number that all the denominators divide into",
           "$y^2 + y - 12 = (y - 3)(y + 4)$"
          ]
         ],
         "y": "Each denominator divides into that number, so every fraction turns into a whole amount."
        },
        {
         "w": "$3y + 26 = 7y + 2$",
         "r": "Expand and collect.",
         "m": "M1"
        },
        {
         "w": "$y = 6$",
         "r": "Solve; it is allowed.",
         "m": "A1"
        },
        {
         "k": "With $y = 6$ each side equals $\\dfrac{22}{15}$."
        }
       ],
       "ans": "$6$"
      }
     ],
     "marks": 6
    }
   ],
   "calc": true,
   "mai": false
  }
 ],
 "set": [
  {
   "id": "f11-a-s-m1",
   "type": "mcq",
   "kind": "Direct variation",
   "stem": "$y$ varies directly with $x$, and $y = 18$ when $x = 6$. The equation is",
   "opts": [
    {
     "t": "$y = \\dfrac{108}{x}$",
     "fb": "That is inverse variation.",
     "ok": false,
     "y": "Multiplied the pair, which is how inverse variation works."
    },
    {
     "t": "$y = 3x$",
     "fb": "$k = \\dfrac{18}{6} = 3$.",
     "ok": true
    },
    {
     "t": "$y = \\dfrac13 x$",
     "fb": "$k$ is $y$ divided by $x$.",
     "ok": false,
     "y": "Divided $x$ by $y$ instead of $y$ by $x$."
    },
    {
     "t": "$y = x + 12$",
     "fb": "Direct variation has the form $y = kx$.",
     "ok": false,
     "y": "Adding $12$ fits this pair only and is not a multiplication."
    }
   ],
   "sol": [
    {
     "p": "Find the quotient that stays constant."
    },
    {
     "w": "$k = \\dfrac{y}{x} = \\dfrac{18}{6} = 3$",
     "r": "Divide $y$ by $x$ to find the constant.",
     "rules": [
      [
       "Direct variation",
       "$y = kx$, so $\\dfrac{y}{x} = k$",
       "the quotient is $\\dfrac{18}{6}$"
      ]
     ],
     "y": "Doubling $x$ doubles $y$, so the quotient stays at the same number, $k$."
    },
    {
     "k": "Three times $6$ makes $18$."
    }
   ],
   "marks": 1,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "f11-a-s-m2",
   "type": "mcq",
   "kind": "Asymptotes",
   "stem": "The asymptotes of $y = \\dfrac{1}{x - 3} + 2$ are",
   "opts": [
    {
     "t": "$x = 3$ and $y = 2$",
     "fb": "The denominator is zero at $x = 3$ and the graph levels off at $2$.",
     "ok": true
    },
    {
     "t": "$x = 3$ and $y = 0$",
     "fb": "The $+2$ moves the graph up.",
     "ok": false,
     "y": "Left out the upward shift of $2$."
    },
    {
     "t": "$x = -3$ and $y = 2$",
     "fb": "Solve $x - 3 = 0$.",
     "ok": false,
     "y": "Took the sign inside the denominator at face value."
    },
    {
     "t": "$x = 2$ and $y = 3$",
     "fb": "The two numbers are swapped.",
     "ok": false,
     "y": "Gave the outside number to the vertical line."
    }
   ],
   "sol": [
    {
     "p": "The denominator gives the vertical line and the added number gives the horizontal one."
    },
    {
     "f": "[[plot -3 9 -4 8 | grid | rat 1,3,2]]",
     "c": "The dashed lines are the asymptotes."
    },
    {
     "w": "$x - 3 = 0$ gives $x = 3$, and $y = 2$",
     "r": "Read the shifts from the equation.",
     "rules": [
      [
       "Reciprocal function",
       "$y = \\dfrac{a}{x - h} + k$ has asymptotes $x = h$ and $y = k$",
       "$h = 3$ and $k = 2$"
      ]
     ],
     "y": "At $x = h$ the denominator is $0$. Far from $h$ the fraction gets close to $0$, which leaves $k$."
    },
    {
     "k": "Very close to the line, at $x = 3.001$, the value is over $1000$."
    }
   ],
   "marks": 1,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "f11-a-s-m3",
   "type": "mcq",
   "kind": "Find the inverse",
   "stem": "The inverse of $y = 3x + 6$ is",
   "opts": [
    {
     "t": "$y = -3x - 6$",
     "fb": "That changes the signs, not the inverse.",
     "ok": false,
     "y": "Changing signs does not reverse multiplying and adding."
    },
    {
     "t": "$y = \\dfrac{x}{3} - 6$",
     "fb": "Divide the $6$ by $3$ too.",
     "ok": false,
     "y": "Divided only the $x$ by $3$ and left the $6$ whole."
    },
    {
     "t": "$y = \\dfrac{x}{3} - 2$",
     "fb": "Swap $x$ and $y$, then solve for $y$.",
     "ok": true
    },
    {
     "t": "$y = \\dfrac{1}{3x + 6}$",
     "fb": "That is the reciprocal.",
     "ok": false,
     "y": "A reciprocal does not swap input and output."
    }
   ],
   "sol": [
    {
     "p": "Swap the letters, then undo the $+6$ before the multiplication by $3$."
    },
    {
     "w": "$x = 3y + 6$",
     "r": "Swap $x$ and $y$.",
     "rules": [
      [
       "Inverse points",
       "$(a, b)$ on $f$ means $(b, a)$ on $f^{-1}$",
       "inputs and outputs trade places"
      ]
     ],
     "y": "The inverse runs the function backwards, so what went in now comes out."
    },
    {
     "w": "$y = \\dfrac{x - 6}{3} = \\dfrac{x}{3} - 2$",
     "r": "Subtract $6$, then divide by $3$."
    },
    {
     "f": "[[plot -7 9 -7 9 | grid | fn 3*x+6 | fn x/3-2 | fd x | pt 0,6 e (0, 6) | pt 6,0 s (6, 0)]]",
     "c": "The inverse is the reflection in the dashed line $y = x$."
    },
    {
     "k": "The original sends $1$ to $9$, and $\\dfrac93 - 2$ returns $1$."
    }
   ],
   "marks": 1,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "f11-a-s-m4",
   "type": "mcq",
   "kind": "Simplify",
   "stem": "$\\dfrac{6x^4}{15x}$ simplifies to",
   "opts": [
    {
     "t": "$\\dfrac{x^3}{9}$",
     "fb": "Divide $6$ and $15$ by $3$. Do not subtract.",
     "ok": false,
     "y": "Subtracted $6$ from $15$ instead of dividing both by $3$."
    },
    {
     "t": "$\\dfrac{2x^3}{5}$",
     "fb": "Divide the numbers by $3$ and subtract the exponents.",
     "ok": true
    },
    {
     "t": "$\\dfrac{2x^5}{5}$",
     "fb": "Subtract the exponents. Do not add them.",
     "ok": false,
     "y": "Added the exponents, which belongs to multiplication."
    },
    {
     "t": "$\\dfrac{2x^4}{5}$",
     "fb": "One factor of $x$ cancels too.",
     "ok": false,
     "y": "Left the $x$ in the denominator without cancelling it."
    }
   ],
   "sol": [
    {
     "p": "Reduce the numbers and the powers separately."
    },
    {
     "w": "$\\dfrac{6}{15} = \\dfrac25$ and $\\dfrac{x^4}{x} = x^3$",
     "r": "Simplify the numbers and the powers separately.",
     "rules": [
      [
       "Quotient rule",
       "$\\dfrac{a^m}{a^n} = a^{m-n}$",
       "$x^{4 - 1} = x^3$"
      ]
     ],
     "y": "Dividing cancels matching factors: $\\dfrac{5^3}{5^2} = \\dfrac{5 \\cdot 5 \\cdot 5}{5 \\cdot 5} = 5^{3-2}$. Fraction exponents follow the same rule."
    },
    {
     "k": "At $x = 1$ the given value is $\\dfrac{6}{15}$, equal to $\\dfrac25$."
    }
   ],
   "marks": 1,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "f11-a-s-m5",
   "type": "mcq",
   "kind": "Multiply",
   "stem": "$\\dfrac{x}{4} \\cdot \\dfrac{8}{x^3}$ equals",
   "opts": [
    {
     "t": "$\\dfrac{8 + x}{4 + x^3}$",
     "fb": "Multiply fractions. Do not add.",
     "ok": false,
     "y": "Added tops and bottoms, which is not how fractions multiply."
    },
    {
     "t": "$2x^2$",
     "fb": "There are more factors of $x$ on the bottom.",
     "ok": false,
     "y": "Put the leftover powers of $x$ on top instead of below."
    },
    {
     "t": "$\\dfrac{x^4}{32}$",
     "fb": "That multiplies by the reciprocal.",
     "ok": false,
     "y": "Multiplied by the second fraction turned upside down."
    },
    {
     "t": "$\\dfrac{2}{x^2}$",
     "fb": "$\\dfrac{8x}{4x^3} = \\dfrac{2}{x^2}$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "Multiply across and cancel."
    },
    {
     "w": "$\\dfrac{8x}{4x^3} = \\dfrac{2}{x^2}$",
     "r": "Multiply, then cancel common factors.",
     "rules": [
      [
       "Multiplying fractions",
       "$\\dfrac ab \\cdot \\dfrac cd = \\dfrac{ac}{bd}$",
       "$8x$ sits over $4x^3$"
      ]
     ],
     "y": "Taking $\\dfrac ab$ of $\\dfrac cd$ cuts into $b$ times as many parts and keeps $a$ times as many of them."
    },
    {
     "k": "Trying $x = 2$, the product is a half, and so is $\\dfrac{2}{4}$."
    }
   ],
   "marks": 1,
   "pages": [
    5
   ],
   "calc": true
  },
  {
   "id": "f11-a-s-m6",
   "type": "mcq",
   "kind": "Divide",
   "stem": "$(x^2 + 7x + 12) \\div (x + 3)$ equals",
   "opts": [
    {
     "t": "$x^2 + 6x + 9$",
     "fb": "Divide, do not subtract.",
     "ok": false,
     "y": "Took the divisor away instead of dividing by it."
    },
    {
     "t": "$x + 9$",
     "fb": "Factor the top first.",
     "ok": false,
     "y": "Took $3$ from $12$ instead of finding the other factor."
    },
    {
     "t": "$x - 4$",
     "fb": "The signs of the factors are positive.",
     "ok": false,
     "y": "Both factors of $12$ here are positive."
    },
    {
     "t": "$x + 4$",
     "fb": "$(x + 3)(x + 4) = x^2 + 7x + 12$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "The top factors, and one factor should match the divisor."
    },
    {
     "f": "[[area x 4 | x 3 | x² 4x ; 3x 12]]",
     "c": ""
    },
    {
     "w": "$\\dfrac{(x + 3)(x + 4)}{x + 3} = x + 4$",
     "r": "Factor and cancel.",
     "rules": [
      [
       "Factoring a trinomial",
       "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
       "$3 \\cdot 4 = 12$ and $3 + 4 = 7$"
      ]
     ],
     "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
    },
    {
     "k": "At $x = 0$ the division is $12 \\div 3$, which is $4$."
    }
   ],
   "marks": 1,
   "pages": [
    6
   ],
   "calc": true
  },
  {
   "id": "f11-a-s-m7",
   "type": "mcq",
   "kind": "Same denominator",
   "stem": "$\\dfrac{5}{x} + \\dfrac{2}{x}$ equals",
   "opts": [
    {
     "t": "$\\dfrac{7}{x}$",
     "fb": "Add the numerators and keep the denominator.",
     "ok": true
    },
    {
     "t": "$\\dfrac{7}{x^2}$",
     "fb": "The denominator stays $x$.",
     "ok": false,
     "y": "Multiplied the two denominators although they already match."
    },
    {
     "t": "$\\dfrac{7}{2x}$",
     "fb": "The denominator does not double.",
     "ok": false,
     "y": "Added the denominators as well as the numerators."
    },
    {
     "t": "$\\dfrac{10}{x}$",
     "fb": "Add the numerators. Do not multiply.",
     "ok": false,
     "y": "Multiplied the numerators in a sum."
    }
   ],
   "sol": [
    {
     "p": "The denominator is shared, so only the numerators combine."
    },
    {
     "w": "$\\dfrac{5 + 2}{x}$",
     "r": "The denominators are already the same.",
     "rules": [
      [
       "Adding fractions",
       "$\\dfrac{a}{c} \\pm \\dfrac{b}{c} = \\dfrac{a \\pm b}{c}$",
       "both are over $x$"
      ]
     ],
     "y": "The denominator names the size of the parts, so only the number of parts is added or taken away."
    },
    {
     "k": "With $x = 7$ the sum is $\\dfrac57 + \\dfrac27 = 1$, as $\\dfrac77$ predicts."
    }
   ],
   "marks": 1,
   "pages": [
    7
   ],
   "calc": true
  },
  {
   "id": "f11-a-s-m8",
   "type": "mcq",
   "kind": "Solve a proportion",
   "stem": "The solution of $\\dfrac{4}{x} = \\dfrac25$ is",
   "opts": [
    {
     "t": "$x = 7$",
     "fb": "Use multiplication, not addition.",
     "ok": false,
     "y": "Added numbers, which has no place in a proportion."
    },
    {
     "t": "$x = 10$",
     "fb": "$2x = 20$.",
     "ok": true
    },
    {
     "t": "$x = 2.5$",
     "fb": "That is $\\frac{5}{2}$. Multiply by $4$.",
     "ok": false,
     "y": "Divided $5$ by $2$ and stopped before using the $4$."
    },
    {
     "t": "$x = \\dfrac85$",
     "fb": "Cross multiply: $2x = 4 \\cdot 5$.",
     "ok": false,
     "y": "Multiplied straight across instead of cross multiplying."
    }
   ],
   "sol": [
    {
     "p": "Cross multiply to get a one step equation."
    },
    {
     "w": "$4 \\cdot 5 = 2x$",
     "r": "Cross multiply.",
     "rules": [
      [
       "Cross multiplication",
       "if $\\dfrac ab = \\dfrac cd$, then $ad = bc$",
       "the fractions are $\\dfrac4x$ and $\\dfrac25$"
      ]
     ],
     "y": "Multiply both sides by $bd$ and each denominator cancels."
    },
    {
     "w": "$x = 10$",
     "r": "Divide by $2$."
    },
    {
     "k": "The fraction $\\dfrac{4}{10}$ reduces to $\\dfrac25$."
    }
   ],
   "marks": 1,
   "pages": [
    8
   ],
   "calc": true
  },
  {
   "id": "f11-a-s-f1",
   "type": "frq",
   "level": "On-level",
   "title": "Inverse variation",
   "stem": "$y$ varies inversely with $x$, and $y = 8$ when $x = 3$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write the equation.",
     "sol": [
      {
       "p": "Call the constant product $k$ and find it from the given pair."
      },
      {
       "w": "$k = xy = 3 \\cdot 8 = 24$",
       "r": "Multiply the given values.",
       "m": "M1",
       "rules": [
        [
         "Inverse variation",
         "$y = \\dfrac{k}{x}$, so $xy = k$",
         "the pair is $(3, 8)$"
        ]
       ],
       "y": "Doubling $x$ halves $y$, so the product stays at the same number, $k$."
      },
      {
       "w": "$y = \\dfrac{24}{x}$",
       "r": "Put $k$ into $y = \\dfrac{k}{x}$.",
       "m": "A1"
      },
      {
       "k": "The equation returns $8$ when $x = 3$."
      }
     ],
     "ans": "$y = \\dfrac{24}{x}$"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "Find $y$ when $x = 12$.",
     "sol": [
      {
       "p": "Substitute into the equation just written."
      },
      {
       "f": "[[plot 0 15 0 15 | fn 24/x ; 1.6 15 | pt 3,8 ne (3, 8) | pt 12,2 ne (12, ?)]]",
       "c": "When $x$ is $4$ times as large, $y$ is $4$ times as small."
      },
      {
       "w": "$y = \\dfrac{24}{12} = 2$",
       "r": "Substitute $x = 12$.",
       "m": "A1"
      },
      {
       "k": "Four times the input gives a quarter of the output."
      }
     ],
     "ans": "$2$"
    }
   ],
   "marks": 3,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "f11-a-s-f2",
   "type": "frq",
   "level": "On-level",
   "title": "Graph it",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Graph $y = \\dfrac{2}{x} - 1$. State the asymptotes.",
     "sol": [
      {
       "p": "Find the asymptotes first, then plot points on both sides of the vertical one."
      },
      {
       "w": "Asymptotes $x = 0$ and $y = -1$",
       "r": "Read them from the form $y = \\dfrac{a}{x - h} + k$.",
       "m": "A1",
       "rules": [
        [
         "Reciprocal function",
         "$y = \\dfrac{a}{x - h} + k$ has asymptotes $x = h$ and $y = k$",
         "$a = 2$, $h = 0$ and $k = -1$"
        ]
       ],
       "y": "At $x = h$ the denominator is $0$. Far from $h$ the fraction gets close to $0$, which leaves $k$."
      },
      {
       "w": "Points $(1, 1)$, $(2, 0)$, $(-1, -3)$, $(-2, -2)$",
       "r": "Make a table on both sides of $x = 0$.",
       "m": "M1"
      },
      {
       "w": "[[plot -6 6 -6 5 | grid | rat 2,0,-1 | pt 1,1 e (1, 1) | pt -2,-2 w (−2, −2)]]",
       "r": "Draw both branches.",
       "m": "A1"
      },
      {
       "k": "Every plotted point has $x$ times one more than $y$ equal to $2$."
      }
     ],
     "ans": "$x = 0$ and $y = -1$"
    }
   ],
   "marks": 3,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "f11-a-s-f3",
   "type": "frq",
   "level": "On-level",
   "title": "Undo the function",
   "stem": "Let $f(x) = 5x - 10$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find $f^{-1}(x)$.",
     "sol": [
      {
       "p": "Swap and solve, reversing the steps in the opposite order."
      },
      {
       "w": "$x = 5y - 10$",
       "r": "Swap $x$ and $y$.",
       "m": "M1",
       "rules": [
        [
         "Inverse points",
         "$(a, b)$ on $f$ means $(b, a)$ on $f^{-1}$",
         "the letters swap roles"
        ]
       ],
       "y": "The inverse runs the function backwards, so what went in now comes out."
      },
      {
       "w": "$f^{-1}(x) = \\dfrac{x}{5} + 2$",
       "r": "Add $10$, then divide by $5$.",
       "m": "A1"
      },
      {
       "f": "[[plot -11 9 -11 9 | grid | fn 5*x-10 | fn x/5+2 | fd x]]",
       "c": "The inverse is the reflection in the dashed line $y = x$."
      },
      {
       "k": "Because $f(3) = 5$, the inverse should send $5$ to $3$, and $1 + 2$ is $3$."
      }
     ],
     "ans": "$\\dfrac{x}{5} + 2$"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "Check that $f(f^{-1}(x)) = x$.",
     "sol": [
      {
       "p": "Put the inverse into $f$ and watch the operations cancel."
      },
      {
       "w": "$5\\left(\\dfrac{x}{5} + 2\\right) - 10 = x$",
       "r": "Put $f^{-1}(x)$ into $f$ and expand.",
       "m": "A1",
       "rules": [
        [
         "Composite function",
         "$(f \\circ g)(x) = f(g(x))$",
         "$f$ acts on $\\dfrac{x}{5} + 2$"
        ]
       ],
       "y": "The inside function runs first, and its output becomes the input of the outside one."
      },
      {
       "k": "Trying $x = 15$, the inner value is $5$ and $f(5)$ is $15$."
      }
     ],
     "ans": "AG"
    }
   ],
   "marks": 3,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "f11-a-s-f4",
   "type": "frq",
   "level": "On-level",
   "title": "Cancel factors",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Simplify $\\dfrac{x^2 - 9}{x^2 + 5x + 6}$ and state the excluded values.",
     "sol": [
      {
       "p": "Factor both, cancel, and read the excluded values from the original bottom."
      },
      {
       "w": "$\\dfrac{(x - 3)(x + 3)}{(x + 2)(x + 3)}$",
       "r": "Factor the top and the bottom.",
       "m": "M1",
       "rules": [
        [
         "Difference of squares",
         "$(a + b)(a - b) = a^2 - b^2$",
         "$x^2 - 9 = (x - 3)(x + 3)$"
        ],
        [
         "Factoring a trinomial",
         "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
         "$x^2 + 5x + 6 = (x + 2)(x + 3)$"
        ]
       ],
       "y": "Multiplying out gives $a^2 - ab + ab - b^2$, and the two middle terms cancel.\nMultiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
      },
      {
       "w": "$\\dfrac{x - 3}{x + 2}$",
       "r": "Cancel the common factor.",
       "m": "A1",
       "rules": [
        [
         "Cancelling a common factor",
         "$\\dfrac{ac}{bc} = \\dfrac ab$ when $c \\ne 0$",
         "the factor is $x + 3$"
        ]
       ],
       "y": "$\\dfrac cc = 1$, and multiplying by $1$ changes nothing. Only factors can cancel, never terms."
      },
      {
       "w": "$x \\ne -2$ and $x \\ne -3$",
       "r": "Use the zeros of the original denominator.",
       "m": "A1",
       "rules": [
        [
         "Excluded values",
         "a denominator can never be $0$",
         "both original factors count"
        ]
       ],
       "y": "Division by $0$ has no value, because no number times $0$ gives back a number such as $5$."
      },
      {
       "k": "At $x = 3$ the given fraction and the simplified one are both zero."
      }
     ],
     "ans": "$\\dfrac{x - 3}{x + 2}$, $x \\ne -2, -3$"
    }
   ],
   "marks": 3,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "f11-a-s-f5",
   "type": "frq",
   "level": "On-level",
   "title": "Divide fractions",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Simplify $\\dfrac{x + 5}{3x} \\div \\dfrac{x^2 - 25}{6x^2}$.",
     "sol": [
      {
       "p": "Flip the divisor, factor, and cancel across the product."
      },
      {
       "w": "$\\dfrac{x + 5}{3x} \\cdot \\dfrac{6x^2}{x^2 - 25}$",
       "r": "Multiply by the reciprocal.",
       "m": "M1",
       "rules": [
        [
         "Dividing fractions",
         "$\\dfrac ab \\div \\dfrac cd = \\dfrac ab \\cdot \\dfrac dc$",
         "the divisor turns over"
        ]
       ],
       "y": "Dividing by $\\dfrac cd$ asks how many of them fit, which is the same as multiplying by $\\dfrac dc$."
      },
      {
       "w": "$\\dfrac{x + 5}{3x} \\cdot \\dfrac{6x^2}{(x - 5)(x + 5)}$",
       "r": "Factor the difference of squares.",
       "m": "M1",
       "rules": [
        [
         "Difference of squares",
         "$(a + b)(a - b) = a^2 - b^2$",
         "$x^2 - 25 = x^2 - 5^2$"
        ]
       ],
       "y": "Multiplying out gives $a^2 - ab + ab - b^2$, and the two middle terms cancel."
      },
      {
       "w": "$\\dfrac{2x}{x - 5}$",
       "r": "Cancel the common factors.",
       "m": "A1"
      },
      {
       "k": "At $x = 1$ the question is $2 \\div (-4)$, which matches $\\dfrac{2}{-4}$."
      }
     ],
     "ans": "$\\dfrac{2x}{x - 5}$"
    }
   ],
   "marks": 3,
   "pages": [
    5
   ],
   "calc": true
  },
  {
   "id": "f11-a-s-f6",
   "type": "frq",
   "level": "On-level",
   "title": "With a remainder",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Divide $x^2 - 5x + 11$ by $x - 2$.",
     "sol": [
      {
       "p": "Peel off multiples of $x - 2$ until only a number is left."
      },
      {
       "w": "$x^2 - 5x + 11 = x(x - 2) - 3x + 11$",
       "r": "Divide the first term by $x$ and subtract.",
       "m": "M1"
      },
      {
       "w": "$-3x + 11 = -3(x - 2) + 5$",
       "r": "Repeat with the new first term.",
       "m": "M1"
      },
      {
       "w": "$x - 3 + \\dfrac{5}{x - 2}$",
       "r": "Write quotient plus remainder over divisor.",
       "m": "A1",
       "rules": [
        [
         "Remainder theorem",
         "dividing $p(x)$ by $x - r$ leaves the remainder $p(r)$",
         "at $x = 2$ the dividend equals $5$"
        ]
       ],
       "y": "$p(x)$ equals $x - r$ times the quotient, plus the remainder, and at $x = r$ the first part is $0$."
      },
      {
       "k": "Multiplying back, $(x - 3)(x - 2) + 5$ returns the dividend."
      }
     ],
     "ans": "$x - 3 + \\dfrac{5}{x - 2}$"
    }
   ],
   "marks": 3,
   "pages": [
    6
   ],
   "calc": true
  },
  {
   "id": "f11-a-s-f7",
   "type": "frq",
   "level": "On-level",
   "title": "Unlike denominators",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Add $\\dfrac{3}{x - 1} + \\dfrac{2}{x + 1}$.",
     "sol": [
      {
       "p": "The common denominator is the product of the two, a difference of squares."
      },
      {
       "w": "$\\dfrac{3(x + 1)}{(x - 1)(x + 1)} + \\dfrac{2(x - 1)}{(x - 1)(x + 1)}$",
       "r": "Write both over the common denominator.",
       "m": "M1"
      },
      {
       "w": "$\\dfrac{3x + 3 + 2x - 2}{(x - 1)(x + 1)}$",
       "r": "Add the numerators.",
       "m": "M1",
       "rules": [
        [
         "Adding fractions",
         "$\\dfrac{a}{c} \\pm \\dfrac{b}{c} = \\dfrac{a \\pm b}{c}$",
         "the denominators are now equal"
        ]
       ],
       "y": "The denominator names the size of the parts, so only the number of parts is added or taken away."
      },
      {
       "w": "$\\dfrac{5x + 1}{x^2 - 1}$",
       "r": "Combine the like terms.",
       "m": "A1",
       "rules": [
        [
         "Difference of squares",
         "$(a + b)(a - b) = a^2 - b^2$",
         "$(x - 1)(x + 1) = x^2 - 1$"
        ]
       ],
       "y": "Multiplying out gives $a^2 - ab + ab - b^2$, and the two middle terms cancel."
      },
      {
       "k": "At $x = 2$ the sum $3 + \\dfrac23$ equals $\\dfrac{11}{3}$."
      }
     ],
     "ans": "$\\dfrac{5x + 1}{x^2 - 1}$"
    }
   ],
   "marks": 3,
   "pages": [
    7
   ],
   "calc": true
  },
  {
   "id": "f11-a-s-f8",
   "type": "frq",
   "level": "On-level",
   "title": "A rational equation",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Solve $\\dfrac{x}{x + 6} = \\dfrac{2}{x + 1}$.",
     "sol": [
      {
       "p": "Cross multiply, solve the quadratic and test both roots."
      },
      {
       "w": "$x(x + 1) = 2(x + 6)$",
       "r": "Cross multiply.",
       "m": "M1",
       "rules": [
        [
         "Cross multiplication",
         "if $\\dfrac ab = \\dfrac cd$, then $ad = bc$",
         "there is one fraction on each side"
        ]
       ],
       "y": "Multiply both sides by $bd$ and each denominator cancels."
      },
      {
       "w": "$x^2 - x - 12 = 0$, so $(x - 4)(x + 3) = 0$",
       "r": "Expand, collect and factor.",
       "m": "M1",
       "rules": [
        [
         "Factoring a trinomial",
         "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
         "$-4 + 3 = -1$ and $(-4)(3) = -12$"
        ]
       ],
       "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
      },
      {
       "w": "$x = 4$ or $x = -3$, and neither is excluded",
       "r": "Check that no denominator is zero.",
       "m": "A1",
       "rules": [
        [
         "Excluded values",
         "a denominator can never be $0$",
         "the barred values are $-6$ and $-1$"
        ]
       ],
       "y": "Division by $0$ has no value, because no number times $0$ gives back a number such as $5$."
      },
      {
       "k": "At $x = 4$ both fractions reduce to $\\dfrac25$."
      }
     ],
     "ans": "$x = 4$ or $x = -3$"
    }
   ],
   "marks": 3,
   "pages": [
    8
   ],
   "calc": true
  },
  {
   "id": "f11-a-s-f9",
   "type": "frq",
   "level": "Multistage",
   "title": "Sharing a bus",
   "stem": "A bus costs $6000$ baht. The cost is shared equally by $n$ students.\n\n[[plot 0 110 0 320 | fn 6000/x ; 20 105 | xl students n | yl cost each (baht)]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write the cost $c$ for each student and find it when $n = 40$.",
     "sol": [
      {
       "p": "Let $c$ be the cost for each student. Sharing equally means dividing the total by the number."
      },
      {
       "w": "$c = \\dfrac{6000}{n}$",
       "r": "The product $cn$ is always $6000$.",
       "m": "M1",
       "rules": [
        [
         "Inverse variation",
         "$y = \\dfrac{k}{x}$, so $xy = k$",
         "cost times students is the fixed total"
        ]
       ],
       "y": "Doubling $x$ halves $y$, so the product stays at the same number, $k$."
      },
      {
       "w": "$150$ baht",
       "r": "Put $n = 40$ into the equation.",
       "m": "A1"
      },
      {
       "f": "[[plot 0 110 0 320 | fn 6000/x ; 20 105 | xl students n | yl cost each c (baht) | pt 40,150 ne (40, 150)]]",
       "c": ""
      },
      {
       "k": "Forty payments of $150$ baht make $6000$ baht."
      }
     ],
     "ans": "$c = \\dfrac{6000}{n}$, $150$ baht"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Each student can pay at most $120$ baht. What is the fewest number of students?",
     "sol": [
      {
       "p": "The share falls as more students join, so find where it reaches $120$ baht."
      },
      {
       "w": "$\\dfrac{6000}{n} \\le 120$, so $n \\ge 50$",
       "r": "Multiply by $n$ and divide by $120$.",
       "m": "M1",
       "rules": [
        [
         "Multiplying by a positive number",
         "if $a < b$ and $c > 0$, then $ac < bc$, and the same for dividing",
         "$n$ counts students, so it is positive"
        ]
       ],
       "y": "A positive factor stretches the number line without turning it, so the order stays."
      },
      {
       "w": "$50$ students",
       "r": "Give the smallest whole number.",
       "m": "A1"
      },
      {
       "k": "With $49$ students the share would be just over $122$ baht."
      }
     ],
     "ans": "$50$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Can the cost for each student ever be $0$ baht? Explain.",
     "sol": [
      {
       "p": "A fraction is zero only when its top is zero."
      },
      {
       "w": "$\\dfrac{6000}{n}$ is never zero, because the top is not zero",
       "r": "Look at the fraction.",
       "m": "M1",
       "rules": [
        [
         "Zero of a fraction",
         "$\\dfrac pq = 0$ when $p = 0$ and $q \\ne 0$",
         "the top is always $6000$"
        ]
       ],
       "y": "A fraction is $0$ only when there is nothing on top to share out."
      },
      {
       "w": "No, $c = 0$ is an asymptote",
       "r": "The cost gets close to $0$ but never reaches it.",
       "m": "R1"
      },
      {
       "k": "Even a million students would each pay a small positive amount."
      }
     ],
     "ans": "No"
    }
   ],
   "marks": 6,
   "pages": [
    1,
    2
   ],
   "calc": true
  },
  {
   "id": "f11-a-s-f10",
   "type": "frq",
   "level": "Multistage",
   "title": "Filling a tank",
   "stem": "Pipe A fills a tank in $4$ hours. Pipe B fills it in $12$ hours.\n\n[[geo auto 260 190 | poly 0,0 8,0 8,5 0,5 | name 4,2.5 tank | arr -2,6 1,4.6 | arr 10,6 7,4.6 | name -2.4,6.4 A | name 10.4,6.4 B]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "What fraction of the tank do both pipes fill in one hour?",
     "sol": [
      {
       "p": "Work with rates: the part of the tank filled in one hour."
      },
      {
       "f": "[[geo auto 320 110 | part 0,0 1,0 1,1.4 0,1.4 | part 1,0 2,0 2,1.4 1,1.4 | part 2,0 3,0 3,1.4 2,1.4 | poly 3,0 4,0 4,1.4 3,1.4 | plain 4,0 5,0 5,1.4 4,1.4 | plain 5,0 6,0 6,1.4 5,1.4 | plain 6,0 7,0 7,1.4 6,1.4 | plain 7,0 8,0 8,1.4 7,1.4 | plain 8,0 9,0 9,1.4 8,1.4 | plain 9,0 10,0 10,1.4 9,1.4 | plain 10,0 11,0 11,1.4 10,1.4 | plain 11,0 12,0 12,1.4 11,1.4 | arr 1.5,-0.9 1.5,-0.1 | name 1.5,-1.5 A | arr 3.5,-0.9 3.5,-0.1 | name 3.5,-1.5 B]]",
       "c": "Cut the tank into $12$ parts. In one hour pipe A fills $3$ parts and pipe B fills $1$."
      },
      {
       "w": "$\\dfrac14 + \\dfrac1{12}$",
       "r": "Add the two rates.",
       "m": "M1"
      },
      {
       "w": "$\\dfrac13$ of the tank",
       "r": "Write over $12$ and simplify.",
       "m": "A1",
       "rules": [
        [
         "Adding fractions",
         "$\\dfrac{a}{c} \\pm \\dfrac{b}{c} = \\dfrac{a \\pm b}{c}$",
         "$\\dfrac{3}{12} + \\dfrac{1}{12} = \\dfrac{4}{12}$"
        ]
       ],
       "y": "The denominator names the size of the parts, so only the number of parts is added or taken away."
      },
      {
       "k": "Together they fill more each hour than pipe A does alone."
      }
     ],
     "ans": "$\\dfrac13$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "How long do both pipes take to fill the tank?",
     "sol": [
      {
       "p": "The tank is full when the parts added hour by hour make one whole."
      },
      {
       "w": "$\\dfrac13 \\times \\text{hours} = 1$",
       "r": "The fraction filled must be the whole tank.",
       "m": "M1"
      },
      {
       "w": "$3$ hours",
       "r": "Multiply by $3$.",
       "m": "A1"
      },
      {
       "k": "In $3$ hours pipe A fills three quarters and pipe B fills one quarter."
      }
     ],
     "ans": "$3$ hours"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Pipe A and another pipe C together take $2.4$ hours. How long does pipe C take alone?",
     "sol": [
      {
       "p": "The joint time gives the joint rate, and taking away pipe A leaves the rate of pipe C."
      },
      {
       "w": "$\\dfrac14 + \\dfrac{1}{\\text{hours for C}} = \\dfrac{5}{12}$",
       "r": "The joint rate is $1 \\div 2.4 = \\dfrac{5}{12}$.",
       "m": "M1"
      },
      {
       "w": "$\\dfrac{1}{\\text{hours for C}} = \\dfrac16$, so pipe C takes $6$ hours",
       "r": "Subtract $\\dfrac14$ and take the reciprocal.",
       "m": "A1",
       "rules": [
        [
         "Adding fractions",
         "$\\dfrac{a}{c} \\pm \\dfrac{b}{c} = \\dfrac{a \\pm b}{c}$",
         "$\\dfrac{5}{12} - \\dfrac{3}{12} = \\dfrac{2}{12}$"
        ]
       ],
       "y": "The denominator names the size of the parts, so only the number of parts is added or taken away."
      },
      {
       "k": "In $2.4$ hours pipe A fills $0.6$ of the tank and pipe C fills $0.4$."
      }
     ],
     "ans": "$6$ hours"
    }
   ],
   "marks": 6,
   "pages": [
    7,
    8
   ],
   "calc": true
  }
 ],
 "setb": [
  {
   "id": "f11-b-s-m1",
   "type": "mcq",
   "kind": "Which table",
   "stem": "Which table shows $y$ varying inversely with $x$?",
   "opts": [
    {
     "t": "$x$: $2, 3, 6$ and $y$: $4, 9, 36$",
     "fb": "Here $y = x^2$.",
     "ok": false,
     "y": "There the outputs are the squares of the inputs."
    },
    {
     "t": "$x$: $2, 3, 6$ and $y$: $12, 11, 8$",
     "fb": "The products are $24$, $33$ and $48$.",
     "ok": false,
     "y": "The products change from column to column."
    },
    {
     "t": "$x$: $2, 3, 6$ and $y$: $6, 9, 18$",
     "fb": "Here $y = 3x$, which is direct variation.",
     "ok": false,
     "y": "The quotient is constant there, so that is direct variation."
    },
    {
     "t": "$x$: $2, 3, 6$ and $y$: $12, 8, 4$",
     "fb": "Each product $xy$ is $24$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "Inverse variation means that each column has the same product."
    },
    {
     "w": "$2 \\cdot 12 = 3 \\cdot 8 = 6 \\cdot 4 = 24$",
     "r": "Inverse variation has a constant product.",
     "rules": [
      [
       "Inverse variation",
       "$y = \\dfrac{k}{x}$, so $xy = k$",
       "the product is $24$ every time"
      ]
     ],
     "y": "Doubling $x$ halves $y$, so the product stays at the same number, $k$."
    },
    {
     "k": "Doubling $x$ from $3$ to $6$ halves $y$ from $8$ to $4$."
    }
   ],
   "marks": 1,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "f11-b-s-m2",
   "type": "mcq",
   "kind": "Match the asymptotes",
   "stem": "Which function has asymptotes $x = -2$ and $y = 1$?",
   "opts": [
    {
     "t": "$y = \\dfrac{1}{x + 2} + 1$",
     "fb": "The denominator is zero at $x = -2$ and the graph is raised by $1$.",
     "ok": true
    },
    {
     "t": "$y = \\dfrac{1}{x - 2} + 1$",
     "fb": "Its vertical asymptote is $x = 2$.",
     "ok": false,
     "y": "The denominator there is zero at $x = 2$."
    },
    {
     "t": "$y = \\dfrac{1}{x + 1} - 2$",
     "fb": "The two numbers are swapped.",
     "ok": false,
     "y": "That one has asymptotes $x = -1$ and $y = -2$."
    },
    {
     "t": "$y = \\dfrac{1}{x + 2} - 1$",
     "fb": "Its horizontal asymptote is $y = -1$.",
     "ok": false,
     "y": "That graph is lowered, so its horizontal line is at $-1$."
    }
   ],
   "sol": [
    {
     "p": "Match the denominator to the vertical line and the added number to the horizontal one."
    },
    {
     "f": "[[plot -8 4 -5 7 | grid | rat 1,-2,1]]",
     "c": "The dashed lines are the asymptotes."
    },
    {
     "w": "$x + 2 = 0$ and $y = 1$",
     "r": "Read each line from the equation.",
     "rules": [
      [
       "Reciprocal function",
       "$y = \\dfrac{a}{x - h} + k$ has asymptotes $x = h$ and $y = k$",
       "$h = -2$ and $k = 1$"
      ]
     ],
     "y": "At $x = h$ the denominator is $0$. Far from $h$ the fraction gets close to $0$, which leaves $k$."
    },
    {
     "k": "Far to the right the output creeps down toward $1$."
    }
   ],
   "marks": 1,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "f11-b-s-m3",
   "type": "mcq",
   "kind": "A point on the inverse",
   "stem": "The point $(2, 7)$ is on the graph of $f$. Which point is on the graph of $f^{-1}$?",
   "opts": [
    {
     "t": "$(-7, 2)$",
     "fb": "Only the order swaps.",
     "ok": false,
     "y": "Only the order swaps, with no change of sign."
    },
    {
     "t": "$(-2, -7)$",
     "fb": "That changes both signs.",
     "ok": false,
     "y": "Negating both numbers reflects through the origin, which is not the inverse."
    },
    {
     "t": "$(7, 2)$",
     "fb": "An inverse swaps the inputs and outputs.",
     "ok": true
    },
    {
     "t": "$(2, \\frac17)$",
     "fb": "That takes a reciprocal.",
     "ok": false,
     "y": "A reciprocal changes a value without swapping the roles."
    }
   ],
   "sol": [
    {
     "p": "The inverse swaps the two numbers in each point."
    },
    {
     "f": "[[plot -1 9 -1 9 | grid | dash 1,0 | pt 2,7 w (2, 7) | pt 7,2 s (7, 2)]]",
     "c": "The two points mirror each other in y = x."
    },
    {
     "w": "$f(2) = 7$ means $f^{-1}(7) = 2$",
     "r": "Swap the coordinates.",
     "rules": [
      [
       "Inverse points",
       "$(a, b)$ on $f$ means $(b, a)$ on $f^{-1}$",
       "$(2, 7)$ becomes $(7, 2)$"
      ]
     ],
     "y": "The inverse runs the function backwards, so what went in now comes out."
    },
    {
     "k": "The midpoint of the two points, $(4.5, 4.5)$, sits on the mirror line."
    }
   ],
   "marks": 1,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "f11-b-s-m4",
   "type": "mcq",
   "kind": "Undefined values",
   "stem": "Which values of $x$ make $\\dfrac{x + 1}{x^2 - 4x}$ undefined?",
   "opts": [
    {
     "t": "$4$ only",
     "fb": "The factor $x$ also gives zero.",
     "ok": false,
     "y": "Dividing by $x$ first lost the value $0$."
    },
    {
     "t": "$0$ and $4$",
     "fb": "$x^2 - 4x = x(x - 4)$.",
     "ok": true
    },
    {
     "t": "$2$ and $-2$",
     "fb": "That is for $x^2 - 4$.",
     "ok": false,
     "y": "Factored the bottom as if it were $x^2 - 4$."
    },
    {
     "t": "$-1$",
     "fb": "That makes the numerator zero, which is allowed.",
     "ok": false,
     "y": "A zero numerator is fine, because the fraction is then zero."
    }
   ],
   "sol": [
    {
     "p": "Only a zero denominator makes a fraction undefined."
    },
    {
     "w": "$x(x - 4) = 0$",
     "r": "Set the denominator equal to zero.",
     "rules": [
      [
       "Zero product property",
       "if $pq = 0$, then $p = 0$ or $q = 0$",
       "$x = 0$ or $x - 4 = 0$"
      ],
      [
       "Excluded values",
       "a denominator can never be $0$",
       "both values are barred"
      ]
     ],
     "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero.\nDivision by $0$ has no value, because no number times $0$ gives back a number such as $5$."
    },
    {
     "k": "The bottom at $x = 4$ is $16 - 16$."
    }
   ],
   "marks": 1,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "f11-b-s-m5",
   "type": "mcq",
   "kind": "Divide",
   "stem": "$\\dfrac{x^2}{x + 2} \\div \\dfrac{x}{x + 2}$ equals",
   "opts": [
    {
     "t": "$x^2$",
     "fb": "One factor of $x$ cancels.",
     "ok": false,
     "y": "Cancelled $x + 2$ but left both copies of $x$."
    },
    {
     "t": "$x$",
     "fb": "The factors $x + 2$ cancel and one $x$ cancels.",
     "ok": true
    },
    {
     "t": "$\\dfrac{x^3}{(x + 2)^2}$",
     "fb": "That multiplies without taking the reciprocal.",
     "ok": false,
     "y": "Multiplied the two fractions as they stand."
    },
    {
     "t": "$\\dfrac1x$",
     "fb": "The reciprocal is used the wrong way round.",
     "ok": false,
     "y": "Flipped the first fraction instead of the second."
    }
   ],
   "sol": [
    {
     "p": "Multiply by the reciprocal and cancel."
    },
    {
     "w": "$\\dfrac{x^2}{x + 2} \\cdot \\dfrac{x + 2}{x} = x$",
     "r": "Multiply by the reciprocal and cancel.",
     "rules": [
      [
       "Dividing fractions",
       "$\\dfrac ab \\div \\dfrac cd = \\dfrac ab \\cdot \\dfrac dc$",
       "the divisor is $\\dfrac{x}{x + 2}$"
      ]
     ],
     "y": "Dividing by $\\dfrac cd$ asks how many of them fit, which is the same as multiplying by $\\dfrac dc$."
    },
    {
     "k": "At $x = 3$ the division is $\\dfrac95 \\div \\dfrac35$, which is $3$."
    }
   ],
   "marks": 1,
   "pages": [
    5
   ],
   "calc": true
  },
  {
   "id": "f11-b-s-m6",
   "type": "mcq",
   "kind": "The remainder",
   "stem": "The remainder when $x^2 + 3x + 5$ is divided by $x + 1$ is",
   "opts": [
    {
     "t": "$9$",
     "fb": "Put $x = -1$, not $x = 1$.",
     "ok": false,
     "y": "Substituted $1$, but the divisor is zero at $-1$."
    },
    {
     "t": "$3$",
     "fb": "$(x + 1)(x + 2) = x^2 + 3x + 2$, and $5 - 2 = 3$.",
     "ok": true
    },
    {
     "t": "$5$",
     "fb": "The constant in the product must be taken off.",
     "ok": false,
     "y": "The $5$ still contains the $2$ that the factors use up."
    },
    {
     "t": "$2$",
     "fb": "That is the constant in $(x + 1)(x + 2)$.",
     "ok": false,
     "y": "That is the part of $5$ already used, not what is left."
    }
   ],
   "sol": [
    {
     "p": "The remainder is the value of the polynomial where $x + 1$ is zero."
    },
    {
     "w": "$x^2 + 3x + 5 = (x + 1)(x + 2) + 3$",
     "r": "Divide and collect what is left over.",
     "rules": [
      [
       "Remainder theorem",
       "dividing $p(x)$ by $x - r$ leaves the remainder $p(r)$",
       "the value at $x = -1$ is $1 - 3 + 5$"
      ]
     ],
     "y": "$p(x)$ equals $x - r$ times the quotient, plus the remainder, and at $x = r$ the first part is $0$."
    },
    {
     "k": "Both methods agree on a remainder of $3$."
    }
   ],
   "marks": 1,
   "pages": [
    6
   ],
   "calc": true
  },
  {
   "id": "f11-b-s-m7",
   "type": "mcq",
   "kind": "Common denominator",
   "stem": "The least common denominator of $\\dfrac{1}{6x}$ and $\\dfrac{1}{4x^2}$ is",
   "opts": [
    {
     "t": "$2x$",
     "fb": "That is the greatest common factor.",
     "ok": false,
     "y": "That is a shared factor, not a shared multiple."
    },
    {
     "t": "$24x^3$",
     "fb": "It works but is not the least.",
     "ok": false,
     "y": "Multiplying the two denominators works but is larger than needed."
    },
    {
     "t": "$10x^3$",
     "fb": "Do not add the numbers.",
     "ok": false,
     "y": "Added the coefficients and the exponents."
    },
    {
     "t": "$12x^2$",
     "fb": "It is the smallest multiple of both $6x$ and $4x^2$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "Take the smallest multiple of the numbers and the highest power of $x$."
    },
    {
     "w": "LCM of $6$ and $4$ is $12$, and the highest power is $x^2$",
     "r": "Treat numbers and powers separately.",
     "rules": [
      [
       "Least common denominator",
       "multiply every term by the smallest number that all the denominators divide into",
       "both $6x$ and $4x^2$ divide $12x^2$"
      ]
     ],
     "y": "Each denominator divides into that number, so every fraction turns into a whole amount."
    },
    {
     "k": "The result is $2x$ times $6x$, and also $3$ times $4x^2$."
    }
   ],
   "marks": 1,
   "pages": [
    7
   ],
   "calc": true
  },
  {
   "id": "f11-b-s-m8",
   "type": "mcq",
   "kind": "Check the answer",
   "stem": "How many solutions does $\\dfrac{x}{x - 3} = \\dfrac{3}{x - 3}$ have?",
   "opts": [
    {
     "t": "every number",
     "fb": "Test $x = 4$: $4 \\ne 3$.",
     "ok": false,
     "y": "The sides are $4$ and $3$ at $x = 4$."
    },
    {
     "t": "one, $x = 0$",
     "fb": "The left side is $0$ and the right side is $-1$.",
     "ok": false,
     "y": "The two sides are $0$ and $-1$ there."
    },
    {
     "t": "none",
     "fb": "The only candidate, $x = 3$, makes the denominators zero.",
     "ok": true
    },
    {
     "t": "one, $x = 3$",
     "fb": "$x = 3$ is not allowed.",
     "ok": false,
     "y": "That value makes both denominators zero."
    }
   ],
   "sol": [
    {
     "p": "Solve, then test the candidate in the denominators."
    },
    {
     "w": "$x = 3$ after multiplying by $x - 3$",
     "r": "Solve, then check the denominators.",
     "rules": [
      [
       "Excluded values",
       "a denominator can never be $0$",
       "$x - 3$ is $0$ at $x = 3$"
      ]
     ],
     "y": "Division by $0$ has no value, because no number times $0$ gives back a number such as $5$."
    },
    {
     "k": "With equal denominators the tops must match, and that happens only at the barred value."
    }
   ],
   "marks": 1,
   "pages": [
    8
   ],
   "calc": true
  },
  {
   "id": "f11-b-s-f1",
   "type": "frq",
   "level": "On-level",
   "title": "Buying rice",
   "stem": "The cost $y$ baht of rice varies directly with the mass $x$ kg. $5$ kg costs $175$ baht.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write the equation.",
     "sol": [
      {
       "p": "The cost of each kilogram is the constant of variation."
      },
      {
       "w": "$k = \\dfrac{175}{5} = 35$",
       "r": "Divide the cost by the mass.",
       "m": "M1",
       "rules": [
        [
         "Direct variation",
         "$y = kx$, so $\\dfrac{y}{x} = k$",
         "cost divided by mass stays the same"
        ]
       ],
       "y": "Doubling $x$ doubles $y$, so the quotient stays at the same number, $k$."
      },
      {
       "w": "$y = 35x$",
       "r": "Put $k$ into $y = kx$.",
       "m": "A1"
      },
      {
       "k": "Five kilograms at $35$ baht each make $175$ baht."
      }
     ],
     "ans": "$y = 35x$"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "Find the cost of $12$ kg.",
     "sol": [
      {
       "p": "Substitute the mass into the equation."
      },
      {
       "f": "[[plot 0 15 0 600 | fn 35*x | guide 12,0 12,420 | guide 0,420 12,420 | pt 12,420 nw (12, ?) | xl rice (kg) | yl cost (baht)]]",
       "c": ""
      },
      {
       "w": "$y = 35 \\cdot 12 = 420$ baht",
       "r": "Substitute $x = 12$.",
       "m": "A1"
      },
      {
       "k": "Ten kilograms cost $350$ baht, and two more cost $70$ baht."
      }
     ],
     "ans": "$420$ baht"
    }
   ],
   "marks": 3,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "f11-b-s-f2",
   "type": "frq",
   "level": "On-level",
   "title": "Read the graph",
   "stem": "The graph has the form $y = \\dfrac{1}{x - h} + k$.\n\n[[plot -4 8 -5 7 | grid | rat 1,2,1 | pt 3,2 ne (3, 2)]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Give the two asymptotes.",
     "sol": [
      {
       "p": "The asymptotes are the two lines that the branches approach."
      },
      {
       "w": "$x = 2$",
       "r": "The graph never crosses this vertical line.",
       "m": "A1"
      },
      {
       "w": "$y = 1$",
       "r": "The graph levels off toward this height.",
       "m": "A1",
       "rules": [
        [
         "Reciprocal function",
         "$y = \\dfrac{a}{x - h} + k$ has asymptotes $x = h$ and $y = k$",
         "these are $x = h$ and $y = k$"
        ]
       ],
       "y": "At $x = h$ the denominator is $0$. Far from $h$ the fraction gets close to $0$, which leaves $k$."
      },
      {
       "k": "The two branches sit on opposite sides of both lines."
      }
     ],
     "ans": "$x = 2$ and $y = 1$"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "Write the equation.",
     "sol": [
      {
       "p": "The two asymptotes give the two shifts, and a point confirms them."
      },
      {
       "w": "$y = \\dfrac{1}{x - 2} + 1$",
       "r": "Put $h = 2$ and $k = 1$. Check with $(3, 2)$.",
       "m": "A1",
       "rules": [
        [
         "Shifting a graph",
         "$f(x) + k$ moves it up $k$, and $f(x - h)$ moves it right $h$",
         "$\\dfrac1x$ is moved $2$ right and $1$ up"
        ]
       ],
       "y": "Adding outside changes each output; taking from $x$ makes the same output happen later."
      },
      {
       "k": "The marked point works, because $\\dfrac11 + 1$ is $2$."
      }
     ],
     "ans": "$y = \\dfrac{1}{x - 2} + 1$"
    }
   ],
   "marks": 3,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "f11-b-s-f3",
   "type": "frq",
   "level": "On-level",
   "title": "Undo a square",
   "stem": "Let $f(x) = x^2 + 3$ for $x \\ge 0$.\n\n[[plot 0 8 0 10 | fn x^2+3 ; 0 2.65 | pt 0,3 e (0, 3)]]",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find $f^{-1}(x)$ and state its domain.",
     "sol": [
      {
       "p": "Swap $x$ and $y$, solve, and use the restriction to choose the root."
      },
      {
       "f": "[[plot -1 9 -1 9 | grid | fn x^2+3 ; 0 2.44 | fn (x-3)^0.5 ; 3 9 | fd x | pt 0,3 e (0, 3) | pt 3,0 ne (3, 0)]]",
       "c": "The inverse is the reflection in the dashed line $y = x$. It starts at $x = 3$."
      },
      {
       "w": "$x = y^2 + 3$",
       "r": "Swap $x$ and $y$.",
       "m": "M1",
       "rules": [
        [
         "Inverse points",
         "$(a, b)$ on $f$ means $(b, a)$ on $f^{-1}$",
         "$(0, 3)$ on $f$ becomes $(3, 0)$"
        ]
       ],
       "y": "The inverse runs the function backwards, so what went in now comes out."
      },
      {
       "w": "$f^{-1}(x) = \\sqrt{x - 3}$",
       "r": "Subtract $3$ and take the positive square root, since $y \\ge 0$.",
       "m": "A1"
      },
      {
       "w": "Domain $x \\ge 3$",
       "r": "The domain of the inverse is the range of $f$.",
       "m": "A1",
       "rules": [
        [
         "Even root domain",
         "an even root needs $\\text{radicand} \\ge 0$",
         "the radicand is $x - 3$"
        ]
       ],
       "y": "No real number has a negative square or fourth power, so there is no real even root of a negative number."
      },
      {
       "k": "For example $f(2) = 7$, and the root of $7 - 3$ is $2$."
      }
     ],
     "ans": "$\\sqrt{x - 3}$, $x \\ge 3$"
    }
   ],
   "marks": 3,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "f11-b-s-f4",
   "type": "frq",
   "level": "On-level",
   "title": "Factor both",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Simplify $\\dfrac{2x^2 - 8x}{x^2 - 16}$ and state the excluded values.",
     "sol": [
      {
       "p": "Factor completely, then cancel the shared factor."
      },
      {
       "w": "$\\dfrac{2x(x - 4)}{(x - 4)(x + 4)}$",
       "r": "Factor the top and the bottom.",
       "m": "M1",
       "rules": [
        [
         "Greatest common factor",
         "the greatest number, with the lowest power of each variable, that divides every term",
         "$2x^2 - 8x = 2x(x - 4)$"
        ]
       ],
       "y": "A higher power would not fit into the term that has the lowest one."
      },
      {
       "w": "$\\dfrac{2x}{x + 4}$",
       "r": "Cancel the common factor.",
       "m": "A1"
      },
      {
       "w": "$x \\ne 4$ and $x \\ne -4$",
       "r": "Use the zeros of the original denominator.",
       "m": "A1",
       "rules": [
        [
         "Excluded values",
         "a denominator can never be $0$",
         "$x^2 - 16$ must not be $0$"
        ]
       ],
       "y": "Division by $0$ has no value, because no number times $0$ gives back a number such as $5$."
      },
      {
       "k": "Trying $x = 6$, the fraction $\\dfrac{24}{20}$ agrees with $\\dfrac{12}{10}$."
      }
     ],
     "ans": "$\\dfrac{2x}{x + 4}$, $x \\ne \\pm 4$"
    }
   ],
   "marks": 3,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "f11-b-s-f5",
   "type": "frq",
   "level": "On-level",
   "title": "Multiply fractions",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Simplify $\\dfrac{x^2 - 4}{x} \\cdot \\dfrac{3x^2}{x + 2}$.",
     "sol": [
      {
       "p": "Factor first, so that the shared factors can be removed before multiplying out."
      },
      {
       "w": "$\\dfrac{(x - 2)(x + 2)}{x} \\cdot \\dfrac{3x^2}{x + 2}$",
       "r": "Factor the difference of squares.",
       "m": "M1",
       "rules": [
        [
         "Difference of squares",
         "$(a + b)(a - b) = a^2 - b^2$",
         "$x^2 - 4 = x^2 - 2^2$"
        ]
       ],
       "y": "Multiplying out gives $a^2 - ab + ab - b^2$, and the two middle terms cancel."
      },
      {
       "w": "$\\dfrac{3x^2 (x - 2)(x + 2)}{x(x + 2)}$",
       "r": "Multiply the tops and the bottoms.",
       "m": "M1",
       "rules": [
        [
         "Multiplying fractions",
         "$\\dfrac ab \\cdot \\dfrac cd = \\dfrac{ac}{bd}$",
         "the two tops go together, and so do the two bottoms"
        ]
       ],
       "y": "Taking $\\dfrac ab$ of $\\dfrac cd$ cuts into $b$ times as many parts and keeps $a$ times as many of them."
      },
      {
       "w": "$3x(x - 2)$",
       "r": "Cancel the common factors.",
       "m": "A1",
       "rules": [
        [
         "Cancelling a common factor",
         "$\\dfrac{ac}{bc} = \\dfrac ab$ when $c \\ne 0$",
         "$x(x + 2)$ divides out"
        ]
       ],
       "y": "$\\dfrac cc = 1$, and multiplying by $1$ changes nothing. Only factors can cancel, never terms."
      },
      {
       "k": "At $x = 3$ the product $\\dfrac53 \\cdot \\dfrac{27}{5}$ and the answer are both $9$."
      }
     ],
     "ans": "$3x(x - 2)$"
    }
   ],
   "marks": 3,
   "pages": [
    5
   ],
   "calc": true
  },
  {
   "id": "f11-b-s-f6",
   "type": "frq",
   "level": "On-level",
   "title": "No remainder",
   "stem": "$x^2 + 4x + k$ is divided by $x + 1$.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find the value of $k$ that leaves no remainder.",
     "sol": [
      {
       "p": "Divide as usual and carry $k$ along into the remainder."
      },
      {
       "w": "$x^2 + 4x + k = x(x + 1) + 3x + k$",
       "r": "Divide the first term by $x$ and subtract.",
       "m": "M1"
      },
      {
       "w": "$3x + k = 3(x + 1) + (k - 3)$",
       "r": "Repeat with the new first term.",
       "m": "M1"
      },
      {
       "w": "$k = 3$",
       "r": "Set the remainder $k - 3$ equal to zero.",
       "m": "A1",
       "rules": [
        [
         "Factor theorem",
         "$r$ is a zero of $f$ exactly when $x - r$ is a factor",
         "$x + 1$ is a factor exactly when $-1$ is a zero"
        ]
       ],
       "y": "The factor $x - r$ is $0$ at $x = r$, so the whole product is $0$ there."
      },
      {
       "k": "With $x = -1$ the expression is $1 - 4 + 3$, which vanishes."
      }
     ],
     "ans": "$k = 3$"
    }
   ],
   "marks": 3,
   "pages": [
    6
   ],
   "calc": true
  },
  {
   "id": "f11-b-s-f7",
   "type": "frq",
   "level": "On-level",
   "title": "Perimeter",
   "stem": "A rectangle has sides $\\dfrac{4}{x}$ m and $\\dfrac{3}{x + 2}$ m.\n\n[[geo auto 300 160 | poly 0,0 9,0 9,4 0,4 | side 9,0 0,0 4 ÷ x | side 9,4 9,0 3 ÷ (x + 2)]]",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Write its perimeter as a single fraction.",
     "sol": [
      {
       "p": "The perimeter is twice the sum of the two sides, so add the fractions first."
      },
      {
       "w": "$2\\left(\\dfrac{4}{x} + \\dfrac{3}{x + 2}\\right)$",
       "r": "Double the sum of the two sides.",
       "m": "M1",
       "rules": [
        [
         "Perimeter of a rectangle",
         "$P = 2(l + w)$",
         "$l = \\dfrac4x$ and $w = \\dfrac{3}{x + 2}$"
        ]
       ],
       "y": "Going once round the rectangle passes two lengths and two widths."
      },
      {
       "w": "$2 \\cdot \\dfrac{4(x + 2) + 3x}{x(x + 2)}$",
       "r": "Write both over the common denominator.",
       "m": "M1",
       "rules": [
        [
         "Adding fractions",
         "$\\dfrac{a}{c} \\pm \\dfrac{b}{c} = \\dfrac{a \\pm b}{c}$",
         "the common denominator is $x(x + 2)$"
        ]
       ],
       "y": "The denominator names the size of the parts, so only the number of parts is added or taken away."
      },
      {
       "w": "$\\dfrac{14x + 16}{x(x + 2)}$",
       "r": "Collect like terms and multiply by $2$.",
       "m": "A1"
      },
      {
       "k": "At $x = 1$ the sides are $4$ m and $1$ m, so the perimeter is $10$ m."
      }
     ],
     "ans": "$\\dfrac{14x + 16}{x(x + 2)}$"
    }
   ],
   "marks": 3,
   "pages": [
    7
   ],
   "calc": true
  },
  {
   "id": "f11-b-s-f8",
   "type": "frq",
   "level": "On-level",
   "title": "Clear the fractions",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Solve $\\dfrac1x + \\dfrac14 = \\dfrac{5}{2x}$.",
     "sol": [
      {
       "p": "Multiply every term by the common denominator to clear the fractions."
      },
      {
       "w": "Multiply every term by $4x$",
       "r": "Use the least common denominator.",
       "m": "M1",
       "rules": [
        [
         "Least common denominator",
         "multiply every term by the smallest number that all the denominators divide into",
         "$x$, $4$ and $2x$ all divide $4x$"
        ]
       ],
       "y": "Each denominator divides into that number, so every fraction turns into a whole amount."
      },
      {
       "w": "$4 + x = 10$",
       "r": "Simplify each term.",
       "m": "M1"
      },
      {
       "w": "$x = 6$, which is not excluded",
       "r": "Subtract $4$ and check.",
       "m": "A1"
      },
      {
       "k": "At $x = 6$ both sides come to $\\dfrac{5}{12}$."
      }
     ],
     "ans": "$x = 6$"
    }
   ],
   "marks": 3,
   "pages": [
    8
   ],
   "calc": true
  },
  {
   "id": "f11-b-s-f9",
   "type": "frq",
   "level": "Multistage",
   "title": "A road trip",
   "stem": "A town is $240$ km away. The travel time is $t$ hours at a speed of $s$ km/h.\n\n[[plot 0 130 0 12 | fn 240/x ; 22 125 | xl speed s (km/h) | yl time t (h)]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write $t$ in terms of $s$ and find the time at $60$ km/h.",
     "sol": [
      {
       "p": "Time is distance divided by speed, and the distance is fixed."
      },
      {
       "w": "$t = \\dfrac{240}{s}$",
       "r": "Time is distance divided by speed.",
       "m": "M1",
       "rules": [
        [
         "Speed",
         "$\\text{speed} = \\dfrac{\\text{distance}}{\\text{time}}$",
         "rearranged, time is distance over speed"
        ]
       ],
       "y": "Speed is the distance covered in one unit of time."
      },
      {
       "f": "[[plot 0 130 0 12 | fn 240/x ; 20 125 | guide 60,0 60,4 | guide 0,4 60,4 | pt 60,4 ne (60, ?) | xl speed s (km/h) | yl time t (h)]]",
       "c": ""
      },
      {
       "w": "$4$ hours",
       "r": "Put $s = 60$ into the equation.",
       "m": "A1"
      },
      {
       "k": "Four hours at $60$ km/h cover $240$ km."
      }
     ],
     "ans": "$t = \\dfrac{240}{s}$, $4$ hours"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "What speed gets there in $3$ hours?",
     "sol": [
      {
       "p": "Put the wanted time in and solve for the speed."
      },
      {
       "f": "[[plot 0 130 0 12 | fn 240/x ; 20 125 | guide 80,0 80,3 | guide 0,3 80,3 | pt 80,3 ne (?, 3) | xl speed s (km/h) | yl time t (h)]]",
       "c": ""
      },
      {
       "w": "$3s = 240$",
       "r": "Put $t = 3$ into the equation and multiply by $s$.",
       "m": "M1"
      },
      {
       "w": "$80$ km/h",
       "r": "Divide both sides by $3$.",
       "m": "A1"
      },
      {
       "k": "Driving faster than $60$ km/h saves time, as $80$ km/h does."
      }
     ],
     "ans": "$80$ km/h"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Can the travel time ever be $0$ hours? Explain.",
     "sol": [
      {
       "p": "The fraction could be zero only if its top were zero."
      },
      {
       "w": "$\\dfrac{240}{s}$ is never zero, because the top is not zero",
       "r": "Look at the fraction.",
       "m": "M1",
       "rules": [
        [
         "Zero of a fraction",
         "$\\dfrac pq = 0$ when $p = 0$ and $q \\ne 0$",
         "the numerator is the fixed $240$"
        ]
       ],
       "y": "A fraction is $0$ only when there is nothing on top to share out."
      },
      {
       "w": "No, the graph only gets close to $t = 0$",
       "r": "State the conclusion.",
       "m": "R1"
      },
      {
       "k": "Even at $2400$ km/h the trip would still take a tenth of an hour."
      }
     ],
     "ans": "No"
    }
   ],
   "marks": 6,
   "pages": [
    1,
    2
   ],
   "calc": true
  },
  {
   "id": "f11-b-s-f10",
   "type": "frq",
   "level": "Multistage",
   "title": "Two printers",
   "stem": "Printer A prints a report in $10$ minutes. With printer B as well, it takes $6$ minutes.\n\n[[geo auto 300 150 | poly 0,0 4,0 4,3 0,3 | name 2,1.5 A | poly 7,0 11,0 11,3 7,3 | name 9,1.5 B]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write an equation for the time $b$ that printer B takes alone.",
     "sol": [
      {
       "p": "Work with the part of the report done each minute."
      },
      {
       "w": "$\\dfrac{1}{10} + \\dfrac1b$",
       "r": "Add the parts of the report done each minute.",
       "m": "M1"
      },
      {
       "w": "$\\dfrac{1}{10} + \\dfrac1b = \\dfrac16$",
       "r": "Set it equal to the joint rate.",
       "m": "A1"
      },
      {
       "k": "Each fraction is a share of one report per minute."
      }
     ],
     "ans": "$\\dfrac{1}{10} + \\dfrac1b = \\dfrac16$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find $b$.",
     "sol": [
      {
       "p": "Subtract the rate of printer A from the joint rate to leave the rate of B."
      },
      {
       "f": "[[geo auto 320 110 | part 0,0 7.2,0 7.2,1.3 0,1.3 | poly 7.2,0 12,0 12,1.3 7.2,1.3 | name 3.6,0.65 A prints 6/10 | name 9.6,0.65 B prints the rest | dim 0,1.3 12,1.3 the report after 6 minutes | seg 6,2.575 6,2.575]]",
       "c": "In $6$ minutes printer A does $\\f{6}{10}$ of the work."
      },
      {
       "w": "$\\dfrac1b = \\dfrac16 - \\dfrac{1}{10} = \\dfrac{1}{15}$",
       "r": "Subtract over the denominator $30$.",
       "m": "M1",
       "rules": [
        [
         "Adding fractions",
         "$\\dfrac{a}{c} \\pm \\dfrac{b}{c} = \\dfrac{a \\pm b}{c}$",
         "$\\dfrac{5}{30} - \\dfrac{3}{30} = \\dfrac{2}{30}$"
        ]
       ],
       "y": "The denominator names the size of the parts, so only the number of parts is added or taken away."
      },
      {
       "w": "$b = 15$ minutes",
       "r": "Take the reciprocal.",
       "m": "A1"
      },
      {
       "k": "Printer B alone is slower than A alone, yet together they beat either."
      }
     ],
     "ans": "$15$ minutes"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "When they work together, what fraction of the report does printer A print?",
     "sol": [
      {
       "p": "The share of printer A is its rate multiplied by the minutes it works."
      },
      {
       "w": "$\\dfrac{1}{10} \\cdot 6$",
       "r": "Multiply its rate by the time worked.",
       "m": "M1"
      },
      {
       "w": "$\\dfrac35$",
       "r": "Simplify the fraction.",
       "m": "A1"
      },
      {
       "k": "Printer B then prints $\\dfrac{6}{15}$, which is the remaining $\\dfrac25$."
      }
     ],
     "ans": "$\\dfrac35$"
    }
   ],
   "marks": 6,
   "pages": [
    7,
    8
   ],
   "calc": true
  }
 ]
};
