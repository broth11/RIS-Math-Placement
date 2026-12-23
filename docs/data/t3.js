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
       "ok": false
      },
      {
       "t": "$y = 6x$",
       "fb": "This is direct variation.",
       "ok": false
      },
      {
       "t": "$y = x + 6$",
       "fb": "This is neither.",
       "ok": false
      },
      {
       "t": "$y = \\dfrac{6}{x}$",
       "fb": "The product $xy$ is constant.",
       "ok": true
      }
     ],
     "sol": [
      {
       "f": "[[plot 0 13 0 13 | fn 6/x ; 0.4 13 | fd x]]",
       "c": "The solid curve is y = 6/x. The dashed line shows direct variation."
      },
      {
       "w": "$xy = 6$",
       "r": "A constant product means inverse variation."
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
       "ok": false
      },
      {
       "t": "Neither",
       "fb": "The products are equal.",
       "ok": false
      },
      {
       "t": "Direct",
       "fb": "The ratio $\\tfrac yx$ changes.",
       "ok": false
      },
      {
       "t": "Inverse",
       "fb": "Each product is $24$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "f": "[[plot 0 10 0 14 | fd 24/x ; 1.6 10 | dots 2,12 3,8 4,6]]",
       "c": "The points lie on y = 24/x."
      },
      {
       "w": "$2 \\cdot 12 = 3 \\cdot 8 = 4 \\cdot 6 = 24$",
       "r": "Test the products."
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
       "ok": false
      },
      {
       "t": "A line not through the origin",
       "fb": "Then $y = 0$ would not give $x = 0$.",
       "ok": false
      },
      {
       "t": "A curve with two branches",
       "fb": "That is inverse variation.",
       "ok": false
      },
      {
       "t": "A straight line through the origin",
       "fb": "$y = kx$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "f": "[[plot 0 6 0 14 | fn 2x | pt 0,0 ne]]",
       "c": "An example, y = 2x."
      },
      {
       "w": "$y = kx$ gives $(0, 0)$",
       "r": "A line through the origin."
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
         "w": "Inverse",
         "r": "The product is constant.",
         "m": "A1"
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
         "w": "Direct",
         "r": "It has the form $y = kx$.",
         "m": "A1"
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
         "w": "Neither",
         "r": "The line does not pass through the origin.",
         "m": "A1"
        },
        {
         "f": "[[plot -3 4 -3 10 | grid | line 3,2 | pt 0,2 e (0, 2)]]",
         "c": "The line does not pass through the origin."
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
         "w": "$1 \\cdot 20 = 2 \\cdot 10 = 4 \\cdot 5 = 5 \\cdot 4 = 20$",
         "r": "Work out each product.",
         "m": "M1"
        },
        {
         "w": "Inverse variation",
         "r": "The product $xy$ is constant.",
         "m": "R1"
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
         "w": "$y = \\dfrac{20}{8}$",
         "r": "Use $y = \\tfrac{20}{x}$.",
         "m": "M1"
        },
        {
         "w": "$y = \\dfrac52$",
         "r": "Simplify the fraction.",
         "m": "A1"
        },
        {
         "f": "[[plot 0 10 0 22 | fd 20/x ; 0.9 10 | dots 1,20 2,10 4,5 5,4 | pt 8,2.5 ne (8, 2.5)]]",
         "c": ""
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
         "w": "$k = 6 \\times 10 = 60$ worker-days",
         "r": "The product is constant.",
         "m": "M1"
        },
        {
         "w": "$d = \\dfrac{60}{15}$",
         "r": "Divide by the new number of workers.",
         "m": "M1"
        },
        {
         "w": "$4$ days",
         "r": "State the answer.",
         "m": "A1"
        },
        {
         "f": "[[plot 0 20 0 16 | fn 60/x ; 3.7 20 | pt 6,10 ne (6, 10) | pt 15,4 ne (15, 4) | xl workers | yl days]]",
         "c": ""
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
       "ok": false
      },
      {
       "t": "$\\dfrac{9}{4}$",
       "fb": "That is for direct variation.",
       "ok": false
      },
      {
       "t": "$36$",
       "fb": "$k = xy$.",
       "ok": true
      },
      {
       "t": "$13$",
       "fb": "Adding is not used.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$k = 4 \\times 9 = 36$",
       "r": "Multiply the pair."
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
       "ok": false
      },
      {
       "t": "$y = 5x$",
       "fb": "$45 = 5 \\times 9$.",
       "ok": true
      },
      {
       "t": "$y = \\dfrac{x}{5}$",
       "fb": "This gives $\\tfrac95$ at $x = 9$.",
       "ok": false
      },
      {
       "t": "$y = x + 36$",
       "fb": "A sum is not variation.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$\\dfrac yx = 5$",
       "r": "The ratio is constant."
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
       "ok": false
      },
      {
       "t": "It is halved",
       "fb": "The product stays fixed.",
       "ok": true
      },
      {
       "t": "It decreases by $2$",
       "fb": "The change is a factor, not a difference.",
       "ok": false
      },
      {
       "t": "It is doubled",
       "fb": "That is direct variation.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[plot 0 12 0 14 | fn 24/x ; 1.7 12 | guide 3,0 3,8 | guide 6,0 6,4 | pt 3,8 ne (3, 8) | pt 6,4 ne (6, 4)]]",
       "c": "An example, y = 24/x: x doubles from 3 to 6, and y halves from 8 to 4."
      },
      {
       "w": "$y_2 = \\dfrac{k}{2x} = \\dfrac12 y_1$",
       "r": "Substitute $2x$."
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
         "w": "$k = 8 \\times 7 = 56$",
         "r": "Multiply $x$ and $y$.",
         "m": "M1"
        },
        {
         "w": "$y = \\dfrac{56}{x}$",
         "r": "Write the model.",
         "m": "A1"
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
         "w": "$y = 13x$",
         "r": "$k = 52 \\div 4 = 13$.",
         "m": "M1"
        },
        {
         "w": "$y = 390$",
         "r": "Replace $x$ with $30$.",
         "m": "A1"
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
         "w": "A straight line through the origin with slope $13$",
         "r": "Direct variation.",
         "m": "A1"
        },
        {
         "f": "[[plot 0 10 0 130 | fn 13x | pt 4,52 nw (4, 52)]]",
         "c": ""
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
         "w": "$k = 120 \\times 3 = 360$",
         "r": "Find the constant.",
         "m": "M1"
        },
        {
         "w": "$360 = P \\times 4.5$",
         "r": "Use $PV = k$.",
         "m": "M1"
        },
        {
         "w": "$P = 80$ kPa",
         "r": "Divide by $4.5$.",
         "m": "A1"
        },
        {
         "f": "[[plot 0 10 0 250 | fn 360/x ; 1.4 10 | pt 3,120 ne (3, 120) | pt 4.5,80 ne (4.5, 80) | xl volume V (L) | yl pressure P (kPa)]]",
         "c": ""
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
         "w": "$P = \\dfrac{k}{3V}$",
         "r": "Replace $V$ with $3V$.",
         "m": "M1"
        },
        {
         "w": "$P$ is divided by $3$",
         "r": "The product is fixed.",
         "m": "A1"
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
       "ok": false
      },
      {
       "t": "$x = 5$",
       "fb": "$x + 5 = 0$ gives $-5$.",
       "ok": false
      },
      {
       "t": "$x = 7$",
       "fb": "The numerator does not set the asymptote.",
       "ok": false
      },
      {
       "t": "$x = -5$",
       "fb": "The denominator is zero there.",
       "ok": true
      }
     ],
     "sol": [
      {
       "f": "[[plot -15 6 -9 7 | grid | rat 7,-5,-2 | tag -5,5 w x = −5]]",
       "c": ""
      },
      {
       "w": "$x + 5 = 0$",
       "r": "Set the denominator to zero."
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
       "ok": false
      },
      {
       "t": "$y = -5$",
       "fb": "This comes from the denominator.",
       "ok": false
      },
      {
       "t": "$y = 0$",
       "fb": "The $-2$ shifts the graph down.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[plot -15 6 -9 7 | grid | rat 7,-5,-2 | tag 3,-2 s y = −2]]",
       "c": ""
      },
      {
       "w": "$\\dfrac{7}{x+5} \\to 0$ so $y \\to -2$",
       "r": "As $x$ grows."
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
       "ok": false
      },
      {
       "t": "I and II",
       "fb": "A reciprocal graph is not in only upper quadrants.",
       "ok": false
      },
      {
       "t": "III and IV",
       "fb": "It is in II for negative $x$.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[plot -6 6 -4.5 4.5 | grid | rat -2,0,0]]",
       "c": "The graph of y = −2/x."
      },
      {
       "w": "$x > 0$ gives $y < 0$",
       "r": "Opposite signs."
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
         "w": "$x = 1$",
         "r": "Zero denominator.",
         "m": "A1"
        },
        {
         "w": "$y = -2$",
         "r": "The constant added.",
         "m": "A1"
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
         "w": "Domain: all real $x \\ne 1$",
         "r": "The function is undefined at $1$.",
         "m": "A1"
        },
        {
         "w": "Range: all real $y \\ne -2$",
         "r": "The fraction is never $0$.",
         "m": "A1"
        },
        {
         "f": "[[plot -6 8 -8 5 | grid | rat 3,1,-2 | tag 1,-7 e x = 1 | tag 6,-2 s y = −2]]",
         "c": ""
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
         "w": "$g(0) = \\dfrac{-4}{-1} + 2 = 6$",
         "r": "Set $x = 0$.",
         "m": "A1"
        },
        {
         "w": "$\\dfrac{-4}{x - 1} = -2$ gives $x = 3$",
         "r": "Set $g(x) = 0$.",
         "m": "A1"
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
         "w": "Asymptotes $x = 1$ and $y = 2$",
         "r": "Draw them dashed.",
         "m": "M1"
        },
        {
         "w": "Negative numerator, so branches are upper left and lower right",
         "r": "Use the sign of $a$.",
         "m": "R1"
        },
        {
         "w": "[[plot -6 8 -6 10 | grid | rat -4,1,2 | pt 0,6 w (0, 6) | pt 3,0 se (3, 0) | tag 1,9 e x = 1 | tag -5,2 s y = 2]]",
         "r": "Draw both branches.",
         "m": "A1"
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
         "w": "Reflection in the $x$-axis",
         "r": "The numerator is negative.",
         "m": "A1"
        },
        {
         "w": "Vertical stretch by factor $5$",
         "r": "$|a| = 5$.",
         "m": "A1"
        },
        {
         "w": "Shift $2$ left",
         "r": "$x + 2$.",
         "m": "A1"
        },
        {
         "w": "Shift $3$ down",
         "r": "$k = -3$.",
         "m": "A1"
        },
        {
         "f": "[[plot -11 7 -11 7 | grid | rat -5,-2,-3 | tag -2,-8 w x = −2 | tag 5,-3 n y = −3]]",
         "c": ""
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
   "n": 4,
   "title": "Rewriting a linear over linear",
   "skills": "3.04",
   "topic": "Graphs",
   "uses": [
    3
   ],
   "goal": "Divide $\\dfrac{ax + b}{cx + d}$ to find the transformed reciprocal form.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "t3-p4-m1",
     "type": "mcq",
     "kind": "First step",
     "stem": "How do you rewrite $\\dfrac{2x + 5}{x + 1}$?",
     "opts": [
      {
       "t": "Cancel the $x$",
       "fb": "$x$ is not a factor.",
       "ok": false
      },
      {
       "t": "Multiply by $x$",
       "fb": "That changes the function.",
       "ok": false
      },
      {
       "t": "Cancel $5$ and $1$",
       "fb": "Terms are not factors.",
       "ok": false
      },
      {
       "t": "Write $2x + 5 = 2(x + 1) + 3$",
       "fb": "This gives $2 + \\tfrac{3}{x+1}$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "f": "[[plot -7 6 -4 8 | grid | rat 3,-1,2]]",
       "c": "The graph of y = 2 + 3/(x + 1)."
      },
      {
       "w": "$\\dfrac{2(x+1) + 3}{x+1} = 2 + \\dfrac{3}{x+1}$",
       "r": "Split the fraction."
      }
     ],
     "marks": 1
    },
    {
     "id": "t3-p4-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "What is the horizontal asymptote of $y = \\dfrac{6x - 1}{2x + 4}$?",
     "opts": [
      {
       "t": "$y = 3$",
       "fb": "Ratio of leading coefficients $\\tfrac62$.",
       "ok": true
      },
      {
       "t": "$y = 6$",
       "fb": "The denominator also has a leading coefficient.",
       "ok": false
      },
      {
       "t": "$y = -2$",
       "fb": "This is the vertical asymptote value of $x$.",
       "ok": false
      },
      {
       "t": "$y = -\\tfrac14$",
       "fb": "This is the $y$-intercept.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[plot -12 9 -7 12 | grid | rat -6.5,-2,3 | tag 6,3 n y = 3]]",
       "c": ""
      },
      {
       "w": "$\\dfrac{6x}{2x} = 3$",
       "r": "Large $x$ makes the constants unimportant."
      }
     ],
     "marks": 1
    },
    {
     "id": "t3-p4-m3",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "What is the vertical asymptote of $y = \\dfrac{6x - 1}{2x + 4}$?",
     "opts": [
      {
       "t": "$x = -4$",
       "fb": "Divide by $2$ as well.",
       "ok": false
      },
      {
       "t": "$x = -2$",
       "fb": "$2x + 4 = 0$.",
       "ok": true
      },
      {
       "t": "$x = 2$",
       "fb": "The sign is wrong.",
       "ok": false
      },
      {
       "t": "$x = \\tfrac16$",
       "fb": "This is the zero.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[plot -12 9 -7 12 | grid | rat -6.5,-2,3 | tag -2,-5 w x = −2]]",
       "c": ""
      },
      {
       "w": "$2x + 4 = 0$",
       "r": "Denominator zero."
      }
     ],
     "marks": 1
    },
    {
     "id": "t3-p4-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Split the fraction",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Write $f(x) = \\dfrac{3x + 7}{x + 2}$ in the form $k + \\dfrac{a}{x - h}$.",
       "sol": [
        {
         "w": "$3x + 7 = 3(x + 2) + 1$",
         "r": "Match the denominator.",
         "m": "M1"
        },
        {
         "w": "$\\dfrac{3(x+2)}{x+2} + \\dfrac{1}{x+2}$",
         "r": "Split into two fractions.",
         "m": "M1"
        },
        {
         "w": "$f(x) = 3 + \\dfrac{1}{x + 2}$",
         "r": "Simplify the first.",
         "m": "A1"
        }
       ],
       "ans": "$3 + \\dfrac{1}{x+2}$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "State the asymptotes.",
       "sol": [
        {
         "w": "$x = -2$",
         "r": "Denominator zero.",
         "m": "A1"
        },
        {
         "w": "$y = 3$",
         "r": "The constant term.",
         "m": "A1"
        },
        {
         "f": "[[plot -8 5 -4 10 | grid | rat 1,-2,3 | tag -2,-2 e x = −2 | tag 3.5,3 s y = 3]]",
         "c": ""
        }
       ],
       "ans": "$x = -2$, $y = 3$"
      }
     ],
     "marks": 5
    },
    {
     "id": "t3-p4-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Negative result",
     "stem": "$g(x) = \\dfrac{2x - 7}{x - 2}$",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Rewrite $g$ in transformed form.",
       "sol": [
        {
         "w": "$2x - 7 = 2(x - 2) - 3$",
         "r": "Write the numerator using the denominator.",
         "m": "M1"
        },
        {
         "w": "$\\dfrac{2(x - 2)}{x - 2} - \\dfrac{3}{x - 2}$",
         "r": "Split.",
         "m": "M1"
        },
        {
         "w": "$g(x) = 2 - \\dfrac{3}{x - 2}$",
         "r": "Divide out the common factors.",
         "m": "A1"
        }
       ],
       "ans": "$g(x) = \\dfrac{-3}{x-2} + 2$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the intercepts.",
       "sol": [
        {
         "w": "$g(0) = \\dfrac72$",
         "r": "Set $x = 0$.",
         "m": "A1"
        },
        {
         "w": "$2x - 7 = 0$ gives $x = \\dfrac72$",
         "r": "Numerator zero.",
         "m": "A1"
        },
        {
         "f": "[[plot -5 9 -5 8 | grid | rat -3,2,2 | pt 0,3.5 w (0, 7/2) | pt 3.5,0 se (7/2, 0)]]",
         "c": ""
        }
       ],
       "ans": "$\\left(0,\\tfrac72\\right)$, $\\left(\\tfrac72, 0\\right)$"
      }
     ],
     "marks": 5
    },
    {
     "id": "t3-p4-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Leading coefficient",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "Write $h(x) = \\dfrac{4x + 1}{2x - 6}$ as $k + \\dfrac{a}{x - 3}$.",
       "sol": [
        {
         "w": "$4x + 1 = 2(2x - 6) + 13$",
         "r": "Divide: $2(2x - 6) = 4x - 12$.",
         "m": "M1"
        },
        {
         "w": "$h(x) = 2 + \\dfrac{13}{2x - 6}$",
         "r": "Split the fraction.",
         "m": "M1"
        },
        {
         "w": "$\\dfrac{13}{2(x - 3)}$",
         "r": "Factor the $2$ out of the denominator.",
         "m": "A1"
        },
        {
         "w": "$h(x) = 2 + \\dfrac{13/2}{x - 3}$",
         "r": "Write in the requested form.",
         "m": "A1"
        },
        {
         "f": "[[plot -9 14 -9 13 | grid | rat 6.5,3,2 | tag 3,-7 e x = 3 | tag 11,2 s y = 2]]",
         "c": ""
        }
       ],
       "ans": "$h(x) = 2 + \\dfrac{13/2}{x-3}$"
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
    4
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
       "ok": false
      },
      {
       "t": "A hole",
       "fb": "The factor cancels.",
       "ok": true
      },
      {
       "t": "An $x$-intercept",
       "fb": "The function is undefined there.",
       "ok": false
      },
      {
       "t": "A vertical asymptote",
       "fb": "That needs a factor left in the denominator.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[plot -10 7 -5 7 | grid | rat -2,-3,1 | open 2,0.6 | tag 2,0.6 ne hole]]",
       "c": "After the common factor cancels, one point is missing at x = 2."
      },
      {
       "w": "$(x - 2)$ cancels but $x \\ne 2$",
       "r": "A removable break."
      }
     ],
     "marks": 1
    },
    {
     "id": "t3-p5-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "For the same $f$, what is the vertical asymptote?",
     "opts": [
      {
       "t": "$x = -3$",
       "fb": "This factor stays in the denominator.",
       "ok": true
      },
      {
       "t": "$x = 3$",
       "fb": "The sign is wrong.",
       "ok": false
      },
      {
       "t": "$x = -1$",
       "fb": "That is the zero.",
       "ok": false
      },
      {
       "t": "$x = 2$",
       "fb": "That is a hole.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[plot -10 7 -5 7 | grid | rat -2,-3,1 | open 2,0.6 | tag -3,-4 w x = −3]]",
       "c": ""
      },
      {
       "w": "$x + 3 = 0$",
       "r": "Remaining denominator factor."
      }
     ],
     "marks": 1
    },
    {
     "id": "t3-p5-m3",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "For the same $f$, what is $f(x)$ approaching as $x \\to \\infty$?",
     "opts": [
      {
       "t": "$-\\tfrac13$",
       "fb": "That is $f(0)$.",
       "ok": false
      },
      {
       "t": "$\\infty$",
       "fb": "The degrees are equal.",
       "ok": false
      },
      {
       "t": "$1$",
       "fb": "Degrees match with leading coefficients $1$.",
       "ok": true
      },
      {
       "t": "$0$",
       "fb": "The top has the same degree.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[plot -14 14 -6 8 | grid | rat -2,-3,1 | open 2,0.6 | tag 10,1 n y = 1]]",
       "c": "Far to the right, the graph gets close to y = 1."
      },
      {
       "w": "$\\dfrac{x^2}{x^2} = 1$",
       "r": "Compare leading terms."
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
         "w": "$f(x) = 0$ when $x = 3$",
         "r": "Numerator zero.",
         "m": "A1"
        },
        {
         "w": "$f(0) = -3$",
         "r": "Substitute $x = 0$.",
         "m": "A1"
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
         "w": "$x = -1$",
         "r": "Denominator zero.",
         "m": "A1"
        },
        {
         "w": "$y = 1$",
         "r": "Equal degrees, ratio $1$.",
         "m": "A1"
        },
        {
         "f": "[[plot -8 7 -6 8 | grid | rat -4,-1,1 | pt 3,0 se (3, 0) | pt 0,-3 e (0, −3)]]",
         "c": ""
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
         "w": "$\\dfrac{(x - 2)(x + 2)}{(x - 2)(x + 1)}$",
         "r": "Factor top and bottom.",
         "m": "M1"
        },
        {
         "w": "$\\dfrac{x + 2}{x + 1}$ for $x \\ne 2$",
         "r": "Cancel the common factor.",
         "m": "M1"
        },
        {
         "w": "Hole at $\\left(2, \\tfrac43\\right)$",
         "r": "Substitute $x = 2$ in the simplified form.",
         "m": "A1"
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
         "w": "$x = -1$",
         "r": "Remaining denominator factor.",
         "m": "A1"
        },
        {
         "w": "$y = 1$",
         "r": "Ratio of leading coefficients.",
         "m": "A1"
        },
        {
         "w": "$(-2, 0)$",
         "r": "Set the simplified numerator to zero.",
         "m": "A1"
        },
        {
         "f": "[[plot -7 7 -5 7 | grid | rat 1,-1,1 | open 2,1.333 | tag 2,1.333 ne (2, 4/3) | pt -2,0 sw (−2, 0)]]",
         "c": ""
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
         "w": "$\\dfrac{(x - 3)(x + 3)}{(x - 3)(x - 2)} = \\dfrac{x + 3}{x - 2}$, $x \\ne 3$",
         "r": "Factor and cancel.",
         "m": "M1"
        },
        {
         "w": "Hole at $(3, 6)$, asymptotes $x = 2$, $y = 1$",
         "r": "Substitute $x = 3$ in the simplified form.",
         "m": "A1"
        },
        {
         "w": "Intercepts $(-3, 0)$ and $\\left(0, -\\tfrac32\\right)$",
         "r": "Use the simplified form.",
         "m": "A1"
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
         "w": "Two branches around $x = 2$ and $y = 1$",
         "r": "Since $h(x) = 1 + \\tfrac{5}{x - 2}$.",
         "m": "M1"
        },
        {
         "w": "[[plot -6 8 -8 10 | grid | rat 5,2,1 | open 3,6 | tag 3,6 ne (3, 6) | pt -3,0 sw (−3, 0) | pt 0,-1.5 w (0, −3/2)]]",
         "r": "Mark the hole with an open circle.",
         "m": "A1"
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
       "ok": false
      },
      {
       "t": "Divide by $x^2$",
       "fb": "This does not simplify the fraction.",
       "ok": false
      },
      {
       "t": "Cancel the $x^2$ terms",
       "fb": "Terms cannot be cancelled.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$\\dfrac{x(x - 7)}{(x - 7)(x + 3)}$",
       "r": "Factor first."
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
       "ok": false
      },
      {
       "t": "$7$ and $-3$",
       "fb": "Use the original denominator.",
       "ok": true
      },
      {
       "t": "$-7$ and $3$",
       "fb": "The signs are wrong.",
       "ok": false
      },
      {
       "t": "$-3$ only",
       "fb": "$7$ also makes the original undefined.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$(x - 7)(x + 3) = 0$",
       "r": "Before cancelling."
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
       "ok": false
      },
      {
       "t": "$\\dfrac{x + 6}{x + 2}$",
       "fb": "There is no common factor.",
       "ok": false
      },
      {
       "t": "$\\dfrac{3x + 6}{x + 2}$",
       "fb": "$3x + 6 = 3(x + 2)$.",
       "ok": true
      },
      {
       "t": "$\\dfrac{x}{x + 1}$",
       "fb": "$x$ is a term, not a factor, below.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$\\dfrac{3(x + 2)}{x + 2} = 3$",
       "r": "Common factor."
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
         "w": "$\\dfrac{3x(2x + 3)}{3x}$",
         "r": "Factor the numerator.",
         "m": "M1"
        },
        {
         "w": "$2x + 3$",
         "r": "Cancel $3x$.",
         "m": "A1"
        },
        {
         "w": "$x \\ne 0$",
         "r": "The original denominator is $3x$.",
         "m": "A1"
        },
        {
         "f": "[[plot -4 4 -4 9 | grid | line 2,3 | open 0,3]]",
         "c": "The graph is the line y = 2x + 3 with the point at x = 0 missing."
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
       "text": "Simplify $\\dfrac{x^2 + 4x}{x^2 - 3x - 28}$, with restrictions.",
       "sol": [
        {
         "w": "$\\dfrac{x(x + 4)}{(x - 7)(x + 4)}$",
         "r": "Factor both.",
         "m": "M1A1"
        },
        {
         "w": "$\\dfrac{x}{x - 7}$",
         "r": "Cancel $x + 4$.",
         "m": "A1"
        },
        {
         "w": "$x \\ne 7, -4$",
         "r": "Values that make the original denominator zero.",
         "m": "A1"
        }
       ],
       "ans": "$\\dfrac{x}{x-7}$, $x \\ne 7, -4$"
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
         "w": "$\\dfrac{(3 - x)(3 + x)}{(x + 4)(x - 3)}$",
         "r": "Factor the top and the bottom.",
         "m": "M1"
        },
        {
         "w": "$3 - x = -(x - 3)$",
         "r": "Make the factors match.",
         "m": "M1"
        },
        {
         "w": "$-\\dfrac{x + 3}{x + 4}$",
         "r": "Cancel $x - 3$.",
         "m": "A1"
        },
        {
         "w": "$x \\ne 3, -4$",
         "r": "From the original denominator.",
         "m": "A1"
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
       "ok": false
      },
      {
       "t": "Multiply by $\\dfrac dc$",
       "fb": "Use the reciprocal of the divisor.",
       "ok": true
      },
      {
       "t": "Divide the numerators only",
       "fb": "Both parts change.",
       "ok": false
      },
      {
       "t": "Flip the first fraction",
       "fb": "Only the second is flipped.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$\\dfrac ab \\cdot \\dfrac dc$",
       "r": "Keep, change, flip."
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
       "ok": false
      },
      {
       "t": "$1$ only",
       "fb": "$3$ makes the divisor undefined.",
       "ok": false
      },
      {
       "t": "$1$ and $3$",
       "fb": "The divisor's numerator cannot be zero either.",
       "ok": false
      },
      {
       "t": "$1, 3$ and $-2$",
       "fb": "$x + 2$ is in the denominator after flipping.",
       "ok": true
      }
     ],
     "sol": [
      {
       "w": "$x - 1$, $x - 3$, $x + 2 \\ne 0$",
       "r": "All denominators."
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
       "ok": false
      },
      {
       "t": "$\\dfrac{32}{x^3}$",
       "fb": "This multiplies the wrong parts.",
       "ok": false
      },
      {
       "t": "$2x$",
       "fb": "The $x$ should remain below.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$\\dfrac{8x}{4x^2} = \\dfrac{2}{x}$",
       "r": "Cancel."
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
         "w": "$\\dfrac{(x - 5)(x + 5)}{(x - 5)(x + 3)} \\cdot \\dfrac{x + 3}{x + 4}$",
         "r": "Factor the first fraction.",
         "m": "M1"
        },
        {
         "w": "$\\dfrac{x + 5}{x + 4}$",
         "r": "Cancel $x - 5$ and $x + 3$.",
         "m": "M1A1"
        },
        {
         "w": "$x \\ne 5, -3, -4$",
         "r": "Zero denominators.",
         "m": "A1"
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
         "w": "$\\dfrac{6x(x - 3)}{(x + 4)(x - 3)} \\cdot \\dfrac{(x - 4)(x + 4)}{3x}$",
         "r": "Factor and multiply by the reciprocal.",
         "m": "M1M1"
        },
        {
         "w": "$2(x - 4)$",
         "r": "Cancel the common factors.",
         "m": "A1"
        },
        {
         "w": "$x \\ne 0, 3, \\pm4$",
         "r": "Include the divisor's zeros.",
         "m": "A1"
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
         "w": "$\\dfrac{(x + 2)(x + 5)}{(x - 2)(x + 2)}$",
         "r": "Factor the first fraction.",
         "m": "M1"
        },
        {
         "w": "$\\dfrac{(x + 2)(x + 5)}{(x - 2)(x + 2)} \\cdot \\dfrac{x + 4}{x + 5}$",
         "r": "Multiply by the reciprocal.",
         "m": "M1"
        },
        {
         "w": "$\\dfrac{x + 4}{x - 2}$",
         "r": "Cancel $x + 2$ and $x + 5$.",
         "m": "A1A1"
        },
        {
         "w": "$x \\ne \\pm2, -4, -5$",
         "r": "Exclude zeros of all denominators and the divisor.",
         "m": "A1"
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
       "ok": false
      },
      {
       "t": "$x(x + 1)$",
       "fb": "It contains both denominators.",
       "ok": true
      },
      {
       "t": "$x + 1$",
       "fb": "$x$ must divide it too.",
       "ok": false
      },
      {
       "t": "$2x + 1$",
       "fb": "Adding the denominators is not the LCD.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$x(x+1)$",
       "r": "Product of different factors."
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
       "ok": false
      },
      {
       "t": "$\\dfrac{9}{x - 2}$",
       "fb": "Add numerators, keep the denominator.",
       "ok": true
      },
      {
       "t": "$\\dfrac{9}{(x-2)^2}$",
       "fb": "The denominator stays.",
       "ok": false
      },
      {
       "t": "$\\dfrac{9}{2x - 4}$",
       "fb": "Denominators are not added.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$\\dfrac{4 + 5}{x - 2}$",
       "r": "Same denominator."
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
       "ok": false
      },
      {
       "t": "Ignore the sign",
       "fb": "The result would change.",
       "ok": false
      },
      {
       "t": "Put $x + 4$ in brackets and change every sign",
       "fb": "The minus applies to the whole numerator.",
       "ok": true
      },
      {
       "t": "Subtract the denominators",
       "fb": "They are kept.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$-(x + 4) = -x - 4$",
       "r": "Distribute the minus."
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
         "w": "LCD $x(x + 2)$",
         "r": "Find the common denominator.",
         "m": "M1"
        },
        {
         "w": "$\\dfrac{7(x + 2) - 3x}{x(x + 2)}$",
         "r": "Build and combine.",
         "m": "M1"
        },
        {
         "w": "$\\dfrac{4x + 14}{x(x + 2)}$",
         "r": "Collect like terms.",
         "m": "A1"
        },
        {
         "w": "$x \\ne 0, -2$",
         "r": "Zero denominators.",
         "m": "A1"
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
         "w": "$x^2 - 25 = (x - 5)(x + 5)$, which is the LCD",
         "r": "Factor the first denominator as a difference of squares.",
         "m": "M1"
        },
        {
         "w": "$\\dfrac{5x - 2(x + 5)}{(x - 5)(x + 5)}$",
         "r": "Multiply the second by $\\tfrac{x+5}{x+5}$.",
         "m": "M1"
        },
        {
         "w": "$\\dfrac{3x - 10}{(x - 5)(x + 5)}$",
         "r": "Collect the terms in the top.",
         "m": "A1"
        },
        {
         "w": "$x \\ne \\pm 5$",
         "r": "Excluded values.",
         "m": "A1"
        }
       ],
       "ans": "$\\dfrac{3x-10}{x^2-25}$, $x \\ne \\pm5$"
      }
     ],
     "marks": 4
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
         "w": "$x^2 - 25 = (x - 5)(x + 5)$",
         "r": "Factor the first denominator.",
         "m": "M1"
        },
        {
         "w": "$\\dfrac{6x - 3(x + 5)}{(x - 5)(x + 5)}$",
         "r": "Use the LCD.",
         "m": "M1"
        },
        {
         "w": "$\\dfrac{3(x - 5)}{(x - 5)(x + 5)}$",
         "r": "Collect the top and take out $3$.",
         "m": "A1"
        },
        {
         "w": "$\\dfrac{3}{x + 5}$",
         "r": "Cancel $x - 5$.",
         "m": "A1"
        },
        {
         "w": "$x \\ne \\pm 5$",
         "r": "Keep the original restrictions.",
         "m": "A1"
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
       "ok": false
      },
      {
       "t": "Cancel the $x$",
       "fb": "Nothing is a factor yet.",
       "ok": false
      },
      {
       "t": "Flip the top",
       "fb": "Only a division of single fractions is flipped.",
       "ok": false
      },
      {
       "t": "Multiply the top and bottom by $3x$",
       "fb": "$3x$ clears all the small denominators.",
       "ok": true
      }
     ],
     "sol": [
      {
       "w": "$\\dfrac{x^2 + 6x}{3x + 15}$",
       "r": "After multiplying by $3x$."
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
       "ok": false
      },
      {
       "t": "$0$ and $-1$",
       "fb": "$\\tfrac1x$ needs $x \\ne 0$ and the whole denominator needs $x \\ne -1$.",
       "ok": true
      },
      {
       "t": "None",
       "fb": "Both values break it.",
       "ok": false
      },
      {
       "t": "$-1$ only",
       "fb": "$x = 0$ is undefined.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$1 + \\dfrac1x = 0$ when $x = -1$",
       "r": "Check the main denominator too."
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
       "ok": false
      },
      {
       "t": "$\\dfrac{ad}{bc}$",
       "fb": "Multiply by the reciprocal.",
       "ok": true
      },
      {
       "t": "$\\dfrac{a + d}{b + c}$",
       "fb": "Addition is not involved.",
       "ok": false
      },
      {
       "t": "$\\dfrac{bc}{ad}$",
       "fb": "This is upside down.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$\\dfrac ab \\cdot \\dfrac dc$",
       "r": "Divide means multiply by the reciprocal."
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
         "w": "Multiply top and bottom by $4x$",
         "r": "The LCD of the small fractions.",
         "m": "M1"
        },
        {
         "w": "$\\dfrac{x^2 - 4x}{4x - 16}$",
         "r": "Distribute.",
         "m": "M1"
        },
        {
         "w": "$\\dfrac{x(x - 4)}{4(x - 4)}$",
         "r": "Factor the top and the bottom.",
         "m": "A1"
        },
        {
         "w": "$\\dfrac{x}{4}$",
         "r": "Cancel.",
         "m": "A1"
        },
        {
         "w": "$x \\ne 0, 4$",
         "r": "Exclude the zeros.",
         "m": "A1"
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
         "w": "Multiply top and bottom by $3x$",
         "r": "Clear the denominators.",
         "m": "M1"
        },
        {
         "w": "$\\dfrac{x^2 + 6x}{9x + 27}$",
         "r": "Distribute.",
         "m": "M1A1"
        },
        {
         "w": "$\\dfrac{x(x + 6)}{9(x + 3)}$",
         "r": "Factor the top and the bottom.",
         "m": "A1"
        },
        {
         "w": "$x \\ne 0, -3$",
         "r": "Original restrictions.",
         "m": "A1"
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
         "w": "Multiply top and bottom by $9x^2$",
         "r": "The LCD.",
         "m": "M1"
        },
        {
         "w": "$\\dfrac{9x - 3x^2}{9 - x^2}$",
         "r": "Distribute.",
         "m": "M1A1"
        },
        {
         "w": "$\\dfrac{3x(3 - x)}{(3 - x)(3 + x)}$",
         "r": "Factor the top and the bottom.",
         "m": "A1"
        },
        {
         "w": "$\\dfrac{3x}{x + 3}$, $x \\ne 0, \\pm 3$",
         "r": "Cancel $3 - x$.",
         "m": "A1"
        }
       ],
       "ans": "$\\dfrac{3x}{x+3}$, $x \\ne 0, \\pm3$"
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
       "ok": false
      },
      {
       "t": "Add the numerators",
       "fb": "That loses the denominators.",
       "ok": false
      },
      {
       "t": "Set the numerators equal",
       "fb": "Denominators differ.",
       "ok": false
      },
      {
       "t": "Cross multiply",
       "fb": "$(x + 5)(x - 4) = x(x - 1)$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "w": "$(x+5)(x-4) = x(x-1)$",
       "r": "Cross multiply."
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
       "ok": false
      },
      {
       "t": "Replace it with $-3$",
       "fb": "There is no rule for that.",
       "ok": false
      },
      {
       "t": "Reject it",
       "fb": "It makes a denominator zero.",
       "ok": true
      },
      {
       "t": "Keep it",
       "fb": "It is not a valid value.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[plot -2 8 -5 5 | grid | rat 1,3,0]]",
       "c": "An expression with x − 3 in a denominator has no value at x = 3."
      },
      {
       "w": "Division by zero is undefined",
       "r": "Extraneous."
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
       "ok": false
      },
      {
       "t": "avoid checking",
       "fb": "Checking is still needed.",
       "ok": false
      },
      {
       "t": "clear every denominator",
       "fb": "Then solve the new equation.",
       "ok": true
      },
      {
       "t": "find the domain",
       "fb": "The domain comes from the denominators.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "LCD $\\times$ each term",
       "r": "Removes fractions."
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
         "w": "Restrictions $x \\ne 0, 5$",
         "r": "Zero denominators.",
         "m": "A1"
        },
        {
         "w": "$(x + 4)(x - 5) = x(x - 2)$",
         "r": "Cross multiply.",
         "m": "M1"
        },
        {
         "w": "$x^2 - x - 20 = x^2 - 2x$",
         "r": "Expand each side.",
         "m": "M1"
        },
        {
         "w": "$x = 20$",
         "r": "Cancel $x^2$, then add $2x$ and $20$.",
         "m": "A1"
        },
        {
         "w": "Check: $\\tfrac{24}{20} = \\tfrac{18}{15}$",
         "r": "Both sides equal $\\tfrac65$.",
         "m": "A1"
        },
        {
         "f": "[[plot -4 30 -4 6 | rat 4,0,1 | rat 3,5,1 | pt 20,1.2 n x = 20]]",
         "c": "The two curves cross at x = 20."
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
         "w": "Multiply every term by $10$",
         "r": "The LCD.",
         "m": "M1"
        },
        {
         "w": "$2(3x + 1) - 5(x - 4) = 30$",
         "r": "Distribute.",
         "m": "M1"
        },
        {
         "w": "$x + 22 = 30$",
         "r": "Combine the like terms.",
         "m": "A1"
        },
        {
         "w": "$x = 8$",
         "r": "Subtract $22$.",
         "m": "A1"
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
         "w": "Restrictions $x \\ne 0, 2$",
         "r": "Factor $x^2 - 2x = x(x - 2)$.",
         "m": "A1"
        },
        {
         "w": "$x^2 + (x - 2) = 4$",
         "r": "Multiply every term by $x(x - 2)$.",
         "m": "M1"
        },
        {
         "w": "$x^2 + x - 6 = 0$",
         "r": "Move every term to one side.",
         "m": "A1"
        },
        {
         "w": "$(x + 3)(x - 2) = 0$",
         "r": "Factor the top and the bottom.",
         "m": "M1"
        },
        {
         "w": "$x = -3$ only, since $x = 2$ is excluded",
         "r": "Reject the extraneous value.",
         "m": "R1"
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
     "stem": "After swapping in $y = \\dfrac{2}{x - 1}$, which equation do you get?",
     "opts": [
      {
       "t": "$x = \\dfrac{y - 1}{2}$",
       "fb": "The fraction was inverted.",
       "ok": false
      },
      {
       "t": "$x = \\dfrac{2}{x - 1}$",
       "fb": "$y$ was not swapped.",
       "ok": false
      },
      {
       "t": "$y = \\dfrac{2}{y - 1}$",
       "fb": "$x$ was not swapped.",
       "ok": false
      },
      {
       "t": "$x = \\dfrac{2}{y - 1}$",
       "fb": "Every $x$ and $y$ changes places.",
       "ok": true
      }
     ],
     "sol": [
      {
       "w": "Swap both",
       "r": "Then solve for $y$."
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
       "ok": false
      },
      {
       "t": "$y = -\\dfrac1x$",
       "fb": "The sign does not change.",
       "ok": false
      },
      {
       "t": "$y = x^2$",
       "fb": "This is unrelated.",
       "ok": false
      },
      {
       "t": "$y = \\dfrac1x$",
       "fb": "The function is its own inverse.",
       "ok": true
      }
     ],
     "sol": [
      {
       "f": "[[plot -5 5 -4 4 | grid | rat 1,0,0 | dash 1,0]]",
       "c": "The graph of y = 1/x is its own reflection in the dashed line y = x."
      },
      {
       "w": "$x = \\dfrac1y$ gives $y = \\dfrac1x$",
       "r": "Self-inverse."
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
       "ok": false
      },
      {
       "t": "no asymptote",
       "fb": "The asymptotes reflect in $y = x$.",
       "ok": false
      },
      {
       "t": "vertical asymptote $x = 3$",
       "fb": "Coordinates swap.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[plot -3 9 -3 9 | grid | fn 2/(x-3)+1 ; 3.2 9 | fd 2/(x-1)+3 ; 1.2 9 | va 3 | ha 3]]",
       "c": "An example. The vertical asymptote x = 3 becomes the horizontal asymptote y = 3."
      },
      {
       "w": "Reflect in $y = x$",
       "r": "Lines swap."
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
         "w": "$x = \\dfrac3y + 2$",
         "r": "Swap.",
         "m": "M1"
        },
        {
         "w": "$x - 2 = \\dfrac3y$",
         "r": "Subtract $2$.",
         "m": "M1"
        },
        {
         "w": "$f^{-1}(x) = \\dfrac{3}{x - 2}$",
         "r": "Solve for $y$.",
         "m": "A1"
        },
        {
         "f": "[[plot -6 9 -6 9 | grid | rat 3,0,2 | fd 3/(x-2) ; -6 1.6 | fd 3/(x-2) ; 2.3 9]]",
         "c": "The solid graph is f and the dashed graph is its inverse."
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
         "w": "$x = \\dfrac{y + 1}{y - 2}$",
         "r": "Swap.",
         "m": "M1"
        },
        {
         "w": "$x(y - 2) = y + 1$",
         "r": "Multiply by $y - 2$.",
         "m": "M1"
        },
        {
         "w": "$xy - y = 2x + 1$",
         "r": "Collect the $y$ terms.",
         "m": "A1"
        },
        {
         "w": "$g^{-1}(x) = \\dfrac{2x + 1}{x - 1}$",
         "r": "Factor out $y$ and divide.",
         "m": "A1"
        },
        {
         "f": "[[plot -6 9 -6 9 | grid | rat 3,2,1 | fd 3/(x-1)+2 ; -6 0.6 | fd 3/(x-1)+2 ; 1.4 9]]",
         "c": "The solid graph is g and the dashed graph is its inverse."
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
         "w": "$x(y + 3) = 2y - 1$",
         "r": "Swap and multiply.",
         "m": "M1"
        },
        {
         "w": "$xy - 2y = -1 - 3x$",
         "r": "Collect $y$.",
         "m": "M1"
        },
        {
         "w": "$y(x - 2) = -(3x + 1)$",
         "r": "Factor the top and the bottom.",
         "m": "A1"
        },
        {
         "w": "$h^{-1}(x) = \\dfrac{-3x - 1}{x - 2}$",
         "r": "Divide both sides by $x - 2$.",
         "m": "A1"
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
         "w": "Domain $x \\ne 2$",
         "r": "$h$ has horizontal asymptote $y = 2$.",
         "m": "A1"
        },
        {
         "w": "Range $y \\ne -3$",
         "r": "$h$ has vertical asymptote $x = -3$.",
         "m": "A1"
        },
        {
         "f": "[[plot -9 12 -13 7 | grid | rat -7,2,-3 | tag 2,5 e x = 2 | tag 8,-3 n y = −3]]",
         "c": "The graph of the inverse of h."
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
  }
 ],
 "set": [
  {
   "id": "t3-s-m1",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "Which pairs show inverse variation?",
   "opts": [
    {
     "t": "$(2, 9)$, $(3, 6)$, $(6, 3)$",
     "fb": "Each product is $18$.",
     "ok": true
    },
    {
     "t": "$(2, 6)$, $(3, 9)$, $(4, 12)$",
     "fb": "Each ratio is $3$.",
     "ok": false
    },
    {
     "t": "$(1, 4)$, $(2, 5)$, $(3, 6)$",
     "fb": "Neither is constant.",
     "ok": false
    },
    {
     "t": "$(2, 4)$, $(3, 9)$, $(4, 16)$",
     "fb": "This is $y = x^2$.",
     "ok": false
    }
   ],
   "sol": [
    {
     "f": "[[plot 0 9 0 12 | fd 18/x ; 1.5 9 | dots 2,9 3,6 6,3]]",
     "c": "The points lie on y = 18/x."
    },
    {
     "w": "$2 \\cdot 9 = 3 \\cdot 6 = 6 \\cdot 3$",
     "r": "Constant product."
    }
   ],
   "marks": 1,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "t3-s-m2",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "What is the range of $y = \\dfrac{5}{x - 4} + 2$?",
   "opts": [
    {
     "t": "$y \\ne 4$",
     "fb": "That is the excluded $x$.",
     "ok": false
    },
    {
     "t": "All real $y$",
     "fb": "$2$ is never reached.",
     "ok": false
    },
    {
     "t": "$y \\ne 2$",
     "fb": "The fraction is never zero.",
     "ok": true
    },
    {
     "t": "$y \\ne 5$",
     "fb": "The numerator does not set the range.",
     "ok": false
    }
   ],
   "sol": [
    {
     "f": "[[plot -5 13 -6 9 | grid | rat 5,4,2 | tag 11,2 s y = 2]]",
     "c": ""
    },
    {
     "w": "$\\dfrac{5}{x-4} \\ne 0$",
     "r": "So $y \\ne 2$."
    }
   ],
   "marks": 1,
   "pages": [
    3
   ],
   "calc": false
  },
  {
   "id": "t3-s-m3",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "Where is the hole of $\\dfrac{(x - 1)(x + 2)}{(x - 1)}$?",
   "opts": [
    {
     "t": "At $x = 1$, on the line $y = x + 2$",
     "fb": "The factor cancels.",
     "ok": true
    },
    {
     "t": "At $x = -2$",
     "fb": "That is a zero.",
     "ok": false
    },
    {
     "t": "There is an asymptote at $x = 1$",
     "fb": "The factor cancels completely.",
     "ok": false
    },
    {
     "t": "There is no break",
     "fb": "The original is undefined at $1$.",
     "ok": false
    }
   ],
   "sol": [
    {
     "f": "[[plot -5 5 -3 7 | grid | line 1,2 | open 1,3 | tag 1,3 nw (1, 3)]]",
     "c": ""
    },
    {
     "w": "$x - 1$ cancels, $x \\ne 1$",
     "r": "Point $(1, 3)$."
    }
   ],
   "marks": 1,
   "pages": [
    5
   ],
   "calc": false
  },
  {
   "id": "t3-s-m4",
   "type": "mcq",
   "kind": "First step",
   "stem": "Simplify $\\dfrac{x^2 - 9}{x - 3}$, $x \\ne 3$.",
   "opts": [
    {
     "t": "$x + 9$",
     "fb": "The factors are $x \\pm 3$.",
     "ok": false
    },
    {
     "t": "$x - 3$",
     "fb": "The other factor remains.",
     "ok": false
    },
    {
     "t": "$x + 3$",
     "fb": "$(x - 3)(x + 3) \\div (x - 3)$.",
     "ok": true
    },
    {
     "t": "$x^2 - 3$",
     "fb": "Terms were cancelled.",
     "ok": false
    }
   ],
   "sol": [
    {
     "f": "[[plot -4 6 -2 9 | grid | line 1,3 | open 3,6]]",
     "c": "The graph is the line y = x + 3 with the point at x = 3 missing."
    },
    {
     "w": "$\\dfrac{(x-3)(x+3)}{x-3}$",
     "r": "Cancel."
    }
   ],
   "marks": 1,
   "pages": [
    6
   ],
   "calc": false
  },
  {
   "id": "t3-s-m5",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "Which is the LCD of $\\dfrac{1}{x^2 - 4}$ and $\\dfrac{1}{x + 2}$?",
   "opts": [
    {
     "t": "$(x + 2)^2(x - 2)$",
     "fb": "A factor is repeated needlessly.",
     "ok": false
    },
    {
     "t": "$(x - 2)(x + 2)$",
     "fb": "$x + 2$ is already a factor of $x^2 - 4$.",
     "ok": true
    },
    {
     "t": "$x^2 + x - 2$",
     "fb": "This is not a multiple.",
     "ok": false
    },
    {
     "t": "$x + 2$",
     "fb": "It does not contain $x - 2$.",
     "ok": false
    }
   ],
   "sol": [
    {
     "w": "$x^2 - 4 = (x-2)(x+2)$",
     "r": "The first denominator already contains both."
    }
   ],
   "marks": 1,
   "pages": [
    8
   ],
   "calc": false
  },
  {
   "id": "t3-s-m6",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "How many solutions has $\\dfrac{x}{x - 5} = \\dfrac{5}{x - 5}$?",
   "opts": [
    {
     "t": "One, $x = 5$",
     "fb": "That makes the denominator zero.",
     "ok": false
    },
    {
     "t": "Infinitely many",
     "fb": "The sides are equal only at the excluded value.",
     "ok": false
    },
    {
     "t": "None",
     "fb": "$x = 5$ is excluded.",
     "ok": true
    },
    {
     "t": "Two",
     "fb": "There is only one candidate.",
     "ok": false
    }
   ],
   "sol": [
    {
     "w": "$x = 5$ is extraneous",
     "r": "No solution."
    }
   ],
   "marks": 1,
   "pages": [
    10
   ],
   "calc": true
  },
  {
   "id": "t3-s-m7",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "Which is the inverse of $y = \\dfrac{4}{x - 1}$?",
   "opts": [
    {
     "t": "$y = \\dfrac{x - 1}{4}$",
     "fb": "That is the reciprocal.",
     "ok": false
    },
    {
     "t": "$y = \\dfrac{4}{x} - 1$",
     "fb": "The sign is wrong.",
     "ok": false
    },
    {
     "t": "$y = \\dfrac{4}{x} + 1$",
     "fb": "$x(y - 1) = 4$.",
     "ok": true
    },
    {
     "t": "$y = \\dfrac{4}{x + 1}$",
     "fb": "The $1$ belongs outside.",
     "ok": false
    }
   ],
   "sol": [
    {
     "f": "[[plot -7 9 -6 8 | grid | rat 4,1,0 | fd 4/x+1 ; -7 -0.5 | fd 4/x+1 ; 0.5 9]]",
     "c": "The solid graph is the function and the dashed graph is its inverse."
    },
    {
     "w": "$y - 1 = \\dfrac{4}{x}$",
     "r": "Solve for $y$."
    }
   ],
   "marks": 1,
   "pages": [
    11
   ],
   "calc": false
  },
  {
   "id": "t3-s-f1",
   "type": "frq",
   "level": "On-level",
   "title": "A speed model",
   "stem": "The speed of an object is modelled by $s(t) = \\dfrac{900}{t + 6}$ (cm/s), where $t \\ge 0$ is the time in seconds.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find $s(0)$ and $s(12)$.",
     "sol": [
      {
       "w": "$s(0) = 150$",
       "r": "Substitute $t = 0$.",
       "m": "A1"
      },
      {
       "w": "$s(12) = 50$",
       "r": "Substitute $t = 12$.",
       "m": "A1"
      }
     ],
     "ans": "$150$ and $50$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "When is the speed $60$ cm/s?",
     "sol": [
      {
       "w": "$60(t + 6) = 900$",
       "r": "Multiply by $t + 6$.",
       "m": "M1"
      },
      {
       "w": "$t = 9$",
       "r": "Divide by $60$, then subtract $6$.",
       "m": "A1"
      },
      {
       "f": "[[plot 0 30 0 180 | fn 900/(x+6) | pt 0,150 ne (0, 150) | pt 9,60 ne (9, 60) | pt 12,50 ne (12, 50) | xl time t (s) | yl speed (cm/s)]]",
       "c": ""
      }
     ],
     "ans": "$t = 9$ s"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "State the domain and range in this context.",
     "sol": [
      {
       "w": "Domain $t \\ge 0$",
       "r": "Time starts at zero.",
       "m": "A1"
      },
      {
       "w": "Range $0 < s \\le 150$",
       "r": "The speed decreases from $150$ towards $0$.",
       "m": "A1"
      }
     ],
     "ans": "$t \\ge 0$; $0 < s \\le 150$"
    }
   ],
   "marks": 6,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "t3-s-f2",
   "type": "frq",
   "level": "On-level",
   "title": "Graph features",
   "stem": "$f(x) = \\dfrac{x + 4}{x - 2}$",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Rewrite as $k + \\dfrac{a}{x - h}$.",
     "sol": [
      {
       "w": "$x + 4 = (x - 2) + 6$",
       "r": "Match the denominator.",
       "m": "M1"
      },
      {
       "w": "$f(x) = 1 + \\dfrac{6}{x - 2}$",
       "r": "Split.",
       "m": "A1"
      }
     ],
     "ans": "$1 + \\dfrac{6}{x-2}$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Sketch the graph with asymptotes and intercepts.\n\n[[plot -8 10 -8 10 | grid]]",
     "sol": [
      {
       "w": "Asymptotes $x = 2$, $y = 1$",
       "r": "From the rewritten form.",
       "m": "M1"
      },
      {
       "w": "Intercepts $(-4, 0)$ and $(0, -2)$",
       "r": "Numerator zero; $x = 0$.",
       "m": "A1"
      },
      {
       "w": "[[plot -8 10 -8 10 | grid | rat 6,2,1 | pt -4,0 sw (−4, 0) | pt 0,-2 w (0, −2)]]",
       "r": "Draw both branches.",
       "m": "A1"
      }
     ],
     "ans": "Branches about $x = 2$, $y = 1$"
    }
   ],
   "marks": 5,
   "pages": [
    3,
    4
   ],
   "calc": false
  },
  {
   "id": "t3-s-f3",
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
       "w": "$\\dfrac{5x(x + 4)}{(x + 4)(x - 2)} \\cdot \\dfrac{(x - 2)(x + 2)}{x}$",
       "r": "Factor and flip.",
       "m": "M1M1"
      },
      {
       "w": "$5(x + 2)$",
       "r": "Cancel common factors.",
       "m": "A1"
      },
      {
       "w": "$x \\ne 0, -4, \\pm2$",
       "r": "Include the divisor's zeros.",
       "m": "A1"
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
   "id": "t3-s-f4",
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
       "w": "LCD $(x - 6)(x + 3)$",
       "r": "Choose the common denominator.",
       "m": "M1"
      },
      {
       "w": "$\\dfrac{5(x + 3) + 2(x - 6)}{(x - 6)(x + 3)}$",
       "r": "Build and add.",
       "m": "M1"
      },
      {
       "w": "$\\dfrac{7x + 3}{(x - 6)(x + 3)}$",
       "r": "Collect the terms in the top.",
       "m": "A1"
      },
      {
       "w": "$x \\ne 6, -3$",
       "r": "Zero denominators.",
       "m": "A1"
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
   "id": "t3-s-f5",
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
       "w": "Multiply top and bottom by $x^2$",
       "r": "Clear the fractions.",
       "m": "M1"
      },
      {
       "w": "$\\dfrac{x^2 - 4}{x^2 + 2x}$",
       "r": "Distribute.",
       "m": "A1"
      },
      {
       "w": "$\\dfrac{(x - 2)(x + 2)}{x(x + 2)} = \\dfrac{x - 2}{x}$",
       "r": "Factor and cancel.",
       "m": "A1"
      },
      {
       "w": "$x \\ne 0, -2$",
       "r": "Original restrictions.",
       "m": "A1"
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
   "id": "t3-s-f6",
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
       "w": "$x^2 + 2x - 8 = (x - 2)(x + 4)$, $x \\ne 2, -4$",
       "r": "Factor and note restrictions.",
       "m": "A1"
      },
      {
       "w": "$5(x + 4) - (x - 2) = 2x + 30$",
       "r": "Multiply by the LCD.",
       "m": "M1"
      },
      {
       "w": "$4x + 22 = 2x + 30$",
       "r": "Combine the like terms.",
       "m": "A1"
      },
      {
       "w": "$x = 4$",
       "r": "Subtract $2x$ and $22$, then halve.",
       "m": "A1"
      },
      {
       "w": "It is not an excluded value",
       "r": "Check.",
       "m": "R1"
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
   "id": "t3-s-f7",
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
       "w": "$I(4) = \\dfrac{480}{10}$",
       "r": "Substitute $d = 4$.",
       "m": "M1"
      },
      {
       "w": "$48$ lux",
       "r": "Work out $480 \\div 10$.",
       "m": "A1"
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
       "w": "$20(d + 6) = 480$",
       "r": "Cross multiply.",
       "m": "M1"
      },
      {
       "w": "$d + 6 = 24$",
       "r": "Divide by $20$.",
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
       "w": "$I = 0$",
       "r": "The fraction approaches zero.",
       "m": "A1"
      },
      {
       "w": "The brightness falls towards $0$ lux but never reaches it",
       "r": "In the model.",
       "m": "R1"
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
       "w": "$d = \\dfrac{480}{I} - 6$",
       "r": "Solve for $d$.",
       "m": "M1"
      },
      {
       "w": "It gives the distance at which the brightness is $I$",
       "r": "The inverse reverses the model.",
       "m": "R1"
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
 ]
};
