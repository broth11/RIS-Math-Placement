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
   "id": "f8-s-m1",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "Which parabola opens downward and has vertex $(0, 4)$?",
   "opts": [
    {
     "t": "$y = -2x^2 + 4$",
     "fb": "The leading number is negative and $c = 4$.",
     "ok": true
    },
    {
     "t": "$y = -(x + 4)^2$",
     "fb": "The vertex is $(-4, 0)$.",
     "ok": false
    },
    {
     "t": "$y = -2x^2 - 4$",
     "fb": "The vertex is $(0, -4)$.",
     "ok": false
    },
    {
     "t": "$y = 2x^2 + 4$",
     "fb": "That opens upward.",
     "ok": false
    }
   ],
   "sol": [
    {
     "f": "[[plot -4 4 -6 6 | fn -2x^2+4 | pt 0,4 ne (0, 4)]]",
     "c": ""
    },
    {
     "w": "$a < 0$ and $c = 4$",
     "r": "Read the sign and the constant."
    }
   ],
   "marks": 1,
   "pages": [
    1,
    3
   ],
   "calc": true
  },
  {
   "id": "f8-s-m2",
   "type": "mcq",
   "kind": "First step",
   "stem": "The $y$-values $4, 8, 16, 32$ for $x = 1, 2, 3, 4$ are best modeled by",
   "opts": [
    {
     "t": "a quadratic function",
     "fb": "The second differences are not constant.",
     "ok": false
    },
    {
     "t": "an exponential function",
     "fb": "Each value doubles.",
     "ok": true
    },
    {
     "t": "a linear function",
     "fb": "The differences are not constant.",
     "ok": false
    },
    {
     "t": "none of these",
     "fb": "There is a constant ratio.",
     "ok": false
    }
   ],
   "sol": [
    {
     "w": "$\\dfrac{8}{4} = \\dfrac{16}{8} = 2$",
     "r": "Check the ratios."
    }
   ],
   "marks": 1,
   "pages": [
    6
   ],
   "calc": true
  },
  {
   "id": "f8-s-f1",
   "type": "frq",
   "level": "On-level",
   "title": "Focus",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "A parabola has equation $y = \\dfrac{1}{20}x^2$. Find its focus.",
     "sol": [
      {
       "w": "$\\dfrac{1}{4p} = \\dfrac{1}{20}$",
       "r": "Compare with the focus form.",
       "m": "M1"
      },
      {
       "w": "$4p = 20$",
       "r": "Take reciprocals of both sides.",
       "m": "M1"
      },
      {
       "w": "$(0, 5)$",
       "r": "The focus is at height $p$.",
       "m": "A1"
      },
      {
       "f": "[[plot -14 14 -3 11 | fn x^2/20 | pt 0,5 ne (0, 5)]]",
       "c": ""
      }
     ],
     "ans": "$(0, 5)$"
    }
   ],
   "marks": 3,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "f8-s-f2",
   "type": "frq",
   "level": "Advanced",
   "title": "Two forms",
   "stem": "Let $f(x) = x^2 - 8x + 7$.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find the axis of symmetry and the vertex.",
     "sol": [
      {
       "w": "$x = -\\dfrac{-8}{2} = 4$",
       "r": "Use the axis formula.",
       "m": "M1"
      },
      {
       "w": "$f(4) = 16 - 32 + 7$",
       "r": "Put $x = 4$ into the rule.",
       "m": "M1"
      },
      {
       "w": "Vertex $(4, -9)$",
       "r": "Write the point.",
       "m": "A1"
      },
      {
       "f": "[[plot -1 9 -10 8 | fn x^2-8x+7 | va 4 | pt 4,-9 se (4, −9)]]",
       "c": ""
      }
     ],
     "ans": "$x = 4$, $(4, -9)$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Write $f$ in the form $(x - h)^2 + k$.",
     "sol": [
      {
       "w": "$h = 4$ and $k = -9$",
       "r": "Use the vertex.",
       "m": "M1"
      },
      {
       "w": "$f(x) = (x - 4)^2 - 9$",
       "r": "Write the vertex form.",
       "m": "A1"
      }
     ],
     "ans": "$(x - 4)^2 - 9$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Give the range.",
     "sol": [
      {
       "w": "The parabola opens upward",
       "r": "Read the leading coefficient.",
       "m": "M1"
      },
      {
       "w": "$f(x) \\ge -9$",
       "r": "The vertex is the lowest point.",
       "m": "A1"
      }
     ],
     "ans": "$f(x) \\ge -9$"
    }
   ],
   "marks": 7,
   "pages": [
    4,
    5
   ],
   "calc": true
  }
 ]
};
