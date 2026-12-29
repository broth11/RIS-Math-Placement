window.UNITS=window.UNITS||{};
window.UNITS.t3={
 "id": "t3",
 "no": 3,
 "title": "Rational Functions",
 "pages": [
  {
   "n": 1,
   "title": "Direct and inverse variation",
   "skills": "3.01",
   "topic": "Variation",
   "uses": [],
   "goal": "Tell direct variation from inverse variation using equations, tables and graphs.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "t3-p1-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Which equation shows inverse variation?",
     "opts": [
      {
       "t": "$y = \\dfrac{x}{6}$",
       "fb": "This is direct variation with $k = \\tfrac16$.",
       "ok": false,
       "y": "Saw a fraction and called it inverse. Here $x$ is on top, so $y = \\dfrac16 x$ is direct."
      },
      {
       "t": "$y = 6x$",
       "fb": "This is direct variation.",
       "ok": false,
       "y": "This is direct variation: $y$ is $x$ times a constant."
      },
      {
       "t": "$y = x + 6$",
       "fb": "This is neither.",
       "ok": false,
       "y": "Added a constant. Neither the product nor the quotient of $x$ and $y$ stays fixed."
      },
      {
       "t": "$y = \\dfrac{6}{x}$",
       "fb": "The product $xy$ is constant.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Inverse variation keeps the product $xy$ fixed. Test which equation does that."
      },
      {
       "f": "[[plot 0 13 0 13 | fn 6/x ; 0.4 13 | fd x]]",
       "c": "The solid curve is y = 6/x. The dashed line shows direct variation."
      },
      {
       "w": "$xy = 6$",
       "r": "Multiply both sides of $y = \\dfrac6x$ by $x$.",
       "rules": [
        [
         "Inverse variation",
         "$y = \\dfrac{k}{x}$, so $xy = k$",
         "$k = 6$"
        ]
       ],
       "y": "Doubling $x$ halves $y$, so the product stays at the same number, $k$."
      },
      {
       "k": "At $x = 2$, $y = 3$, and at $x = 3$, $y = 2$: one goes up as the other comes down."
      }
     ],
     "marks": 1
    },
    {
     "id": "t3-p1-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A table has $(2, 12)$, $(3, 8)$, $(4, 6)$. What kind of variation is this?",
     "opts": [
      {
       "t": "Both",
       "fb": "A function cannot vary both ways here.",
       "ok": false,
       "y": "A function can follow only one of the two here: the products match and the quotients do not."
      },
      {
       "t": "Neither",
       "fb": "The products are equal.",
       "ok": false,
       "y": "Judged by the differences in $y$. Variation is tested with products and quotients."
      },
      {
       "t": "Direct",
       "fb": "The ratio $\\tfrac yx$ changes.",
       "ok": false,
       "y": "Direct variation needs $\\dfrac yx$ to stay fixed, but it goes $6$, $\\tfrac83$, $\\tfrac32$."
      },
      {
       "t": "Inverse",
       "fb": "Each product is $24$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "A table shows its type through products or quotients. Try the products first."
      },
      {
       "f": "[[plot 0 10 0 14 | fd 24/x ; 1.6 10 | dots 2,12 3,8 4,6]]",
       "c": "The points lie on y = 24/x."
      },
      {
       "w": "$2 \\cdot 12 = 3 \\cdot 8 = 4 \\cdot 6 = 24$",
       "r": "Multiply each pair.",
       "rules": [
        [
         "Inverse variation",
         "$y = \\dfrac{k}{x}$, so $xy = k$",
         "$k = 24$"
        ]
       ],
       "y": "Doubling $x$ halves $y$, so the product stays at the same number, $k$."
      },
      {
       "k": "As $x$ doubles from $2$ to $4$, $y$ halves from $12$ to $6$."
      }
     ],
     "marks": 1
    },
    {
     "id": "t3-p1-m3",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "What shape is the graph of direct variation?",
     "opts": [
      {
       "t": "A parabola",
       "fb": "That is quadratic.",
       "ok": false,
       "y": "A parabola comes from $x^2$, and direct variation has $x$ only to the first power."
      },
      {
       "t": "A line not through the origin",
       "fb": "Then $y = 0$ would not give $x = 0$.",
       "ok": false,
       "y": "A line that misses the origin has a constant added, so $\\dfrac yx$ is not fixed."
      },
      {
       "t": "A curve with two branches",
       "fb": "That is inverse variation.",
       "ok": false,
       "y": "That is inverse variation, which never passes through the origin."
      },
      {
       "t": "A straight line through the origin",
       "fb": "$y = kx$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Start from the equation of direct variation and ask what it looks like at $x = 0$."
      },
      {
       "f": "[[plot 0 6 0 14 | fn 2x | pt 0,0 ne]]",
       "c": "An example, y = 2x."
      },
      {
       "w": "$y = kx$ gives $(0, 0)$",
       "r": "Let $k$ be the constant, and substitute $x = 0$.",
       "rules": [
        [
         "Direct variation",
         "$y = kx$, so $\\dfrac{y}{x} = k$",
         ""
        ]
       ],
       "y": "Doubling $x$ doubles $y$, so the quotient stays at the same number, $k$."
      },
      {
       "k": "For $y = 2x$, the points $(1, 2)$ and $(2, 4)$ line up with the origin."
      }
     ],
     "marks": 1
    },
    {
     "id": "t3-p1-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Classify",
     "stem": "Say whether each shows direct variation, inverse variation or neither.",
     "parts": [
      {
       "label": "a",
       "marks": 1,
       "text": "$xy = 10$",
       "sol": [
        {
         "p": "Look at what stays fixed: the product, the quotient or neither."
        },
        {
         "w": "Inverse",
         "r": "The product $xy$ is given as a constant.",
         "m": "A1",
         "rules": [
          [
           "Inverse variation",
           "$y = \\dfrac{k}{x}$, so $xy = k$",
           "$k = 10$"
          ]
         ],
         "y": "Doubling $x$ halves $y$, so the product stays at the same number, $k$."
        },
        {
         "k": "$x = 2$ gives $y = 5$ and $x = 5$ gives $y = 2$, so $y$ falls as $x$ grows."
        }
       ],
       "ans": "Inverse"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "$y = 4x$",
       "sol": [
        {
         "p": "Compare $y = 4x$ with the two variation equations."
        },
        {
         "w": "Direct",
         "r": "It has the form $y = kx$.",
         "m": "A1",
         "rules": [
          [
           "Direct variation",
           "$y = kx$, so $\\dfrac{y}{x} = k$",
           "$k = 4$"
          ]
         ],
         "y": "Doubling $x$ doubles $y$, so the quotient stays at the same number, $k$."
        },
        {
         "k": "Doubling $x$ from $1$ to $2$ doubles $y$ from $4$ to $8$."
        }
       ],
       "ans": "Direct"
      },
      {
       "label": "c",
       "marks": 1,
       "text": "$y = 3x + 2$",
       "sol": [
        {
         "p": "The extra $2$ is the clue. Test whether the quotient or the product stays fixed."
        },
        {
         "w": "Neither",
         "r": "The line $y = 3x + 2$ does not pass through the origin, and $xy$ changes too.",
         "m": "A1"
        },
        {
         "f": "[[plot -3 4 -3 10 | grid | line 3,2 | pt 0,2 e (0, 2)]]",
         "c": "The line does not pass through the origin."
        },
        {
         "k": "At $x = 1$ and $x = 2$, $\\dfrac yx$ is $5$ and then $4$, so it is not constant."
        }
       ],
       "ans": "Neither"
      }
     ],
     "marks": 3
    },
    {
     "id": "t3-p1-f2",
     "type": "frq",
     "level": "On-level",
     "title": "From a table",
     "stem": "| $x$ ¦ $1$ ¦ $2$ ¦ $4$ ¦ $5$ |\n| $y$ ¦ $20$ ¦ $10$ ¦ $5$ ¦ $4$ |",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Decide the type of variation and justify it.",
       "sol": [
        {
         "p": "Test both kinds: products for inverse, quotients for direct."
        },
        {
         "w": "$1 \\cdot 20 = 2 \\cdot 10 = 4 \\cdot 5 = 5 \\cdot 4 = 20$",
         "r": "Multiply each column.",
         "m": "M1",
         "rules": [
          [
           "Inverse variation",
           "$y = \\dfrac{k}{x}$, so $xy = k$",
           "$k = 20$"
          ]
         ],
         "y": "Doubling $x$ halves $y$, so the product stays at the same number, $k$."
        },
        {
         "w": "Inverse variation",
         "r": "The product $xy$ is the same in every column.",
         "m": "R1"
        },
        {
         "k": "The quotients $\\dfrac yx$ are $20$, $5$, $\\tfrac54$ and $\\tfrac45$, so it is not direct."
        }
       ],
       "ans": "Inverse variation, $xy = 20$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find $y$ when $x = 8$.",
       "sol": [
        {
         "p": "Part (a) gave the constant, so the table's rule is $y = \\dfrac{20}{x}$."
        },
        {
         "w": "$y = \\dfrac{20}{8}$",
         "r": "Substitute $x = 8$.",
         "m": "M1",
         "rules": [
          [
           "Inverse variation",
           "$y = \\dfrac{k}{x}$, so $xy = k$",
           "$k = 20$"
          ]
         ],
         "y": "Doubling $x$ halves $y$, so the product stays at the same number, $k$."
        },
        {
         "w": "$y = \\dfrac52$",
         "r": "Divide top and bottom by $4$.",
         "m": "A1"
        },
        {
         "f": "[[plot 0 10 0 22 | fd 20/x ; 0.9 10 | dots 1,20 2,10 4,5 5,4 | pt 8,2.5 ne (8, 2.5)]]",
         "c": ""
        },
        {
         "k": "$8 \\times \\dfrac52 = 20$, the same product as in the table."
        }
       ],
       "ans": "$\\dfrac52$"
      }
     ],
     "marks": 4
    },
    {
     "id": "t3-p1-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Constant rates",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "A job takes $6$ workers $10$ days. Assume workers and days vary inversely. How many days for $15$ workers?",
       "sol": [
        {
         "p": "More workers means fewer days, and the product of the two stays fixed. It counts the whole job."
        },
        {
         "f": "[[plot 0 20 0 16 | fn 60/x ; 3.7 20 | pt 6,10 ne (6, 10) | pt 15,4 ne (15, 4) | tag 9,9 ne d = k/w | xl workers w | yl days d]]",
         "c": "Let $w$ be the number of workers, $d$ the number of days and $k$ the size of the job in worker-days."
        },
        {
         "w": "$k = 6 \\times 10 = 60$ worker-days",
         "r": "Multiply the workers by the days.",
         "m": "M1",
         "rules": [
          [
           "Inverse variation",
           "$y = \\dfrac{k}{x}$, so $xy = k$",
           "$x$ is $w$ and $y$ is $d$"
          ]
         ],
         "y": "Doubling $x$ halves $y$, so the product stays at the same number, $k$."
        },
        {
         "w": "$d = \\dfrac{60}{15}$",
         "r": "Divide the job by the new number of workers.",
         "m": "M1"
        },
        {
         "w": "$4$ days",
         "r": "State the answer.",
         "m": "A1"
        },
        {
         "k": "$15$ workers is $2.5$ times $6$, and $10 \\div 2.5 = 4$."
        }
       ],
       "ans": "$4$ days"
      }
     ],
     "marks": 3
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 2,
   "title": "Inverse variation equations",
   "skills": "3.02",
   "topic": "Variation",
   "uses": [
    1
   ],
   "goal": "Find the constant and use the equation to predict.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "t3-p2-m1",
     "type": "mcq",
     "kind": "First step",
     "stem": "$y$ varies inversely with $x$ and $y = 9$ when $x = 4$. What is $k$?",
     "opts": [
      {
       "t": "$\\dfrac49$",
       "fb": "This is a quotient, not a product.",
       "ok": false,
       "y": "Divided $x$ by $y$. For inverse variation multiply them."
      },
      {
       "t": "$\\dfrac{9}{4}$",
       "fb": "That is for direct variation.",
       "ok": false,
       "y": "That is $\\dfrac yx$, the constant for direct variation."
      },
      {
       "t": "$36$",
       "fb": "$k = xy$.",
       "ok": true
      },
      {
       "t": "$13$",
       "fb": "Adding is not used.",
       "ok": false,
       "y": "Added the pair. A constant of variation is a product or a quotient."
      }
     ],
     "sol": [
      {
       "p": "\"Varies inversely\" says the product is fixed, so one pair is enough to find it."
      },
      {
       "w": "$k = 4 \\times 9 = 36$",
       "r": "Let $k$ be the constant, and multiply the pair.",
       "rules": [
        [
         "Inverse variation",
         "$y = \\dfrac{k}{x}$, so $xy = k$",
         "$x = 4$, $y = 9$"
        ]
       ],
       "y": "Doubling $x$ halves $y$, so the product stays at the same number, $k$."
      },
      {
       "k": "Back in $y = \\dfrac{36}{x}$, $x = 4$ gives $y = 9$."
      }
     ],
     "marks": 1
    },
    {
     "id": "t3-p2-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "$x$ varies directly with $y$ and $y = 45$ when $x = 9$. Which equation is right?",
     "opts": [
      {
       "t": "$y = \\dfrac{405}{x}$",
       "fb": "That is inverse variation.",
       "ok": false,
       "y": "This is inverse variation, where the product is fixed instead of the quotient."
      },
      {
       "t": "$y = 5x$",
       "fb": "$45 = 5 \\times 9$.",
       "ok": true
      },
      {
       "t": "$y = \\dfrac{x}{5}$",
       "fb": "This gives $\\tfrac95$ at $x = 9$.",
       "ok": false,
       "y": "Turned the quotient over. $\\dfrac yx = \\dfrac{45}{9} = 5$."
      },
      {
       "t": "$y = x + 36$",
       "fb": "A sum is not variation.",
       "ok": false,
       "y": "Fitted the pair by adding $36$. Variation never adds a constant."
      }
     ],
     "sol": [
      {
       "p": "\"Varies directly\" fixes the quotient $\\dfrac yx$. Find it from the given pair."
      },
      {
       "w": "$\\dfrac yx = \\dfrac{45}{9} = 5$, so $y = 5x$",
       "r": "Divide $y$ by $x$, then multiply up.",
       "rules": [
        [
         "Direct variation",
         "$y = kx$, so $\\dfrac{y}{x} = k$",
         "$x = 9$, $y = 45$"
        ]
       ],
       "y": "Doubling $x$ doubles $y$, so the quotient stays at the same number, $k$."
      },
      {
       "f": "[[plot -1 12 -5 60 | fn 5*x ; 0 12 | guide 9,0 9,45 | guide 0,45 9,45 | pt 9,45 nw (9, 45) | step 3 15]]",
       "c": "Direct variation is a line through the origin."
      },
      {
       "k": "$5 \\times 9 = 45$, which matches the given pair."
      }
     ],
     "marks": 1
    },
    {
     "id": "t3-p2-m3",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "If $y$ varies inversely with $x$ and $x$ is doubled, what happens to $y$?",
     "opts": [
      {
       "t": "It stays the same",
       "fb": "Then the product would double.",
       "ok": false,
       "y": "If $y$ stayed the same, the product $xy$ would double instead of staying fixed."
      },
      {
       "t": "It is halved",
       "fb": "The product stays fixed.",
       "ok": true
      },
      {
       "t": "It decreases by $2$",
       "fb": "The change is a factor, not a difference.",
       "ok": false,
       "y": "Subtracted. The change is a factor of $\\tfrac12$, not a fixed amount."
      },
      {
       "t": "It is doubled",
       "fb": "That is direct variation.",
       "ok": false,
       "y": "Doubling $y$ too is what happens in direct variation."
      }
     ],
     "sol": [
      {
       "p": "Write $y$ before and after the change, using the same constant."
      },
      {
       "f": "[[plot 0 12 0 14 | fn 24/x ; 1.7 12 | guide 3,0 3,8 | guide 6,0 6,4 | pt 3,8 ne (3, 8) | pt 6,4 ne (6, 4) | tag 7,9 ne y = k/x, k = 24]]",
       "c": "An example with $k = 24$: $x$ doubles from $3$ to $6$, and $y$ halves from $8$ to $4$."
      },
      {
       "w": "$y_2 = \\dfrac{k}{2x} = \\dfrac12 y_1$",
       "r": "Let $k$ be the constant, $y_1 = \\dfrac kx$ the old value and $y_2$ the new one. Replace $x$ with $2x$.",
       "rules": [
        [
         "Inverse variation",
         "$y = \\dfrac{k}{x}$, so $xy = k$",
         ""
        ]
       ],
       "y": "Doubling $x$ halves $y$, so the product stays at the same number, $k$."
      },
      {
       "k": "With $y = \\dfrac{24}{x}$, going from $x = 3$ to $x = 6$ takes $y$ from $8$ to $4$."
      }
     ],
     "marks": 1
    },
    {
     "id": "t3-p2-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Find and use",
     "stem": "$y$ varies inversely with $x$, and $y = 7$ when $x = 8$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Write an equation.",
       "sol": [
        {
         "p": "Inverse variation means a fixed product. Use the given pair to find it."
        },
        {
         "w": "$k = 8 \\times 7 = 56$",
         "r": "Let $k$ be the constant, and multiply $x$ and $y$.",
         "m": "M1",
         "rules": [
          [
           "Inverse variation",
           "$y = \\dfrac{k}{x}$, so $xy = k$",
           "$x = 8$, $y = 7$"
          ]
         ],
         "y": "Doubling $x$ halves $y$, so the product stays at the same number, $k$."
        },
        {
         "w": "$y = \\dfrac{56}{x}$",
         "r": "Write the model with $56$ in place of $k$.",
         "m": "A1"
        },
        {
         "k": "The equation returns the given pair: $\\dfrac{56}{8} = 7$."
        }
       ],
       "ans": "$y = \\dfrac{56}{x}$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find $y$ when $x = 14$.",
       "sol": [
        {
         "p": "The model is known now, so substitute the new $x$."
        },
        {
         "w": "$y = \\dfrac{56}{14}$",
         "r": "Substitute $x = 14$ into the model.",
         "m": "M1"
        },
        {
         "w": "$y = 4$",
         "r": "Work out $56 \\div 14$.",
         "m": "A1"
        },
        {
         "f": "[[plot 0 20 0 20 | fn 56/x ; 2.7 20 | pt 8,7 ne (8, 7) | pt 14,4 ne (14, 4)]]",
         "c": ""
        },
        {
         "k": "The product is still fixed: $14 \\times 4 = 56$."
        }
       ],
       "ans": "$4$"
      }
     ],
     "marks": 4
    },
    {
     "id": "t3-p2-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Direct variation",
     "stem": "$x$ varies directly with $y$, and $y = 52$ when $x = 4$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Write an equation and find $y$ when $x = 30$.",
       "sol": [
        {
         "p": "\"Directly\" means a fixed multiple. Find the multiple from the pair $x = 4$, $y = 52$."
        },
        {
         "w": "$y = 13x$",
         "r": "Find the constant: $52 \\div 4 = 13$.",
         "m": "M1",
         "rules": [
          [
           "Direct variation",
           "$y = kx$, so $\\dfrac{y}{x} = k$",
           "$x = 4$, $y = 52$, so $k = 13$"
          ]
         ],
         "y": "Doubling $x$ doubles $y$, so the quotient stays at the same number, $k$."
        },
        {
         "w": "$y = 13 \\times 30 = 390$",
         "r": "Replace $x$ with $30$.",
         "m": "A1"
        },
        {
         "k": "$x = 30$ is $7.5$ times $4$, and $7.5 \\times 52 = 390$."
        }
       ],
       "ans": "$y = 13x$; $y = 390$"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "Describe the graph.",
       "sol": [
        {
         "p": "Read the shape and the steepness from the form $y = kx$."
        },
        {
         "w": "A straight line through the origin with slope $13$",
         "r": "Every direct variation is a line through $(0, 0)$, with slope $k$.",
         "m": "A1",
         "rules": [
          [
           "Direct variation",
           "$y = kx$, so $\\dfrac{y}{x} = k$",
           "$k = 13$"
          ]
         ],
         "y": "Doubling $x$ doubles $y$, so the quotient stays at the same number, $k$."
        },
        {
         "f": "[[plot 0 10 0 130 | fn 13x | pt 4,52 nw (4, 52)]]",
         "c": ""
        },
        {
         "k": "The points $(0, 0)$ and $(4, 52)$ give slope $\\dfrac{52}{4} = 13$."
        }
       ],
       "ans": "Line through $(0,0)$, slope $13$"
      }
     ],
     "marks": 3
    },
    {
     "id": "t3-p2-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Gas law",
     "stem": "The volume $V$ of a gas varies inversely with pressure $P$. When $P = 120$ kPa, $V = 3$ L.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find $P$ when $V = 4.5$ L.",
       "sol": [
        {
         "p": "\"Varies inversely\" means $PV$ stays fixed. Find that number, then use it with the new volume."
        },
        {
         "f": "[[plot 0 10 0 250 | fn 360/x ; 1.4 10 | pt 3,120 ne (3, 120) | pt 4.5,80 ne (4.5, 80) | tag 6,100 ne PV = k | xl volume V (L) | yl pressure P (kPa)]]",
         "c": "Let $k$ be the constant product of pressure and volume."
        },
        {
         "w": "$k = 120 \\times 3 = 360$",
         "r": "Find the constant from the first pair.",
         "m": "M1",
         "rules": [
          [
           "Inverse variation",
           "$y = \\dfrac{k}{x}$, so $xy = k$",
           "$x$ is $V$ and $y$ is $P$"
          ]
         ],
         "y": "Doubling $x$ halves $y$, so the product stays at the same number, $k$."
        },
        {
         "w": "$360 = P \\times 4.5$",
         "r": "Put the new volume into $PV = k$.",
         "m": "M1"
        },
        {
         "w": "$P = 80$ kPa",
         "r": "Divide both sides by $4.5$.",
         "m": "A1"
        },
        {
         "k": "The volume went up, so the pressure must come down: $80 < 120$."
        }
       ],
       "ans": "$80$ kPa"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "What happens to $P$ if $V$ is tripled?",
       "sol": [
        {
         "p": "No numbers are needed. Replace $V$ by $3V$ and compare."
        },
        {
         "w": "$P = \\dfrac{k}{3V}$",
         "r": "Replace $V$ with $3V$.",
         "m": "M1",
         "rules": [
          [
           "Inverse variation",
           "$y = \\dfrac{k}{x}$, so $xy = k$",
           ""
          ]
         ],
         "y": "Doubling $x$ halves $y$, so the product stays at the same number, $k$."
        },
        {
         "w": "$P$ is divided by $3$",
         "r": "$\\dfrac{k}{3V}$ is one third of $\\dfrac kV$.",
         "m": "A1"
        },
        {
         "k": "From $V = 1$ to $V = 3$, $P$ goes from $360$ to $120$, one third as much."
        }
       ],
       "ans": "$P$ becomes one third"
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
   "title": "Graphing the reciprocal function",
   "skills": "3.03",
   "topic": "Graphs",
   "uses": [
    2
   ],
   "goal": "Graph $y = \\dfrac{a}{x - h} + k$ and name its asymptotes, domain and range.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "t3-p3-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "What is the vertical asymptote of $y = \\dfrac{7}{x + 5} - 2$?",
     "opts": [
      {
       "t": "$y = -2$",
       "fb": "This is the horizontal one.",
       "ok": false,
       "y": "$y = -2$ is the horizontal asymptote."
      },
      {
       "t": "$x = 5$",
       "fb": "$x + 5 = 0$ gives $-5$.",
       "ok": false,
       "y": "Took the sign inside at face value. $x + 5 = 0$ gives $x = -5$."
      },
      {
       "t": "$x = 7$",
       "fb": "The numerator does not set the asymptote.",
       "ok": false,
       "y": "The numerator stretches the graph. It does not move the asymptotes."
      },
      {
       "t": "$x = -5$",
       "fb": "The denominator is zero there.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "A vertical asymptote sits where the denominator is zero."
      },
      {
       "f": "[[plot -15 6 -9 7 | grid | rat 7,-5,-2 | tag -5,5 w x = −5]]",
       "c": ""
      },
      {
       "w": "$x + 5 = 0$, so $x = -5$",
       "r": "Set the denominator equal to zero.",
       "rules": [
        [
         "Reciprocal function",
         "$y = \\dfrac{a}{x - h} + k$ has asymptotes $x = h$ and $y = k$",
         "$a = 7$, $h = -5$, $k = -2$"
        ]
       ],
       "y": "At $x = h$ the denominator is $0$. Far from $h$ the fraction gets close to $0$, which leaves $k$."
      },
      {
       "k": "At $x = -4.99$ the fraction is $700$, so the graph shoots up near $x = -5$."
      }
     ],
     "marks": 1
    },
    {
     "id": "t3-p3-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "What is the horizontal asymptote of $y = \\dfrac{7}{x + 5} - 2$?",
     "opts": [
      {
       "t": "$y = -2$",
       "fb": "The fraction approaches $0$.",
       "ok": true
      },
      {
       "t": "$y = 7$",
       "fb": "The numerator is not the value approached.",
       "ok": false,
       "y": "The numerator stretches the graph. The level it approaches comes from the constant added."
      },
      {
       "t": "$y = -5$",
       "fb": "This comes from the denominator.",
       "ok": false,
       "y": "$-5$ is where the denominator is zero, which gives the vertical asymptote."
      },
      {
       "t": "$y = 0$",
       "fb": "The $-2$ shifts the graph down.",
       "ok": false,
       "y": "Forgot the $-2$. The fraction tends to $0$, and then $2$ is subtracted."
      }
     ],
     "sol": [
      {
       "p": "A horizontal asymptote is the value $y$ approaches when $x$ is very large."
      },
      {
       "f": "[[plot -15 6 -9 7 | grid | rat 7,-5,-2 | tag 3,-2 s y = −2]]",
       "c": ""
      },
      {
       "w": "$\\dfrac{7}{x + 5} \\to 0$, so $y \\to -2$",
       "r": "Let $x$ grow and see what is left.",
       "rules": [
        [
         "Reciprocal function",
         "$y = \\dfrac{a}{x - h} + k$ has asymptotes $x = h$ and $y = k$",
         "$h = -5$, $k = -2$"
        ]
       ],
       "y": "At $x = h$ the denominator is $0$. Far from $h$ the fraction gets close to $0$, which leaves $k$."
      },
      {
       "k": "At $x = 995$, $y = \\dfrac{7}{1000} - 2 = -1.993$, very close to $-2$."
      }
     ],
     "marks": 1
    },
    {
     "id": "t3-p3-m3",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "In $y = \\dfrac{-2}{x}$, which quadrants hold the graph?",
     "opts": [
      {
       "t": "II and IV",
       "fb": "$x$ and $y$ have opposite signs.",
       "ok": true
      },
      {
       "t": "I and III",
       "fb": "That needs a positive numerator.",
       "ok": false,
       "y": "Quadrants I and III need a positive numerator."
      },
      {
       "t": "I and II",
       "fb": "A reciprocal graph is not in only upper quadrants.",
       "ok": false,
       "y": "A reciprocal graph has one branch for positive $x$ and one for negative $x$, on opposite sides."
      },
      {
       "t": "III and IV",
       "fb": "It is in II for negative $x$.",
       "ok": false,
       "y": "For negative $x$ the value $\\dfrac{-2}{x}$ is positive, which is quadrant II, not III."
      }
     ],
     "sol": [
      {
       "p": "The sign of $y$ follows from the sign of $x$. Check one positive and one negative $x$."
      },
      {
       "f": "[[plot -6 6 -4.5 4.5 | grid | rat -2,0,0]]",
       "c": "The graph of y = −2/x."
      },
      {
       "w": "$x > 0$ gives $y < 0$, and $x < 0$ gives $y > 0$",
       "r": "Divide $-2$ by a positive and by a negative number."
      },
      {
       "k": "The points $(1, -2)$ and $(-1, 2)$ are in quadrants IV and II."
      }
     ],
     "marks": 1
    },
    {
     "id": "t3-p3-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Read the form",
     "stem": "$f(x) = \\dfrac{3}{x - 1} - 2$",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "State the asymptotes.",
       "sol": [
        {
         "p": "The function is already in transformed form, so both asymptotes can be read from it."
        },
        {
         "w": "$x = 1$",
         "r": "Set the denominator equal to zero.",
         "m": "A1",
         "rules": [
          [
           "Reciprocal function",
           "$y = \\dfrac{a}{x - h} + k$ has asymptotes $x = h$ and $y = k$",
           "$a = 3$, $h = 1$, $k = -2$"
          ]
         ],
         "y": "At $x = h$ the denominator is $0$. Far from $h$ the fraction gets close to $0$, which leaves $k$."
        },
        {
         "w": "$y = -2$",
         "r": "Read the constant added to the fraction.",
         "m": "A1"
        },
        {
         "k": "$f(1001) = -1.997$, close to $-2$."
        }
       ],
       "ans": "$x = 1$, $y = -2$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "State the domain and range.",
       "sol": [
        {
         "p": "The domain and range miss exactly the two asymptote values."
        },
        {
         "w": "Domain: all real $x \\ne 1$",
         "r": "The denominator is zero at $x = 1$.",
         "m": "A1",
         "rules": [
          [
           "Excluded values",
           "a denominator can never be $0$",
           ""
          ]
         ],
         "y": "Division by $0$ has no value, because no number times $0$ gives back a number such as $5$."
        },
        {
         "w": "Range: all real $y \\ne -2$",
         "r": "The fraction is never zero, so $y$ is never $-2$.",
         "m": "A1"
        },
        {
         "f": "[[plot -6 8 -8 5 | grid | rat 3,1,-2 | tag 1,-7 e x = 1 | tag 6,-2 s y = −2]]",
         "c": ""
        },
        {
         "k": "Making $f(x)$ equal to $-2$ would need the fraction to vanish, and a fraction with $3$ on top never does."
        }
       ],
       "ans": "$x \\ne 1$; $y \\ne -2$"
      }
     ],
     "marks": 4
    },
    {
     "id": "t3-p3-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Sketch",
     "stem": "$g(x) = \\dfrac{-4}{x - 1} + 2$",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the intercepts.",
       "sol": [
        {
         "p": "Each intercept has one coordinate equal to zero."
        },
        {
         "w": "$g(0) = \\dfrac{-4}{-1} + 2 = 6$",
         "r": "Set $x = 0$.",
         "m": "A1"
        },
        {
         "w": "$\\dfrac{-4}{x - 1} = -2$, so $x = 3$",
         "r": "Set $g(x) = 0$, move the $2$ across and solve.",
         "m": "A1"
        },
        {
         "k": "Put the second intercept back: $g(3) = \\dfrac{-4}{2} + 2 = 0$."
        }
       ],
       "ans": "$(0, 6)$ and $(3, 0)$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Sketch the graph, showing asymptotes and intercepts.\n\n[[plot -6 8 -6 10 | grid]]",
       "sol": [
        {
         "p": "Draw the asymptotes first. The sign of the numerator then says which corners the branches use."
        },
        {
         "w": "Asymptotes $x = 1$ and $y = 2$",
         "r": "Draw them dashed.",
         "m": "M1",
         "rules": [
          [
           "Reciprocal function",
           "$y = \\dfrac{a}{x - h} + k$ has asymptotes $x = h$ and $y = k$",
           "$a = -4$, $h = 1$, $k = 2$"
          ]
         ],
         "y": "At $x = h$ the denominator is $0$. Far from $h$ the fraction gets close to $0$, which leaves $k$."
        },
        {
         "w": "Negative numerator, so the branches are upper left and lower right",
         "r": "Use the sign of the numerator.",
         "m": "R1"
        },
        {
         "w": "[[plot -6 8 -6 10 | grid | rat -4,1,2 | pt 0,6 w (0, 6) | pt 3,0 se (3, 0) | tag 1,9 e x = 1 | tag -5,2 s y = 2]]",
         "r": "Draw both branches through the intercepts.",
         "m": "A1"
        },
        {
         "k": "One more point: $g(2) = -2$, which is on the lower right branch."
        }
       ],
       "ans": "Branches about $x = 1$, $y = 2$ through $(0, 6)$, $(3, 0)$"
      }
     ],
     "marks": 5
    },
    {
     "id": "t3-p3-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Describe",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "Describe the transformations that take $y = \\dfrac1x$ to $g(x) = \\dfrac{-5}{x + 2} - 3$.",
       "sol": [
        {
         "p": "Match $g$ with $\\dfrac{a}{x - h} + k$ and read one change from each number."
        },
        {
         "w": "Reflection in the $x$-axis",
         "r": "The numerator is negative.",
         "m": "A1",
         "rules": [
          [
           "Transformations",
           "$y = a\\,f(b(x - h)) + k$",
           "$a = -5$, $b = 1$, $h = -2$, $k = -3$"
          ]
         ],
         "y": "Changes outside $f$ act on the outputs. Changes inside act on the inputs, so they move the graph sideways and in the opposite sense."
        },
        {
         "w": "Vertical stretch by factor $5$",
         "r": "Take the size of the numerator.",
         "m": "A1"
        },
        {
         "w": "Shift $2$ left",
         "r": "The denominator is $x + 2$.",
         "m": "A1"
        },
        {
         "w": "Shift $3$ down",
         "r": "The constant is $-3$.",
         "m": "A1"
        },
        {
         "f": "[[plot -11 7 -11 7 | grid | rat -5,-2,-3 | tag -2,-8 w x = −2 | tag 5,-3 n y = −3]]",
         "c": ""
        },
        {
         "k": "The point $(1, 1)$ on $y = \\dfrac1x$ goes to $(-1, -8)$, and $g(-1) = -8$."
        }
       ],
       "ans": "Reflect, stretch by $5$, $2$ left, $3$ down"
      }
     ],
     "marks": 4
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 5,
   "title": "Intercepts, holes and end behavior",
   "skills": "3.05",
   "topic": "Graphs",
   "uses": [
    3
   ],
   "goal": "Factor to find where the graph crosses, where it has a hole and what it does far away.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "t3-p5-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "$f(x) = \\dfrac{(x - 2)(x + 1)}{(x - 2)(x + 3)}$. What happens at $x = 2$?",
     "opts": [
      {
       "t": "Nothing",
       "fb": "The original is undefined at $2$.",
       "ok": false,
       "y": "The original has $0$ on the bottom at $x = 2$, so something does happen."
      },
      {
       "t": "A hole",
       "fb": "The factor cancels.",
       "ok": true
      },
      {
       "t": "An $x$-intercept",
       "fb": "The function is undefined there.",
       "ok": false,
       "y": "The function has no value at $x = 2$, so it cannot cross the axis there."
      },
      {
       "t": "A vertical asymptote",
       "fb": "That needs a factor left in the denominator.",
       "ok": false,
       "y": "A vertical asymptote needs a zero factor that stays in the denominator after cancelling."
      }
     ],
     "sol": [
      {
       "p": "$x - 2$ is in both the top and the bottom, so ask what cancelling it leaves behind."
      },
      {
       "f": "[[plot -10 7 -5 7 | grid | rat -2,-3,1 | open 2,0.6 | tag 2,0.6 ne hole]]",
       "c": "After the common factor cancels, one point is missing at x = 2."
      },
      {
       "w": "$(x - 2)$ cancels, but $x \\ne 2$",
       "r": "Cancel the common factor and keep the restriction.",
       "rules": [
        [
         "Hole in a graph",
         "a factor that cancels leaves a hole where that factor is $0$",
         "the factor is $x - 2$"
        ]
       ],
       "y": "The original has no value there, but the simplified form agrees with it everywhere else."
      },
      {
       "k": "Near $x = 2$ the values are close to $\\dfrac35$, so nothing shoots off."
      }
     ],
     "marks": 1
    },
    {
     "id": "t3-p5-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "$f(x) = \\dfrac{(x - 2)(x + 1)}{(x - 2)(x + 3)}$. What is the vertical asymptote of $y = f(x)$?",
     "opts": [
      {
       "t": "$x = -3$",
       "fb": "This factor stays in the denominator.",
       "ok": true
      },
      {
       "t": "$x = 3$",
       "fb": "The sign is wrong.",
       "ok": false,
       "y": "Lost the sign: $x + 3 = 0$ gives $x = -3$."
      },
      {
       "t": "$x = -1$",
       "fb": "That is the zero.",
       "ok": false,
       "y": "$x + 1$ is in the numerator, which gives the $x$-intercept."
      },
      {
       "t": "$x = 2$",
       "fb": "That is a hole.",
       "ok": false,
       "y": "$x - 2$ cancels, so it leaves a hole and not an asymptote."
      }
     ],
     "sol": [
      {
       "p": "Cancel first. The vertical asymptote comes from what stays on the bottom."
      },
      {
       "f": "[[plot -10 7 -5 7 | grid | rat -2,-3,1 | open 2,0.6 | tag -3,-4 w x = −3]]",
       "c": ""
      },
      {
       "w": "$x + 3 = 0$, so $x = -3$",
       "r": "Use the factor left in the denominator.",
       "rules": [
        [
         "Excluded values",
         "a denominator can never be $0$",
         ""
        ]
       ],
       "y": "Division by $0$ has no value, because no number times $0$ gives back a number such as $5$."
      },
      {
       "k": "At $x = -3$ the top, $x + 1$, is $-2$, not zero."
      }
     ],
     "marks": 1
    },
    {
     "id": "t3-p5-m3",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "$f(x) = \\dfrac{(x - 2)(x + 1)}{(x - 2)(x + 3)}$. What value does $f(x)$ approach as $x \\to \\infty$?",
     "opts": [
      {
       "t": "$-\\tfrac13$",
       "fb": "That is $f(0)$.",
       "ok": false,
       "y": "$-\\tfrac13$ is what the simplified form gives at $x = 0$."
      },
      {
       "t": "$\\infty$",
       "fb": "The degrees are equal.",
       "ok": false,
       "y": "It would grow without limit only if the top had the higher degree."
      },
      {
       "t": "$1$",
       "fb": "Degrees match with leading coefficients $1$.",
       "ok": true
      },
      {
       "t": "$0$",
       "fb": "The top has the same degree.",
       "ok": false,
       "y": "The top and bottom have the same degree, so the value does not die away to $0$."
      }
     ],
     "sol": [
      {
       "p": "\"Far away\" means only the highest powers of $x$ matter."
      },
      {
       "f": "[[plot -14 14 -6 8 | grid | rat -2,-3,1 | open 2,0.6 | tag 10,1 n y = 1]]",
       "c": "Far to the right, the graph gets close to y = 1."
      },
      {
       "w": "$\\dfrac{x^2}{x^2} = 1$",
       "r": "Compare the leading terms of the top and the bottom.",
       "rules": [
        [
         "Leading coefficients",
         "$y = \\dfrac{ax + b}{cx + d}$ has horizontal asymptote $y = \\dfrac ac$",
         "both are $1$"
        ]
       ],
       "y": "For very large $x$ the constants hardly matter, so the fraction is close to $\\dfrac{ax}{cx}$."
      },
      {
       "k": "At $x = 100$ the simplified value is $\\dfrac{101}{103} \\approx 0.98$."
      }
     ],
     "marks": 1
    },
    {
     "id": "t3-p5-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Intercepts",
     "stem": "$f(x) = \\dfrac{x - 3}{x + 1}$",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the intercepts.",
       "sol": [
        {
         "p": "An $x$-intercept needs a zero on top. The $y$-intercept needs $x = 0$."
        },
        {
         "w": "$f(x) = 0$ when $x = 3$",
         "r": "Set the numerator equal to zero.",
         "m": "A1",
         "rules": [
          [
           "Zero of a fraction",
           "$\\dfrac pq = 0$ when $p = 0$ and $q \\ne 0$",
           "$p = x - 3$, $q = x + 1$"
          ]
         ],
         "y": "A fraction is $0$ only when there is nothing on top to share out."
        },
        {
         "w": "$f(0) = -3$",
         "r": "Substitute $x = 0$.",
         "m": "A1"
        },
        {
         "k": "Each intercept checks: the top is $0$ at $x = 3$, and $x = 0$ leaves $\\dfrac{-3}{1}$."
        }
       ],
       "ans": "$(3, 0)$, $(0, -3)$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "State the asymptotes.",
       "sol": [
        {
         "p": "Nothing cancels, so the denominator gives the vertical asymptote."
        },
        {
         "w": "$x = -1$",
         "r": "Set the denominator equal to zero.",
         "m": "A1",
         "rules": [
          [
           "Excluded values",
           "a denominator can never be $0$",
           ""
          ]
         ],
         "y": "Division by $0$ has no value, because no number times $0$ gives back a number such as $5$."
        },
        {
         "w": "$y = 1$",
         "r": "Both degrees are $1$, so divide the leading coefficients.",
         "m": "A1",
         "rules": [
          [
           "Leading coefficients",
           "$y = \\dfrac{ax + b}{cx + d}$ has horizontal asymptote $y = \\dfrac ac$",
           "$a = 1$, $c = 1$"
          ]
         ],
         "y": "For very large $x$ the constants hardly matter, so the fraction is close to $\\dfrac{ax}{cx}$."
        },
        {
         "f": "[[plot -8 7 -6 8 | grid | rat -4,-1,1 | pt 3,0 se (3, 0) | pt 0,-3 e (0, −3)]]",
         "c": ""
        },
        {
         "k": "$f(999) = \\dfrac{996}{1000} = 0.996$, close to $1$."
        }
       ],
       "ans": "$x = -1$, $y = 1$"
      }
     ],
     "marks": 4
    },
    {
     "id": "t3-p5-f2",
     "type": "frq",
     "level": "On-level",
     "title": "A hole",
     "stem": "$g(x) = \\dfrac{x^2 - 4}{x^2 - x - 2}$",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Factor and find the hole.",
       "sol": [
        {
         "p": "A hole comes from a factor that the top and bottom share, so factor both."
        },
        {
         "w": "$\\dfrac{(x - 2)(x + 2)}{(x - 2)(x + 1)}$",
         "r": "Factor the top and the bottom.",
         "m": "M1",
         "rules": [
          [
           "Difference of squares",
           "$(a + b)(a - b) = a^2 - b^2$",
           "$x^2 - 4 = (x - 2)(x + 2)$"
          ],
          [
           "Factoring a trinomial",
           "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
           "$p = -2$, $q = 1$"
          ]
         ],
         "y": "Multiplying out gives $a^2 - ab + ab - b^2$, and the two middle terms cancel.\nMultiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
        },
        {
         "w": "$\\dfrac{x + 2}{x + 1}$ for $x \\ne 2$",
         "r": "Cancel the common factor.",
         "m": "M1",
         "rules": [
          [
           "Cancelling a common factor",
           "$\\dfrac{ac}{bc} = \\dfrac ab$ when $c \\ne 0$",
           "$c = x - 2$"
          ]
         ],
         "y": "$\\dfrac cc = 1$, and multiplying by $1$ changes nothing. Only factors can cancel, never terms."
        },
        {
         "w": "Hole at $\\left(2, \\tfrac43\\right)$",
         "r": "Substitute $x = 2$ into the simplified form.",
         "m": "A1",
         "rules": [
          [
           "Hole in a graph",
           "a factor that cancels leaves a hole where that factor is $0$",
           "the factor is $x - 2$"
          ]
         ],
         "y": "The original has no value there, but the simplified form agrees with it everywhere else."
        },
        {
         "k": "Just beside the hole, $g(2.01) = \\dfrac{4.01}{3.01} \\approx 1.33$."
        }
       ],
       "ans": "Hole at $\\left(2, \\tfrac43\\right)$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "State the asymptotes and $x$-intercept.",
       "sol": [
        {
         "p": "Use the simplified form from part (a) for all three features."
        },
        {
         "w": "$x = -1$",
         "r": "Use the factor left in the denominator.",
         "m": "A1"
        },
        {
         "w": "$y = 1$",
         "r": "Divide the leading coefficients.",
         "m": "A1",
         "rules": [
          [
           "Leading coefficients",
           "$y = \\dfrac{ax + b}{cx + d}$ has horizontal asymptote $y = \\dfrac ac$",
           "both are $1$"
          ]
         ],
         "y": "For very large $x$ the constants hardly matter, so the fraction is close to $\\dfrac{ax}{cx}$."
        },
        {
         "w": "$(-2, 0)$",
         "r": "Set the simplified numerator equal to zero.",
         "m": "A1",
         "rules": [
          [
           "Zero of a fraction",
           "$\\dfrac pq = 0$ when $p = 0$ and $q \\ne 0$",
           "$p = x + 2$, $q = x + 1$"
          ]
         ],
         "y": "A fraction is $0$ only when there is nothing on top to share out."
        },
        {
         "f": "[[plot -7 7 -5 7 | grid | rat 1,-1,1 | open 2,1.333 | tag 2,1.333 ne (2, 4/3) | pt -2,0 sw (−2, 0)]]",
         "c": ""
        },
        {
         "k": "$g(-2) = \\dfrac{0}{4 + 2 - 2} = 0$ in the original form too."
        }
       ],
       "ans": "$x = -1$, $y = 1$, $(-2, 0)$"
      }
     ],
     "marks": 6
    },
    {
     "id": "t3-p5-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Sketch with a hole",
     "stem": "$h(x) = \\dfrac{x^2 - 9}{x^2 - 5x + 6}$",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Simplify and find the key features.",
       "sol": [
        {
         "p": "Factor and cancel first. The shared factor gives the hole, and the rest gives everything else."
        },
        {
         "w": "$\\dfrac{(x - 3)(x + 3)}{(x - 3)(x - 2)} = \\dfrac{x + 3}{x - 2}$, $x \\ne 3$",
         "r": "Factor and cancel.",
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
           "$p = -3$, $q = -2$"
          ]
         ],
         "y": "Multiplying out gives $a^2 - ab + ab - b^2$, and the two middle terms cancel.\nMultiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
        },
        {
         "w": "Hole at $(3, 6)$, asymptotes $x = 2$, $y = 1$",
         "r": "Substitute $x = 3$ into the simplified form for the hole.",
         "m": "A1",
         "rules": [
          [
           "Hole in a graph",
           "a factor that cancels leaves a hole where that factor is $0$",
           "the factor is $x - 3$"
          ]
         ],
         "y": "The original has no value there, but the simplified form agrees with it everywhere else."
        },
        {
         "w": "Intercepts $(-3, 0)$ and $\\left(0, -\\tfrac32\\right)$",
         "r": "Set the simplified top to zero, then set $x = 0$.",
         "m": "A1"
        },
        {
         "k": "The original at $x = 0$ gives $\\dfrac{-9}{6} = -\\dfrac32$, the same intercept."
        }
       ],
       "ans": "Hole $(3,6)$; $x = 2$, $y = 1$; $(-3,0)$, $(0,-\\tfrac32)$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Sketch the graph.\n\n[[plot -6 8 -8 10 | grid]]",
       "sol": [
        {
         "p": "Draw the two asymptotes, place the intercepts, then mark the missing point."
        },
        {
         "w": "Two branches around $x = 2$ and $y = 1$",
         "r": "Draw the asymptotes dashed, then a branch through each intercept.",
         "m": "M1"
        },
        {
         "w": "[[plot -6 8 -8 10 | grid | rat 5,2,1 | open 3,6 | tag 3,6 ne (3, 6) | pt -3,0 sw (−3, 0) | pt 0,-1.5 w (0, −3/2)]]",
         "r": "Mark the hole with an open circle.",
         "m": "A1"
        },
        {
         "k": "At $x = 12$ the value is $\\dfrac{15}{10} = 1.5$, just above $y = 1$, as drawn."
        }
       ],
       "ans": "Reciprocal graph with a hole at $(3, 6)$"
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
   "title": "Simplifying rational expressions",
   "skills": "3.06",
   "topic": "Algebra",
   "uses": [
    1
   ],
   "goal": "Factor, cancel common factors and state excluded values.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "t3-p6-m1",
     "type": "mcq",
     "kind": "First step",
     "stem": "What is the first step to simplify $\\dfrac{x^2 - 7x}{x^2 - 4x - 21}$?",
     "opts": [
      {
       "t": "Factor the top and the bottom",
       "fb": "Only factors can cancel.",
       "ok": true
      },
      {
       "t": "Cancel $7x$ with $4x$",
       "fb": "They are not factors.",
       "ok": false,
       "y": "$7x$ and $4x$ are pieces of sums. Only factors cancel."
      },
      {
       "t": "Divide by $x^2$",
       "fb": "This does not simplify the fraction.",
       "ok": false,
       "y": "Dividing top and bottom by $x^2$ is allowed but makes it more tangled."
      },
      {
       "t": "Cancel the $x^2$ terms",
       "fb": "Terms cannot be cancelled.",
       "ok": false,
       "y": "$x^2$ is a term in each, not a factor of the whole, so it cannot cancel."
      }
     ],
     "sol": [
      {
       "p": "Cancelling works on factors only, so turn each sum into a product."
      },
      {
       "w": "$\\dfrac{x(x - 7)}{(x - 7)(x + 3)}$",
       "r": "Factor the top and the bottom.",
       "rules": [
        [
         "Factoring a trinomial",
         "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
         "$p = -7$, $q = 3$"
        ]
       ],
       "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
      },
      {
       "k": "Multiply the factors back: $(x - 7)(x + 3) = x^2 - 4x - 21$."
      }
     ],
     "marks": 1
    },
    {
     "id": "t3-p6-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "Which are all the excluded values of $\\dfrac{x(x - 7)}{(x - 7)(x + 3)}$?",
     "opts": [
      {
       "t": "$0$ and $7$",
       "fb": "$0$ is a zero of the top.",
       "ok": false,
       "y": "$0$ makes the top zero. A zero on top is allowed."
      },
      {
       "t": "$7$ and $-3$",
       "fb": "Use the original denominator.",
       "ok": true
      },
      {
       "t": "$-7$ and $3$",
       "fb": "The signs are wrong.",
       "ok": false,
       "y": "Lost the signs: $x - 7 = 0$ gives $7$ and $x + 3 = 0$ gives $-3$."
      },
      {
       "t": "$-3$ only",
       "fb": "$7$ also makes the original undefined.",
       "ok": false,
       "y": "$-3$ does make it undefined, but so does $7$, which was in the original denominator."
      }
     ],
     "sol": [
      {
       "p": "Excluded values come from the denominator as it was before anything cancelled."
      },
      {
       "w": "$(x - 7)(x + 3) = 0$, so $x = 7$ or $x = -3$",
       "r": "Set the original denominator equal to zero.",
       "rules": [
        [
         "Zero product property",
         "if $pq = 0$, then $p = 0$ or $q = 0$",
         "$p = x - 7$, $q = x + 3$"
        ]
       ],
       "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
      },
      {
       "k": "At $x = 7$ the original reads $\\dfrac00$, which has no value."
      }
     ],
     "marks": 1
    },
    {
     "id": "t3-p6-m3",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "Which can be simplified?",
     "opts": [
      {
       "t": "$\\dfrac{x^2 + 4}{x^2}$",
       "fb": "$4$ is not a factor of the bottom.",
       "ok": false,
       "y": "The $4$ is added on top, so $x^2$ is not a factor of the whole top."
      },
      {
       "t": "$\\dfrac{x + 6}{x + 2}$",
       "fb": "There is no common factor.",
       "ok": false,
       "y": "$x + 6$ and $x + 2$ share no factor."
      },
      {
       "t": "$\\dfrac{3x + 6}{x + 2}$",
       "fb": "$3x + 6 = 3(x + 2)$.",
       "ok": true
      },
      {
       "t": "$\\dfrac{x}{x + 1}$",
       "fb": "$x$ is a term, not a factor, below.",
       "ok": false,
       "y": "$x$ is a factor above but only a term below."
      }
     ],
     "sol": [
      {
       "p": "Something can cancel only when the top and bottom share a whole factor."
      },
      {
       "w": "$\\dfrac{3(x + 2)}{x + 2} = 3$",
       "r": "Factor $3$ out of $3x + 6$, then cancel.",
       "rules": [
        [
         "Cancelling a common factor",
         "$\\dfrac{ac}{bc} = \\dfrac ab$ when $c \\ne 0$",
         "$c = x + 2$"
        ]
       ],
       "y": "$\\dfrac cc = 1$, and multiplying by $1$ changes nothing. Only factors can cancel, never terms."
      },
      {
       "k": "At $x = 1$: $\\dfrac93 = 3$."
      }
     ],
     "marks": 1
    },
    {
     "id": "t3-p6-f1",
     "type": "frq",
     "level": "Basic",
     "title": "A common factor",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Simplify $\\dfrac{6x^2 + 9x}{3x}$ and state the restriction.",
       "sol": [
        {
         "p": "The bottom is one term, so look for that factor on top."
        },
        {
         "w": "$\\dfrac{3x(2x + 3)}{3x}$",
         "r": "Factor the numerator.",
         "m": "M1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "$a = 3x$"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "w": "$2x + 3$",
         "r": "Cancel $3x$.",
         "m": "A1",
         "rules": [
          [
           "Cancelling a common factor",
           "$\\dfrac{ac}{bc} = \\dfrac ab$ when $c \\ne 0$",
           "$c = 3x$"
          ]
         ],
         "y": "$\\dfrac cc = 1$, and multiplying by $1$ changes nothing. Only factors can cancel, never terms."
        },
        {
         "w": "$x \\ne 0$",
         "r": "The original denominator is $3x$.",
         "m": "A1"
        },
        {
         "f": "[[plot -4 4 -4 9 | grid | line 2,3 | open 0,3]]",
         "c": "The graph is the line y = 2x + 3 with the point at x = 0 missing."
        },
        {
         "k": "Test one allowed value: $x = 1$ makes the start $\\dfrac{15}{3}$ and the answer $2 + 3$."
        }
       ],
       "ans": "$2x + 3$, $x \\ne 0$"
      }
     ],
     "marks": 3
    },
    {
     "id": "t3-p6-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Trinomials",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "Simplify $\\dfrac{2x^2 + 7x + 3}{x^2 - 2x - 15}$, with restrictions.",
       "sol": [
        {
         "p": "Two trinomials may hide the same bracket. Factor both, and note the restrictions before cancelling."
        },
        {
         "w": "$\\dfrac{(2x + 1)(x + 3)}{(x - 5)(x + 3)}$",
         "r": "Factor the top by splitting $7x$ into $6x + x$, then factor the bottom.",
         "m": "M1A1",
         "rules": [
          [
           "Factoring a trinomial",
           "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
           "below: $p = -5$, $q = 3$"
          ],
          [
           "Factoring by grouping",
           "$ax + ay + bx + by = (a + b)(x + y)$",
           "above: $2x(x + 3) + 1(x + 3)$"
          ]
         ],
         "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end.\nEach pair gives the same bracket, and that bracket can then be taken out like any common factor."
        },
        {
         "w": "$\\dfrac{2x + 1}{x - 5}$",
         "r": "Cancel $x + 3$.",
         "m": "A1",
         "rules": [
          [
           "Cancelling a common factor",
           "$\\dfrac{ac}{bc} = \\dfrac ab$ when $c \\ne 0$",
           "$c = x + 3$"
          ]
         ],
         "y": "$\\dfrac cc = 1$, and multiplying by $1$ changes nothing. Only factors can cancel, never terms."
        },
        {
         "w": "$x \\ne 5, -3$",
         "r": "Use the values that make the original denominator zero.",
         "m": "A1",
         "rules": [
          [
           "Excluded values",
           "a denominator can never be $0$",
           ""
          ]
         ],
         "y": "Division by $0$ has no value, because no number times $0$ gives back a number such as $5$."
        },
        {
         "k": "At $x = 1$: the original is $\\dfrac{12}{-16}$ and the answer is $\\dfrac{3}{-4}$, which are equal."
        }
       ],
       "ans": "$\\dfrac{2x + 1}{x - 5}$, $x \\ne 5, -3$"
      }
     ],
     "marks": 4
    },
    {
     "id": "t3-p6-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Opposite factors",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "Simplify $\\dfrac{9 - x^2}{x^2 + x - 12}$.",
       "sol": [
        {
         "p": "$9 - x^2$ and $x - 3$ run in opposite directions, so expect to take out a minus sign."
        },
        {
         "w": "$\\dfrac{(3 - x)(3 + x)}{(x + 4)(x - 3)}$",
         "r": "Factor the top and the bottom.",
         "m": "M1",
         "rules": [
          [
           "Difference of squares",
           "$(a + b)(a - b) = a^2 - b^2$",
           "$9 - x^2 = (3 - x)(3 + x)$"
          ],
          [
           "Factoring a trinomial",
           "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
           "$p = 4$, $q = -3$"
          ]
         ],
         "y": "Multiplying out gives $a^2 - ab + ab - b^2$, and the two middle terms cancel.\nMultiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
        },
        {
         "w": "$3 - x = -(x - 3)$",
         "r": "Take out $-1$ to make the factors match.",
         "m": "M1"
        },
        {
         "w": "$-\\dfrac{x + 3}{x + 4}$",
         "r": "Cancel $x - 3$ and keep the minus sign.",
         "m": "A1",
         "rules": [
          [
           "Cancelling a common factor",
           "$\\dfrac{ac}{bc} = \\dfrac ab$ when $c \\ne 0$",
           "$c = x - 3$"
          ]
         ],
         "y": "$\\dfrac cc = 1$, and multiplying by $1$ changes nothing. Only factors can cancel, never terms."
        },
        {
         "w": "$x \\ne 3, -4$",
         "r": "Read them from the original denominator.",
         "m": "A1"
        },
        {
         "k": "At $x = 0$: $\\dfrac{9}{-12} = -\\dfrac34$, and the answer gives $-\\dfrac34$."
        }
       ],
       "ans": "$-\\dfrac{x+3}{x+4}$, $x \\ne 3, -4$"
      }
     ],
     "marks": 4
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 7,
   "title": "Multiplying and dividing",
   "skills": "3.07",
   "topic": "Algebra",
   "uses": [
    6
   ],
   "goal": "Factor everything, flip for division and cancel across the product.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "t3-p7-m1",
     "type": "mcq",
     "kind": "First step",
     "stem": "How do you divide $\\dfrac{a}{b} \\div \\dfrac{c}{d}$?",
     "opts": [
      {
       "t": "Multiply by $\\dfrac cd$",
       "fb": "That is multiplication by the divisor.",
       "ok": false,
       "y": "That multiplies by the divisor itself, which undoes nothing."
      },
      {
       "t": "Multiply by $\\dfrac dc$",
       "fb": "Use the reciprocal of the divisor.",
       "ok": true
      },
      {
       "t": "Divide the numerators only",
       "fb": "Both parts change.",
       "ok": false,
       "y": "A fraction is divided by flipping the whole divisor, not by working on the tops alone."
      },
      {
       "t": "Flip the first fraction",
       "fb": "Only the second is flipped.",
       "ok": false,
       "y": "Only the divisor is flipped. The first fraction stays as it is."
      }
     ],
     "sol": [
      {
       "p": "Dividing by a fraction can be turned into a multiplication. Decide which fraction turns over."
      },
      {
       "w": "$\\dfrac ab \\cdot \\dfrac dc$",
       "r": "Keep the first, change to times, flip the second.",
       "rules": [
        [
         "Dividing fractions",
         "$\\dfrac ab \\div \\dfrac cd = \\dfrac ab \\cdot \\dfrac dc$",
         ""
        ]
       ],
       "y": "Dividing by $\\dfrac cd$ asks how many of them fit, which is the same as multiplying by $\\dfrac dc$."
      },
      {
       "k": "With numbers, $\\dfrac12 \\div \\dfrac14 = \\dfrac12 \\cdot 4 = 2$, and two quarters do make a half."
      }
     ],
     "marks": 1
    },
    {
     "id": "t3-p7-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "Which values are excluded in $\\dfrac{x}{x - 1} \\div \\dfrac{x + 2}{x - 3}$?",
     "opts": [
      {
       "t": "$1$ and $-2$",
       "fb": "$3$ is also excluded.",
       "ok": false,
       "y": "$3$ is excluded as well, since $x - 3$ is a denominator of the divisor."
      },
      {
       "t": "$1$ only",
       "fb": "$3$ makes the divisor undefined.",
       "ok": false,
       "y": "$x = 3$ makes the divisor itself undefined."
      },
      {
       "t": "$1$ and $3$",
       "fb": "The divisor's numerator cannot be zero either.",
       "ok": false,
       "y": "$x + 2$ ends up on the bottom after flipping, so $-2$ is excluded too."
      },
      {
       "t": "$1, 3$ and $-2$",
       "fb": "$x + 2$ is in the denominator after flipping.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Check every denominator that appears, both before and after the flip."
      },
      {
       "w": "$x - 1 \\ne 0$, $x - 3 \\ne 0$, $x + 2 \\ne 0$",
       "r": "List the original denominators and the divisor's numerator.",
       "rules": [
        [
         "Excluded values",
         "a denominator can never be $0$",
         "$x + 2$ moves to the bottom after flipping"
        ]
       ],
       "y": "Division by $0$ has no value, because no number times $0$ gives back a number such as $5$."
      },
      {
       "k": "At $x = -2$ the divisor is $0$, and nothing can be divided by $0$."
      }
     ],
     "marks": 1
    },
    {
     "id": "t3-p7-m3",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "Simplify $\\dfrac{x}{4} \\cdot \\dfrac{8}{x^2}$.",
     "opts": [
      {
       "t": "$\\dfrac{2}{x}$",
       "fb": "Cancel $x$ and $4$.",
       "ok": true
      },
      {
       "t": "$\\dfrac{x}{2}$",
       "fb": "The power of $x$ is lower, not higher.",
       "ok": false,
       "y": "Cancelled the powers the wrong way up."
      },
      {
       "t": "$\\dfrac{32}{x^3}$",
       "fb": "This multiplies the wrong parts.",
       "ok": false,
       "y": "Multiplied the top of one fraction by the top of the other but added nothing to cancel."
      },
      {
       "t": "$2x$",
       "fb": "The $x$ should remain below.",
       "ok": false,
       "y": "Kept the $x$ on top. The bottom has the higher power."
      }
     ],
     "sol": [
      {
       "p": "Join the two into one fraction, then cancel common factors."
      },
      {
       "w": "$\\dfrac{8x}{4x^2} = \\dfrac{2}{x}$",
       "r": "Multiply across, then cancel $4x$.",
       "rules": [
        [
         "Multiplying fractions",
         "$\\dfrac ab \\cdot \\dfrac cd = \\dfrac{ac}{bd}$",
         ""
        ],
        [
         "Cancelling a common factor",
         "$\\dfrac{ac}{bc} = \\dfrac ab$ when $c \\ne 0$",
         "$c = 4x$"
        ]
       ],
       "y": "Taking $\\dfrac ab$ of $\\dfrac cd$ cuts into $b$ times as many parts and keeps $a$ times as many of them.\n$\\dfrac cc = 1$, and multiplying by $1$ changes nothing. Only factors can cancel, never terms."
      },
      {
       "k": "Picking $x = 2$, the product is $\\dfrac12 \\cdot 2 = 1$, and the answer $\\dfrac2x$ is also $1$."
      }
     ],
     "marks": 1
    },
    {
     "id": "t3-p7-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Multiply",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "Simplify $\\dfrac{x^2 - 25}{x^2 - 2x - 15} \\cdot \\dfrac{x + 3}{x + 4}$.",
       "sol": [
        {
         "p": "Factor everything before multiplying, so common factors show up."
        },
        {
         "w": "$\\dfrac{(x - 5)(x + 5)}{(x - 5)(x + 3)} \\cdot \\dfrac{x + 3}{x + 4}$",
         "r": "Factor the first fraction.",
         "m": "M1",
         "rules": [
          [
           "Difference of squares",
           "$(a + b)(a - b) = a^2 - b^2$",
           "$x^2 - 25 = (x - 5)(x + 5)$"
          ],
          [
           "Factoring a trinomial",
           "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
           "$p = -5$, $q = 3$"
          ]
         ],
         "y": "Multiplying out gives $a^2 - ab + ab - b^2$, and the two middle terms cancel.\nMultiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
        },
        {
         "w": "$\\dfrac{x + 5}{x + 4}$",
         "r": "Cancel $x - 5$ and $x + 3$.",
         "m": "M1A1",
         "rules": [
          [
           "Cancelling a common factor",
           "$\\dfrac{ac}{bc} = \\dfrac ab$ when $c \\ne 0$",
           "the factors are $x - 5$ and $x + 3$"
          ]
         ],
         "y": "$\\dfrac cc = 1$, and multiplying by $1$ changes nothing. Only factors can cancel, never terms."
        },
        {
         "w": "$x \\ne 5, -3, -4$",
         "r": "Use every value that made a denominator zero.",
         "m": "A1"
        },
        {
         "k": "At $x = 0$: $\\dfrac{-25}{-15} \\cdot \\dfrac34 = \\dfrac54$, matching $\\dfrac54$."
        }
       ],
       "ans": "$\\dfrac{x+5}{x+4}$, $x \\ne 5, -3, -4$"
      }
     ],
     "marks": 4
    },
    {
     "id": "t3-p7-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Divide",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "Simplify $\\dfrac{6x^2 - 18x}{x^2 + x - 12} \\div \\dfrac{3x}{x^2 - 16}$.",
       "sol": [
        {
         "p": "Turn the division into a multiplication, then factor and cancel across both fractions."
        },
        {
         "w": "$\\dfrac{6x(x - 3)}{(x + 4)(x - 3)} \\cdot \\dfrac{(x - 4)(x + 4)}{3x}$",
         "r": "Factor and multiply by the reciprocal.",
         "m": "M1M1",
         "rules": [
          [
           "Dividing fractions",
           "$\\dfrac ab \\div \\dfrac cd = \\dfrac ab \\cdot \\dfrac dc$",
           ""
          ],
          [
           "Difference of squares",
           "$(a + b)(a - b) = a^2 - b^2$",
           "$x^2 - 16 = (x - 4)(x + 4)$"
          ]
         ],
         "y": "Dividing by $\\dfrac cd$ asks how many of them fit, which is the same as multiplying by $\\dfrac dc$.\nMultiplying out gives $a^2 - ab + ab - b^2$, and the two middle terms cancel."
        },
        {
         "w": "$2(x - 4)$",
         "r": "Cancel the common factors.",
         "m": "A1",
         "rules": [
          [
           "Cancelling a common factor",
           "$\\dfrac{ac}{bc} = \\dfrac ab$ when $c \\ne 0$",
           "the factors are $3x$, $x - 3$ and $x + 4$"
          ]
         ],
         "y": "$\\dfrac cc = 1$, and multiplying by $1$ changes nothing. Only factors can cancel, never terms."
        },
        {
         "w": "$x \\ne 0, 3, \\pm4$",
         "r": "Include the zeros of the divisor's numerator.",
         "m": "A1"
        },
        {
         "k": "Substituting $x = 1$ gives $-6$ both in the division and in $2(x - 4)$."
        }
       ],
       "ans": "$2x - 8$, $x \\ne 0, 3, \\pm4$"
      }
     ],
     "marks": 4
    },
    {
     "id": "t3-p7-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Longer quotient",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 5,
       "text": "Simplify $\\dfrac{x^2 + 7x + 10}{x^2 - 4} \\div \\dfrac{x + 5}{x + 4}$.",
       "sol": [
        {
         "p": "Flip the divisor first. Then every factor can be cancelled against any other in the product."
        },
        {
         "w": "$\\dfrac{(x + 2)(x + 5)}{(x - 2)(x + 2)}$",
         "r": "Factor the first fraction.",
         "m": "M1",
         "rules": [
          [
           "Factoring a trinomial",
           "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
           "$p = 2$, $q = 5$"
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
         "w": "$\\dfrac{(x + 2)(x + 5)}{(x - 2)(x + 2)} \\cdot \\dfrac{x + 4}{x + 5}$",
         "r": "Multiply by the reciprocal of the divisor.",
         "m": "M1",
         "rules": [
          [
           "Dividing fractions",
           "$\\dfrac ab \\div \\dfrac cd = \\dfrac ab \\cdot \\dfrac dc$",
           ""
          ]
         ],
         "y": "Dividing by $\\dfrac cd$ asks how many of them fit, which is the same as multiplying by $\\dfrac dc$."
        },
        {
         "w": "$\\dfrac{x + 4}{x - 2}$",
         "r": "Cancel $x + 2$ and $x + 5$.",
         "m": "A1A1",
         "rules": [
          [
           "Cancelling a common factor",
           "$\\dfrac{ac}{bc} = \\dfrac ab$ when $c \\ne 0$",
           "the factors are $x + 2$ and $x + 5$"
          ]
         ],
         "y": "$\\dfrac cc = 1$, and multiplying by $1$ changes nothing. Only factors can cancel, never terms."
        },
        {
         "w": "$x \\ne \\pm2, -4, -5$",
         "r": "Exclude zeros of all denominators and of the divisor's top.",
         "m": "A1"
        },
        {
         "k": "With $x = 0$ the starting fractions divide to $-2$, which is what $\\dfrac{x + 4}{x - 2}$ gives."
        }
       ],
       "ans": "$\\dfrac{x+4}{x-2}$, $x \\ne \\pm2, -4, -5$"
      }
     ],
     "marks": 5
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 8,
   "title": "Adding and subtracting",
   "skills": "3.08",
   "topic": "Algebra",
   "uses": [
    7
   ],
   "goal": "Find the LCD, build each fraction and combine the numerators.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "t3-p8-m1",
     "type": "mcq",
     "kind": "First step",
     "stem": "What is the LCD of $\\dfrac{1}{x}$ and $\\dfrac{1}{x + 1}$?",
     "opts": [
      {
       "t": "$x$",
       "fb": "It is missing $x + 1$.",
       "ok": false,
       "y": "Missing $x + 1$, so the second fraction cannot be written over it."
      },
      {
       "t": "$x(x + 1)$",
       "fb": "It contains both denominators.",
       "ok": true
      },
      {
       "t": "$x + 1$",
       "fb": "$x$ must divide it too.",
       "ok": false,
       "y": "$x$ has to divide the common denominator too."
      },
      {
       "t": "$2x + 1$",
       "fb": "Adding the denominators is not the LCD.",
       "ok": false,
       "y": "Adding the denominators does not give a multiple of either."
      }
     ],
     "sol": [
      {
       "p": "The common denominator must be a multiple of both. These two share no factor."
      },
      {
       "w": "$x(x + 1)$",
       "r": "Multiply the two different factors."
      },
      {
       "k": "It divides by $x$ to leave $x + 1$, and by $x + 1$ to leave $x$."
      }
     ],
     "marks": 1
    },
    {
     "id": "t3-p8-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "Which is $\\dfrac{4}{x - 2} + \\dfrac{5}{x - 2}$?",
     "opts": [
      {
       "t": "$\\dfrac{20}{x - 2}$",
       "fb": "This multiplies.",
       "ok": false,
       "y": "Multiplied the numerators. Adding fractions adds them."
      },
      {
       "t": "$\\dfrac{9}{x - 2}$",
       "fb": "Add numerators, keep the denominator.",
       "ok": true
      },
      {
       "t": "$\\dfrac{9}{(x-2)^2}$",
       "fb": "The denominator stays.",
       "ok": false,
       "y": "Multiplied the denominators, which is for multiplying fractions."
      },
      {
       "t": "$\\dfrac{9}{2x - 4}$",
       "fb": "Denominators are not added.",
       "ok": false,
       "y": "Added the denominators as well. They name the size of the parts and stay."
      }
     ],
     "sol": [
      {
       "p": "Both fractions have the same denominator already."
      },
      {
       "w": "$\\dfrac{4 + 5}{x - 2}$",
       "r": "Add the numerators and keep the denominator.",
       "rules": [
        [
         "Adding fractions",
         "$\\dfrac{a}{c} \\pm \\dfrac{b}{c} = \\dfrac{a \\pm b}{c}$",
         "$a = 4$, $b = 5$, $c = x - 2$"
        ]
       ],
       "y": "The denominator names the size of the parts, so only the number of parts is added or taken away."
      },
      {
       "k": "Choose $x = 3$, where the two fractions are just $4$ and $5$ and the answer is $9$."
      }
     ],
     "marks": 1
    },
    {
     "id": "t3-p8-m3",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "When subtracting a fraction with numerator $x + 4$, what must you do?",
     "opts": [
      {
       "t": "Change only the first sign",
       "fb": "The second would be wrong.",
       "ok": false,
       "y": "The minus applies to both terms, not just the first."
      },
      {
       "t": "Ignore the sign",
       "fb": "The result would change.",
       "ok": false,
       "y": "Dropping the minus would add the fraction instead."
      },
      {
       "t": "Put $x + 4$ in brackets and change every sign",
       "fb": "The minus applies to the whole numerator.",
       "ok": true
      },
      {
       "t": "Subtract the denominators",
       "fb": "They are kept.",
       "ok": false,
       "y": "The denominators are never subtracted."
      }
     ],
     "sol": [
      {
       "p": "A minus in front of a fraction belongs to its whole numerator."
      },
      {
       "w": "$-(x + 4) = -x - 4$",
       "r": "Put brackets round the numerator and distribute the minus.",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "$a = -1$"
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "k": "Put in $x = 1$: the bracket is $5$, so subtracting it must give $-5$, and $-1 - 4$ does."
      }
     ],
     "marks": 1
    },
    {
     "id": "t3-p8-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Simple denominators",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "Simplify $\\dfrac{7}{x} - \\dfrac{3}{x + 2}$.",
       "sol": [
        {
         "p": "The denominators share nothing, so the common one is their product."
        },
        {
         "w": "LCD $x(x + 2)$",
         "r": "Choose the common denominator.",
         "m": "M1"
        },
        {
         "w": "$\\dfrac{7(x + 2) - 3x}{x(x + 2)}$",
         "r": "Multiply each top by the missing factor, then combine.",
         "m": "M1",
         "rules": [
          [
           "Adding fractions",
           "$\\dfrac{a}{c} \\pm \\dfrac{b}{c} = \\dfrac{a \\pm b}{c}$",
           "$c = x(x + 2)$"
          ]
         ],
         "y": "The denominator names the size of the parts, so only the number of parts is added or taken away."
        },
        {
         "w": "$\\dfrac{4x + 14}{x(x + 2)}$",
         "r": "Expand and collect like terms.",
         "m": "A1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "$a = 7$"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "w": "$x \\ne 0, -2$",
         "r": "Use the values that make a denominator zero.",
         "m": "A1"
        },
        {
         "k": "For $x = 1$ the question reads $7 - 1$, and the answer reads $\\dfrac{18}{3}$: both are $6$."
        }
       ],
       "ans": "$\\dfrac{4x+14}{x(x+2)}$, $x \\ne 0, -2$"
      }
     ],
     "marks": 4
    },
    {
     "id": "t3-p8-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Factor first",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "Simplify $\\dfrac{5x}{x^2 - 25} - \\dfrac{2}{x - 5}$.",
       "sol": [
        {
         "p": "$x^2 - 25$ already contains $x - 5$, so it is the common denominator."
        },
        {
         "w": "$x^2 - 25 = (x - 5)(x + 5)$, which is the LCD",
         "r": "Factor the first denominator.",
         "m": "M1",
         "rules": [
          [
           "Difference of squares",
           "$(a + b)(a - b) = a^2 - b^2$",
           "$b = 5$"
          ]
         ],
         "y": "Multiplying out gives $a^2 - ab + ab - b^2$, and the two middle terms cancel."
        },
        {
         "w": "$\\dfrac{5x - 2(x + 5)}{(x - 5)(x + 5)}$",
         "r": "Multiply the second fraction by $\\dfrac{x + 5}{x + 5}$, then subtract.",
         "m": "M1",
         "rules": [
          [
           "Adding fractions",
           "$\\dfrac{a}{c} \\pm \\dfrac{b}{c} = \\dfrac{a \\pm b}{c}$",
           ""
          ]
         ],
         "y": "The denominator names the size of the parts, so only the number of parts is added or taken away."
        },
        {
         "w": "$\\dfrac{3x - 10}{(x - 5)(x + 5)}$",
         "r": "Collect the terms on top.",
         "m": "A1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "$a = -2$"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "w": "$x \\ne \\pm5$",
         "r": "Write the excluded values.",
         "m": "A1"
        },
        {
         "k": "Zero is easy to test: the question gives $\\dfrac25$, and the answer gives $\\dfrac{-10}{-25}$, the same."
        }
       ],
       "ans": "$\\dfrac{3x-10}{x^2-25}$, $x \\ne \\pm5$"
      }
     ],
     "marks": 4
    },
    {
     "id": "t3-p8-f4",
     "type": "frq",
     "level": "On-level",
     "title": "One-term denominators",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Simplify $\\dfrac{5}{6x} - \\dfrac{3}{8x^3}$.",
       "sol": [
        {
         "p": "The denominators have different numbers and different powers. Build the LCD in two pieces: the number first, then the variable."
        },
        {
         "w": "LCD $= 24x^3$",
         "r": "Take the least common multiple of $6$ and $8$, with the higher power of $x$.",
         "m": "M1",
         "rules": [
          [
           "Least common denominator",
           "multiply every term by the smallest number that all the denominators divide into",
           ""
          ]
         ],
         "y": "Each denominator divides into that number, so every fraction turns into a whole amount."
        },
        {
         "w": "$\\dfrac{5 \\cdot 4x^2}{24x^3} - \\dfrac{3 \\cdot 3}{24x^3}$",
         "r": "Multiply the first fraction by $\\dfrac{4x^2}{4x^2}$ and the second by $\\dfrac33$.",
         "m": "M1",
         "rules": [
          [
           "Equivalent fractions",
           "$\\dfrac{a}{b} = \\dfrac{ak}{bk}$, for $k \\ne 0$",
           ""
          ]
         ],
         "y": "Cutting every piece into $k$ smaller ones gives $k$ times as many pieces of the same whole."
        },
        {
         "w": "$\\dfrac{20x^2 - 9}{24x^3}$",
         "r": "Subtract the numerators over the shared denominator.",
         "m": "A1",
         "rules": [
          [
           "Adding fractions",
           "$\\dfrac{a}{c} \\pm \\dfrac{b}{c} = \\dfrac{a \\pm b}{c}$",
           "$c = 24x^3$"
          ]
         ],
         "y": "The denominator names the size of the parts, so only the number of parts is added or taken away."
        },
        {
         "k": "At $x = 1$: $\\dfrac56 - \\dfrac38 = \\dfrac{20 - 9}{24}$, as the answer gives."
        }
       ],
       "ans": "$\\dfrac{20x^2 - 9}{24x^3}$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Simplify $\\dfrac{2}{5ab^2} + \\dfrac{1}{3a^2b}$.",
       "sol": [
        {
         "p": "Neither variable part contains the other, so the LCD needs the higher power of each letter."
        },
        {
         "w": "LCD $= 15a^2b^2$",
         "r": "Use $5 \\cdot 3$, then $a^2$ and $b^2$.",
         "m": "M1",
         "rules": [
          [
           "Least common denominator",
           "multiply every term by the smallest number that all the denominators divide into",
           ""
          ]
         ],
         "y": "Each denominator divides into that number, so every fraction turns into a whole amount."
        },
        {
         "w": "$\\dfrac{2 \\cdot 3a}{15a^2b^2} + \\dfrac{5b}{15a^2b^2}$",
         "r": "Multiply the first fraction by $\\dfrac{3a}{3a}$ and the second by $\\dfrac{5b}{5b}$.",
         "m": "M1",
         "rules": [
          [
           "Equivalent fractions",
           "$\\dfrac{a}{b} = \\dfrac{ak}{bk}$, for $k \\ne 0$",
           ""
          ]
         ],
         "y": "Cutting every piece into $k$ smaller ones gives $k$ times as many pieces of the same whole."
        },
        {
         "w": "$\\dfrac{6a + 5b}{15a^2b^2}$",
         "r": "Add the numerators.",
         "m": "A1",
         "rules": [
          [
           "Adding fractions",
           "$\\dfrac{a}{c} \\pm \\dfrac{b}{c} = \\dfrac{a \\pm b}{c}$",
           "$c = 15a^2b^2$"
          ]
         ],
         "y": "The denominator names the size of the parts, so only the number of parts is added or taken away."
        },
        {
         "k": "With $a = b = 1$: $\\dfrac25 + \\dfrac13 = \\dfrac{11}{15}$, which matches $\\dfrac{6 + 5}{15}$."
        }
       ],
       "ans": "$\\dfrac{6a + 5b}{15a^2b^2}$"
      }
     ],
     "marks": 6
    },
    {
     "id": "t3-p8-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Cancel at the end",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 5,
       "text": "Simplify $\\dfrac{6x}{x^2 - 25} - \\dfrac{3}{x - 5}$.",
       "sol": [
        {
         "p": "Combine first, then look again: the new numerator may share a factor with the bottom."
        },
        {
         "w": "$x^2 - 25 = (x - 5)(x + 5)$",
         "r": "Factor the first denominator.",
         "m": "M1",
         "rules": [
          [
           "Difference of squares",
           "$(a + b)(a - b) = a^2 - b^2$",
           "$b = 5$"
          ]
         ],
         "y": "Multiplying out gives $a^2 - ab + ab - b^2$, and the two middle terms cancel."
        },
        {
         "w": "$\\dfrac{6x - 3(x + 5)}{(x - 5)(x + 5)}$",
         "r": "Write both over the common denominator.",
         "m": "M1",
         "rules": [
          [
           "Adding fractions",
           "$\\dfrac{a}{c} \\pm \\dfrac{b}{c} = \\dfrac{a \\pm b}{c}$",
           ""
          ]
         ],
         "y": "The denominator names the size of the parts, so only the number of parts is added or taken away."
        },
        {
         "w": "$\\dfrac{3(x - 5)}{(x - 5)(x + 5)}$",
         "r": "Collect the top and take out $3$.",
         "m": "A1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "$a = 3$"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "w": "$\\dfrac{3}{x + 5}$",
         "r": "Cancel $x - 5$.",
         "m": "A1",
         "rules": [
          [
           "Cancelling a common factor",
           "$\\dfrac{ac}{bc} = \\dfrac ab$ when $c \\ne 0$",
           "$c = x - 5$"
          ]
         ],
         "y": "$\\dfrac cc = 1$, and multiplying by $1$ changes nothing. Only factors can cancel, never terms."
        },
        {
         "w": "$x \\ne \\pm5$",
         "r": "Keep both original restrictions, even the one that cancelled.",
         "m": "A1"
        },
        {
         "k": "At $x = 0$: $0 + \\dfrac35 = \\dfrac35$, and $\\dfrac{3}{5}$ matches."
        }
       ],
       "ans": "$\\dfrac{3}{x+5}$, $x \\ne \\pm5$"
      }
     ],
     "marks": 5
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 9,
   "title": "Complex fractions",
   "skills": "3.09",
   "topic": "Algebra",
   "uses": [
    8
   ],
   "goal": "Clear small fractions by multiplying by the LCD.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "t3-p9-m1",
     "type": "mcq",
     "kind": "First step",
     "stem": "What is the best first step for $\\dfrac{\\frac{x}{3} + 2}{1 + \\frac{5}{x}}$?",
     "opts": [
      {
       "t": "Add $1$ and $2$",
       "fb": "These are different kinds of terms.",
       "ok": false,
       "y": "$1$ and $2$ sit in different places of the fraction and cannot be combined like that."
      },
      {
       "t": "Cancel the $x$",
       "fb": "Nothing is a factor yet.",
       "ok": false,
       "y": "$x$ is only part of a sum in each, so it is not a factor to cancel."
      },
      {
       "t": "Flip the top",
       "fb": "Only a division of single fractions is flipped.",
       "ok": false,
       "y": "Flipping works when the top and the bottom are each a single fraction."
      },
      {
       "t": "Multiply the top and bottom by $3x$",
       "fb": "$3x$ clears all the small denominators.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Look for one thing that clears both small denominators at once."
      },
      {
       "w": "$\\dfrac{x^2 + 6x}{3x + 15}$",
       "r": "Multiply the top and the bottom by $3x$.",
       "rules": [
        [
         "Cancelling a common factor",
         "$\\dfrac{ac}{bc} = \\dfrac ab$ when $c \\ne 0$",
         "read backwards: multiplying both parts by $3x$ keeps the value"
        ]
       ],
       "y": "$\\dfrac cc = 1$, and multiplying by $1$ changes nothing. Only factors can cancel, never terms."
      },
      {
       "k": "Compare the two at $x = 3$: the original is $3 \\div \\dfrac83$, and the new fraction is $\\dfrac{27}{24}$. Each is $\\dfrac98$."
      }
     ],
     "marks": 1
    },
    {
     "id": "t3-p9-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "Which values are excluded from $\\dfrac{1}{1 + \\frac{1}{x}}$?",
     "opts": [
      {
       "t": "$0$ only",
       "fb": "$x = -1$ makes the bottom zero.",
       "ok": false,
       "y": "$x = -1$ makes $1 + \\dfrac1x$ equal to $0$, so it is excluded too."
      },
      {
       "t": "$0$ and $-1$",
       "fb": "$\\tfrac1x$ needs $x \\ne 0$ and the whole denominator needs $x \\ne -1$.",
       "ok": true
      },
      {
       "t": "None",
       "fb": "Both values break it.",
       "ok": false,
       "y": "Both values break the expression, one in the small fraction and one in the big one."
      },
      {
       "t": "$-1$ only",
       "fb": "$x = 0$ is undefined.",
       "ok": false,
       "y": "$x = 0$ makes $\\dfrac1x$ undefined."
      }
     ],
     "sol": [
      {
       "p": "There are two denominators: the small one and the big one. Check each."
      },
      {
       "w": "$1 + \\dfrac1x = 0$ when $x = -1$",
       "r": "The small fraction rules out $0$. Now set the big denominator to zero.",
       "rules": [
        [
         "Excluded values",
         "a denominator can never be $0$",
         ""
        ]
       ],
       "y": "Division by $0$ has no value, because no number times $0$ gives back a number such as $5$."
      },
      {
       "k": "At $x = -1$: the bottom is $1 - 1 = 0$."
      }
     ],
     "marks": 1
    },
    {
     "id": "t3-p9-m3",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "Simplify $\\dfrac{\\frac{a}{b}}{\\frac{c}{d}}$.",
     "opts": [
      {
       "t": "$\\dfrac{ac}{bd}$",
       "fb": "That is multiplication.",
       "ok": false,
       "y": "That multiplies the two fractions instead of dividing."
      },
      {
       "t": "$\\dfrac{ad}{bc}$",
       "fb": "Multiply by the reciprocal.",
       "ok": true
      },
      {
       "t": "$\\dfrac{a + d}{b + c}$",
       "fb": "Addition is not involved.",
       "ok": false,
       "y": "A fraction over a fraction is a division, so nothing is added."
      },
      {
       "t": "$\\dfrac{bc}{ad}$",
       "fb": "This is upside down.",
       "ok": false,
       "y": "Flipped the wrong one. The bottom fraction is the one turned over."
      }
     ],
     "sol": [
      {
       "p": "The big fraction bar means \"divided by\"."
      },
      {
       "w": "$\\dfrac ab \\cdot \\dfrac dc = \\dfrac{ad}{bc}$",
       "r": "Multiply the top fraction by the reciprocal of the bottom one.",
       "rules": [
        [
         "Dividing fractions",
         "$\\dfrac ab \\div \\dfrac cd = \\dfrac ab \\cdot \\dfrac dc$",
         ""
        ]
       ],
       "y": "Dividing by $\\dfrac cd$ asks how many of them fit, which is the same as multiplying by $\\dfrac dc$."
      },
      {
       "k": "With numbers, $\\dfrac{1/2}{1/4} = 2$, and $\\dfrac{1 \\cdot 4}{2 \\cdot 1} = 2$."
      }
     ],
     "marks": 1
    },
    {
     "id": "t3-p9-f1",
     "type": "frq",
     "level": "Basic",
     "title": "One variable",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 5,
       "text": "Simplify $\\dfrac{\\frac{x}{4} - 1}{1 - \\frac{4}{x}}$.",
       "sol": [
        {
         "p": "The small denominators are $4$ and $x$, so $4x$ clears both at once."
        },
        {
         "w": "Multiply top and bottom by $4x$",
         "r": "Use the LCD of the small fractions.",
         "m": "M1"
        },
        {
         "w": "$\\dfrac{x^2 - 4x}{4x - 16}$",
         "r": "Distribute the $4x$.",
         "m": "M1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "$a = 4x$"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "w": "$\\dfrac{x(x - 4)}{4(x - 4)}$",
         "r": "Factor the top and the bottom.",
         "m": "A1"
        },
        {
         "w": "$\\dfrac{x}{4}$",
         "r": "Cancel $x - 4$.",
         "m": "A1",
         "rules": [
          [
           "Cancelling a common factor",
           "$\\dfrac{ac}{bc} = \\dfrac ab$ when $c \\ne 0$",
           "$c = x - 4$"
          ]
         ],
         "y": "$\\dfrac cc = 1$, and multiplying by $1$ changes nothing. Only factors can cancel, never terms."
        },
        {
         "w": "$x \\ne 0, 4$",
         "r": "Exclude where a small or big denominator is zero.",
         "m": "A1"
        },
        {
         "k": "A value such as $x = 8$ turns the original into $1 \\div \\dfrac12 = 2$, matching $\\dfrac84$."
        }
       ],
       "ans": "$\\dfrac x4$, $x \\ne 0, 4$"
      }
     ],
     "marks": 5
    },
    {
     "id": "t3-p9-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Two terms",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 5,
       "text": "Simplify $\\dfrac{\\frac{x}{3} + 2}{3 + \\frac{9}{x}}$.",
       "sol": [
        {
         "p": "Clear the denominators $3$ and $x$ together, then factor what appears."
        },
        {
         "w": "Multiply top and bottom by $3x$",
         "r": "Use the LCD of the small fractions.",
         "m": "M1"
        },
        {
         "w": "$\\dfrac{x^2 + 6x}{9x + 27}$",
         "r": "Distribute the $3x$.",
         "m": "M1A1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "$a = 3x$"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "w": "$\\dfrac{x(x + 6)}{9(x + 3)}$",
         "r": "Factor the top and the bottom.",
         "m": "A1"
        },
        {
         "w": "$x \\ne 0, -3$",
         "r": "Keep the original restrictions.",
         "m": "A1",
         "rules": [
          [
           "Excluded values",
           "a denominator can never be $0$",
           ""
          ]
         ],
         "y": "Division by $0$ has no value, because no number times $0$ gives back a number such as $5$."
        },
        {
         "k": "At the allowed value $x = 3$, the original and the simplified fraction both equal one half."
        }
       ],
       "ans": "$\\dfrac{x(x+6)}{9(x+3)}$, $x \\ne 0, -3$"
      }
     ],
     "marks": 5
    },
    {
     "id": "t3-p9-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Fractions in both",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 5,
       "text": "Simplify $\\dfrac{\\frac{1}{x} - \\frac{1}{3}}{\\frac{1}{x^2} - \\frac19}$.",
       "sol": [
        {
         "p": "The small denominators are $x$, $3$, $x^2$ and $9$. Their LCD is $9x^2$."
        },
        {
         "w": "Multiply top and bottom by $9x^2$",
         "r": "Use the LCD of all the small fractions.",
         "m": "M1"
        },
        {
         "w": "$\\dfrac{9x - 3x^2}{9 - x^2}$",
         "r": "Distribute.",
         "m": "M1A1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "$a = 9x^2$"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "w": "$\\dfrac{3x(3 - x)}{(3 - x)(3 + x)}$",
         "r": "Factor the top and the bottom.",
         "m": "A1",
         "rules": [
          [
           "Difference of squares",
           "$(a + b)(a - b) = a^2 - b^2$",
           "$9 - x^2 = (3 - x)(3 + x)$"
          ]
         ],
         "y": "Multiplying out gives $a^2 - ab + ab - b^2$, and the two middle terms cancel."
        },
        {
         "w": "$\\dfrac{3x}{x + 3}$, $x \\ne 0, \\pm3$",
         "r": "Cancel $3 - x$.",
         "m": "A1",
         "rules": [
          [
           "Cancelling a common factor",
           "$\\dfrac{ac}{bc} = \\dfrac ab$ when $c \\ne 0$",
           "$c = 3 - x$"
          ]
         ],
         "y": "$\\dfrac cc = 1$, and multiplying by $1$ changes nothing. Only factors can cancel, never terms."
        },
        {
         "k": "At $x = 1$: $\\dfrac{2/3}{8/9} = \\dfrac34$, and $\\dfrac{3}{4}$ matches."
        }
       ],
       "ans": "$\\dfrac{3x}{x+3}$, $x \\ne 0, \\pm3$"
      }
     ],
     "marks": 5
    },
    {
     "id": "t3-p9-f4",
     "type": "frq",
     "level": "Advanced",
     "title": "Binomials inside",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 5,
       "text": "Simplify $\\dfrac{\\dfrac{1}{x - 2} + \\dfrac{1}{x + 2}}{\\dfrac{x}{x - 2}}$, and state the restrictions.",
       "sol": [
        {
         "p": "The small denominators are $x - 2$ and $x + 2$. One multiplication by both of them clears every small fraction at once."
        },
        {
         "w": "Multiply the top and the bottom by $(x - 2)(x + 2)$",
         "r": "Use the LCD of all the small fractions.",
         "m": "M1",
         "rules": [
          [
           "Least common denominator",
           "multiply every term by the smallest number that all the denominators divide into",
           "$(x - 2)(x + 2)$"
          ]
         ],
         "y": "Each denominator divides into that number, so every fraction turns into a whole amount."
        },
        {
         "w": "Top: $(x + 2) + (x - 2) = 2x$",
         "r": "Multiply each small fraction on top and cancel.",
         "m": "A1",
         "rules": [
          [
           "Cancelling a common factor",
           "$\\dfrac{ac}{bc} = \\dfrac ab$ when $c \\ne 0$",
           ""
          ]
         ],
         "y": "$\\dfrac cc = 1$, and multiplying by $1$ changes nothing. Only factors can cancel, never terms."
        },
        {
         "w": "Bottom: $x(x + 2)$",
         "r": "Do the same below. Only $x - 2$ cancels.",
         "m": "A1"
        },
        {
         "w": "$\\dfrac{2x}{x(x + 2)} = \\dfrac{2}{x + 2}$",
         "r": "Put the two results together and cancel $x$.",
         "m": "A1",
         "rules": [
          [
           "Cancelling a common factor",
           "$\\dfrac{ac}{bc} = \\dfrac ab$ when $c \\ne 0$",
           "$c = x$"
          ]
         ],
         "y": "$\\dfrac cc = 1$, and multiplying by $1$ changes nothing. Only factors can cancel, never terms."
        },
        {
         "w": "$x \\ne 0, 2, -2$",
         "r": "Check the small denominators, and the big one, which is zero at $x = 0$.",
         "m": "A1",
         "rules": [
          [
           "Excluded values",
           "a denominator can never be $0$",
           ""
          ]
         ],
         "y": "Division by $0$ has no value, because no number times $0$ gives back a number such as $5$."
        },
        {
         "k": "At $x = 4$ the top is $\\dfrac12 + \\dfrac16 = \\dfrac23$ and the bottom is $2$, which makes $\\dfrac13$. The answer gives $\\dfrac26$."
        }
       ],
       "ans": "$\\dfrac{2}{x + 2}$, $x \\ne 0, \\pm2$"
      }
     ],
     "marks": 5
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 10,
   "title": "Solving rational equations",
   "skills": "3.10",
   "topic": "Equations",
   "uses": [
    8
   ],
   "goal": "Cross multiply or multiply by the LCD, then reject extraneous answers.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "t3-p10-m1",
     "type": "mcq",
     "kind": "First step",
     "stem": "To solve $\\dfrac{x + 5}{x} = \\dfrac{x - 1}{x - 4}$, what do you do?",
     "opts": [
      {
       "t": "Cancel the $x$",
       "fb": "$x$ is not a factor on both sides.",
       "ok": false,
       "y": "$x$ is a term in $x + 5$, so it cannot cancel."
      },
      {
       "t": "Add the numerators",
       "fb": "That loses the denominators.",
       "ok": false,
       "y": "Adding the numerators leaves out what each was divided by."
      },
      {
       "t": "Set the numerators equal",
       "fb": "Denominators differ.",
       "ok": false,
       "y": "Numerators are equal only when the denominators are the same."
      },
      {
       "t": "Cross multiply",
       "fb": "$(x + 5)(x - 4) = x(x - 1)$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "The equation is one fraction equal to another."
      },
      {
       "w": "$(x + 5)(x - 4) = x(x - 1)$",
       "r": "Multiply each top by the other bottom.",
       "rules": [
        [
         "Cross multiplication",
         "if $\\dfrac ab = \\dfrac cd$, then $ad = bc$",
         "$a = x + 5$, $b = x$, $c = x - 1$, $d = x - 4$"
        ]
       ],
       "y": "Multiply both sides by $bd$ and each denominator cancels."
      },
      {
       "k": "Expanding gives $x^2 + x - 20 = x^2 - x$, so $x = 10$, and $\\dfrac{15}{10} = \\dfrac96$."
      }
     ],
     "marks": 1
    },
    {
     "id": "t3-p10-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "An equation with denominator $x - 3$ gives $x = 3$. What is the conclusion?",
     "opts": [
      {
       "t": "The equation has all values",
       "fb": "The equation may have none.",
       "ok": false,
       "y": "One rejected value does not make every number a solution."
      },
      {
       "t": "Replace it with $-3$",
       "fb": "There is no rule for that.",
       "ok": false,
       "y": "Changing the sign gives a different number, with no reason behind it."
      },
      {
       "t": "Reject it",
       "fb": "It makes a denominator zero.",
       "ok": true
      },
      {
       "t": "Keep it",
       "fb": "It is not a valid value.",
       "ok": false,
       "y": "It makes a denominator zero, so it cannot be kept."
      }
     ],
     "sol": [
      {
       "p": "A solution has to be a value the original equation can actually use."
      },
      {
       "f": "[[plot -2 8 -5 5 | grid | rat 1,3,0]]",
       "c": "An expression with x − 3 in a denominator has no value at x = 3."
      },
      {
       "w": "Reject it, because $x - 3$ would be $0$",
       "r": "Test the value in the original denominator.",
       "rules": [
        [
         "Excluded values",
         "a denominator can never be $0$",
         ""
        ]
       ],
       "y": "Division by $0$ has no value, because no number times $0$ gives back a number such as $5$."
      },
      {
       "k": "At $x = 3$ the equation contains $\\dfrac{1}{0}$, so neither side has a value."
      }
     ],
     "marks": 1
    },
    {
     "id": "t3-p10-m3",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Multiplying by the LCD is used to",
     "opts": [
      {
       "t": "make the equation quadratic",
       "fb": "That only happens sometimes.",
       "ok": false,
       "y": "The degree of the new equation depends on the problem."
      },
      {
       "t": "avoid checking",
       "fb": "Checking is still needed.",
       "ok": false,
       "y": "Clearing can create an answer that the original cannot use, so checking is still needed."
      },
      {
       "t": "clear every denominator",
       "fb": "Then solve the new equation.",
       "ok": true
      },
      {
       "t": "find the domain",
       "fb": "The domain comes from the denominators.",
       "ok": false,
       "y": "Domain comes from the denominators, which you must note before clearing them."
      }
     ],
     "sol": [
      {
       "p": "Ask what the LCD does to each fraction."
      },
      {
       "w": "LCD $\\times$ each term",
       "r": "Multiply every term, so that each denominator cancels.",
       "rules": [
        [
         "Cancelling a common factor",
         "$\\dfrac{ac}{bc} = \\dfrac ab$ when $c \\ne 0$",
         ""
        ]
       ],
       "y": "$\\dfrac cc = 1$, and multiplying by $1$ changes nothing. Only factors can cancel, never terms."
      },
      {
       "k": "$\\dfrac x2 + \\dfrac x3 = 5$ becomes $3x + 2x = 30$, with no fractions left."
      }
     ],
     "marks": 1
    },
    {
     "id": "t3-p10-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Cross multiply",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 5,
       "text": "Solve $\\dfrac{x + 4}{x} = \\dfrac{x - 2}{x - 5}$.",
       "sol": [
        {
         "p": "One fraction equals one fraction, so cross multiply. Note the excluded values first."
        },
        {
         "w": "Restrictions $x \\ne 0, 5$",
         "r": "Read the values that make a denominator zero.",
         "m": "A1"
        },
        {
         "w": "$(x + 4)(x - 5) = x(x - 2)$",
         "r": "Multiply each top by the other bottom.",
         "m": "M1",
         "rules": [
          [
           "Cross multiplication",
           "if $\\dfrac ab = \\dfrac cd$, then $ad = bc$",
           ""
          ]
         ],
         "y": "Multiply both sides by $bd$ and each denominator cancels."
        },
        {
         "w": "$x^2 - x - 20 = x^2 - 2x$",
         "r": "Expand each side.",
         "m": "M1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           ""
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "w": "$x = 20$",
         "r": "Take $x^2$ from both sides, then add $2x$ and $20$.",
         "m": "A1"
        },
        {
         "w": "Check: $\\dfrac{24}{20} = \\dfrac{18}{15}$",
         "r": "Substitute into both sides, which equal $\\dfrac65$.",
         "m": "A1"
        },
        {
         "f": "[[plot -4 30 -4 6 | rat 4,0,1 | rat 3,5,1 | pt 20,1.2 n x = 20]]",
         "c": "The two curves cross at x = 20."
        },
        {
         "k": "$20$ is not $0$ or $5$, so it is allowed."
        }
       ],
       "ans": "$x = 20$"
      }
     ],
     "marks": 5
    },
    {
     "id": "t3-p10-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Number denominators",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "Solve $\\dfrac{3x + 1}{5} - \\dfrac{x - 4}{2} = 3$.",
       "sol": [
        {
         "p": "The denominators are numbers, so multiply every term by their LCD, $10$."
        },
        {
         "w": "Multiply every term by $10$",
         "r": "Use the LCD of $5$ and $2$.",
         "m": "M1"
        },
        {
         "w": "$2(3x + 1) - 5(x - 4) = 30$",
         "r": "Cancel each denominator. The minus stays with the whole second top.",
         "m": "M1",
         "rules": [
          [
           "Cancelling a common factor",
           "$\\dfrac{ac}{bc} = \\dfrac ab$ when $c \\ne 0$",
           ""
          ]
         ],
         "y": "$\\dfrac cc = 1$, and multiplying by $1$ changes nothing. Only factors can cancel, never terms."
        },
        {
         "w": "$x + 22 = 30$",
         "r": "Expand and combine like terms.",
         "m": "A1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "$a = -5$ on the second bracket"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "w": "$x = 8$",
         "r": "Subtract $22$.",
         "m": "A1"
        },
        {
         "k": "In the first equation, $x = 8$ makes the fractions $\\dfrac{25}{5}$ and $\\dfrac{4}{2}$, and their difference is $3$."
        }
       ],
       "ans": "$x = 8$"
      }
     ],
     "marks": 4
    },
    {
     "id": "t3-p10-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Extraneous",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 5,
       "text": "Solve $\\dfrac{x}{x - 2} + \\dfrac{1}{x} = \\dfrac{4}{x^2 - 2x}$.",
       "sol": [
        {
         "p": "Factor $x^2 - 2x$ first: it shows the LCD and the excluded values together."
        },
        {
         "w": "Restrictions $x \\ne 0, 2$",
         "r": "Factor $x^2 - 2x = x(x - 2)$.",
         "m": "A1",
         "rules": [
          [
           "Excluded values",
           "a denominator can never be $0$",
           ""
          ]
         ],
         "y": "Division by $0$ has no value, because no number times $0$ gives back a number such as $5$."
        },
        {
         "w": "$x^2 + (x - 2) = 4$",
         "r": "Multiply every term by $x(x - 2)$.",
         "m": "M1",
         "rules": [
          [
           "Cancelling a common factor",
           "$\\dfrac{ac}{bc} = \\dfrac ab$ when $c \\ne 0$",
           ""
          ]
         ],
         "y": "$\\dfrac cc = 1$, and multiplying by $1$ changes nothing. Only factors can cancel, never terms."
        },
        {
         "w": "$x^2 + x - 6 = 0$",
         "r": "Move every term to one side.",
         "m": "A1"
        },
        {
         "w": "$(x + 3)(x - 2) = 0$",
         "r": "Factor the quadratic.",
         "m": "M1",
         "rules": [
          [
           "Factoring a trinomial",
           "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
           "$p = 3$, $q = -2$"
          ],
          [
           "Zero product property",
           "if $pq = 0$, then $p = 0$ or $q = 0$",
           ""
          ]
         ],
         "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end.\nTwo numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
        },
        {
         "w": "$x = -3$ only, since $x = 2$ is excluded",
         "r": "Reject the value that the restrictions ruled out.",
         "m": "R1"
        },
        {
         "k": "Put $-3$ back into the equation: the left side is $\\dfrac35 - \\dfrac13 = \\dfrac{4}{15}$, matching the right."
        }
       ],
       "ans": "$x = -3$"
      }
     ],
     "marks": 5
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 11,
   "title": "Inverse of a rational function",
   "skills": "3.11",
   "topic": "Inverses",
   "uses": [
    10
   ],
   "goal": "Swap x and y, clear the denominator and solve for y.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "t3-p11-m1",
     "type": "mcq",
     "kind": "First step",
     "stem": "To find the inverse of $y = \\dfrac{2}{x - 1}$, you first swap $x$ and $y$. Which equation do you get?",
     "opts": [
      {
       "t": "$x = \\dfrac{y - 1}{2}$",
       "fb": "The fraction was inverted.",
       "ok": false,
       "y": "The fraction was turned over. Swapping does not invert anything."
      },
      {
       "t": "$x = \\dfrac{2}{x - 1}$",
       "fb": "$y$ was not swapped.",
       "ok": false,
       "y": "Only $x$ and $y$ trade places. Here $y$ was left in place of $x$."
      },
      {
       "t": "$y = \\dfrac{2}{y - 1}$",
       "fb": "$x$ was not swapped.",
       "ok": false,
       "y": "$x$ was not swapped, so $y$ appears on both sides."
      },
      {
       "t": "$x = \\dfrac{2}{y - 1}$",
       "fb": "Every $x$ and $y$ changes places.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "An inverse runs the function backwards, so $x$ and $y$ trade places."
      },
      {
       "w": "$x = \\dfrac{2}{y - 1}$",
       "r": "Swap every $x$ and $y$.",
       "rules": [
        [
         "Inverse points",
         "$(a, b)$ on $f$ means $(b, a)$ on $f^{-1}$",
         ""
        ]
       ],
       "y": "The inverse runs the function backwards, so what went in now comes out."
      },
      {
       "k": "$(3, 1)$ is on $y = \\dfrac{2}{x - 1}$, and $(1, 3)$ satisfies the swapped equation."
      }
     ],
     "marks": 1
    },
    {
     "id": "t3-p11-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "What is the inverse of $y = \\dfrac1x$?",
     "opts": [
      {
       "t": "$y = x$",
       "fb": "That is the identity.",
       "ok": false,
       "y": "$y = x$ is the mirror line, not the inverse of $\\dfrac1x$."
      },
      {
       "t": "$y = -\\dfrac1x$",
       "fb": "The sign does not change.",
       "ok": false,
       "y": "No sign changes when $x$ and $y$ are swapped."
      },
      {
       "t": "$y = x^2$",
       "fb": "This is unrelated.",
       "ok": false,
       "y": "Squaring has nothing to do with this function."
      },
      {
       "t": "$y = \\dfrac1x$",
       "fb": "The function is its own inverse.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Swap and solve, and compare with what you started with."
      },
      {
       "f": "[[plot -5 5 -4 4 | grid | rat 1,0,0 | dash 1,0]]",
       "c": "The graph of y = 1/x is its own reflection in the dashed line y = x."
      },
      {
       "w": "$x = \\dfrac1y$, so $y = \\dfrac1x$",
       "r": "Swap $x$ and $y$, then solve for $y$.",
       "rules": [
        [
         "Inverse points",
         "$(a, b)$ on $f$ means $(b, a)$ on $f^{-1}$",
         ""
        ]
       ],
       "y": "The inverse runs the function backwards, so what went in now comes out."
      },
      {
       "k": "$\\dfrac{1}{1/4} = 4$: applying it twice returns the start."
      }
     ],
     "marks": 1
    },
    {
     "id": "t3-p11-m3",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "If $f$ has vertical asymptote $x = 3$, its inverse has",
     "opts": [
      {
       "t": "horizontal asymptote $y = 3$",
       "fb": "The roles of $x$ and $y$ swap.",
       "ok": true
      },
      {
       "t": "horizontal asymptote $y = -3$",
       "fb": "The sign does not change.",
       "ok": false,
       "y": "Reflection in $y = x$ keeps the number $3$ and does not change its sign."
      },
      {
       "t": "no asymptote",
       "fb": "The asymptotes reflect in $y = x$.",
       "ok": false,
       "y": "The asymptote reflects along with the graph, so it does not disappear."
      },
      {
       "t": "vertical asymptote $x = 3$",
       "fb": "Coordinates swap.",
       "ok": false,
       "y": "The roles of $x$ and $y$ swap, so a vertical line does not stay vertical."
      }
     ],
     "sol": [
      {
       "p": "The inverse's graph is a reflection in $y = x$. Reflect the line too."
      },
      {
       "f": "[[plot -3 9 -3 9 | grid | fn 2/(x-3)+1 ; 3.2 9 | fd 2/(x-1)+3 ; 1.2 9 | va 3 | ha 3]]",
       "c": "An example. The vertical asymptote x = 3 becomes the horizontal asymptote y = 3."
      },
      {
       "w": "Horizontal asymptote $y = 3$",
       "r": "Reflect $x = 3$ in the line $y = x$.",
       "rules": [
        [
         "Inverse points",
         "$(a, b)$ on $f$ means $(b, a)$ on $f^{-1}$",
         ""
        ]
       ],
       "y": "The inverse runs the function backwards, so what went in now comes out."
      },
      {
       "k": "In the example, the dashed curve levels off at height $3$."
      }
     ],
     "marks": 1
    },
    {
     "id": "t3-p11-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Shifted reciprocal",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find the inverse of $f(x) = \\dfrac{3}{x} + 2$.",
       "sol": [
        {
         "p": "Swap $x$ and $y$, then undo the operations to get $y$ alone."
        },
        {
         "w": "$x = \\dfrac3y + 2$",
         "r": "Swap $x$ and $y$.",
         "m": "M1",
         "rules": [
          [
           "Inverse points",
           "$(a, b)$ on $f$ means $(b, a)$ on $f^{-1}$",
           ""
          ]
         ],
         "y": "The inverse runs the function backwards, so what went in now comes out."
        },
        {
         "w": "$x - 2 = \\dfrac3y$",
         "r": "Subtract $2$.",
         "m": "M1"
        },
        {
         "w": "$f^{-1}(x) = \\dfrac{3}{x - 2}$",
         "r": "Multiply by $y$ and divide by $x - 2$.",
         "m": "A1",
         "rules": [
          [
           "Cross multiplication",
           "if $\\dfrac ab = \\dfrac cd$, then $ad = bc$",
           "$\\dfrac{x - 2}{1} = \\dfrac{3}{y}$"
          ]
         ],
         "y": "Multiply both sides by $bd$ and each denominator cancels."
        },
        {
         "f": "[[plot -6 9 -6 9 | grid | rat 3,0,2 | fd 3/(x-2) ; -6 1.6 | fd 3/(x-2) ; 2.3 9]]",
         "c": "The solid graph is f and the dashed graph is its inverse."
        },
        {
         "k": "Follow one number there and back: $f$ sends $1$ to $5$, and the inverse sends $5$ to $1$."
        }
       ],
       "ans": "$f^{-1}(x) = \\dfrac{3}{x-2}$"
      }
     ],
     "marks": 3
    },
    {
     "id": "t3-p11-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Linear over linear",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "Find the inverse of $g(x) = \\dfrac{x + 1}{x - 2}$.",
       "sol": [
        {
         "p": "$y$ will appear twice, so clear the fraction, then gather every $y$ on one side."
        },
        {
         "w": "$x = \\dfrac{y + 1}{y - 2}$",
         "r": "Swap $x$ and $y$.",
         "m": "M1",
         "rules": [
          [
           "Inverse points",
           "$(a, b)$ on $f$ means $(b, a)$ on $f^{-1}$",
           ""
          ]
         ],
         "y": "The inverse runs the function backwards, so what went in now comes out."
        },
        {
         "w": "$x(y - 2) = y + 1$",
         "r": "Multiply both sides by $y - 2$.",
         "m": "M1"
        },
        {
         "w": "$xy - y = 2x + 1$",
         "r": "Expand, then collect the $y$ terms on one side.",
         "m": "A1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "$a = x$"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "w": "$g^{-1}(x) = \\dfrac{2x + 1}{x - 1}$",
         "r": "Factor out $y$ and divide by $x - 1$.",
         "m": "A1"
        },
        {
         "f": "[[plot -6 9 -6 9 | grid | rat 3,2,1 | fd 3/(x-1)+2 ; -6 0.6 | fd 3/(x-1)+2 ; 1.4 9]]",
         "c": "The solid graph is g and the dashed graph is its inverse."
        },
        {
         "k": "The inverse should undo $g$. Since $g(3) = 4$, it must send $4$ back to $3$, and $\\dfrac93$ does."
        }
       ],
       "ans": "$g^{-1}(x) = \\dfrac{2x+1}{x-1}$"
      }
     ],
     "marks": 4
    },
    {
     "id": "t3-p11-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Domain and range",
     "stem": "$h(x) = \\dfrac{2x - 1}{x + 3}$",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "Find $h^{-1}(x)$.",
       "sol": [
        {
         "p": "Swap, multiply up, and collect $y$, because it appears in two places."
        },
        {
         "w": "$x(y + 3) = 2y - 1$",
         "r": "Swap $x$ and $y$, then multiply by the denominator.",
         "m": "M1",
         "rules": [
          [
           "Inverse points",
           "$(a, b)$ on $f$ means $(b, a)$ on $f^{-1}$",
           ""
          ]
         ],
         "y": "The inverse runs the function backwards, so what went in now comes out."
        },
        {
         "w": "$xy - 2y = -1 - 3x$",
         "r": "Expand and collect the $y$ terms.",
         "m": "M1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           ""
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "w": "$y(x - 2) = -(3x + 1)$",
         "r": "Take out $y$ on the left and $-1$ on the right.",
         "m": "A1"
        },
        {
         "w": "$h^{-1}(x) = \\dfrac{-3x - 1}{x - 2}$",
         "r": "Divide both sides by $x - 2$.",
         "m": "A1"
        },
        {
         "k": "Round trip: $h$ takes $1$ to $\\dfrac14$, and the answer brings $\\dfrac14$ back to $1$."
        }
       ],
       "ans": "$h^{-1}(x) = \\dfrac{3x+1}{2-x}$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "State the domain and range of $h^{-1}$.",
       "sol": [
        {
         "p": "The inverse swaps inputs and outputs, so its domain is the range of $h$."
        },
        {
         "w": "Domain $x \\ne 2$",
         "r": "$h$ has horizontal asymptote $y = 2$, so it never outputs $2$.",
         "m": "A1",
         "rules": [
          [
           "Leading coefficients",
           "$y = \\dfrac{ax + b}{cx + d}$ has horizontal asymptote $y = \\dfrac ac$",
           "$a = 2$, $c = 1$"
          ]
         ],
         "y": "For very large $x$ the constants hardly matter, so the fraction is close to $\\dfrac{ax}{cx}$."
        },
        {
         "w": "Range $y \\ne -3$",
         "r": "$h$ has vertical asymptote $x = -3$, so it never inputs $-3$.",
         "m": "A1"
        },
        {
         "f": "[[plot -9 12 -13 7 | grid | rat -7,2,-3 | tag 2,5 e x = 2 | tag 8,-3 n y = −3]]",
         "c": "The graph of the inverse of h."
        },
        {
         "k": "The denominator of $h^{-1}(x) = \\dfrac{3x + 1}{2 - x}$ is zero at $x = 2$."
        }
       ],
       "ans": "$x \\ne 2$; $y \\ne -3$"
      }
     ],
     "marks": 6
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 12,
   "title": "Rational models in context",
   "skills": "3.12",
   "topic": "Modeling",
   "uses": [
    3,
    5,
    10
   ],
   "goal": "Use a rational model, and say what its domain, range and asymptotes mean.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "t3-p12-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "The average cost in dollars of one T-shirt, when $n$ shirts are printed, is $C(n) = \\dfrac{450 + 3n}{n}$. What does the horizontal asymptote $y = 3$ mean?",
     "opts": [
      {
       "t": "The average cost gets close to $\\$3$ but stays above it",
       "fb": "The set-up cost is shared by more and more shirts.",
       "ok": true
      },
      {
       "t": "The average cost can never be more than $\\$3$",
       "fb": "The curve is above the line.",
       "ok": false,
       "y": "The average cost is always above $3$, not below it."
      },
      {
       "t": "The total cost is at most $\\$3$",
       "fb": "$C$ is the cost of one shirt.",
       "ok": false,
       "y": "$C(n)$ is an average for each shirt. The total $450 + 3n$ keeps growing."
      },
      {
       "t": "The first shirt costs $\\$3$",
       "fb": "Try $n = 1$.",
       "ok": false,
       "y": "One shirt costs $C(1) = 453$ dollars, because it carries the whole set-up cost."
      }
     ],
     "sol": [
      {
       "p": "An asymptote of this kind describes what happens as $n$ gets very large."
      },
      {
       "w": "$C(n) = 3 + \\dfrac{450}{n}$",
       "r": "Split the fraction.",
       "rules": [
        [
         "Splitting a fraction",
         "$\\dfrac{p + q}{r} = \\dfrac pr + \\dfrac qr$",
         ""
        ]
       ],
       "y": "Dividing a sum by a number divides each part of the sum by it."
      },
      {
       "f": "[[plot -5 105 -2 24 | fn (450+3*x)/x ; 20 105 | ha 3 | step 20 5 | xl shirts n | yl cost (dollars)]]",
       "c": "The curve gets closer to $y = 3$ but stays above it."
      },
      {
       "w": "As $n$ grows, $\\dfrac{450}{n}$ shrinks towards $0$",
       "r": "See what is left when $n$ is large."
      },
      {
       "k": "$C(450) = 4$ and $C(4500) = 3.1$, coming down towards $3$."
      }
     ],
     "marks": 1
    },
    {
     "id": "t3-p12-m2",
     "type": "mcq",
     "kind": "First step",
     "stem": "A drink put in a fridge has temperature $T(t) = 4 + \\dfrac{144}{t + 8}$ degrees Celsius after $t$ minutes. What is the domain of $T$ in this context?",
     "opts": [
      {
       "t": "$t > 4$",
       "fb": "$4$ belongs to the temperature.",
       "ok": false,
       "y": "$4$ is the level the temperature approaches. It says nothing about time."
      },
      {
       "t": "$t \\ne -8$",
       "fb": "That is the domain of the formula.",
       "ok": false,
       "y": "The formula allows negative $t$, but the story starts at $t = 0$."
      },
      {
       "t": "$t \\ge 0$",
       "fb": "Time is counted from when the drink goes in.",
       "ok": true
      },
      {
       "t": "All real $t$",
       "fb": "Think about $t = -8$.",
       "ok": false,
       "y": "The formula has no value at $-8$, and negative times are before the drink went in."
      }
     ],
     "sol": [
      {
       "p": "\"In this context\" asks which inputs the story allows, not only which the formula allows."
      },
      {
       "f": "[[plot -2 42 -2 26 | fn 4+144/(x+8) ; 0 42 | pt 0,22 ne start | step 10 5 | xl time t (min) | yl T (°C)]]",
       "c": "The graph starts when the drink goes in, at $t = 0$."
      },
      {
       "w": "$t \\ge 0$",
       "r": "Start time when the drink goes into the fridge.",
       "rules": [
        [
         "Domain and range",
         "domain: all the inputs ($x$-values); range: all the outputs ($y$-values)",
         "domain: the times that happen"
        ]
       ],
       "y": "The domain is read along the horizontal axis and the range along the vertical one."
      },
      {
       "k": "$t = 0$ gives $T = 4 + 18 = 22$, a sensible room temperature."
      }
     ],
     "marks": 1
    },
    {
     "id": "t3-p12-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "For $T(t) = 4 + \\dfrac{144}{t + 8}$ with $t \\ge 0$, what is the range?",
     "opts": [
      {
       "t": "$0 \\le T \\le 22$",
       "fb": "The temperature does not reach $0$.",
       "ok": false,
       "y": "The fraction is positive, so $T$ stays above $4$."
      },
      {
       "t": "$4 < T \\le 22$",
       "fb": "It starts at $22$ and falls towards $4$.",
       "ok": true
      },
      {
       "t": "$T > 4$",
       "fb": "There is also a highest value.",
       "ok": false,
       "y": "The highest temperature is $T(0) = 22$."
      },
      {
       "t": "$T \\ne 4$",
       "fb": "That ignores the start.",
       "ok": false,
       "y": "That is the range of the formula with every $t$. With $t \\ge 0$ the temperature never passes $22$."
      }
     ],
     "sol": [
      {
       "p": "Find where the temperature starts, then what it approaches as time goes on."
      },
      {
       "w": "$T(0) = 4 + \\dfrac{144}{8} = 22$",
       "r": "Find the highest value, at the start."
      },
      {
       "w": "$T \\to 4$ as $t \\to \\infty$",
       "r": "The fraction shrinks towards $0$.",
       "rules": [
        [
         "Reciprocal function",
         "$y = \\dfrac{a}{x - h} + k$ has asymptotes $x = h$ and $y = k$",
         "$a = 144$, $h = -8$, $k = 4$"
        ]
       ],
       "y": "At $x = h$ the denominator is $0$. Far from $h$ the fraction gets close to $0$, which leaves $k$."
      },
      {
       "w": "$4 < T \\le 22$",
       "r": "Include $22$, which happens, and leave out $4$, which does not."
      },
      {
       "f": "[[plot -2 42 -2 26 | fn 4+144/(x+8) ; 0 42 | pt 0,22 ne (0, 22) | ha 4 | step 10 5 | xl time t (min) | yl T (°C)]]",
       "c": "The heights go from $22$ down towards $4$, but never reach $4$."
      },
      {
       "k": "$T(136) = 4 + 1 = 5$, between the two ends."
      }
     ],
     "marks": 1
    },
    {
     "id": "t3-p12-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "The cost in thousands of dollars of removing $p$ percent of the waste from a lake is $K(p) = \\dfrac{40p}{100 - p}$. What does the asymptote $p = 100$ mean?",
     "opts": [
      {
       "t": "The cost never passes $\\$100\\,000$",
       "fb": "Try $p = 90$.",
       "ok": false,
       "y": "$K(90) = 360$, which is already $\\$360\\,000$."
      },
      {
       "t": "Removing all the waste costs $\\$100\\,000$",
       "fb": "There is no value at $p = 100$.",
       "ok": false,
       "y": "The formula has no value at $p = 100$, and $100$ is a percent, not a cost."
      },
      {
       "t": "No waste can be removed after $p = 50$",
       "fb": "Try $p = 80$.",
       "ok": false,
       "y": "The model gives a finite cost for every $p$ below $100$."
      },
      {
       "t": "The cost grows without limit as $p$ gets close to $100$",
       "fb": "Removing all the waste is out of reach.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "A vertical asymptote sits where the denominator is zero. Look at the values just before it."
      },
      {
       "f": "[[plot -5 115 -40 800 | fn 40*x/(100-x) ; 0 95.2 | vd 100 | step 25 200 | xl p | yl cost]]",
       "c": "Near $p = 100$ the curve rises without limit."
      },
      {
       "w": "$100 - p \\to 0$, so $K(p)$ grows without limit",
       "r": "Let $p$ get close to $100$.",
       "rules": [
        [
         "Excluded values",
         "a denominator can never be $0$",
         ""
        ]
       ],
       "y": "Division by $0$ has no value, because no number times $0$ gives back a number such as $5$."
      },
      {
       "k": "$K(90) = 360$ and $K(99) = 3960$, rising very fast."
      }
     ],
     "marks": 1
    },
    {
     "id": "t3-p12-f1",
     "type": "frq",
     "level": "Basic",
     "title": "A coach trip",
     "stem": "A coach costs $\\$540$ to hire, shared equally by $n$ students. Each student also pays a $\\$6$ entry ticket, so one student pays $C(n) = \\dfrac{540}{n} + 6$ dollars.",
     "parts": [
      {
       "label": "a",
       "marks": 1,
       "text": "Find the cost for one student when $30$ students go.",
       "sol": [
        {
         "p": "The number of students is given, so put it into the model."
        },
        {
         "w": "$C(30) = \\dfrac{540}{30} + 6 = 24$",
         "r": "Substitute $n = 30$.",
         "m": "A1"
        },
        {
         "k": "$30$ students paying $24$ dollars give $720$, which is $540 + 30 \\times 6$."
        }
       ],
       "ans": "$\\$24$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "How many students must go for each to pay $\\$21$?",
       "sol": [
        {
         "p": "This time the cost is known and $n$ is wanted, so solve the model for $n$."
        },
        {
         "w": "$\\dfrac{540}{n} = 15$",
         "r": "Set $C(n) = 21$ and subtract $6$.",
         "m": "M1"
        },
        {
         "w": "$n = 36$",
         "r": "Multiply by $n$ and divide by $15$.",
         "m": "A1",
         "rules": [
          [
           "Cross multiplication",
           "if $\\dfrac ab = \\dfrac cd$, then $ad = bc$",
           "$\\dfrac{540}{n} = \\dfrac{15}{1}$"
          ]
         ],
         "y": "Multiply both sides by $bd$ and each denominator cancels."
        },
        {
         "k": "Put $36$ back: each pays $15$ dollars for the coach and $6$ for entry, which makes $21$."
        }
       ],
       "ans": "$36$ students"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "State the horizontal asymptote and say what it means.",
       "sol": [
        {
         "p": "Ask what one student pays when a very large number of students share the coach."
        },
        {
         "w": "$y = 6$",
         "r": "As $n$ grows, $\\dfrac{540}{n}$ approaches $0$.",
         "m": "A1",
         "rules": [
          [
           "Reciprocal function",
           "$y = \\dfrac{a}{x - h} + k$ has asymptotes $x = h$ and $y = k$",
           "$a = 540$, $h = 0$, $k = 6$"
          ]
         ],
         "y": "At $x = h$ the denominator is $0$. Far from $h$ the fraction gets close to $0$, which leaves $k$."
        },
        {
         "w": "Each student always pays more than $\\$6$, the price of the ticket",
         "r": "Say it in terms of the trip.",
         "m": "R1"
        },
        {
         "f": "[[plot 0 100 0 60 | fn 540/x+6 ; 10 100 | ha 6 | pt 30,24 ne (30, 24) | pt 36,21 s (36, 21) | step 20 10 | xl students n | yl cost (dollars)]]",
         "c": "The curve levels off above 6."
        },
        {
         "k": "With $540$ students the cost is $1 + 6 = 7$ dollars, close to $6$ and above it."
        }
       ],
       "ans": "$y = 6$: the cost stays above $\\$6$"
      }
     ],
     "marks": 5
    },
    {
     "id": "t3-p12-f2",
     "type": "frq",
     "level": "On-level",
     "title": "A fish population",
     "stem": "The number of fish in a new pond $t$ months after it is stocked is modeled by $P(t) = \\dfrac{600t + 450}{t + 5}$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "How many fish were put in, and how many are there after $10$ months?",
       "sol": [
        {
         "p": "\"Put in\" is the value at $t = 0$."
        },
        {
         "w": "$P(0) = \\dfrac{450}{5} = 90$",
         "r": "Substitute $t = 0$.",
         "m": "A1"
        },
        {
         "w": "$P(10) = \\dfrac{6450}{15} = 430$",
         "r": "Substitute $t = 10$.",
         "m": "A1"
        },
        {
         "k": "$430$ is between the start, $90$, and the leading ratio, $600$."
        }
       ],
       "ans": "$90$ fish, then $430$ fish"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "When does the model give $500$ fish?",
       "sol": [
        {
         "p": "The population is known and the time is wanted, so clear the fraction and solve."
        },
        {
         "w": "$600t + 450 = 500(t + 5)$",
         "r": "Multiply both sides by $t + 5$.",
         "m": "M1",
         "rules": [
          [
           "Cross multiplication",
           "if $\\dfrac ab = \\dfrac cd$, then $ad = bc$",
           "$\\dfrac{600t + 450}{t + 5} = \\dfrac{500}{1}$"
          ]
         ],
         "y": "Multiply both sides by $bd$ and each denominator cancels."
        },
        {
         "w": "$100t = 2050$, so $t = 20.5$ months",
         "r": "Collect the $t$ terms and divide.",
         "m": "A1"
        },
        {
         "k": "At $t = 20.5$ the top is $12750$ and the bottom is $25.5$, and $25.5 \\times 500 = 12750$."
        }
       ],
       "ans": "$20.5$ months"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "State the domain and range of $P$ in this context.",
       "sol": [
        {
         "p": "The story starts at $t = 0$. Find the value there and the value approached later."
        },
        {
         "w": "Domain: $t \\ge 0$",
         "r": "Time starts when the pond is stocked.",
         "m": "A1",
         "rules": [
          [
           "Domain and range",
           "domain: all the inputs ($x$-values); range: all the outputs ($y$-values)",
           "domain: the times that happen"
          ]
         ],
         "y": "The domain is read along the horizontal axis and the range along the vertical one."
        },
        {
         "w": "Range: $90 \\le P < 600$",
         "r": "The population starts at $90$ and rises towards the ratio of the leading coefficients.",
         "m": "A1",
         "rules": [
          [
           "Leading coefficients",
           "$y = \\dfrac{ax + b}{cx + d}$ has horizontal asymptote $y = \\dfrac ac$",
           "$a = 600$, $c = 1$"
          ]
         ],
         "y": "For very large $x$ the constants hardly matter, so the fraction is close to $\\dfrac{ax}{cx}$."
        },
        {
         "k": "$P(1000) \\approx 597$, still below $600$."
        }
       ],
       "ans": "$t \\ge 0$; $90 \\le P < 600$"
      },
      {
       "label": "d",
       "marks": 2,
       "text": "Give the horizontal asymptote and say what it means for the pond.",
       "sol": [
        {
         "p": "The asymptote is the level the population approaches after a long time."
        },
        {
         "w": "$y = 600$",
         "r": "Divide the leading coefficients.",
         "m": "A1",
         "rules": [
          [
           "Leading coefficients",
           "$y = \\dfrac{ax + b}{cx + d}$ has horizontal asymptote $y = \\dfrac ac$",
           "$a = 600$, $c = 1$"
          ]
         ],
         "y": "For very large $x$ the constants hardly matter, so the fraction is close to $\\dfrac{ax}{cx}$."
        },
        {
         "w": "The pond levels off near $600$ fish and the model never reaches it",
         "r": "Say it in terms of the fish.",
         "m": "R1"
        },
        {
         "f": "[[plot 0 40 0 700 | fn (600x+450)/(x+5) ; 0 40 | ha 600 | pt 0,90 e (0, 90) | pt 10,430 se (10, 430) | step 10 100 | xl months t | yl fish]]",
         "c": "The curve rises towards 600."
        },
        {
         "k": "$600 - P(t) = \\dfrac{2550}{t + 5}$, which is never $0$."
        }
       ],
       "ans": "$y = 600$: the population approaches $600$ fish"
      }
     ],
     "marks": 8
    },
    {
     "id": "t3-p12-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Average speed",
     "stem": "Rui drives $d$ km to a town at $60$ km/h and drives back the same way at $x$ km/h.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Show that the average speed for the whole trip is $v(x) = \\dfrac{120x}{x + 60}$ km/h.\n\n[[geo auto 320 110 | arr 0,1 10,1 | arr 10,-1 0,-1 | dot 0,0 | dot 10,0 | name 5,2.3 60 km/h | name 5,-2.4 x km/h | tag 0,0 w home | tag 10,0 e town | name 5,0 d km]]",
       "sol": [
        {
         "p": "Average speed is the total distance over the total time. Write the time for each half with $d$."
        },
        {
         "w": "Times $\\dfrac{d}{60}$ and $\\dfrac{d}{x}$ hours",
         "r": "Divide each distance by its speed.",
         "m": "M1",
         "rules": [
          [
           "Speed",
           "$\\text{speed} = \\dfrac{\\text{distance}}{\\text{time}}$",
           "time is distance divided by speed"
          ]
         ],
         "y": "Speed is the distance covered in one unit of time."
        },
        {
         "w": "$v = \\dfrac{2d}{\\dfrac{d}{60} + \\dfrac{d}{x}}$",
         "r": "Divide the total distance $2d$ by the total time.",
         "m": "M1A1"
        },
        {
         "w": "$v = \\dfrac{2}{\\dfrac{x + 60}{60x}} = \\dfrac{120x}{x + 60}$",
         "r": "Cancel $d$, add the two fractions and divide.",
         "m": "AG",
         "rules": [
          [
           "Dividing fractions",
           "$\\dfrac ab \\div \\dfrac cd = \\dfrac ab \\cdot \\dfrac dc$",
           ""
          ]
         ],
         "y": "Dividing by $\\dfrac cd$ asks how many of them fit, which is the same as multiplying by $\\dfrac dc$."
        },
        {
         "k": "With $x = 60$ the formula gives $60$, as it must for the same speed both ways."
        }
       ],
       "ans": "AG"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "What speed on the way back gives an average of $80$ km/h?",
       "sol": [
        {
         "p": "The average is known, so set $v(x) = 80$ and solve."
        },
        {
         "w": "$120x = 80(x + 60)$",
         "r": "Multiply both sides by $x + 60$.",
         "m": "M1",
         "rules": [
          [
           "Cross multiplication",
           "if $\\dfrac ab = \\dfrac cd$, then $ad = bc$",
           "$\\dfrac{120x}{x + 60} = \\dfrac{80}{1}$"
          ]
         ],
         "y": "Multiply both sides by $bd$ and each denominator cancels."
        },
        {
         "w": "$x = 120$ km/h",
         "r": "Collect the $x$ terms and divide by $40$.",
         "m": "A1"
        },
        {
         "k": "For $120$ km each way the times are $2$ hours and $1$ hour, so $240$ km takes $3$ hours."
        }
       ],
       "ans": "$120$ km/h"
      },
      {
       "label": "c",
       "marks": 3,
       "text": "State the domain and range of $v$ in this context, and explain what the horizontal asymptote means.",
       "sol": [
        {
         "p": "A speed on the way back must be positive. The asymptote shows what a very fast return can do."
        },
        {
         "w": "Domain $x > 0$, range $0 < v < 120$",
         "r": "The return speed is positive, and $v$ rises from $0$ towards $120$.",
         "m": "A1A1",
         "rules": [
          [
           "Leading coefficients",
           "$y = \\dfrac{ax + b}{cx + d}$ has horizontal asymptote $y = \\dfrac ac$",
           "$a = 120$, $c = 1$"
          ]
         ],
         "y": "For very large $x$ the constants hardly matter, so the fraction is close to $\\dfrac{ax}{cx}$."
        },
        {
         "w": "However fast the return, the average stays below $120$ km/h",
         "r": "The time for the first half alone limits the average.",
         "m": "R1"
        },
        {
         "f": "[[plot 0 600 0 140 | fn 120x/(x+60) ; 0 600 | ha 120 | pt 60,60 se (60, 60) | pt 120,80 se (120, 80) | step 100 20 | xl return speed x | yl average speed v]]",
         "c": "The curve stays under 120."
        },
        {
         "k": "Even at $x = 5940$ the average is $\\dfrac{120 \\times 5940}{6000} = 118.8$."
        }
       ],
       "ans": "$x > 0$; $0 < v < 120$; the average never reaches $120$ km/h"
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
   "id": "t3-a-s-m1",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "Which pairs show inverse variation?",
   "opts": [
    {
     "t": "$(1, 4)$, $(2, 5)$, $(3, 6)$",
     "fb": "Neither is constant.",
     "ok": false,
     "y": "Each pair differs by $3$. Neither the product nor the quotient stays fixed."
    },
    {
     "t": "$(2, 6)$, $(3, 9)$, $(4, 12)$",
     "fb": "Each ratio is $3$.",
     "ok": false,
     "y": "These have the same quotient, $3$, which is direct variation."
    },
    {
     "t": "$(2, 9)$, $(3, 6)$, $(6, 3)$",
     "fb": "Each product is $18$.",
     "ok": true
    },
    {
     "t": "$(2, 4)$, $(3, 9)$, $(4, 16)$",
     "fb": "This is $y = x^2$.",
     "ok": false,
     "y": "Here $y = x^2$, so the product keeps growing."
    }
   ],
   "sol": [
    {
     "p": "Multiply each pair. Inverse variation is the list where every product matches."
    },
    {
     "f": "[[plot 0 9 0 12 | fd 18/x ; 1.5 9 | dots 2,9 3,6 6,3]]",
     "c": "The points lie on y = 18/x."
    },
    {
     "w": "$2 \\cdot 9 = 3 \\cdot 6 = 6 \\cdot 3$",
     "r": "Multiply the pairs in the first list.",
     "rules": [
      [
       "Inverse variation",
       "$y = \\dfrac{k}{x}$, so $xy = k$",
       "$k = 18$"
      ]
     ],
     "y": "Doubling $x$ halves $y$, so the product stays at the same number, $k$."
    },
    {
     "k": "The first coordinate rises from $2$ to $6$ while the second falls from $9$ to $3$."
    }
   ],
   "marks": 1,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "t3-a-s-m2",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "What is the range of $y = \\dfrac{5}{x - 4} + 2$?",
   "opts": [
    {
     "t": "All real $y$",
     "fb": "$2$ is never reached.",
     "ok": false,
     "y": "The fraction is never $0$, so the value $2$ is never reached."
    },
    {
     "t": "$y \\ne 5$",
     "fb": "The numerator does not set the range.",
     "ok": false,
     "y": "The numerator stretches the graph and does not set a missing output."
    },
    {
     "t": "$y \\ne 2$",
     "fb": "The fraction is never zero.",
     "ok": true
    },
    {
     "t": "$y \\ne 4$",
     "fb": "That is the excluded $x$.",
     "ok": false,
     "y": "$4$ is the input that is not allowed, which affects the domain."
    }
   ],
   "sol": [
    {
     "p": "The range is missing the height of the horizontal asymptote."
    },
    {
     "f": "[[plot -5 13 -6 9 | grid | rat 5,4,2 | tag 11,2 s y = 2]]",
     "c": ""
    },
    {
     "w": "$\\dfrac{5}{x - 4} \\ne 0$, so $y \\ne 2$",
     "r": "Ask whether the fraction can ever be zero.",
     "rules": [
      [
       "Reciprocal function",
       "$y = \\dfrac{a}{x - h} + k$ has asymptotes $x = h$ and $y = k$",
       "$a = 5$, $h = 4$, $k = 2$"
      ]
     ],
     "y": "At $x = h$ the denominator is $0$. Far from $h$ the fraction gets close to $0$, which leaves $k$."
    },
    {
     "k": "Setting $y = 2$ needs $\\dfrac{5}{x - 4} = 0$, which no $x$ gives."
    }
   ],
   "marks": 1,
   "pages": [
    3
   ],
   "calc": false
  },
  {
   "id": "t3-a-s-m3",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "Where is the hole of $\\dfrac{(x - 1)(x + 2)}{(x - 1)}$?",
   "opts": [
    {
     "t": "There is no break",
     "fb": "The original is undefined at $1$.",
     "ok": false,
     "y": "The original still has $0$ on the bottom at $x = 1$."
    },
    {
     "t": "There is an asymptote at $x = 1$",
     "fb": "The factor cancels completely.",
     "ok": false,
     "y": "The factor $x - 1$ cancels completely, so no factor is left to make an asymptote."
    },
    {
     "t": "At $x = -2$",
     "fb": "That is a zero.",
     "ok": false,
     "y": "$-2$ is where the factor $x + 2$ is zero, giving an intercept."
    },
    {
     "t": "At $x = 1$, on the line $y = x + 2$",
     "fb": "The factor cancels.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "A factor that appears top and bottom cancels and leaves a gap in the graph."
    },
    {
     "f": "[[plot -5 5 -3 7 | grid | line 1,2 | open 1,3 | tag 1,3 nw (1, 3)]]",
     "c": ""
    },
    {
     "w": "$x - 1$ cancels, with $x \\ne 1$, giving the point $(1, 3)$",
     "r": "Put $x = 1$ into the simplified form $x + 2$.",
     "rules": [
      [
       "Hole in a graph",
       "a factor that cancels leaves a hole where that factor is $0$",
       "the factor is $x - 1$"
      ]
     ],
     "y": "The original has no value there, but the simplified form agrees with it everywhere else."
    },
    {
     "k": "At $x = 1.01$ the function gives $3.01$, close to $3$."
    }
   ],
   "marks": 1,
   "pages": [
    5
   ],
   "calc": false
  },
  {
   "id": "t3-a-s-m4",
   "type": "mcq",
   "kind": "First step",
   "stem": "Simplify $\\dfrac{x^2 - 9}{x - 3}$, $x \\ne 3$.",
   "opts": [
    {
     "t": "$x^2 - 3$",
     "fb": "Terms were cancelled.",
     "ok": false,
     "y": "Cancelled the $x$ in $x^2$ with the $x$ below, but they are terms."
    },
    {
     "t": "$x - 3$",
     "fb": "The other factor remains.",
     "ok": false,
     "y": "Kept the wrong factor. $x - 3$ cancels, and $x + 3$ remains."
    },
    {
     "t": "$x + 3$",
     "fb": "$(x - 3)(x + 3) \\div (x - 3)$.",
     "ok": true
    },
    {
     "t": "$x + 9$",
     "fb": "The factors are $x \\pm 3$.",
     "ok": false,
     "y": "$9$ splits into $3 \\times 3$, so the factors are $x - 3$ and $x + 3$."
    }
   ],
   "sol": [
    {
     "p": "The top is a difference of two squares."
    },
    {
     "f": "[[plot -4 6 -2 9 | grid | line 1,3 | open 3,6]]",
     "c": "The graph is the line y = x + 3 with the point at x = 3 missing."
    },
    {
     "w": "$\\dfrac{(x - 3)(x + 3)}{x - 3}$",
     "r": "Factor the top, then cancel $x - 3$.",
     "rules": [
      [
       "Difference of squares",
       "$(a + b)(a - b) = a^2 - b^2$",
       "$b = 3$"
      ]
     ],
     "y": "Multiplying out gives $a^2 - ab + ab - b^2$, and the two middle terms cancel."
    },
    {
     "k": "Any allowed value will do: at $x = 4$ the fraction is $7$, and so is $x + 3$."
    }
   ],
   "marks": 1,
   "pages": [
    6
   ],
   "calc": false
  },
  {
   "id": "t3-a-s-m5",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "Which is the LCD of $\\dfrac{1}{x^2 - 4}$ and $\\dfrac{1}{x + 2}$?",
   "opts": [
    {
     "t": "$(x + 2)^2(x - 2)$",
     "fb": "A factor is repeated needlessly.",
     "ok": false,
     "y": "A factor was repeated. The common denominator needs each factor only once."
    },
    {
     "t": "$(x - 2)(x + 2)$",
     "fb": "$x + 2$ is already a factor of $x^2 - 4$.",
     "ok": true
    },
    {
     "t": "$x + 2$",
     "fb": "It does not contain $x - 2$.",
     "ok": false,
     "y": "It lacks the factor $x - 2$ that the first denominator needs."
    },
    {
     "t": "$x^2 + x - 2$",
     "fb": "This is not a multiple.",
     "ok": false,
     "y": "This expression does not factor to include $x - 2$, so neither denominator divides it properly."
    }
   ],
   "sol": [
    {
     "p": "Factor the first denominator. It may already contain the second."
    },
    {
     "w": "$x^2 - 4 = (x - 2)(x + 2)$",
     "r": "Factor and compare with $x + 2$.",
     "rules": [
      [
       "Difference of squares",
       "$(a + b)(a - b) = a^2 - b^2$",
       "$b = 2$"
      ]
     ],
     "y": "Multiplying out gives $a^2 - ab + ab - b^2$, and the two middle terms cancel."
    },
    {
     "k": "$x + 2$ divides $(x - 2)(x + 2)$ exactly, leaving $x - 2$."
    }
   ],
   "marks": 1,
   "pages": [
    8
   ],
   "calc": false
  },
  {
   "id": "t3-a-s-m6",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "How many solutions has $\\dfrac{x}{x - 5} = \\dfrac{5}{x - 5}$?",
   "opts": [
    {
     "t": "Infinitely many",
     "fb": "The sides are equal only at the excluded value.",
     "ok": false,
     "y": "The sides are equal only when $x = 5$, which is not allowed."
    },
    {
     "t": "None",
     "fb": "$x = 5$ is excluded.",
     "ok": true
    },
    {
     "t": "One, $x = 5$",
     "fb": "That makes the denominator zero.",
     "ok": false,
     "y": "$x = 5$ makes both denominators zero."
    },
    {
     "t": "Two",
     "fb": "There is only one candidate.",
     "ok": false,
     "y": "Cross multiplying gives only one value, $x = 5$, and it is rejected."
    }
   ],
   "sol": [
    {
     "p": "Solve as usual, then check the answer against the denominator."
    },
    {
     "w": "$x = 5$ is extraneous, so there is no solution",
     "r": "The tops give $x = 5$, which makes $x - 5 = 0$.",
     "rules": [
      [
       "Excluded values",
       "a denominator can never be $0$",
       ""
      ]
     ],
     "y": "Division by $0$ has no value, because no number times $0$ gives back a number such as $5$."
    },
    {
     "k": "For any allowed $x$, equal fractions with equal denominators need equal tops, $x = 5$."
    }
   ],
   "marks": 1,
   "pages": [
    10
   ],
   "calc": true
  },
  {
   "id": "t3-a-s-m7",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "Which is the inverse of $y = \\dfrac{4}{x - 1}$?",
   "opts": [
    {
     "t": "$y = \\dfrac{4}{x} - 1$",
     "fb": "The sign is wrong.",
     "ok": false,
     "y": "Added where the $1$ should be subtracted, or the other way round: $x = \\dfrac{4}{y - 1}$ gives $y = \\dfrac4x + 1$."
    },
    {
     "t": "$y = \\dfrac{4}{x + 1}$",
     "fb": "The $1$ belongs outside.",
     "ok": false,
     "y": "The $1$ is added after dividing, not inside the denominator."
    },
    {
     "t": "$y = \\dfrac{4}{x} + 1$",
     "fb": "$x(y - 1) = 4$.",
     "ok": true
    },
    {
     "t": "$y = \\dfrac{x - 1}{4}$",
     "fb": "That is the reciprocal.",
     "ok": false,
     "y": "That is the fraction turned over, not the inverse function."
    }
   ],
   "sol": [
    {
     "p": "Swap $x$ and $y$, then get $y$ alone."
    },
    {
     "f": "[[plot -7 9 -6 8 | grid | rat 4,1,0 | fd 4/x+1 ; -7 -0.5 | fd 4/x+1 ; 0.5 9]]",
     "c": "The solid graph is the function and the dashed graph is its inverse."
    },
    {
     "w": "$y - 1 = \\dfrac{4}{x}$, so $y = \\dfrac4x + 1$",
     "r": "From $x = \\dfrac{4}{y - 1}$, multiply by $y - 1$, divide by $x$, then add $1$.",
     "rules": [
      [
       "Inverse points",
       "$(a, b)$ on $f$ means $(b, a)$ on $f^{-1}$",
       ""
      ]
     ],
     "y": "The inverse runs the function backwards, so what went in now comes out."
    },
    {
     "k": "The original sends $3$ to $2$, and $\\dfrac42 + 1 = 3$ sends $2$ back."
    }
   ],
   "marks": 1,
   "pages": [
    11
   ],
   "calc": false
  },
  {
   "id": "t3-a-s-m8",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "The height in meters of a tree $t$ years after planting is $h(t) = 9 - \\dfrac{16}{t + 2}$. What height does the model approach?\n\n[[plot 0 30 0 11 | fn 9-16/(x+2) ; 0 30 | step 5 2 | xl years t | yl height (m)]]",
   "opts": [
    {
     "t": "$1$ m",
     "fb": "That is the height at planting.",
     "ok": false,
     "y": "$h(0) = 9 - 8 = 1$ is where the tree starts, not where it heads."
    },
    {
     "t": "$9$ m",
     "fb": "The fraction shrinks towards $0$.",
     "ok": true
    },
    {
     "t": "$2$ m",
     "fb": "The $2$ is in the denominator.",
     "ok": false,
     "y": "The $2$ shifts the graph sideways. It is not a height."
    },
    {
     "t": "$16$ m",
     "fb": "The $16$ is divided.",
     "ok": false,
     "y": "$16$ is the top of the fraction, and the fraction dies away."
    }
   ],
   "sol": [
    {
     "p": "\"Approaches\" asks about very large $t$."
    },
    {
     "w": "$\\dfrac{16}{t + 2} \\to 0$, so $h \\to 9$",
     "r": "See what is left after many years.",
     "rules": [
      [
       "Reciprocal function",
       "$y = \\dfrac{a}{x - h} + k$ has asymptotes $x = h$ and $y = k$",
       "$a = -16$, $h = -2$, $k = 9$"
      ]
     ],
     "y": "At $x = h$ the denominator is $0$. Far from $h$ the fraction gets close to $0$, which leaves $k$."
    },
    {
     "k": "$h(98) = 9 - 0.16 = 8.84$, close to $9$ and below it."
    }
   ],
   "marks": 1,
   "pages": [
    12
   ],
   "calc": true
  },
  {
   "id": "t3-a-s-f1",
   "type": "frq",
   "level": "On-level",
   "title": "A long print job",
   "stem": "The time $T$ minutes that a print job takes varies inversely with the speed $r$ of the printer, in pages per minute. At $24$ pages per minute the job takes $35$ minutes.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write an equation for $T$ in terms of $r$.",
     "sol": [
      {
       "p": "\"Varies inversely\" means that the product of the two quantities never changes. The given pair fixes that product."
      },
      {
       "w": "$k = 24 \\times 35 = 840$",
       "r": "Multiply the given pair. Let $k$ be the constant product.",
       "m": "M1",
       "rules": [
        [
         "Inverse variation",
         "$y = \\dfrac{k}{x}$, so $xy = k$",
         "$x = r = 24$, $y = T = 35$"
        ]
       ],
       "y": "Doubling $x$ halves $y$, so the product stays at the same number, $k$."
      },
      {
       "w": "$T = \\dfrac{840}{r}$",
       "r": "Write the equation with this constant.",
       "m": "A1"
      },
      {
       "k": "$k$ has a meaning: pages per minute times minutes gives $840$ pages, the size of the job."
      }
     ],
     "ans": "$T = \\dfrac{840}{r}$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "The job must be finished in $20$ minutes or less. Find the slowest speed that is good enough.",
     "sol": [
      {
       "p": "Less time needs more speed, so the slowest speed belongs to the longest time allowed."
      },
      {
       "w": "$\\dfrac{840}{r} = 20$",
       "r": "Set the time equal to its limit.",
       "m": "M1"
      },
      {
       "w": "$r = \\dfrac{840}{20} = 42$",
       "r": "Multiply both sides by $r$, then divide by $20$.",
       "m": "A1",
       "rules": [
        [
         "Inverse variation",
         "$y = \\dfrac{k}{x}$, so $xy = k$",
         "$T = 20$, $k = 840$"
        ]
       ],
       "y": "Doubling $x$ halves $y$, so the product stays at the same number, $k$."
      },
      {
       "f": "[[plot -4 70 -8 100 | fn 840/x ; 10 60 | guide 0,20 42,20 | guide 42,0 42,20 | pt 42,20 ne (42, 20) | pt 24,35 ne (24, 35) | step 10 20 | xl speed r (pages per min) | yl T (min)]]",
       "c": "To the right of $42$ the curve is below $20$ minutes."
      },
      {
       "k": "A little faster, $r = 50$, takes $16.8$ minutes, and a little slower, $r = 40$, takes $21$."
      }
     ],
     "ans": "$42$ pages per minute"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "The printer can run at any speed from $10$ to $60$ pages per minute. State the range of possible times.",
     "sol": [
      {
       "p": "The curve only falls, so the two ends of the domain give the two ends of the range."
      },
      {
       "w": "$T(10) = 84$ and $T(60) = 14$",
       "r": "Substitute both end speeds.",
       "m": "M1",
       "rules": [
        [
         "Domain and range",
         "domain: all the inputs ($x$-values); range: all the outputs ($y$-values)",
         "the domain is $10 \\le r \\le 60$"
        ]
       ],
       "y": "The domain is read along the horizontal axis and the range along the vertical one."
      },
      {
       "w": "$14 \\le T \\le 84$",
       "r": "Write the smaller time first.",
       "m": "A1"
      },
      {
       "k": "Six times the speed takes a sixth of the time, and $84 \\div 6 = 14$."
      }
     ],
     "ans": "$14 \\le T \\le 84$ minutes"
    }
   ],
   "marks": 6,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "t3-a-s-f2",
   "type": "frq",
   "level": "On-level",
   "title": "Graph features",
   "stem": "$f(x) = \\dfrac{6}{x - 2} + 1$",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "State the domain and range.",
     "sol": [
      {
       "p": "The domain and range leave out exactly the two asymptote values, which this form shows."
      },
      {
       "w": "Domain: $x \\ne 2$",
       "r": "The denominator is zero at $x = 2$.",
       "m": "A1",
       "rules": [
        [
         "Excluded values",
         "a denominator can never be $0$",
         ""
        ]
       ],
       "y": "Division by $0$ has no value, because no number times $0$ gives back a number such as $5$."
      },
      {
       "w": "Range: $y \\ne 1$",
       "r": "The fraction is never $0$, so $y$ is never $1$.",
       "m": "A1"
      },
      {
       "k": "Asking for $f(x) = 1$ would need $6$ over something to be $0$."
      }
     ],
     "ans": "$x \\ne 2$; $y \\ne 1$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Sketch the graph with asymptotes and intercepts.\n\n[[plot -8 10 -8 10 | grid]]",
     "sol": [
      {
       "p": "Read the asymptotes from the form, then find where the curve crosses each axis."
      },
      {
       "w": "Asymptotes $x = 2$ and $y = 1$",
       "r": "Draw them dashed.",
       "m": "M1",
       "rules": [
        [
         "Reciprocal function",
         "$y = \\dfrac{a}{x - h} + k$ has asymptotes $x = h$ and $y = k$",
         "$a = 6$, $h = 2$, $k = 1$"
        ]
       ],
       "y": "At $x = h$ the denominator is $0$. Far from $h$ the fraction gets close to $0$, which leaves $k$."
      },
      {
       "w": "Intercepts $(-4, 0)$ and $(0, -2)$",
       "r": "Set $f(x) = 0$, then set $x = 0$.",
       "m": "A1",
       "rules": [
        [
         "Intercepts",
         "on the $x$-axis $y = 0$, and on the $y$-axis $x = 0$",
         "$y = 0$, then $x = 0$"
        ]
       ],
       "y": "Every point on an axis has no distance from that axis."
      },
      {
       "w": "[[plot -8 10 -8 10 | grid | rat 6,2,1 | pt -4,0 sw (−4, 0) | pt 0,-2 w (0, −2)]]",
       "r": "Draw both branches.",
       "m": "A1"
      },
      {
       "k": "The numerator $6$ is positive, so the branches are upper right and lower left."
      }
     ],
     "ans": "Branches about $x = 2$, $y = 1$ through $(-4, 0)$ and $(0, -2)$"
    }
   ],
   "marks": 5,
   "pages": [
    3
   ],
   "calc": false
  },
  {
   "id": "t3-a-s-f3",
   "type": "frq",
   "level": "On-level",
   "title": "Divide",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 4,
     "text": "Simplify $\\dfrac{5x^2 + 20x}{x^2 + 2x - 8} \\div \\dfrac{x}{x^2 - 4}$.",
     "sol": [
      {
       "p": "Change the division into multiplication, factor every part, then cancel."
      },
      {
       "w": "$\\dfrac{5x(x + 4)}{(x + 4)(x - 2)} \\cdot \\dfrac{(x - 2)(x + 2)}{x}$",
       "r": "Factor, and flip the divisor.",
       "m": "M1M1",
       "rules": [
        [
         "Dividing fractions",
         "$\\dfrac ab \\div \\dfrac cd = \\dfrac ab \\cdot \\dfrac dc$",
         ""
        ],
        [
         "Difference of squares",
         "$(a + b)(a - b) = a^2 - b^2$",
         "$b = 2$"
        ],
        [
         "Factoring a trinomial",
         "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
         "$p = 4$, $q = -2$"
        ]
       ],
       "y": "Dividing by $\\dfrac cd$ asks how many of them fit, which is the same as multiplying by $\\dfrac dc$.\nMultiplying out gives $a^2 - ab + ab - b^2$, and the two middle terms cancel.\nMultiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
      },
      {
       "w": "$5(x + 2)$",
       "r": "Cancel the common factors.",
       "m": "A1",
       "rules": [
        [
         "Cancelling a common factor",
         "$\\dfrac{ac}{bc} = \\dfrac ab$ when $c \\ne 0$",
         "the factors are $x$, $x + 4$ and $x - 2$"
        ]
       ],
       "y": "$\\dfrac cc = 1$, and multiplying by $1$ changes nothing. Only factors can cancel, never terms."
      },
      {
       "w": "$x \\ne 0, -4, \\pm2$",
       "r": "Include the zeros of the divisor's numerator.",
       "m": "A1"
      },
      {
       "k": "A spot check at $x = 1$ gives $15$ from the division and from $5(x + 2)$."
      }
     ],
     "ans": "$5x + 10$, $x \\ne 0, -4, \\pm2$"
    }
   ],
   "marks": 4,
   "pages": [
    6,
    7
   ],
   "calc": false
  },
  {
   "id": "t3-a-s-f4",
   "type": "frq",
   "level": "On-level",
   "title": "Add",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 4,
     "text": "Simplify $\\dfrac{5}{x - 6} + \\dfrac{2}{x + 3}$.",
     "sol": [
      {
       "p": "No factor is shared, so the common denominator is the product of the two."
      },
      {
       "w": "LCD $(x - 6)(x + 3)$",
       "r": "Choose the common denominator.",
       "m": "M1"
      },
      {
       "w": "$\\dfrac{5(x + 3) + 2(x - 6)}{(x - 6)(x + 3)}$",
       "r": "Multiply each top by the missing factor, then add.",
       "m": "M1",
       "rules": [
        [
         "Adding fractions",
         "$\\dfrac{a}{c} \\pm \\dfrac{b}{c} = \\dfrac{a \\pm b}{c}$",
         ""
        ]
       ],
       "y": "The denominator names the size of the parts, so only the number of parts is added or taken away."
      },
      {
       "w": "$\\dfrac{7x + 3}{(x - 6)(x + 3)}$",
       "r": "Expand and collect the terms on top.",
       "m": "A1",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         ""
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "w": "$x \\ne 6, -3$",
       "r": "Use the values that make a denominator zero.",
       "m": "A1"
      },
      {
       "k": "Setting $x = 0$ turns the sum into $-\\dfrac56 + \\dfrac23$, which is $-\\dfrac16$, as the answer says."
      }
     ],
     "ans": "$\\dfrac{7x+3}{(x-6)(x+3)}$, $x \\ne 6, -3$"
    }
   ],
   "marks": 4,
   "pages": [
    8
   ],
   "calc": false
  },
  {
   "id": "t3-a-s-f5",
   "type": "frq",
   "level": "On-level",
   "title": "Complex fraction",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 4,
     "text": "Simplify $\\dfrac{1 - \\frac{4}{x^2}}{1 + \\frac{2}{x}}$.",
     "sol": [
      {
       "p": "One multiplication by $x^2$ clears both small fractions."
      },
      {
       "w": "Multiply top and bottom by $x^2$",
       "r": "Use the LCD of the small fractions.",
       "m": "M1"
      },
      {
       "w": "$\\dfrac{x^2 - 4}{x^2 + 2x}$",
       "r": "Distribute the $x^2$.",
       "m": "A1",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "$a = x^2$"
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "w": "$\\dfrac{(x - 2)(x + 2)}{x(x + 2)} = \\dfrac{x - 2}{x}$",
       "r": "Factor and cancel $x + 2$.",
       "m": "A1",
       "rules": [
        [
         "Difference of squares",
         "$(a + b)(a - b) = a^2 - b^2$",
         "$b = 2$"
        ],
        [
         "Cancelling a common factor",
         "$\\dfrac{ac}{bc} = \\dfrac ab$ when $c \\ne 0$",
         "$c = x + 2$"
        ]
       ],
       "y": "Multiplying out gives $a^2 - ab + ab - b^2$, and the two middle terms cancel.\n$\\dfrac cc = 1$, and multiplying by $1$ changes nothing. Only factors can cancel, never terms."
      },
      {
       "w": "$x \\ne 0, -2$",
       "r": "Keep the original restrictions.",
       "m": "A1"
      },
      {
       "k": "At $x = 2$ both forms give $0$."
      }
     ],
     "ans": "$\\dfrac{x-2}{x}$, $x \\ne 0, -2$"
    }
   ],
   "marks": 4,
   "pages": [
    9
   ],
   "calc": false
  },
  {
   "id": "t3-a-s-f6",
   "type": "frq",
   "level": "On-level",
   "title": "Solve",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 5,
     "text": "Solve $\\dfrac{5}{x - 2} - \\dfrac{1}{x + 4} = \\dfrac{2x + 30}{x^2 + 2x - 8}$.",
     "sol": [
      {
       "p": "Factor the right-hand denominator: it is the product of the two on the left."
      },
      {
       "w": "$x^2 + 2x - 8 = (x - 2)(x + 4)$, $x \\ne 2, -4$",
       "r": "Factor and note the restrictions.",
       "m": "A1",
       "rules": [
        [
         "Factoring a trinomial",
         "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
         "$p = -2$, $q = 4$"
        ]
       ],
       "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
      },
      {
       "w": "$5(x + 4) - (x - 2) = 2x + 30$",
       "r": "Multiply every term by the LCD.",
       "m": "M1",
       "rules": [
        [
         "Cancelling a common factor",
         "$\\dfrac{ac}{bc} = \\dfrac ab$ when $c \\ne 0$",
         ""
        ]
       ],
       "y": "$\\dfrac cc = 1$, and multiplying by $1$ changes nothing. Only factors can cancel, never terms."
      },
      {
       "w": "$4x + 22 = 2x + 30$",
       "r": "Expand and combine like terms.",
       "m": "A1",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "$a = 5$ and $a = -1$"
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "w": "$x = 4$",
       "r": "Subtract $2x$ and $22$, then halve.",
       "m": "A1"
      },
      {
       "w": "It is not an excluded value, so it stands",
       "r": "Compare with $2$ and $-4$.",
       "m": "R1"
      },
      {
       "k": "Put $4$ back: the left side is $\\dfrac52 - \\dfrac18$ and the right is $\\dfrac{38}{16}$, both $\\dfrac{19}{8}$."
      }
     ],
     "ans": "$x = 4$"
    }
   ],
   "marks": 5,
   "pages": [
    10
   ],
   "calc": true
  },
  {
   "id": "t3-a-s-f8",
   "type": "frq",
   "level": "On-level",
   "title": "A poster run",
   "stem": "A shop charges $\\$90$ to set up a design and $\\$0.40$ for each poster printed.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write the average cost $A(n)$ of one poster when $n$ posters are printed.",
     "sol": [
      {
       "p": "An average for each poster is the total cost shared by the number of posters."
      },
      {
       "w": "Total cost $90 + 0.4n$",
       "r": "Add the set-up charge and the printing.",
       "m": "M1"
      },
      {
       "w": "$A(n) = \\dfrac{90 + 0.4n}{n}$",
       "r": "Divide by the number of posters.",
       "m": "A1"
      },
      {
       "k": "For $1$ poster the formula gives $90.4$, the whole set-up charge and one print."
      }
     ],
     "ans": "$A(n) = \\dfrac{90 + 0.4n}{n}$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "How many posters are needed for the average cost to be $\\$1$?",
     "sol": [
      {
       "p": "Set the average equal to $1$ and solve for $n$."
      },
      {
       "w": "$90 + 0.4n = n$",
       "r": "Multiply both sides by $n$.",
       "m": "M1"
      },
      {
       "w": "$0.6n = 90$, so $n = 150$",
       "r": "Collect the $n$ terms.",
       "m": "A1",
       "rules": [
        [
         "Cross multiplication",
         "if $\\dfrac ab = \\dfrac cd$, then $ad = bc$",
         "$\\dfrac{90 + 0.4n}{n} = \\dfrac{1}{1}$"
        ]
       ],
       "y": "Multiply both sides by $bd$ and each denominator cancels."
      },
      {
       "k": "$150$ posters cost $90 + 60 = 150$ dollars, which is $\\$1$ each."
      }
     ],
     "ans": "$150$ posters"
    },
    {
     "label": "c",
     "marks": 3,
     "text": "State the domain and range of $A$ in this context, and interpret the horizontal asymptote.",
     "sol": [
      {
       "p": "The number of posters is a count, so start from $n = 1$ and see where the average heads."
      },
      {
       "w": "Domain: whole numbers $n \\ge 1$",
       "r": "Posters are counted.",
       "m": "A1",
       "rules": [
        [
         "Domain and range",
         "domain: all the inputs ($x$-values); range: all the outputs ($y$-values)",
         "domain: the numbers of posters possible"
        ]
       ],
       "y": "The domain is read along the horizontal axis and the range along the vertical one."
      },
      {
       "w": "Range: values with $0.4 < A \\le 90.4$",
       "r": "The highest average is at $n = 1$.",
       "m": "A1"
      },
      {
       "w": "The average never drops to $\\$0.40$, the cost of printing alone",
       "r": "Read $y = 0.4$ as a cost.",
       "m": "R1",
       "rules": [
        [
         "Reciprocal function",
         "$y = \\dfrac{a}{x - h} + k$ has asymptotes $x = h$ and $y = k$",
         "$A = 0.4 + \\dfrac{90}{n}$, so $k = 0.4$"
        ]
       ],
       "y": "At $x = h$ the denominator is $0$. Far from $h$ the fraction gets close to $0$, which leaves $k$."
      },
      {
       "f": "[[plot 0 400 0 3 | fn 90/x+0.4 ; 34 400 | ha 0.4 | pt 150,1 n (150, 1) | step 100 1 | xl posters n | yl average cost (dollars)]]",
       "c": "The curve levels off above 0.4."
      },
      {
       "k": "At $n = 9000$ the average is $0.41$ dollars."
      }
     ],
     "ans": "$n \\ge 1$; $0.4 < A \\le 90.4$; above $\\$0.40$ always"
    }
   ],
   "marks": 7,
   "pages": [
    12
   ],
   "calc": true
  },
  {
   "id": "t3-a-s-f7",
   "type": "frq",
   "level": "Multistage",
   "title": "Light from a lamp",
   "stem": "$I(d) = \\dfrac{480}{d + 6}$ models the brightness of a lamp, in lux, at $d$ meters.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find $I(4)$.",
     "sol": [
      {
       "p": "Put the distance in place of $d$."
      },
      {
       "w": "$I(4) = \\dfrac{480}{10}$",
       "r": "Substitute $d = 4$.",
       "m": "M1"
      },
      {
       "w": "$48$ lux",
       "r": "Work out $480 \\div 10$.",
       "m": "A1"
      },
      {
       "k": "The product of brightness and $d + 6$ should be the constant: $48 \\times 10 = 480$."
      }
     ],
     "ans": "$48$ lux"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "At what distance is $I = 20$?",
     "sol": [
      {
       "p": "The brightness is given and the distance is wanted, so solve the model for $d$."
      },
      {
       "w": "$20(d + 6) = 480$",
       "r": "Multiply both sides by $d + 6$.",
       "m": "M1",
       "rules": [
        [
         "Cross multiplication",
         "if $\\dfrac ab = \\dfrac cd$, then $ad = bc$",
         "$\\dfrac{20}{1} = \\dfrac{480}{d + 6}$"
        ]
       ],
       "y": "Multiply both sides by $bd$ and each denominator cancels."
      },
      {
       "w": "$d + 6 = 24$",
       "r": "Divide both sides by $20$.",
       "m": "A1"
      },
      {
       "w": "$d = 18$ meters",
       "r": "Subtract $6$.",
       "m": "A1"
      },
      {
       "f": "[[plot 0 45 0 100 | fn 480/(x+6) | pt 4,48 ne (4, 48) | pt 18,20 ne (18, 20) | xl distance d (m) | yl brightness (lux)]]",
       "c": ""
      },
      {
       "k": "$\\dfrac{480}{24} = 20$, and $18$ m is farther than $4$ m, so the light is dimmer."
      }
     ],
     "ans": "$18$ meters"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Interpret the horizontal asymptote.",
     "sol": [
      {
       "p": "A horizontal asymptote shows what happens far from the lamp."
      },
      {
       "w": "$I = 0$",
       "r": "The fraction approaches zero as $d$ grows.",
       "m": "A1",
       "rules": [
        [
         "Reciprocal function",
         "$y = \\dfrac{a}{x - h} + k$ has asymptotes $x = h$ and $y = k$",
         "$a = 480$, $h = -6$, $k = 0$"
        ]
       ],
       "y": "At $x = h$ the denominator is $0$. Far from $h$ the fraction gets close to $0$, which leaves $k$."
      },
      {
       "w": "The brightness falls towards $0$ lux but never reaches it",
       "r": "Say it in terms of the lamp.",
       "m": "R1"
      },
      {
       "k": "$I(474) = 1$ lux: faint, but still above zero."
      }
     ],
     "ans": "Approaches $0$ lux"
    },
    {
     "label": "d",
     "marks": 2,
     "text": "Find $I^{-1}(x)$ and say what it gives.",
     "sol": [
      {
       "p": "An inverse reverses the roles: brightness goes in and distance comes out."
      },
      {
       "w": "$I = \\dfrac{480}{d + 6}$ gives $d = \\dfrac{480}{I} - 6$",
       "r": "Multiply by $d + 6$, divide by $I$, then subtract $6$.",
       "m": "M1",
       "rules": [
        [
         "Inverse points",
         "$(a, b)$ on $f$ means $(b, a)$ on $f^{-1}$",
         ""
        ]
       ],
       "y": "The inverse runs the function backwards, so what went in now comes out."
      },
      {
       "w": "It gives the distance at which the brightness is $I$",
       "r": "Read what goes in and what comes out.",
       "m": "R1"
      },
      {
       "k": "$\\dfrac{480}{48} - 6 = 4$, which reverses part (a)."
      }
     ],
     "ans": "$I^{-1}(x) = \\dfrac{480}{x} - 6$"
    }
   ],
   "marks": 9,
   "pages": [
    3,
    10,
    11
   ],
   "calc": true
  }
 ],
 "setb": [
  {
   "id": "t3-b-s-m1",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "$y$ varies inversely with $x$, and the graph passes through $(3, 8)$. Which other point is on the graph?",
   "opts": [
    {
     "t": "$(4, 7)$",
     "fb": "Multiply the two coordinates.",
     "ok": false,
     "y": "Kept the sum $11$ the same. In inverse variation the product stays the same."
    },
    {
     "t": "$(6, 16)$",
     "fb": "What happens to $y$ when $x$ is doubled?",
     "ok": false,
     "y": "Doubled both numbers. That is direct variation."
    },
    {
     "t": "$(-3, 8)$",
     "fb": "Multiply the two coordinates.",
     "ok": false,
     "y": "Used the symmetry of a parabola. Here the product would change sign to $-24$."
    },
    {
     "t": "$(12, 2)$",
     "fb": "$12 \\times 2 = 24$, the same as $3 \\times 8$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "Inverse variation has one number that never changes. Find it from the given point and test the others."
    },
    {
     "w": "$k = 3 \\times 8 = 24$",
     "r": "Multiply the coordinates of the given point.",
     "rules": [
      [
       "Inverse variation",
       "$y = \\dfrac{k}{x}$, so $xy = k$",
       "$x = 3$, $y = 8$"
      ]
     ],
     "y": "Doubling $x$ halves $y$, so the product stays at the same number, $k$."
    },
    {
     "w": "$12 \\times 2 = 24$",
     "r": "Look for the same product."
    },
    {
     "f": "[[plot -1 14 -1 14 | fn 24/x ; 1.75 14 | pt 3,8 ne (3, 8) | pt 12,2 n (12, 2) | tag 7,6 ne xy = k | step 2 2]]",
     "c": "Let $k$ be the product of the coordinates. Both points have the same product."
    },
    {
     "k": "From $3$ to $12$ is $4$ times as large, and from $8$ to $2$ is a quarter."
    }
   ],
   "marks": 1,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "t3-b-s-m2",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "Which function has the asymptotes $x = -2$ and $y = 5$?",
   "opts": [
    {
     "t": "$y = \\dfrac{3}{x + 2} + 5$",
     "fb": "The bottom is $0$ at $x = -2$, and $5$ is added.",
     "ok": true
    },
    {
     "t": "$y = \\dfrac{5}{x + 2}$",
     "fb": "What does $y$ approach far from zero?",
     "ok": false,
     "y": "Put the $5$ on top. This graph approaches $y = 0$."
    },
    {
     "t": "$y = \\dfrac{3}{x + 5} - 2$",
     "fb": "Which number belongs with $x$?",
     "ok": false,
     "y": "Swapped the two asymptotes."
    },
    {
     "t": "$y = \\dfrac{3}{x - 2} + 5$",
     "fb": "Which value of $x$ makes the bottom $0$?",
     "ok": false,
     "y": "Copied the sign of $-2$ into the bottom. This has the asymptote $x = 2$."
    }
   ],
   "sol": [
    {
     "p": "The vertical asymptote comes from the bottom of the fraction, and the horizontal one from the number outside it."
    },
    {
     "w": "$x + 2 = 0$ at $x = -2$",
     "r": "Choose the bottom that is $0$ there.",
     "rules": [
      [
       "Reciprocal function",
       "$y = \\dfrac{a}{x - h} + k$ has asymptotes $x = h$ and $y = k$",
       "$h = -2$, $k = 5$"
      ]
     ],
     "y": "At $x = h$ the denominator is $0$. Far from $h$ the fraction gets close to $0$, which leaves $k$."
    },
    {
     "w": "$y = \\dfrac{3}{x + 2} + 5$",
     "r": "Add the height of the horizontal asymptote."
    },
    {
     "f": "[[plot -8 5 -3 13 | fn 3/(x+2)+5 ; -8 -2.35 | fn 3/(x+2)+5 ; -1.63 5 | vd -2 | ha 5 | step 1 2]]",
     "c": "The curve gets close to both dashed lines."
    },
    {
     "k": "At $x = 298$ the fraction is $0.01$, so $y = 5.01$, very close to $5$."
    }
   ],
   "marks": 1,
   "pages": [
    3
   ],
   "calc": false
  },
  {
   "id": "t3-b-s-m3",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "Which function has a hole at $x = 4$ and a vertical asymptote at $x = -1$?",
   "opts": [
    {
     "t": "$y = \\dfrac{x - 4}{x + 1}$",
     "fb": "What happens at $x = 4$ here?",
     "ok": false,
     "y": "Put $x - 4$ only on top, which gives a zero at $4$, not a hole."
    },
    {
     "t": "$y = \\dfrac{(x - 4)(x + 2)}{(x - 4)(x + 1)}$",
     "fb": "$x - 4$ cancels and $x + 1$ stays on the bottom.",
     "ok": true
    },
    {
     "t": "$y = \\dfrac{(x + 1)(x + 2)}{(x + 1)(x - 4)}$",
     "fb": "Which factor cancels here?",
     "ok": false,
     "y": "Swapped the two. This has its hole at $-1$ and its asymptote at $4$."
    },
    {
     "t": "$y = \\dfrac{x + 2}{(x - 4)(x + 1)}$",
     "fb": "Does anything cancel?",
     "ok": false,
     "y": "Put both factors on the bottom without cancelling, so there are two asymptotes."
    }
   ],
   "sol": [
    {
     "p": "A hole and an asymptote both come from zeros of the bottom. The difference is whether the factor cancels."
    },
    {
     "w": "$x - 4$ must be on the top and the bottom",
     "r": "Make the factor for the hole cancel.",
     "rules": [
      [
       "Hole in a graph",
       "a factor that cancels leaves a hole where that factor is $0$",
       "the factor is $x - 4$"
      ]
     ],
     "y": "The original has no value there, but the simplified form agrees with it everywhere else."
    },
    {
     "w": "$x + 1$ must be on the bottom only",
     "r": "Keep the factor for the asymptote.",
     "rules": [
      [
       "Excluded values",
       "a denominator can never be $0$",
       "$x \\ne 4$ and $x \\ne -1$"
      ]
     ],
     "y": "Division by $0$ has no value, because no number times $0$ gives back a number such as $5$."
    },
    {
     "f": "[[plot -6 7 -5 5 | fn 1/(x+1) ; -6 -1.2 | fn 1/(x+1) ; -0.8 7 | open 4,0.2 | vd -1 | tag 4,0.2 n hole]]",
     "c": "The factor that cancels leaves a hole. The one that stays gives the asymptote."
    },
    {
     "k": "After cancelling, $y = \\dfrac{x + 2}{x + 1}$, which has the value $\\tfrac65$ at $x = 4$. So the hole is at that height."
    }
   ],
   "marks": 1,
   "pages": [
    5
   ],
   "calc": false
  },
  {
   "id": "t3-b-s-m4",
   "type": "mcq",
   "kind": "First step",
   "stem": "For which values of $x$ is $\\dfrac{x^2 - 5x}{x^2 - 25}$ undefined?",
   "opts": [
    {
     "t": "$-5$ only",
     "fb": "Test $x = 5$ in the expression as it is written.",
     "ok": false,
     "y": "Simplified first. The factor $x - 5$ cancels, but $x = 5$ still gives $\\tfrac00$ at the start."
    },
    {
     "t": "$0$ and $5$",
     "fb": "Which part of a fraction must not be $0$?",
     "ok": false,
     "y": "Used the zeros of the top."
    },
    {
     "t": "$5$ only",
     "fb": "How many numbers have the square $25$?",
     "ok": false,
     "y": "Took only the positive root of $25$."
    },
    {
     "t": "$5$ and $-5$",
     "fb": "The bottom is $(x - 5)(x + 5)$ before anything cancels.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "Only the bottom decides where a fraction is undefined, and it must be used before anything is cancelled."
    },
    {
     "w": "$x^2 - 25 = (x - 5)(x + 5)$",
     "r": "Factor the bottom.",
     "rules": [
      [
       "Difference of squares",
       "$(a + b)(a - b) = a^2 - b^2$",
       "$a = x$, $b = 5$"
      ]
     ],
     "y": "Multiplying out gives $a^2 - ab + ab - b^2$, and the two middle terms cancel."
    },
    {
     "w": "$x = 5$ or $x = -5$",
     "r": "Find the values that make the bottom $0$.",
     "rules": [
      [
       "Excluded values",
       "a denominator can never be $0$",
       "$(x - 5)(x + 5) = 0$"
      ]
     ],
     "y": "Division by $0$ has no value, because no number times $0$ gives back a number such as $5$."
    },
    {
     "k": "Both squares are $25$, so the bottom is $25 - 25$ for each value."
    }
   ],
   "marks": 1,
   "pages": [
    6
   ],
   "calc": false
  },
  {
   "id": "t3-b-s-m5",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "Which is equal to $\\dfrac{2}{x} + \\dfrac{3}{x^2}$?",
   "opts": [
    {
     "t": "$\\dfrac{5}{x + x^2}$",
     "fb": "Fractions are not added top to top and bottom to bottom.",
     "ok": false,
     "y": "Added the tops and the bottoms. With numbers, $\\tfrac12 + \\tfrac12$ is not $\\tfrac24$."
    },
    {
     "t": "$\\dfrac{5}{x^2}$",
     "fb": "What must happen to the $2$ when the bottom changes?",
     "ok": false,
     "y": "Changed the bottom $x$ to $x^2$ but left the top as $2$."
    },
    {
     "t": "$\\dfrac{2x + 3}{x^3}$",
     "fb": "What is the smallest expression that both bottoms divide?",
     "ok": false,
     "y": "Multiplied the bottoms to get $x^3$, but the top belongs to $x^2$."
    },
    {
     "t": "$\\dfrac{2x + 3}{x^2}$",
     "fb": "$\\dfrac{2}{x} = \\dfrac{2x}{x^2}$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "The bottoms are different, so build one common bottom. Notice that $x$ already divides $x^2$."
    },
    {
     "w": "$\\dfrac{2}{x} = \\dfrac{2x}{x^2}$",
     "r": "Multiply the top and bottom of the first fraction by $x$.",
     "rules": [
      [
       "Equivalent fractions",
       "$\\dfrac{a}{b} = \\dfrac{ak}{bk}$, for $k \\ne 0$",
       "$a = 2$, $b = x$, $k = x$"
      ]
     ],
     "y": "Cutting every piece into $k$ smaller ones gives $k$ times as many pieces of the same whole."
    },
    {
     "w": "$\\dfrac{2x}{x^2} + \\dfrac{3}{x^2} = \\dfrac{2x + 3}{x^2}$",
     "r": "Add the tops over the common bottom.",
     "rules": [
      [
       "Adding fractions",
       "$\\dfrac{a}{c} \\pm \\dfrac{b}{c} = \\dfrac{a \\pm b}{c}$",
       "$a = 2x$, $b = 3$, $c = x^2$"
      ]
     ],
     "y": "The denominator names the size of the parts, so only the number of parts is added or taken away."
    },
    {
     "k": "With $x = 2$ the two fractions are $1$ and $\\tfrac34$, and the answer is $\\tfrac74$, their sum."
    }
   ],
   "marks": 1,
   "pages": [
    8
   ],
   "calc": false
  },
  {
   "id": "t3-b-s-m6",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "An equation has the denominators $x + 2$ and $x^2 - 4$. Solving it correctly leads to $x = 2$ or $x = 5$. What is the solution?",
   "opts": [
    {
     "t": "$x = 2$ and $x = 5$",
     "fb": "Put each value into both denominators.",
     "ok": false,
     "y": "Kept both values without testing them in the denominators."
    },
    {
     "t": "There is no solution",
     "fb": "Does $x = 5$ cause any problem?",
     "ok": false,
     "y": "One bad value does not remove the other one."
    },
    {
     "t": "$x = 2$ only",
     "fb": "Put $x = 2$ into $x^2 - 4$.",
     "ok": false,
     "y": "Rejected the wrong value. At $x = 5$ the denominators are $7$ and $21$."
    },
    {
     "t": "$x = 5$ only",
     "fb": "$x = 2$ makes $x^2 - 4$ equal to $0$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "Multiplying by the LCD can let in a value that the first equation does not allow. Test both denominators."
    },
    {
     "w": "$x = 2$: $x^2 - 4 = 0$",
     "r": "Put $2$ into the denominators. This value is not allowed.",
     "rules": [
      [
       "Excluded values",
       "a denominator can never be $0$",
       "$x \\ne 2$ and $x \\ne -2$"
      ]
     ],
     "y": "Division by $0$ has no value, because no number times $0$ gives back a number such as $5$."
    },
    {
     "w": "$x = 5$: $x + 2 = 7$ and $x^2 - 4 = 21$",
     "r": "Put $5$ into the denominators. Neither is $0$."
    },
    {
     "k": "$x^2 - 4 = (x - 2)(x + 2)$ is zero only at $2$ and $-2$, so $5$ is safe."
    }
   ],
   "marks": 1,
   "pages": [
    10
   ],
   "calc": true
  },
  {
   "id": "t3-b-s-m7",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "The inverse of $f$ is $f^{-1}(x) = \\dfrac{6}{x} - 2$. What is $f(x)$?",
   "opts": [
    {
     "t": "$\\dfrac{6}{x} + 2$",
     "fb": "Which step must be undone first?",
     "ok": false,
     "y": "Changed only the sign of the $2$. The addition has to happen before the division."
    },
    {
     "t": "$\\dfrac{x + 2}{6}$",
     "fb": "Solve $x + 2 = \\dfrac6y$ for $y$ again.",
     "ok": false,
     "y": "Turned the fraction over. This is $\\tfrac1y$, not $y$."
    },
    {
     "t": "$\\dfrac{6}{x + 2}$",
     "fb": "Solving $x = \\dfrac6y - 2$ for $y$ gives this.",
     "ok": true
    },
    {
     "t": "$\\dfrac{6}{x - 2}$",
     "fb": "What undoes subtracting $2$?",
     "ok": false,
     "y": "Kept the sign of the $2$. Moving it to the other side changes the sign."
    }
   ],
   "sol": [
    {
     "p": "The inverse of the inverse is $f$ itself, so swap the letters in the given rule and solve."
    },
    {
     "w": "$x = \\dfrac{6}{y} - 2$, so $x + 2 = \\dfrac{6}{y}$",
     "r": "Swap $x$ and $y$, then add $2$.",
     "rules": [
      [
       "Inverse points",
       "$(a, b)$ on $f$ means $(b, a)$ on $f^{-1}$",
       "the input and output change places"
      ]
     ],
     "y": "The inverse runs the function backwards, so what went in now comes out."
    },
    {
     "w": "$y = \\dfrac{6}{x + 2}$",
     "r": "Multiply by $y$ and divide by $x + 2$."
    },
    {
     "k": "$f^{-1}(3) = 0$, and the answer gives $f(0) = \\tfrac62 = 3$."
    }
   ],
   "marks": 1,
   "pages": [
    11
   ],
   "calc": false
  },
  {
   "id": "t3-b-s-m8",
   "type": "mcq",
   "kind": "First step",
   "stem": "A school newsletter costs $\\$75$ to set up and $\\$0.20$ a copy, so one copy of a run of $n$ costs $A(n) = \\dfrac{75 + 0.2n}{n}$ dollars. At most $500$ copies can be printed. Which is the domain in this context?",
   "opts": [
    {
     "t": "The whole numbers from $1$ to $500$",
     "fb": "Copies are counted, and there is a limit.",
     "ok": true
    },
    {
     "t": "The values from $0.35$ to $75.2$",
     "fb": "Those are costs.",
     "ok": false,
     "y": "Those are the outputs, so they describe the range."
    },
    {
     "t": "All real $n \\ne 0$",
     "fb": "That is the domain of the formula.",
     "ok": false,
     "y": "The formula allows negative and part copies, which cannot be printed."
    },
    {
     "t": "All real $n > 0$",
     "fb": "Copies are counted.",
     "ok": false,
     "y": "Half a copy cannot be printed, and the limit of $500$ is missing."
    }
   ],
   "sol": [
    {
     "p": "The domain lists the inputs that make sense in the story."
    },
    {
     "w": "$n = 1, 2, \\ldots, 500$",
     "r": "Keep whole numbers up to the limit.",
     "rules": [
      [
       "Domain and range",
       "domain: all the inputs ($x$-values); range: all the outputs ($y$-values)",
       "domain: the numbers of copies possible"
      ]
     ],
     "y": "The domain is read along the horizontal axis and the range along the vertical one."
    },
    {
     "k": "$n = 0$ would divide by $0$, and $n = 501$ is over the limit."
    }
   ],
   "marks": 1,
   "pages": [
    12
   ],
   "calc": true
  },
  {
   "id": "t3-b-s-f1",
   "type": "frq",
   "level": "On-level",
   "title": "Sharing the cost of a bus",
   "stem": "A school rents a bus for $2400$ baht for a trip. Each student also pays $150$ baht for a ticket. With $n$ students, the cost for each student is $C(n) = \\dfrac{2400}{n} + 150$ baht. The bus has $40$ seats.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find $C(16)$ and $C(40)$.",
     "sol": [
      {
       "p": "Divide the bus by the number of students first. The ticket is added after that."
      },
      {
       "w": "$C(16) = \\dfrac{2400}{16} + 150 = 300$",
       "r": "Put in $n = 16$.",
       "m": "A1",
       "rules": [
        [
         "Function notation",
         "$f(a)$ is the output when the input is $a$",
         "the input is the number of students"
        ]
       ],
       "y": "The brackets name what goes into the rule."
      },
      {
       "w": "$C(40) = \\dfrac{2400}{40} + 150 = 210$",
       "r": "Put in $n = 40$.",
       "m": "A1"
      },
      {
       "k": "$16$ students pay $16 \\times 300 = 4800$ baht, which is $2400$ for the bus and $2400$ for tickets."
      }
     ],
     "ans": "$300$ baht and $210$ baht"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "How many students are there if each one pays $230$ baht?",
     "sol": [
      {
       "p": "Take away the ticket. What is left is one student's share of the bus."
      },
      {
       "f": "[[plot -2 44 -20 460 | fn 2400/x+150 ; 7.8 40 | guide 0,230 30,230 | guide 30,0 30,230 | pt 30,230 ne (?, 230) | step 10 50 | xl students n | yl cost (baht)]]",
       "c": "Go across from $230$ to the curve, then down."
      },
      {
       "w": "$\\dfrac{2400}{n} = 230 - 150 = 80$",
       "r": "Subtract $150$ from both sides.",
       "m": "M1"
      },
      {
       "w": "$n = \\dfrac{2400}{80} = 30$",
       "r": "Multiply by $n$ and divide by $80$.",
       "m": "A1",
       "rules": [
        [
         "Inverse variation",
         "$y = \\dfrac{k}{x}$, so $xy = k$",
         "the share times the number of students is always $2400$"
        ]
       ],
       "y": "Doubling $x$ halves $y$, so the product stays at the same number, $k$."
      },
      {
       "k": "Thirty students at $80$ baht each pay exactly $2400$ baht for the bus."
      }
     ],
     "ans": "$30$ students"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "State the domain and the range of $C$ in this context.",
     "sol": [
      {
       "p": "Think about which numbers of students make sense, then what happens to the cost at each end."
      },
      {
       "w": "$n$ is a whole number from $1$ to $40$",
       "r": "Use the seats on the bus. Students are counted in whole numbers.",
       "m": "A1",
       "rules": [
        [
         "Domain and range",
         "domain: all the inputs ($x$-values); range: all the outputs ($y$-values)",
         "the inputs are numbers of students"
        ]
       ],
       "y": "The domain is read along the horizontal axis and the range along the vertical one."
      },
      {
       "w": "The costs run from $210$ baht ($40$ students) to $2550$ baht ($1$ student)",
       "r": "Find the cost at both ends. More students means a lower cost.",
       "m": "A1"
      },
      {
       "k": "$C(1) = 2400 + 150 = 2550$, and every other cost is lower."
      }
     ],
     "ans": "Whole numbers $1 \\le n \\le 40$; costs from $210$ to $2550$ baht"
    }
   ],
   "marks": 6,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "t3-b-s-f2",
   "type": "frq",
   "level": "On-level",
   "title": "From the other form",
   "stem": "$f(x) = 3 - \\dfrac{6}{x + 1}$",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write $f(x)$ as a single fraction.",
     "sol": [
      {
       "p": "The $3$ has no visible bottom. Give it the bottom $x + 1$, then subtract the tops."
      },
      {
       "w": "$\\dfrac{3(x + 1)}{x + 1} - \\dfrac{6}{x + 1}$",
       "r": "Write $3$ as a fraction over $x + 1$.",
       "m": "M1",
       "rules": [
        [
         "Equivalent fractions",
         "$\\dfrac{a}{b} = \\dfrac{ak}{bk}$, for $k \\ne 0$",
         "$\\tfrac31$ with $k = x + 1$"
        ]
       ],
       "y": "Cutting every piece into $k$ smaller ones gives $k$ times as many pieces of the same whole."
      },
      {
       "w": "$= \\dfrac{3x + 3 - 6}{x + 1} = \\dfrac{3x - 3}{x + 1}$",
       "r": "Subtract the tops and simplify.",
       "m": "A1",
       "rules": [
        [
         "Adding fractions",
         "$\\dfrac{a}{c} \\pm \\dfrac{b}{c} = \\dfrac{a \\pm b}{c}$",
         "the common bottom is $x + 1$"
        ]
       ],
       "y": "The denominator names the size of the parts, so only the number of parts is added or taken away."
      },
      {
       "k": "When $x = 2$ the first form is $3 - 2$ and the single fraction is $\\tfrac33$. Both are $1$."
      }
     ],
     "ans": "$\\dfrac{3x - 3}{x + 1}$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Sketch the graph of $f(x) = 3 - \\dfrac{6}{x + 1}$ with its asymptotes and intercepts.\n\n[[plot -10 8 -8 12 | grid]]",
     "sol": [
      {
       "p": "This form shows both asymptotes at once. The intercepts then decide where each branch goes."
      },
      {
       "w": "Asymptotes $x = -1$ and $y = 3$",
       "r": "Read them from the rule.",
       "m": "A1",
       "rules": [
        [
         "Reciprocal function",
         "$y = \\dfrac{a}{x - h} + k$ has asymptotes $x = h$ and $y = k$",
         "$h = -1$, $k = 3$, $a = -6$"
        ]
       ],
       "y": "At $x = h$ the denominator is $0$. Far from $h$ the fraction gets close to $0$, which leaves $k$."
      },
      {
       "w": "Intercepts $(0, -3)$ and $(1, 0)$",
       "r": "Put $x = 0$: $3 - 6 = -3$. Put $y = 0$: $x + 1 = 2$.",
       "m": "A1",
       "rules": [
        [
         "Intercepts",
         "on the $x$-axis $y = 0$, and on the $y$-axis $x = 0$",
         "$x = 0$, then $y = 0$"
        ]
       ],
       "y": "Every point on an axis has no distance from that axis."
      },
      {
       "w": "[[plot -10 8 -8 12 | grid | rat -6,-1,3 | pt 0,-3 e (0, −3) | pt 1,0 se (1, 0)]]",
       "r": "Draw two branches that get close to the asymptotes.",
       "m": "A1"
      },
      {
       "k": "The left branch is above $y = 3$: at $x = -3$ the height is $3 + 3 = 6$."
      }
     ],
     "ans": "Branches about $x = -1$ and $y = 3$, through $(0, -3)$ and $(1, 0)$"
    }
   ],
   "marks": 5,
   "pages": [
    3,
    8
   ],
   "calc": false
  },
  {
   "id": "t3-b-s-f3",
   "type": "frq",
   "level": "On-level",
   "title": "Multiply",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 4,
     "text": "Simplify $\\dfrac{x^2 - x - 12}{x^2 - 9} \\cdot \\dfrac{2x^2 - 6x}{x^2 - 4x}$ and state the restrictions.",
     "sol": [
      {
       "p": "Nothing can cancel while there are sums. Factor all four parts, then look for equal factors on the top and bottom."
      },
      {
       "w": "$\\dfrac{(x - 4)(x + 3)}{(x - 3)(x + 3)} \\cdot \\dfrac{2x(x - 3)}{x(x - 4)}$",
       "r": "Factor each top and each bottom.",
       "m": "M1A1",
       "rules": [
        [
         "Factoring a trinomial",
         "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
         "product $-12$, sum $-1$"
        ],
        [
         "Difference of squares",
         "$(a + b)(a - b) = a^2 - b^2$",
         "$a = x$, $b = 3$"
        ]
       ],
       "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end.\nMultiplying out gives $a^2 - ab + ab - b^2$, and the two middle terms cancel."
      },
      {
       "w": "$= 2$",
       "r": "Cancel $x - 4$, $x + 3$, $x - 3$ and $x$.",
       "m": "A1",
       "rules": [
        [
         "Cancelling a common factor",
         "$\\dfrac{ac}{bc} = \\dfrac ab$ when $c \\ne 0$",
         "four factors are on both the top and the bottom"
        ]
       ],
       "y": "$\\dfrac cc = 1$, and multiplying by $1$ changes nothing. Only factors can cancel, never terms."
      },
      {
       "w": "$x \\ne \\pm3$, $x \\ne 0$, $x \\ne 4$",
       "r": "Use every factor that was on a bottom at the start.",
       "m": "A1",
       "rules": [
        [
         "Excluded values",
         "a denominator can never be $0$",
         "$(x - 3)(x + 3) \\ne 0$ and $x(x - 4) \\ne 0$"
        ]
       ],
       "y": "Division by $0$ has no value, because no number times $0$ gives back a number such as $5$."
      },
      {
       "k": "Try $x = 1$: $\\tfrac{-12}{-8} \\cdot \\tfrac{-4}{-3} = \\tfrac32 \\cdot \\tfrac43 = 2$."
      }
     ],
     "ans": "$2$, $x \\ne 0, 4, \\pm3$"
    }
   ],
   "marks": 4,
   "pages": [
    6,
    7
   ],
   "calc": false
  },
  {
   "id": "t3-b-s-f4",
   "type": "frq",
   "level": "On-level",
   "title": "Subtract",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 4,
     "text": "Simplify $\\dfrac{x}{x - 3} - \\dfrac{2}{x + 1}$ and state the restrictions.",
     "sol": [
      {
       "p": "The bottoms share nothing, so the common bottom is their product. Keep the second top in a bracket."
      },
      {
       "w": "$\\dfrac{x(x + 1)}{(x - 3)(x + 1)} - \\dfrac{2(x - 3)}{(x - 3)(x + 1)}$",
       "r": "Give each fraction the bottom $(x - 3)(x + 1)$.",
       "m": "M1A1",
       "rules": [
        [
         "Equivalent fractions",
         "$\\dfrac{a}{b} = \\dfrac{ak}{bk}$, for $k \\ne 0$",
         "$k = x + 1$ for the first and $k = x - 3$ for the second"
        ]
       ],
       "y": "Cutting every piece into $k$ smaller ones gives $k$ times as many pieces of the same whole."
      },
      {
       "w": "$= \\dfrac{x^2 + x - 2x + 6}{(x - 3)(x + 1)}$",
       "r": "Expand the tops. The last sign is plus: $-2 \\times (-3) = 6$.",
       "m": "M1",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "$-2$ multiplies $x - 3$"
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "w": "$= \\dfrac{x^2 - x + 6}{(x - 3)(x + 1)}$, $x \\ne 3, -1$",
       "r": "Combine the like terms and state the values that make a bottom $0$.",
       "m": "A1",
       "rules": [
        [
         "Excluded values",
         "a denominator can never be $0$",
         "$x - 3 \\ne 0$ and $x + 1 \\ne 0$"
        ]
       ],
       "y": "Division by $0$ has no value, because no number times $0$ gives back a number such as $5$."
      },
      {
       "k": "Use $x = 1$ as a test value. The question gives $-\\tfrac12 - 1$, and the answer gives $\\tfrac{6}{-4}$. They agree."
      }
     ],
     "ans": "$\\dfrac{x^2 - x + 6}{(x - 3)(x + 1)}$, $x \\ne 3, -1$"
    }
   ],
   "marks": 4,
   "pages": [
    8
   ],
   "calc": false
  },
  {
   "id": "t3-b-s-f5",
   "type": "frq",
   "level": "On-level",
   "title": "A sum of fractions on top",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 4,
     "text": "Simplify $\\dfrac{\\frac{1}{x} + \\frac{1}{3}}{x + 3}$ and state the restrictions.",
     "sol": [
      {
       "p": "The small fractions have the bottoms $x$ and $3$. Multiply the whole top and the whole bottom by $3x$ to clear them."
      },
      {
       "w": "$\\dfrac{3x\\left(\\frac{1}{x} + \\frac{1}{3}\\right)}{3x(x + 3)}$",
       "r": "Multiply the top and the bottom by $3x$.",
       "m": "M1",
       "rules": [
        [
         "Equivalent fractions",
         "$\\dfrac{a}{b} = \\dfrac{ak}{bk}$, for $k \\ne 0$",
         "$k = 3x$"
        ]
       ],
       "y": "Cutting every piece into $k$ smaller ones gives $k$ times as many pieces of the same whole."
      },
      {
       "w": "$= \\dfrac{3 + x}{3x(x + 3)}$",
       "r": "Multiply each small fraction: $\\tfrac{3x}{x} = 3$ and $\\tfrac{3x}{3} = x$.",
       "m": "A1",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "$3x$ multiplies both terms on the top"
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "w": "$= \\dfrac{1}{3x}$",
       "r": "Cancel $x + 3$. It is the same as $3 + x$.",
       "m": "A1",
       "rules": [
        [
         "Cancelling a common factor",
         "$\\dfrac{ac}{bc} = \\dfrac ab$ when $c \\ne 0$",
         "$c = x + 3$"
        ]
       ],
       "y": "$\\dfrac cc = 1$, and multiplying by $1$ changes nothing. Only factors can cancel, never terms."
      },
      {
       "w": "$x \\ne 0$, $x \\ne -3$",
       "r": "Use the bottoms of the first expression.",
       "m": "A1",
       "rules": [
        [
         "Excluded values",
         "a denominator can never be $0$",
         "$x$ and $x + 3$ are both on a bottom"
        ]
       ],
       "y": "Division by $0$ has no value, because no number times $0$ gives back a number such as $5$."
      },
      {
       "k": "Try $x = 3$: the top is $\\tfrac23$ and the bottom is $6$, which gives $\\tfrac19 = \\tfrac{1}{3(3)}$."
      }
     ],
     "ans": "$\\dfrac{1}{3x}$, $x \\ne 0, -3$"
    }
   ],
   "marks": 4,
   "pages": [
    9
   ],
   "calc": false
  },
  {
   "id": "t3-b-s-f6",
   "type": "frq",
   "level": "On-level",
   "title": "Test the answers",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 5,
     "text": "Solve $\\dfrac{x}{x + 1} + \\dfrac{2}{x - 3} = \\dfrac{8}{x^2 - 2x - 3}$.",
     "sol": [
      {
       "p": "Factor the last bottom: it is probably the product of the other two. Then one multiplication clears everything."
      },
      {
       "w": "$x^2 - 2x - 3 = (x + 1)(x - 3)$, so $x \\ne -1$ and $x \\ne 3$",
       "r": "Factor the bottom and write down the values that are not allowed.",
       "m": "M1",
       "rules": [
        [
         "Excluded values",
         "a denominator can never be $0$",
         "$x + 1 \\ne 0$ and $x - 3 \\ne 0$"
        ]
       ],
       "y": "Division by $0$ has no value, because no number times $0$ gives back a number such as $5$."
      },
      {
       "w": "$x(x - 3) + 2(x + 1) = 8$",
       "r": "Multiply every term by $(x + 1)(x - 3)$.",
       "m": "M1",
       "rules": [
        [
         "Least common denominator",
         "multiply every term by the smallest number that all the denominators divide into",
         "$(x + 1)(x - 3)$"
        ]
       ],
       "y": "Each denominator divides into that number, so every fraction turns into a whole amount."
      },
      {
       "w": "$x^2 - x - 6 = 0$",
       "r": "Expand, combine $-3x + 2x$, then subtract $8$.",
       "m": "A1",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "$x$ multiplies $x - 3$, and $2$ multiplies $x + 1$"
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "w": "$(x - 3)(x + 2) = 0$, so $x = 3$ or $x = -2$",
       "r": "Factor and set each factor equal to $0$.",
       "m": "A1",
       "rules": [
        [
         "Zero product property",
         "if $pq = 0$, then $p = 0$ or $q = 0$",
         "$x - 3 = 0$ or $x + 2 = 0$"
        ]
       ],
       "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
      },
      {
       "w": "$x = -2$ only",
       "r": "Reject $x = 3$, because it makes two of the bottoms $0$.",
       "m": "R1"
      },
      {
       "k": "The fractions on the left are $2$ and $-\\tfrac25$ at $x = -2$. They add to $\\tfrac85$, and the right side is $\\tfrac85$ too."
      }
     ],
     "ans": "$x = -2$"
    }
   ],
   "marks": 5,
   "pages": [
    10
   ],
   "calc": true
  },
  {
   "id": "t3-b-s-f8",
   "type": "frq",
   "level": "On-level",
   "title": "A deer population",
   "stem": "A herd of deer is modeled by $P(t) = 400 - \\dfrac{k}{t + 5}$, where $t$ is in years. At the start there are $160$ deer.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find $k$.",
     "sol": [
      {
       "p": "\"At the start\" gives a known point, $t = 0$ and $P = 160$."
      },
      {
       "w": "$160 = 400 - \\dfrac{k}{5}$",
       "r": "Substitute $t = 0$ and $P = 160$.",
       "m": "M1"
      },
      {
       "w": "$k = 1200$",
       "r": "Solve for $k$.",
       "m": "A1"
      },
      {
       "k": "With $k = 1200$ the model starts at the $160$ deer the question gives."
      }
     ],
     "ans": "$k = 1200$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "After how many years are there $340$ deer?",
     "sol": [
      {
       "p": "With $k$ known, the population is given and the time is wanted."
      },
      {
       "w": "$\\dfrac{1200}{t + 5} = 60$",
       "r": "Set $P(t) = 340$ and rearrange.",
       "m": "M1"
      },
      {
       "w": "$t = 15$ years",
       "r": "Multiply up and solve.",
       "m": "A1",
       "rules": [
        [
         "Cross multiplication",
         "if $\\dfrac ab = \\dfrac cd$, then $ad = bc$",
         "$\\dfrac{1200}{t + 5} = \\dfrac{60}{1}$"
        ]
       ],
       "y": "Multiply both sides by $bd$ and each denominator cancels."
      },
      {
       "k": "After $15$ years the herd is short of $400$ by a twentieth of $1200$, which is $60$."
      }
     ],
     "ans": "$15$ years"
    },
    {
     "label": "c",
     "marks": 3,
     "text": "State the range of $P$ for $t \\ge 0$, and interpret the horizontal asymptote.",
     "sol": [
      {
       "p": "Find the value at the start, then the value the fraction leaves behind after a long time."
      },
      {
       "w": "$160 \\le P < 400$",
       "r": "The herd starts at $160$ and rises.",
       "m": "A1A1",
       "rules": [
        [
         "Reciprocal function",
         "$y = \\dfrac{a}{x - h} + k$ has asymptotes $x = h$ and $y = k$",
         "$a = -1200$, $h = -5$, $k = 400$"
        ]
       ],
       "y": "At $x = h$ the denominator is $0$. Far from $h$ the fraction gets close to $0$, which leaves $k$."
      },
      {
       "w": "The herd levels off near $400$ deer and the model never reaches that number",
       "r": "Say what $y = 400$ means.",
       "m": "R1"
      },
      {
       "f": "[[plot 0 60 0 450 | fn 400-1200/(x+5) ; 0 60 | ha 400 | pt 0,160 e (0, 160) | pt 15,340 se (15, 340) | step 10 100 | xl years t | yl deer]]",
       "c": "The curve rises towards 400."
      },
      {
       "k": "$P(115) = 400 - 10 = 390$, still below $400$."
      }
     ],
     "ans": "$160 \\le P < 400$; the herd approaches $400$"
    }
   ],
   "marks": 7,
   "pages": [
    12
   ],
   "calc": true
  },
  {
   "id": "t3-b-s-f7",
   "type": "frq",
   "level": "Multistage",
   "title": "Salt in a tank",
   "stem": "A tank holds salt water. When $x$ liters of weaker salt water are added, the concentration, in grams per liter, is $c(x) = \\dfrac{60}{x + 4} + 2$, where $x \\ge 0$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find $c(6)$.",
     "sol": [
      {
       "p": "The input is the number of liters added. Work out the bottom of the fraction first."
      },
      {
       "w": "$c(6) = \\dfrac{60}{6 + 4} + 2$",
       "r": "Put in $x = 6$.",
       "m": "M1",
       "rules": [
        [
         "Function notation",
         "$f(a)$ is the output when the input is $a$",
         "the input is $6$ liters"
        ]
       ],
       "y": "The brackets name what goes into the rule."
      },
      {
       "w": "$= 6 + 2 = 8$ grams per liter",
       "r": "Divide, then add.",
       "m": "A1"
      },
      {
       "k": "At the start $c(0) = 15 + 2 = 17$, so $8$ is lower, as it should be after adding weaker water."
      }
     ],
     "ans": "$8$ grams per liter"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "How many liters are added when the concentration is $5$ grams per liter?",
     "sol": [
      {
       "p": "The output is known. Subtract the $2$ first, so that the fraction stands alone."
      },
      {
       "w": "$\\dfrac{60}{x + 4} = 3$",
       "r": "Set $c(x) = 5$ and subtract $2$.",
       "m": "M1"
      },
      {
       "w": "$60 = 3(x + 4)$",
       "r": "Multiply both sides by $x + 4$.",
       "m": "M1",
       "rules": [
        [
         "Scaling an equation",
         "multiplying both sides by the same nonzero number keeps the solutions",
         "both sides are multiplied by $x + 4$"
        ]
       ],
       "y": "A balance stays level when everything on both sides is scaled alike."
      },
      {
       "w": "$x + 4 = 20$, so $x = 16$ liters",
       "r": "Divide by $3$ and subtract $4$.",
       "m": "A1"
      },
      {
       "k": "With $16$ liters the bottom is $20$, so the concentration is $3 + 2$, which is $5$."
      }
     ],
     "ans": "$16$ liters"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Interpret the horizontal asymptote of $c$.",
     "sol": [
      {
       "p": "Think about what the fraction does when $x$ becomes very large."
      },
      {
       "w": "$\\dfrac{60}{x + 4} \\to 0$, so $c \\to 2$",
       "r": "Divide $60$ by larger and larger numbers.",
       "m": "M1",
       "rules": [
        [
         "Reciprocal function",
         "$y = \\dfrac{a}{x - h} + k$ has asymptotes $x = h$ and $y = k$",
         "$k = 2$"
        ]
       ],
       "y": "At $x = h$ the denominator is $0$. Far from $h$ the fraction gets close to $0$, which leaves $k$."
      },
      {
       "w": "After a lot of water is added, the concentration gets close to $2$ grams per liter",
       "r": "Say what it means for the tank.",
       "m": "R1"
      },
      {
       "f": "[[plot 0 60 0 20 | fn 60/(x+4)+2 ; 0 60 | ha 2 | pt 16,5 ne (16, 5) | step 10 5 | xl x (liters added) | yl c (g/L)]]",
       "c": ""
      },
      {
       "k": "$c(596) = 0.1 + 2 = 2.1$, which is close to $2$ but still above it."
      }
     ],
     "ans": "The concentration approaches $2$ grams per liter"
    },
    {
     "label": "d",
     "marks": 2,
     "text": "Find $c^{-1}(x)$ and say what it gives.",
     "sol": [
      {
       "p": "Swap the letters, then undo the $+2$, the division and the $+4$."
      },
      {
       "w": "$x - 2 = \\dfrac{60}{y + 4}$, so $c^{-1}(x) = \\dfrac{60}{x - 2} - 4$",
       "r": "Swap $x$ and $y$, subtract $2$, then solve for $y$.",
       "m": "A1",
       "rules": [
        [
         "Inverse points",
         "$(a, b)$ on $f$ means $(b, a)$ on $f^{-1}$",
         "the input and output change places"
        ]
       ],
       "y": "The inverse runs the function backwards, so what went in now comes out."
      },
      {
       "w": "It gives the liters to add for a concentration of $x$ grams per liter",
       "r": "Exchange the meanings of the input and the output.",
       "m": "R1"
      },
      {
       "k": "With $6$ liters the concentration is $8$. Put $8$ into the inverse: $\\tfrac{60}{6} - 4$ gives $6$ liters back."
      }
     ],
     "ans": "$c^{-1}(x) = \\dfrac{60}{x - 2} - 4$; the liters to add for a concentration $x$"
    }
   ],
   "marks": 9,
   "pages": [
    3,
    10,
    11
   ],
   "calc": true
  }
 ]
};
