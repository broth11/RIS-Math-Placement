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
       "ok": false
      },
      {
       "t": "V shape",
       "fb": "That is $y = |x|$.",
       "ok": false
      },
      {
       "t": "line through the origin",
       "fb": "A squared term gives a curve.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[plot -4 4 -1 9 | fn x^2 | pt 0,0 se (0, 0)]]",
       "c": ""
      },
      {
       "w": "Vertex $(0,0)$, axis $x = 0$",
       "r": "Recall the basic parabola."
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
       "ok": false
      },
      {
       "t": "shifted down $3$",
       "fb": "That is $y = x^2 - 3$.",
       "ok": false
      },
      {
       "t": "narrower and opens upward",
       "fb": "A negative $a$ opens downward.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[plot -4 4 -9 9 | fn -3x^2 | fd x^2]]",
       "c": "The dashed curve is y = x²."
      },
      {
       "w": "$|a| > 1$: narrower; $a < 0$: down",
       "r": "Look at the size and sign of $a$."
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
       "ok": false
      },
      {
       "t": "It is wider",
       "fb": "At $x = 3$: $3$ compared with $9$.",
       "ok": true
      },
      {
       "t": "It is the same shape",
       "fb": "The factor changes the shape.",
       "ok": false
      },
      {
       "t": "It opens downward",
       "fb": "$\\tfrac13$ is positive.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[plot -5 5 -1 9 | fn 1/3*x^2 | fd x^2]]",
       "c": "The solid curve, y = ⅓x², is wider than the dashed curve, y = x²."
      },
      {
       "w": "$\\dfrac13 (3)^2 = 3 < 9$",
       "r": "Compare the values at one $x$."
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
         "w": "$8, 2, 0$",
         "r": "Square $x$ first, then double.",
         "m": "M1"
        },
        {
         "w": "$2, 8$",
         "r": "Use the symmetry.",
         "m": "A1"
        },
        {
         "f": "[[plot -4 4 -1 10 | fn 2x^2 | dots -2,8 -1,2 0,0 1,2 2,8]]",
         "c": ""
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
         "w": "Up, since $a = 2 > 0$",
         "r": "Read the sign of $a$.",
         "m": "A1"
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
         "w": "$8 = a(4)^2$",
         "r": "Substitute the marked point.",
         "m": "M1"
        },
        {
         "w": "$a = \\dfrac12$",
         "r": "Divide by $16$.",
         "m": "A1"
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
         "w": "$y = \\dfrac12 (-6)^2$",
         "r": "Substitute, keeping the brackets.",
         "m": "M1"
        },
        {
         "w": "$18$",
         "r": "Work out the value.",
         "m": "A1"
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
         "w": "$-6 = 9a$, so $a = -\\dfrac23$",
         "r": "Substitute the point.",
         "m": "M1"
        },
        {
         "w": "Opens downward",
         "r": "Since $a < 0$.",
         "m": "A1"
        },
        {
         "w": "Wider, since $|a| < 1$",
         "r": "Compare the size of $a$ with $1$.",
         "m": "R1"
        },
        {
         "f": "[[plot -5 5 -9 6 | fn -2/3*x^2 | fd x^2 | pt -3,-6 w (−3, −6)]]",
         "c": "The dashed curve is y = x²."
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
         "w": "$\\dfrac{-6 - 0}{3 - 0}$",
         "r": "Divide the change in $y$ by the change in $x$.",
         "m": "M1"
        },
        {
         "w": "$-2$",
         "r": "Work out.",
         "m": "A1"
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
       "ok": false
      },
      {
       "t": "$y = x^2 + p$",
       "fb": "That shifts the vertex.",
       "ok": false
      },
      {
       "t": "$y = p x^2$",
       "fb": "There is a factor of $4$.",
       "ok": false
      },
      {
       "t": "$y = \\dfrac{1}{4p} x^2$",
       "fb": "The focus and $a$ are linked by $a = \\tfrac{1}{4p}$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "w": "$a = \\dfrac{1}{4p}$",
       "r": "Recall the focus formula."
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
       "ok": false
      },
      {
       "t": "$(0, \\tfrac18)$",
       "fb": "That is $a$, not $p$.",
       "ok": false
      },
      {
       "t": "$(0, 8)$",
       "fb": "Solve $4p = 8$.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[plot -8 8 -3 9 | fn x^2/8 | pt 0,2 ne (0, 2)]]",
       "c": "The focus is inside the curve, 2 units above the vertex."
      },
      {
       "w": "$4p = 8$, so $p = 2$",
       "r": "Match the formula."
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
       "ok": false
      },
      {
       "t": "turned downward",
       "fb": "The focus is still above.",
       "ok": false
      },
      {
       "t": "narrower",
       "fb": "A larger $p$ gives a smaller $a$.",
       "ok": false
      },
      {
       "t": "wider",
       "fb": "$a = \\tfrac{1}{4p}$ gets smaller.",
       "ok": true
      }
     ],
     "sol": [
      {
       "f": "[[plot -6 6 -1 8 | fn x^2/4 | fd x^2/12 | pt 0,1 e | pt 0,3 e]]",
       "c": "The solid curve has focus (0, 1). The dashed curve has focus (0, 3) and is wider."
      },
      {
       "w": "Larger $p$ means smaller $a$",
       "r": "Link $p$ and $a$."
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
         "w": "$a = \\dfrac{1}{4(6)}$",
         "r": "Use $a = \\tfrac{1}{4p}$.",
         "m": "M1"
        },
        {
         "w": "$y = \\dfrac{1}{24} x^2$",
         "r": "Write the equation.",
         "m": "A1"
        },
        {
         "f": "[[plot -14 14 -3 11 | fn x^2/24 | pt 0,6 ne (0, 6)]]",
         "c": ""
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
         "w": "$\\dfrac{1}{4p} = \\dfrac{5}{12}$",
         "r": "Match the coefficient.",
         "m": "M1"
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
         "f": "[[plot -4 4 -1 5 | fn 5/12*x^2 | pt 0,0.6 ne (0, ⅗)]]",
         "c": ""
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
         "w": "$a = \\dfrac{1}{4(25)} = \\dfrac{1}{100}$",
         "r": "Use $a = \\tfrac{1}{4p}$.",
         "m": "M1"
        },
        {
         "w": "$y = \\dfrac{1}{100} x^2$",
         "r": "Write the equation.",
         "m": "A1"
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
         "w": "Half the width is $40$ cm",
         "r": "The bowl is symmetric.",
         "m": "M1"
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
         "f": "[[plot -50 50 -5 35 | fn x^2/100 ; -40 40 | pt 0,25 e pot | guide -40,16 40,16 | pt 40,16 ne (40, 16) | xl x (cm) | yl y (cm)]]",
         "c": "The edge of the bowl is 40 cm from the axis."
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
       "ok": false
      },
      {
       "t": "It is shifted right $7$",
       "fb": "The change is to the output.",
       "ok": false
      },
      {
       "t": "It is shifted up $7$",
       "fb": "Subtracting lowers it.",
       "ok": false
      },
      {
       "t": "It is shifted down $7$",
       "fb": "Every $y$-value is $7$ less.",
       "ok": true
      }
     ],
     "sol": [
      {
       "f": "[[plot -5 5 -8 6 | fn x^2-7 | fd x^2 | arr 0,0 0,-6.6]]",
       "c": "Every point of the dashed curve y = x² moves down 7."
      },
      {
       "w": "$c = -7$ moves the graph down",
       "r": "Look at the constant."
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
       "ok": false
      },
      {
       "t": "halve $9$",
       "fb": "A square root is needed.",
       "ok": false
      },
      {
       "t": "set $y = 0$ and solve $x^2 = 9$",
       "fb": "Then $x = \\pm 3$.",
       "ok": true
      },
      {
       "t": "set $x = 0$",
       "fb": "That gives the $y$-intercept.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[plot -5 5 -10 6 | fn x^2-9 | pt -3,0 ne (−3, 0) | pt 3,0 nw (3, 0)]]",
       "c": ""
      },
      {
       "w": "$x^2 - 9 = 0$",
       "r": "Set the output to zero."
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
       "ok": false
      },
      {
       "t": "It crosses once",
       "fb": "The vertex is below the axis.",
       "ok": false
      },
      {
       "t": "It crosses at $\\pm 1$",
       "fb": "At $x = 1$, $y = -2$.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[plot -4 4 -8 3 | fn -x^2-1 | tag 0.1,-1 n (0, −1)]]",
       "c": ""
      },
      {
       "w": "$-x^2 - 1 \\le -1$",
       "r": "Find the largest value."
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
         "w": "Vertex $(0, 3)$",
         "r": "A parabola $ax^2 + c$ has vertex $(0, c)$.",
         "m": "A1"
        },
        {
         "w": "$y$-intercept $3$",
         "r": "Set $x = 0$.",
         "m": "A1"
        },
        {
         "f": "[[plot -4 4 -1 11 | fn x^2+3 | pt 0,3 se (0, 3)]]",
         "c": ""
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
         "w": "$-2x^2 + 8 = 0$",
         "r": "Set $y = 0$.",
         "m": "M1"
        },
        {
         "w": "$x^2 = 4$",
         "r": "Subtract $8$ and divide by $-2$.",
         "m": "M1"
        },
        {
         "w": "$x = \\pm 2$",
         "r": "Take both square roots.",
         "m": "A1"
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
         "w": "Maximum $8$ at $x = 0$",
         "r": "The graph opens downward.",
         "m": "A1"
        },
        {
         "w": "$y \\le 8$",
         "r": "All outputs are at most $8$.",
         "m": "A1"
        },
        {
         "f": "[[plot -4 4 -6 10 | fn -2x^2+8 | pt -2,0 nw (−2, 0) | pt 2,0 ne (2, 0) | pt 0,8 ne (0, 8)]]",
         "c": ""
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
         "w": "$80 - 5t^2 = 0$, so $t^2 = 16$",
         "r": "Set $h = 0$.",
         "m": "M1"
        },
        {
         "w": "$t = 4$ s",
         "r": "Time is positive.",
         "m": "A1"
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
         "w": "$0 \\le t \\le 4$",
         "r": "From release to landing.",
         "m": "A1"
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
       "ok": false
      },
      {
       "t": "$(a, k)$",
       "fb": "$a$ sets the shape only.",
       "ok": false
      },
      {
       "t": "$(h, k)$",
       "fb": "The square is zero when $x = h$.",
       "ok": true
      },
      {
       "t": "$(k, h)$",
       "fb": "The coordinates are swapped.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$(x - h)^2 = 0$ at $x = h$",
       "r": "Find where the square is zero."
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
       "ok": false
      },
      {
       "t": "$(6, 0)$",
       "fb": "The graph moves left, not right.",
       "ok": false
      },
      {
       "t": "$(0, 36)$",
       "fb": "That is the $y$-intercept.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[plot -10 3 -2 9 | fn (x+6)^2 | fd x^2 | pt -6,0 sw (−6, 0)]]",
       "c": "The dashed curve y = x² moves 6 units left."
      },
      {
       "w": "$x + 6 = 0$",
       "r": "Set the bracket to zero."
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
       "ok": false
      },
      {
       "t": "a maximum value of $5$ at $x = 3$",
       "fb": "The coordinates are swapped.",
       "ok": false
      },
      {
       "t": "a minimum value of $3$ at $x = 5$",
       "fb": "A negative leading sign opens it downward.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[plot -1 10 -7 5 | fn -(x-5)^2+3 | pt 5,3 n (5, 3)]]",
       "c": ""
      },
      {
       "w": "$-(x-5)^2 \\le 0$",
       "r": "The squared term can only lower $y$."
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
         "w": "$(4, -7)$",
         "r": "Read $h$ and $k$.",
         "m": "A1"
        },
        {
         "w": "$x = 4$",
         "r": "The axis passes through the vertex.",
         "m": "A1"
        },
        {
         "f": "[[plot -1 9 -8 5 | fn (x-4)^2-7 | va 4 | pt 4,-7 se (4, −7)]]",
         "c": ""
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
         "w": "Reflect in the $x$-axis and stretch by $2$",
         "r": "Read $a = -2$.",
         "m": "A1"
        },
        {
         "w": "Shift left $1$",
         "r": "Read $x + 1$.",
         "m": "A1"
        },
        {
         "w": "Shift up $5$",
         "r": "Read $+5$.",
         "m": "A1"
        },
        {
         "f": "[[plot -5 4 -5 9 | fn -2(x+1)^2+5 | fd x^2 | pt -1,5 ne (−1, 5)]]",
         "c": ""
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
         "w": "$y = -2(0 + 1)^2 + 5$",
         "r": "Set $x = 0$.",
         "m": "M1"
        },
        {
         "w": "$3$",
         "r": "Work out the value.",
         "m": "A1"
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
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "A parabola has vertex $(2, -3)$ and passes through $(4, 5)$. Write its equation.",
       "sol": [
        {
         "w": "$y = a(x - 2)^2 - 3$",
         "r": "Use the vertex form.",
         "m": "M1"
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
         "w": "By symmetry, $x = 2 - 2$",
         "r": "Reflect in the axis $x = 2$.",
         "m": "M1"
        },
        {
         "w": "$(0, 5)$",
         "r": "Write the point.",
         "m": "A1"
        },
        {
         "f": "[[plot -2 6 -4 8 | fn 2(x-2)^2-3 | va 2 | pt 2,-3 se (2, −3) | pt 4,5 e (4, 5) | pt 0,5 w (0, 5)]]",
         "c": "The two points at y = 5 are the same distance from the axis of symmetry."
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
       "ok": false
      },
      {
       "t": "$x = -\\dfrac{b}{a}$",
       "fb": "Divide by $2a$.",
       "ok": false
      },
      {
       "t": "$x = \\dfrac{b}{2a}$",
       "fb": "The sign is negative.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$x = -\\dfrac{b}{2a}$",
       "r": "Recall the axis formula."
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
       "ok": false
      },
      {
       "t": "$-7$",
       "fb": "Set $x = 0$.",
       "ok": true
      },
      {
       "t": "$12$",
       "fb": "That is $b$.",
       "ok": false
      },
      {
       "t": "$7$",
       "fb": "The sign stays with the term.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$y(0) = -7$",
       "r": "Substitute $x = 0$."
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
       "ok": false
      },
      {
       "t": "They should use $c$",
       "fb": "$c$ does not set the axis.",
       "ok": false
      },
      {
       "t": "The axis is $x = 4$",
       "fb": "Divide by $2a$.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[plot -3 7 -8 5 | fn x^2-4x-3 | va 2 | pt 2,-7 se (2, −7)]]",
       "c": ""
      },
      {
       "w": "$-\\dfrac{b}{2a} = -\\dfrac{-4}{2(1)} = 2$",
       "r": "Substitute $b$ with its sign."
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
         "w": "$x = -\\dfrac{-6}{2} = 3$",
         "r": "Use $x = -\\tfrac{b}{2a}$.",
         "m": "M1"
        },
        {
         "w": "$y = 9 - 18 + 5 = -4$",
         "r": "Put $x = 3$ into the rule.",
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
         "w": "$x = -\\dfrac{8}{2(-2)} = 2$",
         "r": "Use the axis formula.",
         "m": "M1"
        },
        {
         "w": "$y = -8 + 16 - 3 = 5$",
         "r": "Substitute $x = 2$.",
         "m": "M1"
        },
        {
         "w": "$(2, 5)$, a maximum",
         "r": "Since $a < 0$.",
         "m": "A1"
        },
        {
         "f": "[[plot -1 6 -5 7 | fn -2x^2+8x-3 | va 2 | pt 2,5 ne (2, 5)]]",
         "c": ""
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
         "w": "Domain: all real numbers",
         "r": "Every $x$ can be used.",
         "m": "A1"
        },
        {
         "w": "Range: $y \\le 5$",
         "r": "The maximum is $5$.",
         "m": "A1"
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
         "w": "$t = -\\dfrac{12}{2(-5)} = 1.2$",
         "r": "Use the axis formula.",
         "m": "M1"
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
         "w": "$-5t^2 + 12t = 0$",
         "r": "Set $h = 2$ and subtract $2$.",
         "m": "M1"
        },
        {
         "w": "$t = 2.4$ s",
         "r": "Factor $t(12 - 5t) = 0$.",
         "m": "A1"
        },
        {
         "f": "[[plot 0 3 0 11 | fn -5x^2+12x+2 ; 0 2.557 | guide 0,2 2.4,2 | pt 1.2,9.2 n (1.2, 9.2) | pt 2.4,2 ne (2.4, 2) | xl time (s) | yl height (m)]]",
         "c": ""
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
       "ok": false
      },
      {
       "t": "no pattern",
       "fb": "There is a clear one.",
       "ok": false
      },
      {
       "t": "constant second differences",
       "fb": "The differences of the differences are equal.",
       "ok": true
      },
      {
       "t": "constant first differences",
       "fb": "That is linear.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "Second differences constant",
       "r": "Recall the three tests."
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
       "ok": false
      },
      {
       "t": "quadratic",
       "fb": "The second differences are not constant.",
       "ok": false
      },
      {
       "t": "linear",
       "fb": "The differences are $6, 18, 54$.",
       "ok": false
      },
      {
       "t": "exponential",
       "fb": "Each term is $3$ times the one before.",
       "ok": true
      }
     ],
     "sol": [
      {
       "w": "$\\dfrac{9}{3} = \\dfrac{27}{9} = 3$",
       "r": "Check the ratios."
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
       "ok": false
      },
      {
       "t": "$x^2$",
       "fb": "It is passed by $2^x$.",
       "ok": false
      },
      {
       "t": "$2^x$",
       "fb": "Exponential growth passes any line or parabola.",
       "ok": true
      },
      {
       "t": "they are equal",
       "fb": "Their growth differs.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[plot 0 12 0 1500 | fn 100x | fd x^2 | fn 2^x ; 0 10.6 | tag 10.2,1300 w 2ˣ | tag 11,1000 s 100x | tag 11,130 n x²]]",
       "c": "The exponential curve is slow at first, then passes the others."
      },
      {
       "w": "$2^{20} > 100(20)$ and $20^2$",
       "r": "Test a large value."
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
         "w": "Differences $9, 15, 21, 27$, second differences $6$",
         "r": "Find first and second differences.",
         "m": "M1"
        },
        {
         "w": "Quadratic",
         "r": "Constant second differences.",
         "m": "A1"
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
         "f": "[[plot 0 6 0 80 | dots 1,3 2,12 3,27 4,48 5,75 | fd 3x^2]]",
         "c": ""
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
         "w": "Second differences $5$, so quadratic",
         "r": "Find the differences.",
         "m": "M1"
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
         "w": "A: the total is linear",
         "r": "A constant amount is added.",
         "m": "A1"
        },
        {
         "w": "B: the weekly pay is exponential",
         "r": "It doubles each week.",
         "m": "A1"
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
     "ok": false
    },
    {
     "t": "is wider and opens downward",
     "fb": "A wider graph needs $|a| < 1$.",
     "ok": false
    },
    {
     "t": "moves down $3$ units",
     "fb": "Multiplying changes the shape, not the position of the vertex.",
     "ok": false
    },
    {
     "t": "is narrower and opens downward",
     "fb": "$|{-3}| > 1$ makes it narrower and the minus sign turns it over.",
     "ok": true
    }
   ],
   "sol": [
    {
     "f": "[[plot -4 4 -10 10 | 1,0,0 | -3,0,0]]",
     "c": "The dashed curve is y = −3x²."
    },
    {
     "w": "$|a| = 3 > 1$ and $a < 0$",
     "r": "Read the size and the sign of $a$."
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
     "ok": false
    },
    {
     "t": "$(0, 12)$",
     "fb": "$12$ is $4p$, not $p$.",
     "ok": false
    },
    {
     "t": "$(0, 3)$",
     "fb": "$4p = 12$, so $p = 3$.",
     "ok": true
    },
    {
     "t": "$(3, 0)$",
     "fb": "The focus is on the axis of symmetry, which is the $y$-axis.",
     "ok": false
    }
   ],
   "sol": [
    {
     "w": "$y = \\dfrac{1}{4p}x^2$, so $4p = 12$",
     "r": "Compare with the standard form."
    },
    {
     "w": "$p = 3$, focus $(0, 3)$",
     "r": "Divide by $4$."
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
     "ok": false
    },
    {
     "t": "$(-7, 0)$",
     "fb": "The constant moves the graph up or down.",
     "ok": false
    },
    {
     "t": "$(0, 7)$",
     "fb": "The sign of the constant matters.",
     "ok": false
    }
   ],
   "sol": [
    {
     "w": "$y = ax^2 + c$ has vertex $(0, c)$",
     "r": "Read $c = -7$."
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
     "ok": false
    },
    {
     "t": "$y = x^2 + 13$",
     "fb": "That moves the graph up.",
     "ok": false
    },
    {
     "t": "$y = x^2 - 3$",
     "fb": "$5 - 8 = -3$.",
     "ok": true
    },
    {
     "t": "$y = (x - 8)^2 + 5$",
     "fb": "That moves the graph sideways.",
     "ok": false
    }
   ],
   "sol": [
    {
     "w": "$y = x^2 + 5 - 8 = x^2 - 3$",
     "r": "Subtract $8$ from the output."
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
     "ok": false
    },
    {
     "t": "$x = -2$",
     "fb": "There is a minus sign in the formula and $b$ is negative.",
     "ok": false
    },
    {
     "t": "$x = 4$",
     "fb": "Divide by $2a = 6$.",
     "ok": false
    },
    {
     "t": "$x = 2$",
     "fb": "$-\\dfrac{-12}{2(3)} = 2$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "w": "$x = -\\dfrac{b}{2a} = -\\dfrac{-12}{2(3)} = 2$",
     "r": "Substitute $a = 3$ and $b = -12$."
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
     "ok": false
    },
    {
     "t": "quadratic",
     "fb": "The second differences $5, 10$ are not constant.",
     "ok": false
    },
    {
     "t": "none of these",
     "fb": "There is a constant ratio.",
     "ok": false
    },
    {
     "t": "exponential",
     "fb": "Each value is twice the one before.",
     "ok": true
    }
   ],
   "sol": [
    {
     "f": "[[plot 0 5 0 45 | dots 1,5 2,10 3,20 4,40]]",
     "c": "The curve climbs faster and faster."
    },
    {
     "w": "$\\dfrac{10}{5} = \\dfrac{20}{10} = \\dfrac{40}{20} = 2$",
     "r": "Check the ratios of the values."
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
       "m": "A1"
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
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "A parabola has its vertex at the origin and focus $(0, -5)$. Write its equation and say which way it opens.",
     "sol": [
      {
       "w": "$p = -5$",
       "r": "Read $p$ from the focus.",
       "m": "M1"
      },
      {
       "w": "$y = -\\dfrac{1}{20}x^2$",
       "r": "Use $y = \\dfrac{1}{4p}x^2$.",
       "m": "A1"
      },
      {
       "w": "It opens downward, because the focus is below the vertex",
       "r": "Compare the focus with the vertex.",
       "m": "A1"
      },
      {
       "f": "[[plot -16 16 -12 3 | fn -x^2/20 | pt 0,-5 e focus]]",
       "c": ""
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
       "w": "Move the graph of $y = x^2$ down $4$ units",
       "r": "Use the constant $-4$.",
       "m": "M1"
      },
      {
       "w": "[[plot -5 5 -5 6 | 1,0,-4 | pt -2,0 nw (−2, 0) | pt 2,0 ne (2, 0) | pt 0,-4 se (0, −4)]]",
       "r": "The vertex is (0, −4).",
       "m": "A1"
      },
      {
       "w": "Zeros $x = -2$ and $x = 2$",
       "r": "Read where the graph meets the $x$-axis.",
       "m": "A1"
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
       "w": "Reflect in the $x$-axis",
       "r": "The minus sign turns the graph over.",
       "m": "A1"
      },
      {
       "w": "Then move up $6$ units",
       "r": "The constant shifts the graph.",
       "m": "A1"
      },
      {
       "w": "Range $y \\le 6$",
       "r": "The vertex $(0, 6)$ is the highest point.",
       "m": "A1"
      },
      {
       "f": "[[plot -5 5 -6 8 | -1,0,6 | 1,0,0 | pt 0,6 ne (0, 6)]]",
       "c": "The dashed curve is y = x²."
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
       "w": "$x = -\\dfrac{b}{2a} = -\\dfrac{-6}{2(1)} = 3$",
       "r": "Substitute $a = 1$ and $b = -6$.",
       "m": "M1"
      },
      {
       "w": "$9 - 18 + 5 = -4$, vertex $(3, -4)$",
       "r": "Put $x = 3$ into the equation.",
       "m": "A1"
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
       "w": "$y$-intercept $5$",
       "r": "Put $x = 0$ into the equation.",
       "m": "A1"
      },
      {
       "w": "Range $y \\ge -4$",
       "r": "The parabola opens upward.",
       "m": "A1"
      },
      {
       "f": "[[plot -1 7 -5 7 | 1,-6,5 | pt 3,-4 s (3, −4) | pt 0,5 e (0, 5)]]",
       "c": ""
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
       "w": "Differences $9, 15, 21$, second differences $6, 6$",
       "r": "Take differences twice.",
       "m": "M1"
      },
      {
       "w": "Quadratic, because the second differences are constant",
       "r": "Name the model.",
       "m": "R1"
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
       "w": "$y = 3x^2$",
       "r": "Check $3 = a(1)^2$ gives $a = 3$.",
       "m": "A1"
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
       "w": "$x = -\\dfrac{b}{2a} = -\\dfrac{3}{2(-0.5)}$",
       "r": "Substitute $a = -0.5$ and $b = 3$.",
       "m": "M1"
      },
      {
       "w": "$x = 3$",
       "r": "Work out the value.",
       "m": "A1"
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
       "w": "$y = -0.5(3)^2 + 3(3)$",
       "r": "Put $x = 3$ into the equation.",
       "m": "M1"
      },
      {
       "w": "$4.5$ m",
       "r": "Work out the value.",
       "m": "A1"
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
       "w": "$-0.5x(x - 6) = 0$",
       "r": "The height is zero at the ground. Factor.",
       "m": "M1"
      },
      {
       "w": "$6$ m",
       "r": "The other root, $x = 0$, is the nozzle.",
       "m": "A1"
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
       "w": "$4p = 40$, so $p = 10$",
       "r": "Compare with $y = \\dfrac{1}{4p}x^2$.",
       "m": "M1"
      },
      {
       "w": "Focus $(0, 10)$",
       "r": "The focus is $p$ units above the vertex.",
       "m": "A1"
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
       "w": "$y = \\dfrac{1}{40}(30)^2$",
       "r": "The rim is $30$ cm each side of the middle.",
       "m": "M1"
      },
      {
       "w": "$22.5$ cm",
       "r": "Work out the value.",
       "m": "A1"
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
       "w": "$22.5 - 10$",
       "r": "Subtract the height of the focus from the depth.",
       "m": "M1"
      },
      {
       "w": "$12.5$ cm",
       "r": "Work out the difference.",
       "m": "A1"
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
     "ok": false
    },
    {
     "t": "$y = -4x^2$",
     "fb": "That opens downward.",
     "ok": false
    },
    {
     "t": "$y = 4x^2$",
     "fb": "$4 = a(1)^2$ gives $a = 4$.",
     "ok": true
    },
    {
     "t": "$y = x^2 + 4$",
     "fb": "That has its vertex at $(0, 4)$.",
     "ok": false
    }
   ],
   "sol": [
    {
     "w": "$y = ax^2$ through $(1, 4)$ gives $a = 4$",
     "r": "Put the point into the equation."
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
   "opts": [
    {
     "t": "$y = -\\dfrac12 x^2$",
     "fb": "Use $\\dfrac{1}{4p}$, not $\\dfrac{1}{p}$.",
     "ok": false
    },
    {
     "t": "$y = -\\dfrac18 x^2$",
     "fb": "$p = -2$, so $\\dfrac{1}{4p} = -\\dfrac18$.",
     "ok": true
    },
    {
     "t": "$y = \\dfrac18 x^2$",
     "fb": "The focus is below the vertex, so $a$ is negative.",
     "ok": false
    },
    {
     "t": "$y = -2x^2$",
     "fb": "$-2$ is $p$, not $a$.",
     "ok": false
    }
   ],
   "sol": [
    {
     "w": "$y = \\dfrac{1}{4p}x^2$ with $p = -2$",
     "r": "Substitute into the standard form."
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
     "ok": false
    },
    {
     "t": "$y = -x^2 - 4$",
     "fb": "Its $y$-intercept is $-4$.",
     "ok": false
    },
    {
     "t": "$y = x^2 + 4$",
     "fb": "It opens upward.",
     "ok": false
    },
    {
     "t": "$y = -x^2 + 4$",
     "fb": "$a < 0$ and $c = 4$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "w": "$y = ax^2 + c$ opens downward when $a < 0$ and crosses at $(0, c)$",
     "r": "Check the sign of $a$ and the value of $c$."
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
     "ok": false
    },
    {
     "t": "$y = x^2 - 3$",
     "fb": "That is a shift down, not a reflection.",
     "ok": false
    },
    {
     "t": "$y = -x^2 + 3$",
     "fb": "The $3$ changes sign too.",
     "ok": false
    },
    {
     "t": "$y = -x^2 - 3$",
     "fb": "Every output changes sign.",
     "ok": true
    }
   ],
   "sol": [
    {
     "w": "$y = -(x^2 + 3) = -x^2 - 3$",
     "r": "Multiply the whole output by $-1$."
    },
    {
     "f": "[[plot -4 4 -10 10 | 1,0,3 | -1,0,-3]]",
     "c": "The dashed curve is the reflection."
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
     "ok": false
    },
    {
     "t": "$y = x^2 - 1$",
     "fb": "Its axis is $x = 0$.",
     "ok": false
    },
    {
     "t": "$y = x^2 - 2x + 5$",
     "fb": "Its axis is $x = 1$.",
     "ok": false
    }
   ],
   "sol": [
    {
     "w": "$x = -\\dfrac{b}{2a}$, so $b = 2a$ is needed",
     "r": "Use the axis formula."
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
     "ok": false
    },
    {
     "t": "the area of a square as its side grows",
     "fb": "The area is $s^2$, which is quadratic.",
     "ok": false
    },
    {
     "t": "a taxi fare with a fixed fee and a price for each kilometer",
     "fb": "It rises by the same amount each kilometer.",
     "ok": true
    },
    {
     "t": "the height of a ball thrown into the air",
     "fb": "It rises and then falls.",
     "ok": false
    }
   ],
   "sol": [
    {
     "f": "[[plot 0 8 0 60 | line 6,10 | xl distance (km) | yl fare]]",
     "c": "Equal steps in distance give equal steps in fare."
    },
    {
     "w": "A constant amount of change gives a linear function",
     "r": "Look at how the value changes."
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
       "w": "$-12 = a(2)^2$",
       "r": "Put the point into the equation.",
       "m": "M1"
      },
      {
       "w": "$a = -3$",
       "r": "Divide by $4$.",
       "m": "A1"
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
       "w": "Narrower and opening downward",
       "r": "$|a| = 3$ and $a < 0$.",
       "m": "A1"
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
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find its focus.",
     "sol": [
      {
       "w": "$4p = 16$, so $p = 4$",
       "r": "Compare with $y = \\dfrac{1}{4p}x^2$.",
       "m": "M1"
      },
      {
       "w": "Focus $(0, 4)$",
       "r": "The focus is $p$ units above the vertex.",
       "m": "A1"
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
       "w": "$\\dfrac{1}{16}(8)^2 = 4$",
       "r": "Put $x = 8$ into the equation. The result matches the height of the focus.",
       "m": "A1"
      },
      {
       "f": "[[plot -12 12 -2 9 | fn x^2/16 | pt 0,4 nw focus | pt 8,4 e (8, 4) | guide 0,4 8,4]]",
       "c": ""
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
       "w": "$45$ m",
       "r": "Put $t = 0$ into the function.",
       "m": "A1"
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
       "w": "$-5t^2 + 45 = 0$, so $t^2 = 9$",
       "r": "The height is zero on the ground.",
       "m": "M1"
      },
      {
       "w": "$t = 3$ s",
       "r": "Time cannot be negative.",
       "m": "A1"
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
       "w": "$y = -x^2 + c$ with $c = 4$",
       "r": "The graph opens downward with vertex $(0, 4)$.",
       "m": "M1"
      },
      {
       "w": "$y = -x^2 + 4$",
       "r": "Check with $(2, 0)$: $-4 + 4 = 0$.",
       "m": "A1"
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
       "w": "$y \\le 4$",
       "r": "The vertex is the highest point.",
       "m": "A1"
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
       "w": "$-2x(x - 4) = 0$",
       "r": "Factor out $-2x$.",
       "m": "M1"
      },
      {
       "w": "$x = 0$ and $x = 4$",
       "r": "Set each factor equal to zero.",
       "m": "A1"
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
       "w": "$x = \\dfrac{0 + 4}{2} = 2$, $y = 8$",
       "r": "The vertex is halfway between the zeros.",
       "m": "A1"
      },
      {
       "w": "Range $y \\le 8$",
       "r": "The parabola opens downward.",
       "m": "A1"
      },
      {
       "f": "[[plot -1 5 -3 10 | -2,8,0 | pt 2,8 n (2, 8)]]",
       "c": ""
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
       "w": "Linear, because the differences are all $4$",
       "r": "Take the differences.",
       "m": "M1"
      },
      {
       "w": "$y = 4x + 2$",
       "r": "Use slope $4$ and the point $(1, 6)$.",
       "m": "A1"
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
       "w": "$x = 12$",
       "r": "Solve $4x + 2 = 50$.",
       "m": "A1"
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
       "w": "$-\\dfrac18 x(x - 8) = 0$",
       "r": "The height is zero at the water. Factor.",
       "m": "M1"
      },
      {
       "w": "$8$ m",
       "r": "The zeros are $x = 0$ and $x = 8$.",
       "m": "A1"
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
       "w": "$x = 4$",
       "r": "The axis of symmetry is halfway between the zeros.",
       "m": "M1"
      },
      {
       "w": "$y = -2 + 4 = 2$ m",
       "r": "Put $x = 4$ into the equation.",
       "m": "A1"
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
       "w": "$-\\dfrac18 x^2 + x = 1.5$, so $x^2 - 8x + 12 = 0$",
       "r": "Set the height equal to $1.5$ and multiply by $-8$.",
       "m": "M1"
      },
      {
       "w": "$x = 2$ and $x = 6$, so just under $4$ m",
       "r": "Factor and subtract the positions.",
       "m": "A1"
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
       "w": "$3 = a(6)^2$",
       "r": "The point $(6, 3)$ is on the rim.",
       "m": "M1"
      },
      {
       "w": "$a = \\dfrac{1}{12}$",
       "r": "Divide by $36$.",
       "m": "A1"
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
       "w": "$4p = 12$, so $p = 3$",
       "r": "Compare with $y = \\dfrac{1}{4p}x^2$.",
       "m": "M1"
      },
      {
       "w": "Focus $(0, 3)$",
       "r": "The focus is $p$ units above the vertex.",
       "m": "A1"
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
       "w": "The rim is at height $3$ and so is the focus",
       "r": "Compare the two heights.",
       "m": "M1"
      },
      {
       "w": "No, it sits level with the rim",
       "r": "State the conclusion.",
       "m": "R1"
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
