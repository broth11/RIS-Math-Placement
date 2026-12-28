window.UNITS=window.UNITS||{};
window.UNITS.u8={
 "id": "u8",
 "no": 8,
 "title": "Geometry and 3D Trigonometry",
 "pages": [
  {
   "n": 1,
   "title": "Distance, midpoint and kinds of triangles",
   "skills": "8.01, 8.02, 8.03",
   "topic": "Points and lines",
   "uses": [
    "u7.1"
   ],
   "goal": "Find distances and midpoints from coordinates, and use the squares of the sides to classify a triangle.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "u8-p1-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "How do you find the midpoint of a segment?",
     "opts": [
      {
       "t": "Take the square root of the sum of the squares",
       "fb": "This is part of the distance formula.",
       "ok": false,
       "y": "Used the tool for length instead of position."
      },
      {
       "t": "Add all four coordinates and divide by $4$",
       "fb": "A point needs two separate coordinates.",
       "ok": false,
       "y": "Mixed the two directions into a single number."
      },
      {
       "t": "Subtract the coordinates and divide by $2$",
       "fb": "This gives half of the change, not a position.",
       "ok": false,
       "y": "Took differences, which measure how far apart the ends are."
      },
      {
       "t": "Find the mean of the $x$-coordinates and the mean of the $y$-coordinates",
       "fb": "The midpoint is halfway in both directions.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "The midpoint is halfway across and halfway up, so treat the two directions separately."
      },
      {
       "f": "[[plot 0 9 0 7 | grid | seg 1,2 7,6 cc | pt 4,4 nw M | tag 1,2 w A | tag 7,6 e B]]",
       "c": "M is halfway across and halfway up."
      },
      {
       "w": "Midpoint $= \\left(\\dfrac{x_1 + x_2}{2}, \\dfrac{y_1 + y_2}{2}\\right)$",
       "r": "Halve the sum of each coordinate.",
       "rules": [
        [
         "Midpoint formula",
         "$M = \\left(\\dfrac{x_1 + x_2}{2}, \\dfrac{y_1 + y_2}{2}\\right)$",
         "the ends are $(x_1, y_1)$ and $(x_2, y_2)$"
        ]
       ],
       "y": "The midpoint is halfway across and halfway up, so each of its coordinates is the mean of the two ends."
      },
      {
       "k": "From $(1, 2)$ to $(7, 6)$ this gives $(4, 4)$, three across and two up from each end."
      }
     ],
     "marks": 1
    },
    {
     "id": "u8-p1-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student finds the distance from $(1, 2)$ to $(4, 6)$ as $\\sqrt{3^2 + 4^2} = 3 + 4 = 7$. What is wrong?",
     "opts": [
      {
       "t": "$\\sqrt{9 + 16}$ is $\\sqrt{25}$, not $3 + 4$",
       "fb": "Add first, then take the root.",
       "ok": true
      },
      {
       "t": "Nothing is wrong",
       "fb": "The straight path must be shorter than going $3$ across and $4$ up.",
       "ok": false,
       "y": "Thought the straight path is as long as going round the corner."
      },
      {
       "t": "The squares should be subtracted",
       "fb": "The Pythagorean theorem adds the squares.",
       "ok": false,
       "y": "Subtracted the squares, although the legs add in a right triangle."
      },
      {
       "t": "The differences should be $5$ and $8$",
       "fb": "Distance uses differences: $4 - 1 = 3$ and $6 - 2 = 4$.",
       "ok": false,
       "y": "Misread the differences as sums of the coordinates."
      }
     ],
     "sol": [
      {
       "p": "Look at the last step: the root was taken of each square separately. Is that allowed?"
      },
      {
       "f": "[[plot 0 6 0 7 | grid | seg 1,2 4,6 cc | slope 1,2 4,6 | name 2.1,4.4 5]]",
       "c": "The distance is the hypotenuse of a right triangle with legs 3 and 4."
      },
      {
       "w": "Distance $= \\sqrt{(4 - 1)^2 + (6 - 2)^2} = \\sqrt{9 + 16}$",
       "r": "Put the two points in.",
       "rules": [
        [
         "Distance formula",
         "$d = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$",
         "from $(1, 2)$ to $(4, 6)$"
        ]
       ],
       "y": "The two differences are the legs of a right triangle, and the distance is its hypotenuse."
      },
      {
       "w": "Distance $= \\sqrt{25} = 5$",
       "r": "Add under the root before you take the square root."
      },
      {
       "k": "$5$ is longer than each leg and shorter than $3 + 4 = 7$, as a straight path should be."
      }
     ],
     "marks": 1
    },
    {
     "id": "u8-p1-m3",
     "type": "mcq",
     "kind": "First step",
     "stem": "$M(2, 5)$ is the midpoint of $AB$, and $A$ is $(-1, 3)$. Which equation finds the $x$-coordinate of $B$?\n\n[[plot -3 7 0 9 | grid | seg -1,3 2,5 | pt -1,3 w A(−1, 3) | pt 2,5 se M(2, 5)]]",
     "opts": [
      {
       "t": "$\\dfrac{-1 + x}{2} = 2$",
       "fb": "The mean of the two $x$-coordinates is $2$.",
       "ok": true
      },
      {
       "t": "$\\dfrac{-1 + 2}{2} = x$",
       "fb": "This finds the midpoint of $A$ and $M$.",
       "ok": false,
       "y": "Found the point halfway between $A$ and $M$, but $M$ is already the middle."
      },
      {
       "t": "$-1 + x = 2$",
       "fb": "The sum must be divided by $2$.",
       "ok": false,
       "y": "Added the ends but did not halve."
      },
      {
       "t": "$\\dfrac{-1 + x}{2} = 5$",
       "fb": "$5$ is the $y$-coordinate of $M$.",
       "ok": false,
       "y": "Set the mean of the $x$-values equal to a $y$-value."
      }
     ],
     "sol": [
      {
       "p": "$M$ is the mean of $A$ and $B$. Write that sentence for the $x$-coordinates only."
      },
      {
       "f": "[[plot -3 7 0 9 | grid | seg -1,3 5,7 cc | pt -1,3 w A(−1, 3) | pt 2,5 se M(2, 5) | pt 5,7 ne B(x, ?)]]",
       "c": "$M$ is halfway, so $B$ is as far past $M$ as $A$ is before it."
      },
      {
       "w": "$\\dfrac{-1 + x}{2} = 2$",
       "r": "Let $x$ be the unknown coordinate of $B$ and write the mean of the two ends.",
       "rules": [
        [
         "Midpoint formula",
         "$M = \\left(\\dfrac{x_1 + x_2}{2}, \\dfrac{y_1 + y_2}{2}\\right)$",
         "$x_1 = -1$, $x_2 = x$, and the middle is $2$"
        ]
       ],
       "y": "The midpoint is halfway across and halfway up, so each of its coordinates is the mean of the two ends."
      },
      {
       "w": "$-1 + x = 4$, so $x = 5$",
       "r": "Multiply both sides by $2$, then add $1$."
      },
      {
       "k": "From $-1$ to $2$ is $3$ steps, and $3$ more steps reach $5$."
      }
     ],
     "marks": 1
    },
    {
     "id": "u8-p1-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "A triangle has the corners $A(0, 0)$, $B(6, 0)$ and $C(8, 3)$. What kind of triangle is it?\n\n[[plot -2 10 -2 7 | grid | poly 0,0 6,0 8,3 | tag 0,0 nw A | tag 6,0 se B | tag 8,3 n C]]",
     "opts": [
      {
       "t": "Obtuse",
       "fb": "$AC^2 = 73$ is more than $36 + 13 = 49$.",
       "ok": true
      },
      {
       "t": "Acute",
       "fb": "That needs $AC^2$ to be less than $49$.",
       "ok": false,
       "y": "Compared the wrong way round."
      },
      {
       "t": "Right",
       "fb": "That needs $AC^2$ to be equal to $49$.",
       "ok": false,
       "y": "Did not compare the squares."
      },
      {
       "t": "Not a triangle",
       "fb": "The points are not on one line.",
       "ok": false,
       "y": "Mixed up the squares and the lengths."
      }
     ],
     "sol": [
      {
       "p": "Find the squares of the three sides. Then compare the largest with the sum of the other two."
      },
      {
       "w": "$AB^2 = 36$, $BC^2 = 2^2 + 3^2 = 13$, $AC^2 = 8^2 + 3^2 = 73$",
       "r": "Square the changes in $x$ and $y$.",
       "rules": [
        [
         "Distance formula",
         "$d = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$",
         "the squares of the three sides"
        ]
       ],
       "y": "The two differences are the legs of a right triangle, and the distance is its hypotenuse."
      },
      {
       "w": "$73 > 36 + 13$",
       "r": "The largest square is too big for a right angle.",
       "rules": [
        [
         "Acute and obtuse test",
         "with longest side $c$: $c^2 < a^2 + b^2$ is acute and $c^2 > a^2 + b^2$ is obtuse",
         "$c^2 = 73$, $a^2 + b^2 = 49$"
        ]
       ],
       "y": "Opening the angle facing $c$ past $90^\\circ$ pushes its ends apart, so $c$ grows longer than in the right triangle. Closing it makes $c$ shorter."
      },
      {
       "k": "In the diagram the angle at $B$ is clearly more than $90^\\circ$, because $C$ is to the right of $B$."
      }
     ],
     "marks": 1
    },
    {
     "id": "u8-p1-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Use the formulas",
     "stem": "$P$ is $(-3, 8)$ and $Q$ is $(5, 2)$.",
     "hint": "sketch",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the midpoint of $PQ$.",
       "sol": [
        {
         "p": "Halfway between two points means taking the mean of the $x$-values and the mean of the $y$-values."
        },
        {
         "f": "[[plot -5 8 -1 10 | grid | seg -3,8 5,2 cc | pt 1,5 ne midpoint | tag -3,8 w P | tag 5,2 e Q]]",
         "c": "The midpoint is halfway along $PQ$."
        },
        {
         "w": "Midpoint $= \\left(\\dfrac{-3 + 5}{2}, \\dfrac{8 + 2}{2}\\right)$",
         "r": "Put the two ends in.",
         "m": "M1",
         "rules": [
          [
           "Midpoint formula",
           "$M = \\left(\\dfrac{x_1 + x_2}{2}, \\dfrac{y_1 + y_2}{2}\\right)$",
           "$P(-3, 8)$ and $Q(5, 2)$"
          ]
         ],
         "y": "The midpoint is halfway across and halfway up, so each of its coordinates is the mean of the two ends."
        },
        {
         "w": "Midpoint $= (1, 5)$",
         "r": "Work out each mean.",
         "m": "A1"
        },
        {
         "k": "Both steps match: $P$ to the middle is $4$ right and $3$ down, and so is the middle to $Q$."
        }
       ],
       "ans": "$(1, 5)$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Find the length of $PQ$.",
       "sol": [
        {
         "p": "The length is the hypotenuse of the right triangle made by the change across and the change up."
        },
        {
         "f": "[[plot -5 8 -1 10 | grid | seg -3,8 5,2 cc | slope -3,8 5,2 | tag -3,8 w P | tag 5,2 e Q]]",
         "c": "Draw the right triangle. The length of $PQ$ is its hypotenuse."
        },
        {
         "w": "Length $PQ = \\sqrt{(5 - (-3))^2 + (2 - 8)^2}$",
         "r": "Put the two ends in.",
         "m": "M1",
         "rules": [
          [
           "Distance formula",
           "$d = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$",
           "$(x_1, y_1) = (-3, 8)$ and $(x_2, y_2) = (5, 2)$"
          ]
         ],
         "y": "The two differences are the legs of a right triangle, and the distance is its hypotenuse."
        },
        {
         "w": "Length $PQ = \\sqrt{64 + 36}$",
         "r": "Square $8$ and $-6$. Both squares are positive.",
         "m": "A1"
        },
        {
         "w": "Length $PQ = \\sqrt{100} = 10$",
         "r": "Add, then take the square root.",
         "m": "A1"
        },
        {
         "k": "The legs $8$ and $6$ are twice $4$ and $3$, so the hypotenuse is twice $5$."
        }
       ],
       "ans": "$10$"
      }
     ],
     "marks": 5
    },
    {
     "id": "u8-p1-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Exact lengths",
     "stem": "",
     "hint": "sketch",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find the distance from $(-2, -1)$ to $(4, 2)$. Give an exact answer and a value to $3$ significant figures.",
       "sol": [
        {
         "p": "Find the two legs from the coordinates, then keep the root exact before rounding."
        },
        {
         "f": "[[plot -4 7 -3 4 | grid | seg -2,-1 4,2 cc | slope -2,-1 4,2]]",
         "c": "Draw the right triangle. The distance is its hypotenuse, and the legs are $6$ and $3$."
        },
        {
         "w": "Distance $= \\sqrt{(4 - (-2))^2 + (2 - (-1))^2} = \\sqrt{6^2 + 3^2}$",
         "r": "Put the two points in.",
         "m": "M1",
         "rules": [
          [
           "Distance formula",
           "$d = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$",
           "from $(-2, -1)$ to $(4, 2)$"
          ]
         ],
         "y": "The two differences are the legs of a right triangle, and the distance is its hypotenuse."
        },
        {
         "w": "Distance $= \\sqrt{45} = \\sqrt{9 \\times 5} = 3\\sqrt{5}$",
         "r": "Take out the square factor, $9$.",
         "m": "A1",
         "rules": [
          [
           "Product of roots",
           "$\\sqrt[n]{ab} = \\sqrt[n]{a} \\cdot \\sqrt[n]{b}$",
           "$a = 9$ and $b = 5$"
          ]
         ],
         "y": "Raise $\\sqrt[n]{a} \\cdot \\sqrt[n]{b}$ to the power $n$ and you get $ab$, so it is the $n$th root of $ab$."
        },
        {
         "w": "Distance $= 6.71$ $(6.7082\\ldots)$",
         "r": "Work out the decimal and round to $3$ figures.",
         "m": "A1"
        },
        {
         "k": "The answer must lie between the longer leg, $6$, and the two legs together, $9$."
        }
       ],
       "ans": "$3\\sqrt{5} \\approx 6.71$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "$M(3, -2)$ is the midpoint of $CD$. $C$ is $(7, 1)$. Find $D$.",
       "sol": [
        {
         "p": "The midpoint is known and one end is missing, so write a mean for each coordinate and solve."
        },
        {
         "f": "[[plot -4 10 -7 3 | grid | seg 3,-2 7,1 cc | guide 3,-2 -1,-5 -o | tag 3,-2 se M(3, −2) | tag 7,1 nw C(7, 1) | tag -1,-5 w D(x, y)]]",
         "c": "$D$ is as far from $M$ as $C$ is, on the other side."
        },
        {
         "w": "$\\dfrac{7 + x}{2} = 3$ and $\\dfrac{1 + y}{2} = -2$",
         "r": "Let $D$ be $(x, y)$ and write one equation for each coordinate.",
         "m": "M1",
         "rules": [
          [
           "Midpoint formula",
           "$M = \\left(\\dfrac{x_1 + x_2}{2}, \\dfrac{y_1 + y_2}{2}\\right)$",
           "$C(7, 1)$ and the middle $(3, -2)$"
          ]
         ],
         "y": "The midpoint is halfway across and halfway up, so each of its coordinates is the mean of the two ends."
        },
        {
         "w": "$7 + x = 6$, so $x = -1$",
         "r": "Multiply by $2$, then subtract $7$.",
         "m": "A1"
        },
        {
         "w": "$1 + y = -4$, so $y = -5$ and $D$ is $(-1, -5)$",
         "r": "Multiply by $2$, then subtract $1$.",
         "m": "A1"
        },
        {
         "k": "From $C$ to $M$ is $4$ left and $3$ down. The same step again reaches $(-1, -5)$."
        }
       ],
       "ans": "$(-1, -5)$"
      }
     ],
     "marks": 6
    },
    {
     "id": "u8-p1-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "A circle and a triangle",
     "stem": "$AB$ is a diameter of a circle, with $A(-4, 1)$ and $B(2, 9)$.",
     "hint": "sketch",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "Find the center and the radius.",
       "sol": [
        {
         "p": "The center of a circle is the middle of any diameter, and the radius is half its length."
        },
        {
         "w": "Center $= \\left(\\dfrac{-4 + 2}{2}, \\dfrac{1 + 9}{2}\\right) = (-1, 5)$",
         "r": "Find the middle of $AB$.",
         "m": "M1A1",
         "rules": [
          [
           "Midpoint formula",
           "$M = \\left(\\dfrac{x_1 + x_2}{2}, \\dfrac{y_1 + y_2}{2}\\right)$",
           "$A(-4, 1)$ and $B(2, 9)$"
          ]
         ],
         "y": "The midpoint is halfway across and halfway up, so each of its coordinates is the mean of the two ends."
        },
        {
         "w": "$AB = \\sqrt{(2 + 4)^2 + (9 - 1)^2} = \\sqrt{36 + 64} = 10$",
         "r": "Find the length of the diameter.",
         "m": "M1",
         "rules": [
          [
           "Distance formula",
           "$d = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$",
           "from $A$ to $B$"
          ]
         ],
         "y": "The two differences are the legs of a right triangle, and the distance is its hypotenuse."
        },
        {
         "w": "Radius $= 5$",
         "r": "Halve the diameter.",
         "m": "A1",
         "rules": [
          [
           "Diameter and radius",
           "$r = \\dfrac{d}{2}$, where $d$ is the diameter",
           "$d = 10$"
          ]
         ],
         "y": "A diameter runs right across through the center, so it is two radii end to end."
        },
        {
         "k": "From the center to $A$: $\\sqrt{9 + 16} = 5$, the radius."
        }
       ],
       "ans": "Center $(-1, 5)$, radius $5$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Is $P(3, 8)$ on the circle?",
       "sol": [
        {
         "p": "A point is on the circle exactly when it is one radius from the center, so measure that distance."
        },
        {
         "f": "[[geo auto | circ -1,5 5 | seg -4,1 2,9 | seg -1,5 3,8 | dot -1,5 -4,1 2,9 3,8 | tag -4,1 sw A(−4, 1) | tag 2,9 ne B(2, 9) | tag 3,8 e P(3, 8) | tag -1,5 nw C(−1, 5)]]",
         "c": ""
        },
        {
         "w": "Distance from the center: $\\sqrt{(3 + 1)^2 + (8 - 5)^2} = \\sqrt{16 + 9} = 5$",
         "r": "Measure from $(-1, 5)$ to $P$.",
         "m": "M1",
         "rules": [
          [
           "Distance formula",
           "$d = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$",
           "from $(-1, 5)$ to $P(3, 8)$"
          ]
         ],
         "y": "The two differences are the legs of a right triangle, and the distance is its hypotenuse."
        },
        {
         "w": "Yes, because the distance equals the radius",
         "r": "Compare: $5 = 5$.",
         "m": "R1",
         "rules": [
          [
           "Points on a circle",
           "a point is on a circle when its distance from the center equals the radius",
           "the radius is $5$"
          ]
         ],
         "y": "A circle is made of all the points at one fixed distance from its center."
        },
        {
         "k": "The step from the center is $4$ across and $3$ up, a $3$, $4$, $5$ triangle."
        }
       ],
       "ans": "Yes"
      },
      {
       "label": "c",
       "marks": 3,
       "text": "Find the area of triangle $APB$. You may use the fact that the angle at $P$ is $90^\\circ$.",
       "sol": [
        {
         "p": "With the right angle at $P$, the two sides that meet there are a base and a height."
        },
        {
         "f": "[[geo auto | circ -1,5 5 | part -4,1 3,8 2,9 | rt 3,8 2,9 -4,1 | tag -4,1 sw A | tag 2,9 ne B | tag 3,8 e P]]",
         "c": "The angle at P is a right angle, so AP and BP are the base and height."
        },
        {
         "w": "$AP = \\sqrt{(3 + 4)^2 + (8 - 1)^2} = \\sqrt{98} = 7\\sqrt{2}$",
         "r": "Find one side next to the right angle.",
         "m": "A1",
         "rules": [
          [
           "Distance formula",
           "$d = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$",
           "from $A(-4, 1)$ to $P(3, 8)$"
          ]
         ],
         "y": "The two differences are the legs of a right triangle, and the distance is its hypotenuse."
        },
        {
         "w": "$PB = \\sqrt{(2 - 3)^2 + (9 - 8)^2} = \\sqrt{2}$",
         "r": "Find the other side next to the right angle.",
         "m": "A1",
         "rules": [
          [
           "Distance formula",
           "$d = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$",
           "from $P(3, 8)$ to $B(2, 9)$"
          ]
         ],
         "y": "The two differences are the legs of a right triangle, and the distance is its hypotenuse."
        },
        {
         "w": "Area $= \\dfrac{1}{2} \\times 7\\sqrt{2} \\times \\sqrt{2} = \\dfrac{1}{2}(14) = 7$",
         "r": "Take half of the product of the two sides.",
         "m": "A1",
         "rules": [
          [
           "Area of a triangle",
           "$A = \\dfrac12 bh$",
           "$b = 7\\sqrt2$ and $h = \\sqrt2$"
          ]
         ],
         "y": "A triangle is half of a rectangle with the same base and height."
        },
        {
         "k": "Pythagoras agrees: $AP^2 + PB^2 = 98 + 2 = 100$, the square of the diameter."
        }
       ],
       "ans": "$7$ square units"
      }
     ],
     "marks": 9
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 2,
   "title": "Slopes and shapes on a grid",
   "skills": "8.04, 8.07, 8.13",
   "topic": "Points and lines",
   "uses": [
    1,
    "u3.3"
   ],
   "goal": "Use slopes and lengths to name a shape, and find a missing corner.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "u8-p2-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "A line has slope $\\dfrac{2}{5}$. What is the slope of a line perpendicular to it?",
     "opts": [
      {
       "t": "$-\\dfrac{5}{2}$",
       "fb": "Turn the fraction upside down and change the sign.",
       "ok": true
      },
      {
       "t": "$\\dfrac{2}{5}$",
       "fb": "This is the slope of a parallel line.",
       "ok": false,
       "y": "Gave the slope of a parallel line."
      },
      {
       "t": "$\\dfrac{5}{2}$",
       "fb": "The sign must change too.",
       "ok": false,
       "y": "Flipped the fraction but kept the sign."
      },
      {
       "t": "$-\\dfrac{2}{5}$",
       "fb": "The fraction must be turned upside down too.",
       "ok": false,
       "y": "Changed the sign but did not flip the fraction."
      }
     ],
     "sol": [
      {
       "p": "Perpendicular slopes are linked by two changes. Find the number that makes the product right."
      },
      {
       "f": "[[plot -6 6 -5 5 | grid | line 0.4,0 | dash -2.5,0]]",
       "c": "The lines meet at a right angle."
      },
      {
       "w": "$\\dfrac{2}{5} \\times \\left(-\\dfrac{5}{2}\\right) = -1$",
       "r": "Flip the fraction, change its sign, and multiply to test.",
       "rules": [
        [
         "Perpendicular lines",
         "$m_1 \\times m_2 = -1$",
         "$m_1 = \\tfrac25$, so $m_2 = -\\tfrac52$"
        ]
       ],
       "y": "A quarter turn swaps the rise and the run and changes one sign, so $\\dfrac{p}{q}$ becomes $-\\dfrac{q}{p}$."
      },
      {
       "k": "The first line goes $5$ right and $2$ up. Turned a quarter turn, that is $2$ right and $5$ down."
      }
     ],
     "marks": 1
    },
    {
     "id": "u8-p2-m2",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "How are $y = 3x + 1$ and $6x - 2y = 7$ related?",
     "opts": [
      {
       "t": "Perpendicular",
       "fb": "Their slopes would have to multiply to $-1$.",
       "ok": false,
       "y": "Saw related numbers and assumed a right angle."
      },
      {
       "t": "Parallel",
       "fb": "Both have slope $3$, and their $y$-intercepts are different.",
       "ok": true
      },
      {
       "t": "The same line",
       "fb": "The $y$-intercepts are $1$ and $-\\tfrac72$.",
       "ok": false,
       "y": "Matched the slopes and forgot to compare the intercepts."
      },
      {
       "t": "They cross, but not at a right angle",
       "fb": "Lines with equal slopes do not cross.",
       "ok": false,
       "y": "Expected two lines with equal slopes to cross."
      }
     ],
     "sol": [
      {
       "p": "Put the second equation into the same form as the first, then compare slopes and intercepts."
      },
      {
       "f": "[[plot -4 5 -7 7 | grid | line 3,1 | dash 3,-3.5]]",
       "c": "The lines have the same slope and different y-intercepts."
      },
      {
       "w": "$-2y = -6x + 7$, so $y = 3x - \\dfrac{7}{2}$",
       "r": "Solve the second equation for $y$.",
       "rules": [
        [
         "Slope-intercept form",
         "$y = mx + b$",
         "$m = 3$ and $b = -\\tfrac72$"
        ]
       ],
       "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
      },
      {
       "w": "$3 = 3$ and $1 \\ne -\\dfrac{7}{2}$",
       "r": "Compare the slopes, then the intercepts.",
       "rules": [
        [
         "Parallel lines",
         "$m_2 = m_1$",
         "both slopes are $3$"
        ]
       ],
       "y": "Parallel lines rise by the same amount for each step across, so they never get closer or farther apart."
      },
      {
       "k": "At $x = 0$ the heights are $1$ and $-3.5$, and they stay $4.5$ apart everywhere."
      }
     ],
     "marks": 1
    },
    {
     "id": "u8-p2-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student says that the line perpendicular to $y = 4$ through $(3, 1)$ is $y = 1$. What should it be?",
     "hint": "sketch",
     "opts": [
      {
       "t": "$y = 1$",
       "fb": "This is horizontal, so it is parallel to $y = 4$.",
       "ok": false,
       "y": "Kept the line flat, which makes it parallel to $y = 4$."
      },
      {
       "t": "$x = 1$",
       "fb": "This is vertical, but it does not pass through $(3, 1)$.",
       "ok": false,
       "y": "Chose a vertical line with the point's $y$-value."
      },
      {
       "t": "$x = 3$",
       "fb": "$y = 4$ is horizontal, so the perpendicular line is vertical.",
       "ok": true
      },
      {
       "t": "$y = -\\dfrac{1}{4}x$",
       "fb": "The $4$ is a height, not a slope.",
       "ok": false,
       "y": "Read the height $4$ as a slope."
      }
     ],
     "sol": [
      {
       "p": "Picture $y = 4$. A line at right angles to it points the other way."
      },
      {
       "f": "[[plot -2 7 -2 6 | grid | line 0,4 | vl 3 | pt 3,1 e (3, 1)]]",
       "c": ""
      },
      {
       "w": "$y = 4$ has slope $0$",
       "r": "Read it as a horizontal line."
      },
      {
       "w": "$x = 3$",
       "r": "Draw the vertical line through $(3, 1)$, using its $x$-coordinate.",
       "rules": [
        [
         "Vertical and horizontal lines",
         "$x = c$ is vertical, and $y = c$ is horizontal",
         "the perpendicular is $x = c$ with $c = 3$"
        ]
       ],
       "y": "On $x = c$ every point has the same $x$-value and any height. On $y = c$ the height never changes."
      },
      {
       "k": "The point $(3, 1)$ satisfies $x = 3$, and a vertical line meets a flat one at $90^\\circ$."
      }
     ],
     "marks": 1
    },
    {
     "id": "u8-p2-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "In the four-sided shape $ABCD$, the slopes are: $AB$ $\\dfrac13$, $BC$ $2$, $CD$ $\\dfrac13$, $DA$ $-1$. What is the shape?",
     "opts": [
      {
       "t": "A parallelogram",
       "fb": "$BC$ and $DA$ do not have equal slopes.",
       "ok": false,
       "y": "Checked one pair only."
      },
      {
       "t": "A rectangle",
       "fb": "No two slopes have the product $-1$.",
       "ok": false,
       "y": "Did not test for right angles."
      },
      {
       "t": "A trapezoid",
       "fb": "Only one pair of opposite sides is parallel.",
       "ok": true
      },
      {
       "t": "A kite",
       "fb": "A kite with parallel sides has two pairs of them.",
       "ok": false,
       "y": "Guessed from the name."
      }
     ],
     "sol": [
      {
       "p": "Compare the slopes of opposite sides. $AB$ and $CD$ are opposite, and so are $BC$ and $DA$."
      },
      {
       "w": "$AB$ and $CD$: $\\dfrac13 = \\dfrac13$",
       "r": "Parallel.",
       "rules": [
        [
         "Parallel lines",
         "$m_2 = m_1$",
         "equal slopes"
        ]
       ],
       "y": "Parallel lines rise by the same amount for each step across, so they never get closer or farther apart."
      },
      {
       "w": "$BC$ and $DA$: $2 \\ne -1$",
       "r": "Not parallel.",
       "rules": [
        [
         "Quadrilateral names",
         "parallelogram: two pairs of parallel sides; trapezoid: one pair; rhombus: four equal sides; rectangle: four right angles; square: both",
         "one pair of parallel sides"
        ]
       ],
       "y": "Each name adds a condition, so one shape can carry several names."
      },
      {
       "k": "The products of the slopes of neighboring sides are $\\dfrac23$ and $-\\dfrac13$, so there are no right angles either."
      }
     ],
     "marks": 1
    },
    {
     "id": "u8-p2-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Compare slopes",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Decide if $y = \\dfrac{1}{3}x - 2$ and $3x + y = 5$ are parallel, perpendicular or neither.",
       "sol": [
        {
         "p": "The relationship is decided by the two slopes, so find the one that is hidden."
        },
        {
         "w": "$y = -3x + 5$",
         "r": "Subtract $3x$ to write the second line in slope-intercept form.",
         "m": "M1",
         "rules": [
          [
           "Slope-intercept form",
           "$y = mx + b$",
           "$m = -3$ and $b = 5$"
          ]
         ],
         "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
        },
        {
         "w": "$\\dfrac{1}{3} \\times (-3) = -1$",
         "r": "Multiply the slopes.",
         "m": "A1"
        },
        {
         "w": "Perpendicular",
         "r": "Conclude from the product.",
         "m": "R1",
         "rules": [
          [
           "Perpendicular lines",
           "$m_1 \\times m_2 = -1$",
           "$m_1 = \\tfrac13$ and $m_2 = -3$"
          ]
         ],
         "y": "A quarter turn swaps the rise and the run and changes one sign, so $\\dfrac{p}{q}$ becomes $-\\dfrac{q}{p}$."
        },
        {
         "f": "[[plot -5 7 -5 6 | grid | line 0.333,-2 | dash -3,5]]",
         "c": ""
        },
        {
         "k": "One line climbs $1$ in $3$ across, and the other drops $3$ in $1$ across: a quarter turn."
        }
       ],
       "ans": "Perpendicular"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Write the equation of the line parallel to $y = -5x + 2$ through $(0, 8)$.",
       "sol": [
        {
         "p": "Parallel means the same slope, and the given point is on the $y$-axis."
        },
        {
         "w": "$m = -5$",
         "r": "Copy the slope.",
         "m": "M1",
         "rules": [
          [
           "Parallel lines",
           "$m_2 = m_1$",
           "$m_1 = -5$"
          ]
         ],
         "y": "Parallel lines rise by the same amount for each step across, so they never get closer or farther apart."
        },
        {
         "w": "$y = -5x + 8$",
         "r": "Use $(0, 8)$ as the $y$-intercept.",
         "m": "A1",
         "rules": [
          [
           "Slope-intercept form",
           "$y = mx + b$",
           "$m = -5$ and $b = 8$"
          ]
         ],
         "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
        },
        {
         "f": "[[plot -4 5 -4 10 | grid | line -5,2 | dash -5,8 | pt 0,8 ne (0, 8)]]",
         "c": ""
        },
        {
         "k": "The two lines are always $6$ apart in height, so they never meet."
        }
       ],
       "ans": "$y = -5x + 8$"
      }
     ],
     "marks": 5
    },
    {
     "id": "u8-p2-f2",
     "type": "frq",
     "level": "On-level",
     "title": "The fourth corner",
     "stem": "$ABCD$ is a parallelogram with $A(-3, -1)$, $B(2, 1)$ and $C(4, 5)$.\n\n[[plot -5 7 -2 7 | grid | seg -3,-1 2,1 cc | seg 2,1 4,5 cc | tag -3,-1 w A | tag 2,1 se B | tag 4,5 ne C]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the coordinates of $D$.",
       "sol": [
        {
         "p": "The path from $B$ to $C$ is the same as the path from $A$ to $D$."
        },
        {
         "w": "From $B$ to $C$: right $2$ and up $4$",
         "r": "Subtract the coordinates.",
         "m": "M1",
         "rules": [
          [
           "Parallelogram properties",
           "opposite sides are equal and parallel, opposite angles are equal, and the diagonals bisect each other",
           "$AD$ is equal and parallel to $BC$"
          ]
         ],
         "y": "One diagonal cuts it into two congruent triangles."
        },
        {
         "w": "$D(-3 + 2, -1 + 4) = D(-1, 3)$",
         "r": "Move $A$ in the same way.",
         "m": "A1"
        },
        {
         "f": "[[plot -5 7 -2 7 | grid | poly -3,-1 2,1 4,5 -1,3 | tag -3,-1 w A | tag 2,1 se B | tag 4,5 ne C | tag -1,3 nw D]]",
         "c": "Complete the shape."
        },
        {
         "k": "The diagonals $AC$ and $BD$ have the same midpoint, $(0.5, 2)$."
        }
       ],
       "ans": "$D(-1, 3)$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Show that $ABCD$ is not a rectangle.",
       "sol": [
        {
         "p": "A rectangle needs a right angle. Test the slopes of two neighboring sides."
        },
        {
         "w": "$AB$: $\\dfrac{2}{5}$, $BC$: $\\dfrac42 = 2$",
         "r": "Rise over run.",
         "m": "M1",
         "rules": [
          [
           "Slope",
           "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
           "$AB$ and $BC$"
          ]
         ],
         "y": "Slope is the change in $y$ for each step of $1$ in $x$, so share the total change in $y$ over the total change in $x$."
        },
        {
         "w": "$\\dfrac25 \\times 2 = \\dfrac45 \\ne -1$",
         "r": "So there is no right angle at $B$.",
         "m": "A1",
         "rules": [
          [
           "Perpendicular lines",
           "$m_1 \\times m_2 = -1$",
           "the product must be $-1$"
          ]
         ],
         "y": "A quarter turn swaps the rise and the run and changes one sign, so $\\dfrac{p}{q}$ becomes $-\\dfrac{q}{p}$."
        },
        {
         "k": "In a rectangle the diagonals are equal, but $AC^2 = 85$ and $BD^2 = 13$."
        }
       ],
       "ans": "The slopes $\\dfrac25$ and $2$ do not have the product $-1$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Is $ABCD$ a rhombus? Give a reason.",
       "sol": [
        {
         "p": "A rhombus has four equal sides. Compare $AB$ and $BC$."
        },
        {
         "w": "$AB = \\sqrt{5^2 + 2^2} = \\sqrt{29}$, $BC = \\sqrt{2^2 + 4^2} = \\sqrt{20}$",
         "r": "Find both lengths.",
         "m": "M1",
         "rules": [
          [
           "Distance formula",
           "$d = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$",
           "$AB$ and $BC$"
          ]
         ],
         "y": "The two differences are the legs of a right triangle, and the distance is its hypotenuse."
        },
        {
         "w": "No, because $\\sqrt{29} \\ne \\sqrt{20}$",
         "r": "The sides are not equal.",
         "m": "A1"
        },
        {
         "k": "The diagonals have slopes $\\dfrac67$ and $-\\dfrac23$. They are not perpendicular, as they would be in a rhombus."
        }
       ],
       "ans": "No, because $AB \\ne BC$"
      }
     ],
     "marks": 6
    },
    {
     "id": "u8-p2-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "What shape is it?",
     "stem": "The points are $A(-2, 1)$, $B(2, 3)$, $C(4, -1)$ and $D(0, -3)$.\n\n[[plot -5 7 -5 5 | grid | poly -2,1 2,3 4,-1 0,-3 | pt -2,1 nw A(−2, 1) | pt 2,3 n B(2, 3) | pt 4,-1 e C(4, −1) | pt 0,-3 s D(0, −3)]]",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Show that $ABCD$ is a parallelogram.",
       "sol": [
        {
         "p": "A parallelogram has both pairs of opposite sides parallel, so compare slopes side by side."
        },
        {
         "f": "[[plot -5 7 -5 5 | grid | poly -2,1 2,3 4,-1 0,-3 | slope -2,1 2,3 | slope 0,-3 4,-1 | pt -2,1 nw A | pt 2,3 n B | pt 4,-1 e C | pt 0,-3 s D]]",
         "c": "$AB$ and $DC$ each go up $2$ for $4$ across."
        },
        {
         "w": "Slope of $AB = \\dfrac{3 - 1}{2 - (-2)} = \\dfrac{1}{2}$ and slope of $DC = \\dfrac{-1 - (-3)}{4 - 0} = \\dfrac{1}{2}$",
         "r": "Find the slopes of one pair of opposite sides.",
         "m": "M1",
         "rules": [
          [
           "Slope",
           "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
           "the sides $AB$ and $DC$"
          ]
         ],
         "y": "Slope is the change in $y$ for each step of $1$ in $x$, so share the total change in $y$ over the total change in $x$."
        },
        {
         "w": "Slope of $BC = \\dfrac{-1 - 3}{4 - 2} = -2$ and slope of $AD = \\dfrac{-3 - 1}{0 - (-2)} = -2$",
         "r": "Find the slopes of the other pair.",
         "m": "A1",
         "rules": [
          [
           "Slope",
           "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
           "the sides $BC$ and $AD$"
          ]
         ],
         "y": "Slope is the change in $y$ for each step of $1$ in $x$, so share the total change in $y$ over the total change in $x$."
        },
        {
         "w": "Both pairs of opposite sides are parallel, so $ABCD$ is a parallelogram",
         "r": "Conclude from the equal slopes.",
         "m": "R1",
         "rules": [
          [
           "Parallelogram test",
           "if both pairs of opposite sides are parallel, the shape is a parallelogram",
           "$AB \\parallel DC$ and $BC \\parallel AD$"
          ]
         ],
         "y": "This is what the word parallelogram means: a four-sided shape whose opposite sides run the same way."
        },
        {
         "k": "From $A$ to $B$ is $4$ right and $2$ up, and from $D$ to $C$ is the same move."
        }
       ],
       "ans": "Both pairs of opposite sides are parallel (AG)"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Show that it is a rectangle.",
       "sol": [
        {
         "p": "A parallelogram becomes a rectangle with just one right angle, so test one corner."
        },
        {
         "w": "Slope of $AB \\times$ slope of $BC = \\dfrac{1}{2} \\times (-2) = -1$",
         "r": "Multiply the slopes of two sides that meet.",
         "m": "M1",
         "rules": [
          [
           "Perpendicular lines",
           "$m_1 \\times m_2 = -1$",
           "the slopes are $\\tfrac12$ and $-2$"
          ]
         ],
         "y": "A quarter turn swaps the rise and the run and changes one sign, so $\\dfrac{p}{q}$ becomes $-\\dfrac{q}{p}$."
        },
        {
         "w": "$AB$ and $BC$ are perpendicular, so the parallelogram is a rectangle",
         "r": "Conclude: one right angle is enough.",
         "m": "R1",
         "rules": [
          [
           "Rectangle test",
           "a parallelogram with one right angle is a rectangle",
           "the right angle is at $B$"
          ]
         ],
         "y": "Opposite angles of a parallelogram are equal and neighbors add to $180^\\circ$, so all four become $90^\\circ$."
        },
        {
         "k": "The diagonals agree: $AC^2 = 6^2 + 2^2 = 40$ and $BD^2 = 2^2 + 6^2 = 40$."
        }
       ],
       "ans": "$AB \\perp BC$ (AG)"
      },
      {
       "label": "c",
       "marks": 3,
       "text": "The line $kx + 3y = 6$ is perpendicular to $AB$. Find $k$.",
       "sol": [
        {
         "p": "The unknown line must turn a quarter turn from $AB$, which fixes its slope."
        },
        {
         "w": "$y = -\\dfrac{k}{3}x + 2$",
         "r": "Solve the equation for $y$.",
         "m": "M1",
         "rules": [
          [
           "Slope-intercept form",
           "$y = mx + b$",
           "$m = -\\tfrac{k}{3}$"
          ]
         ],
         "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
        },
        {
         "w": "$-\\dfrac{k}{3} = -2$",
         "r": "Set the slope equal to the perpendicular of $\\tfrac12$.",
         "m": "M1",
         "rules": [
          [
           "Perpendicular lines",
           "$m_1 \\times m_2 = -1$",
           "$\\tfrac12 \\times (-2) = -1$"
          ]
         ],
         "y": "A quarter turn swaps the rise and the run and changes one sign, so $\\dfrac{p}{q}$ becomes $-\\dfrac{q}{p}$."
        },
        {
         "w": "$k = 6$",
         "r": "Multiply both sides by $-3$.",
         "m": "A1"
        },
        {
         "k": "With $k = 6$ the line is $y = -2x + 2$, parallel to side $BC$, which is at right angles to $AB$."
        }
       ],
       "ans": "$k = 6$"
      }
     ],
     "marks": 8
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 3,
   "title": "The perpendicular bisector",
   "skills": "N8.22",
   "topic": "Points and lines",
   "uses": [
    1,
    2
   ],
   "goal": "Find the line of all points that are equally far from two points, and use it.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "u8-p3-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "$P$ is on the perpendicular bisector of $AB$. What do you know about $P$?\n\n[[geo auto 240 200 | seg -4,0 4,0 | seg 0,-1.5 0,5.5 | rt 0,0 4,0 0,5 | tick -4,0 0,0 | tick 0,0 4,0 | dash -4,0 0,4 | dash 4,0 0,4 | dot 0,4 | tag -4,0 w A | tag 4,0 e B | tag 0,4 ne P]]",
     "opts": [
      {
       "t": "$PA = PB$",
       "fb": "The two right triangles are congruent.",
       "ok": true
      },
      {
       "t": "$P$ is the midpoint of $AB$",
       "fb": "The midpoint is only one point of the line.",
       "ok": false,
       "y": "Took one point for the whole line."
      },
      {
       "t": "The angle $APB$ is $90^\\circ$",
       "fb": "The right angle is where the line crosses $AB$.",
       "ok": false,
       "y": "Put the right angle at the wrong place."
      },
      {
       "t": "$PA = AB$",
       "fb": "This is true only at one height, where triangle $ABP$ is equilateral.",
       "ok": false,
       "y": "Assumed an equilateral triangle."
      }
     ],
     "sol": [
      {
       "p": "Compare the two right triangles on the left and on the right of the line."
      },
      {
       "w": "They share one leg, and the other legs are equal",
       "r": "The line goes through the midpoint."
      },
      {
       "w": "So the hypotenuses $PA$ and $PB$ are equal",
       "r": "Two equal legs give equal hypotenuses.",
       "rules": [
        [
         "Perpendicular bisector",
         "the line through the midpoint of $AB$ at a right angle to $AB$; its points are the points equally far from $A$ and $B$",
         "$P$ is any point of the line"
        ]
       ],
       "y": "Folding along this line puts $A$ on $B$, so every point of the fold is as far from one as from the other."
      },
      {
       "k": "When $P$ moves up, both distances grow together, because the picture stays symmetrical."
      }
     ],
     "marks": 1
    },
    {
     "id": "u8-p3-m2",
     "type": "mcq",
     "kind": "First step",
     "stem": "$A$ is $(2, 1)$ and $B$ is $(8, 5)$. Which two facts give the perpendicular bisector of $AB$?",
     "opts": [
      {
       "t": "It goes through $(2, 1)$ and has slope $-\\dfrac32$",
       "fb": "This line is perpendicular, but it does not cut $AB$ in half.",
       "ok": false,
       "y": "Used $A$ in place of the midpoint."
      },
      {
       "t": "It goes through $(6, 4)$ and has slope $-\\dfrac32$",
       "fb": "These are the changes in $x$ and $y$, not a midpoint.",
       "ok": false,
       "y": "Subtracted the coordinates."
      },
      {
       "t": "It goes through $(5, 3)$ and has slope $\\dfrac23$",
       "fb": "This is the line $AB$ itself.",
       "ok": false,
       "y": "Kept the slope of $AB$."
      },
      {
       "t": "It goes through $(5, 3)$ and has slope $-\\dfrac32$",
       "fb": "The midpoint, and the opposite reciprocal of $\\dfrac23$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "The name tells you what you need: \"bisector\" gives a point, and \"perpendicular\" gives a slope."
      },
      {
       "w": "$\\left(\\dfrac{2 + 8}{2}, \\dfrac{1 + 5}{2}\\right) = (5, 3)$",
       "r": "The midpoint.",
       "rules": [
        [
         "Midpoint formula",
         "$M = \\left(\\dfrac{x_1 + x_2}{2}, \\dfrac{y_1 + y_2}{2}\\right)$",
         "$(2, 1)$ and $(8, 5)$"
        ]
       ],
       "y": "The midpoint is halfway across and halfway up, so each of its coordinates is the mean of the two ends."
      },
      {
       "w": "slope of $AB = \\dfrac46 = \\dfrac23$, so the slope is $-\\dfrac32$",
       "r": "Turn the fraction over and change the sign.",
       "rules": [
        [
         "Perpendicular lines",
         "$m_1 \\times m_2 = -1$",
         "$\\dfrac23 \\times \\left(-\\dfrac32\\right) = -1$"
        ]
       ],
       "y": "A quarter turn swaps the rise and the run and changes one sign, so $\\dfrac{p}{q}$ becomes $-\\dfrac{q}{p}$."
      },
      {
       "k": "From $(5, 3)$ go $2$ right and $3$ down to $(7, 0)$. It is $\\sqrt{26}$ from both $A$ and $B$."
      }
     ],
     "marks": 1
    },
    {
     "id": "u8-p3-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "$A$ is $(0, 4)$ and $B$ is $(6, 0)$. A student writes the perpendicular bisector as $y - 4 = \\dfrac32 x$. What is the correct equation?",
     "opts": [
      {
       "t": "$y - 2 = \\dfrac32(x - 3)$",
       "fb": "The line has to go through the midpoint $(3, 2)$.",
       "ok": true
      },
      {
       "t": "$y - 2 = -\\dfrac32(x - 3)$",
       "fb": "The slope of $AB$ is negative, so this slope is positive.",
       "ok": false,
       "y": "Did not change the sign."
      },
      {
       "t": "$y - 2 = -\\dfrac23(x - 3)$",
       "fb": "This is the line $AB$.",
       "ok": false,
       "y": "Kept the slope of $AB$."
      },
      {
       "t": "$y - 4 = \\dfrac32 x$",
       "fb": "This line goes through $A$.",
       "ok": false,
       "y": "Used $A$ in place of the midpoint."
      }
     ],
     "sol": [
      {
       "p": "Check the slope and the point of the student's line, one at a time."
      },
      {
       "w": "slope of $AB = -\\dfrac23$, so $\\dfrac32$ is correct",
       "r": "The slope is not the mistake.",
       "rules": [
        [
         "Perpendicular lines",
         "$m_1 \\times m_2 = -1$",
         "$-\\dfrac23 \\times \\dfrac32 = -1$"
        ]
       ],
       "y": "A quarter turn swaps the rise and the run and changes one sign, so $\\dfrac{p}{q}$ becomes $-\\dfrac{q}{p}$."
      },
      {
       "w": "The midpoint is $(3, 2)$, so $y - 2 = \\dfrac32(x - 3)$",
       "r": "The line must cut $AB$ in half.",
       "rules": [
        [
         "Midpoint formula",
         "$M = \\left(\\dfrac{x_1 + x_2}{2}, \\dfrac{y_1 + y_2}{2}\\right)$",
         "$(0, 4)$ and $(6, 0)$"
        ]
       ],
       "y": "The midpoint is halfway across and halfway up, so each of its coordinates is the mean of the two ends."
      },
      {
       "k": "The point $(5, 5)$ is on this line, and $25 + 1 = 26$ and $1 + 25 = 26$ are its squared distances to $A$ and $B$."
      }
     ],
     "marks": 1
    },
    {
     "id": "u8-p3-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "Which point is equally far from $A(1, 3)$ and $B(7, 3)$?",
     "opts": [
      {
       "t": "$(3, 4)$",
       "fb": "It is much closer to $A$.",
       "ok": false,
       "y": "Swapped the coordinates of the middle."
      },
      {
       "t": "$(4.5, 3)$",
       "fb": "It is $3.5$ from $A$ and $2.5$ from $B$.",
       "ok": false,
       "y": "Found the middle wrongly."
      },
      {
       "t": "$(4, 9)$",
       "fb": "Every point with $x = 4$ works.",
       "ok": true
      },
      {
       "t": "$(7, 9)$",
       "fb": "It is straight above $B$.",
       "ok": false,
       "y": "Looked at one point only."
      }
     ],
     "sol": [
      {
       "p": "$AB$ is horizontal, so its perpendicular bisector is a vertical line."
      },
      {
       "w": "midpoint $(4, 3)$",
       "r": "The middle of $1$ and $7$ is $4$.",
       "rules": [
        [
         "Perpendicular bisector",
         "the line through the midpoint of $AB$ at a right angle to $AB$; its points are the points equally far from $A$ and $B$",
         "the line $x = 4$"
        ]
       ],
       "y": "Folding along this line puts $A$ on $B$, so every point of the fold is as far from one as from the other."
      },
      {
       "w": "$(4, 9)$ is on $x = 4$",
       "r": "Its height does not matter."
      },
      {
       "k": "Both distances are $\\sqrt{3^2 + 6^2} = \\sqrt{45}$."
      }
     ],
     "marks": 1
    },
    {
     "id": "u8-p3-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Midpoint, slope, line",
     "stem": "$A$ is $(-2, 3)$ and $B$ is $(4, 1)$.\n\n[[plot -4 8 -3 6 | grid | seg -2,3 4,1 cc | tag -2,3 w A | tag 4,1 e B]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the midpoint of $AB$ and the slope of $AB$.",
       "sol": [
        {
         "p": "Take the mean of the coordinates for the midpoint, and compare the changes for the slope."
        },
        {
         "w": "$\\left(\\dfrac{-2 + 4}{2}, \\dfrac{3 + 1}{2}\\right) = (1, 2)$",
         "r": "Add and halve.",
         "m": "A1",
         "rules": [
          [
           "Midpoint formula",
           "$M = \\left(\\dfrac{x_1 + x_2}{2}, \\dfrac{y_1 + y_2}{2}\\right)$",
           "$(-2, 3)$ and $(4, 1)$"
          ]
         ],
         "y": "The midpoint is halfway across and halfway up, so each of its coordinates is the mean of the two ends."
        },
        {
         "w": "$\\dfrac{1 - 3}{4 - (-2)} = -\\dfrac13$",
         "r": "Down $2$ and right $6$.",
         "m": "A1",
         "rules": [
          [
           "Slope",
           "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
           "$(-2, 3)$ and $(4, 1)$"
          ]
         ],
         "y": "Slope is the change in $y$ for each step of $1$ in $x$, so share the total change in $y$ over the total change in $x$."
        },
        {
         "k": "From $A$ to the midpoint is right $3$ and down $1$, half of the way to $B$."
        }
       ],
       "ans": "$(1, 2)$ and $-\\dfrac13$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the equation of the perpendicular bisector of $AB$.",
       "sol": [
        {
         "p": "Use the midpoint and the perpendicular slope."
        },
        {
         "w": "The slope is $3$",
         "r": "Turn $-\\dfrac13$ over and change its sign.",
         "m": "M1",
         "rules": [
          [
           "Perpendicular lines",
           "$m_1 \\times m_2 = -1$",
           "$-\\dfrac13 \\times 3 = -1$"
          ]
         ],
         "y": "A quarter turn swaps the rise and the run and changes one sign, so $\\dfrac{p}{q}$ becomes $-\\dfrac{q}{p}$."
        },
        {
         "w": "$y - 2 = 3(x - 1)$, or $y = 3x - 1$",
         "r": "Put in the point $(1, 2)$.",
         "m": "A1",
         "rules": [
          [
           "Point-slope form",
           "$y - y_1 = m(x - x_1)$",
           "$(1, 2)$, slope $3$"
          ]
         ],
         "y": "The slope from $(x_1, y_1)$ to any point $(x, y)$ on the line is $\\dfrac{y - y_1}{x - x_1} = m$. Multiply across."
        },
        {
         "f": "[[plot -4 8 -3 6 | grid | seg -2,3 4,1 cc | line 3,-1 | pt 1,2 e M | tag -2,3 w A | tag 4,1 e B]]",
         "c": "Let $M$ be the midpoint. The line crosses $AB$ there."
        },
        {
         "k": "$(0, -1)$ is on the line. Its squared distances are $4 + 16 = 20$ to $A$ and $16 + 4 = 20$ to $B$."
        }
       ],
       "ans": "$y = 3x - 1$"
      }
     ],
     "marks": 4
    },
    {
     "id": "u8-p3-f2",
     "type": "frq",
     "level": "On-level",
     "title": "A bus stop between two houses",
     "stem": "On a map in kilometers, two houses are at $A(1, 4)$ and $B(5, 2)$. A straight road runs along the $x$-axis.\n\n[[plot -3 9 -1 8 | grid | pt 1,4 nw A | pt 5,2 ne B]]",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find the equation of the line of all points that are equally far from the two houses.",
       "sol": [
        {
         "p": "This is the perpendicular bisector of $AB$."
        },
        {
         "w": "midpoint: $(3, 3)$",
         "r": "Take the means of the coordinates.",
         "m": "A1",
         "rules": [
          [
           "Midpoint formula",
           "$M = \\left(\\dfrac{x_1 + x_2}{2}, \\dfrac{y_1 + y_2}{2}\\right)$",
           "$(1, 4)$ and $(5, 2)$"
          ]
         ],
         "y": "The midpoint is halfway across and halfway up, so each of its coordinates is the mean of the two ends."
        },
        {
         "w": "slope of $AB$: $\\dfrac{2 - 4}{5 - 1} = -\\dfrac12$, so the slope is $2$",
         "r": "Opposite reciprocal.",
         "m": "M1",
         "rules": [
          [
           "Perpendicular bisector",
           "the line through the midpoint of $AB$ at a right angle to $AB$; its points are the points equally far from $A$ and $B$",
           "through $(3, 3)$, slope $2$"
          ]
         ],
         "y": "Folding along this line puts $A$ on $B$, so every point of the fold is as far from one as from the other."
        },
        {
         "w": "$y = 2x - 3$",
         "r": "From $y - 3 = 2(x - 3)$.",
         "m": "A1"
        },
        {
         "k": "$(4, 5)$ is on the line. It is $\\sqrt{10}$ from each house."
        }
       ],
       "ans": "$y = 2x - 3$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "A bus stop on the road is equally far from both houses. Where is it?",
       "sol": [
        {
         "p": "On the road $y = 0$. Put this in the equation from (a)."
        },
        {
         "w": "$0 = 2x - 3$",
         "r": "The stop is on both lines.",
         "m": "M1",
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
         "w": "$x = 1.5$, so the stop is at $(1.5, 0)$",
         "r": "Solve for $x$.",
         "m": "A1"
        },
        {
         "f": "[[plot -3 9 -1 8 | grid | line 2,-3 | seg 1,4 1.5,0 | seg 5,2 1.5,0 | pt 1,4 nw A | pt 5,2 ne B | pt 1.5,0 se stop]]",
         "c": "The two paths to the stop are equal."
        },
        {
         "k": "$2 \\times 1.5 - 3 = 0$, so the stop is on the line from (a)."
        }
       ],
       "ans": "$(1.5, 0)$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "How far is the stop from each house?",
       "sol": [
        {
         "p": "Use one house for the answer and the other one to check it."
        },
        {
         "w": "$\\sqrt{(1.5 - 1)^2 + (0 - 4)^2} = \\sqrt{16.25}$",
         "r": "From $A$ to the stop.",
         "m": "M1",
         "rules": [
          [
           "Distance formula",
           "$d = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$",
           "$(1, 4)$ and $(1.5, 0)$"
          ]
         ],
         "y": "The two differences are the legs of a right triangle, and the distance is its hypotenuse."
        },
        {
         "w": "$4.03$ km",
         "r": "Take the square root.",
         "m": "A1"
        },
        {
         "k": "From $B$: $\\sqrt{3.5^2 + 2^2} = \\sqrt{16.25}$ too."
        }
       ],
       "ans": "$4.03$ km"
      }
     ],
     "marks": 7
    },
    {
     "id": "u8-p3-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "A circle through three points",
     "stem": "A circle goes through $A(-1, 2)$, $B(5, 2)$ and $C(3, 6)$.\n\n[[plot -4 8 -1 8 | grid | pt -1,2 w A | pt 5,2 e B | pt 3,6 ne C]]",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find the equations of the perpendicular bisectors of $AB$ and $BC$.",
       "sol": [
        {
         "p": "$AB$ is horizontal, so its bisector is vertical. For $BC$, find the midpoint and the slope."
        },
        {
         "w": "For $AB$: $x = 2$",
         "r": "The middle of $-1$ and $5$.",
         "m": "A1",
         "rules": [
          [
           "Perpendicular bisector",
           "the line through the midpoint of $AB$ at a right angle to $AB$; its points are the points equally far from $A$ and $B$",
           "$AB$ is horizontal"
          ]
         ],
         "y": "Folding along this line puts $A$ on $B$, so every point of the fold is as far from one as from the other."
        },
        {
         "w": "For $BC$: midpoint $(4, 4)$, slope of $BC = \\dfrac{6 - 2}{3 - 5} = -2$",
         "r": "So the bisector has slope $\\dfrac12$.",
         "m": "M1",
         "rules": [
          [
           "Perpendicular lines",
           "$m_1 \\times m_2 = -1$",
           "$-2 \\times \\dfrac12 = -1$"
          ]
         ],
         "y": "A quarter turn swaps the rise and the run and changes one sign, so $\\dfrac{p}{q}$ becomes $-\\dfrac{q}{p}$."
        },
        {
         "w": "$y - 4 = \\dfrac12(x - 4)$",
         "r": "Use the midpoint.",
         "m": "A1"
        },
        {
         "k": "$(6, 5)$ is on the second line, and it is $\\sqrt{10}$ from both $B$ and $C$."
        }
       ],
       "ans": "$x = 2$ and $y - 4 = \\dfrac12(x - 4)$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the center of the circle.",
       "sol": [
        {
         "p": "The center is equally far from all three points, so it is on both bisectors."
        },
        {
         "w": "$y - 4 = \\dfrac12(2 - 4) = -1$",
         "r": "Put $x = 2$ in the second equation.",
         "m": "M1"
        },
        {
         "w": "The center is $(2, 3)$",
         "r": "$y = 4 - 1$.",
         "m": "A1"
        },
        {
         "k": "On a sketch, $(2, 3)$ is a little above $AB$ and in the middle of it."
        }
       ],
       "ans": "$(2, 3)$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Find the exact radius.",
       "sol": [
        {
         "p": "The radius is the distance from the center to any of the three points."
        },
        {
         "w": "$\\sqrt{(5 - 2)^2 + (2 - 3)^2}$",
         "r": "From the center to $B$.",
         "m": "M1",
         "rules": [
          [
           "Distance formula",
           "$d = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$",
           "$(2, 3)$ and $(5, 2)$"
          ]
         ],
         "y": "The two differences are the legs of a right triangle, and the distance is its hypotenuse."
        },
        {
         "w": "$\\sqrt{10}$",
         "r": "$9 + 1 = 10$.",
         "m": "A1"
        },
        {
         "f": "[[plot -4 8 -1 8 | grid | fn 3+sqrt(10-(x-2)^2) ; -1.16227 5.16227 | fn 3-sqrt(10-(x-2)^2) ; -1.16227 5.16227 | pt -1,2 w A | pt 5,2 e B | pt 3,6 ne C | pt 2,3 n center]]",
         "c": "The circle goes through all three points."
        },
        {
         "k": "To $C$ it is $\\sqrt{1^2 + 3^2} = \\sqrt{10}$ as well."
        }
       ],
       "ans": "$\\sqrt{10}$"
      }
     ],
     "marks": 7
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 4,
   "title": "The distance from a point to a line",
   "skills": "8.06",
   "topic": "Points and lines",
   "uses": [
    2,
    3
   ],
   "goal": "Find the perpendicular through the point, find where it meets the line, and measure.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "u8-p4-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "$P$ is a point that is not on the line $L$. How do you measure the distance from $P$ to $L$?\n\n[[geo auto 260 170 | seg 0,0 10,0 | seg 4,0 4,4 | rt 4,0 10,0 4,4 | dash 4,4 1,0 | dash 4,4 8,0 | dot 4,4 | tag 4,4 n P | tag 10,0 e L]]",
     "opts": [
      {
       "t": "Along the segment from $P$ that is perpendicular to $L$",
       "fb": "It is the shortest path to the line.",
       "ok": true
      },
      {
       "t": "Along any segment from $P$ to $L$",
       "fb": "The dashed segments are longer.",
       "ok": false,
       "y": "Thought that all paths are equal."
      },
      {
       "t": "Straight down from $P$, whatever the slope of $L$",
       "fb": "This works only when $L$ is horizontal.",
       "ok": false,
       "y": "Used the vertical distance."
      },
      {
       "t": "From $P$ to the $y$-intercept of $L$",
       "fb": "This point has no special place on the line.",
       "ok": false,
       "y": "Used an easy point."
      }
     ],
     "sol": [
      {
       "p": "\"Distance\" means the shortest one. Compare the perpendicular with any other path."
      },
      {
       "w": "The other paths are hypotenuses",
       "r": "The perpendicular is a leg of each right triangle.",
       "rules": [
        [
         "Distance from a point to a line",
         "the length of the perpendicular segment from the point to the line",
         "the segment at a right angle to $L$"
        ]
       ],
       "y": "Any other path to the line is the hypotenuse of a right triangle with this segment as a leg, so it is longer."
      },
      {
       "k": "A hypotenuse is always longer than a leg, so nothing is shorter than the perpendicular."
      }
     ],
     "marks": 1
    },
    {
     "id": "u8-p4-m2",
     "type": "mcq",
     "kind": "First step",
     "stem": "You want the distance from $P(4, 7)$ to the line $y = 2x + 4$. What do you find first?",
     "opts": [
      {
       "t": "The distance from $P$ to $(0, 4)$",
       "fb": "The $y$-intercept is not the nearest point.",
       "ok": false,
       "y": "Used an easy point."
      },
      {
       "t": "The value of $y$ at $x = 4$",
       "fb": "This gives the vertical distance, which is too long.",
       "ok": false,
       "y": "Went straight up."
      },
      {
       "t": "The line through $P$ with slope $2$",
       "fb": "This line is parallel and never meets the given line.",
       "ok": false,
       "y": "Kept the slope."
      },
      {
       "t": "The line through $P$ with slope $-\\dfrac12$",
       "fb": "It is the perpendicular through $P$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "You need the point of the line that is nearest to $P$. The path to it is perpendicular."
      },
      {
       "w": "The slope of the path is $-\\dfrac12$",
       "r": "The opposite reciprocal of $2$.",
       "rules": [
        [
         "Perpendicular lines",
         "$m_1 \\times m_2 = -1$",
         "$2 \\times \\left(-\\dfrac12\\right) = -1$"
        ]
       ],
       "y": "A quarter turn swaps the rise and the run and changes one sign, so $\\dfrac{p}{q}$ becomes $-\\dfrac{q}{p}$."
      },
      {
       "w": "$y - 7 = -\\dfrac12(x - 4)$",
       "r": "Use the point $P$. Next, find where the two lines meet.",
       "rules": [
        [
         "Point-slope form",
         "$y - y_1 = m(x - x_1)$",
         "$(4, 7)$, slope $-\\dfrac12$"
        ]
       ],
       "y": "The slope from $(x_1, y_1)$ to any point $(x, y)$ on the line is $\\dfrac{y - y_1}{x - x_1} = m$. Multiply across."
      },
      {
       "k": "The two lines meet at $(2, 8)$, and this is not the $y$-intercept."
      }
     ],
     "marks": 1
    },
    {
     "id": "u8-p4-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "What is the distance from $(6, 5)$ to the line $x = 2$?",
     "opts": [
      {
       "t": "$4$",
       "fb": "The line is vertical, so measure across: $6 - 2$.",
       "ok": true
      },
      {
       "t": "$\\sqrt{41}$",
       "fb": "This is the distance to $(2, 0)$.",
       "ok": false,
       "y": "Used one point of the line."
      },
      {
       "t": "$3$",
       "fb": "This compares $5$ with $2$, a $y$ with an $x$.",
       "ok": false,
       "y": "Subtracted the wrong coordinate."
      },
      {
       "t": "$5$",
       "fb": "This is the distance to the $x$-axis.",
       "ok": false,
       "y": "Measured down in place of across."
      }
     ],
     "sol": [
      {
       "p": "Sketch the line. The shortest path to a vertical line is horizontal."
      },
      {
       "w": "The nearest point is $(2, 5)$",
       "r": "The same height as $(6, 5)$.",
       "rules": [
        [
         "Distance from a point to a line",
         "the length of the perpendicular segment from the point to the line",
         "the path is horizontal"
        ]
       ],
       "y": "Any other path to the line is the hypotenuse of a right triangle with this segment as a leg, so it is longer."
      },
      {
       "w": "$6 - 2 = 4$",
       "r": "Compare the $x$-coordinates."
      },
      {
       "k": "Any other point of the line, for example $(2, 6)$, is farther away: $\\sqrt{16 + 1} > 4$."
      }
     ],
     "marks": 1
    },
    {
     "id": "u8-p4-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "How far apart are the parallel lines $y = x + 1$ and $y = x + 5$?\n\n[[plot -5 7 -1 8 | grid | line 1,1 | line 1,5 | seg 2,3 0,5 cc]]",
     "opts": [
      {
       "t": "$4$",
       "fb": "This is the vertical gap, which is not the shortest.",
       "ok": false,
       "y": "Subtracted the intercepts."
      },
      {
       "t": "$8$",
       "fb": "This is the square of the distance.",
       "ok": false,
       "y": "Did not take the square root."
      },
      {
       "t": "$2$",
       "fb": "This is the change in $x$ between the marked points only.",
       "ok": false,
       "y": "Measured one direction."
      },
      {
       "t": "$2\\sqrt2$",
       "fb": "From $(2, 3)$ to $(0, 5)$, at a right angle to both lines.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Take a point on one line and go at a right angle to the other line."
      },
      {
       "w": "From $(2, 3)$ with slope $-1$ you reach $(0, 5)$",
       "r": "$5 = 0 + 5$, so it is on the second line.",
       "rules": [
        [
         "Perpendicular lines",
         "$m_1 \\times m_2 = -1$",
         "$1 \\times (-1) = -1$"
        ]
       ],
       "y": "A quarter turn swaps the rise and the run and changes one sign, so $\\dfrac{p}{q}$ becomes $-\\dfrac{q}{p}$."
      },
      {
       "w": "$\\sqrt{2^2 + 2^2} = \\sqrt8 = 2\\sqrt2$",
       "r": "Measure this segment.",
       "rules": [
        [
         "Distance formula",
         "$d = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$",
         "$(2, 3)$ and $(0, 5)$"
        ]
       ],
       "y": "The two differences are the legs of a right triangle, and the distance is its hypotenuse."
      },
      {
       "k": "$2\\sqrt2 \\approx 2.83$ is less than the vertical gap of $4$, as it should be."
      }
     ],
     "marks": 1
    },
    {
     "id": "u8-p4-f1",
     "type": "frq",
     "level": "Basic",
     "title": "To the line $y = x$",
     "stem": "Find the distance from $P(1, 5)$ to the line $y = x$ in steps.\n\n[[plot -3 9 -1 8 | grid | line 1,0 | pt 1,5 nw P]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Show that the line through $P$ perpendicular to $y = x$ is $y = -x + 6$.",
       "sol": [
        {
         "p": "Find the slope first, then use $P$."
        },
        {
         "w": "The slope is $-1$",
         "r": "The opposite reciprocal of $1$.",
         "m": "M1",
         "rules": [
          [
           "Perpendicular lines",
           "$m_1 \\times m_2 = -1$",
           "$1 \\times (-1) = -1$"
          ]
         ],
         "y": "A quarter turn swaps the rise and the run and changes one sign, so $\\dfrac{p}{q}$ becomes $-\\dfrac{q}{p}$."
        },
        {
         "w": "$y - 5 = -(x - 1)$, so $y = -x + 6$",
         "r": "Put in $P$ and simplify.",
         "m": "A1",
         "rules": [
          [
           "Point-slope form",
           "$y - y_1 = m(x - x_1)$",
           "$(1, 5)$, slope $-1$"
          ]
         ],
         "y": "The slope from $(x_1, y_1)$ to any point $(x, y)$ on the line is $\\dfrac{y - y_1}{x - x_1} = m$. Multiply across."
        },
        {
         "k": "$-1 + 6 = 5$, so $P$ is on the line."
        }
       ],
       "ans": "$y = -x + 6$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the point where the two lines meet.",
       "sol": [
        {
         "p": "At this point both equations give the same $y$."
        },
        {
         "w": "$x = -x + 6$",
         "r": "Set the two expressions equal.",
         "m": "M1",
         "rules": [
          [
           "Intersections",
           "$f(x) = g(x)$ where the two graphs meet; the solutions are the $x$-values",
           "$y = x$ and $y = -x + 6$"
          ]
         ],
         "y": "At a meeting point both graphs have the same height for the same input."
        },
        {
         "w": "$x = 3$, so the point is $(3, 3)$",
         "r": "$2x = 6$.",
         "m": "A1"
        },
        {
         "k": "$(3, 3)$ is on the line $y = -x + 6$ too, because $-3 + 6 = 3$."
        }
       ],
       "ans": "$(3, 3)$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Find the distance in exact form.",
       "sol": [
        {
         "p": "Measure from $P$ to the point in (b)."
        },
        {
         "w": "$\\sqrt{(3 - 1)^2 + (3 - 5)^2} = \\sqrt8$",
         "r": "$4 + 4 = 8$.",
         "m": "M1",
         "rules": [
          [
           "Distance formula",
           "$d = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$",
           "$(1, 5)$ and $(3, 3)$"
          ]
         ],
         "y": "The two differences are the legs of a right triangle, and the distance is its hypotenuse."
        },
        {
         "w": "$2\\sqrt2$",
         "r": "Simplify the radical.",
         "m": "A1"
        },
        {
         "f": "[[plot -3 9 -1 8 | grid | line 1,0 | seg 1,5 3,3 cc | pt 1,5 nw P | pt 3,3 se (3, 3)]]",
         "c": "The segment meets the line at a right angle."
        },
        {
         "k": "The vertical distance is $5 - 1 = 4$, and the shortest one, about $2.83$, is smaller."
        }
       ],
       "ans": "$2\\sqrt2$"
      }
     ],
     "marks": 6
    },
    {
     "id": "u8-p4-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Point and line",
     "stem": "$P$ is $(8, 1)$ and the line $L$ is $y = 2x + 10$.\n\n[[plot -8 12 -2 13 | grid | line 2,10 | pt 8,1 e P | name 2,12 L]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the equation of the line through $P$ perpendicular to $L$.",
       "sol": [
        {
         "p": "Use the opposite reciprocal of the slope of $L$."
        },
        {
         "w": "slope $-\\dfrac12$",
         "r": "Turn $2$ over and change the sign.",
         "m": "M1",
         "rules": [
          [
           "Perpendicular lines",
           "$m_1 \\times m_2 = -1$",
           "$2 \\times \\left(-\\dfrac12\\right) = -1$"
          ]
         ],
         "y": "A quarter turn swaps the rise and the run and changes one sign, so $\\dfrac{p}{q}$ becomes $-\\dfrac{q}{p}$."
        },
        {
         "w": "$y - 1 = -\\dfrac12(x - 8)$, or $y = -\\dfrac12 x + 5$",
         "r": "Put in $P$.",
         "m": "A1",
         "rules": [
          [
           "Point-slope form",
           "$y - y_1 = m(x - x_1)$",
           "$(8, 1)$, slope $-\\dfrac12$"
          ]
         ],
         "y": "The slope from $(x_1, y_1)$ to any point $(x, y)$ on the line is $\\dfrac{y - y_1}{x - x_1} = m$. Multiply across."
        },
        {
         "k": "$-\\dfrac12 \\times 8 + 5 = 1$, the height of $P$."
        }
       ],
       "ans": "$y = -\\dfrac12 x + 5$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the point of $L$ that is nearest to $P$.",
       "sol": [
        {
         "p": "The nearest point is where the perpendicular meets $L$."
        },
        {
         "w": "$2x + 10 = -\\dfrac12 x + 5$",
         "r": "Both expressions are $y$.",
         "m": "M1",
         "rules": [
          [
           "Intersections",
           "$f(x) = g(x)$ where the two graphs meet; the solutions are the $x$-values",
           "the two lines"
          ]
         ],
         "y": "At a meeting point both graphs have the same height for the same input."
        },
        {
         "w": "$x = -2$ and $y = 6$, so the point is $(-2, 6)$",
         "r": "$2.5x = -5$.",
         "m": "A1"
        },
        {
         "k": "$2 \\times (-2) + 10 = 6$, so the point is on $L$."
        }
       ],
       "ans": "$(-2, 6)$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Find the distance from $P$ to $L$ in simplest radical form.",
       "sol": [
        {
         "p": "Measure from $P$ to the nearest point."
        },
        {
         "w": "$\\sqrt{10^2 + 5^2} = \\sqrt{125}$",
         "r": "Across $10$ and up $5$.",
         "m": "M1",
         "rules": [
          [
           "Distance formula",
           "$d = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$",
           "$(8, 1)$ and $(-2, 6)$"
          ]
         ],
         "y": "The two differences are the legs of a right triangle, and the distance is its hypotenuse."
        },
        {
         "w": "$5\\sqrt5$",
         "r": "$125 = 25 \\times 5$.",
         "m": "A1"
        },
        {
         "f": "[[plot -8 12 -2 13 | grid | line 2,10 | seg 8,1 -2,6 cc | pt 8,1 e P | pt -2,6 nw (−2, 6)]]",
         "c": "The path meets $L$ at a right angle."
        },
        {
         "k": "Another point of $L$, $(-1, 8)$, is $\\sqrt{81 + 49} = \\sqrt{130}$ from $P$, a little farther."
        }
       ],
       "ans": "$5\\sqrt5$, about $11.2$"
      }
     ],
     "marks": 6
    },
    {
     "id": "u8-p4-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "A village and a road",
     "stem": "On a map in kilometers, a straight road has the equation $y = -\\dfrac34 x + 6$. A village is at $V(7, 7)$.\n\n[[plot -7 17 -6 12 | step 4 4 | grid | line -0.75,6 | pt 7,7 ne V]]",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "A new path goes from the village to the road. Find the shortest possible length.",
       "sol": [
        {
         "p": "The shortest path is perpendicular to the road. Find where it meets the road."
        },
        {
         "w": "$y - 7 = \\dfrac43(x - 7)$",
         "r": "The path has slope $\\dfrac43$ and goes through $V$.",
         "m": "M1",
         "rules": [
          [
           "Perpendicular lines",
           "$m_1 \\times m_2 = -1$",
           "$-\\dfrac34 \\times \\dfrac43 = -1$"
          ]
         ],
         "y": "A quarter turn swaps the rise and the run and changes one sign, so $\\dfrac{p}{q}$ becomes $-\\dfrac{q}{p}$."
        },
        {
         "w": "$-\\dfrac34 x + 6 - 7 = \\dfrac43 (x - 7)$",
         "r": "Put the $y$ of the road into it.",
         "m": "M1"
        },
        {
         "w": "$-9x - 12 = 16x - 112$, so $x = 4$ and $y = 3$",
         "r": "Multiply by $12$ and solve.",
         "m": "A1"
        },
        {
         "w": "$\\sqrt{(7 - 4)^2 + (7 - 3)^2} = 5$ km",
         "r": "Measure from $V$ to $(4, 3)$.",
         "m": "A1",
         "rules": [
          [
           "Distance from a point to a line",
           "the length of the perpendicular segment from the point to the line",
           "the path ends at $(4, 3)$"
          ]
         ],
         "y": "Any other path to the line is the hypotenuse of a right triangle with this segment as a leg, so it is longer."
        },
        {
         "k": "$-\\dfrac34 \\times 4 + 6 = 3$, so $(4, 3)$ is on the road."
        }
       ],
       "ans": "$5$ km"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Two bus stops on the road are each $13$ km from the village. Find how far apart the stops are.",
       "sol": [
        {
         "p": "The stops, the village and the point $(4, 3)$ make two right triangles with a leg of $5$."
        },
        {
         "f": "[[geo auto 300 170 | poly -12,0 12,0 0,5 | dash 0,5 0,0 | rt 0,0 12,0 0,5 | side 0,5 12,0 13 | side -12,0 0,5 13 | tag 0,2.2 e 5 | tag 0,5 n V]]",
         "c": "Draw the road as the horizontal line."
        },
        {
         "w": "$\\sqrt{13^2 - 5^2} = 12$ km",
         "r": "From $(4, 3)$ to each stop.",
         "m": "M1",
         "rules": [
          [
           "Pythagorean theorem",
           "$a^2 + b^2 = c^2$, where $c$ is the hypotenuse",
           "hypotenuse $13$, one leg $5$"
          ]
         ],
         "y": "The squares built on the two legs have together the same area as the square on the hypotenuse: $9 + 16 = 25$."
        },
        {
         "w": "$2 \\times 12$",
         "r": "One stop on each side.",
         "m": "M1"
        },
        {
         "w": "$24$ km",
         "r": "Double the distance.",
         "m": "A1"
        },
        {
         "k": "$5$, $12$, $13$ is a right triangle: $25 + 144 = 169$."
        }
       ],
       "ans": "$24$ km"
      }
     ],
     "marks": 7
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 5,
   "title": "The equation of a circle",
   "skills": "8.05",
   "topic": "Circles",
   "uses": [
    1,
    "u3.5"
   ],
   "goal": "Write the equation of a circle, and find its center and radius from an equation.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "u8-p5-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "What are the center and the radius of the circle $(x + 3)^2 + (y - 2)^2 = 49$?",
     "opts": [
      {
       "t": "Center $(3, -2)$, radius $7$",
       "fb": "Put this center in the brackets: they do not become $0$.",
       "ok": false,
       "y": "Read the signs without changing them."
      },
      {
       "t": "Center $(-3, 2)$, radius $7$",
       "fb": "$x + 3$ is $x - (-3)$, and $\\sqrt{49} = 7$.",
       "ok": true
      },
      {
       "t": "Center $(-3, 2)$, radius $49$",
       "fb": "The right side is $r^2$.",
       "ok": false,
       "y": "Did not take the square root."
      },
      {
       "t": "Center $(3, -2)$, radius $24.5$",
       "fb": "Half of $49$ is not its square root.",
       "ok": false,
       "y": "Halved the right side."
      }
     ],
     "sol": [
      {
       "p": "Compare the equation with the general form. Watch the signs."
      },
      {
       "w": "$h = -3$, $k = 2$, $r^2 = 49$",
       "r": "Match each part.",
       "rules": [
        [
         "Equation of a circle",
         "$(x - h)^2 + (y - k)^2 = r^2$ has center $(h, k)$ and radius $r$",
         "$(x - (-3))^2 + (y - 2)^2 = 7^2$"
        ]
       ],
       "y": "It says that the distance from $(x, y)$ to the center is $r$, with both sides squared."
      },
      {
       "w": "$r = 7$",
       "r": "A radius is positive."
      },
      {
       "k": "$(4, 2)$ is $7$ to the right of the center, and $(4 + 3)^2 + 0^2 = 49$."
      }
     ],
     "marks": 1
    },
    {
     "id": "u8-p5-m2",
     "type": "mcq",
     "kind": "First step",
     "stem": "$x^2 + y^2 - 10x + 6y = 2$ is a circle. What is the first step to find its center?",
     "opts": [
      {
       "t": "Divide every term by $2$",
       "fb": "The squares must have the coefficient $1$, and they have it already.",
       "ok": false,
       "y": "Did an extra step."
      },
      {
       "t": "Take the square root of every term",
       "fb": "The root of a sum is not the sum of the roots.",
       "ok": false,
       "y": "Rooted term by term."
      },
      {
       "t": "Group the terms: $(x^2 - 10x) + (y^2 + 6y) = 2$",
       "fb": "Then complete the square in each bracket.",
       "ok": true
      },
      {
       "t": "Put $x = 0$ and $y = 0$",
       "fb": "This tests the origin only.",
       "ok": false,
       "y": "Looked for intercepts."
      }
     ],
     "sol": [
      {
       "p": "You want two perfect squares, one with $x$ and one with $y$."
      },
      {
       "w": "$(x^2 - 10x) + (y^2 + 6y) = 2$",
       "r": "Put terms of the same letter together."
      },
      {
       "w": "$(x - 5)^2 + (y + 3)^2 = 36$",
       "r": "Add $25$ and $9$ to both sides.",
       "rules": [
        [
         "Completing the square",
         "$x^2 + bx + \\left(\\dfrac{b}{2}\\right)^2 = \\left(x + \\dfrac{b}{2}\\right)^2$",
         "half of $-10$ is $-5$, half of $6$ is $3$"
        ]
       ],
       "y": "A square of side $x + \\tfrac b2$ is made of $x^2$, two strips of $\\tfrac b2$ by $x$, and a corner square of side $\\tfrac b2$."
      },
      {
       "k": "$2 + 25 + 9 = 36$, a positive number, so this is a real circle with radius $6$."
      }
     ],
     "marks": 1
    },
    {
     "id": "u8-p5-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student writes $x^2 + 8x + y^2 = 9$ as $(x + 4)^2 + y^2 = 9$. What is the mistake?",
     "opts": [
      {
       "t": "$16$ was added on the left only",
       "fb": "The right side has to become $25$.",
       "ok": true
      },
      {
       "t": "$(x + 4)^2$ has to be $(x + 8)^2$",
       "fb": "Half of $8$ is $4$, so this part is correct.",
       "ok": false,
       "y": "Did not halve."
      },
      {
       "t": "$y^2$ also needs a number",
       "fb": "$y^2$ is a square already.",
       "ok": false,
       "y": "Added to a finished square."
      },
      {
       "t": "The equation is not a circle",
       "fb": "Both squares have the same coefficient.",
       "ok": false,
       "y": "Missed the hidden square."
      }
     ],
     "sol": [
      {
       "p": "Expand the student's answer and compare it with the first equation."
      },
      {
       "w": "$(x + 4)^2 = x^2 + 8x + 16$",
       "r": "There is an extra $16$ on the left.",
       "rules": [
        [
         "Completing the square",
         "$x^2 + bx + \\left(\\dfrac{b}{2}\\right)^2 = \\left(x + \\dfrac{b}{2}\\right)^2$",
         "half of $8$ is $4$, and $4^2 = 16$"
        ]
       ],
       "y": "A square of side $x + \\tfrac b2$ is made of $x^2$, two strips of $\\tfrac b2$ by $x$, and a corner square of side $\\tfrac b2$."
      },
      {
       "w": "$(x + 4)^2 + y^2 = 9 + 16 = 25$",
       "r": "Add the same number to both sides."
      },
      {
       "k": "$(1, 0)$ fits the first equation, $1 + 8 = 9$, and the corrected one, $5^2 = 25$."
      }
     ],
     "marks": 1
    },
    {
     "id": "u8-p5-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "Where is the point $(5, 4)$ compared with the circle $(x - 2)^2 + (y - 1)^2 = 16$?\n\n[[plot -6 10 -4 8 | grid | fn 1+sqrt(16-(x-2)^2) ; -2 6 | fn 1-sqrt(16-(x-2)^2) ; -2 6 | pt 2,1 sw (2, 1)]]",
     "opts": [
      {
       "t": "At the center",
       "fb": "The center is $(2, 1)$.",
       "ok": false,
       "y": "Read the wrong point."
      },
      {
       "t": "Outside the circle",
       "fb": "Its distance from the center is $\\sqrt{18}$, a little more than $4$.",
       "ok": true
      },
      {
       "t": "Inside the circle",
       "fb": "$18$ is more than $16$.",
       "ok": false,
       "y": "Compared the wrong way round."
      },
      {
       "t": "On the circle",
       "fb": "Then the left side would be exactly $16$.",
       "ok": false,
       "y": "Trusted a sketch."
      }
     ],
     "sol": [
      {
       "p": "Put the point in the left side and compare the result with $r^2$."
      },
      {
       "w": "$(5 - 2)^2 + (4 - 1)^2 = 18$",
       "r": "The square of the distance from the center.",
       "rules": [
        [
         "Distance formula",
         "$d = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$",
         "$(2, 1)$ and $(5, 4)$"
        ]
       ],
       "y": "The two differences are the legs of a right triangle, and the distance is its hypotenuse."
      },
      {
       "w": "$18 > 16$, so the point is outside",
       "r": "Farther away than the radius.",
       "rules": [
        [
         "Equation of a circle",
         "$(x - h)^2 + (y - k)^2 = r^2$ has center $(h, k)$ and radius $r$",
         "$r^2 = 16$"
        ]
       ],
       "y": "It says that the distance from $(x, y)$ to the center is $r$, with both sides squared."
      },
      {
       "k": "$\\sqrt{18} \\approx 4.24$ and the radius is $4$."
      }
     ],
     "marks": 1
    },
    {
     "id": "u8-p5-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Center, radius, equation",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Write the equation of the circle with center $(4, -1)$ and radius $3$.",
       "sol": [
        {
         "p": "Put the center and the radius in the general form."
        },
        {
         "w": "$(x - 4)^2 + (y - (-1))^2 = 3^2$",
         "r": "Use $h = 4$, $k = -1$, $r = 3$.",
         "m": "M1",
         "rules": [
          [
           "Equation of a circle",
           "$(x - h)^2 + (y - k)^2 = r^2$ has center $(h, k)$ and radius $r$",
           "$h = 4$, $k = -1$, $r = 3$"
          ]
         ],
         "y": "It says that the distance from $(x, y)$ to the center is $r$, with both sides squared."
        },
        {
         "w": "$(x - 4)^2 + (y + 1)^2 = 9$",
         "r": "Write the squares simply.",
         "m": "A1"
        },
        {
         "k": "$(7, -1)$ is $3$ to the right of the center, and $3^2 + 0 = 9$."
        }
       ],
       "ans": "$(x - 4)^2 + (y + 1)^2 = 9$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "The graph shows another circle. Find its equation.\n\n[[plot -10 6 -3 9 | grid | fn 3+sqrt(16-(x+2)^2) ; -6 2 | fn 3-sqrt(16-(x+2)^2) ; -6 2 | pt -2,3 ne center]]",
       "sol": [
        {
         "p": "Read the center, then count the squares from the center to the circle."
        },
        {
         "w": "center $(-2, 3)$, radius $4$",
         "r": "From $(-2, 3)$ to $(2, 3)$ is $4$ squares.",
         "m": "M1"
        },
        {
         "w": "$(x + 2)^2 + (y - 3)^2 = 16$",
         "r": "Square the radius.",
         "m": "A1",
         "rules": [
          [
           "Equation of a circle",
           "$(x - h)^2 + (y - k)^2 = r^2$ has center $(h, k)$ and radius $r$",
           "$h = -2$, $k = 3$, $r = 4$"
          ]
         ],
         "y": "It says that the distance from $(x, y)$ to the center is $r$, with both sides squared."
        },
        {
         "k": "The top of the circle is $(-2, 7)$, and $0 + 4^2 = 16$."
        }
       ],
       "ans": "$(x + 2)^2 + (y - 3)^2 = 16$"
      }
     ],
     "marks": 4
    },
    {
     "id": "u8-p5-f2",
     "type": "frq",
     "level": "On-level",
     "title": "From two ends of a diameter",
     "stem": "$P(-3, 6)$ and $Q(5, 0)$ are the ends of a diameter of a circle.\n\n[[plot -9 11 -4 11 | grid | seg -3,6 5,0 cc | tag -3,6 nw P | tag 5,0 se Q]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the center of the circle.",
       "sol": [
        {
         "p": "The center is in the middle of every diameter."
        },
        {
         "w": "$\\left(\\dfrac{-3 + 5}{2}, \\dfrac{6 + 0}{2}\\right)$",
         "r": "Take the means of the coordinates.",
         "m": "M1",
         "rules": [
          [
           "Midpoint formula",
           "$M = \\left(\\dfrac{x_1 + x_2}{2}, \\dfrac{y_1 + y_2}{2}\\right)$",
           "$(-3, 6)$ and $(5, 0)$"
          ]
         ],
         "y": "The midpoint is halfway across and halfway up, so each of its coordinates is the mean of the two ends."
        },
        {
         "w": "$(1, 3)$",
         "r": "$2 \\div 2$ and $6 \\div 2$.",
         "m": "A1"
        },
        {
         "k": "From $P$ to $(1, 3)$ is right $4$ and down $3$, and the same again leads to $Q$."
        }
       ],
       "ans": "$(1, 3)$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Find the equation of the circle.",
       "sol": [
        {
         "p": "You have the center. Find the radius as the distance to $Q$."
        },
        {
         "w": "$\\sqrt{(5 - 1)^2 + (0 - 3)^2}$",
         "r": "The radius goes from the center to $Q$.",
         "m": "M1",
         "rules": [
          [
           "Distance formula",
           "$d = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$",
           "$(1, 3)$ and $(5, 0)$"
          ]
         ],
         "y": "The two differences are the legs of a right triangle, and the distance is its hypotenuse."
        },
        {
         "w": "The radius is $5$",
         "r": "$16 + 9 = 25$.",
         "m": "A1"
        },
        {
         "w": "$(x - 1)^2 + (y - 3)^2 = 25$",
         "r": "Put in the center and $r^2$.",
         "m": "A1",
         "rules": [
          [
           "Equation of a circle",
           "$(x - h)^2 + (y - k)^2 = r^2$ has center $(h, k)$ and radius $r$",
           "$h = 1$, $k = 3$, $r = 5$"
          ]
         ],
         "y": "It says that the distance from $(x, y)$ to the center is $r$, with both sides squared."
        },
        {
         "f": "[[plot -9 11 -4 11 | grid | fn 3+sqrt(25-(x-1)^2) ; -4 6 | fn 3-sqrt(25-(x-1)^2) ; -4 6 | seg -3,6 5,0 cc | tag -3,6 nw P | tag 5,0 se Q | pt 1,3 ne center]]",
         "c": ""
        },
        {
         "k": "The other end of the diameter, $P$, fits as well: $(-4)^2 + 3^2 = 25$."
        }
       ],
       "ans": "$(x - 1)^2 + (y - 3)^2 = 25$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Find the points where the circle meets the line $x = 4$.",
       "sol": [
        {
         "p": "Put $x = 4$ in the equation and solve for $y$."
        },
        {
         "w": "$9 + (y - 3)^2 = 25$, so $(y - 3)^2 = 16$",
         "r": "$(4 - 1)^2 = 9$.",
         "m": "M1",
         "rules": [
          [
           "Points on a circle",
           "a point is on a circle when its distance from the center equals the radius",
           "$x = 4$"
          ]
         ],
         "y": "A circle is made of all the points at one fixed distance from its center."
        },
        {
         "w": "$y - 3 = \\pm 4$, so $(4, 7)$ and $(4, -1)$",
         "r": "Both square roots count.",
         "m": "A1"
        },
        {
         "k": "The two points are $4$ above and $4$ below the height of the center."
        }
       ],
       "ans": "$(4, 7)$ and $(4, -1)$"
      }
     ],
     "marks": 7
    },
    {
     "id": "u8-p5-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "From the expanded form",
     "stem": "A circle has the equation $x^2 + y^2 - 6x + 8y = 0$.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find the center and the radius.",
       "sol": [
        {
         "p": "Complete the square for $x$ and for $y$."
        },
        {
         "w": "$(x^2 - 6x) + (y^2 + 8y) = 0$",
         "r": "Group the terms.",
         "m": "M1"
        },
        {
         "w": "$(x - 3)^2 + (y + 4)^2 = 9 + 16 = 25$",
         "r": "Add $9$ and $16$ to both sides.",
         "m": "M1",
         "rules": [
          [
           "Completing the square",
           "$x^2 + bx + \\left(\\dfrac{b}{2}\\right)^2 = \\left(x + \\dfrac{b}{2}\\right)^2$",
           "half of $-6$ is $-3$, half of $8$ is $4$"
          ]
         ],
         "y": "A square of side $x + \\tfrac b2$ is made of $x^2$, two strips of $\\tfrac b2$ by $x$, and a corner square of side $\\tfrac b2$."
        },
        {
         "w": "center $(3, -4)$, radius $5$",
         "r": "Compare with the general form.",
         "m": "A1",
         "rules": [
          [
           "Equation of a circle",
           "$(x - h)^2 + (y - k)^2 = r^2$ has center $(h, k)$ and radius $r$",
           "$h = 3$, $k = -4$, $r^2 = 25$"
          ]
         ],
         "y": "It says that the distance from $(x, y)$ to the center is $r$, with both sides squared."
        },
        {
         "k": "The origin fits the first equation, and it is $\\sqrt{9 + 16} = 5$ from $(3, -4)$."
        }
       ],
       "ans": "Center $(3, -4)$, radius $5$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Find the points where the circle meets the $x$-axis, and the length of the chord between them.",
       "sol": [
        {
         "p": "Every point of the $x$-axis has $y = 0$."
        },
        {
         "w": "$x^2 - 6x = 0$",
         "r": "Put $y = 0$.",
         "m": "M1",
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
         "w": "$x(x - 6) = 0$, so $(0, 0)$ and $(6, 0)$",
         "r": "Take out the factor $x$.",
         "m": "A1",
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
         "w": "The chord is $6$ units long",
         "r": "$6 - 0$.",
         "m": "A1"
        },
        {
         "f": "[[plot -5 11 -10 2 | grid | fn -4+sqrt(25-(x-3)^2) ; -2 8 | fn -4-sqrt(25-(x-3)^2) ; -2 8 | seg 0,0 6,0 cc | pt 3,-4 e center]]",
         "c": ""
        },
        {
         "k": "The center is $4$ below the chord, and half of the chord is $3$: $3^2 + 4^2 = 5^2$."
        }
       ],
       "ans": "$(0, 0)$ and $(6, 0)$, chord $6$ units"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "For which values of $c$ is $x^2 + y^2 - 6x + 8y = c$ a circle?",
       "sol": [
        {
         "p": "The number on the right is $r^2$ after completing the squares, so it has to be positive."
        },
        {
         "w": "$(x - 3)^2 + (y + 4)^2 = c + 25$",
         "r": "The same squares as in (a).",
         "m": "M1",
         "rules": [
          [
           "Equation of a circle",
           "$(x - h)^2 + (y - k)^2 = r^2$ has center $(h, k)$ and radius $r$",
           "$r^2 = c + 25$"
          ]
         ],
         "y": "It says that the distance from $(x, y)$ to the center is $r$, with both sides squared."
        },
        {
         "w": "$c + 25 > 0$, so $c > -25$",
         "r": "A radius of $0$ gives only a point.",
         "m": "A1"
        },
        {
         "k": "$c = 0$ is in this range, and it gave a circle."
        }
       ],
       "ans": "$c > -25$"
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
   "title": "Tangents to circles",
   "skills": "8.08",
   "topic": "Circles",
   "uses": [
    3,
    5
   ],
   "goal": "Use the right angle between a tangent and a radius to find lengths, angles and equations.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "u8-p6-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "$PT$ is a tangent to the circle with center $O$, and $T$ is the point of contact. What is the angle $OTP$?\n\n[[geo auto 260 190 | circ 0,0 3 | seg 0,0 0,-3 | seg 0,-3 7,-3 | seg 0,0 7,-3 | dot 0,0 | dot 0,-3 | dot 7,-3 | tag 0,0 n O | tag 0,-3 s T | tag 7,-3 e P]]",
     "opts": [
      {
       "t": "$90^\\circ$",
       "fb": "A radius meets a tangent at a right angle.",
       "ok": true
      },
      {
       "t": "$180^\\circ$",
       "fb": "Then $O$, $T$ and $P$ would be on one line.",
       "ok": false,
       "y": "Thought of a straight line."
      },
      {
       "t": "$45^\\circ$",
       "fb": "This needs $OT = PT$.",
       "ok": false,
       "y": "Assumed an isosceles triangle."
      },
      {
       "t": "It depends on the position of $P$",
       "fb": "The angles at $O$ and $P$ change, but the angle at $T$ does not.",
       "ok": false,
       "y": "Mixed up the angles."
      }
     ],
     "sol": [
      {
       "p": "Think of the shortest path from the center to the tangent line."
      },
      {
       "w": "$OT$ is the shortest path from $O$ to the line $PT$",
       "r": "Every other point of the line is outside the circle."
      },
      {
       "w": "So the angle $OTP$ is $90^\\circ$",
       "r": "A shortest path meets the line at a right angle.",
       "rules": [
        [
         "Tangent and radius",
         "a tangent to a circle is perpendicular to the radius at the point of contact",
         "the radius $OT$ and the tangent $PT$"
        ]
       ],
       "y": "The radius to that point is the shortest path from the center to the line, and the shortest path meets a line at a right angle."
      },
      {
       "k": "If the angle were less than $90^\\circ$, part of the line would go inside the circle."
      }
     ],
     "marks": 1
    },
    {
     "id": "u8-p6-m2",
     "type": "mcq",
     "kind": "First step",
     "stem": "A circle has the center $(1, 2)$. You want the tangent at the point $(4, 8)$ of the circle. What do you find first?",
     "opts": [
      {
       "t": "The midpoint of the radius",
       "fb": "The tangent goes through the end of the radius.",
       "ok": false,
       "y": "Thought of a perpendicular bisector."
      },
      {
       "t": "The slope of the radius, $2$",
       "fb": "The tangent then has the slope $-\\dfrac12$.",
       "ok": true
      },
      {
       "t": "The $y$-intercept of the circle",
       "fb": "The tangent touches the circle at $(4, 8)$.",
       "ok": false,
       "y": "Used another point."
      },
      {
       "t": "The radius length, $\\sqrt{45}$",
       "fb": "The length does not give the direction.",
       "ok": false,
       "y": "Mixed up length and slope."
      }
     ],
     "sol": [
      {
       "p": "A line needs a point and a slope. You have the point, so look for the slope."
      },
      {
       "w": "slope of the radius: $\\dfrac{8 - 2}{4 - 1} = 2$",
       "r": "From the center to the point.",
       "rules": [
        [
         "Slope",
         "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
         "$(1, 2)$ and $(4, 8)$"
        ]
       ],
       "y": "Slope is the change in $y$ for each step of $1$ in $x$, so share the total change in $y$ over the total change in $x$."
      },
      {
       "w": "slope of the tangent: $-\\dfrac12$",
       "r": "At a right angle to the radius.",
       "rules": [
        [
         "Tangent and radius",
         "a tangent to a circle is perpendicular to the radius at the point of contact",
         "$2 \\times \\left(-\\dfrac12\\right) = -1$"
        ]
       ],
       "y": "The radius to that point is the shortest path from the center to the line, and the shortest path meets a line at a right angle."
      },
      {
       "k": "The radius goes up steeply, so the tangent has to go down gently."
      }
     ],
     "marks": 1
    },
    {
     "id": "u8-p6-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "$PT$ is a tangent, $OT = 5$ and $OP = 13$. A student writes $PT = \\sqrt{13^2 + 5^2}$. What is $PT$?\n\n[[geo auto 300 180 | circ 0,0 5 | seg 0,0 1.923,4.615 | seg 1.923,4.615 13,0 | seg 13,0 0,0 | rt 1.923,4.615 0,0 13,0 | dot 0,0 | dot 13,0 | dot 1.923,4.615 | tag 0,0 w O | tag 1.923,4.615 n T | tag 13,0 e P | side 0,0 1.923,4.615 5 | side 13,0 0,0 13]]",
     "opts": [
      {
       "t": "$13$",
       "fb": "A leg is shorter than the hypotenuse.",
       "ok": false,
       "y": "Took $PT$ and $OP$ as equal."
      },
      {
       "t": "$8$",
       "fb": "Lengths do not subtract directly in a right triangle.",
       "ok": false,
       "y": "Subtracted the lengths."
      },
      {
       "t": "$\\sqrt{194}$",
       "fb": "This would make $PT$ longer than the hypotenuse.",
       "ok": false,
       "y": "Added the squares."
      },
      {
       "t": "$12$",
       "fb": "$OP$ is the hypotenuse, so subtract the squares.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Find the right angle first. The side opposite to it is the hypotenuse."
      },
      {
       "w": "The right angle is at $T$, so $OP$ is the hypotenuse",
       "r": "The tangent meets the radius there.",
       "rules": [
        [
         "Tangent and radius",
         "a tangent to a circle is perpendicular to the radius at the point of contact",
         "angle $OTP = 90^\\circ$"
        ]
       ],
       "y": "The radius to that point is the shortest path from the center to the line, and the shortest path meets a line at a right angle."
      },
      {
       "w": "$PT = \\sqrt{13^2 - 5^2} = \\sqrt{144} = 12$",
       "r": "A leg, so subtract.",
       "rules": [
        [
         "Pythagorean theorem",
         "$a^2 + b^2 = c^2$, where $c$ is the hypotenuse",
         "hypotenuse $13$, leg $5$"
        ]
       ],
       "y": "The squares built on the two legs have together the same area as the square on the hypotenuse: $9 + 16 = 25$."
      },
      {
       "k": "$12$ is less than $13$, as a leg must be."
      }
     ],
     "marks": 1
    },
    {
     "id": "u8-p6-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "$PA$ and $PB$ are tangents to a circle with center $O$. The angle $APB$ is $50^\\circ$. What is the angle $AOB$?\n\n[[geo auto 300 200 | circ 0,0 3 | seg 0,0 1.268,2.719 | seg 0,0 1.268,-2.719 | seg 1.268,2.719 7.099,0 | seg 1.268,-2.719 7.099,0 | rt 1.268,2.719 0,0 7.099,0 | rt 1.268,-2.719 0,0 7.099,0 | ang 7.099,0 1.268,2.719 1.268,-2.719 50° | dot 0,0 | tag 0,0 w O | tag 1.268,2.719 n A | tag 1.268,-2.719 s B | tag 7.099,0 e P]]",
     "opts": [
      {
       "t": "$50^\\circ$",
       "fb": "The two angles are equal only when both are $90^\\circ$.",
       "ok": false,
       "y": "Took opposite angles as equal."
      },
      {
       "t": "$40^\\circ$",
       "fb": "This is $90^\\circ - 50^\\circ$.",
       "ok": false,
       "y": "Used one right angle only."
      },
      {
       "t": "$130^\\circ$",
       "fb": "The four angles of $OAPB$ make $360^\\circ$, and two of them are $90^\\circ$.",
       "ok": true
      },
      {
       "t": "$100^\\circ$",
       "fb": "This doubles the angle at $P$.",
       "ok": false,
       "y": "Used a rule for another figure."
      }
     ],
     "sol": [
      {
       "p": "Look at the four-sided shape $OAPB$. Which of its angles do you know?"
      },
      {
       "w": "The angles at $A$ and $B$ are $90^\\circ$",
       "r": "A radius meets a tangent at each point.",
       "rules": [
        [
         "Tangent and radius",
         "a tangent to a circle is perpendicular to the radius at the point of contact",
         "$OA \\perp PA$, $OB \\perp PB$"
        ]
       ],
       "y": "The radius to that point is the shortest path from the center to the line, and the shortest path meets a line at a right angle."
      },
      {
       "w": "$360^\\circ - 90^\\circ - 90^\\circ - 50^\\circ = 130^\\circ$",
       "r": "The angles of the shape make $360^\\circ$.",
       "rules": [
        [
         "Angle sum of a quadrilateral",
         "$A + B + C + D = 360^\\circ$",
         "the angles $90^\\circ$, $90^\\circ$, $50^\\circ$"
        ]
       ],
       "y": "One diagonal cuts the shape into two triangles, and each holds $180^\\circ$."
      },
      {
       "k": "The angles at $O$ and $P$ are supplementary: $130^\\circ + 50^\\circ = 180^\\circ$."
      }
     ],
     "marks": 1
    },
    {
     "id": "u8-p6-f1",
     "type": "frq",
     "level": "Basic",
     "title": "A tangent length",
     "stem": "$PT$ is a tangent to a circle with center $O$. The radius is $8$ cm and $OP = 17$ cm.\n\n[[geo auto 300 200 | circ 0,0 8 | seg 0,0 3.765,7.059 | seg 3.765,7.059 17,0 | seg 17,0 0,0 | dot 0,0 | dot 3.765,7.059 | dot 17,0 | tag 0,0 w O | tag 3.765,7.059 n T | tag 17,0 e P | side 0,0 3.765,7.059 8 | name 12.5,-1.4 17]]",
     "parts": [
      {
       "label": "a",
       "marks": 1,
       "text": "Write the size of the angle $OTP$ and give a reason.",
       "sol": [
        {
         "p": "$OT$ is a radius and $PT$ is a tangent."
        },
        {
         "w": "$90^\\circ$, because a tangent is perpendicular to the radius at the point of contact",
         "r": "State the fact.",
         "m": "A1",
         "rules": [
          [
           "Tangent and radius",
           "a tangent to a circle is perpendicular to the radius at the point of contact",
           "$OT \\perp PT$"
          ]
         ],
         "y": "The radius to that point is the shortest path from the center to the line, and the shortest path meets a line at a right angle."
        },
        {
         "k": "It is the largest angle of the triangle, opposite the longest side."
        }
       ],
       "ans": "$90^\\circ$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find $PT$.",
       "sol": [
        {
         "p": "Use the right triangle $OTP$ with hypotenuse $OP$."
        },
        {
         "w": "$PT = \\sqrt{17^2 - 8^2} = \\sqrt{225}$",
         "r": "Subtract, because $PT$ is a leg.",
         "m": "M1",
         "rules": [
          [
           "Pythagorean theorem",
           "$a^2 + b^2 = c^2$, where $c$ is the hypotenuse",
           "hypotenuse $17$, leg $8$"
          ]
         ],
         "y": "The squares built on the two legs have together the same area as the square on the hypotenuse: $9 + 16 = 25$."
        },
        {
         "w": "$15$ cm",
         "r": "Take the square root.",
         "m": "A1"
        },
        {
         "k": "The three sides $8$, $15$ and $17$ fit the theorem: $64 + 225 = 289$."
        }
       ],
       "ans": "$15$ cm"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Find the angle $TPO$ to one decimal place.",
       "sol": [
        {
         "p": "From $P$, the radius is the opposite side and $OP$ is the hypotenuse."
        },
        {
         "w": "$\\sin(TPO) = \\dfrac{8}{17}$",
         "r": "Opposite over hypotenuse.",
         "m": "M1",
         "rules": [
          [
           "Sine ratio",
           "$\\sin\\theta = \\dfrac{\\text{opposite}}{\\text{hypotenuse}}$",
           "opposite $8$, hypotenuse $17$"
          ]
         ],
         "y": "Right triangles with the same acute angle are similar, so this ratio of sides is the same in all of them, whatever their size."
        },
        {
         "w": "$28.1^\\circ$",
         "r": "Use the inverse sine.",
         "m": "A1"
        },
        {
         "k": "The tangent ratio gives the same angle: $\\tan^{-1}\\left(\\dfrac{8}{15}\\right) \\approx 28.1^\\circ$."
        }
       ],
       "ans": "$28.1^\\circ$"
      }
     ],
     "marks": 5
    },
    {
     "id": "u8-p6-f2",
     "type": "frq",
     "level": "On-level",
     "title": "The equation of a tangent",
     "stem": "A circle has the center $C(2, -1)$ and goes through $T(5, 3)$.\n\n[[plot -7 13 -7 8 | grid | fn -1+sqrt(25-(x-2)^2) ; -3 7 | fn -1-sqrt(25-(x-2)^2) ; -3 7 | seg 2,-1 5,3 cc | tag 2,-1 sw C | tag 5,3 ne T]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the equation of the circle.",
       "sol": [
        {
         "p": "The radius is $CT$. You need only its square."
        },
        {
         "w": "$CT^2 = (5 - 2)^2 + (3 + 1)^2 = 25$",
         "r": "The radius, squared.",
         "m": "M1",
         "rules": [
          [
           "Distance formula",
           "$d = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$",
           "$(2, -1)$ and $(5, 3)$"
          ]
         ],
         "y": "The two differences are the legs of a right triangle, and the distance is its hypotenuse."
        },
        {
         "w": "$(x - 2)^2 + (y + 1)^2 = 25$",
         "r": "Put in the center.",
         "m": "A1",
         "rules": [
          [
           "Equation of a circle",
           "$(x - h)^2 + (y - k)^2 = r^2$ has center $(h, k)$ and radius $r$",
           "$h = 2$, $k = -1$, $r^2 = 25$"
          ]
         ],
         "y": "It says that the distance from $(x, y)$ to the center is $r$, with both sides squared."
        },
        {
         "k": "The point $(7, -1)$, $5$ to the right of $C$, fits: $25 + 0 = 25$."
        }
       ],
       "ans": "$(x - 2)^2 + (y + 1)^2 = 25$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Find the equation of the tangent at $T$.",
       "sol": [
        {
         "p": "The tangent is perpendicular to $CT$ and goes through $T$."
        },
        {
         "w": "slope of $CT$: $\\dfrac{3 - (-1)}{5 - 2} = \\dfrac43$",
         "r": "Rise over run.",
         "m": "M1",
         "rules": [
          [
           "Slope",
           "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
           "$C(2, -1)$ and $T(5, 3)$"
          ]
         ],
         "y": "Slope is the change in $y$ for each step of $1$ in $x$, so share the total change in $y$ over the total change in $x$."
        },
        {
         "w": "slope of the tangent: $-\\dfrac34$",
         "r": "Opposite reciprocal.",
         "m": "A1",
         "rules": [
          [
           "Tangent and radius",
           "a tangent to a circle is perpendicular to the radius at the point of contact",
           "$\\dfrac43 \\times \\left(-\\dfrac34\\right) = -1$"
          ]
         ],
         "y": "The radius to that point is the shortest path from the center to the line, and the shortest path meets a line at a right angle."
        },
        {
         "w": "$y - 3 = -\\dfrac34(x - 5)$",
         "r": "Put in $T$.",
         "m": "A1",
         "rules": [
          [
           "Point-slope form",
           "$y - y_1 = m(x - x_1)$",
           "$(5, 3)$, slope $-\\dfrac34$"
          ]
         ],
         "y": "The slope from $(x_1, y_1)$ to any point $(x, y)$ on the line is $\\dfrac{y - y_1}{x - x_1} = m$. Multiply across."
        },
        {
         "f": "[[plot -7 13 -7 8 | grid | fn -1+sqrt(25-(x-2)^2) ; -3 7 | fn -1-sqrt(25-(x-2)^2) ; -3 7 | line -0.75,6.75 | seg 2,-1 5,3 cc | tag 2,-1 sw C | tag 5,3 ne T]]",
         "c": "The line touches the circle at $T$ only."
        },
        {
         "k": "The point $(9, 0)$ of the tangent is $\\sqrt{49 + 1} = \\sqrt{50}$ from $C$, so it is outside the circle."
        }
       ],
       "ans": "$y - 3 = -\\dfrac34(x - 5)$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Find where the tangent crosses the $x$-axis.",
       "sol": [
        {
         "p": "Put $y = 0$ in the equation of the tangent."
        },
        {
         "w": "$-3 = -\\dfrac34(x - 5)$, so $x - 5 = 4$",
         "r": "Multiply both sides by $-\\dfrac43$.",
         "m": "M1",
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
         "w": "$(9, 0)$",
         "r": "$x = 9$.",
         "m": "A1"
        },
        {
         "k": "From $T$ go right $4$ and down $3$: this fits the slope of $-\\dfrac34$."
        }
       ],
       "ans": "$(9, 0)$"
      }
     ],
     "marks": 7
    },
    {
     "id": "u8-p6-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "A circle inside a triangle",
     "stem": "A circle with radius $r$ touches all three sides of a right triangle with sides $8$ cm, $15$ cm and $17$ cm.\n\n[[geo auto 320 190 | poly 0,0 15,0 0,8 | circ 3,3 3 | rt 0,0 15,0 0,8 | seg 3,3 3,0 | dot 3,3 | tag 0,0 sw C | tag 15,0 e A | tag 0,8 n B | side 0,0 15,0 15 | side 15,0 0,8 17 | side 0,8 0,0 8 | tag 3,1.5 e r]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Explain why the two tangent lengths from $C$ are both $r$.",
       "sol": [
        {
         "p": "Draw the radii to the two legs. Look at the shape near $C$."
        },
        {
         "w": "The radii meet the legs at right angles, and $C$ is also a right angle",
         "r": "So the shape near $C$ has four right angles.",
         "m": "M1",
         "rules": [
          [
           "Tangent and radius",
           "a tangent to a circle is perpendicular to the radius at the point of contact",
           "at the points of contact on both legs"
          ]
         ],
         "y": "The radius to that point is the shortest path from the center to the line, and the shortest path meets a line at a right angle."
        },
        {
         "w": "Two neighboring sides are radii, so it is a square with side $r$",
         "r": "All four sides are equal.",
         "m": "A1"
        },
        {
         "f": "[[geo auto 320 190 | poly 0,0 15,0 0,8 | circ 3,3 3 | plain 0,0 3,0 3,3 0,3 | seg 3,3 3,0 | seg 3,3 0,3 | rt 0,0 15,0 0,8 | rt 3,0 3,3 15,0 | rt 0,3 3,3 0,8 | dot 3,3 | tag 0,0 sw C | tag 15,0 e A | tag 0,8 n B | tag 3,1.5 e r]]",
         "c": ""
        },
        {
         "k": "The two tangents from one point are always equal, and here both are sides of the square."
        }
       ],
       "ans": "The radii, the legs and $C$ make a square with side $r$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Find $r$.",
       "sol": [
        {
         "p": "Write the hypotenuse with the tangent lengths from $A$ and from $B$."
        },
        {
         "w": "From $A$: $15 - r$. From $B$: $8 - r$",
         "r": "Take $r$ away from each leg.",
         "m": "M1",
         "rules": [
          [
           "Two tangents from a point",
           "the two tangents from a point outside a circle have equal lengths",
           "from $A$ and from $B$"
          ]
         ],
         "y": "The two right triangles share a hypotenuse and have equal radii, so they are congruent."
        },
        {
         "w": "$(15 - r) + (8 - r) = 17$",
         "r": "The two parts make the hypotenuse.",
         "m": "M1"
        },
        {
         "w": "$r = 3$ cm",
         "r": "$23 - 2r = 17$.",
         "m": "A1"
        },
        {
         "k": "With areas: $\\dfrac12 \\times 8 \\times 15 = 60$ and $\\dfrac12 \\times 3 \\times (8 + 15 + 17) = 60$."
        }
       ],
       "ans": "$r = 3$ cm"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Find the percent of the triangle that is inside the circle.",
       "sol": [
        {
         "p": "Compare the two areas."
        },
        {
         "w": "$\\dfrac{9\\pi}{60}$",
         "r": "Circle over triangle.",
         "m": "M1",
         "rules": [
          [
           "Area of a circle",
           "$A = \\pi r^2$, where $r$ is the radius",
           "$r = 3$"
          ]
         ],
         "y": "Cutting a circle into thin slices and fitting them together makes almost a rectangle $r$ high and $\\pi r$ long."
        },
        {
         "w": "$47.1\\%$",
         "r": "$28.27 \\div 60 \\approx 0.471$.",
         "m": "A1"
        },
        {
         "k": "The circle has an area of about $28$ cm², a little less than half of $60$ cm²."
        }
       ],
       "ans": "$47.1\\%$"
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
   "title": "Angles and parallel lines",
   "skills": "8.09, 8.10",
   "topic": "Angles and shapes",
   "uses": [
    "u7.3"
   ],
   "goal": "Find angles where lines cross, and use parallel lines to find or prove more.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "u8-p7-m1",
     "type": "mcq",
     "kind": "Definition",
     "stem": "When two parallel lines are cut by a transversal, corresponding angles are\n\n[[geo auto 260 170 | seg 0,0 10,0 | seg 0,4 10,4 | seg 1,-2.5 8.5,6.875 | para 7,0 10,0 | para 8,4 10,4 | ang 6.2,4 10,4 8.5,6.875 1 | ang 3,0 10,0 6.2,4 2]]",
     "opts": [
      {
       "t": "supplementary",
       "fb": "That is true for same-side interior angles.",
       "ok": false,
       "y": "Used the fact for angles between the lines on one side."
      },
      {
       "t": "equal",
       "fb": "They sit in matching positions at the two crossings.",
       "ok": true
      },
      {
       "t": "complementary",
       "fb": "They do not have to add to $90^\\circ$.",
       "ok": false,
       "y": "Expected the two angles to make a right angle."
      },
      {
       "t": "never equal",
       "fb": "With parallel lines they are always equal.",
       "ok": false,
       "y": "Thought the two crossings have to differ."
      }
     ],
     "sol": [
      {
       "p": "The crossing line meets both parallel lines at the same slant, so the two crossings look identical."
      },
      {
       "w": "Matching positions give equal angles",
       "r": "Recall what parallel lines do to matching angles.",
       "rules": [
        [
         "Corresponding angles",
         "parallel lines make equal angles in matching positions",
         "angles $1$ and $2$ are in matching positions"
        ]
       ],
       "y": "Slide one parallel line onto the other and the two crossings fit exactly on top of each other."
      },
      {
       "k": "Slide the lower line up onto the upper one and angle $2$ lands on angle $1$."
      }
     ],
     "marks": 1
    },
    {
     "id": "u8-p7-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Lines $r$ and $s$ are parallel.\n\n[[plot -6 6 -4.5 4.5 | bare | seg -5,1.5 5,1.5 | seg -5,-1.5 5,-1.5 | seg -2.8,-3.9 2.8,3.9 | name 0.3,1.9 1 | name 1.9,1.9 2 | name 0.3,0.8 3 | name 1.8,0.8 4 | name -1.8,-1.1 5 | name -0.2,-1.1 6 | name -1.9,-2.2 7 | name -0.4,-2.2 8 | name 5.4,1.4 r | name 5.4,-1.6 s]]\n\nWhich angle is an alternate interior angle with $\\angle 3$?",
     "opts": [
      {
       "t": "$\\angle 7$",
       "fb": "This corresponds to $\\angle 3$.",
       "ok": false,
       "y": "Chose the angle in the matching position."
      },
      {
       "t": "$\\angle 5$",
       "fb": "This is on the same side as $\\angle 3$.",
       "ok": false,
       "y": "Chose an angle on the same side of the slanted line."
      },
      {
       "t": "$\\angle 2$",
       "fb": "This is at the same crossing.",
       "ok": false,
       "y": "Stayed at the first crossing."
      },
      {
       "t": "$\\angle 6$",
       "fb": "It is between the lines on the other side of the transversal.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Apply two tests: alternate means on opposite sides of the slanted line, and interior means between $r$ and $s$."
      },
      {
       "f": "[[geo auto 250 190 | seg -4.5,1.6 4.5,1.6 | seg -4.5,-1.6 4.5,-1.6 | seg -2.107,-2.9 2.107,2.9 | para 3.3,1.6 4.5,1.6 | para 3.3,-1.6 4.5,-1.6 | ang 1.162,1.6 -4.5,1.6 -2.107,-2.9 ∠3 | ang -1.162,-1.6 4.5,-1.6 2.107,2.9 ∠6]]",
       "c": ""
      },
      {
       "w": "Inside the parallel lines, on opposite sides",
       "r": "Use the meaning of alternate interior."
      },
      {
       "w": "$\\angle 6$",
       "r": "Angle $3$ is left of the slanted line, so its partner is right of it and between the lines.",
       "rules": [
        [
         "Alternate angles",
         "a line crossing two parallel lines makes equal alternate angles",
         "$\\angle 3 = \\angle 6$ because $r \\parallel s$"
        ]
       ],
       "y": "A straight line meets two parallels at the same slant, so the angles on opposite sides of it match."
      },
      {
       "k": "Trace the Z shape: it holds $\\angle 3$ in one corner and $\\angle 6$ in the other."
      }
     ],
     "marks": 1
    },
    {
     "id": "u8-p7-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student says any two angles formed by a transversal are either equal or add to $180^\\circ$, even when the lines are not parallel. What is wrong?",
     "opts": [
      {
       "t": "Only angles at the same crossing are sure to be related",
       "fb": "The rules linking the two crossings need parallel lines.",
       "ok": true
      },
      {
       "t": "They always add to $90^\\circ$",
       "fb": "No rule gives this.",
       "ok": false,
       "y": "Named a total that no crossing gives."
      },
      {
       "t": "Nothing is wrong",
       "fb": "Without parallel lines the two crossings are independent.",
       "ok": false,
       "y": "Carried the parallel line facts over to lines that are not parallel."
      },
      {
       "t": "They are always equal",
       "fb": "Vertical angles are equal but others are not.",
       "ok": false,
       "y": "Took the pairs at one crossing to stand for every pair."
      }
     ],
     "sol": [
      {
       "p": "Ask which facts come from a single crossing, and which need the two lines to be parallel."
      },
      {
       "f": "[[geo auto 260 170 | seg 0,0 10,0 | seg 0,3 10,5 | seg 1,-2.5 8.5,6.875 | ang 6.65,4.33 10,5 8.5,6.875 1 | ang 3,0 10,0 6.2,4 2]]",
       "c": "These lines are not parallel, so angles 1 and 2 are not equal, and they do not add to 180° either."
      },
      {
       "w": "Facts linking the two crossings need parallel lines",
       "r": "Check the condition first.",
       "rules": [
        [
         "Corresponding angles",
         "parallel lines make equal angles in matching positions",
         "equal only when the lines are parallel"
        ]
       ],
       "y": "Slide one parallel line onto the other and the two crossings fit exactly on top of each other."
      },
      {
       "k": "At one crossing, vertical angles stay equal however the lines are tilted."
      }
     ],
     "marks": 1
    },
    {
     "id": "u8-p7-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "Two lines are cut by a third line. The same-side interior angles are $p = (2x + 20)^\\circ$ and $q = (3x + 10)^\\circ$. For which value of $x$ are the two lines parallel?\n\n[[geo auto 260 180 | seg 0,0 10,0 | seg 0,4 10,4 | seg 4.336,-1.5 5.57,5.5 | ang 5.305,4 0,4 4.6,0 p | ang 4.6,0 5.305,4 0,0 q]]",
     "opts": [
      {
       "t": "$10$",
       "fb": "This makes the two angles equal.",
       "ok": false,
       "y": "Used the rule for alternate angles."
      },
      {
       "t": "$12$",
       "fb": "This makes the sum $90^\\circ$.",
       "ok": false,
       "y": "Used complementary angles."
      },
      {
       "t": "$66$",
       "fb": "This makes the sum $360^\\circ$.",
       "ok": false,
       "y": "Used a full turn."
      },
      {
       "t": "$30$",
       "fb": "The angles are $100^\\circ$ and $80^\\circ$, and they make $180^\\circ$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Same-side interior angles are supplementary when the lines are parallel."
      },
      {
       "w": "$3x + 10 + 2x + 20 = 180$",
       "r": "Add the two angles.",
       "rules": [
        [
         "Same-side interior angles",
         "between parallel lines, on one side of the crossing line, they add to $180^\\circ$",
         "the sum is $180^\\circ$"
        ]
       ],
       "y": "One of them equals an angle that makes a straight line with the other."
      },
      {
       "w": "$5x = 150$, so $x = 30$",
       "r": "Subtract $30$, then divide by $5$."
      },
      {
       "k": "$3 \\times 30 + 10 = 100$ and $2 \\times 30 + 20 = 80$, with the sum $180$."
      }
     ],
     "marks": 1
    },
    {
     "id": "u8-p7-f1",
     "type": "frq",
     "level": "Basic",
     "title": "One crossing",
     "stem": "Lines $r$ and $s$ are parallel and $\\angle 2 = 56^\\circ$.\n\n[[plot -6 6 -4.5 4.5 | bare | seg -5,1.5 5,1.5 | seg -5,-1.5 5,-1.5 | seg -2.8,-3.9 2.8,3.9 | name 0.3,1.9 1 | name 1.9,1.9 2 | name 0.3,0.8 3 | name 1.8,0.8 4 | name -1.8,-1.1 5 | name -0.2,-1.1 6 | name -1.9,-2.2 7 | name -0.4,-2.2 8 | name 5.4,1.4 r | name 5.4,-1.6 s]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find $\\angle 1$ and $\\angle 3$.",
       "sol": [
        {
         "p": "Angles $1$ and $2$ sit side by side on line $r$. Angle $3$ is straight across the crossing from angle $2$."
        },
        {
         "f": "[[geo auto 250 190 | seg -4.5,1.6 4.5,1.6 | seg -4.5,-1.6 4.5,-1.6 | seg -1.956,-2.9 1.956,2.9 | para 3.3,1.6 4.5,1.6 | para 3.3,-1.6 4.5,-1.6 | ang 1.079,1.6 4.5,1.6 1.956,2.9 56° | ang 1.079,1.6 -4.5,1.6 1.956,2.9 ∠1 | ang 1.079,1.6 -4.5,1.6 -1.956,-2.9 ∠3]]",
         "c": "Mark the known angle. Angle $1$ makes a straight line with it and angle $3$ is vertically opposite."
        },
        {
         "w": "$\\angle 1 = 180 - 56 = 124^\\circ$",
         "r": "Angles $1$ and $2$ make a straight line.",
         "m": "A1",
         "rules": [
          [
           "Angles on a straight line",
           "angles side by side on a straight line add to $180^\\circ$",
           "$\\angle 1 + \\angle 2 = 180^\\circ$"
          ]
         ],
         "y": "A straight line is half of a full turn of $360^\\circ$."
        },
        {
         "w": "$\\angle 3 = 56^\\circ$",
         "r": "Angle $3$ is opposite angle $2$.",
         "m": "A1",
         "rules": [
          [
           "Vertical angles",
           "the opposite angles at a crossing are equal",
           "$\\angle 3 = \\angle 2$"
          ]
         ],
         "y": "Each one makes a straight line with the same neighbor, so both are $180^\\circ$ minus that neighbor."
        },
        {
         "k": "Angles $1$ and $3$ share a straight line too: $124 + 56 = 180$."
        }
       ],
       "ans": "$124^\\circ$ and $56^\\circ$"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "Find $\\angle 6$ and give the reason.",
       "sol": [
        {
         "p": "Angle $6$ is at the lower crossing, in the same position as angle $2$."
        },
        {
         "f": "[[geo auto 250 190 | seg -4.5,1.6 4.5,1.6 | seg -4.5,-1.6 4.5,-1.6 | seg -1.956,-2.9 1.956,2.9 | para 3.3,1.6 4.5,1.6 | para 3.3,-1.6 4.5,-1.6 | ang 1.079,1.6 4.5,1.6 1.956,2.9 56° | ang -1.079,-1.6 4.5,-1.6 1.956,2.9 ∠6]]",
         "c": "The two angles are in matching positions."
        },
        {
         "w": "$\\angle 6 = 56^\\circ$, corresponding to $\\angle 2$",
         "r": "Carry angle $2$ down to the other crossing.",
         "m": "A1",
         "rules": [
          [
           "Corresponding angles",
           "parallel lines make equal angles in matching positions",
           "both are at the upper right"
          ]
         ],
         "y": "Slide one parallel line onto the other and the two crossings fit exactly on top of each other."
        },
        {
         "k": "Angle $6$ is also the alternate partner of $\\angle 3$, which is $56^\\circ$."
        }
       ],
       "ans": "$56^\\circ$"
      }
     ],
     "marks": 3
    },
    {
     "id": "u8-p7-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Solve for x",
     "stem": "Lines $r$ and $s$ are parallel. $\\angle 3 = (2x + 10)^\\circ$ and $\\angle 6 = (3x - 14)^\\circ$.\n\n[[plot -6 6 -4.5 4.5 | bare | seg -5,1.5 5,1.5 | seg -5,-1.5 5,-1.5 | seg -2.8,-3.9 2.8,3.9 | name 0.3,1.9 1 | name 1.9,1.9 2 | name 0.3,0.8 3 | name 1.8,0.8 4 | name -1.8,-1.1 5 | name -0.2,-1.1 6 | name -1.9,-2.2 7 | name -0.4,-2.2 8 | name 5.4,1.4 r | name 5.4,-1.6 s]]",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find $x$ and $\\angle 3$.",
       "sol": [
        {
         "p": "Name the pair first: angles $3$ and $6$ are alternate interior angles, so their expressions are equal."
        },
        {
         "f": "[[geo auto 250 190 | seg -4.5,1.6 4.5,1.6 | seg -4.5,-1.6 4.5,-1.6 | seg -1.812,-2.9 1.812,2.9 | para 3.3,1.6 4.5,1.6 | para 3.3,-1.6 4.5,-1.6 | ang 1,1.6 -4.5,1.6 -1.812,-2.9 (2x + 10)° | ang -1,-1.6 4.5,-1.6 1.812,2.9 (3x − 14)°]]",
         "c": "These are alternate interior angles, so they are equal."
        },
        {
         "w": "$2x + 10 = 3x - 14$",
         "r": "Set the two expressions equal.",
         "m": "M1",
         "rules": [
          [
           "Alternate angles",
           "a line crossing two parallel lines makes equal alternate angles",
           "$\\angle 3 = \\angle 6$"
          ]
         ],
         "y": "A straight line meets two parallels at the same slant, so the angles on opposite sides of it match."
        },
        {
         "w": "$x = 24$",
         "r": "Subtract $2x$ and add $14$.",
         "m": "A1"
        },
        {
         "w": "$\\angle 3 = 58^\\circ$",
         "r": "Put $x = 24$ into $2x + 10$.",
         "m": "A1"
        },
        {
         "k": "The other expression agrees: $3(24) - 14 = 58$."
        }
       ],
       "ans": "$x = 24$, $58^\\circ$"
      }
     ],
     "marks": 3
    },
    {
     "id": "u8-p7-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Same side",
     "stem": "Lines $r$ and $s$ are parallel. $\\angle 4 = (8y)^\\circ$ and $\\angle 6 = (5y - 2)^\\circ$.\n\n[[plot -6 6 -4.5 4.5 | bare | seg -5,1.5 5,1.5 | seg -5,-1.5 5,-1.5 | seg -2.8,-3.9 2.8,3.9 | name 0.3,1.9 1 | name 1.9,1.9 2 | name 0.3,0.8 3 | name 1.8,0.8 4 | name -1.8,-1.1 5 | name -0.2,-1.1 6 | name -1.9,-2.2 7 | name -0.4,-2.2 8 | name 5.4,1.4 r | name 5.4,-1.6 s]]",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find $y$.",
       "sol": [
        {
         "p": "Decide whether the pair is equal or adds to $180^\\circ$. Both angles are between the lines on the same side."
        },
        {
         "f": "[[geo auto 250 190 | seg -4.5,1.6 4.5,1.6 | seg -4.5,-1.6 4.5,-1.6 | seg -1.172,-2.9 1.172,2.9 | para 3.3,1.6 4.5,1.6 | para 3.3,-1.6 4.5,-1.6 | ang 0.646,1.6 4.5,1.6 -1.172,-2.9 (8y)° | ang -0.646,-1.6 4.5,-1.6 1.172,2.9 (5y − 2)°]]",
         "c": ""
        },
        {
         "w": "$\\angle 4$ and $\\angle 6$ are same-side interior angles, so they add to $180^\\circ$",
         "r": "Name the pair first.",
         "m": "R1",
         "rules": [
          [
           "Same-side interior angles",
           "between parallel lines, on one side of the crossing line, they add to $180^\\circ$",
           "$\\angle 4$ and $\\angle 6$"
          ]
         ],
         "y": "One of them equals an angle that makes a straight line with the other."
        },
        {
         "w": "$8y + 5y - 2 = 180$",
         "r": "Write the equation.",
         "m": "M1"
        },
        {
         "w": "$y = 14$",
         "r": "Add $2$, then divide by $13$.",
         "m": "A1"
        },
        {
         "k": "The angles come to $112^\\circ$ and $68^\\circ$, which total $180^\\circ$."
        }
       ],
       "ans": "$y = 14$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find $\\angle 1$.",
       "sol": [
        {
         "p": "Angles $1$ and $4$ are straight across a crossing from each other."
        },
        {
         "w": "$\\angle 4 = 112^\\circ$",
         "r": "Put $y = 14$ into $8y$.",
         "m": "M1"
        },
        {
         "f": "[[geo auto 250 190 | seg -4.5,1.6 4.5,1.6 | seg -4.5,-1.6 4.5,-1.6 | seg -1.172,-2.9 1.172,2.9 | para 3.3,1.6 4.5,1.6 | para 3.3,-1.6 4.5,-1.6 | ang 0.646,1.6 4.5,1.6 -1.172,-2.9 112° | ang 0.646,1.6 -4.5,1.6 1.172,2.9 ∠1]]",
         "c": "Angles $1$ and $4$ are vertically opposite."
        },
        {
         "w": "$\\angle 1 = 112^\\circ$",
         "r": "Angle $1$ is opposite angle $4$.",
         "m": "A1",
         "rules": [
          [
           "Vertical angles",
           "the opposite angles at a crossing are equal",
           "$\\angle 1 = \\angle 4$"
          ]
         ],
         "y": "Each one makes a straight line with the same neighbor, so both are $180^\\circ$ minus that neighbor."
        },
        {
         "k": "Then $\\angle 2 = 68^\\circ$, which matches $\\angle 6$ as corresponding angles should."
        }
       ],
       "ans": "$112^\\circ$"
      }
     ],
     "marks": 5
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 8,
   "title": "Similar figures",
   "skills": "8.11",
   "topic": "Angles and shapes",
   "uses": [
    "u7.3"
   ],
   "goal": "Decide when figures are similar, and use the ratio of their lengths and areas.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "u8-p8-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Two triangles are similar if",
     "opts": [
      {
       "t": "one angle of one equals one angle of the other",
       "fb": "One pair of angles is not enough.",
       "ok": false,
       "y": "Stopped after a single pair."
      },
      {
       "t": "they have one equal side",
       "fb": "A single side fixes no shape.",
       "ok": false,
       "y": "Relied on a length, which says nothing about shape."
      },
      {
       "t": "both have a $90^\\circ$ angle",
       "fb": "Another pair of angles is needed.",
       "ok": false,
       "y": "Treated a shared right angle as enough."
      },
      {
       "t": "two angles of one equal two angles of the other",
       "fb": "The third angles must then match too.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Similar means the same shape, and the angles decide the shape. How many pairs must you check?"
      },
      {
       "f": "[[geo auto 320 180 | poly 0,0 5,0 2.962,3.53 | ang 0,0 2.962,3.53 5,0 50° | ang 5,0 0,0 2.962,3.53 60° | poly 8,0 16,0 12.739,5.648 | ang 8,0 12.739,5.648 16,0 50° | ang 16,0 8,0 12.739,5.648 60°]]",
       "c": "Two pairs of equal angles, so the triangles have the same shape."
      },
      {
       "w": "Two pairs of equal angles are enough",
       "r": "Recall the shortest test for similar triangles.",
       "rules": [
        [
         "Angle-angle similarity",
         "two pairs of equal angles make two triangles similar",
         "$50^\\circ$ and $60^\\circ$ appear in both"
        ]
       ],
       "y": "The third angles must then be equal too, so one triangle is an enlargement of the other."
      },
      {
       "k": "The third angles are then both $70^\\circ$ without any extra work."
      }
     ],
     "marks": 1
    },
    {
     "id": "u8-p8-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "Triangles have angles $90^\\circ, 41^\\circ$ and $90^\\circ, 48^\\circ$. A student says they are similar because both are right triangles. What is wrong?\n\n[[geo auto 320 180 | poly 0,0 7,0 7,6.085 | rt 7,0 0,0 7,6.085 | ang 0,0 7,6.085 7,0 41° | poly 11,0 17.5,0 17.5,7.219 | rt 17.5,0 11,0 17.5,7.219 | ang 11,0 17.5,7.219 17.5,0 48°]]",
     "opts": [
      {
       "t": "Nothing is wrong",
       "fb": "One shared angle is not enough.",
       "ok": false,
       "y": "Took one shared angle as proof."
      },
      {
       "t": "Right triangles are never similar",
       "fb": "They are when an acute angle matches.",
       "ok": false,
       "y": "Overcorrected: many right triangles are similar."
      },
      {
       "t": "The acute angles do not match: $41, 49$ against $48, 42$",
       "fb": "All three angles must match.",
       "ok": true
      },
      {
       "t": "The sides must be equal",
       "fb": "Sides only need to be proportional.",
       "ok": false,
       "y": "Asked for equal sides, which is congruence."
      }
     ],
     "sol": [
      {
       "p": "Complete both triangles, then compare all three angles."
      },
      {
       "w": "$180 - 90 - 41 = 49$ and $180 - 90 - 48 = 42$",
       "r": "Find the third angle of each.",
       "rules": [
        [
         "Angle sum of a triangle",
         "$A + B + C = 180^\\circ$",
         "both have a $90^\\circ$ angle"
        ]
       ],
       "y": "A line through one corner, parallel to the opposite side, shows the three angles fitting together into a straight line."
      },
      {
       "w": "$49 \\ne 48$",
       "r": "Compare all the angles.",
       "rules": [
        [
         "Angle-angle similarity",
         "two pairs of equal angles make two triangles similar",
         "only the right angles match"
        ]
       ],
       "y": "The third angles must then be equal too, so one triangle is an enlargement of the other."
      },
      {
       "k": "One is $90, 41, 49$ and the other $90, 48, 42$, so there is no second pair."
      }
     ],
     "marks": 1
    },
    {
     "id": "u8-p8-m3",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Two similar figures have side ratio $2 : 5$. What is the ratio of their areas?",
     "opts": [
      {
       "t": "$4 : 25$",
       "fb": "Square the ratio of the sides.",
       "ok": true
      },
      {
       "t": "$2 : 5$",
       "fb": "That is the ratio of the perimeters.",
       "ok": false,
       "y": "Used the ratio of the lengths for the areas."
      },
      {
       "t": "$8 : 125$",
       "fb": "That is for volumes.",
       "ok": false,
       "y": "Cubed the ratio, which is how volumes behave."
      },
      {
       "t": "$4 : 10$",
       "fb": "Square each number, do not double it.",
       "ok": false,
       "y": "Doubled the numbers instead of squaring them."
      }
     ],
     "sol": [
      {
       "p": "An area has a length and a width, and both are scaled."
      },
      {
       "f": "[[geo auto 280 160 | poly 0,0 2,0 2,2 0,2 | side 2,0 0,0 2 | poly 6,0 11,0 11,5 6,5 | side 11,0 6,0 5 | name 1,1 4 | name 8.5,2.5 25]]",
       "c": "An example with squares. The sides are in the ratio 2 : 5 and the areas are in the ratio 4 : 25."
      },
      {
       "w": "$2^2 : 5^2 = 4 : 25$",
       "r": "Square the side ratio.",
       "rules": [
        [
         "Areas of similar figures",
         "new area $=$ (scale factor)$^2 \\times$ old area",
         "the sides are $2 : 5$"
        ]
       ],
       "y": "An area has two directions, length and width, and both are multiplied by the scale factor."
      },
      {
       "k": "Squares with sides $2$ and $5$ have areas $4$ and $25$."
      }
     ],
     "marks": 1
    },
    {
     "id": "u8-p8-m4",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "The areas of two similar triangles are $9$ and $25$. A student says the side ratio is $9 : 25$. What is it?\n\n[[geo auto 320 180 | poly 0,0 5,0 2.962,3.53 | poly 8.5,0 16.833,0 13.437,5.883 | name 2.654,0.977 9 | name 12.923,1.761 25]]",
     "opts": [
      {
       "t": "$4.5 : 12.5$",
       "fb": "Halving does not undo a square.",
       "ok": false,
       "y": "Halved the areas instead of taking square roots."
      },
      {
       "t": "$9 : 25$",
       "fb": "That is the area ratio.",
       "ok": false,
       "y": "Gave the area ratio as the side ratio."
      },
      {
       "t": "$81 : 625$",
       "fb": "That squares the ratio again.",
       "ok": false,
       "y": "Squared again instead of undoing the square."
      },
      {
       "t": "$3 : 5$",
       "fb": "Take the square root of the area ratio.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "The area ratio is the side ratio squared, so go backwards with a square root."
      },
      {
       "f": "[[geo auto 320 180 | poly 0,0 5,0 2.962,3.53 | side 5,0 0,0 3 | poly 8.5,0 16.833,0 13.437,5.883 | side 16.833,0 8.5,0 5 | name 2.654,0.977 9 | name 12.923,1.761 25]]",
       "c": "The sides are the square roots of the areas."
      },
      {
       "w": "$\\sqrt9 : \\sqrt{25} = 3 : 5$",
       "r": "Take square roots.",
       "rules": [
        [
         "Areas of similar figures",
         "new area $=$ (scale factor)$^2 \\times$ old area",
         "$9 : 25$ is $3^2 : 5^2$"
        ]
       ],
       "y": "An area has two directions, length and width, and both are multiplied by the scale factor."
      },
      {
       "k": "Squaring $3 : 5$ gives back $9 : 25$."
      }
     ],
     "marks": 1
    },
    {
     "id": "u8-p8-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Scale up",
     "stem": "Two similar rectangles have a side ratio of $1 : 4$. The smaller has perimeter $14$ cm and area $12$ cm².\n\n[[geo auto 290 170 | poly 0,0 4,0 4,3 0,3 | poly 6,0 22,0 22,12 6,12 | name 14,6 ?]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the perimeter of the larger one.",
       "sol": [
        {
         "p": "Perimeter is a length, so it changes by the same factor as the sides."
        },
        {
         "w": "$14 \\times 4$",
         "r": "A ratio of $1 : 4$ means each side is multiplied by $4$.",
         "m": "M1",
         "rules": [
          [
           "Perimeters of similar figures",
           "new perimeter $=$ scale factor $\\times$ old perimeter",
           "the factor is $4$"
          ]
         ],
         "y": "Every side is multiplied by the scale factor, so their sum is multiplied by it too."
        },
        {
         "w": "$56$ cm",
         "r": "Work out the product.",
         "m": "A1"
        },
        {
         "k": "A $4$ by $3$ rectangle has perimeter $14$, and $16$ by $12$ has perimeter $56$."
        }
       ],
       "ans": "$56$ cm"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the area of the larger one.",
       "sol": [
        {
         "p": "Area is not a length, so it takes the factor twice."
        },
        {
         "f": "[[geo auto 260 170 | part 0,0 4,0 4,3 0,3 | poly 0,3 4,3 4,6 0,6 | poly 0,6 4,6 4,9 0,9 | poly 0,9 4,9 4,12 0,12 | poly 4,0 8,0 8,3 4,3 | poly 4,3 8,3 8,6 4,6 | poly 4,6 8,6 8,9 4,9 | poly 4,9 8,9 8,12 4,12 | poly 8,0 12,0 12,3 8,3 | poly 8,3 12,3 12,6 8,6 | poly 8,6 12,6 12,9 8,9 | poly 8,9 12,9 12,12 8,12 | poly 12,0 16,0 16,3 12,3 | poly 12,3 16,3 16,6 12,6 | poly 12,6 16,6 16,9 12,9 | poly 12,9 16,9 16,12 12,12]]",
         "c": "Four rows of four small rectangles fill the large one."
        },
        {
         "w": "$12 \\times 4^2$",
         "r": "Square the factor before multiplying.",
         "m": "M1",
         "rules": [
          [
           "Areas of similar figures",
           "new area $=$ (scale factor)$^2 \\times$ old area",
           "$4^2 = 16$"
          ]
         ],
         "y": "An area has two directions, length and width, and both are multiplied by the scale factor."
        },
        {
         "w": "$192$ cm²",
         "r": "Work out the product.",
         "m": "A1"
        },
        {
         "k": "A $4$ by $3$ rectangle has area $12$, and $16 \\times 12 = 192$."
        }
       ],
       "ans": "$192$ cm²"
      }
     ],
     "marks": 4
    },
    {
     "id": "u8-p8-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Across a river",
     "stem": "[[geo auto 340 210 | poly 0,0 12,0 12,7.5 | seg 4,0 4,2.5 | rt 4,0 12,0 4,2.5 | rt 12,0 0,0 12,7.5 | side 4,0 0,0 40 m | side 12,0 4,0 80 m | side 4,2.5 4,0 25 m | tag 0,0 w A | tag 4,0 s B | tag 4,2.5 nw C | tag 12,0 se E | tag 12,7.5 ne D]]\n\nIn the diagram, $AB = 40$ m, $BC = 25$ m and $BE = 80$ m. $BC$ and $ED$ are both perpendicular to $AE$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Explain why triangles $ABC$ and $AED$ are similar.",
       "sol": [
        {
         "p": "Look for two angles that both triangles have. Point $A$ is a corner of each."
        },
        {
         "w": "They share $\\angle A$",
         "r": "Look for a common angle.",
         "m": "A1"
        },
        {
         "w": "Each has a right angle, so two angle pairs match",
         "r": "Count the second pair.",
         "m": "R1",
         "rules": [
          [
           "Angle-angle similarity",
           "two pairs of equal angles make two triangles similar",
           "$\\angle A$ and the right angles"
          ]
         ],
         "y": "The third angles must then be equal too, so one triangle is an enlargement of the other."
        },
        {
         "k": "$BC$ and $ED$ both stand upright on $AE$, so the third angles match too."
        }
       ],
       "ans": "Angle-angle"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Find $ED$.",
       "sol": [
        {
         "p": "Use the whole of $AE$ for the large triangle, not just $BE$."
        },
        {
         "w": "$AE = 40 + 80 = 120$ m",
         "r": "Find the base of the larger triangle.",
         "m": "M1"
        },
        {
         "f": "[[geo auto 320 170 | poly 0,0 4,0 4,2.5 | rt 4,0 0,0 4,2.5 | side 4,0 0,0 40 m | side 4,2.5 4,0 25 m | tag 0,0 w A | poly 7,0 19,0 19,7.5 | rt 19,0 7,0 19,7.5 | side 19,0 7,0 120 m | side 19,7.5 19,0 ED | tag 7,0 w A]]",
         "c": "Draw the two similar triangles separately."
        },
        {
         "w": "$\\dfrac{ED}{25} = \\dfrac{120}{40}$",
         "r": "Match heights with bases.",
         "m": "M1",
         "rules": [
          [
           "Similar figures",
           "matching angles are equal, and matching sides have one common ratio",
           "large over small for both"
          ]
         ],
         "y": "One figure is an enlargement of the other, so the same scale factor works on every side."
        },
        {
         "w": "$ED = 75$ m",
         "r": "Multiply by $25$.",
         "m": "A1"
        },
        {
         "k": "The large triangle is $3$ times the small one, and $3 \\times 25 = 75$."
        }
       ],
       "ans": "$75$ m"
      }
     ],
     "marks": 5
    },
    {
     "id": "u8-p8-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "The diagonals of a trapezoid",
     "stem": "In the trapezoid $ABCD$, $AB$ is parallel to $DC$. $AB = 15$ cm, $DC = 6$ cm, and the height is $14$ cm. The diagonals cross at $X$.\n\n[[geo auto 300 250 | poly 0,0 15,0 9,14 3,14 | seg 0,0 9,14 | seg 15,0 3,14 | tag 0,0 sw A | tag 15,0 se B | tag 9,14 ne C | tag 3,14 nw D | tag 6.429,10 e X | side 15,0 0,0 15 cm | side 9,14 3,14 6 cm]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Explain why the triangles $ABX$ and $CDX$ are similar.",
       "sol": [
        {
         "p": "Look for equal angles between the parallel sides."
        },
        {
         "w": "The angles $XAB$ and $XCD$ are equal",
         "r": "They are alternate angles, because $AB \\parallel DC$.",
         "m": "M1",
         "rules": [
          [
           "Alternate angles",
           "a line crossing two parallel lines makes equal alternate angles",
           "the diagonal $AC$ crosses the parallel sides"
          ]
         ],
         "y": "A straight line meets two parallels at the same slant, so the angles on opposite sides of it match."
        },
        {
         "w": "The angles at $X$ are equal, so two pairs of angles match",
         "r": "They are vertical angles.",
         "m": "A1",
         "rules": [
          [
           "Vertical angles",
           "the opposite angles at a crossing are equal",
           "at $X$"
          ]
         ],
         "y": "Each one makes a straight line with the same neighbor, so both are $180^\\circ$ minus that neighbor."
        },
        {
         "k": "The third pair, $XBA$ and $XDC$, is also a pair of alternate angles."
        }
       ],
       "ans": "Two pairs of angles are equal"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Find the height of triangle $ABX$, from $X$ to $AB$.",
       "sol": [
        {
         "p": "The heights of the two triangles are in the same ratio as their bases, and together they make $14$ cm."
        },
        {
         "w": "ratio $15 : 6 = 5 : 2$",
         "r": "Compare $AB$ with $CD$.",
         "m": "M1",
         "rules": [
          [
           "Similar figures",
           "matching angles are equal, and matching sides have one common ratio",
           "all lengths are in the ratio $5 : 2$"
          ]
         ],
         "y": "One figure is an enlargement of the other, so the same scale factor works on every side."
        },
        {
         "w": "$\\dfrac{5}{5 + 2} \\times 14$",
         "r": "The height is $5$ of $7$ equal parts.",
         "m": "M1"
        },
        {
         "w": "$10$ cm",
         "r": "The other height is $4$ cm.",
         "m": "A1"
        },
        {
         "k": "The two heights, $10$ and $4$, are in the ratio $5 : 2$ and make the full height, $14$."
        }
       ],
       "ans": "$10$ cm"
      },
      {
       "label": "c",
       "marks": 3,
       "text": "Find the area of triangle $BCX$.",
       "sol": [
        {
         "p": "Take the triangle $ABC$ and remove the triangle $ABX$."
        },
        {
         "w": "area of $ABC = \\dfrac12 \\times 15 \\times 14 = 105$",
         "r": "Its height is the height of the trapezoid.",
         "m": "M1",
         "rules": [
          [
           "Area of a triangle",
           "$A = \\dfrac12 bh$",
           "base $15$, height $14$"
          ]
         ],
         "y": "A triangle is half of a rectangle with the same base and height."
        },
        {
         "w": "area of $ABX = \\dfrac12 \\times 15 \\times 10 = 75$",
         "r": "Use the height from (b).",
         "m": "M1"
        },
        {
         "w": "$105 - 75 = 30$ cm²",
         "r": "What is left is $BCX$.",
         "m": "A1"
        },
        {
         "k": "The four triangles have the areas $75$, $12$, $30$ and $30$. The sum is $147$, and the trapezoid is $\\dfrac12(15 + 6) \\times 14 = 147$."
        }
       ],
       "ans": "$30$ cm²"
      }
     ],
     "marks": 8
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 9,
   "title": "Properties of quadrilaterals",
   "skills": "8.12, 8.13",
   "topic": "Angles and shapes",
   "uses": [
    7
   ],
   "goal": "Use the sides, angles and diagonals of a quadrilateral to name it and to find missing parts.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "u8-p9-m1",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "The diagonals of a quadrilateral bisect each other and are perpendicular, but they have different lengths. What is it?\n\n[[geo auto 240 190 | poly -5,0 0,-3 5,0 0,3 | seg -5,0 5,0 | seg 0,-3 0,3 | rt 0,0 5,0 0,3 | tick -5,0 0,0 | tick 0,0 5,0 | tick 0,0 0,3 2 | tick 0,-3 0,0 2]]",
     "opts": [
      {
       "t": "A rhombus that is not a square",
       "fb": "All four small triangles are congruent, so all sides are equal.",
       "ok": true
      },
      {
       "t": "A kite that is not a rhombus",
       "fb": "Only one of its diagonals is bisected.",
       "ok": false,
       "y": "Used perpendicular diagonals only."
      },
      {
       "t": "A rectangle that is not a square",
       "fb": "Its diagonals are equal, but not perpendicular.",
       "ok": false,
       "y": "Mixed up two diagonal properties."
      },
      {
       "t": "A square",
       "fb": "Its diagonals would have equal lengths.",
       "ok": false,
       "y": "Missed the different lengths."
      }
     ],
     "sol": [
      {
       "p": "Take the facts one at a time. Each one leaves fewer shapes."
      },
      {
       "w": "The diagonals bisect each other, so it is a parallelogram",
       "r": "This rules out a general kite."
      },
      {
       "w": "They are also perpendicular, so it is a rhombus",
       "r": "They are not equal, so it is not a square.",
       "rules": [
        [
         "Diagonals of a quadrilateral",
         "bisect each other: parallelogram; also equal: rectangle; also perpendicular: rhombus; all three: square",
         "bisect each other, perpendicular, not equal"
        ]
       ],
       "y": "Each extra property makes the four small triangles more alike."
      },
      {
       "k": "In the diagram each side is the hypotenuse of a right triangle with the same two legs, so the four sides are equal."
      }
     ],
     "marks": 1
    },
    {
     "id": "u8-p9-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Which statement is always true?",
     "opts": [
      {
       "t": "Every square is a rhombus",
       "fb": "A square has four equal sides, and that is all a rhombus needs.",
       "ok": true
      },
      {
       "t": "Every trapezoid is a parallelogram",
       "fb": "A trapezoid needs only one pair of parallel sides.",
       "ok": false,
       "y": "Mixed up one pair and two pairs."
      },
      {
       "t": "Every parallelogram is a rectangle",
       "fb": "Its angles can be $60^\\circ$ and $120^\\circ$.",
       "ok": false,
       "y": "Gave a shape extra properties."
      },
      {
       "t": "Every rhombus is a square",
       "fb": "A rhombus can have no right angles.",
       "ok": false,
       "y": "Turned the statement around."
      }
     ],
     "sol": [
      {
       "p": "Check if the first shape has everything that the second one needs."
      },
      {
       "w": "A rhombus needs four equal sides",
       "r": "This is the whole definition.",
       "rules": [
        [
         "Quadrilateral names",
         "parallelogram: two pairs of parallel sides; trapezoid: one pair; rhombus: four equal sides; rectangle: four right angles; square: both",
         "rhombus and square"
        ]
       ],
       "y": "Each name adds a condition, so one shape can carry several names."
      },
      {
       "w": "A square has four equal sides, so it is a rhombus",
       "r": "It also has right angles, which is allowed."
      },
      {
       "k": "For the other three statements you can draw a shape that breaks them."
      }
     ],
     "marks": 1
    },
    {
     "id": "u8-p9-m3",
     "type": "mcq",
     "kind": "First step",
     "stem": "$ABCD$ is a parallelogram and its diagonals cross at $E$. $AE = 3x - 4$ and $EC = x + 8$. Which equation do you write first?\n\n[[geo auto 260 180 | poly 0,0 8,0 11,5 3,5 | seg 0,0 11,5 | seg 8,0 3,5 | tag 0,0 sw A | tag 8,0 se B | tag 11,5 ne C | tag 3,5 nw D | tag 5.5,2.5 s E]]",
     "opts": [
      {
       "t": "$3x - 4 = x + 8$",
       "fb": "$E$ is the midpoint of $AC$.",
       "ok": true
      },
      {
       "t": "$(3x - 4)^2 + (x + 8)^2 = AC^2$",
       "fb": "$AE$ and $EC$ are on one line, not at a right angle.",
       "ok": false,
       "y": "Used a right triangle that is not there."
      },
      {
       "t": "$3x - 4 + x + 8 = 180$",
       "fb": "These are lengths, not angles.",
       "ok": false,
       "y": "Used an angle rule."
      },
      {
       "t": "$3x - 4 = 2(x + 8)$",
       "fb": "This says that one part is twice the other.",
       "ok": false,
       "y": "Mixed up a half and the whole."
      }
     ],
     "sol": [
      {
       "p": "$AE$ and $EC$ are the two parts of one diagonal."
      },
      {
       "w": "$AE = EC$, so $3x - 4 = x + 8$",
       "r": "The other diagonal cuts $AC$ in half.",
       "rules": [
        [
         "Parallelogram properties",
         "opposite sides are equal and parallel, opposite angles are equal, and the diagonals bisect each other",
         "the diagonals bisect each other"
        ]
       ],
       "y": "One diagonal cuts it into two congruent triangles."
      },
      {
       "w": "$x = 6$",
       "r": "From $2x = 12$."
      },
      {
       "k": "Both parts are $14$: $3 \\times 6 - 4 = 14$ and $6 + 8 = 14$."
      }
     ],
     "marks": 1
    },
    {
     "id": "u8-p9-m4",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "In the kite $ABCD$, $AB = AD$ and $CB = CD$. The angle $A$ is $80^\\circ$ and the angle $C$ is $50^\\circ$. A student says $B = 80^\\circ$. What is $B$?\n\n[[geo auto 220 230 | poly 0,0 -3.86,4.6 0,14.48 3.86,4.6 | tick 0,0 -3.86,4.6 | tick 3.86,4.6 0,0 | tick -3.86,4.6 0,14.48 2 | tick 0,14.48 3.86,4.6 2 | ang 0,0 3.86,4.6 -3.86,4.6 80° | ang 0,14.48 -3.86,4.6 3.86,4.6 50° | tag 0,0 s A | tag -3.86,4.6 w B | tag 0,14.48 n C | tag 3.86,4.6 e D]]",
     "opts": [
      {
       "t": "$115^\\circ$",
       "fb": "$B$ and $D$ are equal, and they share $230^\\circ$.",
       "ok": true
      },
      {
       "t": "$130^\\circ$",
       "fb": "$B$ and $C$ are not supplementary in a kite.",
       "ok": false,
       "y": "Used a rule for parallelograms."
      },
      {
       "t": "$230^\\circ$",
       "fb": "This is $B$ and $D$ together.",
       "ok": false,
       "y": "Did not halve."
      },
      {
       "t": "$80^\\circ$",
       "fb": "The equal angles of a kite are between two sides of different lengths.",
       "ok": false,
       "y": "Took the wrong pair of angles as equal."
      }
     ],
     "sol": [
      {
       "p": "The line $AC$ is a line of symmetry. It shows which angles are equal."
      },
      {
       "w": "$B = D$",
       "r": "Fold along $AC$: $B$ lands on $D$.",
       "rules": [
        [
         "Congruent figures",
         "matching sides are equal, and matching angles are equal",
         "triangles $ABC$ and $ADC$"
        ]
       ],
       "y": "A congruent figure is an exact copy. Moving, turning or flipping it changes no length and no angle."
      },
      {
       "w": "$B = \\dfrac{360^\\circ - 80^\\circ - 50^\\circ}{2} = 115^\\circ$",
       "r": "Share what is left.",
       "rules": [
        [
         "Angle sum of a quadrilateral",
         "$A + B + C + D = 360^\\circ$",
         "the angles $80^\\circ$ and $50^\\circ$ are known"
        ]
       ],
       "y": "One diagonal cuts the shape into two triangles, and each holds $180^\\circ$."
      },
      {
       "k": "The four angles of the kite make a full turn: $80 + 50 + 115 + 115 = 360$."
      }
     ],
     "marks": 1
    },
    {
     "id": "u8-p9-f1",
     "type": "frq",
     "level": "Basic",
     "title": "A parallelogram",
     "stem": "$PQRS$ is a parallelogram.\n\n[[geo auto 280 180 | poly 0,0 9,0 11.5,4.33 2.5,4.33 | ang 0,0 9,0 2.5,4.33 (2x)° | ang 9,0 0,0 11.5,4.33 (3x + 30)° | side 9,0 0,0 9 cm | side 11.5,4.33 9,0 5 cm | tag 0,0 sw P | tag 9,0 se Q | tag 11.5,4.33 ne R | tag 2.5,4.33 nw S]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find $x$.",
       "sol": [
        {
         "p": "$PS$ and $QR$ are parallel, so the angles at $P$ and $Q$ are same-side interior angles."
        },
        {
         "w": "$2x + 3x + 30 = 180$",
         "r": "The two angles are supplementary.",
         "m": "M1",
         "rules": [
          [
           "Same-side interior angles",
           "between parallel lines, on one side of the crossing line, they add to $180^\\circ$",
           "the angles $P$ and $Q$"
          ]
         ],
         "y": "One of them equals an angle that makes a straight line with the other."
        },
        {
         "w": "$x = 30$",
         "r": "$5x = 150$.",
         "m": "A1"
        },
        {
         "k": "The angles are $60^\\circ$ and $120^\\circ$, and they make $180^\\circ$."
        }
       ],
       "ans": "$x = 30$"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "Write the size of the angle $R$.",
       "sol": [
        {
         "p": "$R$ is opposite to $P$."
        },
        {
         "w": "$R = P = 60^\\circ$",
         "r": "$2 \\times 30 = 60$.",
         "m": "A1",
         "rules": [
          [
           "Parallelogram properties",
           "opposite sides are equal and parallel, opposite angles are equal, and the diagonals bisect each other",
           "opposite angles are equal"
          ]
         ],
         "y": "One diagonal cuts it into two congruent triangles."
        },
        {
         "k": "All four angles together: $60 + 120 + 60 + 120 = 360$."
        }
       ],
       "ans": "$60^\\circ$"
      },
      {
       "label": "c",
       "marks": 1,
       "text": "Find the perimeter.",
       "sol": [
        {
         "p": "Opposite sides are equal, so there are two sides of each length."
        },
        {
         "w": "$2(9 + 5) = 28$ cm",
         "r": "$PQ = SR$ and $QR = PS$.",
         "m": "A1",
         "rules": [
          [
           "Parallelogram properties",
           "opposite sides are equal and parallel, opposite angles are equal, and the diagonals bisect each other",
           "opposite sides are equal"
          ]
         ],
         "y": "One diagonal cuts it into two congruent triangles."
        },
        {
         "k": "One by one: $9 + 5 + 9 + 5 = 28$."
        }
       ],
       "ans": "$28$ cm"
      }
     ],
     "marks": 4
    },
    {
     "id": "u8-p9-f2",
     "type": "frq",
     "level": "On-level",
     "title": "The diagonals of a rectangle",
     "stem": "$ABCD$ is a rectangle. Its diagonals cross at $E$. $AE = 2y + 3$ and $BD = 5y - 2$, in centimeters.\n\n[[geo auto 280 170 | poly 0,0 12,0 12,5 0,5 | seg 0,0 12,5 | seg 12,0 0,5 | rt 0,0 12,0 0,5 | tag 0,0 sw A | tag 12,0 se B | tag 12,5 ne C | tag 0,5 nw D | tag 6,2.5 s E]]",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find $y$ and the length of a diagonal.",
       "sol": [
        {
         "p": "$AE$ is half of $AC$, and the two diagonals are equal."
        },
        {
         "w": "$BD = AC = 2 \\times AE$",
         "r": "$E$ is the midpoint of $AC$.",
         "m": "M1",
         "rules": [
          [
           "Diagonals of a quadrilateral",
           "bisect each other: parallelogram; also equal: rectangle; also perpendicular: rhombus; all three: square",
           "they bisect each other and are equal"
          ]
         ],
         "y": "Each extra property makes the four small triangles more alike."
        },
        {
         "w": "$5y - 2 = 2(2y + 3)$, so $y = 8$",
         "r": "$5y - 2 = 4y + 6$.",
         "m": "A1"
        },
        {
         "w": "$BD = 5 \\times 8 - 2 = 38$ cm",
         "r": "Put in $y = 8$.",
         "m": "A1"
        },
        {
         "k": "$AE = 2 \\times 8 + 3 = 19$, half of $38$."
        }
       ],
       "ans": "$y = 8$, diagonal $38$ cm"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "The angle $EAB$ is $25^\\circ$. Find the angle $AEB$.",
       "sol": [
        {
         "p": "$AE$ and $BE$ are halves of equal diagonals. What kind of triangle is $ABE$?"
        },
        {
         "w": "$AE = BE$, so the angle $EBA$ is also $25^\\circ$",
         "r": "The triangle is isosceles.",
         "m": "M1"
        },
        {
         "w": "$180^\\circ - 25^\\circ - 25^\\circ = 130^\\circ$",
         "r": "Third angle of the triangle.",
         "m": "A1",
         "rules": [
          [
           "Angle sum of a triangle",
           "$A + B + C = 180^\\circ$",
           "two angles of $25^\\circ$"
          ]
         ],
         "y": "A line through one corner, parallel to the opposite side, shows the three angles fitting together into a straight line."
        },
        {
         "k": "The other angle at $E$, $AED$, is $50^\\circ$, and $130 + 50 = 180$."
        }
       ],
       "ans": "$130^\\circ$"
      }
     ],
     "marks": 5
    },
    {
     "id": "u8-p9-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "The midpoints of the sides",
     "stem": "$A(0, 0)$, $B(8, 2)$, $C(6, 8)$ and $D(2, 6)$ are the corners of a quadrilateral. $P$, $Q$, $R$ and $S$ are the midpoints of $AB$, $BC$, $CD$ and $DA$.\n\n[[plot -4 12 -2 10 | grid | poly 0,0 8,2 6,8 2,6 | tag 0,0 sw A | tag 8,2 e B | tag 6,8 n C | tag 2,6 nw D]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the coordinates of $P$, $Q$, $R$ and $S$.",
       "sol": [
        {
         "p": "Take the mean of the coordinates for each side."
        },
        {
         "w": "$P(4, 1)$, $Q(7, 5)$",
         "r": "From $AB$ and $BC$.",
         "m": "A1",
         "rules": [
          [
           "Midpoint formula",
           "$M = \\left(\\dfrac{x_1 + x_2}{2}, \\dfrac{y_1 + y_2}{2}\\right)$",
           "$AB$ and $BC$"
          ]
         ],
         "y": "The midpoint is halfway across and halfway up, so each of its coordinates is the mean of the two ends."
        },
        {
         "w": "$R(4, 7)$, $S(1, 3)$",
         "r": "From $CD$ and $DA$.",
         "m": "A1"
        },
        {
         "f": "[[plot -4 12 -2 10 | grid | poly 0,0 8,2 6,8 2,6 | seg 4,1 7,5 | seg 7,5 4,7 | seg 4,7 1,3 | seg 1,3 4,1 | pt 4,1 s P | pt 7,5 e Q | pt 4,7 n R | pt 1,3 w S | tag 0,0 sw A | tag 8,2 e B | tag 6,8 n C | tag 2,6 nw D]]",
         "c": "Join the midpoints in order."
        },
        {
         "k": "Each midpoint is on its side of the shape in the diagram."
        }
       ],
       "ans": "$P(4, 1)$, $Q(7, 5)$, $R(4, 7)$, $S(1, 3)$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Show that $PQRS$ is a parallelogram.",
       "sol": [
        {
         "p": "Compare the slopes of opposite sides."
        },
        {
         "w": "$PQ$: $\\dfrac{5 - 1}{7 - 4} = \\dfrac43$ and $SR$: $\\dfrac{7 - 3}{4 - 1} = \\dfrac43$",
         "r": "The first pair is parallel.",
         "m": "M1",
         "rules": [
          [
           "Slope",
           "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
           "$PQ$ and $SR$"
          ]
         ],
         "y": "Slope is the change in $y$ for each step of $1$ in $x$, so share the total change in $y$ over the total change in $x$."
        },
        {
         "w": "$QR$: $\\dfrac{7 - 5}{4 - 7} = -\\dfrac23$ and $PS$: $\\dfrac{3 - 1}{1 - 4} = -\\dfrac23$",
         "r": "The second pair is parallel.",
         "m": "M1"
        },
        {
         "w": "Both pairs of opposite sides are parallel",
         "r": "So $PQRS$ is a parallelogram.",
         "m": "A1",
         "rules": [
          [
           "Parallelogram test",
           "if both pairs of opposite sides are parallel, the shape is a parallelogram",
           "$PQ \\parallel SR$, $QR \\parallel PS$"
          ]
         ],
         "y": "This is what the word parallelogram means: a four-sided shape whose opposite sides run the same way."
        },
        {
         "k": "The diagonals $PR$ and $QS$ have the same midpoint, $(4, 4)$."
        }
       ],
       "ans": "Opposite sides have equal slopes, $\\dfrac43$ and $-\\dfrac23$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Is $PQRS$ a rectangle? Give a reason.",
       "sol": [
        {
         "p": "Test one angle with the slopes from (b)."
        },
        {
         "w": "$\\dfrac43 \\times \\left(-\\dfrac23\\right) = -\\dfrac89$",
         "r": "Multiply the slopes of neighboring sides.",
         "m": "M1",
         "rules": [
          [
           "Perpendicular lines",
           "$m_1 \\times m_2 = -1$",
           "the product has to be $-1$"
          ]
         ],
         "y": "A quarter turn swaps the rise and the run and changes one sign, so $\\dfrac{p}{q}$ becomes $-\\dfrac{q}{p}$."
        },
        {
         "w": "No, because the product is not $-1$",
         "r": "There is no right angle.",
         "m": "A1"
        },
        {
         "k": "The diagonals $PR = 6$ and $QS = \\sqrt{40}$ are not equal, as they would be in a rectangle."
        }
       ],
       "ans": "No, the slopes have the product $-\\dfrac89$"
      }
     ],
     "marks": 7
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 10,
   "title": "Angles of polygons",
   "skills": "8.15",
   "topic": "Angles and shapes",
   "uses": [
    7
   ],
   "goal": "Find interior and exterior angles of regular and other polygons.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "u8-p10-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "The interior angles of a polygon with $n$ sides add to",
     "opts": [
      {
       "t": "$(n - 1) \\cdot 180^\\circ$",
       "fb": "This counts one triangle too many.",
       "ok": false,
       "y": "Took away one side instead of two."
      },
      {
       "t": "$360^\\circ$",
       "fb": "That is the exterior angle sum.",
       "ok": false,
       "y": "Gave the total of the turns outside the shape."
      },
      {
       "t": "$n \\cdot 180^\\circ$",
       "fb": "This counts two triangles too many.",
       "ok": false,
       "y": "Counted one triangle for every side."
      },
      {
       "t": "$(n - 2) \\cdot 180^\\circ$",
       "fb": "The polygon splits into $n - 2$ triangles.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Cut the polygon into triangles from one corner and count them."
      },
      {
       "f": "[[geo auto 200 180 | poly -2.5,-4.33 2.5,-4.33 5,0 2.5,4.33 -2.5,4.33 -5,0 | dash -2.5,-4.33 5,0 | dash -2.5,-4.33 2.5,4.33 | dash -2.5,-4.33 -2.5,4.33]]",
       "c": "A polygon with 6 sides splits into 6 − 2 = 4 triangles from one corner, and each triangle has 180°."
      },
      {
       "w": "Sum $= (n - 2) \\cdot 180^\\circ$",
       "r": "Count the triangles and give each $180^\\circ$.",
       "rules": [
        [
         "Angle sum of a polygon",
         "$S = 180^\\circ (n - 2)$",
         "$n - 2$ triangles"
        ]
       ],
       "y": "Diagonals from one corner cut a shape with $n$ sides into $n - 2$ triangles."
      },
      {
       "k": "A triangle has $n = 3$, which gives one lot of $180^\\circ$."
      }
     ],
     "marks": 1
    },
    {
     "id": "u8-p10-m2",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "A polygon gets more sides. What happens to the sum of its exterior angles?",
     "opts": [
      {
       "t": "It stays $360^\\circ$",
       "fb": "One exterior angle at each vertex always makes a full turn.",
       "ok": true
      },
      {
       "t": "It depends on the side lengths",
       "fb": "Lengths do not change the turn.",
       "ok": false,
       "y": "Thought longer sides turn you further."
      },
      {
       "t": "It gets smaller",
       "fb": "Each angle may shrink but the total does not.",
       "ok": false,
       "y": "Saw each turn shrink but forgot there are more of them."
      },
      {
       "t": "It grows by $180^\\circ$ each time",
       "fb": "That is the interior sum.",
       "ok": false,
       "y": "Mixed up the outside total with the inside one."
      }
     ],
     "sol": [
      {
       "p": "Picture walking all the way round the shape, turning at every corner."
      },
      {
       "f": "[[geo auto 200 180 | poly -2.939,-4.045 2.939,-4.045 4.755,1.545 0,5 -4.755,1.545 | dash -2.939,-4.045 -2.303,-6.002 | ang -2.939,-4.045 -2.303,-6.002 2.939,-4.045 | dash 2.939,-4.045 4.996,-4.045 | ang 2.939,-4.045 4.996,-4.045 4.755,1.545 | dash 4.755,1.545 5.391,3.502 | ang 4.755,1.545 5.391,3.502 0,5 | dash 0,5 -1.664,6.209 | ang 0,5 -1.664,6.209 -4.755,1.545 | dash -4.755,1.545 -6.419,0.336 | ang -4.755,1.545 -6.419,0.336 -2.939,-4.045]]",
       "c": "Walking once around the polygon turns you through all the exterior angles: one full turn, 360°."
      },
      {
       "w": "Exterior angle sum $= 360^\\circ$",
       "r": "Walk once around the polygon.",
       "rules": [
        [
         "Exterior angles of a polygon",
         "one at each corner, they add to $360^\\circ$",
         "true for $5$ sides or $50$"
        ]
       ],
       "y": "Walking once round the shape, the turns at the corners make one full turn."
      },
      {
       "k": "A square turns $90^\\circ$ four times, which is one full turn."
      }
     ],
     "marks": 1
    },
    {
     "id": "u8-p10-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student says each angle of a regular pentagon is $540^\\circ$. What is wrong?\n\n[[geo auto 200 170 | poly -2.939,-4.045 2.939,-4.045 4.755,1.545 0,5 -4.755,1.545 | ang -2.939,-4.045 -4.755,1.545 2.939,-4.045 ? | ang 2.939,-4.045 -2.939,-4.045 4.755,1.545 ? | ang 4.755,1.545 2.939,-4.045 0,5 ? | ang 0,5 4.755,1.545 -4.755,1.545 ? | ang -4.755,1.545 0,5 -2.939,-4.045 ?]]",
     "opts": [
      {
       "t": "$540^\\circ$ is the total, so each angle is $108^\\circ$",
       "fb": "Divide by the $5$ equal angles.",
       "ok": true
      },
      {
       "t": "Each angle is $72^\\circ$",
       "fb": "That is the exterior angle.",
       "ok": false,
       "y": "Gave the outside turn instead of the inside angle."
      },
      {
       "t": "Nothing is wrong",
       "fb": "One angle cannot exceed $360^\\circ$.",
       "ok": false,
       "y": "Took the whole total for one corner."
      },
      {
       "t": "Each angle is $180^\\circ$",
       "fb": "A pentagon's angles are less than that.",
       "ok": false,
       "y": "Gave each corner a straight line."
      }
     ],
     "sol": [
      {
       "p": "The $540^\\circ$ belongs to all five corners together. A regular pentagon shares it equally."
      },
      {
       "w": "$540 \\div 5 = 108$",
       "r": "Divide the sum by the number of angles.",
       "rules": [
        [
         "Angle sum of a polygon",
         "$S = 180^\\circ (n - 2)$",
         "$5$ sides give $540^\\circ$"
        ]
       ],
       "y": "Diagonals from one corner cut a shape with $n$ sides into $n - 2$ triangles."
      },
      {
       "k": "Five angles of $108^\\circ$ make $540^\\circ$."
      }
     ],
     "marks": 1
    },
    {
     "id": "u8-p10-m4",
     "type": "mcq",
     "kind": "First step",
     "stem": "Each interior angle of a regular polygon is $160^\\circ$. What is the quickest first step to find the number of sides?",
     "opts": [
      {
       "t": "Divide $360$ by $160$",
       "fb": "$360^\\circ$ is the sum of the exterior angles.",
       "ok": false,
       "y": "Mixed up the two kinds of angles."
      },
      {
       "t": "Multiply $160$ by $180$",
       "fb": "This has no meaning for a polygon.",
       "ok": false,
       "y": "Combined the numbers without a rule."
      },
      {
       "t": "Find the exterior angle, $20^\\circ$",
       "fb": "Then $360 \\div 20$ gives $18$ sides.",
       "ok": true
      },
      {
       "t": "Divide $180$ by $160$",
       "fb": "$180^\\circ$ is not the sum of the angles here.",
       "ok": false,
       "y": "Used the triangle rule."
      }
     ],
     "sol": [
      {
       "p": "The exterior angles always make $360^\\circ$, so they are easier to use."
      },
      {
       "w": "$180^\\circ - 160^\\circ = 20^\\circ$",
       "r": "Interior and exterior angles make a straight line.",
       "rules": [
        [
         "Supplementary angles",
         "two angles that add to $180^\\circ$",
         "$160^\\circ$ and $20^\\circ$"
        ]
       ],
       "y": "Together they fill a straight angle."
      },
      {
       "w": "$360 \\div 20 = 18$ sides",
       "r": "All the exterior angles are equal.",
       "rules": [
        [
         "Exterior angles of a polygon",
         "one at each corner, they add to $360^\\circ$",
         "$18 \\times 20^\\circ = 360^\\circ$"
        ]
       ],
       "y": "Walking once round the shape, the turns at the corners make one full turn."
      },
      {
       "k": "$18$ sides have the interior sum $16 \\times 180 = 2880$, and $2880 \\div 18 = 160$."
      }
     ],
     "marks": 1
    },
    {
     "id": "u8-p10-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Angle sum",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the sum of the interior angles of an octagon.",
       "sol": [
        {
         "p": "An octagon has $8$ sides, so it splits into $6$ triangles from one corner."
        },
        {
         "f": "[[geo auto 200 180 | poly -1.913,-4.619 1.913,-4.619 4.619,-1.913 4.619,1.913 1.913,4.619 -1.913,4.619 -4.619,1.913 -4.619,-1.913 | dash -1.913,-4.619 4.619,-1.913 | dash -1.913,-4.619 4.619,1.913 | dash -1.913,-4.619 1.913,4.619 | dash -1.913,-4.619 -1.913,4.619 | dash -1.913,-4.619 -4.619,1.913]]",
         "c": "An octagon splits into 8 − 2 = 6 triangles."
        },
        {
         "w": "Sum $= (8 - 2) \\cdot 180$",
         "r": "Use $8$ sides.",
         "m": "M1",
         "rules": [
          [
           "Angle sum of a polygon",
           "$S = 180^\\circ (n - 2)$",
           "$8$ sides"
          ]
         ],
         "y": "Diagonals from one corner cut a shape with $n$ sides into $n - 2$ triangles."
        },
        {
         "w": "$1080^\\circ$",
         "r": "Work out the product.",
         "m": "A1"
        },
        {
         "k": "Count them in the picture: six triangles of $180^\\circ$ each."
        }
       ],
       "ans": "$1080^\\circ$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find one exterior angle of a regular octagon.",
       "sol": [
        {
         "p": "The eight outside turns are equal, and together they make one full turn."
        },
        {
         "f": "[[geo auto 200 180 | poly -1.913,-4.619 1.913,-4.619 4.619,-1.913 4.619,1.913 1.913,4.619 -1.913,4.619 -4.619,1.913 -4.619,-1.913 | dash 1.913,-4.619 4.974,-4.619 | ang 1.913,-4.619 4.974,-4.619 4.619,-1.913 ?]]",
         "c": "An exterior angle is between one side and the next side extended."
        },
        {
         "w": "$360 \\div 8$",
         "r": "Share the full turn equally.",
         "m": "M1",
         "rules": [
          [
           "Exterior angles of a polygon",
           "one at each corner, they add to $360^\\circ$",
           "$8$ equal turns"
          ]
         ],
         "y": "Walking once round the shape, the turns at the corners make one full turn."
        },
        {
         "w": "$45^\\circ$",
         "r": "Work out the quotient.",
         "m": "A1"
        },
        {
         "k": "The inside angle is then $135^\\circ$, and $8 \\times 135 = 1080$."
        }
       ],
       "ans": "$45^\\circ$"
      }
     ],
     "marks": 4
    },
    {
     "id": "u8-p10-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Missing angle",
     "stem": "A hexagon has five angles of $144^\\circ$, $90^\\circ$, $132^\\circ$, $108^\\circ$ and $121^\\circ$.\n\n[[geo auto 280 230 | poly 0,0 5,0 5,3 2.473,5.275 -0.991,3.275 -1.035,0.752 | ang 0,0 -1.035,0.752 5,0 144° | ang 5,0 0,0 5,3 90° | ang 5,3 5,0 2.473,5.275 132° | ang 2.473,5.275 5,3 -0.991,3.275 108° | ang -0.991,3.275 2.473,5.275 -1.035,0.752 121° | ang -1.035,0.752 -0.991,3.275 0,0 ?]]",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find the sixth angle.",
       "sol": [
        {
         "p": "Find what all six angles must add to, then take away the five you know."
        },
        {
         "f": "[[geo auto 220 200 | poly 0,0 5,0 5,3 2.473,5.275 -0.991,3.275 -1.035,0.752 | dash 0,0 5,3 | dash 0,0 2.473,5.275 | dash 0,0 -0.991,3.275]]",
         "c": "Lines from one corner cut the hexagon into $6 - 2 = 4$ triangles."
        },
        {
         "w": "Sum $= (6 - 2) \\cdot 180 = 720^\\circ$",
         "r": "Find the angle sum first.",
         "m": "M1",
         "rules": [
          [
           "Angle sum of a polygon",
           "$S = 180^\\circ (n - 2)$",
           "$6$ sides"
          ]
         ],
         "y": "Diagonals from one corner cut a shape with $n$ sides into $n - 2$ triangles."
        },
        {
         "w": "$144 + 90 + 132 + 108 + 121 = 595$",
         "r": "Add the known angles.",
         "m": "M1"
        },
        {
         "w": "$125^\\circ$",
         "r": "Subtract from $720$.",
         "m": "A1"
        },
        {
         "k": "Putting the sixth angle back gives $595 + 125 = 720$."
        }
       ],
       "ans": "$125^\\circ$"
      }
     ],
     "marks": 3
    },
    {
     "id": "u8-p10-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Find the number of sides",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Each interior angle of a regular polygon is $156^\\circ$. How many sides does it have?",
       "sol": [
        {
         "p": "The exterior angle is easy to find, and all of them total $360^\\circ$. Method 2 uses the interior sum instead."
        },
        {
         "f": "[[geo auto 200 190 | poly -1.04,-4.891 1.04,-4.891 2.939,-4.045 4.33,-2.5 4.973,-0.523 4.755,1.545 3.716,3.346 2.034,4.568 0,5 -2.034,4.568 -3.716,3.346 -4.755,1.545 -4.973,-0.523 -4.33,-2.5 -2.939,-4.045 | ang 1.04,-4.891 -1.04,-4.891 2.939,-4.045 156° | dash 1.04,-4.891 2.912,-4.891 | ang 1.04,-4.891 2.912,-4.891 2.939,-4.045 | name 0,0 n sides]]",
         "c": "Extend one side. The exterior angle is 180° − 156° = 24°."
        },
        {
         "h": "Method 1: Exterior angles"
        },
        {
         "w": "Exterior angle $= 24^\\circ$",
         "r": "Subtract $156$ from $180$.",
         "m": "M1",
         "rules": [
          [
           "Angles on a straight line",
           "angles side by side on a straight line add to $180^\\circ$",
           "next to $156^\\circ$"
          ]
         ],
         "y": "A straight line is half of a full turn of $360^\\circ$."
        },
        {
         "w": "$n = \\dfrac{360}{24}$",
         "r": "Let $n$ be the number of sides, and count the turns.",
         "m": "M1",
         "rules": [
          [
           "Exterior angles of a polygon",
           "one at each corner, they add to $360^\\circ$",
           "$n$ turns of $24^\\circ$"
          ]
         ],
         "y": "Walking once round the shape, the turns at the corners make one full turn."
        },
        {
         "w": "$n = 15$",
         "r": "Work out the quotient.",
         "m": "A1"
        },
        {
         "h": "Method 2: Interior sum"
        },
        {
         "w": "$(n - 2) \\cdot 180 = 156n$",
         "r": "Write the sum two ways.",
         "m": "M1",
         "rules": [
          [
           "Angle sum of a polygon",
           "$S = 180^\\circ (n - 2)$",
           "$n$ angles of $156^\\circ$"
          ]
         ],
         "y": "Diagonals from one corner cut a shape with $n$ sides into $n - 2$ triangles."
        },
        {
         "w": "$24n = 360$",
         "r": "Multiply out and collect $n$.",
         "m": "M1"
        },
        {
         "w": "$n = 15$",
         "r": "Divide by $24$.",
         "m": "A1"
        },
        {
         "k": "Fifteen turns of $24^\\circ$ make $360^\\circ$."
        }
       ],
       "ans": "$15$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "The angles of a quadrilateral are $x$, $2x$, $2x$ and $(x + 30)$ degrees. Find the largest.\n\n[[geo auto 260 200 | poly 0,0 6,0 7.71,4.698 4.926,7.035 | ang 0,0 4.926,7.035 6,0 x° | ang 6,0 0,0 7.71,4.698 2x° | ang 7.71,4.698 6,0 4.926,7.035 2x° | ang 4.926,7.035 7.71,4.698 0,0 (x + 30)°]]",
       "sol": [
        {
         "p": "The four corners of a quadrilateral add to $360^\\circ$. Solve for $x$, then pick the largest expression."
        },
        {
         "w": "$6x + 30 = 360$",
         "r": "Add the four expressions.",
         "m": "M1",
         "rules": [
          [
           "Angle sum of a quadrilateral",
           "$A + B + C + D = 360^\\circ$",
           "$x + 2x + 2x + (x + 30)$"
          ]
         ],
         "y": "One diagonal cuts the shape into two triangles, and each holds $180^\\circ$."
        },
        {
         "w": "$x = 55$",
         "r": "Subtract $30$, then divide by $6$.",
         "m": "A1"
        },
        {
         "w": "$110^\\circ$",
         "r": "The largest is $2x$.",
         "m": "A1"
        },
        {
         "k": "The angles $55^\\circ, 110^\\circ, 110^\\circ$ and $85^\\circ$ total $360^\\circ$."
        }
       ],
       "ans": "$110^\\circ$"
      }
     ],
     "marks": 6
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 11,
   "title": "Perimeter and area",
   "skills": "8.14",
   "topic": "Angles and shapes",
   "uses": [
    9,
    "u7.1"
   ],
   "goal": "Find the perimeter and the area of triangles, quadrilaterals and shapes made from them.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "u8-p11-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "A rhombus has diagonals of $10$ cm and $24$ cm. What is its area?\n\n[[geo auto 280 160 | poly -12,0 0,-5 12,0 0,5 | dash -12,0 12,0 | dash 0,-5 0,5 | rt 0,0 12,0 0,5]]",
     "opts": [
      {
       "t": "$120$ cm²",
       "fb": "Half of the product of the diagonals.",
       "ok": true
      },
      {
       "t": "$68$ cm²",
       "fb": "This is twice the sum of the diagonals.",
       "ok": false,
       "y": "Used a perimeter formula."
      },
      {
       "t": "$60$ cm²",
       "fb": "This is half of the rhombus only.",
       "ok": false,
       "y": "Used one triangle."
      },
      {
       "t": "$240$ cm²",
       "fb": "This is the rectangle around the rhombus.",
       "ok": false,
       "y": "Did not halve."
      }
     ],
     "sol": [
      {
       "p": "The diagonals are perpendicular. Compare the rhombus with a rectangle of $24$ by $10$."
      },
      {
       "w": "$\\dfrac12 \\times 10 \\times 24 = 120$",
       "r": "The rhombus is half of that rectangle.",
       "rules": [
        [
         "Area from perpendicular diagonals",
         "$A = \\dfrac12 d_1 d_2$ for a rhombus or a kite",
         "$d_1 = 10$, $d_2 = 24$"
        ]
       ],
       "y": "The shape fills half of the rectangle that has sides $d_1$ and $d_2$."
      },
      {
       "k": "Four right triangles with legs $5$ and $12$ have an area of $30$ each, and $4 \\times 30 = 120$."
      }
     ],
     "marks": 1
    },
    {
     "id": "u8-p11-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A parallelogram has sides of $12$ cm and $7$ cm. The distance between the long sides is $6$ cm. A student writes the area as $84$ cm². What is the area?\n\n[[geo auto 280 150 | poly 0,0 12,0 15.606,6 3.606,6 | seg 3.606,0 3.606,6 | rt 3.606,0 12,0 3.606,6 | side 12,0 0,0 12 | side 15.606,6 12,0 7 | tag 3.606,3 e 6]]",
     "opts": [
      {
       "t": "$72$ cm²",
       "fb": "Base times the height at a right angle to it.",
       "ok": true
      },
      {
       "t": "$36$ cm²",
       "fb": "This is one of the two triangles only.",
       "ok": false,
       "y": "Used the triangle formula."
      },
      {
       "t": "$42$ cm²",
       "fb": "The height of $6$ cm belongs to the side of $12$ cm.",
       "ok": false,
       "y": "Used the wrong base."
      },
      {
       "t": "$84$ cm²",
       "fb": "The side of $7$ cm is not a height.",
       "ok": false,
       "y": "Multiplied the two sides."
      }
     ],
     "sol": [
      {
       "p": "A height must be at a right angle to the base."
      },
      {
       "w": "$12 \\times 6 = 72$",
       "r": "The base is $12$ cm and its height is $6$ cm.",
       "rules": [
        [
         "Area of a parallelogram",
         "$A = bh$, with $h$ at right angles to the base",
         "$b = 12$, $h = 6$"
        ]
       ],
       "y": "Cutting a triangle from one end and sliding it to the other makes a $b$ by $h$ rectangle."
      },
      {
       "k": "The area must be less than $12 \\times 7 = 84$, because the short sides are slanted."
      }
     ],
     "marks": 1
    },
    {
     "id": "u8-p11-m3",
     "type": "mcq",
     "kind": "First step",
     "stem": "An isosceles triangle has sides of $10$, $10$ and $12$. You want its area. What do you find first?\n\n[[geo auto 240 180 | poly 0,0 12,0 6,8 | side 12,0 0,0 12 | side 12,0 6,8 10 | side 6,8 0,0 10]]",
     "opts": [
      {
       "t": "The perimeter, $32$",
       "fb": "The perimeter does not give the area.",
       "ok": false,
       "y": "Mixed up perimeter and area."
      },
      {
       "t": "The height, $\\sqrt{12^2 - 10^2}$",
       "fb": "The sides $12$ and $10$ do not make a right triangle.",
       "ok": false,
       "y": "Used the whole base."
      },
      {
       "t": "$\\dfrac12 \\times 12 \\times 10$",
       "fb": "The side of $10$ is not a height.",
       "ok": false,
       "y": "Used a slanted side as the height."
      },
      {
       "t": "The height, $\\sqrt{10^2 - 6^2}$",
       "fb": "The height cuts the base into two parts of $6$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "The area needs a height. Draw it from the top to the base."
      },
      {
       "w": "The height meets the base at its midpoint",
       "r": "So there are two right triangles with a leg of $6$.",
       "rules": [
        [
         "Isosceles triangle altitude",
         "the altitude to the base bisects the base and the top angle",
         "$12 \\div 2 = 6$"
        ]
       ],
       "y": "The altitude makes two right triangles with equal hypotenuses and a shared leg, so the two halves are congruent."
      },
      {
       "w": "$\\sqrt{10^2 - 6^2} = 8$, so the area is $\\dfrac12 \\times 12 \\times 8 = 48$",
       "r": "Then use the height.",
       "rules": [
        [
         "Pythagorean theorem",
         "$a^2 + b^2 = c^2$, where $c$ is the hypotenuse",
         "hypotenuse $10$, leg $6$"
        ]
       ],
       "y": "The squares built on the two legs have together the same area as the square on the hypotenuse: $9 + 16 = 25$."
      },
      {
       "k": "$6$, $8$, $10$ is twice $3$, $4$, $5$, a right triangle."
      }
     ],
     "marks": 1
    },
    {
     "id": "u8-p11-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "A square and a circle both have a perimeter of $20$ cm. Which one has the larger area?",
     "opts": [
      {
       "t": "The circle, by about $289$ cm²",
       "fb": "This uses a radius of $10$.",
       "ok": false,
       "y": "Took half of the perimeter as the radius."
      },
      {
       "t": "They are equal",
       "fb": "Equal perimeters do not give equal areas.",
       "ok": false,
       "y": "Mixed up perimeter and area."
      },
      {
       "t": "The square, by about $6.8$ cm²",
       "fb": "The square has $5^2 = 25$, which is less.",
       "ok": false,
       "y": "Compared the wrong way round."
      },
      {
       "t": "The circle, by about $6.8$ cm²",
       "fb": "$\\dfrac{100}{\\pi} \\approx 31.8$ and $25$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Find the side of the square and the radius of the circle. Then compare the areas."
      },
      {
       "w": "Square: side $5$, area $25$",
       "r": "$20 \\div 4 = 5$."
      },
      {
       "w": "Circle: $r = \\dfrac{20}{2\\pi} \\approx 3.18$",
       "r": "The perimeter is $2\\pi r$.",
       "rules": [
        [
         "Circumference",
         "$C = \\pi d = 2\\pi r$",
         "$2\\pi r = 20$"
        ]
       ],
       "y": "$\\pi$ is the number of diameters that fit once round any circle."
      },
      {
       "w": "$\\pi \\times 3.183^2 \\approx 31.8$, and $31.8 - 25 = 6.8$",
       "r": "The circle is larger.",
       "rules": [
        [
         "Area of a circle",
         "$A = \\pi r^2$, where $r$ is the radius",
         "$r \\approx 3.183$"
        ]
       ],
       "y": "Cutting a circle into thin slices and fitting them together makes almost a rectangle $r$ high and $\\pi r$ long."
      },
      {
       "k": "A circle holds the most area for its perimeter, so it should win."
      }
     ],
     "marks": 1
    },
    {
     "id": "u8-p11-f1",
     "type": "frq",
     "level": "Basic",
     "title": "A trapezoid",
     "stem": "A trapezoid has parallel sides of $8$ m and $14$ m, and two equal sides of $5$ m.\n\n[[geo auto 280 140 | poly 0,0 14,0 11,4 3,4 | side 14,0 0,0 14 m | side 14,0 11,4 5 m | side 11,4 3,4 8 m | side 3,4 0,0 5 m]]",
     "parts": [
      {
       "label": "a",
       "marks": 1,
       "text": "Find the perimeter.",
       "sol": [
        {
         "p": "Add the four sides."
        },
        {
         "w": "$14 + 5 + 8 + 5 = 32$ m",
         "r": "Go once around the shape.",
         "m": "A1"
        },
        {
         "k": "The parallel sides make $22$ and the equal sides make $10$."
        }
       ],
       "ans": "$32$ m"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the height.",
       "sol": [
        {
         "p": "Draw heights from the top corners. They leave two equal right triangles."
        },
        {
         "w": "$\\dfrac{14 - 8}{2} = 3$ m",
         "r": "The part of the base in each triangle.",
         "m": "M1"
        },
        {
         "f": "[[geo auto 280 140 | poly 0,0 14,0 11,4 3,4 | dash 3,0 3,4 | dash 11,0 11,4 | rt 3,0 0,0 3,4 | rt 11,0 14,0 11,4 | side 3,0 0,0 3 | side 11,0 3,0 8 | side 14,0 11,0 3 | side 3,4 0,0 5]]",
         "c": ""
        },
        {
         "w": "$\\sqrt{5^2 - 3^2} = 4$ m",
         "r": "The height is a leg.",
         "m": "A1",
         "rules": [
          [
           "Pythagorean theorem",
           "$a^2 + b^2 = c^2$, where $c$ is the hypotenuse",
           "hypotenuse $5$, leg $3$"
          ]
         ],
         "y": "The squares built on the two legs have together the same area as the square on the hypotenuse: $9 + 16 = 25$."
        },
        {
         "k": "The height is less than the slanted side of $5$ m."
        }
       ],
       "ans": "$4$ m"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Find the area.",
       "sol": [
        {
         "p": "Use both parallel sides and the height from (b)."
        },
        {
         "w": "$\\dfrac12(8 + 14) \\times 4$",
         "r": "Put in the values.",
         "m": "M1",
         "rules": [
          [
           "Area of a trapezoid",
           "$A = \\dfrac{h(a + b)}{2}$",
           "$b_1 = 8$, $b_2 = 14$, $h = 4$"
          ]
         ],
         "y": "Two copies, one turned upside down, make a parallelogram with base $a + b$ and height $h$."
        },
        {
         "w": "$44$ m²",
         "r": "$11 \\times 4$.",
         "m": "A1"
        },
        {
         "k": "The rectangle in the middle has $32$ m² and the two triangles have $6$ m² each."
        }
       ],
       "ans": "$44$ m²"
      }
     ],
     "marks": 5
    },
    {
     "id": "u8-p11-f2",
     "type": "frq",
     "level": "On-level",
     "title": "A paper kite",
     "stem": "A paper kite $ABCD$ has $AB = AD = 25$ cm and $CB = CD = 52$ cm. The short diagonal $BD$ is $40$ cm long.\n\n[[geo auto 320 200 | poly 0,0 15,-20 63,0 15,20 | dash 0,0 63,0 | dash 15,-20 15,20 | rt 15,0 63,0 15,20 | name 1.5,-13 25 cm | name 43,-15 52 cm | tag 0,0 w A | tag 15,-20 s B | tag 63,0 e C | tag 15,20 n D]]",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "Find the length of the diagonal $AC$.",
       "sol": [
        {
         "p": "$AC$ cuts $BD$ in half at a right angle. This makes right triangles with a leg of $20$ cm."
        },
        {
         "w": "left part: $\\sqrt{25^2 - 20^2}$",
         "r": "Half of $BD$ is $20$ cm.",
         "m": "M1",
         "rules": [
          [
           "Pythagorean theorem",
           "$a^2 + b^2 = c^2$, where $c$ is the hypotenuse",
           "hypotenuse $25$, leg $20$"
          ]
         ],
         "y": "The squares built on the two legs have together the same area as the square on the hypotenuse: $9 + 16 = 25$."
        },
        {
         "w": "$15$ cm",
         "r": "$\\sqrt{225}$.",
         "m": "A1"
        },
        {
         "w": "right part: $\\sqrt{52^2 - 20^2} = 48$ cm",
         "r": "$\\sqrt{2304}$.",
         "m": "A1"
        },
        {
         "w": "$AC = 15 + 48 = 63$ cm",
         "r": "Add the two parts.",
         "m": "A1"
        },
        {
         "f": "[[geo auto 320 200 | poly 0,0 15,-20 63,0 15,20 | dash 0,0 63,0 | dash 15,-20 15,20 | rt 15,0 63,0 15,20 | side 0,0 15,0 15 | side 15,0 63,0 48 | name 3.5,-13 25 | name 42,-14 52 | tag 0,0 w A | tag 15,-20 s B | tag 63,0 e C | tag 15,20 n D]]",
         "c": ""
        },
        {
         "k": "$15$, $20$, $25$ is five times $3$, $4$, $5$, and $48$, $20$, $52$ is four times $12$, $5$, $13$."
        }
       ],
       "ans": "$63$ cm"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the area of the kite.",
       "sol": [
        {
         "p": "The diagonals of a kite are perpendicular."
        },
        {
         "w": "$\\dfrac12 \\times 63 \\times 40$",
         "r": "Use both diagonals.",
         "m": "M1",
         "rules": [
          [
           "Area from perpendicular diagonals",
           "$A = \\dfrac12 d_1 d_2$ for a rhombus or a kite",
           "$d_1 = 63$, $d_2 = 40$"
          ]
         ],
         "y": "The shape fills half of the rectangle that has sides $d_1$ and $d_2$."
        },
        {
         "w": "$1260$ cm²",
         "r": "$63 \\times 20$.",
         "m": "A1"
        },
        {
         "k": "The left part has $\\dfrac12 \\times 40 \\times 15 = 300$ and the right part has $\\dfrac12 \\times 40 \\times 48 = 960$."
        }
       ],
       "ans": "$1260$ cm²"
      }
     ],
     "marks": 6
    },
    {
     "id": "u8-p11-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "A garden with a round corner",
     "stem": "A garden is a rectangle of $20$ m by $12$ m. One corner is cut off along a quarter circle with radius $5$ m, and a square pond with side $4$ m is inside.\n\n[[geo auto 300 200 | plain 0,0 20,0 20.000,7.000 19.981,7.436 19.924,7.868 19.830,8.294 19.698,8.710 19.532,9.113 19.330,9.500 19.096,9.868 18.830,10.214 18.536,10.536 18.214,10.830 17.868,11.096 17.500,11.330 17.113,11.532 16.710,11.698 16.294,11.830 15.868,11.924 15.436,11.981 15.000,12.000 0,12 | arr 15,7 18.54,10.54 | poly 4,4 8,4 8,8 4,8 | side 20,0 0,0 20 m | side 0,12 0,0 12 m | tag 16.6,8.4 s 5 m | name 6,6 pond]]",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "Find the area of the garden without the pond.",
       "sol": [
        {
         "p": "Start with the full rectangle. Take away the cut corner and the pond."
        },
        {
         "w": "$20 \\times 12 = 240$ m²",
         "r": "The full rectangle.",
         "m": "M1",
         "rules": [
          [
           "Area of a rectangle",
           "$A = lw$",
           "$20$ by $12$"
          ]
         ],
         "y": "The unit squares fit in $w$ rows of $l$ squares each."
        },
        {
         "w": "corner: $5^2 - \\dfrac14 \\pi (5^2) \\approx 5.365$ m²",
         "r": "A square of side $5$ without its quarter circle.",
         "m": "M1",
         "rules": [
          [
           "Area of a circle",
           "$A = \\pi r^2$, where $r$ is the radius",
           "a quarter of $\\pi \\times 5^2$"
          ]
         ],
         "y": "Cutting a circle into thin slices and fitting them together makes almost a rectangle $r$ high and $\\pi r$ long."
        },
        {
         "w": "$240 - 5.365 - 16$",
         "r": "The pond is $4 \\times 4$.",
         "m": "M1"
        },
        {
         "w": "$218.6$ m²",
         "r": "Round to one decimal place.",
         "m": "A1"
        },
        {
         "k": "Without the cut corner it would be $224$ m², a little more."
        }
       ],
       "ans": "$218.6$ m²"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Find the length of a fence around the outside of the garden.",
       "sol": [
        {
         "p": "Follow the edge: straight parts and one quarter circle."
        },
        {
         "w": "straight parts: $20 + 12 + 15 + 7 = 54$ m",
         "r": "Two sides are $5$ m shorter.",
         "m": "M1"
        },
        {
         "w": "arc: $\\dfrac14 \\times 2\\pi \\times 5 \\approx 7.854$ m",
         "r": "A quarter of a circle.",
         "m": "M1",
         "rules": [
          [
           "Circumference",
           "$C = \\pi d = 2\\pi r$",
           "$r = 5$"
          ]
         ],
         "y": "$\\pi$ is the number of diameters that fit once round any circle."
        },
        {
         "w": "$61.9$ m",
         "r": "Add the two results.",
         "m": "A1"
        },
        {
         "k": "The full rectangle has $64$ m. The round corner is a shortcut, so the fence is shorter."
        }
       ],
       "ans": "$61.9$ m"
      }
     ],
     "marks": 7
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 12,
   "title": "Points in three dimensions",
   "skills": "8.16, 8.17",
   "topic": "Space",
   "uses": [
    1
   ],
   "goal": "Read and plot points $(x, y, z)$, and find distances and midpoints in space.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "u8-p12-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "A cuboid has one corner at the origin. What are the coordinates of the corner $P$?\n\n[[geo auto 280 230 | poly 0,0 6,0 6,3 0,3 | seg 6,0 7.8,1.4 | seg 7.8,1.4 7.8,4.4 | seg 6,3 7.8,4.4 | seg 0,3 1.8,4.4 | seg 1.8,4.4 7.8,4.4 | dash 0,0 1.8,1.4 | dash 1.8,1.4 7.8,1.4 | dash 1.8,1.4 1.8,4.4 | arr 6,0 8,0 | arr 1.8,1.4 4.05,3.15 | arr 0,3 0,5 | tag 8,0 e x | tag 4.05,3.15 ne y | tag 0,5 n z | side 6,0 0,0 6 | side 7.8,1.4 6,0 4 | side 0,3 0,0 3 | dot 7.8,4.4 | tag 7.8,4.4 ne P | tag 0,0 sw O]]",
     "opts": [
      {
       "t": "$(3, 4, 6)$",
       "fb": "The order is $x$, $y$, $z$, and the height is last.",
       "ok": false,
       "y": "Wrote the coordinates in the wrong order."
      },
      {
       "t": "$(6, 0, 3)$",
       "fb": "This is the front corner at the top.",
       "ok": false,
       "y": "Left out the depth."
      },
      {
       "t": "$(6, 4, 0)$",
       "fb": "This is the corner below $P$.",
       "ok": false,
       "y": "Left out the height."
      },
      {
       "t": "$(6, 4, 3)$",
       "fb": "$6$ along $x$, $4$ along $y$, $3$ up.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Start at $O$. Walk along the $x$-axis, then parallel to the $y$-axis, then go up."
      },
      {
       "w": "$x = 6$, $y = 4$",
       "r": "The corner below $P$ is $(6, 4, 0)$."
      },
      {
       "w": "$z = 3$, so $P$ is $(6, 4, 3)$",
       "r": "Go up the height of the cuboid."
      },
      {
       "k": "Every coordinate is one edge of the cuboid, and $P$ is the corner farthest from $O$."
      }
     ],
     "marks": 1
    },
    {
     "id": "u8-p12-m2",
     "type": "mcq",
     "kind": "Definition",
     "stem": "Where is the point $(0, 5, 2)$?",
     "opts": [
      {
       "t": "In the plane of the $y$-axis and the $z$-axis",
       "fb": "Its $x$-coordinate is $0$.",
       "ok": true
      },
      {
       "t": "On the floor, the plane of the $x$-axis and the $y$-axis",
       "fb": "There $z$ would be $0$.",
       "ok": false,
       "y": "Mixed up the coordinates."
      },
      {
       "t": "On the $x$-axis",
       "fb": "On this axis $y$ and $z$ are $0$.",
       "ok": false,
       "y": "Took a zero as the name of the axis."
      },
      {
       "t": "On the $y$-axis",
       "fb": "Then $z$ would also be $0$.",
       "ok": false,
       "y": "Did not use the height."
      }
     ],
     "sol": [
      {
       "p": "A coordinate of $0$ tells you which direction you did not move in."
      },
      {
       "w": "$x = 0$: no step along the $x$-axis",
       "r": "So the point stays in the plane of the other two axes."
      },
      {
       "f": "[[geo auto 240 220 | arr 0,0 4,0 | arr 0,0 3.15,2.45 | arr 0,0 0,4 | dash 2.25,1.75 2.25,3.75 | dash 0,2 2.25,3.75 | dot 2.25,3.75 | tag 2.25,3.75 n (0, 5, 2) | tag 4,0 e x | tag 3.15,2.45 e y | tag 0,4 n z]]",
       "c": "$5$ along $y$, then $2$ up."
      },
      {
       "k": "It is not on any axis, because two of its coordinates are not $0$."
      }
     ],
     "marks": 1
    },
    {
     "id": "u8-p12-m3",
     "type": "mcq",
     "kind": "First step",
     "stem": "$A$ is $(2, -1, 5)$ and $B$ is $(4, 5, 8)$. Which expression is the distance $AB$?",
     "opts": [
      {
       "t": "$2 + 6 + 3$",
       "fb": "This is a walk along the edges, which is longer.",
       "ok": false,
       "y": "Added the changes."
      },
      {
       "t": "$\\sqrt{2^2 + 6^2 + 3^2}$",
       "fb": "The changes are $2$, $6$ and $3$, so $AB = 7$.",
       "ok": true
      },
      {
       "t": "$\\sqrt{6^2 + 4^2 + 13^2}$",
       "fb": "Distances use differences.",
       "ok": false,
       "y": "Added the coordinates."
      },
      {
       "t": "$\\sqrt{2^2 + 4^2 + 3^2}$",
       "fb": "From $-1$ to $5$ is $6$, not $4$.",
       "ok": false,
       "y": "Lost a negative sign."
      }
     ],
     "sol": [
      {
       "p": "Find the change in each of the three coordinates."
      },
      {
       "w": "$4 - 2 = 2$, $5 - (-1) = 6$, $8 - 5 = 3$",
       "r": "Subtract in the same order."
      },
      {
       "w": "$\\sqrt{4 + 36 + 9} = \\sqrt{49} = 7$",
       "r": "Square, add, take the root.",
       "rules": [
        [
         "Distance in three dimensions",
         "$d = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2 + (z_2 - z_1)^2}$",
         "the changes $2$, $6$, $3$"
        ]
       ],
       "y": "It is the Pythagorean theorem used twice: first across the floor, then up."
      },
      {
       "k": "$7$ is more than the largest change, $6$, and less than the sum, $11$."
      }
     ],
     "marks": 1
    },
    {
     "id": "u8-p12-m4",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "$M(3, 4, 1)$ is the midpoint of $AB$, and $A$ is $(1, 6, -2)$. A student says that $B$ is $(2, 5, -0.5)$. What is $B$?",
     "opts": [
      {
       "t": "$(4, 10, -1)$",
       "fb": "These are the sums of the coordinates.",
       "ok": false,
       "y": "Added $A$ and $M$."
      },
      {
       "t": "$(2, 5, -0.5)$",
       "fb": "This is the middle of $A$ and $M$.",
       "ok": false,
       "y": "Used the midpoint formula for the wrong pair."
      },
      {
       "t": "$(-1, 8, -5)$",
       "fb": "This goes from $A$ away from $M$.",
       "ok": false,
       "y": "Went in the opposite direction."
      },
      {
       "t": "$(5, 2, 4)$",
       "fb": "From $A$ to $M$ is $(+2, -2, +3)$. Do the same step again.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "$M$ is in the middle, so $B$ is as far from $M$ as $A$ is."
      },
      {
       "w": "$A$ to $M$: $+2$, $-2$, $+3$",
       "r": "Compare the coordinates one by one."
      },
      {
       "w": "$B(3 + 2, 4 - 2, 1 + 3) = B(5, 2, 4)$",
       "r": "Repeat the step from $M$.",
       "rules": [
        [
         "Midpoint in three dimensions",
         "$M = \\left(\\dfrac{x_1 + x_2}{2}, \\dfrac{y_1 + y_2}{2}, \\dfrac{z_1 + z_2}{2}\\right)$",
         "$M$ is halfway from $A$ to $B$"
        ]
       ],
       "y": "The middle is halfway in each of the three directions."
      },
      {
       "k": "The middle of $1$ and $5$ is $3$, of $6$ and $2$ is $4$, and of $-2$ and $4$ is $1$."
      }
     ],
     "marks": 1
    },
    {
     "id": "u8-p12-f1",
     "type": "frq",
     "level": "Basic",
     "title": "A diagonal in space",
     "stem": "$A$ is $(1, 2, 0)$ and $B$ is $(9, 6, 8)$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the distance $AB$.",
       "sol": [
        {
         "p": "Find the three changes first."
        },
        {
         "w": "$\\sqrt{8^2 + 4^2 + 8^2}$",
         "r": "$9 - 1$, $6 - 2$, $8 - 0$.",
         "m": "M1",
         "rules": [
          [
           "Distance in three dimensions",
           "$d = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2 + (z_2 - z_1)^2}$",
           "$(1, 2, 0)$ and $(9, 6, 8)$"
          ]
         ],
         "y": "It is the Pythagorean theorem used twice: first across the floor, then up."
        },
        {
         "w": "$\\sqrt{144} = 12$",
         "r": "$64 + 16 + 64 = 144$.",
         "m": "A1"
        },
        {
         "k": "The changes $8$, $4$, $8$ are four times $2$, $1$, $2$, and that box has the diagonal $\\sqrt{9} = 3$."
        }
       ],
       "ans": "$12$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the midpoint of $AB$.",
       "sol": [
        {
         "p": "Take the mean in each direction."
        },
        {
         "w": "$\\left(\\dfrac{1 + 9}{2}, \\dfrac{2 + 6}{2}, \\dfrac{0 + 8}{2}\\right)$",
         "r": "Add and halve three times.",
         "m": "M1",
         "rules": [
          [
           "Midpoint in three dimensions",
           "$M = \\left(\\dfrac{x_1 + x_2}{2}, \\dfrac{y_1 + y_2}{2}, \\dfrac{z_1 + z_2}{2}\\right)$",
           "$(1, 2, 0)$ and $(9, 6, 8)$"
          ]
         ],
         "y": "The middle is halfway in each of the three directions."
        },
        {
         "w": "$(5, 4, 4)$",
         "r": "Work out each one.",
         "m": "A1"
        },
        {
         "k": "From $A$ to $(5, 4, 4)$ is $\\sqrt{16 + 4 + 16} = 6$, half of $12$."
        }
       ],
       "ans": "$(5, 4, 4)$"
      }
     ],
     "marks": 4
    },
    {
     "id": "u8-p12-f2",
     "type": "frq",
     "level": "On-level",
     "title": "A cuboid room",
     "stem": "A room is a cuboid. The units are meters. $O$ is the origin and the opposite corner of the room is $G(6, 5, 3)$.\n\n[[geo auto 300 230 | poly 0,0 6,0 6,3 0,3 | seg 6,0 8.25,1.75 | seg 8.25,1.75 8.25,4.75 | seg 6,3 8.25,4.75 | seg 0,3 2.25,4.75 | seg 2.25,4.75 8.25,4.75 | dash 0,0 2.25,1.75 | dash 2.25,1.75 8.25,1.75 | dash 2.25,1.75 2.25,4.75 | side 6,0 0,0 x | side 8.25,1.75 6,0 y | side 0,3 0,0 z | dot 0,0 | dot 8.25,4.75 | dot 4.125,3.875 | tag 0,0 sw O | tag 8.25,4.75 ne G | tag 4.125,3.875 n lamp]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "A lamp is at the center of the ceiling. Write its coordinates.",
       "sol": [
        {
         "p": "The ceiling is the plane $z = 3$. Find the middle of the other two directions."
        },
        {
         "w": "$x = 6 \\div 2 = 3$ and $y = 5 \\div 2 = 2.5$",
         "r": "Halfway along the room and across it.",
         "m": "M1",
         "rules": [
          [
           "Midpoint in three dimensions",
           "$M = \\left(\\dfrac{x_1 + x_2}{2}, \\dfrac{y_1 + y_2}{2}, \\dfrac{z_1 + z_2}{2}\\right)$",
           "the corners $(0, 0, 3)$ and $(6, 5, 3)$"
          ]
         ],
         "y": "The middle is halfway in each of the three directions."
        },
        {
         "w": "$(3, 2.5, 3)$",
         "r": "The height does not change.",
         "m": "A1"
        },
        {
         "k": "The two corners $(6, 0, 3)$ and $(0, 5, 3)$ have the same middle."
        }
       ],
       "ans": "$(3, 2.5, 3)$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the distance from $O$ to the lamp.",
       "sol": [
        {
         "p": "$O$ is the origin, so the changes are the coordinates of the lamp."
        },
        {
         "w": "$\\sqrt{3^2 + 2.5^2 + 3^2} = \\sqrt{24.25}$",
         "r": "Square each change and add.",
         "m": "M1",
         "rules": [
          [
           "Distance in three dimensions",
           "$d = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2 + (z_2 - z_1)^2}$",
           "$(0, 0, 0)$ and $(3, 2.5, 3)$"
          ]
         ],
         "y": "It is the Pythagorean theorem used twice: first across the floor, then up."
        },
        {
         "w": "$4.92$ m",
         "r": "Take the square root.",
         "m": "A1"
        },
        {
         "k": "Across the floor it is $\\sqrt{15.25} \\approx 3.91$, and then $3$ up: $\\sqrt{15.25 + 9}$ is the same."
        }
       ],
       "ans": "$4.92$ m"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Can a straight pole of length $8.5$ m fit in the room? Give a reason.",
       "sol": [
        {
         "p": "The longest line in a cuboid goes from one corner to the opposite one."
        },
        {
         "w": "$OG = \\sqrt{6^2 + 5^2 + 3^2} = \\sqrt{70} \\approx 8.37$ m",
         "r": "From $O$ to $G$.",
         "m": "M1",
         "rules": [
          [
           "Distance in three dimensions",
           "$d = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2 + (z_2 - z_1)^2}$",
           "$(0, 0, 0)$ and $(6, 5, 3)$"
          ]
         ],
         "y": "It is the Pythagorean theorem used twice: first across the floor, then up."
        },
        {
         "w": "No, because $8.37 < 8.5$",
         "r": "The longest line is too short.",
         "m": "A1"
        },
        {
         "k": "$8.5^2 = 72.25$, which is more than $70$."
        }
       ],
       "ans": "No"
      }
     ],
     "marks": 6
    },
    {
     "id": "u8-p12-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "A triangle in space",
     "stem": "$A(1, 0, 2)$, $B(3, 2, 3)$ and $C(1, 3, 1)$ are three points in space.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find the squares of the three sides of the triangle $ABC$.",
       "sol": [
        {
         "p": "Leave out the square roots. The squares are enough for the next part."
        },
        {
         "w": "$AB^2 = 2^2 + 2^2 + 1^2 = 9$",
         "r": "From $A$ to $B$.",
         "m": "A1",
         "rules": [
          [
           "Distance in three dimensions",
           "$d = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2 + (z_2 - z_1)^2}$",
           "$A$ and $B$, squared"
          ]
         ],
         "y": "It is the Pythagorean theorem used twice: first across the floor, then up."
        },
        {
         "w": "$BC^2 = (-2)^2 + 1^2 + (-2)^2 = 9$",
         "r": "From $B$ to $C$.",
         "m": "A1"
        },
        {
         "w": "$AC^2 = 0^2 + 3^2 + (-1)^2 = 10$",
         "r": "From $A$ to $C$.",
         "m": "A1"
        },
        {
         "k": "The steps from $A$ to $B$ and from $B$ to $C$ add to the step from $A$ to $C$: $2 - 2 = 0$, $2 + 1 = 3$, $1 - 2 = -1$."
        }
       ],
       "ans": "$9$, $9$ and $10$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Describe the triangle by its sides and by its angles.",
       "sol": [
        {
         "p": "Compare the squares. The largest is opposite the largest angle."
        },
        {
         "w": "$AB = BC$, so it is isosceles",
         "r": "Both are $3$.",
         "m": "A1"
        },
        {
         "w": "$10 < 9 + 9$, so it is acute",
         "r": "The largest angle is less than $90^\\circ$.",
         "m": "A1",
         "rules": [
          [
           "Acute and obtuse test",
           "with longest side $c$: $c^2 < a^2 + b^2$ is acute and $c^2 > a^2 + b^2$ is obtuse",
           "$c^2 = 10$, $a^2 + b^2 = 18$"
          ]
         ],
         "y": "Opening the angle facing $c$ past $90^\\circ$ pushes its ends apart, so $c$ grows longer than in the right triangle. Closing it makes $c$ shorter."
        },
        {
         "k": "The sides $3$, $3$ and $3.16$ are almost equal, so all the angles are near $60^\\circ$."
        }
       ],
       "ans": "Isosceles and acute"
      },
      {
       "label": "c",
       "marks": 3,
       "text": "Find the area of the triangle.",
       "sol": [
        {
         "p": "Use $AC$ as the base. The height goes from $B$ to the midpoint of $AC$."
        },
        {
         "f": "[[geo auto 220 180 | poly 0,0 3.162,0 1.581,2.55 | dash 1.581,0 1.581,2.55 | rt 1.581,0 3.162,0 1.581,2.55 | side 3.162,0 0,0 √10 | side 3.162,0 1.581,2.55 3 | side 1.581,2.55 0,0 3 | tag 0,0 sw A | tag 3.162,0 se C | tag 1.581,2.55 n B]]",
         "c": "Draw the triangle flat."
        },
        {
         "w": "half of the base: $\\dfrac{\\sqrt{10}}{2}$, with the square $2.5$",
         "r": "The triangle is isosceles.",
         "m": "M1",
         "rules": [
          [
           "Isosceles triangle altitude",
           "the altitude to the base bisects the base and the top angle",
           "the height bisects $AC$"
          ]
         ],
         "y": "The altitude makes two right triangles with equal hypotenuses and a shared leg, so the two halves are congruent."
        },
        {
         "w": "height: $\\sqrt{9 - 2.5} = \\sqrt{6.5}$",
         "r": "A leg of a right triangle.",
         "m": "M1",
         "rules": [
          [
           "Pythagorean theorem",
           "$a^2 + b^2 = c^2$, where $c$ is the hypotenuse",
           "hypotenuse $3$"
          ]
         ],
         "y": "The squares built on the two legs have together the same area as the square on the hypotenuse: $9 + 16 = 25$."
        },
        {
         "w": "$\\dfrac12 \\times \\sqrt{10} \\times \\sqrt{6.5} \\approx 4.03$",
         "r": "Half of base times height.",
         "m": "A1",
         "rules": [
          [
           "Area of a triangle",
           "$A = \\dfrac12 bh$",
           "base $\\sqrt{10}$, height $\\sqrt{6.5}$"
          ]
         ],
         "y": "A triangle is half of a rectangle with the same base and height."
        },
        {
         "k": "An equilateral triangle with side $3$ has the area $3.90$, a little less."
        }
       ],
       "ans": "$4.03$ square units"
      }
     ],
     "marks": 8
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 13,
   "title": "Solids: surface area and volume",
   "skills": "8.18, 8.21",
   "topic": "Space",
   "uses": [
    11
   ],
   "goal": "Name solids, and find surface areas and volumes, also when solids are joined.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "u8-p13-m1",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "The radius of a cylinder is doubled and the height stays the same. The volume is multiplied by\n\n[[solid cyl 2 4 | r r | h h | cyl 4 4 | r 2r | h h]]",
     "opts": [
      {
       "t": "$4$",
       "fb": "The radius is squared, so $2^2 = 4$.",
       "ok": true
      },
      {
       "t": "$8$",
       "fb": "Only two lengths change.",
       "ok": false,
       "y": "Added a third doubling, for a height that did not change."
      },
      {
       "t": "$2$",
       "fb": "The radius appears squared.",
       "ok": false,
       "y": "Forgot that the radius is squared."
      },
      {
       "t": "$1$",
       "fb": "A wider cylinder holds more.",
       "ok": false,
       "y": "Expected no change because the height is the same."
      }
     ],
     "sol": [
      {
       "p": "Only the radius changes, and the radius is squared in the volume."
      },
      {
       "w": "$\\pi (2r)^2 h = 4 \\pi r^2 h$",
       "r": "Replace $r$ with $2r$.",
       "rules": [
        [
         "Cylinder volume",
         "$V = \\pi r^2 h$",
         "the new radius is $2r$"
        ]
       ],
       "y": "A cylinder is a stack of identical circles: the base area $\\pi r^2$, repeated up through the height $h$."
      },
      {
       "k": "With $r = 1$ and $h = 1$ the volume goes from $\\pi$ to $4\\pi$."
      }
     ],
     "marks": 1
    },
    {
     "id": "u8-p13-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Two similar solids have a length ratio of $2 : 3$. The ratio of their volumes is\n\n[[solid cone 1.6 4 | h 2 | cone 2.4 6 | h 3]]",
     "opts": [
      {
       "t": "$8 : 27$",
       "fb": "Cube the length ratio.",
       "ok": true
      },
      {
       "t": "$6 : 9$",
       "fb": "Cube each number, do not triple it.",
       "ok": false,
       "y": "Multiplied each number by $3$ in place of cubing."
      },
      {
       "t": "$2 : 3$",
       "fb": "That is the ratio of lengths.",
       "ok": false,
       "y": "Treated volume as changing in step with length."
      },
      {
       "t": "$4 : 9$",
       "fb": "That is the ratio of surface areas.",
       "ok": false,
       "y": "Squared the ratio, which is for areas."
      }
     ],
     "sol": [
      {
       "p": "Volume is built from three lengths, so the length ratio is used three times."
      },
      {
       "w": "$2^3 : 3^3 = 8 : 27$",
       "r": "Cube the ratio.",
       "rules": [
        [
         "Volumes of similar solids",
         "$V_2 = V_1 \\times k^3$",
         "the scale factor is $\\dfrac32$"
        ]
       ],
       "y": "A volume is scaled by $k$ in three directions, so it is multiplied by $k \\times k \\times k$."
      },
      {
       "k": "Going from $8$ to $27$ multiplies by $3.375$, which is $1.5^3$."
      }
     ],
     "marks": 1
    },
    {
     "id": "u8-p13-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A pipe is $20$ cm long, with outer radius $5$ cm and inner radius $4$ cm. The volume of the material is\n\n[[solid pipe 5 4 20 | R 5 cm | r 4 cm | h 20 cm]]",
     "opts": [
      {
       "t": "$20\\pi$ cm³",
       "fb": "Square each radius before subtracting.",
       "ok": false,
       "y": "Subtracted the radii first and then squared."
      },
      {
       "t": "$500\\pi$ cm³",
       "fb": "That includes the empty middle.",
       "ok": false,
       "y": "Found the whole cylinder and left the hole in."
      },
      {
       "t": "$320\\pi$ cm³",
       "fb": "That is the hole.",
       "ok": false,
       "y": "Found the space inside, not the material."
      },
      {
       "t": "$180\\pi$ cm³",
       "fb": "$500\\pi - 320\\pi = 180\\pi$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "The material is the large cylinder with the small cylinder taken out."
      },
      {
       "w": "$\\pi (5)^2 (20) = 500\\pi$",
       "r": "Find the volume of the outer cylinder.",
       "rules": [
        [
         "Cylinder volume",
         "$V = \\pi r^2 h$",
         "$r = 5$, $h = 20$"
        ]
       ],
       "y": "A cylinder is a stack of identical circles: the base area $\\pi r^2$, repeated up through the height $h$."
      },
      {
       "w": "$\\pi (4)^2 (20) = 320\\pi$",
       "r": "Find the volume of the hole.",
       "rules": [
        [
         "Cylinder volume",
         "$V = \\pi r^2 h$",
         "$r = 4$, $h = 20$"
        ]
       ],
       "y": "A cylinder is a stack of identical circles: the base area $\\pi r^2$, repeated up through the height $h$."
      },
      {
       "w": "$500\\pi - 320\\pi = 180\\pi$ cm³",
       "r": "Take the hole away.",
       "rules": [
        [
         "Composite solid",
         "volume of the whole $=$ sum of its parts, with any hole taken away",
         "a cylinder with a hole"
        ]
       ],
       "y": "Parts that do not overlap fill the space once each."
      },
      {
       "k": "The ring at the end has area $25\\pi - 16\\pi = 9\\pi$, and $9\\pi \\times 20 = 180\\pi$."
      }
     ],
     "marks": 1
    },
    {
     "id": "u8-p13-m4",
     "type": "mcq",
     "kind": "First step",
     "stem": "A cone has a radius of $6$ cm and a height of $8$ cm. You want its surface area. What do you find first?\n\n[[solid cone 6 8 | r 6 cm | h 8 cm]]",
     "opts": [
      {
       "t": "One third of the base area",
       "fb": "The factor $\\dfrac13$ belongs to the volume.",
       "ok": false,
       "y": "Mixed up two formulas."
      },
      {
       "t": "The slant height, $10$ cm",
       "fb": "The curved surface needs the slant height.",
       "ok": true
      },
      {
       "t": "The volume, $96\\pi$ cm³",
       "fb": "The volume does not give the surface area.",
       "ok": false,
       "y": "Mixed up area and volume."
      },
      {
       "t": "The area $\\pi \\times 6 \\times 8$",
       "fb": "The height inside the cone is not on its surface.",
       "ok": false,
       "y": "Used $h$ in place of the slant height."
      }
     ],
     "sol": [
      {
       "p": "The curved surface goes down the side of the cone, so it needs the length of that side."
      },
      {
       "w": "slant height $= \\sqrt{6^2 + 8^2} = 10$",
       "r": "The radius, the height and the side make a right triangle.",
       "rules": [
        [
         "Pythagorean theorem",
         "$a^2 + b^2 = c^2$, where $c$ is the hypotenuse",
         "legs $6$ and $8$"
        ]
       ],
       "y": "The squares built on the two legs have together the same area as the square on the hypotenuse: $9 + 16 = 25$."
      },
      {
       "w": "area $= \\pi(6^2) + \\pi(6)(10) = 96\\pi$ cm²",
       "r": "Base circle plus the curved surface.",
       "rules": [
        [
         "Cone surface area",
         "$S = \\pi r^2 + \\pi r l$, where $l$ is the slant height",
         "$r = 6$, $l = 10$"
        ]
       ],
       "y": "The curved part opens into a sector with radius $l$ and arc $2\\pi r$, and its area is $\\pi r l$."
      },
      {
       "k": "The slant height has to be longer than the height, and $10 > 8$."
      }
     ],
     "marks": 1
    },
    {
     "id": "u8-p13-f1",
     "type": "frq",
     "level": "Basic",
     "title": "A trophy base",
     "stem": "A trophy base is a box $8$ cm by $8$ cm by $3$ cm with a square pyramid on top. The pyramid has base side $8$ cm and height $6$ cm.\n\n[[solid box 8 8 3 | w 8 cm | d 8 cm | h 3 cm | pyr 8 6 | h 6 cm]]",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find the total volume.",
       "sol": [
        {
         "p": "The solid is two shapes stacked, so find each volume and add."
        },
        {
         "w": "$8 \\times 8 \\times 3 = 192$",
         "r": "Find the volume of the box.",
         "m": "M1",
         "rules": [
          [
           "Box volume",
           "$V = \\text{length} \\times \\text{width} \\times \\text{height}$",
           "$8$, $8$ and $3$"
          ]
         ],
         "y": "One layer of unit cubes covers the base, and the height counts the layers."
        },
        {
         "w": "$\\dfrac13 (64)(6) = 128$",
         "r": "Find the volume of the pyramid.",
         "m": "M1",
         "rules": [
          [
           "Pyramid volume",
           "$V = \\dfrac13 \\times \\text{base area} \\times h$",
           "base area $64$, height $6$"
          ]
         ],
         "y": "Like a cone, a pyramid narrows to a point and holds a third of the prism with the same base and height."
        },
        {
         "w": "$192 + 128 = 320$ cm³",
         "r": "Add the two parts.",
         "m": "A1",
         "rules": [
          [
           "Composite solid",
           "volume of the whole $=$ sum of its parts, with any hole taken away",
           "a box and a pyramid"
          ]
         ],
         "y": "Parts that do not overlap fill the space once each."
        },
        {
         "k": "A box $9$ cm tall would hold $576$ cm³, and the pointed solid holds less."
        }
       ],
       "ans": "$320$ cm³"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "What fraction of the total volume is the pyramid?",
       "sol": [
        {
         "p": "A fraction of the total is the part divided by the whole."
        },
        {
         "w": "$\\dfrac{128}{320}$",
         "r": "Divide the pyramid volume by the total.",
         "m": "M1"
        },
        {
         "w": "$\\dfrac25$",
         "r": "Divide top and bottom by $64$.",
         "m": "A1"
        },
        {
         "k": "$\\dfrac25$ of $320$ is $128$."
        }
       ],
       "ans": "$\\dfrac25$"
      }
     ],
     "marks": 5
    },
    {
     "id": "u8-p13-f2",
     "type": "frq",
     "level": "On-level",
     "title": "A toy top",
     "stem": "A wooden toy is a cone with a hemisphere on it. Both have a radius of $5$ cm, and the cone is $12$ cm high.\n\n[[solid cone 5 12 | tip down | r 5 cm | h 12 cm | hemi 5 | r 5 cm]]",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find the volume of the toy.",
       "sol": [
        {
         "p": "Add the volume of the cone and the volume of the hemisphere."
        },
        {
         "w": "cone: $\\dfrac13 \\pi (5^2)(12) = 100\\pi$",
         "r": "One third of the cylinder.",
         "m": "M1",
         "rules": [
          [
           "Cone volume",
           "$V = \\dfrac13 \\pi r^2 h$",
           "$r = 5$, $h = 12$"
          ]
         ],
         "y": "Three full cones of water exactly fill the cylinder with the same base and height."
        },
        {
         "w": "hemisphere: $\\dfrac23 \\pi (5^3) = \\dfrac{250}{3}\\pi$",
         "r": "Half of a sphere.",
         "m": "M1",
         "rules": [
          [
           "Hemisphere volume",
           "$V = \\dfrac23 \\pi r^3$",
           "$r = 5$"
          ]
         ],
         "y": "A half sphere is half of $\\dfrac43 \\pi r^3$."
        },
        {
         "w": "$576.0$ cm³",
         "r": "$183.33\\pi$, to one decimal place.",
         "m": "A1"
        },
        {
         "k": "A cylinder with radius $5$ and height $17$ has about $1335$ cm³. The toy has a little less than half of it."
        }
       ],
       "ans": "$576.0$ cm³"
      },
      {
       "label": "b",
       "marks": 4,
       "text": "The outside is painted. Find the painted area.",
       "sol": [
        {
         "p": "The circle where the solids meet is hidden. Paint only the curved parts."
        },
        {
         "w": "slant height: $\\sqrt{5^2 + 12^2} = 13$ cm",
         "r": "From the radius and the height.",
         "m": "M1",
         "rules": [
          [
           "Pythagorean theorem",
           "$a^2 + b^2 = c^2$, where $c$ is the hypotenuse",
           "legs $5$ and $12$"
          ]
         ],
         "y": "The squares built on the two legs have together the same area as the square on the hypotenuse: $9 + 16 = 25$."
        },
        {
         "w": "cone: $\\pi(5)(13) = 65\\pi$",
         "r": "The curved surface only.",
         "m": "M1",
         "rules": [
          [
           "Cone surface area",
           "$S = \\pi r^2 + \\pi r l$, where $l$ is the slant height",
           "without the base circle"
          ]
         ],
         "y": "The curved part opens into a sector with radius $l$ and arc $2\\pi r$, and its area is $\\pi r l$."
        },
        {
         "w": "hemisphere: $2\\pi(5^2) = 50\\pi$",
         "r": "Half of $4\\pi r^2$.",
         "m": "M1",
         "rules": [
          [
           "Sphere surface area",
           "$S = 4\\pi r^2$",
           "$r = 5$, one half"
          ]
         ],
         "y": "It is the same as the area of four circles with the radius of the sphere."
        },
        {
         "w": "$115\\pi \\approx 361.3$ cm²",
         "r": "Add the two parts.",
         "m": "A1"
        },
        {
         "k": "With the hidden circle counted once, the answer would be $140\\pi$. This is too large, because nobody can paint that circle."
        }
       ],
       "ans": "$361.3$ cm²"
      }
     ],
     "marks": 7
    },
    {
     "id": "u8-p13-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "From area to volume",
     "stem": "Two similar boxes have surface areas $90$ cm² and $250$ cm².\n\n[[solid box 4.5 3 3 | cap area 90 cm² | box 7.5 5 5 | cap area 250 cm²]]",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "The smaller box has volume $54$ cm³. Find the volume of the larger.",
       "sol": [
        {
         "p": "You cannot go straight from area to volume. Go through length, because both are built from it.",
         "chain": [
          "Area = $\\times\\, k^2$",
          "square root",
          "Length = $\\times\\, k$",
          "cube",
          "Volume = $\\times\\, k^3$"
         ]
        },
        {
         "f": "[[solid box 4.5 3 3 | cap V₁ = 54 cm³ | box 7.5 5 5 | cap V₂ = ? (lengths × k)]]",
         "c": "Let $V_1$ and $V_2$ be the small and large volumes. Let $k$ be the number that turns a small length into the matching large one."
        },
        {
         "w": "$k^2 = \\dfrac{250}{90} = \\dfrac{25}{9}$",
         "r": "Use the two areas to find $k^2$, where $k$ is the length scale factor from small to large.",
         "m": "",
         "rules": [
          [
           "Areas of similar solids",
           "$\\dfrac{A_2}{A_1} = k^2$",
           "$A_1 = 90$, $A_2 = 250$"
          ]
         ],
         "y": "An area is a length times a length. Each length is multiplied by $k$, so the area is multiplied by $k \\times k = k^2$."
        },
        {
         "w": "$k = \\sqrt{\\dfrac{25}{9}} = \\dfrac53$",
         "r": "Take the square root to get back to length. A scale factor is positive.",
         "m": "M1"
        },
        {
         "w": "$V_2 = 54 \\times \\left(\\dfrac53\\right)^3$",
         "r": "Multiply the small volume by $k^3$.",
         "m": "M1",
         "rules": [
          [
           "Volumes of similar solids",
           "$V_2 = V_1 \\times k^3$",
           "$V_1 = 54$, $k = 5/3$"
          ]
         ],
         "y": "A volume is a length times a length times a length, so it is multiplied by $k \\times k \\times k = k^3$."
        },
        {
         "w": "$V_2 = 54 \\times \\dfrac{125}{27} = 250$ cm³",
         "r": "Cube the fraction, then multiply.",
         "m": "A1"
        },
        {
         "k": "Work back from the volumes: $\\sqrt[3]{\\tfrac{250}{54}} = \\sqrt[3]{\\tfrac{125}{27}} = \\tfrac53$, the same $k$ as the areas gave."
        },
        {
         "n": "$54 \\times \\tfrac{25}{9} = 150$ is the usual wrong answer. It scales a volume by the area factor."
        }
       ],
       "ans": "$250$ cm³"
      }
     ],
     "marks": 3
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 14,
   "title": "Angles in three dimensions",
   "skills": "8.19, 8.20",
   "topic": "Space",
   "uses": [
    12,
    "u7.2"
   ],
   "goal": "Find the right triangle inside a solid, and use it to find angles between lines and planes.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "u8-p14-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "The angle between a line and a plane is the angle between the line and",
     "opts": [
      {
       "t": "any line in the plane",
       "fb": "Different lines give different angles.",
       "ok": false,
       "y": "Different lines in the plane give different angles, so this is not one answer."
      },
      {
       "t": "the longest edge",
       "fb": "It depends on the line.",
       "ok": false,
       "y": "An edge belongs to one particular solid, not to the definition."
      },
      {
       "t": "the normal to the plane",
       "fb": "That is the complement.",
       "ok": false,
       "y": "The normal stands at $90^\\circ$ to the plane, so that angle is what is left of $90^\\circ$."
      },
      {
       "t": "its projection on the plane",
       "fb": "The shadow straight below it.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Many angles can be drawn from a line to lines in a plane. The definition picks the one directly underneath."
      },
      {
       "f": "[[geo auto 280 190 | plain 0,0 9,0 12,3 3,3 | seg 3,1.5 9,6 | dash 9,6 9,1.5 | dash 3,1.5 9,1.5 | rt 9,1.5 9,6 3,1.5 | ang 3,1.5 9,1.5 9,6 θ | tag 6,6 w line | tag 6,1.5 s projection | dot 3,1.5]]",
       "c": ""
      },
      {
       "w": "Drop a perpendicular to the plane",
       "r": "Join its foot to the point where the line meets the plane. That is the projection."
      },
      {
       "k": "A line lying flat in the plane is its own projection, so its angle is $0^\\circ$, as it should be."
      }
     ],
     "marks": 1
    },
    {
     "id": "u8-p14-m2",
     "type": "mcq",
     "kind": "First step",
     "stem": "In a cuboid $a \\times b \\times c$, what is the diagonal of the base?\n\n[[solid box 7 4 4 | w a | d b | h c | bd ?]]",
     "opts": [
      {
       "t": "$\\sqrt{a^2 + b^2 + c^2}$",
       "fb": "That is the space diagonal.",
       "ok": false,
       "y": "That is the space diagonal, which climbs through the box to the far corner."
      },
      {
       "t": "$a + b$",
       "fb": "That is a walk along edges.",
       "ok": false,
       "y": "Adding the edges is the walk round the corner, which is longer than the diagonal."
      },
      {
       "t": "$\\sqrt{a^2 + b^2}$",
       "fb": "Pythagoras in the base rectangle.",
       "ok": true
      },
      {
       "t": "$\\sqrt{a^2 + c^2}$",
       "fb": "That uses the height, not the base width.",
       "ok": false,
       "y": "Used the height $c$, which is not part of the base."
      }
     ],
     "sol": [
      {
       "p": "The base is a rectangle, so its diagonal is the hypotenuse of a right triangle made by two base edges."
      },
      {
       "f": "[[geo auto 220 170 | poly 0,0 7,0 7,4 | rt 7,0 0,0 7,4 | side 7,0 0,0 a | side 7,4 7,0 b | side 0,0 7,4 ?]]",
       "c": "The base is flat, so the diagonal is the hypotenuse of this triangle."
      },
      {
       "w": "$\\text{diagonal} = \\sqrt{a^2 + b^2}$",
       "r": "Use the two edges of the base.",
       "rules": [
        [
         "Pythagorean theorem",
         "$a^2 + b^2 = c^2$, where $c$ is the hypotenuse",
         "the legs are $a$ and $b$"
        ]
       ],
       "y": "The squares built on the two legs have together the same area as the square on the hypotenuse: $9 + 16 = 25$."
      },
      {
       "k": "For a $3$ by $4$ base this gives $5$, and the height plays no part."
      }
     ],
     "marks": 1
    },
    {
     "id": "u8-p14-m3",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "The space diagonal of a cube of side $s$ makes what angle with the base?",
     "hint": "sketch",
     "opts": [
      {
       "t": "$54.7^\\circ$",
       "fb": "That is the angle with a vertical edge.",
       "ok": false,
       "y": "$54.7^\\circ$ is the angle with the upright edge, which is $90^\\circ - 35.3^\\circ$."
      },
      {
       "t": "$45^\\circ$",
       "fb": "That is for a face diagonal.",
       "ok": false,
       "y": "$45^\\circ$ is the angle of a face diagonal with the base, where both legs are $s$."
      },
      {
       "t": "$60^\\circ$",
       "fb": "It depends on the diagonal of the base.",
       "ok": false,
       "y": "The base diagonal is $s\\sqrt2$, not $s$, so this is not a $30$-$60$-$90$ triangle."
      },
      {
       "t": "$35.3^\\circ$",
       "fb": "$\\tan^{-1}\\left(\\tfrac{1}{\\sqrt2}\\right)$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "The space diagonal, the base diagonal and an upright edge make a right triangle. Write its sides using $s$."
      },
      {
       "f": "[[geo auto | poly 0,0 5.657,0 5.657,4 | rt 5.657,0 0,0 5.657,4 | side 5.657,0 0,0 s√2 | side 5.657,4 5.657,0 s | side 0,0 5.657,4 s√3 | ang 0,0 5.657,4 5.657,0 35.3°]]",
       "c": "The triangle through the space diagonal, with tan θ = 1/√2."
      },
      {
       "w": "$\\tan\\theta = \\dfrac{s}{s\\sqrt2} = \\dfrac{1}{\\sqrt2}$",
       "r": "Divide the upright edge by the base diagonal. The $s$ cancels.",
       "rules": [
        [
         "Tangent ratio",
         "$\\tan\\theta = \\dfrac{\\text{opposite}}{\\text{adjacent}}$",
         "opposite $s$, adjacent $s\\sqrt2$"
        ]
       ],
       "y": "Tangent measures the steepness of a line at angle $\\theta$: rise over run. Every right triangle with that angle has the same steepness."
      },
      {
       "w": "$\\theta = \\tan^{-1}\\left(\\dfrac{1}{\\sqrt2}\\right) \\approx 35.3^\\circ$",
       "r": "Undo the tangent.",
       "rules": [
        [
         "Inverse trigonometric ratio",
         "if $\\sin\\theta = k$, then $\\theta = \\sin^{-1}k$, and the same for $\\cos$ and $\\tan$",
         ""
        ]
       ],
       "y": "The inverse runs the ratio backwards: it takes the ratio of the sides and gives the acute angle that has it."
      },
      {
       "k": "The base diagonal is longer than the height, so the angle must be less than $45^\\circ$."
      }
     ],
     "marks": 1
    },
    {
     "id": "u8-p14-m4",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A square pyramid has a base side of $8$ cm and a height of $3$ cm. A student wants the angle between a slant edge and the base, and writes $\\tan\\theta = \\dfrac34$. What is the mistake?\n\n[[solid pyr 8 3 | w 8 cm | h 3 cm]]",
     "opts": [
      {
       "t": "The height has to be the slant height",
       "fb": "The height is the correct opposite side.",
       "ok": false,
       "y": "Changed the correct length."
      },
      {
       "t": "$4$ goes to the middle of a side, not to a corner",
       "fb": "The student found the angle of a face. An edge needs half of the diagonal, $4\\sqrt2$.",
       "ok": true
      },
      {
       "t": "The ratio has to be $\\sin\\theta$",
       "fb": "Both lengths are legs, so tangent is right.",
       "ok": false,
       "y": "Changed the correct ratio."
      },
      {
       "t": "$4$ has to be $8$",
       "fb": "The center is in the middle of the base, not at its edge.",
       "ok": false,
       "y": "Used the whole side."
      }
     ],
     "sol": [
      {
       "p": "Draw the shadow of the slant edge on the base. How long is it?"
      },
      {
       "w": "The shadow goes from the center to a corner",
       "r": "It is half of the diagonal of the square.",
       "rules": [
        [
         "Angle between a line and a plane",
         "the angle between the line and its projection (its shadow straight below) on the plane",
         "the line is the slant edge"
        ]
       ],
       "y": "Of all the angles between the line and lines of the plane, this one is the smallest."
      },
      {
       "w": "$\\dfrac12\\sqrt{8^2 + 8^2} = 4\\sqrt2 \\approx 5.66$",
       "r": "Longer than $4$.",
       "rules": [
        [
         "Pythagorean theorem",
         "$a^2 + b^2 = c^2$, where $c$ is the hypotenuse",
         "legs $8$ and $8$, then halve"
        ]
       ],
       "y": "The squares built on the two legs have together the same area as the square on the hypotenuse: $9 + 16 = 25$."
      },
      {
       "w": "$\\tan\\theta = \\dfrac{3}{4\\sqrt2}$, so $\\theta \\approx 27.9^\\circ$",
       "r": "Opposite over adjacent.",
       "rules": [
        [
         "Tangent ratio",
         "$\\tan\\theta = \\dfrac{\\text{opposite}}{\\text{adjacent}}$",
         "opposite $3$, adjacent $4\\sqrt2$"
        ]
       ],
       "y": "Tangent measures the steepness of a line at angle $\\theta$: rise over run. Every right triangle with that angle has the same steepness."
      },
      {
       "k": "The angle of a face is $36.9^\\circ$. A slant edge is less steep than a face, and $27.9^\\circ$ fits."
      }
     ],
     "marks": 1
    },
    {
     "id": "u8-p14-f1",
     "type": "frq",
     "level": "Basic",
     "title": "A box",
     "stem": "A cuboid has base $8$ cm by $6$ cm and height $5$ cm.\n\n[[solid box 8 6 5 | w 8 cm | d 6 cm | h 5 cm]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the diagonal of the base.",
       "sol": [
        {
         "p": "The base is a rectangle, so its diagonal is the hypotenuse of a right triangle with legs $8$ and $6$."
        },
        {
         "w": "$\\sqrt{8^2 + 6^2}$",
         "r": "Set up the diagonal of the base.",
         "m": "M1",
         "rules": [
          [
           "Pythagorean theorem",
           "$a^2 + b^2 = c^2$, where $c$ is the hypotenuse",
           "the legs are $8$ and $6$"
          ]
         ],
         "y": "The squares built on the two legs have together the same area as the square on the hypotenuse: $9 + 16 = 25$."
        },
        {
         "w": "$10$ cm",
         "r": "Take the square root of $100$.",
         "m": "A1"
        },
        {
         "k": "This is the $3$, $4$, $5$ triangle doubled."
        }
       ],
       "ans": "$10$ cm"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Find the angle between the space diagonal and the base.",
       "sol": [
        {
         "p": "The shadow of the space diagonal on the base is the base diagonal from part (a). The height stands square to it."
        },
        {
         "f": "[[solid box 8 6 5 | w 8 cm | d 6 cm | h 5 cm | bd 10 cm | sd ?]]",
         "c": ""
        },
        {
         "f": "[[geo auto | poly 0,0 10,0 10,5 | rt 10,0 0,0 10,5 | side 10,0 0,0 10 cm | side 10,5 10,0 5 cm | ang 0,0 10,5 10,0 θ]]",
         "c": "Let $\\theta$ be the angle between the space diagonal and the base."
        },
        {
         "w": "$\\tan\\theta = \\dfrac{5}{10}$",
         "r": "Divide the height by the base diagonal.",
         "m": "M1",
         "rules": [
          [
           "Tangent ratio",
           "$\\tan\\theta = \\dfrac{\\text{opposite}}{\\text{adjacent}}$",
           "opposite $5$, adjacent $10$"
          ]
         ],
         "y": "Tangent measures the steepness of a line at angle $\\theta$: rise over run. Every right triangle with that angle has the same steepness."
        },
        {
         "w": "$\\theta = \\tan^{-1}(0.5)$",
         "r": "Undo the tangent.",
         "m": "M1",
         "rules": [
          [
           "Inverse trigonometric ratio",
           "if $\\sin\\theta = k$, then $\\theta = \\sin^{-1}k$, and the same for $\\cos$ and $\\tan$",
           ""
          ]
         ],
         "y": "The inverse runs the ratio backwards: it takes the ratio of the sides and gives the acute angle that has it."
        },
        {
         "w": "$\\theta = 26.6^\\circ$",
         "r": "Give one decimal place.",
         "m": "A1"
        },
        {
         "k": "The box is wider across than it is tall, so the angle is under $45^\\circ$, and $\\tan 26.6^\\circ \\approx 0.50$."
        }
       ],
       "ans": "$26.6^\\circ$"
      }
     ],
     "marks": 5
    },
    {
     "id": "u8-p14-f2",
     "type": "frq",
     "level": "On-level",
     "title": "A pyramid",
     "stem": "A square pyramid has base side $10$ m and height $12$ m. The apex is above the center.\n\n[[solid pyr 10 12 | w 10 m | h 12 m]]",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find the angle between a slant edge and the base.",
       "sol": [
        {
         "p": "The apex is above the center, so the shadow of a slant edge runs from a corner to the center: half a diagonal."
        },
        {
         "f": "[[geo auto | poly 0,0 7.07,0 7.07,12 | rt 7.07,0 0,0 7.07,12 | side 7.07,0 0,0 5√2 m | side 7.07,12 7.07,0 12 m | ang 0,0 7.07,12 7.07,0 θ]]",
         "c": "Let $\\theta$ be the angle between a slant edge and the base."
        },
        {
         "w": "Half diagonal $= \\dfrac{10\\sqrt2}{2} = 7.07$ m",
         "r": "The diagonal of the square is $10\\sqrt2$, so halve it.",
         "m": "M1",
         "rules": [
          [
           "Pythagorean theorem",
           "$a^2 + b^2 = c^2$, where $c$ is the hypotenuse",
           "the legs are both $10$"
          ]
         ],
         "y": "The squares built on the two legs have together the same area as the square on the hypotenuse: $9 + 16 = 25$."
        },
        {
         "w": "$\\tan\\theta = \\dfrac{12}{7.07}$",
         "r": "Divide the height by the shadow of the edge.",
         "m": "M1",
         "rules": [
          [
           "Tangent ratio",
           "$\\tan\\theta = \\dfrac{\\text{opposite}}{\\text{adjacent}}$",
           "opposite $12$, adjacent $7.07$"
          ]
         ],
         "y": "Tangent measures the steepness of a line at angle $\\theta$: rise over run. Every right triangle with that angle has the same steepness."
        },
        {
         "w": "$\\theta = 59.5^\\circ$",
         "r": "Use the calculator in degree mode.",
         "m": "A1",
         "rules": [
          [
           "Inverse trigonometric ratio",
           "if $\\sin\\theta = k$, then $\\theta = \\sin^{-1}k$, and the same for $\\cos$ and $\\tan$",
           ""
          ]
         ],
         "y": "The inverse runs the ratio backwards: it takes the ratio of the sides and gives the acute angle that has it."
        },
        {
         "k": "Going forwards, $7.07\\tan 59.5^\\circ \\approx 12.0$, the height of the pyramid."
        }
       ],
       "ans": "$59.5^\\circ$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Find the angle between a triangular face and the base.",
       "sol": [
        {
         "p": "A face meets the base along an edge. Measure from the middle of that edge, straight to the center and straight up the face."
        },
        {
         "f": "[[geo auto | poly 0,0 5,0 5,12 | rt 5,0 0,0 5,12 | side 5,0 0,0 5 m | side 5,12 5,0 12 m | ang 0,0 5,12 5,0 φ]]",
         "c": "Let $\\phi$ be the angle between a triangular face and the base."
        },
        {
         "w": "Distance from the center to the middle of a side is $5$ m",
         "r": "Halve the side of the square.",
         "m": "M1"
        },
        {
         "w": "$\\tan\\phi = \\dfrac{12}{5}$",
         "r": "Divide the height by this distance.",
         "m": "M1",
         "rules": [
          [
           "Tangent ratio",
           "$\\tan\\theta = \\dfrac{\\text{opposite}}{\\text{adjacent}}$",
           "opposite $12$, adjacent $5$"
          ]
         ],
         "y": "Tangent measures the steepness of a line at angle $\\theta$: rise over run. Every right triangle with that angle has the same steepness."
        },
        {
         "w": "$\\phi = 67.4^\\circ$",
         "r": "Use the calculator in degree mode.",
         "m": "A1",
         "rules": [
          [
           "Inverse trigonometric ratio",
           "if $\\sin\\theta = k$, then $\\theta = \\sin^{-1}k$, and the same for $\\cos$ and $\\tan$",
           ""
          ]
         ],
         "y": "The inverse runs the ratio backwards: it takes the ratio of the sides and gives the acute angle that has it."
        },
        {
         "k": "A face is steeper than a slant edge, since the middle of a side is nearer the center than a corner: $67.4^\\circ > 59.5^\\circ$."
        }
       ],
       "ans": "$67.4^\\circ$"
      }
     ],
     "marks": 6
    },
    {
     "id": "u8-p14-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "A mast",
     "stem": "A vertical mast stands at corner $D$ of a level rectangular field $ABCD$ with $AB = 40$ m and $BC = 30$ m. From $A$, the elevation of the top is $25^\\circ$.\n\n[[geo auto 320 220 | poly 0,0 40,0 52,16 12,16 | bold 12,16 12,32 | dash 0,0 12,32 | rt 12,16 52,16 12,32 | ang 0,0 12,16 12,32 25° | side 40,0 0,0 40 m | side 52,16 40,0 30 m | tag 0,0 sw A | tag 40,0 se B | tag 52,16 ne C | tag 12,16 se D]]",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find the height of the mast. $AD = BC = 30$ m.",
       "sol": [
        {
         "p": "The mast is upright, so it makes a right angle with $AD$ on the field. That gives a right triangle with $30$ m next to the $25^\\circ$."
        },
        {
         "f": "[[geo auto 320 220 | poly 0,0 40,0 52,16 12,16 | bold 12,16 12,32 | dash 0,0 12,32 | dash 0,0 12,16 | rt 12,16 52,16 12,32 | ang 0,0 12,16 12,32 25° | side 40,0 0,0 40 m | side 52,16 40,0 30 m | side 12,16 12,32 h | tag 0,0 sw A | tag 40,0 se B | tag 52,16 ne C | tag 12,16 se D]]",
         "c": "Let $h$ be the height of the mast."
        },
        {
         "w": "$h = 30\\tan 25^\\circ$",
         "r": "Use the right triangle with its right angle at $D$.",
         "m": "M1",
         "rules": [
          [
           "Tangent ratio",
           "$\\tan\\theta = \\dfrac{\\text{opposite}}{\\text{adjacent}}$",
           "opposite $h$, adjacent $30$"
          ]
         ],
         "y": "Tangent measures the steepness of a line at angle $\\theta$: rise over run. Every right triangle with that angle has the same steepness."
        },
        {
         "w": "$h = 13.99$ m",
         "r": "Use the calculator in degree mode.",
         "m": "A1"
        },
        {
         "w": "$h = 14.0$ m",
         "r": "Round to $3$ significant figures.",
         "m": "A1"
        },
        {
         "k": "The angle is below $45^\\circ$, so the mast is shorter than the distance to it: $14.0 < 30$."
        }
       ],
       "ans": "$14.0$ m"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Find the elevation of the top from $B$.",
       "sol": [
        {
         "p": "From $B$, the distance along the ground to the mast is the diagonal $BD$ of the field. Find it, then use the height from part (a)."
        },
        {
         "f": "[[geo auto | poly 0,0 50,0 50,13.99 | rt 50,0 0,0 50,13.99 | side 50,0 0,0 50 m | side 50,13.99 50,0 14.0 m | ang 0,0 50,13.99 50,0 θ | tag 0,0 w B | tag 50,0 se D]]",
         "c": "Let $\\theta$ be the angle of elevation of the top from $B$."
        },
        {
         "w": "$BD = \\sqrt{40^2 + 30^2} = 50$ m",
         "r": "Find the diagonal of the field.",
         "m": "M1",
         "rules": [
          [
           "Pythagorean theorem",
           "$a^2 + b^2 = c^2$, where $c$ is the hypotenuse",
           "the legs are $40$ and $30$"
          ]
         ],
         "y": "The squares built on the two legs have together the same area as the square on the hypotenuse: $9 + 16 = 25$."
        },
        {
         "w": "$\\tan\\theta = \\dfrac{13.99}{50}$",
         "r": "Divide the height by the distance along the ground.",
         "m": "M1",
         "rules": [
          [
           "Tangent ratio",
           "$\\tan\\theta = \\dfrac{\\text{opposite}}{\\text{adjacent}}$",
           "opposite $13.99$, adjacent $50$"
          ]
         ],
         "y": "Tangent measures the steepness of a line at angle $\\theta$: rise over run. Every right triangle with that angle has the same steepness."
        },
        {
         "w": "$\\theta = 15.6^\\circ$",
         "r": "Use the calculator in degree mode.",
         "m": "A1",
         "rules": [
          [
           "Inverse trigonometric ratio",
           "if $\\sin\\theta = k$, then $\\theta = \\sin^{-1}k$, and the same for $\\cos$ and $\\tan$",
           ""
          ]
         ],
         "y": "The inverse runs the ratio backwards: it takes the ratio of the sides and gives the acute angle that has it."
        },
        {
         "k": "$B$ is farther from the mast than $A$, $50$ m against $30$ m, so the angle from $B$ is smaller than $25^\\circ$."
        }
       ],
       "ans": "$15.6^\\circ$"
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
   "id": "u8-a-s-m1",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "A student finds the midpoint of $(2, 9)$ and $(8, 1)$ as $(3, -4)$. What did they do wrong?",
   "opts": [
    {
     "t": "Nothing is wrong",
     "fb": "A midpoint must be between the ends, and $-4$ is not between $9$ and $1$.",
     "ok": false,
     "y": "Did not notice that $-4$ lies outside the two heights."
    },
    {
     "t": "They forgot to halve",
     "fb": "$3$ is half of $8 - 2 = 6$.",
     "ok": false,
     "y": "Found half the gap between the $x$-values, not a position halfway."
    },
    {
     "t": "They swapped $x$ and $y$",
     "fb": "The order is right, but the operation is not.",
     "ok": false,
     "y": "Changed the order of the coordinates rather than the operation."
    },
    {
     "t": "They subtracted the coordinates before halving",
     "fb": "Add them, then halve: $(5, 5)$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "A midpoint has to lie between the two ends. Test the student's point, then find the right one."
    },
    {
     "f": "[[plot 0 10 0 11 | grid | seg 2,9 8,1 cc | pt 5,5 ne (5, 5) | tag 2,9 ne (2, 9) | tag 8,1 ne (8, 1)]]",
     "c": "The midpoint must be between the two points."
    },
    {
     "w": "$\\left(\\dfrac{2 + 8}{2}, \\dfrac{9 + 1}{2}\\right)$",
     "r": "Use the **sum** of the coordinates.",
     "rules": [
      [
       "Midpoint formula",
       "$M = \\left(\\dfrac{x_1 + x_2}{2}, \\dfrac{y_1 + y_2}{2}\\right)$",
       "$(2, 9)$ and $(8, 1)$"
      ]
     ],
     "y": "The midpoint is halfway across and halfway up, so each of its coordinates is the mean of the two ends."
    },
    {
     "w": "$(5, 5)$",
     "r": "Work out each mean."
    },
    {
     "k": "From $(2, 9)$, $3$ right and $4$ down reaches $(5, 5)$, and the same move again reaches $(8, 1)$."
    }
   ],
   "marks": 1,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "u8-a-s-m2",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "Which line is perpendicular to $y = -4x + 3$?",
   "opts": [
    {
     "t": "$y = -\\dfrac{1}{4}x + 3$",
     "fb": "The sign must change.",
     "ok": false,
     "y": "Flipped the slope but kept its sign."
    },
    {
     "t": "$y = 4x + 3$",
     "fb": "The slope must be turned upside down too.",
     "ok": false,
     "y": "Changed the sign of the slope without flipping it."
    },
    {
     "t": "$y = -4x - 6$",
     "fb": "Equal slopes give a parallel line.",
     "ok": false,
     "y": "Copied the slope, which gives a parallel line."
    },
    {
     "t": "$y = \\dfrac{1}{4}x - 6$",
     "fb": "$-4 \\times \\dfrac14 = -1$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "Only the slope decides the angle, so find the slope that goes with $-4$."
    },
    {
     "f": "[[plot -6 6 -8 6 | grid | line -4,3 | dash 0.25,-6]]",
     "c": ""
    },
    {
     "w": "Perpendicular slope $= \\dfrac{1}{4}$",
     "r": "Take the negative reciprocal of $-4$.",
     "rules": [
      [
       "Perpendicular lines",
       "$m_1 \\times m_2 = -1$",
       "$m_1 = -4$"
      ]
     ],
     "y": "A quarter turn swaps the rise and the run and changes one sign, so $\\dfrac{p}{q}$ becomes $-\\dfrac{q}{p}$."
    },
    {
     "w": "$y = \\dfrac{1}{4}x - 6$",
     "r": "Pick the line with that slope. The $y$-intercept does not matter."
    },
    {
     "k": "The first line drops $4$ for each step across. A quarter turn makes that $1$ up for $4$ across."
    }
   ],
   "marks": 1,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "u8-a-s-m3",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "Which line is the perpendicular bisector of the segment from $(-1, 2)$ to $(3, 8)$?",
   "opts": [
    {
     "t": "$y - 5 = -\\dfrac23(x - 1)$",
     "fb": "The midpoint is $(1, 5)$ and the slopes are $\\dfrac32$ and $-\\dfrac23$.",
     "ok": true
    },
    {
     "t": "$y - 5 = \\dfrac32(x - 1)$",
     "fb": "This is the segment's own line.",
     "ok": false,
     "y": "Kept the slope."
    },
    {
     "t": "$y - 2 = -\\dfrac23(x + 1)$",
     "fb": "This line goes through one end of the segment.",
     "ok": false,
     "y": "Used an end in place of the midpoint."
    },
    {
     "t": "$y - 3 = -\\dfrac23(x - 2)$",
     "fb": "$(2, 3)$ is half of the changes, not the midpoint.",
     "ok": false,
     "y": "Subtracted before halving."
    }
   ],
   "sol": [
    {
     "p": "Find the midpoint and the slope of the segment. Then turn the slope into the perpendicular one."
    },
    {
     "w": "midpoint $\\left(\\dfrac{-1 + 3}{2}, \\dfrac{2 + 8}{2}\\right) = (1, 5)$",
     "r": "Take the means.",
     "rules": [
      [
       "Midpoint formula",
       "$M = \\left(\\dfrac{x_1 + x_2}{2}, \\dfrac{y_1 + y_2}{2}\\right)$",
       "$(-1, 2)$ and $(3, 8)$"
      ]
     ],
     "y": "The midpoint is halfway across and halfway up, so each of its coordinates is the mean of the two ends."
    },
    {
     "w": "slope $\\dfrac{8 - 2}{3 + 1} = \\dfrac32$, so the line has the slope $-\\dfrac23$",
     "r": "Opposite reciprocal.",
     "rules": [
      [
       "Perpendicular bisector",
       "the line through the midpoint of $AB$ at a right angle to $AB$; its points are the points equally far from $A$ and $B$",
       "through $(1, 5)$, slope $-\\dfrac23$"
      ]
     ],
     "y": "Folding along this line puts $A$ on $B$, so every point of the fold is as far from one as from the other."
    },
    {
     "k": "The point $(4, 3)$ is on the line, and it is $\\sqrt{26}$ from each end."
    }
   ],
   "marks": 1,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "u8-a-s-m4",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "What is the distance from the point $(3, -2)$ to the line $y = 4$?\n\n[[plot -6 10 -5 7 | grid | line 0,4 | pt 3,-2 e]]",
   "opts": [
    {
     "t": "$1$",
     "fb": "This compares $3$ with $4$, an $x$ with a $y$.",
     "ok": false,
     "y": "Subtracted the wrong coordinate."
    },
    {
     "t": "$2$",
     "fb": "From $-2$ to $4$ is more than $2$.",
     "ok": false,
     "y": "Lost the negative sign."
    },
    {
     "t": "$3$",
     "fb": "This is the distance to the $y$-axis.",
     "ok": false,
     "y": "Used the $x$-coordinate."
    },
    {
     "t": "$6$",
     "fb": "Go straight up from $-2$ to $4$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "The line is horizontal, so the shortest path to it is vertical."
    },
    {
     "w": "The nearest point is $(3, 4)$",
     "r": "Straight above the point.",
     "rules": [
      [
       "Distance from a point to a line",
       "the length of the perpendicular segment from the point to the line",
       "the path is vertical"
      ]
     ],
     "y": "Any other path to the line is the hypotenuse of a right triangle with this segment as a leg, so it is longer."
    },
    {
     "w": "$4 - (-2) = 6$",
     "r": "Compare the $y$-coordinates."
    },
    {
     "k": "Count the squares on the grid between the point and the line: there are $6$."
    }
   ],
   "marks": 1,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "u8-a-s-m5",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "A circle has the center $(-5, 2)$ and the radius $6$. What is its equation?",
   "opts": [
    {
     "t": "$(x + 5)^2 + (y - 2)^2 = 36$",
     "fb": "The brackets are $0$ at the center, and $6^2 = 36$.",
     "ok": true
    },
    {
     "t": "$(x - 5)^2 + (y + 2)^2 = 36$",
     "fb": "This circle has the center $(5, -2)$.",
     "ok": false,
     "y": "Did not change the signs."
    },
    {
     "t": "$(x + 5)^2 + (y - 2)^2 = 12$",
     "fb": "This is $2 \\times 6$.",
     "ok": false,
     "y": "Doubled the radius in place of squaring it."
    },
    {
     "t": "$(x + 5)^2 + (y - 2)^2 = 6$",
     "fb": "The right side is the square of the radius.",
     "ok": false,
     "y": "Did not square the radius."
    }
   ],
   "sol": [
    {
     "p": "Put $h = -5$, $k = 2$ and $r = 6$ in the general form."
    },
    {
     "w": "$(x - (-5))^2 + (y - 2)^2 = 6^2$",
     "r": "Take care with the negative number.",
     "rules": [
      [
       "Equation of a circle",
       "$(x - h)^2 + (y - k)^2 = r^2$ has center $(h, k)$ and radius $r$",
       "$h = -5$, $k = 2$, $r = 6$"
      ]
     ],
     "y": "It says that the distance from $(x, y)$ to the center is $r$, with both sides squared."
    },
    {
     "w": "$(x + 5)^2 + (y - 2)^2 = 36$",
     "r": "Subtracting $-5$ is adding $5$."
    },
    {
     "k": "The point $(1, 2)$ is $6$ to the right of the center, and $6^2 + 0^2 = 36$."
    }
   ],
   "marks": 1,
   "pages": [
    5
   ],
   "calc": true
  },
  {
   "id": "u8-a-s-m6",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "$PT$ is a tangent to a circle with center $O$ and radius $20$ cm. $OP = 29$ cm. How long is $PT$?\n\n[[geo auto 300 230 | circ 0,0 20 | seg 0,0 13.793,14.483 | seg 13.793,14.483 29,0 | seg 29,0 0,0 | dot 0,0 | dot 13.793,14.483 | dot 29,0 | tag 0,0 w O | tag 13.793,14.483 ne T | tag 29,0 e P | side 0,0 13.793,14.483 20 | side 29,0 0,0 29]]",
   "opts": [
    {
     "t": "$29$ cm",
     "fb": "A leg is shorter than the hypotenuse.",
     "ok": false,
     "y": "Took $PT$ and $OP$ as equal."
    },
    {
     "t": "$21$ cm",
     "fb": "$29^2 - 20^2 = 441$.",
     "ok": true
    },
    {
     "t": "$35.2$ cm",
     "fb": "This is longer than $OP$, the hypotenuse.",
     "ok": false,
     "y": "Added the squares."
    },
    {
     "t": "$9$ cm",
     "fb": "Lengths do not subtract directly in a right triangle.",
     "ok": false,
     "y": "Subtracted the lengths."
    }
   ],
   "sol": [
    {
     "p": "The radius to $T$ makes a right angle with the tangent. So $OP$ is the hypotenuse."
    },
    {
     "w": "angle $OTP = 90^\\circ$",
     "r": "$OT$ is a radius to the point of contact.",
     "rules": [
      [
       "Tangent and radius",
       "a tangent to a circle is perpendicular to the radius at the point of contact",
       "$OT \\perp PT$"
      ]
     ],
     "y": "The radius to that point is the shortest path from the center to the line, and the shortest path meets a line at a right angle."
    },
    {
     "w": "$PT = \\sqrt{29^2 - 20^2} = \\sqrt{441} = 21$",
     "r": "$PT$ is a leg.",
     "rules": [
      [
       "Pythagorean theorem",
       "$a^2 + b^2 = c^2$, where $c$ is the hypotenuse",
       "hypotenuse $29$, leg $20$"
      ]
     ],
     "y": "The squares built on the two legs have together the same area as the square on the hypotenuse: $9 + 16 = 25$."
    },
    {
     "k": "The sides $20$, $21$ and $29$ fit the theorem: $400 + 441 = 841$."
    }
   ],
   "marks": 1,
   "pages": [
    6
   ],
   "calc": true
  },
  {
   "id": "u8-a-s-m7",
   "type": "mcq",
   "kind": "Same side",
   "stem": "The two lines are parallel. The angle marked $?$ measures\n\n[[geo auto 260 170 | seg 0,0 10,0 | seg 0,4 10,4 | seg 1.834,-2.5 6.031,6.5 | para 8,0 10,0 | para 8,4 10,4 | ang 3,0 10,0 4.865,4 65° | ang 4.865,4 3,0 10,4 ?]]",
   "opts": [
    {
     "t": "$65^\\circ$",
     "fb": "The two angles are equal only when they are corresponding or alternate angles.",
     "ok": false,
     "y": "Treated the pair as equal angles."
    },
    {
     "t": "$115^\\circ$",
     "fb": "Same-side interior angles add to $180^\\circ$.",
     "ok": true
    },
    {
     "t": "$295^\\circ$",
     "fb": "That is $360^\\circ - 65^\\circ$. The angle is on one side of a straight line.",
     "ok": false,
     "y": "Used a full turn as the total."
    },
    {
     "t": "$25^\\circ$",
     "fb": "The two angles add to $180^\\circ$, not $90^\\circ$.",
     "ok": false,
     "y": "Used a right angle as the total."
    }
   ],
   "sol": [
    {
     "p": "Both angles are between the parallel lines and on the same side of the slanted line."
    },
    {
     "w": "$65 + {?} = 180$",
     "r": "Add the pair to a straight angle.",
     "rules": [
      [
       "Same-side interior angles",
       "between parallel lines, on one side of the crossing line, they add to $180^\\circ$",
       "$65^\\circ$ and the unknown angle"
      ]
     ],
     "y": "One of them equals an angle that makes a straight line with the other."
    },
    {
     "w": "${?} = 115$",
     "r": "Subtract $65$ from both sides."
    },
    {
     "k": "The marked angle looks obtuse, and $115^\\circ$ is obtuse."
    }
   ],
   "marks": 1,
   "pages": [
    7
   ],
   "calc": true
  },
  {
   "id": "u8-a-s-m8",
   "type": "mcq",
   "kind": "Similar or not",
   "stem": "A triangle has angles of $40^\\circ$ and $75^\\circ$. A triangle with which two angles is similar to it?",
   "opts": [
    {
     "t": "$75^\\circ$ and $65^\\circ$",
     "fb": "Its third angle is $40^\\circ$, so two pairs of angles match.",
     "ok": true
    },
    {
     "t": "$40^\\circ$ and $55^\\circ$",
     "fb": "Its third angle is $85^\\circ$.",
     "ok": false,
     "y": "Matched $40^\\circ$ only."
    },
    {
     "t": "$75^\\circ$ and $50^\\circ$",
     "fb": "Its third angle is $55^\\circ$.",
     "ok": false,
     "y": "Matched $75^\\circ$ and stopped."
    },
    {
     "t": "$65^\\circ$ and $55^\\circ$",
     "fb": "Neither $40^\\circ$ nor $75^\\circ$ appears.",
     "ok": false,
     "y": "Matched only the third angle."
    }
   ],
   "sol": [
    {
     "p": "Write out all three angles of the first triangle. A similar triangle needs the same three."
    },
    {
     "w": "$180^\\circ - 40^\\circ - 75^\\circ = 65^\\circ$",
     "r": "Find the third angle of the first triangle.",
     "rules": [
      [
       "Angle sum of a triangle",
       "$A + B + C = 180^\\circ$",
       "first triangle"
      ]
     ],
     "y": "A line through one corner, parallel to the opposite side, shows the three angles fitting together into a straight line."
    },
    {
     "f": "[[geo auto 240 170 | poly 0,0 8,0 6.531,5.481 | ang 0,0 8,0 6.531,5.481 40° | ang 8,0 6.531,5.481 0,0 75° | ang 6.531,5.481 0,0 8,0 65°]]",
     "c": "Any triangle with two of these angles has all three."
    },
    {
     "w": "Its angles are $40^\\circ$, $65^\\circ$ and $75^\\circ$",
     "r": "Look for two of these in an option.",
     "rules": [
      [
       "Angle-angle similarity",
       "two pairs of equal angles make two triangles similar",
       "any two of the three will do"
      ]
     ],
     "y": "The third angles must then be equal too, so one triangle is an enlargement of the other."
    },
    {
     "k": "The pair $75^\\circ$ and $65^\\circ$ leaves $40^\\circ$, so all three agree."
    }
   ],
   "marks": 1,
   "pages": [
    8
   ],
   "calc": true
  },
  {
   "id": "u8-a-s-m9",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "The diagonals of a quadrilateral are equal and bisect each other. They cross at an angle of $70^\\circ$. What is the quadrilateral?",
   "opts": [
    {
     "t": "A rhombus that is not a square",
     "fb": "Its diagonals have different lengths.",
     "ok": false,
     "y": "Mixed up equal and perpendicular."
    },
    {
     "t": "A square",
     "fb": "Its diagonals cross at $90^\\circ$.",
     "ok": false,
     "y": "Did not use the angle."
    },
    {
     "t": "A rectangle that is not a square",
     "fb": "Equal diagonals that bisect each other make a rectangle.",
     "ok": true
    },
    {
     "t": "A kite that is not a rhombus",
     "fb": "Its diagonals do not bisect each other.",
     "ok": false,
     "y": "Used the wrong property."
    }
   ],
   "sol": [
    {
     "p": "Use the three facts one after the other."
    },
    {
     "w": "They bisect each other, so it is a parallelogram",
     "r": "The first fact."
    },
    {
     "w": "They are also equal, so it is a rectangle",
     "r": "The second fact.",
     "rules": [
      [
       "Diagonals of a quadrilateral",
       "bisect each other: parallelogram; also equal: rectangle; also perpendicular: rhombus; all three: square",
       "bisect each other, equal, not perpendicular"
      ]
     ],
     "y": "Each extra property makes the four small triangles more alike."
    },
    {
     "w": "$70^\\circ \\ne 90^\\circ$, so it is not a square",
     "r": "The third fact."
    },
    {
     "k": "A long, thin rectangle has diagonals that cross at a small angle, so $70^\\circ$ is possible."
    }
   ],
   "marks": 1,
   "pages": [
    9
   ],
   "calc": false
  },
  {
   "id": "u8-a-s-m10",
   "type": "mcq",
   "kind": "Octagon",
   "stem": "The sum of the interior angles of an octagon is",
   "opts": [
    {
     "t": "$135^\\circ$",
     "fb": "That is one angle of a regular octagon.",
     "ok": false,
     "y": "Found one corner instead of all eight."
    },
    {
     "t": "$1440^\\circ$",
     "fb": "Subtract $2$ from the number of sides first.",
     "ok": false,
     "y": "Multiplied $8$ straight by $180$."
    },
    {
     "t": "$360^\\circ$",
     "fb": "That is the sum of the exterior angles.",
     "ok": false,
     "y": "Gave the total of the outside turns."
    },
    {
     "t": "$1080^\\circ$",
     "fb": "$(8 - 2) \\cdot 180 = 1080$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "An octagon has $8$ sides, so count $8 - 2$ triangles."
    },
    {
     "f": "[[geo auto 220 200 | poly -1.913,-4.619 1.913,-4.619 4.619,-1.913 4.619,1.913 1.913,4.619 -1.913,4.619 -4.619,1.913 -4.619,-1.913 | dash -1.913,-4.619 4.619,-1.913 | dash -1.913,-4.619 4.619,1.913 | dash -1.913,-4.619 1.913,4.619 | dash -1.913,-4.619 -1.913,4.619 | dash -1.913,-4.619 -4.619,1.913 | name 0,-5.4 n = 8 sides | name 0,5.4 angle sum S]]",
     "c": "Lines from one corner make $8 - 2 = 6$ triangles. Let $n$ be the number of sides and $S$ the sum of the angles."
    },
    {
     "w": "$S = (n - 2) \\cdot 180^\\circ$",
     "r": "Let $S$ be the angle sum and $n$ the number of sides.",
     "rules": [
      [
       "Angle sum of a polygon",
       "$S = 180^\\circ (n - 2)$",
       "the sum for any number of sides"
      ]
     ],
     "y": "Diagonals from one corner cut a shape with $n$ sides into $n - 2$ triangles."
    },
    {
     "w": "$S = (8 - 2) \\cdot 180^\\circ = 1080^\\circ$",
     "r": "Put in $n = 8$."
    },
    {
     "k": "It is $360^\\circ$ more than a hexagon's $720^\\circ$, for two extra sides."
    }
   ],
   "marks": 1,
   "pages": [
    10
   ],
   "calc": true
  },
  {
   "id": "u8-a-s-m11",
   "type": "mcq",
   "kind": "First step",
   "stem": "A trapezoid has an area of $45$ cm². Its parallel sides are $7$ cm and $11$ cm. What is its height?\n\n[[geo auto 260 150 | poly 0,0 11,0 9,5 2,5 | dash 2,0 2,5 | rt 2,0 11,0 2,5 | side 11,0 0,0 11 cm | side 9,5 2,5 7 cm | tag 2,2.5 e ?]]",
   "opts": [
    {
     "t": "$4.1$ cm",
     "fb": "This is $45 \\div 11$, for a parallelogram.",
     "ok": false,
     "y": "Used one side only."
    },
    {
     "t": "$2.5$ cm",
     "fb": "This leaves out the factor $\\dfrac12$.",
     "ok": false,
     "y": "Divided by the sum of the sides."
    },
    {
     "t": "$10$ cm",
     "fb": "This gives an area of $90$ cm².",
     "ok": false,
     "y": "Doubled one time too many."
    },
    {
     "t": "$5$ cm",
     "fb": "$\\dfrac12(7 + 11) \\times 5 = 45$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "Put the numbers in the area formula, then solve for the height."
    },
    {
     "w": "$\\dfrac12(7 + 11) \\times \\text{height} = 45$",
     "r": "The height is the unknown.",
     "rules": [
      [
       "Area of a trapezoid",
       "$A = \\dfrac{h(a + b)}{2}$",
       "$b_1 = 7$, $b_2 = 11$"
      ]
     ],
     "y": "Two copies, one turned upside down, make a parallelogram with base $a + b$ and height $h$."
    },
    {
     "w": "$9 \\times \\text{height} = 45$, so the height is $5$",
     "r": "Divide both sides by $9$."
    },
    {
     "k": "A rectangle with the mean width, $9$ cm, and the height $5$ cm has the same area, $45$ cm²."
    }
   ],
   "marks": 1,
   "pages": [
    11
   ],
   "calc": true
  },
  {
   "id": "u8-a-s-m12",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "How far is the point $(2, 3, 6)$ from the origin?",
   "opts": [
    {
     "t": "$11$",
     "fb": "This is the way along three edges.",
     "ok": false,
     "y": "Added the coordinates."
    },
    {
     "t": "$\\sqrt{13}$",
     "fb": "This is the distance on the floor only.",
     "ok": false,
     "y": "Left out the height."
    },
    {
     "t": "$7$",
     "fb": "$\\sqrt{4 + 9 + 36} = \\sqrt{49}$.",
     "ok": true
    },
    {
     "t": "$49$",
     "fb": "This is the square of the distance.",
     "ok": false,
     "y": "Did not take the square root."
    }
   ],
   "sol": [
    {
     "p": "The changes from the origin are the coordinates themselves."
    },
    {
     "w": "$\\sqrt{2^2 + 3^2 + 6^2}$",
     "r": "Square each coordinate and add.",
     "rules": [
      [
       "Distance in three dimensions",
       "$d = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2 + (z_2 - z_1)^2}$",
       "$(0, 0, 0)$ and $(2, 3, 6)$"
      ]
     ],
     "y": "It is the Pythagorean theorem used twice: first across the floor, then up."
    },
    {
     "w": "$\\sqrt{49} = 7$",
     "r": "Take the root at the end."
    },
    {
     "k": "The distance is a little more than the height, $6$, which makes sense for a steep line."
    }
   ],
   "marks": 1,
   "pages": [
    12
   ],
   "calc": true
  },
  {
   "id": "u8-a-s-m13",
   "type": "mcq",
   "kind": "Similar solids",
   "stem": "Two similar solids have heights $4$ m and $12$ m. The smaller solid has a surface area of $35$ m². The surface area of the larger solid is\n\n[[solid box 3 2 4 | h 4 m | cap 35 m² | box 9 6 12 | h 12 m | cap ?]]",
   "opts": [
    {
     "t": "$945$ m²",
     "fb": "That multiplies by $k^3 = 27$, which is for volumes.",
     "ok": false,
     "y": "Scaled the area as if it were a volume."
    },
    {
     "t": "$43$ m²",
     "fb": "Similar solids are scaled by a factor, not by adding $8$.",
     "ok": false,
     "y": "Added the difference in height to the area."
    },
    {
     "t": "$315$ m²",
     "fb": "Areas are multiplied by $k^2 = 9$.",
     "ok": true
    },
    {
     "t": "$105$ m²",
     "fb": "That multiplies by $k = 3$, which is for lengths.",
     "ok": false,
     "y": "Scaled the area by the factor that belongs to lengths."
    }
   ],
   "sol": [
    {
     "p": "Find how the heights compare, then use that factor twice, because area has two directions."
    },
    {
     "w": "Scale factor $= \\dfrac{12}{4} = 3$",
     "r": "Divide the matching heights to get the scale factor.",
     "rules": [
      [
       "Similar solids",
       "all matching lengths are multiplied by one scale factor $k$",
       "heights $4$ and $12$"
      ]
     ],
     "y": "Similar solids have exactly the same shape, so one stretch changes every length together."
    },
    {
     "w": "Surface area $= 35 \\times 3^2$",
     "r": "Multiply the surface area by the square of the scale factor.",
     "rules": [
      [
       "Areas of similar solids",
       "$\\dfrac{A_2}{A_1} = k^2$",
       "$k = 3$"
      ]
     ],
     "y": "Every face is scaled by $k$ in two directions, so each area is multiplied by $k \\times k$."
    },
    {
     "w": "$315$ m²",
     "r": "Work out the product."
    },
    {
     "k": "Each small face becomes a face nine times as large."
    }
   ],
   "marks": 1,
   "pages": [
    13
   ],
   "calc": true
  },
  {
   "id": "u8-a-s-m14",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "A square pyramid has a base side of $10$ cm and a height of $5$ cm. The top is above the center. What angle does a triangular face make with the base?\n\n[[solid pyr 10 5 | w 10 cm | h 5 cm]]",
   "opts": [
    {
     "t": "$26.6^\\circ$",
     "fb": "This uses the whole side, $10$.",
     "ok": false,
     "y": "Did not go to the center."
    },
    {
     "t": "$35.3^\\circ$",
     "fb": "This is the angle of a slant edge.",
     "ok": false,
     "y": "Used half of the diagonal."
    },
    {
     "t": "$63.4^\\circ$",
     "fb": "This turns the ratio over.",
     "ok": false,
     "y": "Divided the base by the height."
    },
    {
     "t": "$45^\\circ$",
     "fb": "The two legs are $5$ and $5$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "Look at the triangle from the center to the middle of a side, and up to the top."
    },
    {
     "w": "From the center to the middle of a side: $5$ cm",
     "r": "Half of the base side."
    },
    {
     "w": "$\\tan\\theta = \\dfrac55 = 1$, so $\\theta = 45^\\circ$",
     "r": "Let $\\theta$ be the angle of the face.",
     "rules": [
      [
       "Tangent ratio",
       "$\\tan\\theta = \\dfrac{\\text{opposite}}{\\text{adjacent}}$",
       "opposite $5$, adjacent $5$"
      ]
     ],
     "y": "Tangent measures the steepness of a line at angle $\\theta$: rise over run. Every right triangle with that angle has the same steepness."
    },
    {
     "k": "The two legs are equal, so this right triangle is half of a square, with angles of $45^\\circ$."
    }
   ],
   "marks": 1,
   "pages": [
    14
   ],
   "calc": true
  },
  {
   "id": "u8-a-s-f1",
   "type": "frq",
   "level": "On-level",
   "title": "Meeting halfway",
   "stem": "On a map with units in kilometers, Ann's house is at $(-5, 2)$ and Bo's house is at $(3, 6)$.\n\n[[plot -8 6 -1 8 | grid | pt -5,2 s Ann (−5, 2) | pt 3,6 n Bo (3, 6)]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "They meet halfway. Where do they meet?",
     "sol": [
      {
       "p": "\"Halfway\" between two places on a map is the midpoint."
      },
      {
       "w": "$\\left(\\dfrac{-5 + 3}{2}, \\dfrac{2 + 6}{2}\\right)$",
       "r": "Put in the two houses.",
       "m": "M1",
       "rules": [
        [
         "Midpoint formula",
         "$M = \\left(\\dfrac{x_1 + x_2}{2}, \\dfrac{y_1 + y_2}{2}\\right)$",
         "Ann $(-5, 2)$ and Bo $(3, 6)$"
        ]
       ],
       "y": "The midpoint is halfway across and halfway up, so each of its coordinates is the mean of the two ends."
      },
      {
       "w": "$(-1, 4)$",
       "r": "Work out each mean.",
       "m": "A1"
      },
      {
       "k": "From Ann's house it is $4$ across and $2$ up, and the same again to Bo's."
      }
     ],
     "ans": "$(-1, 4)$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "How far does each of them travel in a straight line?",
     "sol": [
      {
       "p": "Each travels from home to the meeting point, so measure one of those two equal distances."
      },
      {
       "w": "$\\sqrt{(-1 - (-5))^2 + (4 - 2)^2} = \\sqrt{16 + 4}$",
       "r": "Find the distance from Ann's house to the midpoint.",
       "m": "M1",
       "rules": [
        [
         "Distance formula",
         "$d = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$",
         "from $(-5, 2)$ to $(-1, 4)$"
        ]
       ],
       "y": "The two differences are the legs of a right triangle, and the distance is its hypotenuse."
      },
      {
       "w": "$\\sqrt{20} = 2\\sqrt{5}$",
       "r": "Take out the square factor, $4$.",
       "m": "A1",
       "rules": [
        [
         "Product of roots",
         "$\\sqrt[n]{ab} = \\sqrt[n]{a} \\cdot \\sqrt[n]{b}$",
         "$a = 4$ and $b = 5$"
        ]
       ],
       "y": "Raise $\\sqrt[n]{a} \\cdot \\sqrt[n]{b}$ to the power $n$ and you get $ab$, so it is the $n$th root of $ab$."
      },
      {
       "w": "$4.47$ $(4.4721\\ldots)$ km",
       "r": "Work out the decimal and give units. Bo travels the same distance.",
       "m": "A1"
      },
      {
       "f": "[[plot -8 6 -1 8 | grid | seg -5,2 3,6 cc | pt -1,4 nw (−1, 4) | tag -5,2 s Ann | tag 3,6 n Bo]]",
       "c": ""
      },
      {
       "k": "The house-to-house distance is $\\sqrt{64 + 16} = \\sqrt{80}$, about $8.94$ km, twice the answer."
      }
     ],
     "ans": "$2\\sqrt{5} \\approx 4.47$ km"
    }
   ],
   "marks": 5,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "u8-a-s-f2",
   "type": "frq",
   "level": "On-level",
   "title": "Four points on a grid",
   "stem": "$K(-3, 0)$, $L(1, -2)$, $M(3, 2)$ and $N(-1, 4)$ are the corners of a quadrilateral.\n\n[[plot -8 8 -5 7 | grid | poly -3,0 1,-2 3,2 -1,4 | tag -3,0 nw K | tag 1,-2 s L | tag 3,2 e M | tag -1,4 n N]]",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Use slopes to show that $KLMN$ is a rectangle.",
     "sol": [
      {
       "p": "Find the slopes of all four sides. Look for parallel and perpendicular ones."
      },
      {
       "w": "$KL$: $-\\dfrac24 = -\\dfrac12$, $NM$: $-\\dfrac24 = -\\dfrac12$",
       "r": "One pair of parallel sides.",
       "m": "M1",
       "rules": [
        [
         "Slope",
         "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
         "$KL$ and $NM$"
        ]
       ],
       "y": "Slope is the change in $y$ for each step of $1$ in $x$, so share the total change in $y$ over the total change in $x$."
      },
      {
       "w": "$LM$: $\\dfrac42 = 2$, $KN$: $\\dfrac42 = 2$",
       "r": "The other pair.",
       "m": "A1",
       "rules": [
        [
         "Parallelogram test",
         "if both pairs of opposite sides are parallel, the shape is a parallelogram",
         "both pairs of opposite sides are parallel"
        ]
       ],
       "y": "This is what the word parallelogram means: a four-sided shape whose opposite sides run the same way."
      },
      {
       "w": "$-\\dfrac12 \\times 2 = -1$, so the angles are right angles",
       "r": "A parallelogram with a right angle is a rectangle.",
       "m": "A1",
       "rules": [
        [
         "Perpendicular lines",
         "$m_1 \\times m_2 = -1$",
         "$KL$ and $LM$"
        ]
       ],
       "y": "A quarter turn swaps the rise and the run and changes one sign, so $\\dfrac{p}{q}$ becomes $-\\dfrac{q}{p}$."
      },
      {
       "k": "The diagonals are equal: $KM^2 = 36 + 4 = 40$ and $LN^2 = 4 + 36 = 40$."
      }
     ],
     "ans": "Slopes $-\\dfrac12$, $2$, $-\\dfrac12$, $2$ (AG)"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Is $KLMN$ also a square?",
     "sol": [
      {
       "p": "A square is a rectangle with equal neighboring sides."
      },
      {
       "w": "$KL = \\sqrt{4^2 + 2^2}$ and $LM = \\sqrt{2^2 + 4^2}$",
       "r": "Find two neighboring sides.",
       "m": "M1",
       "rules": [
        [
         "Distance formula",
         "$d = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$",
         "$KL$ and $LM$"
        ]
       ],
       "y": "The two differences are the legs of a right triangle, and the distance is its hypotenuse."
      },
      {
       "w": "Yes, because both are $\\sqrt{20}$",
       "r": "The sides are equal.",
       "m": "A1"
      },
      {
       "k": "The diagonals have the slopes $\\dfrac13$ and $-3$, so they are perpendicular too."
      }
     ],
     "ans": "Yes, $KL = LM = \\sqrt{20}$"
    }
   ],
   "marks": 5,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "u8-a-s-f3",
   "type": "frq",
   "level": "On-level",
   "title": "Points equally far away",
   "stem": "$A$ is $(0, 1)$ and $B$ is $(8, 5)$.\n\n[[plot -4 12 -2 10 | grid | seg 0,1 8,5 cc | tag 0,1 w A | tag 8,5 e B]]",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find the equation of the perpendicular bisector of $AB$.",
     "sol": [
      {
       "p": "Find the midpoint for a point of the line and the slope of $AB$ for its direction."
      },
      {
       "w": "midpoint $(4, 3)$",
       "r": "Take the means of the coordinates.",
       "m": "A1",
       "rules": [
        [
         "Midpoint formula",
         "$M = \\left(\\dfrac{x_1 + x_2}{2}, \\dfrac{y_1 + y_2}{2}\\right)$",
         "$(0, 1)$ and $(8, 5)$"
        ]
       ],
       "y": "The midpoint is halfway across and halfway up, so each of its coordinates is the mean of the two ends."
      },
      {
       "w": "slope of $AB$: $\\dfrac48 = \\dfrac12$, so the slope is $-2$",
       "r": "Opposite reciprocal.",
       "m": "M1",
       "rules": [
        [
         "Perpendicular lines",
         "$m_1 \\times m_2 = -1$",
         "$\\dfrac12 \\times (-2) = -1$"
        ]
       ],
       "y": "A quarter turn swaps the rise and the run and changes one sign, so $\\dfrac{p}{q}$ becomes $-\\dfrac{q}{p}$."
      },
      {
       "w": "$y - 3 = -2(x - 4)$, or $y = -2x + 11$",
       "r": "Put in the midpoint.",
       "m": "A1",
       "rules": [
        [
         "Point-slope form",
         "$y - y_1 = m(x - x_1)$",
         "$(4, 3)$, slope $-2$"
        ]
       ],
       "y": "The slope from $(x_1, y_1)$ to any point $(x, y)$ on the line is $\\dfrac{y - y_1}{x - x_1} = m$. Multiply across."
      },
      {
       "f": "[[plot -4 12 -2 10 | grid | seg 0,1 8,5 cc | line -2,11 | tag 0,1 w A | tag 8,5 e B | pt 4,3 e]]",
       "c": ""
      },
      {
       "k": "$(5, 1)$ is on the line. Its squared distances to $A$ and $B$ are both $25$."
      }
     ],
     "ans": "$y = -2x + 11$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "$C$ is $(3, k)$, and it is equally far from $A$ and $B$. Find $k$.",
     "sol": [
      {
       "p": "All points that are equally far from $A$ and $B$ are on the line from (a)."
      },
      {
       "w": "$k = -2(3) + 11$",
       "r": "Put $x = 3$ in the equation.",
       "m": "M1",
       "rules": [
        [
         "Perpendicular bisector",
         "the line through the midpoint of $AB$ at a right angle to $AB$; its points are the points equally far from $A$ and $B$",
         "$C$ is on the line"
        ]
       ],
       "y": "Folding along this line puts $A$ on $B$, so every point of the fold is as far from one as from the other."
      },
      {
       "w": "$k = 5$",
       "r": "Work it out.",
       "m": "A1"
      },
      {
       "k": "Measure both distances from $C(3, 5)$: $\\sqrt{9 + 16} = 5$ and $\\sqrt{25 + 0} = 5$."
      }
     ],
     "ans": "$k = 5$"
    }
   ],
   "marks": 5,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "u8-a-s-f4",
   "type": "frq",
   "level": "On-level",
   "title": "From a point to a line",
   "stem": "$P$ is $(9, 2)$ and the line $L$ is $y = 3x - 5$.\n\n[[plot -6 14 -4 11 | grid | line 3,-5 | pt 9,2 e P | name 5.2,9 L]]",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find the point of $L$ that is nearest to $P$.",
     "sol": [
      {
       "p": "Go from $P$ at a right angle to $L$, and find where you arrive."
      },
      {
       "w": "$y - 2 = -\\dfrac13(x - 9)$",
       "r": "The slope is the opposite reciprocal of $3$.",
       "m": "M1",
       "rules": [
        [
         "Perpendicular lines",
         "$m_1 \\times m_2 = -1$",
         "$3 \\times \\left(-\\dfrac13\\right) = -1$"
        ]
       ],
       "y": "A quarter turn swaps the rise and the run and changes one sign, so $\\dfrac{p}{q}$ becomes $-\\dfrac{q}{p}$."
      },
      {
       "w": "$3x - 5 = -\\dfrac13 x + 5$",
       "r": "Set the two values of $y$ equal.",
       "m": "M1",
       "rules": [
        [
         "Intersections",
         "$f(x) = g(x)$ where the two graphs meet; the solutions are the $x$-values",
         "$L$ and the perpendicular"
        ]
       ],
       "y": "At a meeting point both graphs have the same height for the same input."
      },
      {
       "w": "$x = 3$ and $y = 4$, so the point is $(3, 4)$",
       "r": "$\\dfrac{10}{3}x = 10$.",
       "m": "A1"
      },
      {
       "k": "$3 \\times 3 - 5 = 4$, so the point is on $L$."
      }
     ],
     "ans": "$(3, 4)$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the distance from $P$ to $L$ in simplest radical form.",
     "sol": [
      {
       "p": "Measure from $P$ to the point in (a)."
      },
      {
       "w": "$\\sqrt{(9 - 3)^2 + (2 - 4)^2} = \\sqrt{40}$",
       "r": "$36 + 4$.",
       "m": "M1",
       "rules": [
        [
         "Distance from a point to a line",
         "the length of the perpendicular segment from the point to the line",
         "the path ends at $(3, 4)$"
        ]
       ],
       "y": "Any other path to the line is the hypotenuse of a right triangle with this segment as a leg, so it is longer."
      },
      {
       "w": "$2\\sqrt{10}$",
       "r": "$40 = 4 \\times 10$.",
       "m": "A1"
      },
      {
       "f": "[[plot -6 14 -4 11 | grid | line 3,-5 | seg 9,2 3,4 cc | pt 9,2 e P | pt 3,4 nw (3, 4)]]",
       "c": ""
      },
      {
       "k": "Another point of $L$, $(4, 7)$, is $\\sqrt{25 + 25} = \\sqrt{50}$ away, which is farther."
      }
     ],
     "ans": "$2\\sqrt{10}$"
    }
   ],
   "marks": 5,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "u8-a-s-f5",
   "type": "frq",
   "level": "On-level",
   "title": "A hidden circle",
   "stem": "A circle has the equation $x^2 + y^2 - 2x + 10y + 10 = 0$.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find the center and the radius.",
     "sol": [
      {
       "p": "Group the terms with $x$ and the terms with $y$. Then complete both squares."
      },
      {
       "w": "$(x^2 - 2x) + (y^2 + 10y) = -10$",
       "r": "Move the $10$ to the right.",
       "m": "M1"
      },
      {
       "w": "$(x - 1)^2 + (y + 5)^2 = -10 + 1 + 25 = 16$",
       "r": "Add $1$ and $25$ to both sides.",
       "m": "M1",
       "rules": [
        [
         "Completing the square",
         "$x^2 + bx + \\left(\\dfrac{b}{2}\\right)^2 = \\left(x + \\dfrac{b}{2}\\right)^2$",
         "halves of $-2$ and $10$ are $-1$ and $5$"
        ]
       ],
       "y": "A square of side $x + \\tfrac b2$ is made of $x^2$, two strips of $\\tfrac b2$ by $x$, and a corner square of side $\\tfrac b2$."
      },
      {
       "w": "center $(1, -5)$, radius $4$",
       "r": "Compare with the general form.",
       "m": "A1",
       "rules": [
        [
         "Equation of a circle",
         "$(x - h)^2 + (y - k)^2 = r^2$ has center $(h, k)$ and radius $r$",
         "$h = 1$, $k = -5$, $r^2 = 16$"
        ]
       ],
       "y": "It says that the distance from $(x, y)$ to the center is $r$, with both sides squared."
      },
      {
       "k": "The point $(5, -5)$ is $4$ from the center and fits: $25 + 25 - 10 - 50 + 10 = 0$."
      }
     ],
     "ans": "Center $(1, -5)$, radius $4$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Is the point $(4, -2)$ inside, on or outside the circle?",
     "sol": [
      {
       "p": "Compare its distance from the center with the radius."
      },
      {
       "w": "$(4 - 1)^2 + (-2 + 5)^2 = 18$",
       "r": "The square of the distance.",
       "m": "M1",
       "rules": [
        [
         "Distance formula",
         "$d = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$",
         "$(1, -5)$ and $(4, -2)$"
        ]
       ],
       "y": "The two differences are the legs of a right triangle, and the distance is its hypotenuse."
      },
      {
       "w": "$18 > 16$, so it is outside",
       "r": "Farther than the radius.",
       "m": "A1"
      },
      {
       "k": "$\\sqrt{18} \\approx 4.24$, only a little more than $4$."
      }
     ],
     "ans": "Outside"
    }
   ],
   "marks": 5,
   "pages": [
    5
   ],
   "calc": true
  },
  {
   "id": "u8-a-s-f6",
   "type": "frq",
   "level": "On-level",
   "title": "Tangent at a point",
   "stem": "A circle has the center $C(-1, 3)$ and goes through $T(1, 7)$.\n\n[[plot -10 10 -4 11 | grid | fn 3+sqrt(20-(x+1)^2) ; -5.47213 3.47213 | fn 3-sqrt(20-(x+1)^2) ; -5.47213 3.47213 | seg -1,3 1,7 cc | tag -1,3 sw C | tag 1,7 ne T]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the equation of the circle.",
     "sol": [
      {
       "p": "You have the center, so find the square of the radius $CT$."
      },
      {
       "w": "$CT^2 = 2^2 + 4^2 = 20$",
       "r": "From $C$ to $T$: right $2$ and up $4$.",
       "m": "M1",
       "rules": [
        [
         "Distance formula",
         "$d = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$",
         "$(-1, 3)$ and $(1, 7)$"
        ]
       ],
       "y": "The two differences are the legs of a right triangle, and the distance is its hypotenuse."
      },
      {
       "w": "$(x + 1)^2 + (y - 3)^2 = 20$",
       "r": "Put in the center.",
       "m": "A1",
       "rules": [
        [
         "Equation of a circle",
         "$(x - h)^2 + (y - k)^2 = r^2$ has center $(h, k)$ and radius $r$",
         "$h = -1$, $k = 3$, $r^2 = 20$"
        ]
       ],
       "y": "It says that the distance from $(x, y)$ to the center is $r$, with both sides squared."
      },
      {
       "k": "The opposite point $(-3, -1)$ also fits: $4 + 16 = 20$."
      }
     ],
     "ans": "$(x + 1)^2 + (y - 3)^2 = 20$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Find the equation of the tangent at $T$.",
     "sol": [
      {
       "p": "The tangent goes through $T$ at a right angle to the radius."
      },
      {
       "w": "slope of $CT$: $\\dfrac42 = 2$",
       "r": "Rise over run.",
       "m": "M1",
       "rules": [
        [
         "Slope",
         "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
         "$C$ and $T$"
        ]
       ],
       "y": "Slope is the change in $y$ for each step of $1$ in $x$, so share the total change in $y$ over the total change in $x$."
      },
      {
       "w": "slope of the tangent: $-\\dfrac12$",
       "r": "Opposite reciprocal.",
       "m": "A1",
       "rules": [
        [
         "Tangent and radius",
         "a tangent to a circle is perpendicular to the radius at the point of contact",
         "$2 \\times \\left(-\\dfrac12\\right) = -1$"
        ]
       ],
       "y": "The radius to that point is the shortest path from the center to the line, and the shortest path meets a line at a right angle."
      },
      {
       "w": "$y - 7 = -\\dfrac12(x - 1)$",
       "r": "Put in $T$.",
       "m": "A1",
       "rules": [
        [
         "Point-slope form",
         "$y - y_1 = m(x - x_1)$",
         "$(1, 7)$, slope $-\\dfrac12$"
        ]
       ],
       "y": "The slope from $(x_1, y_1)$ to any point $(x, y)$ on the line is $\\dfrac{y - y_1}{x - x_1} = m$. Multiply across."
      },
      {
       "f": "[[plot -10 10 -4 11 | grid | fn 3+sqrt(20-(x+1)^2) ; -5.47213 3.47213 | fn 3-sqrt(20-(x+1)^2) ; -5.47213 3.47213 | line -0.5,7.5 | seg -1,3 1,7 cc | tag -1,3 sw C | tag 1,7 ne T]]",
       "c": ""
      },
      {
       "k": "The point $(3, 6)$ of the tangent has the squared distance $16 + 9 = 25$ from $C$, so it is outside the circle."
      }
     ],
     "ans": "$y - 7 = -\\dfrac12(x - 1)$"
    }
   ],
   "marks": 5,
   "pages": [
    6
   ],
   "calc": true
  },
  {
   "id": "u8-a-s-f7",
   "type": "frq",
   "level": "On-level",
   "title": "Alternate angles",
   "stem": "The two lines are parallel.\n\n[[geo auto 300 200 | seg 0,0 10,0 | seg 0,4 10,4 | seg 2.33,-2.5 4.742,6.5 | para 8,0 10,0 | para 8,4 10,4 | ang 3,0 10,0 4.072,4 (3x + 15)° | ang 4.072,4 0,4 3,0 (5x − 25)°]]",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find $x$ and the size of the two marked angles.",
     "sol": [
      {
       "p": "The marked angles are on opposite sides of the slanted line and between the parallels, so they are equal."
      },
      {
       "w": "$3x + 15 = 5x - 25$",
       "r": "Set the two expressions equal.",
       "m": "M1",
       "rules": [
        [
         "Alternate angles",
         "a line crossing two parallel lines makes equal alternate angles",
         "the two marked angles"
        ]
       ],
       "y": "A straight line meets two parallels at the same slant, so the angles on opposite sides of it match."
      },
      {
       "w": "$40 = 2x$, so $x = 20$",
       "r": "Subtract $3x$, add $25$, then divide by $2$.",
       "m": "A1"
      },
      {
       "w": "$3(20) + 15 = 75^\\circ$",
       "r": "Put $x = 20$ into one of the angles.",
       "m": "A1"
      },
      {
       "k": "The other expression gives $5(20) - 25 = 75$ too."
      }
     ],
     "ans": "$x = 20$, both angles $75^\\circ$"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "Find the other angle that makes a straight line with the lower marked angle.",
     "sol": [
      {
       "p": "The two angles sit side by side on one straight line."
      },
      {
       "f": "[[geo auto 250 190 | seg -4.5,1.6 4.5,1.6 | seg -4.5,-1.6 4.5,-1.6 | seg -0.777,-2.9 0.777,2.9 | para 3.3,1.6 4.5,1.6 | para 3.3,-1.6 4.5,-1.6 | ang -0.429,-1.6 4.5,-1.6 0.777,2.9 75° | ang -0.429,-1.6 -4.5,-1.6 0.777,2.9 ?]]",
       "c": ""
      },
      {
       "w": "$180^\\circ - 75^\\circ = 105^\\circ$",
       "r": "Take $75^\\circ$ from the straight line.",
       "m": "A1",
       "rules": [
        [
         "Angles on a straight line",
         "angles side by side on a straight line add to $180^\\circ$",
         "next to $75^\\circ$"
        ]
       ],
       "y": "A straight line is half of a full turn of $360^\\circ$."
      },
      {
       "k": "One angle is acute and its neighbor obtuse, as in the picture."
      }
     ],
     "ans": "$105^\\circ$"
    }
   ],
   "marks": 4,
   "pages": [
    7
   ],
   "calc": true
  },
  {
   "id": "u8-a-s-f8",
   "type": "frq",
   "level": "On-level",
   "title": "Similar pentagons",
   "stem": "Two pentagons are similar. A side of the small one is $5$ cm and the matching side of the large one is $15$ cm. The small pentagon has a perimeter of $22$ cm and an area of $35$ cm².\n\n[[geo auto 320 180 | poly 1,0 4,0 5,2.6 2.5,4.4 0,2.6 | side 4,0 1,0 5 cm | name 2.5,2.2 35 cm² | poly 9,0 18,0 21,7.8 13.5,13.2 6,7.8 | side 18,0 9,0 15 cm]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the perimeter of the large pentagon.",
     "sol": [
      {
       "p": "Find how many times longer the large sides are, then use that on the perimeter."
      },
      {
       "w": "Scale factor $= \\dfrac{15}{5} = 3$",
       "r": "Divide the matching sides.",
       "m": "M1",
       "rules": [
        [
         "Similar figures",
         "matching angles are equal, and matching sides have one common ratio",
         "one factor for every side"
        ]
       ],
       "y": "One figure is an enlargement of the other, so the same scale factor works on every side."
      },
      {
       "w": "$22 \\times 3 = 66$ cm",
       "r": "Multiply the perimeter by the factor.",
       "m": "A1",
       "rules": [
        [
         "Perimeters of similar figures",
         "new perimeter $=$ scale factor $\\times$ old perimeter",
         "the factor is $3$"
        ]
       ],
       "y": "Every side is multiplied by the scale factor, so their sum is multiplied by it too."
      },
      {
       "k": "The perimeter tripled from $22$, just as the side tripled from $5$."
      }
     ],
     "ans": "$66$ cm"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the area of the large pentagon.",
     "sol": [
      {
       "p": "Area is not a length, so the factor $3$ is needed twice."
      },
      {
       "w": "$35 \\times 3^2$",
       "r": "Multiply the area by the square of the factor.",
       "m": "M1",
       "rules": [
        [
         "Areas of similar figures",
         "new area $=$ (scale factor)$^2 \\times$ old area",
         "$3^2 = 9$"
        ]
       ],
       "y": "An area has two directions, length and width, and both are multiplied by the scale factor."
      },
      {
       "w": "$315$ cm²",
       "r": "Work out the product.",
       "m": "A1"
      },
      {
       "k": "$315 \\div 35 = 9$, not $3$."
      }
     ],
     "ans": "$315$ cm²"
    }
   ],
   "marks": 4,
   "pages": [
    8
   ],
   "calc": true
  },
  {
   "id": "u8-a-s-f9",
   "type": "frq",
   "level": "On-level",
   "title": "Inside a rhombus",
   "stem": "$ABCD$ is a rhombus. Its diagonals cross at $E$. The angle $DAB$ is $70^\\circ$.\n\n[[geo auto 280 210 | poly 0,0 8.192,-5.736 16.383,0 8.192,5.736 | seg 0,0 16.383,0 | seg 8.192,-5.736 8.192,5.736 | arc 0,0 8.192,-5.736 8.192,5.736 | tag 0,0 w A | tag 8.192,-5.736 s B | tag 16.383,0 e C | tag 8.192,5.736 n D | tag 8.8,0.4 ne E]]",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find the angles $EAB$ and $ABE$.",
     "sol": [
      {
       "p": "The diagonals of a rhombus are lines of symmetry, and they are perpendicular."
      },
      {
       "w": "$EAB = 70^\\circ \\div 2 = 35^\\circ$",
       "r": "$AC$ cuts the angle at $A$ in half.",
       "m": "A1",
       "rules": [
        [
         "Congruent figures",
         "matching sides are equal, and matching angles are equal",
         "triangles $EAB$ and $EAD$"
        ]
       ],
       "y": "A congruent figure is an exact copy. Moving, turning or flipping it changes no length and no angle."
      },
      {
       "w": "$AEB = 90^\\circ$",
       "r": "The diagonals cross at a right angle.",
       "m": "M1",
       "rules": [
        [
         "Diagonals of a quadrilateral",
         "bisect each other: parallelogram; also equal: rectangle; also perpendicular: rhombus; all three: square",
         "perpendicular in a rhombus"
        ]
       ],
       "y": "Each extra property makes the four small triangles more alike."
      },
      {
       "w": "$ABE = 180^\\circ - 90^\\circ - 35^\\circ = 55^\\circ$",
       "r": "Third angle of the triangle.",
       "m": "A1",
       "rules": [
        [
         "Angle sum of a triangle",
         "$A + B + C = 180^\\circ$",
         "$90^\\circ$ and $35^\\circ$"
        ]
       ],
       "y": "A line through one corner, parallel to the opposite side, shows the three angles fitting together into a straight line."
      },
      {
       "k": "The whole angle at $B$ is $110^\\circ$, and $70^\\circ + 110^\\circ = 180^\\circ$."
      }
     ],
     "ans": "$35^\\circ$ and $55^\\circ$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "$AE = 3x + 1$ and $AC = 8x - 10$, in centimeters. Find $x$.",
     "sol": [
      {
       "p": "$E$ is the midpoint of $AC$, so $AC$ is twice $AE$."
      },
      {
       "w": "$8x - 10 = 2(3x + 1)$",
       "r": "Write the equation.",
       "m": "M1",
       "rules": [
        [
         "Parallelogram properties",
         "opposite sides are equal and parallel, opposite angles are equal, and the diagonals bisect each other",
         "the diagonals bisect each other"
        ]
       ],
       "y": "One diagonal cuts it into two congruent triangles."
      },
      {
       "w": "$x = 6$",
       "r": "$2x = 12$.",
       "m": "A1"
      },
      {
       "k": "With $x = 6$, half of the diagonal is $19$ and the whole diagonal is $38$."
      }
     ],
     "ans": "$x = 6$"
    }
   ],
   "marks": 5,
   "pages": [
    9
   ],
   "calc": false
  },
  {
   "id": "u8-a-s-f10",
   "type": "frq",
   "level": "On-level",
   "title": "Hexagon angles",
   "stem": "Five angles of a hexagon measure $100^\\circ$, $105^\\circ$, $125^\\circ$, $130^\\circ$ and $140^\\circ$.\n\n[[geo auto 240 210 | poly 0,0 5,0 7.5,4 5,8 0,8.5 -2.5,4 | name 2.5,4 6 sides]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the sum of the interior angles of a hexagon.",
     "sol": [
      {
       "p": "A hexagon has $6$ sides, which gives $4$ triangles' worth of angle."
      },
      {
       "f": "[[geo auto 220 200 | poly 0,0 5,0 7.5,4 5,8 0,8.5 -2.5,4 | dash 0,0 7.5,4 | dash 0,0 5,8 | dash 0,0 0,8.5]]",
       "c": "Lines from one corner cut the hexagon into $4$ triangles."
      },
      {
       "w": "$(6 - 2) \\cdot 180^\\circ$",
       "r": "Use $6$ sides.",
       "m": "M1",
       "rules": [
        [
         "Angle sum of a polygon",
         "$S = 180^\\circ (n - 2)$",
         "$6$ sides"
        ]
       ],
       "y": "Diagonals from one corner cut a shape with $n$ sides into $n - 2$ triangles."
      },
      {
       "w": "$720^\\circ$",
       "r": "Work out the product.",
       "m": "A1"
      },
      {
       "k": "A regular hexagon has six angles of $120^\\circ$, which is the same total."
      }
     ],
     "ans": "$720^\\circ$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the sixth angle.",
     "sol": [
      {
       "p": "The sixth angle is whatever is left of $720^\\circ$."
      },
      {
       "w": "$720 - (100 + 105 + 125 + 130 + 140)$",
       "r": "Take the five known angles from the sum.",
       "m": "M1"
      },
      {
       "w": "$720 - 600 = 120^\\circ$",
       "r": "Work out the difference.",
       "m": "A1"
      },
      {
       "k": "Adding $120$ to the other five brings the total back to $720$."
      }
     ],
     "ans": "$120^\\circ$"
    }
   ],
   "marks": 4,
   "pages": [
    10
   ],
   "calc": true
  },
  {
   "id": "u8-a-s-f11",
   "type": "frq",
   "level": "On-level",
   "title": "A window",
   "stem": "A window is a rectangle $1.2$ m wide and $1.5$ m high, with a half circle on top.\n\n[[geo auto 200 260 | plain 1.200,1.500 1.197,1.563 1.187,1.625 1.171,1.685 1.148,1.744 1.120,1.800 1.085,1.853 1.046,1.901 1.001,1.946 0.953,1.985 0.900,2.020 0.844,2.048 0.785,2.071 0.725,2.087 0.663,2.097 0.600,2.100 0.537,2.097 0.475,2.087 0.415,2.071 0.356,2.048 0.300,2.020 0.247,1.985 0.199,1.946 0.154,1.901 0.115,1.853 0.080,1.800 0.052,1.744 0.029,1.685 0.013,1.625 0.003,1.563 0.000,1.500 0,0 1.2,0 | dash 0,1.5 1.2,1.5 | side 1.2,0 0,0 1.2 m | side 0,1.5 0,0 1.5 m]]",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find the area of the window.",
     "sol": [
      {
       "p": "Add the rectangle and the half circle. The width is the diameter."
      },
      {
       "w": "rectangle: $1.2 \\times 1.5 = 1.8$ m²",
       "r": "Width times height.",
       "m": "A1",
       "rules": [
        [
         "Area of a rectangle",
         "$A = lw$",
         "$1.2$ by $1.5$"
        ]
       ],
       "y": "The unit squares fit in $w$ rows of $l$ squares each."
      },
      {
       "w": "half circle: $\\dfrac12 \\pi (0.6)^2 \\approx 0.565$ m²",
       "r": "The radius is half of $1.2$.",
       "m": "M1",
       "rules": [
        [
         "Area of a circle",
         "$A = \\pi r^2$, where $r$ is the radius",
         "$r = 0.6$, one half"
        ]
       ],
       "y": "Cutting a circle into thin slices and fitting them together makes almost a rectangle $r$ high and $\\pi r$ long."
      },
      {
       "w": "$2.37$ m²",
       "r": "Add, then round to $3$ significant figures.",
       "m": "A1"
      },
      {
       "k": "A rectangle around the whole window, $1.2 \\times 2.1 = 2.52$ m², is a little larger."
      }
     ],
     "ans": "$2.37$ m²"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the length of the frame around the outside.",
     "sol": [
      {
       "p": "The frame has three straight sides and a half circle. The dashed line is not part of it."
      },
      {
       "w": "$1.5 + 1.2 + 1.5 + \\dfrac12 \\times 2\\pi(0.6)$",
       "r": "Three sides and the arc.",
       "m": "M1",
       "rules": [
        [
         "Circumference",
         "$C = \\pi d = 2\\pi r$",
         "$r = 0.6$, one half"
        ]
       ],
       "y": "$\\pi$ is the number of diameters that fit once round any circle."
      },
      {
       "w": "$6.08$ m",
       "r": "$4.2 + 1.885$, to $3$ significant figures.",
       "m": "A1"
      },
      {
       "k": "The arc, about $1.9$ m, is longer than the width of $1.2$ m that it covers."
      }
     ],
     "ans": "$6.08$ m"
    }
   ],
   "marks": 5,
   "pages": [
    11
   ],
   "calc": true
  },
  {
   "id": "u8-a-s-f12",
   "type": "frq",
   "level": "On-level",
   "title": "Two points in space",
   "stem": "$P$ is $(2, -1, 4)$ and $Q$ is $(6, 3, -3)$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the distance $PQ$.",
     "sol": [
      {
       "p": "Find the change in each coordinate. Watch the negative numbers."
      },
      {
       "w": "$\\sqrt{4^2 + 4^2 + (-7)^2}$",
       "r": "$6 - 2$, $3 + 1$, $-3 - 4$.",
       "m": "M1",
       "rules": [
        [
         "Distance in three dimensions",
         "$d = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2 + (z_2 - z_1)^2}$",
         "$(2, -1, 4)$ and $(6, 3, -3)$"
        ]
       ],
       "y": "It is the Pythagorean theorem used twice: first across the floor, then up."
      },
      {
       "w": "$\\sqrt{81} = 9$",
       "r": "$16 + 16 + 49$.",
       "m": "A1"
      },
      {
       "k": "$9$ is more than the largest change, $7$, and less than the sum of the changes, $15$."
      }
     ],
     "ans": "$9$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the midpoint of $PQ$.",
     "sol": [
      {
       "p": "Take the mean in each of the three directions."
      },
      {
       "w": "$\\left(\\dfrac{2 + 6}{2}, \\dfrac{-1 + 3}{2}, \\dfrac{4 - 3}{2}\\right)$",
       "r": "Add and halve.",
       "m": "M1",
       "rules": [
        [
         "Midpoint in three dimensions",
         "$M = \\left(\\dfrac{x_1 + x_2}{2}, \\dfrac{y_1 + y_2}{2}, \\dfrac{z_1 + z_2}{2}\\right)$",
         "$(2, -1, 4)$ and $(6, 3, -3)$"
        ]
       ],
       "y": "The middle is halfway in each of the three directions."
      },
      {
       "w": "$(4, 1, 0.5)$",
       "r": "Work out each one.",
       "m": "A1"
      },
      {
       "k": "From $P$ the step is $(2, 2, -3.5)$, half of $(4, 4, -7)$."
      }
     ],
     "ans": "$(4, 1, 0.5)$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "$R$ is $(6, 3, 4)$. Show that the angle $PRQ$ is a right angle.",
     "sol": [
      {
       "p": "Find the squares of $PR$ and $RQ$, and compare with $PQ^2$."
      },
      {
       "w": "$PR^2 = 16 + 16 + 0 = 32$ and $RQ^2 = 0 + 0 + 49 = 49$",
       "r": "$R$ is straight above $Q$.",
       "m": "M1",
       "rules": [
        [
         "Distance in three dimensions",
         "$d = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2 + (z_2 - z_1)^2}$",
         "$PR$ and $RQ$, squared"
        ]
       ],
       "y": "It is the Pythagorean theorem used twice: first across the floor, then up."
      },
      {
       "w": "$32 + 49 = 81 = PQ^2$",
       "r": "So the angle at $R$ is $90^\\circ$.",
       "m": "A1",
       "rules": [
        [
         "Pythagorean converse",
         "if $a^2 + b^2 = c^2$ for the longest side $c$, the triangle has a right angle",
         "$PR^2 + RQ^2 = PQ^2$"
        ]
       ],
       "y": "Only a right angle makes the squares balance. A wider angle makes $c^2$ too big and a sharper one too small."
      },
      {
       "k": "$PR$ is horizontal and $RQ$ is vertical, so they have to be perpendicular."
      }
     ],
     "ans": "$PR^2 + RQ^2 = PQ^2$ (AG)"
    }
   ],
   "marks": 6,
   "pages": [
    12
   ],
   "calc": true
  },
  {
   "id": "u8-a-s-f13",
   "type": "frq",
   "level": "On-level",
   "title": "A water tank",
   "stem": "A water tank is a cylinder with radius $2$ m and height $5$ m, with a half sphere of radius $2$ m underneath.\n\n[[solid cyl 2 5 | r 2 m | h 5 m | hemi 2 | r 2 m]]",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find the volume of the tank to the nearest tenth of a cubic meter.",
     "sol": [
      {
       "p": "The tank is two solids joined, so add their volumes."
      },
      {
       "w": "$\\pi (2)^2 (5) = 20\\pi$",
       "r": "Find the volume of the cylinder.",
       "m": "M1",
       "rules": [
        [
         "Cylinder volume",
         "$V = \\pi r^2 h$",
         "$r = 2$, $h = 5$"
        ]
       ],
       "y": "A cylinder is a stack of identical circles: the base area $\\pi r^2$, repeated up through the height $h$."
      },
      {
       "w": "$\\dfrac23 \\pi (2)^3 = \\dfrac{16\\pi}{3}$",
       "r": "Find the volume of the half sphere.",
       "m": "M1",
       "rules": [
        [
         "Hemisphere volume",
         "$V = \\dfrac23 \\pi r^3$",
         "$r = 2$"
        ]
       ],
       "y": "A half sphere is half of $\\dfrac43 \\pi r^3$."
      },
      {
       "w": "$20\\pi + \\dfrac{16\\pi}{3} = \\dfrac{76\\pi}{3} \\approx 79.6$ m³",
       "r": "Add and round.",
       "m": "A1",
       "rules": [
        [
         "Composite solid",
         "volume of the whole $=$ sum of its parts, with any hole taken away",
         "a cylinder and a half sphere"
        ]
       ],
       "y": "Parts that do not overlap fill the space once each."
      },
      {
       "k": "A cylinder $6.33$ m tall with radius $2$ m holds the same amount."
      }
     ],
     "ans": "$79.6$ m³"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "One cubic meter is $1000$ liters. How many liters does the tank hold, to the nearest thousand?",
     "sol": [
      {
       "p": "Each cubic meter is worth $1000$ liters, so multiply."
      },
      {
       "w": "$\\dfrac{76\\pi}{3} \\times 1000 \\approx 79\\,587$",
       "r": "Multiply the unrounded volume by $1000$.",
       "m": "M1",
       "rules": [
        [
         "Conversion factor",
         "$\\dfrac{\\text{an amount}}{\\text{the same amount in another unit}} = 1$",
         "$\\dfrac{1000 \\text{ L}}{1 \\text{ m}^3}$"
        ]
       ],
       "y": "Multiplying by $1$ changes the unit and not the size. Since $60$ min is $1$ h, $\\dfrac{60 \\text{ min}}{1 \\text{ h}} = 1$."
      },
      {
       "w": "$80\\,000$ L",
       "r": "Round to the nearest thousand.",
       "m": "A1"
      },
      {
       "k": "$80$ m³ would be $80\\,000$ L, and the tank is just under $80$ m³."
      }
     ],
     "ans": "$80\\,000$ L"
    }
   ],
   "marks": 5,
   "pages": [
    13
   ],
   "calc": true
  },
  {
   "id": "u8-a-s-f14",
   "type": "frq",
   "level": "On-level",
   "title": "A cuboid",
   "stem": "A cuboid is $12$ cm by $5$ cm by $9$ cm high.\n\n[[solid box 12 5 9 | w 12 cm | d 5 cm | h 9 cm]]",
   "parts": [
    {
     "label": "a",
     "marks": 4,
     "text": "Find the angle between the space diagonal and the base.",
     "sol": [
      {
       "p": "The angle is between the space diagonal and its shadow, the base diagonal. Find that diagonal first."
      },
      {
       "f": "[[geo auto | poly 0,0 13,0 13,9 | rt 13,0 0,0 13,9 | side 13,0 0,0 base diagonal | side 13,9 13,0 9 cm | ang 0,0 13,9 13,0 θ]]",
       "c": "Let $\\theta$ be the angle between the space diagonal and the base."
      },
      {
       "w": "Base diagonal $\\sqrt{144 + 25} = 13$ cm",
       "r": "Use the $12$ cm and $5$ cm edges of the base.",
       "m": "M1A1",
       "rules": [
        [
         "Pythagorean theorem",
         "$a^2 + b^2 = c^2$, where $c$ is the hypotenuse",
         "the legs are $12$ and $5$"
        ]
       ],
       "y": "The squares built on the two legs have together the same area as the square on the hypotenuse: $9 + 16 = 25$."
      },
      {
       "w": "$\\tan\\theta = \\dfrac{9}{13}$ so $\\theta = 34.7^\\circ$",
       "r": "Divide the height by the base diagonal.",
       "m": "M1A1",
       "rules": [
        [
         "Tangent ratio",
         "$\\tan\\theta = \\dfrac{\\text{opposite}}{\\text{adjacent}}$",
         "opposite $9$, adjacent $13$"
        ],
        [
         "Inverse trigonometric ratio",
         "if $\\sin\\theta = k$, then $\\theta = \\sin^{-1}k$, and the same for $\\cos$ and $\\tan$",
         ""
        ]
       ],
       "y": "Tangent measures the steepness of a line at angle $\\theta$: rise over run. Every right triangle with that angle has the same steepness.\nThe inverse runs the ratio backwards: it takes the ratio of the sides and gives the acute angle that has it."
      },
      {
       "k": "The height $9$ is less than the base diagonal $13$, so the angle is below $45^\\circ$."
      }
     ],
     "ans": "$34.7^\\circ$"
    }
   ],
   "marks": 4,
   "pages": [
    14
   ],
   "calc": true
  },
  {
   "id": "u8-a-s-f15",
   "type": "frq",
   "level": "Multistage",
   "title": "The perpendicular bisector",
   "stem": "$A$ is $(-1, 6)$ and $B$ is $(7, 2)$.\n\n[[plot -3 10 -1 9 | grid | seg -1,6 7,2 cc | tag -1,6 w A | tag 7,2 e B]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the midpoint, $M$, of $AB$.",
     "sol": [
      {
       "p": "The midpoint averages the two ends in each direction."
      },
      {
       "w": "Midpoint $= \\left(\\dfrac{-1 + 7}{2}, \\dfrac{6 + 2}{2}\\right)$",
       "r": "Put in the two ends.",
       "m": "M1",
       "rules": [
        [
         "Midpoint formula",
         "$M = \\left(\\dfrac{x_1 + x_2}{2}, \\dfrac{y_1 + y_2}{2}\\right)$",
         "$A(-1, 6)$ and $B(7, 2)$"
        ]
       ],
       "y": "The midpoint is halfway across and halfway up, so each of its coordinates is the mean of the two ends."
      },
      {
       "w": "$M = (3, 4)$",
       "r": "Work out each mean.",
       "m": "A1"
      },
      {
       "k": "From $A$ to $M$ is $4$ right and $2$ down, and so is $M$ to $B$."
      }
     ],
     "ans": "$(3, 4)$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the slope of $AB$.",
     "sol": [
      {
       "p": "Slope is the change in height over the change across, from $A$ to $B$."
      },
      {
       "w": "Slope of $AB = \\dfrac{2 - 6}{7 - (-1)}$",
       "r": "Put in both points.",
       "m": "M1",
       "rules": [
        [
         "Slope",
         "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
         "$A(-1, 6)$ and $B(7, 2)$"
        ]
       ],
       "y": "Slope is the change in $y$ for each step of $1$ in $x$, so share the total change in $y$ over the total change in $x$."
      },
      {
       "w": "Slope of $AB = \\dfrac{-4}{8} = -\\dfrac{1}{2}$",
       "r": "Reduce the fraction.",
       "m": "A1"
      },
      {
       "k": "The segment falls as it goes right, so a negative slope fits."
      }
     ],
     "ans": "$-\\dfrac{1}{2}$"
    },
    {
     "label": "c",
     "marks": 3,
     "text": "Find the equation of the line through $M$ that is perpendicular to $AB$.",
     "sol": [
      {
       "p": "The line wanted is at right angles to $AB$ and passes through the middle found in part (a)."
      },
      {
       "w": "Perpendicular slope $= 2$",
       "r": "Take the negative reciprocal of $-\\tfrac12$.",
       "m": "A1",
       "rules": [
        [
         "Perpendicular lines",
         "$m_1 \\times m_2 = -1$",
         "$-\\tfrac12 \\times 2 = -1$"
        ]
       ],
       "y": "A quarter turn swaps the rise and the run and changes one sign, so $\\dfrac{p}{q}$ becomes $-\\dfrac{q}{p}$."
      },
      {
       "w": "$y - 4 = 2(x - 3)$",
       "r": "Use the point $M(3, 4)$.",
       "m": "M1",
       "rules": [
        [
         "Point-slope form",
         "$y - y_1 = m(x - x_1)$",
         "$m = 2$, $x_1 = 3$ and $y_1 = 4$"
        ]
       ],
       "y": "The slope from $(x_1, y_1)$ to any point $(x, y)$ on the line is $\\dfrac{y - y_1}{x - x_1} = m$. Multiply across."
      },
      {
       "w": "$y = 2x - 2$",
       "r": "Expand, then add $4$.",
       "m": "A1",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "$2$ multiplies $x - 3$"
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "k": "At $x = 3$ the equation gives $4$, so it passes through $M$."
      }
     ],
     "ans": "$y = 2x - 2$"
    },
    {
     "label": "d",
     "marks": 3,
     "text": "$C(5, 8)$ is on this line. Show that $C$ is the same distance from $A$ and $B$.",
     "sol": [
      {
       "p": "\"The same distance\" is a claim about two lengths, so work out both and compare."
      },
      {
       "w": "$CA = \\sqrt{(5 + 1)^2 + (8 - 6)^2} = \\sqrt{36 + 4} = \\sqrt{40}$",
       "r": "Find the distance to $A$.",
       "m": "M1",
       "rules": [
        [
         "Distance formula",
         "$d = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$",
         "from $C(5, 8)$ to $A(-1, 6)$"
        ]
       ],
       "y": "The two differences are the legs of a right triangle, and the distance is its hypotenuse."
      },
      {
       "w": "$CB = \\sqrt{(5 - 7)^2 + (8 - 2)^2} = \\sqrt{4 + 36} = \\sqrt{40}$",
       "r": "Do the same with $B$.",
       "m": "A1",
       "rules": [
        [
         "Distance formula",
         "$d = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$",
         "from $C(5, 8)$ to $B(7, 2)$"
        ]
       ],
       "y": "The two differences are the legs of a right triangle, and the distance is its hypotenuse."
      },
      {
       "w": "$CA = CB$",
       "r": "Compare: both distances are $\\sqrt{40}$.",
       "m": "R1"
      },
      {
       "f": "[[plot -3 10 -2 10 | grid | seg -1,6 7,2 cc | dash 2,-2 | seg -1,6 5,8 | seg 5,8 7,2 | pt 3,4 sw M | pt 5,8 e C | tag -1,6 w A | tag 7,2 e B]]",
       "c": "The dashed line is the perpendicular bisector."
      },
      {
       "k": "The steps from $C$ are $6$ across, $2$ down and $2$ across, $6$ down: the same two numbers swapped."
      }
     ],
     "ans": "$CA = CB = \\sqrt{40}$ (AG)"
    }
   ],
   "marks": 10,
   "pages": [
    1,
    2,
    3
   ],
   "calc": true
  },
  {
   "id": "u8-a-s-f16",
   "type": "frq",
   "level": "Multistage",
   "title": "Two tangents from one point",
   "stem": "A circle with center $C$ has the equation $(x + 3)^2 + (y - 2)^2 = 36$. $P$ is $(5, 8)$. The tangents from $P$ touch the circle at $S$ and $T$.\n\n[[geo auto 290 270 | circ -3,2 6 | seg -3,2 -3,8 | seg -3,8 5,8 | seg -3,2 2.76,0.32 | seg 2.76,0.32 5,8 | dot -3,2 | dot 5,8 | dot -3,8 | dot 2.76,0.32 | tag -3,2 w C | tag 5,8 ne P | tag -3,8 n S | tag 2.76,0.32 se T]]",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Write the center and the radius, and find $CP$.",
     "sol": [
      {
       "p": "Read the equation first, then measure from $C$ to $P$."
      },
      {
       "w": "center $(-3, 2)$ and radius $6$",
       "r": "Compare with the general form.",
       "m": "A1",
       "rules": [
        [
         "Equation of a circle",
         "$(x - h)^2 + (y - k)^2 = r^2$ has center $(h, k)$ and radius $r$",
         "$h = -3$, $k = 2$, $r^2 = 36$"
        ]
       ],
       "y": "It says that the distance from $(x, y)$ to the center is $r$, with both sides squared."
      },
      {
       "w": "$CP = \\sqrt{8^2 + 6^2}$",
       "r": "From $(-3, 2)$ to $(5, 8)$.",
       "m": "M1",
       "rules": [
        [
         "Distance formula",
         "$d = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$",
         "$(-3, 2)$ and $(5, 8)$"
        ]
       ],
       "y": "The two differences are the legs of a right triangle, and the distance is its hypotenuse."
      },
      {
       "w": "$10$",
       "r": "$64 + 36 = 100$.",
       "m": "A1"
      },
      {
       "k": "$CP$ is more than the radius, so $P$ is outside the circle and has two tangents."
      }
     ],
     "ans": "$(-3, 2)$, radius $6$, $CP = 10$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the length of $PT$.",
     "sol": [
      {
       "p": "The angle at $T$ is a right angle, and $CP$ is the hypotenuse."
      },
      {
       "w": "$PT = \\sqrt{10^2 - 6^2}$",
       "r": "The radius is one leg.",
       "m": "M1",
       "rules": [
        [
         "Tangent and radius",
         "a tangent to a circle is perpendicular to the radius at the point of contact",
         "$CT \\perp PT$"
        ]
       ],
       "y": "The radius to that point is the shortest path from the center to the line, and the shortest path meets a line at a right angle."
      },
      {
       "w": "$8$",
       "r": "$\\sqrt{64}$.",
       "m": "A1"
      },
      {
       "k": "The upper tangent goes from $(-3, 8)$ to $(5, 8)$, and its length is also $8$."
      }
     ],
     "ans": "$8$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Find the area of the quadrilateral $PSCT$.",
     "sol": [
      {
       "p": "The line $CP$ cuts it into two congruent right triangles."
      },
      {
       "w": "$2 \\times \\dfrac12 \\times 6 \\times 8$",
       "r": "Each triangle has the legs $6$ and $8$.",
       "m": "M1",
       "rules": [
        [
         "Area of a triangle",
         "$A = \\dfrac12 bh$",
         "base $8$, height $6$"
        ]
       ],
       "y": "A triangle is half of a rectangle with the same base and height."
      },
      {
       "w": "$48$ square units",
       "r": "$6 \\times 8$.",
       "m": "A1"
      },
      {
       "k": "It is a kite with diagonals $CP = 10$ and $ST = 9.6$, and $\\dfrac12 \\times 10 \\times 9.6 = 48$."
      }
     ],
     "ans": "$48$ square units"
    }
   ],
   "marks": 7,
   "pages": [
    5,
    6,
    11
   ],
   "calc": true
  },
  {
   "id": "u8-a-s-f17",
   "type": "frq",
   "level": "Multistage",
   "title": "A container",
   "stem": "A container is a cuboid. One corner is at $O(0, 0, 0)$ and the opposite corner is at $G(9, 12, 8)$. The units are decimeters.\n\n[[geo auto 300 250 | poly 0,0 9,0 9,8 0,8 | seg 9,0 14.4,4.2 | seg 14.4,4.2 14.4,12.2 | seg 9,8 14.4,12.2 | seg 0,8 5.4,12.2 | seg 5.4,12.2 14.4,12.2 | dash 0,0 5.4,4.2 | dash 5.4,4.2 14.4,4.2 | dash 5.4,4.2 5.4,12.2 | bold 0,0 14.4,12.2 | side 9,0 0,0 9 | side 14.4,4.2 9,0 12 | side 0,8 0,0 8 | tag 0,0 sw O | tag 14.4,12.2 ne G]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the length of $OG$.",
     "sol": [
      {
       "p": "The changes from $O$ are the three edges."
      },
      {
       "w": "$\\sqrt{9^2 + 12^2 + 8^2}$",
       "r": "Square the edges and add.",
       "m": "M1",
       "rules": [
        [
         "Distance in three dimensions",
         "$d = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2 + (z_2 - z_1)^2}$",
         "$(0, 0, 0)$ and $(9, 12, 8)$"
        ]
       ],
       "y": "It is the Pythagorean theorem used twice: first across the floor, then up."
      },
      {
       "w": "$\\sqrt{289} = 17$ dm",
       "r": "$81 + 144 + 64$.",
       "m": "A1"
      },
      {
       "k": "The diagonal of the floor is $15$, and $15$, $8$, $17$ is a right triangle."
      }
     ],
     "ans": "$17$ dm"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Find the angle between $OG$ and the floor.",
     "sol": [
      {
       "p": "The shadow of $OG$ on the floor is the diagonal of the floor."
      },
      {
       "w": "floor diagonal: $\\sqrt{9^2 + 12^2} = 15$",
       "r": "From $O$ to the corner below $G$.",
       "m": "M1",
       "rules": [
        [
         "Pythagorean theorem",
         "$a^2 + b^2 = c^2$, where $c$ is the hypotenuse",
         "legs $9$ and $12$"
        ]
       ],
       "y": "The squares built on the two legs have together the same area as the square on the hypotenuse: $9 + 16 = 25$."
      },
      {
       "f": "[[geo auto 240 170 | poly 0,0 15,0 15,8 | rt 15,0 0,0 15,8 | side 15,0 0,0 15 | side 15,8 15,0 8 | side 0,0 15,8 17 | ang 0,0 15,0 15,8 θ | tag 0,0 sw O | tag 15,8 ne G]]",
       "c": "Let $\\theta$ be the angle."
      },
      {
       "w": "$\\tan\\theta = \\dfrac{8}{15}$",
       "r": "Opposite over adjacent.",
       "m": "M1",
       "rules": [
        [
         "Angle between a line and a plane",
         "the angle between the line and its projection (its shadow straight below) on the plane",
         "the line $OG$ and the floor"
        ]
       ],
       "y": "Of all the angles between the line and lines of the plane, this one is the smallest."
      },
      {
       "w": "$28.1^\\circ$",
       "r": "Inverse tangent.",
       "m": "A1"
      },
      {
       "k": "With the sine: $\\sin^{-1}\\left(\\dfrac{8}{17}\\right) \\approx 28.1^\\circ$."
      }
     ],
     "ans": "$28.1^\\circ$"
    },
    {
     "label": "c",
     "marks": 3,
     "text": "The container has no lid. Find the area of the material in square meters.",
     "sol": [
      {
       "p": "Add the floor and the four sides. Then change the unit."
      },
      {
       "w": "floor: $9 \\times 12 = 108$ dm²",
       "r": "There is no top.",
       "m": "M1",
       "rules": [
        [
         "Surface area of a prism",
         "$S =$ the sum of the areas of all the faces",
         "without one base"
        ]
       ],
       "y": "A net lays every face out flat, each one once."
      },
      {
       "w": "sides: $2(9 \\times 8) + 2(12 \\times 8) = 336$ dm²",
       "r": "Two pairs of equal sides.",
       "m": "M1"
      },
      {
       "w": "$444$ dm² $= 4.44$ m²",
       "r": "$1$ m² $= 100$ dm².",
       "m": "A1"
      },
      {
       "k": "The perimeter of the floor times the height is $42 \\times 8 = 336$ too."
      }
     ],
     "ans": "$4.44$ m²"
    }
   ],
   "marks": 8,
   "pages": [
    12,
    13,
    14
   ],
   "calc": true
  }
 ],
 "setb": [
  {
   "id": "u8-b-s-m1",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "Which point is $5$ units from $(1, 2)$?",
   "hint": "sketch",
   "opts": [
    {
     "t": "$(5, 3)$",
     "fb": "The two changes are not added.",
     "ok": false,
     "y": "The changes $4$ and $1$ add to $5$, but the straight distance is $\\sqrt{17}$."
    },
    {
     "t": "$(3, 5)$",
     "fb": "The two changes are not added.",
     "ok": false,
     "y": "The changes $2$ and $3$ add to $5$, but the straight distance is $\\sqrt{13}$."
    },
    {
     "t": "$(6, 7)$",
     "fb": "Use the distance formula.",
     "ok": false,
     "y": "Moved $5$ across and $5$ up. The straight distance is $\\sqrt{50}$, about $7.07$."
    },
    {
     "t": "$(-2, 6)$",
     "fb": "The changes are $-3$ and $4$, and $\\sqrt{9 + 16} = 5$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "The changes in $x$ and $y$ are the legs of a right triangle, and the distance is its hypotenuse. Test that, not their sum."
    },
    {
     "f": "[[plot -4 4 0 8 | grid | seg 1,2 -2,6 cc | guide 1,2 -2,2 | guide -2,2 -2,6 | tag 1,2 e (1, 2) | tag -2,6 w (−2, 6) | name -0.2,4.6 d | tag -0.5,2 s 3 | tag -2,4 w 4]]",
     "c": ""
    },
    {
     "w": "$d = \\sqrt{(-2 - 1)^2 + (6 - 2)^2}$",
     "r": "Let $d$ be the distance. Substitute $(1, 2)$ and $(-2, 6)$.",
     "rules": [
      [
       "Distance formula",
       "$d = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$",
       "$(x_1, y_1) = (1, 2)$, $(x_2, y_2) = (-2, 6)$"
      ]
     ],
     "y": "The two differences are the legs of a right triangle, and the distance is its hypotenuse."
    },
    {
     "w": "$= \\sqrt{9 + 16} = \\sqrt{25} = 5$",
     "r": "Square the changes, add, then take the root."
    },
    {
     "k": "The legs $3$ and $4$ belong to the well-known right triangle with sides $3$, $4$ and $5$."
    }
   ],
   "marks": 1,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "u8-b-s-m2",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "Line $p$ passes through $(0, 1)$ and $(3, 7)$. Which line is parallel to $p$?",
   "opts": [
    {
     "t": "$y = 6x + 1$",
     "fb": "The rise of $6$ happens over $3$ steps.",
     "ok": false,
     "y": "Used the rise, $6$, as the slope and forgot to divide by the run."
    },
    {
     "t": "$y = \\dfrac{1}{2}x - 5$",
     "fb": "Slope is rise over run.",
     "ok": false,
     "y": "Divided the run by the rise when finding the slope of $p$."
    },
    {
     "t": "$y = 2x - 5$",
     "fb": "Both slopes are $2$.",
     "ok": true
    },
    {
     "t": "$y = -\\dfrac{1}{2}x + 1$",
     "fb": "Compare the slopes.",
     "ok": false,
     "y": "This slope makes a right angle with $p$, because $2 \\times \\left(-\\tfrac12\\right) = -1$."
    }
   ],
   "sol": [
    {
     "p": "Parallel is about slope only, so find the slope of $p$ first and ignore the intercepts."
    },
    {
     "f": "[[plot -3 6 -2 9 | grid | fn 2*x+1 | slope 0,1 3,7 | pt 0,1 nw (0, 1) | pt 3,7 nw (3, 7) | tag 1.2,3.6 nw slope m]]",
     "c": "Let $m$ be the slope of $p$."
    },
    {
     "w": "$m = \\dfrac{7 - 1}{3 - 0} = 2$",
     "r": "Find the slope of $p$.",
     "rules": [
      [
       "Slope",
       "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
       "$(x_1, y_1) = (0, 1)$ and $(x_2, y_2) = (3, 7)$"
      ]
     ],
     "y": "Slope is the change in $y$ for each step of $1$ in $x$, so share the total change in $y$ over the total change in $x$."
    },
    {
     "w": "$y = 2x - 5$ also has slope $2$",
     "r": "Look for the same slope.",
     "rules": [
      [
       "Parallel lines",
       "$m_2 = m_1$",
       "$m_1 = 2$ and $m_2 = 2$"
      ]
     ],
     "y": "Parallel lines rise by the same amount for each step across, so they never get closer or farther apart."
    },
    {
     "k": "The two lines have the $y$-intercepts $1$ and $-5$, so they are different lines that never meet."
    }
   ],
   "marks": 1,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "u8-b-s-m3",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "Which point is on the perpendicular bisector of the segment from $(2, 0)$ to $(10, 0)$?\n\n[[plot -2 14 -6 6 | grid | seg 2,0 10,0 cc]]",
   "opts": [
    {
     "t": "$(4, 3)$",
     "fb": "$4$ is half of the length, not the middle.",
     "ok": false,
     "y": "Halved the length only."
    },
    {
     "t": "$(2, 6)$",
     "fb": "It is straight above one end.",
     "ok": false,
     "y": "Swapped the coordinates."
    },
    {
     "t": "$(8, 0)$",
     "fb": "It is $6$ from one end and $2$ from the other.",
     "ok": false,
     "y": "Used the length of the segment."
    },
    {
     "t": "$(6, -3)$",
     "fb": "It is $5$ from each end.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "The segment is horizontal, so its perpendicular bisector is a vertical line through the middle."
    },
    {
     "w": "The middle of $2$ and $10$ is $6$",
     "r": "So the line is $x = 6$.",
     "rules": [
      [
       "Perpendicular bisector",
       "the line through the midpoint of $AB$ at a right angle to $AB$; its points are the points equally far from $A$ and $B$",
       "the line $x = 6$"
      ]
     ],
     "y": "Folding along this line puts $A$ on $B$, so every point of the fold is as far from one as from the other."
    },
    {
     "w": "$(6, -3)$ has $x = 6$",
     "r": "Points below the segment count too."
    },
    {
     "k": "$\\sqrt{4^2 + 3^2} = 5$ to both ends."
    }
   ],
   "marks": 1,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "u8-b-s-m4",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "How far apart are the parallel lines $y = -x$ and $y = -x + 6$?\n\n[[plot -6 10 -4 8 | grid | line -1,0 | line -1,6]]",
   "opts": [
    {
     "t": "$6$",
     "fb": "This is the vertical gap.",
     "ok": false,
     "y": "Subtracted the intercepts."
    },
    {
     "t": "$3\\sqrt2$",
     "fb": "Go from $(0, 0)$ at a right angle to $(3, 3)$.",
     "ok": true
    },
    {
     "t": "$3$",
     "fb": "This is only the step to the right.",
     "ok": false,
     "y": "Measured in one direction."
    },
    {
     "t": "$6\\sqrt2$",
     "fb": "This is the length between the intercepts of the second line.",
     "ok": false,
     "y": "Measured along a line."
    }
   ],
   "sol": [
    {
     "p": "Start at the origin and go perpendicular to the lines until you reach the second one."
    },
    {
     "w": "The perpendicular through $(0, 0)$ is $y = x$",
     "r": "Slope $1$ goes with slope $-1$.",
     "rules": [
      [
       "Perpendicular lines",
       "$m_1 \\times m_2 = -1$",
       "$1 \\times (-1) = -1$"
      ]
     ],
     "y": "A quarter turn swaps the rise and the run and changes one sign, so $\\dfrac{p}{q}$ becomes $-\\dfrac{q}{p}$."
    },
    {
     "w": "$x = -x + 6$ gives $(3, 3)$",
     "r": "Where it meets the second line."
    },
    {
     "w": "$\\sqrt{3^2 + 3^2} = 3\\sqrt2$",
     "r": "Measure from the origin.",
     "rules": [
      [
       "Distance formula",
       "$d = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$",
       "$(0, 0)$ and $(3, 3)$"
      ]
     ],
     "y": "The two differences are the legs of a right triangle, and the distance is its hypotenuse."
    },
    {
     "k": "$3\\sqrt2 \\approx 4.24$ is shorter than the vertical gap of $6$."
    }
   ],
   "marks": 1,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "u8-b-s-m5",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "What is the equation of this circle?\n\n[[plot -7 9 -8 4 | grid | fn -2+sqrt(9-(x-1)^2) ; -2 4 | fn -2-sqrt(9-(x-1)^2) ; -2 4 | pt 1,-2 ne center]]",
   "opts": [
    {
     "t": "$(x - 1)^2 + (y + 2)^2 = 3$",
     "fb": "The right side is $r^2$.",
     "ok": false,
     "y": "Did not square the radius."
    },
    {
     "t": "$(x + 1)^2 + (y - 2)^2 = 9$",
     "fb": "This circle has the center $(-1, 2)$.",
     "ok": false,
     "y": "Copied the signs of the center."
    },
    {
     "t": "$(x - 1)^2 + (y + 2)^2 = 36$",
     "fb": "$6$ is the diameter.",
     "ok": false,
     "y": "Used the diameter."
    },
    {
     "t": "$(x - 1)^2 + (y + 2)^2 = 9$",
     "fb": "Center $(1, -2)$ and radius $3$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "Read the center, then count the squares from it to the circle."
    },
    {
     "w": "center $(1, -2)$, radius $3$",
     "r": "From $(1, -2)$ to $(4, -2)$."
    },
    {
     "w": "$(x - 1)^2 + (y - (-2))^2 = 3^2$",
     "r": "Put them in the general form.",
     "rules": [
      [
       "Equation of a circle",
       "$(x - h)^2 + (y - k)^2 = r^2$ has center $(h, k)$ and radius $r$",
       "$h = 1$, $k = -2$, $r = 3$"
      ]
     ],
     "y": "It says that the distance from $(x, y)$ to the center is $r$, with both sides squared."
    },
    {
     "k": "The top of the circle is $(1, 1)$: $0 + 3^2 = 9$."
    }
   ],
   "marks": 1,
   "pages": [
    5
   ],
   "calc": true
  },
  {
   "id": "u8-b-s-m6",
   "type": "mcq",
   "kind": "First step",
   "stem": "$PA$ and $PB$ are tangents from $P$ to a circle. $PA = 4x - 5$ and $PB = 2x + 9$. What is the length of $PA$?\n\n[[geo auto 280 190 | circ 0,0 3 | seg 1.268,2.719 7.099,0 | seg 1.268,-2.719 7.099,0 | dot 1.268,2.719 | dot 1.268,-2.719 | dot 7.099,0 | tag 1.268,2.719 n A | tag 1.268,-2.719 s B | tag 7.099,0 e P | name 5.6,1.9 4x − 5 | name 5.6,-1.9 2x + 9]]",
   "opts": [
    {
     "t": "$23$",
     "fb": "$x = 7$, and $4 \\times 7 - 5 = 23$.",
     "ok": true
    },
    {
     "t": "$7$",
     "fb": "This is $x$, not the length.",
     "ok": false,
     "y": "Stopped one step early."
    },
    {
     "t": "$46$",
     "fb": "This is $PA + PB$.",
     "ok": false,
     "y": "Added the two tangents."
    },
    {
     "t": "$14$",
     "fb": "This is $2x$.",
     "ok": false,
     "y": "Did not finish the solution."
    }
   ],
   "sol": [
    {
     "p": "The two tangents from one point have equal lengths. Write this as an equation."
    },
    {
     "w": "$4x - 5 = 2x + 9$, so $x = 7$",
     "r": "$2x = 14$.",
     "rules": [
      [
       "Two tangents from a point",
       "the two tangents from a point outside a circle have equal lengths",
       "$PA = PB$"
      ]
     ],
     "y": "The two right triangles share a hypotenuse and have equal radii, so they are congruent."
    },
    {
     "w": "$PA = 4(7) - 5 = 23$",
     "r": "Put $x$ back in."
    },
    {
     "k": "$PB = 2(7) + 9 = 23$ as well."
    }
   ],
   "marks": 1,
   "pages": [
    6
   ],
   "calc": true
  },
  {
   "id": "u8-b-s-m7",
   "type": "mcq",
   "kind": "Find the matches",
   "stem": "The two lines are parallel and $\\angle 1 = 110^\\circ$. Which other angles also measure $110^\\circ$?\n\n[[geo auto 260 190 | seg 0,0 10,0 | seg 0,4 10,4 | seg 2.09,-2.5 5.366,6.5 | para 8,0 10,0 | para 8,4 10,4 | name 3.6,4.8 1 | name 5.5,4.8 2 | name 3.3,3.2 3 | name 5.2,3.2 4 | name 2.1,0.8 5 | name 4,0.8 6 | name 1.8,-0.8 7 | name 3.7,-0.8 8]]",
   "opts": [
    {
     "t": "$\\angle 4$, $\\angle 5$ and $\\angle 8$",
     "fb": "$\\angle 4$ is vertical to $\\angle 1$, $\\angle 5$ corresponds to $\\angle 1$, and $\\angle 8$ is vertical to $\\angle 5$.",
     "ok": true
    },
    {
     "t": "$\\angle 2$, $\\angle 3$ and $\\angle 6$",
     "fb": "These are the $70^\\circ$ angles.",
     "ok": false,
     "y": "Picked the set of acute angles."
    },
    {
     "t": "$\\angle 4$, $\\angle 6$ and $\\angle 7$",
     "fb": "$\\angle 6$ and $\\angle 7$ each measure $70^\\circ$.",
     "ok": false,
     "y": "Mixed one correct angle with two acute ones."
    },
    {
     "t": "$\\angle 5$ only",
     "fb": "Vertical angles of $\\angle 1$ and $\\angle 5$ are also equal to them.",
     "ok": false,
     "y": "Stopped after one matching angle."
    }
   ],
   "sol": [
    {
     "p": "Find the angles equal to $\\angle 1$ one link at a time: across its own crossing, then down to the other one."
    },
    {
     "w": "$\\angle 4 = \\angle 1$",
     "r": "Angle $4$ is straight across the first crossing.",
     "rules": [
      [
       "Vertical angles",
       "the opposite angles at a crossing are equal",
       "$\\angle 1$ and $\\angle 4$"
      ]
     ],
     "y": "Each one makes a straight line with the same neighbor, so both are $180^\\circ$ minus that neighbor."
    },
    {
     "f": "[[geo auto 250 190 | seg -4.5,1.6 4.5,1.6 | seg -4.5,-1.6 4.5,-1.6 | seg -1.056,-2.9 1.056,2.9 | para 3.3,1.6 4.5,1.6 | para 3.3,-1.6 4.5,-1.6 | ang 0.582,1.6 -4.5,1.6 1.056,2.9 110° | ang 0.582,1.6 4.5,1.6 -1.056,-2.9 ∠4 | ang -0.582,-1.6 -4.5,-1.6 1.056,2.9 ∠5 | ang -0.582,-1.6 4.5,-1.6 -1.056,-2.9 ∠8]]",
     "c": "The four marked angles are the wide ones. The other four are narrow."
    },
    {
     "w": "$\\angle 5 = \\angle 1$",
     "r": "Angle $5$ sits where angle $1$ sits, at the lower crossing.",
     "rules": [
      [
       "Corresponding angles",
       "parallel lines make equal angles in matching positions",
       "$\\angle 1$ and $\\angle 5$"
      ]
     ],
     "y": "Slide one parallel line onto the other and the two crossings fit exactly on top of each other."
    },
    {
     "w": "$\\angle 8 = \\angle 5$",
     "r": "Go across the lower crossing.",
     "rules": [
      [
       "Vertical angles",
       "the opposite angles at a crossing are equal",
       "$\\angle 5$ and $\\angle 8$"
      ]
     ],
     "y": "Each one makes a straight line with the same neighbor, so both are $180^\\circ$ minus that neighbor."
    },
    {
     "k": "All four are the obtuse angles in the picture, and the other four are acute."
    }
   ],
   "marks": 1,
   "pages": [
    7
   ],
   "calc": true
  },
  {
   "id": "u8-b-s-m8",
   "type": "mcq",
   "kind": "Two right triangles",
   "stem": "Two right triangles each have an angle of $35^\\circ$. Which statement is true?",
   "opts": [
    {
     "t": "They are similar, because two pairs of angles are equal",
     "fb": "The angles are $90^\\circ$ and $35^\\circ$ in both.",
     "ok": true
    },
    {
     "t": "They are congruent, because their angles are equal",
     "fb": "Equal angles do not fix the size.",
     "ok": false,
     "y": "Took the same shape to mean the same size."
    },
    {
     "t": "There is not enough information to tell",
     "fb": "Two pairs of equal angles are enough.",
     "ok": false,
     "y": "Overlooked the right angle as a second pair."
    },
    {
     "t": "They are similar only if their sides are equal",
     "fb": "Similar triangles can have different sizes.",
     "ok": false,
     "y": "Asked for congruence before allowing similarity."
    }
   ],
   "sol": [
    {
     "p": "Count the matching pairs of angles, and remember that the right angle is one."
    },
    {
     "f": "[[geo auto 320 180 | poly 0,0 6,0 6,4.201 | ang 0,0 6,0 6,4.201 35° | rt 6,0 6,4.201 0,0 | ang 6,4.201 0,0 6,0 55° | poly 8,0 17,0 17,6.302 | ang 8,0 17,0 17,6.302 35° | rt 17,0 17,6.302 8,0 | ang 17,6.302 8,0 17,0 55°]]",
     "c": "The third angle has to be $55^\\circ$ in both."
    },
    {
     "w": "Both have angles $90^\\circ$, $35^\\circ$ and $55^\\circ$",
     "r": "Find the third angle of each triangle.",
     "rules": [
      [
       "Angle sum of a triangle",
       "$A + B + C = 180^\\circ$",
       "each has $90^\\circ$ and $35^\\circ$"
      ]
     ],
     "y": "A line through one corner, parallel to the opposite side, shows the three angles fitting together into a straight line."
    },
    {
     "w": "Equal angles give similar triangles",
     "r": "Say what equal angles tell you.",
     "rules": [
      [
       "Angle-angle similarity",
       "two pairs of equal angles make two triangles similar",
       "the two pairs are $90^\\circ$ and $35^\\circ$"
      ]
     ],
     "y": "The third angles must then be equal too, so one triangle is an enlargement of the other."
    },
    {
     "k": "One could be tiny and the other huge, and they would still have the same shape."
    }
   ],
   "marks": 1,
   "pages": [
    8
   ],
   "calc": true
  },
  {
   "id": "u8-b-s-m9",
   "type": "mcq",
   "kind": "First step",
   "stem": "In a parallelogram, one angle is four times as large as the angle next to it. What are the angles?",
   "opts": [
    {
     "t": "$18^\\circ$ and $72^\\circ$",
     "fb": "These two make $90^\\circ$.",
     "ok": false,
     "y": "Used complementary angles."
    },
    {
     "t": "$45^\\circ$ and $180^\\circ$",
     "fb": "An angle of $180^\\circ$ is a straight line.",
     "ok": false,
     "y": "Divided $180^\\circ$ by $4$."
    },
    {
     "t": "$36^\\circ$ and $144^\\circ$",
     "fb": "They are in the ratio $1 : 4$ and make $180^\\circ$.",
     "ok": true
    },
    {
     "t": "$72^\\circ$ and $288^\\circ$",
     "fb": "These two make $360^\\circ$, not $180^\\circ$.",
     "ok": false,
     "y": "Used the sum of all four angles."
    }
   ],
   "sol": [
    {
     "p": "Neighboring angles of a parallelogram are between parallel sides, so they are supplementary."
    },
    {
     "w": "$x + 4x = 180$",
     "r": "Let $x$ be the smaller angle in degrees.",
     "rules": [
      [
       "Same-side interior angles",
       "between parallel lines, on one side of the crossing line, they add to $180^\\circ$",
       "$x$ and $4x$"
      ]
     ],
     "y": "One of them equals an angle that makes a straight line with the other."
    },
    {
     "w": "$x = 36$, so the angles are $36^\\circ$ and $144^\\circ$",
     "r": "$180 \\div 5 = 36$."
    },
    {
     "k": "All four angles: $2(36 + 144) = 360$."
    }
   ],
   "marks": 1,
   "pages": [
    9
   ],
   "calc": false
  },
  {
   "id": "u8-b-s-m10",
   "type": "mcq",
   "kind": "Count the sides",
   "stem": "The interior angles of a polygon add to $900^\\circ$. The number of sides is",
   "opts": [
    {
     "t": "$7$",
     "fb": "$(7 - 2) \\cdot 180 = 900$.",
     "ok": true
    },
    {
     "t": "$9$",
     "fb": "A nine-sided polygon has an angle sum of $1260^\\circ$.",
     "ok": false,
     "y": "Added $4$ where $2$ was needed."
    },
    {
     "t": "$3$",
     "fb": "Add $2$ to $5$. Do not subtract it.",
     "ok": false,
     "y": "Took $2$ away instead of adding it."
    },
    {
     "t": "$5$",
     "fb": "That is $900 \\div 180$. Add $2$ to it.",
     "ok": false,
     "y": "Stopped at the number of triangles."
    }
   ],
   "sol": [
    {
     "p": "Work the angle sum backwards: undo the $180$, then undo the $- 2$."
    },
    {
     "w": "$(n - 2) \\cdot 180 = 900$",
     "r": "Let $n$ be the number of sides.",
     "rules": [
      [
       "Angle sum of a polygon",
       "$S = 180^\\circ (n - 2)$",
       "the sum is $900^\\circ$"
      ]
     ],
     "y": "Diagonals from one corner cut a shape with $n$ sides into $n - 2$ triangles."
    },
    {
     "w": "$n - 2 = 5$, so $n = 7$",
     "r": "Divide by $180$, then add $2$."
    },
    {
     "k": "Seven sides make $5$ triangles, and $5 \\times 180 = 900$."
    }
   ],
   "marks": 1,
   "pages": [
    10
   ],
   "calc": true
  },
  {
   "id": "u8-b-s-m11",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "A circle fits exactly inside a square with side $10$ cm. What is the area between them?\n\n[[geo auto 180 180 | poly 0,0 10,0 10,10 0,10 | circ 5,5 5 | side 10,0 0,0 10 cm]]",
   "opts": [
    {
     "t": "$68.6$ cm²",
     "fb": "This subtracts the circumference from the area.",
     "ok": false,
     "y": "Used $2\\pi r$ in place of $\\pi r^2$."
    },
    {
     "t": "$78.5$ cm²",
     "fb": "This is the circle itself.",
     "ok": false,
     "y": "Forgot to subtract."
    },
    {
     "t": "$21.5$ cm²",
     "fb": "$100 - 25\\pi$.",
     "ok": true
    },
    {
     "t": "$214$ cm²",
     "fb": "This uses a radius of $10$.",
     "ok": false,
     "y": "Took the diameter as the radius."
    }
   ],
   "sol": [
    {
     "p": "Take the circle away from the square. The diameter is the side of the square."
    },
    {
     "w": "square $100$, circle $\\pi(5^2) \\approx 78.5$",
     "r": "The radius is $5$.",
     "rules": [
      [
       "Area of a circle",
       "$A = \\pi r^2$, where $r$ is the radius",
       "$r = 5$"
      ]
     ],
     "y": "Cutting a circle into thin slices and fitting them together makes almost a rectangle $r$ high and $\\pi r$ long."
    },
    {
     "w": "$100 - 78.5 = 21.5$",
     "r": "The four corners."
    },
    {
     "k": "The four corners are a little more than a fifth of the square, which looks right."
    }
   ],
   "marks": 1,
   "pages": [
    11
   ],
   "calc": true
  },
  {
   "id": "u8-b-s-m12",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "What is the midpoint of $(-3, 4, 1)$ and $(5, 0, 7)$?",
   "opts": [
    {
     "t": "$(2, 4, 8)$",
     "fb": "These are the sums.",
     "ok": false,
     "y": "Did not halve."
    },
    {
     "t": "$(1, 2, 4)$",
     "fb": "The means are $\\dfrac22$, $\\dfrac42$ and $\\dfrac82$.",
     "ok": true
    },
    {
     "t": "$(4, 2, 4)$",
     "fb": "$-3 + 5$ is $2$, not $8$.",
     "ok": false,
     "y": "Lost the negative sign."
    },
    {
     "t": "$(4, -2, 3)$",
     "fb": "These are half of the changes.",
     "ok": false,
     "y": "Subtracted in place of adding."
    }
   ],
   "sol": [
    {
     "p": "Add the coordinates in each direction and halve."
    },
    {
     "w": "$\\left(\\dfrac{-3 + 5}{2}, \\dfrac{4 + 0}{2}, \\dfrac{1 + 7}{2}\\right)$",
     "r": "One mean for each coordinate.",
     "rules": [
      [
       "Midpoint in three dimensions",
       "$M = \\left(\\dfrac{x_1 + x_2}{2}, \\dfrac{y_1 + y_2}{2}, \\dfrac{z_1 + z_2}{2}\\right)$",
       "$(-3, 4, 1)$ and $(5, 0, 7)$"
      ]
     ],
     "y": "The middle is halfway in each of the three directions."
    },
    {
     "w": "$(1, 2, 4)$",
     "r": "Work out each one."
    },
    {
     "k": "From the first point to the middle is $(+4, -2, +3)$, and the same step again leads to $(5, 0, 7)$."
    }
   ],
   "marks": 1,
   "pages": [
    12
   ],
   "calc": true
  },
  {
   "id": "u8-b-s-m13",
   "type": "mcq",
   "kind": "Similar solids",
   "stem": "Two similar solids have surface areas of $18$ m² and $50$ m². The smaller solid is $6$ m tall. The height of the larger solid is\n\n[[solid box 3 3 6 | h 6 m | cap 18 m² | box 5 5 10 | h ? | cap 50 m²]]",
   "opts": [
    {
     "t": "$8.4$ m",
     "fb": "A cube root is for volumes. Areas need a square root.",
     "ok": false,
     "y": "Took a cube root, which belongs to volumes."
    },
    {
     "t": "$10$ m",
     "fb": "The lengths are in the ratio $3 : 5$.",
     "ok": true
    },
    {
     "t": "$16\\dfrac23$ m",
     "fb": "That uses the ratio of the areas as the ratio of the heights.",
     "ok": false,
     "y": "Used the ratio of the areas as the ratio of the heights."
    },
    {
     "t": "$38$ m",
     "fb": "Similar solids are scaled by a factor, not by adding $32$.",
     "ok": false,
     "y": "Added the difference of the areas to the height."
    }
   ],
   "sol": [
    {
     "p": "The areas give the square of the scale factor. A square root turns it into a length factor."
    },
    {
     "w": "$\\dfrac{50}{18} = \\dfrac{25}{9}$",
     "r": "Divide the surface areas to get the square of the scale factor.",
     "rules": [
      [
       "Areas of similar solids",
       "$\\dfrac{A_2}{A_1} = k^2$",
       "areas $18$ and $50$"
      ]
     ],
     "y": "Every face is scaled by $k$ in two directions, so each area is multiplied by $k \\times k$."
    },
    {
     "w": "Scale factor $= \\dfrac53$",
     "r": "Take the square root.",
     "rules": [
      [
       "Meaning of an nth root",
       "$\\sqrt[n]{a} = b$ when $b^n = a$, with $b \\ge 0$ if $n$ is even",
       "$5^2 = 25$ and $3^2 = 9$"
      ]
     ],
     "y": "A root undoes a power. Since $2^3 = 8$, the cube root of $8$ is $2$."
    },
    {
     "w": "Height $= 6 \\times \\dfrac53 = 10$ m",
     "r": "Multiply the small height by the scale factor.",
     "rules": [
      [
       "Similar solids",
       "all matching lengths are multiplied by one scale factor $k$",
       "heights grow by $\\dfrac53$"
      ]
     ],
     "y": "Similar solids have exactly the same shape, so one stretch changes every length together."
    },
    {
     "k": "From $6$ to $10$ is a factor of $\\dfrac53$, and its square takes $18$ to $50$."
    }
   ],
   "marks": 1,
   "pages": [
    13
   ],
   "calc": true
  },
  {
   "id": "u8-b-s-m14",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "A box has a base of $3$ cm by $4$ cm and a height of $5$ cm. What angle does its space diagonal make with the base?\n\n[[solid box 4 3 5 | w 4 cm | d 3 cm | h 5 cm]]",
   "opts": [
    {
     "t": "$59.0^\\circ$",
     "fb": "Which line in the base lies under the space diagonal?",
     "ok": false,
     "y": "Used the side of $3$ cm instead of the diagonal of the base."
    },
    {
     "t": "$45^\\circ$",
     "fb": "The diagonal of the base is $5$ cm, equal to the height.",
     "ok": true
    },
    {
     "t": "$90^\\circ$",
     "fb": "Which edge is at $90^\\circ$ to the base?",
     "ok": false,
     "y": "This is the angle of a vertical edge. The space diagonal leans."
    },
    {
     "t": "$51.3^\\circ$",
     "fb": "Which line in the base lies under the space diagonal?",
     "ok": false,
     "y": "Used the side of $4$ cm. The shadow of the space diagonal is the diagonal of the base."
    }
   ],
   "sol": [
    {
     "p": "Find the shadow of the space diagonal on the base. The angle is between the diagonal and this shadow."
    },
    {
     "f": "[[geo auto | poly 0,0 5,0 5,5 | rt 5,0 0,0 5,5 | side 5,0 0,0 5 | side 5,5 5,0 5 | ang 0,0 5,0 5,5 θ]]",
     "c": "The space diagonal, the base diagonal and the height make a right triangle."
    },
    {
     "w": "Base diagonal: $\\sqrt{3^2 + 4^2} = 5$",
     "r": "Use the right triangle in the base.",
     "rules": [
      [
       "Pythagorean theorem",
       "$a^2 + b^2 = c^2$, where $c$ is the hypotenuse",
       "$a = 3$, $b = 4$"
      ]
     ],
     "y": "The squares built on the two legs have together the same area as the square on the hypotenuse: $9 + 16 = 25$."
    },
    {
     "w": "$\\tan\\theta = \\dfrac55 = 1$, so $\\theta = 45^\\circ$",
     "r": "Let $\\theta$ be the angle. Compare the height with the shadow.",
     "rules": [
      [
       "Tangent ratio",
       "$\\tan\\theta = \\dfrac{\\text{opposite}}{\\text{adjacent}}$",
       "opposite $5$, adjacent $5$"
      ],
      [
       "Inverse trigonometric ratio",
       "if $\\sin\\theta = k$, then $\\theta = \\sin^{-1}k$, and the same for $\\cos$ and $\\tan$",
       "$\\tan^{-1} 1$"
      ]
     ],
     "y": "Tangent measures the steepness of a line at angle $\\theta$: rise over run. Every right triangle with that angle has the same steepness.\nThe inverse runs the ratio backwards: it takes the ratio of the sides and gives the acute angle that has it."
    },
    {
     "k": "The upright triangle has two equal legs, and such a right triangle has angles of $45^\\circ$."
    }
   ],
   "marks": 1,
   "pages": [
    14
   ],
   "calc": true
  },
  {
   "id": "u8-b-s-f1",
   "type": "frq",
   "level": "On-level",
   "title": "A path with a fountain",
   "stem": "A straight path goes from $P(-5, 6)$ to $Q$. A fountain, $M(1, -2)$, is exactly in the middle of the path. The units are meters.\n\n[[plot -8 10 -12 8 | seg -5,6 1,-2 cc | pt -5,6 ne P(−5, 6) | pt 1,-2 ne M(1, −2) | step 2 2]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the coordinates of $Q$.",
     "sol": [
      {
       "p": "From $P$ to $M$ is half of the path, so the same move again leads from $M$ to $Q$."
      },
      {
       "w": "From $P$ to $M$: right $6$ and down $8$",
       "r": "Subtract the coordinates of $P$ from those of $M$.",
       "m": "M1"
      },
      {
       "w": "$Q = (1 + 6, -2 - 8) = (7, -10)$",
       "r": "Make the same move from $M$.",
       "m": "A1",
       "rules": [
        [
         "Midpoint formula",
         "$M = \\left(\\dfrac{x_1 + x_2}{2}, \\dfrac{y_1 + y_2}{2}\\right)$",
         "$M = (1, -2)$ is the mean of $P$ and $Q$"
        ]
       ],
       "y": "The midpoint is halfway across and halfway up, so each of its coordinates is the mean of the two ends."
      },
      {
       "k": "The means are $\\dfrac{-5 + 7}{2} = 1$ and $\\dfrac{6 + (-10)}{2} = -2$."
      }
     ],
     "ans": "$Q(7, -10)$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Find the length of the whole path.",
     "sol": [
      {
       "p": "It is enough to measure the half from $P$ to $M$ and double it."
      },
      {
       "w": "$PM = \\sqrt{(1 - (-5))^2 + (-2 - 6)^2}$",
       "r": "Substitute $P$ and $M$.",
       "m": "M1",
       "rules": [
        [
         "Distance formula",
         "$d = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$",
         "$(x_1, y_1) = (-5, 6)$, $(x_2, y_2) = (1, -2)$"
        ]
       ],
       "y": "The two differences are the legs of a right triangle, and the distance is its hypotenuse."
      },
      {
       "w": "$PM = \\sqrt{36 + 64} = 10$",
       "r": "Square, add and take the root.",
       "m": "A1"
      },
      {
       "w": "$2 \\times 10 = 20$ m",
       "r": "Double it, because $M$ is the middle.",
       "m": "A1"
      },
      {
       "f": "[[plot -8 10 -12 8 | seg -5,6 7,-10 cc | pt -5,6 ne P(−5, 6) | pt 1,-2 ne M(1, −2) | pt 7,-10 ne Q(7, −10) | step 2 2]]",
       "c": ""
      },
      {
       "k": "Directly from $P$ to $Q$ the changes are $12$ and $-16$, and $\\sqrt{144 + 256} = 20$."
      }
     ],
     "ans": "$20$ m"
    }
   ],
   "marks": 5,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "u8-b-s-f2",
   "type": "frq",
   "level": "On-level",
   "title": "Build a rhombus",
   "stem": "$ABCD$ is a parallelogram with $A(-4, 1)$, $B(2, 3)$ and $D(-2, 7)$.\n\n[[plot -8 8 -1 11 | grid | seg -4,1 2,3 cc | seg -4,1 -2,7 cc | tag -4,1 sw A | tag 2,3 se B | tag -2,7 nw D]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the coordinates of $C$.",
     "sol": [
      {
       "p": "$DC$ is the same step as $AB$."
      },
      {
       "w": "From $A$ to $B$: right $6$ and up $2$",
       "r": "Subtract the coordinates.",
       "m": "M1",
       "rules": [
        [
         "Parallelogram properties",
         "opposite sides are equal and parallel, opposite angles are equal, and the diagonals bisect each other",
         "$DC$ is equal and parallel to $AB$"
        ]
       ],
       "y": "One diagonal cuts it into two congruent triangles."
      },
      {
       "w": "$C(-2 + 6, 7 + 2) = C(4, 9)$",
       "r": "Take this step from $D$.",
       "m": "A1"
      },
      {
       "f": "[[plot -8 8 -1 11 | grid | poly -4,1 2,3 4,9 -2,7 | tag -4,1 sw A | tag 2,3 se B | tag 4,9 ne C | tag -2,7 nw D]]",
       "c": ""
      },
      {
       "k": "$AC$ and $BD$ have the same midpoint, $(0, 5)$."
      }
     ],
     "ans": "$C(4, 9)$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Show that $ABCD$ is a rhombus but not a square.",
     "sol": [
      {
       "p": "Compare two neighboring sides, first their lengths and then their slopes."
      },
      {
       "w": "$AB = \\sqrt{36 + 4}$ and $AD = \\sqrt{4 + 36}$, both $\\sqrt{40}$",
       "r": "Equal neighboring sides.",
       "m": "M1",
       "rules": [
        [
         "Distance formula",
         "$d = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$",
         "$AB$ and $AD$"
        ]
       ],
       "y": "The two differences are the legs of a right triangle, and the distance is its hypotenuse."
      },
      {
       "w": "A parallelogram with equal neighboring sides is a rhombus",
       "r": "All four sides are $\\sqrt{40}$.",
       "m": "A1",
       "rules": [
        [
         "Quadrilateral names",
         "parallelogram: two pairs of parallel sides; trapezoid: one pair; rhombus: four equal sides; rectangle: four right angles; square: both",
         "rhombus"
        ]
       ],
       "y": "Each name adds a condition, so one shape can carry several names."
      },
      {
       "w": "slopes $\\dfrac13$ and $3$, with the product $1$, not $-1$",
       "r": "So there is no right angle.",
       "m": "A1",
       "rules": [
        [
         "Perpendicular lines",
         "$m_1 \\times m_2 = -1$",
         "$AB$ and $AD$"
        ]
       ],
       "y": "A quarter turn swaps the rise and the run and changes one sign, so $\\dfrac{p}{q}$ becomes $-\\dfrac{q}{p}$."
      },
      {
       "k": "The diagonals are different: $AC^2 = 64 + 64 = 128$ and $BD^2 = 16 + 16 = 32$."
      }
     ],
     "ans": "$AB = AD$, but $AB$ and $AD$ are not perpendicular (AG)"
    }
   ],
   "marks": 5,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "u8-b-s-f3",
   "type": "frq",
   "level": "On-level",
   "title": "A new fire station",
   "stem": "On a map in kilometers, two villages are at $A(-2, -1)$ and $B(4, 7)$. A fire station has to be equally far from both.\n\n[[plot -6 10 -3 9 | grid | pt -2,-1 sw A | pt 4,7 ne B]]",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find the equation of the line on which the station has to be.",
     "sol": [
      {
       "p": "All points equally far from $A$ and $B$ are on the perpendicular bisector of $AB$."
      },
      {
       "w": "midpoint $(1, 3)$",
       "r": "Take the means.",
       "m": "A1",
       "rules": [
        [
         "Midpoint formula",
         "$M = \\left(\\dfrac{x_1 + x_2}{2}, \\dfrac{y_1 + y_2}{2}\\right)$",
         "$(-2, -1)$ and $(4, 7)$"
        ]
       ],
       "y": "The midpoint is halfway across and halfway up, so each of its coordinates is the mean of the two ends."
      },
      {
       "w": "slope of $AB$: $\\dfrac86 = \\dfrac43$, so the slope is $-\\dfrac34$",
       "r": "Opposite reciprocal.",
       "m": "M1",
       "rules": [
        [
         "Perpendicular bisector",
         "the line through the midpoint of $AB$ at a right angle to $AB$; its points are the points equally far from $A$ and $B$",
         "through $(1, 3)$, slope $-\\dfrac34$"
        ]
       ],
       "y": "Folding along this line puts $A$ on $B$, so every point of the fold is as far from one as from the other."
      },
      {
       "w": "$y - 3 = -\\dfrac34(x - 1)$",
       "r": "Put in the midpoint.",
       "m": "A1",
       "rules": [
        [
         "Point-slope form",
         "$y - y_1 = m(x - x_1)$",
         "$(1, 3)$, slope $-\\dfrac34$"
        ]
       ],
       "y": "The slope from $(x_1, y_1)$ to any point $(x, y)$ on the line is $\\dfrac{y - y_1}{x - x_1} = m$. Multiply across."
      },
      {
       "k": "$(5, 0)$ is on the line. It is $\\sqrt{50}$ from $A$ and $\\sqrt{50}$ from $B$."
      }
     ],
     "ans": "$y - 3 = -\\dfrac34(x - 1)$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "The station is built on a road along the $y$-axis. Find its position and its distance from each village.",
     "sol": [
      {
       "p": "On the $y$-axis $x = 0$. Put this in the equation from (a)."
      },
      {
       "w": "$y - 3 = -\\dfrac34(0 - 1)$, so the station is at $(0, 3.75)$",
       "r": "$3 + 0.75$.",
       "m": "A1",
       "rules": [
        [
         "Intercepts",
         "on the $x$-axis $y = 0$, and on the $y$-axis $x = 0$",
         "$x = 0$ on the $y$-axis"
        ]
       ],
       "y": "Every point on an axis has no distance from that axis."
      },
      {
       "w": "$\\sqrt{(0 + 2)^2 + (3.75 + 1)^2}$",
       "r": "From $A$ to the station.",
       "m": "M1",
       "rules": [
        [
         "Distance formula",
         "$d = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$",
         "$(-2, -1)$ and $(0, 3.75)$"
        ]
       ],
       "y": "The two differences are the legs of a right triangle, and the distance is its hypotenuse."
      },
      {
       "w": "$5.15$ km",
       "r": "$\\sqrt{26.5625}$.",
       "m": "A1"
      },
      {
       "f": "[[plot -6 10 -3 9 | grid | line -0.75,3.75 | seg -2,-1 0,3.75 | seg 4,7 0,3.75 | pt -2,-1 sw A | pt 4,7 ne B | pt 0,3.75 w station]]",
       "c": ""
      },
      {
       "k": "From $B$: $\\sqrt{4^2 + 3.25^2} = \\sqrt{26.5625}$ too."
      }
     ],
     "ans": "$(0, 3.75)$, $5.15$ km"
    }
   ],
   "marks": 6,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "u8-b-s-f4",
   "type": "frq",
   "level": "On-level",
   "title": "The nearest point",
   "stem": "$P$ is $(5, 6)$ and the line $L$ is $y = -\\dfrac12 x + 1$.\n\n[[plot -5 11 -3 9 | grid | line -0.5,1 | pt 5,6 ne P | name -2.3,2.8 L]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the equation of the line through $P$ perpendicular to $L$.",
     "sol": [
      {
       "p": "Take the opposite reciprocal of the slope of $L$, and then use $P$."
      },
      {
       "w": "slope $2$",
       "r": "The slope of $L$ is $-\\dfrac12$.",
       "m": "M1",
       "rules": [
        [
         "Perpendicular lines",
         "$m_1 \\times m_2 = -1$",
         "$-\\dfrac12 \\times 2 = -1$"
        ]
       ],
       "y": "A quarter turn swaps the rise and the run and changes one sign, so $\\dfrac{p}{q}$ becomes $-\\dfrac{q}{p}$."
      },
      {
       "w": "$y - 6 = 2(x - 5)$, or $y = 2x - 4$",
       "r": "Put in $P$.",
       "m": "A1",
       "rules": [
        [
         "Point-slope form",
         "$y - y_1 = m(x - x_1)$",
         "$(5, 6)$, slope $2$"
        ]
       ],
       "y": "The slope from $(x_1, y_1)$ to any point $(x, y)$ on the line is $\\dfrac{y - y_1}{x - x_1} = m$. Multiply across."
      },
      {
       "k": "$2 \\times 5 - 4 = 6$, the height of $P$."
      }
     ],
     "ans": "$y = 2x - 4$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Find the distance from $P$ to $L$ in simplest radical form.",
     "sol": [
      {
       "p": "Find where the two lines meet, then measure from $P$."
      },
      {
       "w": "$2x - 4 = -\\dfrac12 x + 1$, so $x = 2$ and $y = 0$",
       "r": "$2.5x = 5$.",
       "m": "M1",
       "rules": [
        [
         "Intersections",
         "$f(x) = g(x)$ where the two graphs meet; the solutions are the $x$-values",
         "$L$ and the perpendicular"
        ]
       ],
       "y": "At a meeting point both graphs have the same height for the same input."
      },
      {
       "w": "$\\sqrt{(5 - 2)^2 + (6 - 0)^2} = \\sqrt{45}$",
       "r": "From $P$ to $(2, 0)$.",
       "m": "M1",
       "rules": [
        [
         "Distance from a point to a line",
         "the length of the perpendicular segment from the point to the line",
         "the path ends at $(2, 0)$"
        ]
       ],
       "y": "Any other path to the line is the hypotenuse of a right triangle with this segment as a leg, so it is longer."
      },
      {
       "w": "$3\\sqrt5$",
       "r": "$45 = 9 \\times 5$.",
       "m": "A1"
      },
      {
       "f": "[[plot -5 11 -3 9 | grid | line -0.5,1 | seg 5,6 2,0 cc | pt 5,6 ne P | pt 2,0 sw (2, 0)]]",
       "c": ""
      },
      {
       "k": "The point $(0, 1)$ of $L$ is $\\sqrt{25 + 25} = \\sqrt{50}$ away, a little farther."
      }
     ],
     "ans": "$3\\sqrt5$"
    }
   ],
   "marks": 5,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "u8-b-s-f5",
   "type": "frq",
   "level": "On-level",
   "title": "Center and one point",
   "stem": "A circle has the center $(-2, 5)$ and goes through $(2, 8)$.\n\n[[plot -12 8 -2 13 | grid | pt -2,5 sw center | pt 2,8 ne]]",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find the equation of the circle.",
     "sol": [
      {
       "p": "The radius is the distance between the two points."
      },
      {
       "w": "$4^2 + 3^2$",
       "r": "The square of the radius: right $4$ and up $3$.",
       "m": "M1",
       "rules": [
        [
         "Distance formula",
         "$d = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$",
         "$(-2, 5)$ and $(2, 8)$"
        ]
       ],
       "y": "The two differences are the legs of a right triangle, and the distance is its hypotenuse."
      },
      {
       "w": "$25$",
       "r": "$16 + 9$.",
       "m": "A1"
      },
      {
       "w": "$(x + 2)^2 + (y - 5)^2 = 25$",
       "r": "Put in the center.",
       "m": "A1",
       "rules": [
        [
         "Equation of a circle",
         "$(x - h)^2 + (y - k)^2 = r^2$ has center $(h, k)$ and radius $r$",
         "$h = -2$, $k = 5$, $r^2 = 25$"
        ]
       ],
       "y": "It says that the distance from $(x, y)$ to the center is $r$, with both sides squared."
      },
      {
       "f": "[[plot -12 8 -2 13 | grid | fn 5+sqrt(25-(x+2)^2) ; -7 3 | fn 5-sqrt(25-(x+2)^2) ; -7 3 | seg -2,5 2,8 | pt -2,5 sw center | pt 2,8 ne]]",
       "c": ""
      },
      {
       "k": "$(3, 5)$ is $5$ to the right of the center, and it fits the equation."
      }
     ],
     "ans": "$(x + 2)^2 + (y - 5)^2 = 25$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find where the circle meets the $y$-axis. Give exact values.",
     "sol": [
      {
       "p": "On the $y$-axis $x = 0$. Solve for $y$."
      },
      {
       "w": "$4 + (y - 5)^2 = 25$, so $(y - 5)^2 = 21$",
       "r": "Put $x = 0$.",
       "m": "M1",
       "rules": [
        [
         "Intercepts",
         "on the $x$-axis $y = 0$, and on the $y$-axis $x = 0$",
         "$x = 0$ on the $y$-axis"
        ]
       ],
       "y": "Every point on an axis has no distance from that axis."
      },
      {
       "w": "$\\left(0, 5 + \\sqrt{21}\\right)$ and $\\left(0, 5 - \\sqrt{21}\\right)$",
       "r": "Both square roots count.",
       "m": "A1"
      },
      {
       "k": "The values are about $9.58$ and $0.42$, and the graph shows the same."
      }
     ],
     "ans": "$\\left(0, 5 \\pm \\sqrt{21}\\right)$"
    }
   ],
   "marks": 5,
   "pages": [
    5
   ],
   "calc": true
  },
  {
   "id": "u8-b-s-f6",
   "type": "frq",
   "level": "On-level",
   "title": "A round pond",
   "stem": "A round pond has a radius of $9$ m. A person stands at $P$, $6$ m from the nearest point of the edge.\n\n[[geo auto 300 230 | circ 0,0 9 | seg 0,0 5.4,7.2 | seg 5.4,7.2 15,0 | seg 0,0 15,0 | dot 0,0 | dot 15,0 | dot 5.4,7.2 | tag 0,0 w O | tag 15,0 e P | tag 5.4,7.2 ne T | side 0,0 5.4,7.2 9 | tag 12,0 s 6]]",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "$PT$ is a line of sight that just touches the edge of the pond. Find its length.",
     "sol": [
      {
       "p": "Find $OP$ first. Then use the right triangle with the radius $OT$."
      },
      {
       "w": "$OP = 9 + 6 = 15$ m",
       "r": "The radius and the distance to the edge.",
       "m": "A1"
      },
      {
       "w": "$PT = \\sqrt{15^2 - 9^2}$",
       "r": "The angle at $T$ is $90^\\circ$.",
       "m": "M1",
       "rules": [
        [
         "Tangent and radius",
         "a tangent to a circle is perpendicular to the radius at the point of contact",
         "$OT \\perp PT$"
        ]
       ],
       "y": "The radius to that point is the shortest path from the center to the line, and the shortest path meets a line at a right angle."
      },
      {
       "w": "$12$ m",
       "r": "$\\sqrt{144}$.",
       "m": "A1",
       "rules": [
        [
         "Pythagorean theorem",
         "$a^2 + b^2 = c^2$, where $c$ is the hypotenuse",
         "hypotenuse $15$, leg $9$"
        ]
       ],
       "y": "The squares built on the two legs have together the same area as the square on the hypotenuse: $9 + 16 = 25$."
      },
      {
       "k": "$9$, $12$, $15$ is three times $3$, $4$, $5$."
      }
     ],
     "ans": "$12$ m"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Find the angle between the two lines of sight that touch the pond.",
     "sol": [
      {
       "p": "$OP$ cuts this angle in half. Find the half in the right triangle."
      },
      {
       "w": "$\\sin(OPT) = \\dfrac{9}{15}$",
       "r": "Opposite over hypotenuse.",
       "m": "M1",
       "rules": [
        [
         "Sine ratio",
         "$\\sin\\theta = \\dfrac{\\text{opposite}}{\\text{hypotenuse}}$",
         "opposite $9$, hypotenuse $15$"
        ]
       ],
       "y": "Right triangles with the same acute angle are similar, so this ratio of sides is the same in all of them, whatever their size."
      },
      {
       "w": "$OPT \\approx 36.87^\\circ$",
       "r": "Inverse sine.",
       "m": "A1"
      },
      {
       "w": "$73.7^\\circ$",
       "r": "Double it, because the figure is symmetrical.",
       "m": "A1"
      },
      {
       "k": "With the tangent ratio the half is $\\tan^{-1}\\left(\\dfrac{9}{12}\\right) \\approx 36.87^\\circ$ as well."
      }
     ],
     "ans": "$73.7^\\circ$"
    }
   ],
   "marks": 6,
   "pages": [
    6
   ],
   "calc": true
  },
  {
   "id": "u8-b-s-f7",
   "type": "frq",
   "level": "On-level",
   "title": "A road across two streets",
   "stem": "A straight road crosses two parallel streets. The two angles shown are on the same side of the road.\n\n[[geo auto 300 200 | seg 0,0 10,0 | seg 0,4 10,4 | seg 7.91,-2.5 4.634,6.5 | para 2,0 3,0 | para 2,4 3,4 | ang 7,0 10,0 5.544,4 (x + 40)° | ang 5.544,4 7,0 10,4 x°]]",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find the two angles.",
     "sol": [
      {
       "p": "The two angles are between the streets on one side of the road, so they add to $180^\\circ$."
      },
      {
       "w": "$x + (x + 40) = 180$",
       "r": "Add the pair.",
       "m": "M1",
       "rules": [
        [
         "Same-side interior angles",
         "between parallel lines, on one side of the crossing line, they add to $180^\\circ$",
         "$x$ and $x + 40$"
        ]
       ],
       "y": "One of them equals an angle that makes a straight line with the other."
      },
      {
       "w": "$2x = 140$, so $x = 70$",
       "r": "Subtract $40$, then divide by $2$.",
       "m": "A1"
      },
      {
       "w": "$70^\\circ$ and $110^\\circ$",
       "r": "Add $40$ to get the other angle.",
       "m": "A1"
      },
      {
       "k": "The angles differ by $40^\\circ$, as the labels say they should."
      }
     ],
     "ans": "$70^\\circ$ and $110^\\circ$"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "What angle does the road make with the upper street, on the other side of the road from the $x^\\circ$ angle and between the two streets?",
     "sol": [
      {
       "p": "Look along the upper street: the two angles there make a straight line."
      },
      {
       "f": "[[geo auto 250 190 | seg -4.5,1.6 4.5,1.6 | seg -4.5,-1.6 4.5,-1.6 | seg 1.056,-2.9 -1.056,2.9 | para 3.3,1.6 4.5,1.6 | para 3.3,-1.6 4.5,-1.6 | ang -0.582,1.6 4.5,1.6 1.056,-2.9 70° | ang -0.582,1.6 -4.5,1.6 1.056,-2.9 ?]]",
       "c": ""
      },
      {
       "w": "$180^\\circ - 70^\\circ = 110^\\circ$",
       "r": "Take $x^\\circ$ from the straight line.",
       "m": "A1",
       "rules": [
        [
         "Angles on a straight line",
         "angles side by side on a straight line add to $180^\\circ$",
         "next to the $x^\\circ$ angle"
        ]
       ],
       "y": "A straight line is half of a full turn of $360^\\circ$."
      },
      {
       "k": "It equals the $(x + 40)^\\circ$ angle, its alternate interior partner."
      }
     ],
     "ans": "$110^\\circ$"
    }
   ],
   "marks": 4,
   "pages": [
    7
   ],
   "calc": true
  },
  {
   "id": "u8-b-s-f8",
   "type": "frq",
   "level": "On-level",
   "title": "Width of a river",
   "stem": "To find the width $TA$ of a river, Mia stands at $A$ opposite a tree $T$. She marks $B$ and $C$ along the bank, then walks away from the river to $D$, so that $T$, $B$ and $D$ are in a straight line.\n\n[[geo auto 320 260 | poly 0,30 0,0 20,0 | poly 20,0 28,0 28,-12 | rt 0,0 20,0 0,30 | rt 28,0 20,0 28,-12 | tag 0,30 nw T | tag 0,0 sw A | tag 20,0 ne B | tag 28,0 ne C | tag 28,-12 se D | side 20,0 0,0 20 m | side 28,0 20,0 8 m | side 28,0 28,-12 12 m]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Explain why triangles $TAB$ and $DCB$ are similar.",
     "sol": [
      {
       "p": "The triangles touch at $B$, where the straight lines $TD$ and $AC$ cross."
      },
      {
       "w": "The angles at $B$ are vertical angles, so they are equal",
       "r": "Name the first pair of equal angles.",
       "m": "M1",
       "rules": [
        [
         "Vertical angles",
         "the opposite angles at a crossing are equal",
         "at $B$"
        ]
       ],
       "y": "Each one makes a straight line with the same neighbor, so both are $180^\\circ$ minus that neighbor."
      },
      {
       "w": "Both triangles have a right angle, so two pairs of angles are equal",
       "r": "Name the second pair and conclude.",
       "m": "R1",
       "rules": [
        [
         "Angle-angle similarity",
         "two pairs of equal angles make two triangles similar",
         "the angles at $B$ and the right angles"
        ]
       ],
       "y": "The third angles must then be equal too, so one triangle is an enlargement of the other."
      },
      {
       "k": "Each triangle has one right angle and one corner at $B$."
      }
     ],
     "ans": "They have two pairs of equal angles"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the width of the river.",
     "sol": [
      {
       "p": "Pair the sides by the angles they face: $TA$ with $DC$, and $AB$ with $CB$."
      },
      {
       "w": "$\\dfrac{TA}{12} = \\dfrac{20}{8}$",
       "r": "Write large triangle over small.",
       "m": "M1",
       "rules": [
        [
         "Similar figures",
         "matching angles are equal, and matching sides have one common ratio",
         "one ratio for both pairs"
        ]
       ],
       "y": "One figure is an enlargement of the other, so the same scale factor works on every side."
      },
      {
       "w": "$TA = 30$ m",
       "r": "Multiply both sides by $12$.",
       "m": "A1"
      },
      {
       "k": "Both $30 : 20$ and $12 : 8$ simplify to $3 : 2$."
      }
     ],
     "ans": "$30$ m"
    }
   ],
   "marks": 4,
   "pages": [
    8
   ],
   "calc": true
  },
  {
   "id": "u8-b-s-f9",
   "type": "frq",
   "level": "On-level",
   "title": "Angles and diagonals",
   "stem": "$WXYZ$ is a parallelogram and its diagonals cross at $O$. The angles at $W$ and $Y$ are $(5x - 20)^\\circ$ and $(2x + 40)^\\circ$.\n\n[[geo auto 280 190 | poly 0,0 9,0 10.042,5.909 1.042,5.909 | seg 0,0 10.042,5.909 | seg 9,0 1.042,5.909 | name 0.2,-0.7 W | tag 9,0 se X | tag 10.042,5.909 ne Y | tag 1.042,5.909 nw Z | tag 5.021,2.955 s O]]",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find $x$ and the angles at $W$ and $X$.",
     "sol": [
      {
       "p": "$W$ and $Y$ are opposite angles. $W$ and $X$ are neighbors."
      },
      {
       "w": "$5x - 20 = 2x + 40$",
       "r": "Opposite angles are equal.",
       "m": "M1",
       "rules": [
        [
         "Parallelogram properties",
         "opposite sides are equal and parallel, opposite angles are equal, and the diagonals bisect each other",
         "$W = Y$"
        ]
       ],
       "y": "One diagonal cuts it into two congruent triangles."
      },
      {
       "w": "$x = 20$",
       "r": "$3x = 60$.",
       "m": "A1"
      },
      {
       "w": "$W = 80^\\circ$ and $X = 180^\\circ - 80^\\circ = 100^\\circ$",
       "r": "Neighbors are supplementary.",
       "m": "A1",
       "rules": [
        [
         "Same-side interior angles",
         "between parallel lines, on one side of the crossing line, they add to $180^\\circ$",
         "$W$ and $X$"
        ]
       ],
       "y": "One of them equals an angle that makes a straight line with the other."
      },
      {
       "k": "The angle at $Y$ is $2 \\times 20 + 40 = 80$ degrees, the same as at $W$."
      }
     ],
     "ans": "$x = 20$, $W = 80^\\circ$, $X = 100^\\circ$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "$WO = 2a + 1$ and $WY = 5a - 4$, in centimeters. Find $WY$.",
     "sol": [
      {
       "p": "$O$ is the midpoint of the diagonal $WY$."
      },
      {
       "w": "$5a - 4 = 2(2a + 1)$, so $a = 6$",
       "r": "The whole is twice the half.",
       "m": "M1",
       "rules": [
        [
         "Parallelogram properties",
         "opposite sides are equal and parallel, opposite angles are equal, and the diagonals bisect each other",
         "the diagonals bisect each other"
        ]
       ],
       "y": "One diagonal cuts it into two congruent triangles."
      },
      {
       "w": "$WY = 26$ cm",
       "r": "$5 \\times 6 - 4$.",
       "m": "A1"
      },
      {
       "k": "$WO = 2 \\times 6 + 1 = 13$, half of $26$."
      }
     ],
     "ans": "$26$ cm"
    }
   ],
   "marks": 5,
   "pages": [
    9
   ],
   "calc": false
  },
  {
   "id": "u8-b-s-f10",
   "type": "frq",
   "level": "On-level",
   "title": "A garden bed",
   "stem": "A garden bed is a pentagon. Two of its angles are right angles and the other three are equal.\n\n[[geo auto 220 210 | poly 0,0 6,0 6,4 3,5.732 0,4 | rt 0,0 6,0 0,4 | rt 6,0 6,4 0,0]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the sum of the interior angles of a pentagon.",
     "sol": [
      {
       "p": "A pentagon splits into $3$ triangles from one corner."
      },
      {
       "f": "[[geo auto 220 200 | poly 0,0 6,0 6,4 3,5.732 0,4 | dash 0,0 6,4 | dash 0,0 3,5.732]]",
       "c": "Lines from one corner cut the pentagon into $3$ triangles."
      },
      {
       "w": "$(5 - 2) \\cdot 180^\\circ$",
       "r": "Use $5$ sides.",
       "m": "M1",
       "rules": [
        [
         "Angle sum of a polygon",
         "$S = 180^\\circ (n - 2)$",
         "$5$ sides"
        ]
       ],
       "y": "Diagonals from one corner cut a shape with $n$ sides into $n - 2$ triangles."
      },
      {
       "w": "$540^\\circ$",
       "r": "Work out the product.",
       "m": "A1"
      },
      {
       "k": "Three triangles of $180^\\circ$ make $540^\\circ$."
      }
     ],
     "ans": "$540^\\circ$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the size of each of the three equal angles.",
     "sol": [
      {
       "p": "Take out the two right angles, then share what is left."
      },
      {
       "w": "$540 - 2 \\cdot 90 = 360$",
       "r": "Take the two right angles from the sum.",
       "m": "M1"
      },
      {
       "w": "$360 \\div 3 = 120^\\circ$",
       "r": "Share the rest equally.",
       "m": "A1"
      },
      {
       "k": "Two angles of $90^\\circ$ and three of $120^\\circ$ give $540^\\circ$."
      }
     ],
     "ans": "$120^\\circ$"
    }
   ],
   "marks": 4,
   "pages": [
    10
   ],
   "calc": true
  },
  {
   "id": "u8-b-s-f11",
   "type": "frq",
   "level": "On-level",
   "title": "A triangular sign",
   "stem": "A sign is an isosceles triangle with sides of $17$ cm, $17$ cm and $16$ cm.\n\n[[geo auto 200 210 | poly 0,0 16,0 8,15 | side 16,0 0,0 16 cm | side 16,0 8,15 17 cm | side 8,15 0,0 17 cm]]",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find the area of the sign.",
     "sol": [
      {
       "p": "Draw the height from the top. It cuts the base in half."
      },
      {
       "w": "$\\sqrt{17^2 - 8^2}$",
       "r": "Half of the base is $8$ cm.",
       "m": "M1",
       "rules": [
        [
         "Isosceles triangle altitude",
         "the altitude to the base bisects the base and the top angle",
         "$16 \\div 2 = 8$"
        ]
       ],
       "y": "The altitude makes two right triangles with equal hypotenuses and a shared leg, so the two halves are congruent."
      },
      {
       "w": "$15$ cm",
       "r": "$\\sqrt{225}$.",
       "m": "A1",
       "rules": [
        [
         "Pythagorean theorem",
         "$a^2 + b^2 = c^2$, where $c$ is the hypotenuse",
         "hypotenuse $17$, leg $8$"
        ]
       ],
       "y": "The squares built on the two legs have together the same area as the square on the hypotenuse: $9 + 16 = 25$."
      },
      {
       "w": "$\\dfrac12 \\times 16 \\times 15 = 120$ cm²",
       "r": "Half of base times height.",
       "m": "A1",
       "rules": [
        [
         "Area of a triangle",
         "$A = \\dfrac12 bh$",
         "base $16$, height $15$"
        ]
       ],
       "y": "A triangle is half of a rectangle with the same base and height."
      },
      {
       "f": "[[geo auto 200 210 | poly 0,0 16,0 8,15 | dash 8,0 8,15 | rt 8,0 16,0 8,15 | side 8,0 0,0 8 | side 16,0 8,0 8 | side 16,0 8,15 17 | tag 8,6 w 15]]",
       "c": ""
      },
      {
       "k": "The rectangle around the sign has $16 \\times 15 = 240$ cm², twice as much."
      }
     ],
     "ans": "$120$ cm²"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "A larger sign is similar and has a perimeter of $75$ cm. Find its area.",
     "sol": [
      {
       "p": "Compare the perimeters to find the scale factor. Areas grow with its square."
      },
      {
       "w": "$75 \\div (17 + 17 + 16) = 1.5$",
       "r": "The scale factor.",
       "m": "M1",
       "rules": [
        [
         "Similar figures",
         "matching angles are equal, and matching sides have one common ratio",
         "perimeters are in the ratio of the sides"
        ]
       ],
       "y": "One figure is an enlargement of the other, so the same scale factor works on every side."
      },
      {
       "w": "$120 \\times 1.5^2 = 270$ cm²",
       "r": "Square the factor for the area.",
       "m": "A1",
       "rules": [
        [
         "Areas of similar figures",
         "new area $=$ (scale factor)$^2 \\times$ old area",
         "$1.5^2 = 2.25$"
        ]
       ],
       "y": "An area has two directions, length and width, and both are multiplied by the scale factor."
      },
      {
       "k": "The larger sign has the base $24$ and the height $22.5$, and $\\dfrac12 \\times 24 \\times 22.5 = 270$."
      }
     ],
     "ans": "$270$ cm²"
    }
   ],
   "marks": 5,
   "pages": [
    11
   ],
   "calc": true
  },
  {
   "id": "u8-b-s-f12",
   "type": "frq",
   "level": "On-level",
   "title": "A drone",
   "stem": "A drone starts at the origin and flies in a straight line to $D(60, -20, 30)$. The units are meters, and the $z$-axis goes up.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the distance that it flies.",
     "sol": [
      {
       "p": "The start is the origin, so the changes are the coordinates of $D$."
      },
      {
       "w": "$\\sqrt{60^2 + (-20)^2 + 30^2}$",
       "r": "Square each one.",
       "m": "M1",
       "rules": [
        [
         "Distance in three dimensions",
         "$d = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2 + (z_2 - z_1)^2}$",
         "$(0, 0, 0)$ and $(60, -20, 30)$"
        ]
       ],
       "y": "It is the Pythagorean theorem used twice: first across the floor, then up."
      },
      {
       "w": "$\\sqrt{4900} = 70$ m",
       "r": "$3600 + 400 + 900$.",
       "m": "A1"
      },
      {
       "k": "It is ten times the distance to $(6, -2, 3)$, which is $\\sqrt{49} = 7$."
      }
     ],
     "ans": "$70$ m"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "It flies on in the same direction to $F$, so that $D$ is the midpoint of the whole path. Find $F$.",
     "sol": [
      {
       "p": "From $D$ to $F$ is the same step as from the origin to $D$."
      },
      {
       "w": "$F = (2 \\times 60, 2 \\times (-20), 2 \\times 30)$",
       "r": "Double each coordinate.",
       "m": "M1",
       "rules": [
        [
         "Midpoint in three dimensions",
         "$M = \\left(\\dfrac{x_1 + x_2}{2}, \\dfrac{y_1 + y_2}{2}, \\dfrac{z_1 + z_2}{2}\\right)$",
         "$D$ is halfway from the origin to $F$"
        ]
       ],
       "y": "The middle is halfway in each of the three directions."
      },
      {
       "w": "$(120, -40, 60)$",
       "r": "Work out each one.",
       "m": "A1"
      },
      {
       "k": "The middle of $0$ and $120$ is $60$, of $0$ and $-40$ is $-20$, and of $0$ and $60$ is $30$."
      }
     ],
     "ans": "$(120, -40, 60)$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "A bird is at $B(40, 0, 20)$. Is it closer to the origin or to $D$?",
     "sol": [
      {
       "p": "Compare the squares of the two distances. No square roots are needed."
      },
      {
       "w": "to the origin: $1600 + 0 + 400 = 2000$",
       "r": "The square of the distance.",
       "m": "M1",
       "rules": [
        [
         "Distance in three dimensions",
         "$d = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2 + (z_2 - z_1)^2}$",
         "$B$ with the origin, and $B$ with $D$"
        ]
       ],
       "y": "It is the Pythagorean theorem used twice: first across the floor, then up."
      },
      {
       "w": "to $D$: $20^2 + 20^2 + 10^2 = 900$, so it is closer to $D$",
       "r": "$900 < 2000$.",
       "m": "A1"
      },
      {
       "k": "The distances are about $44.7$ m and exactly $30$ m."
      }
     ],
     "ans": "Closer to $D$"
    }
   ],
   "marks": 6,
   "pages": [
    12
   ],
   "calc": true
  },
  {
   "id": "u8-b-s-f13",
   "type": "frq",
   "level": "On-level",
   "title": "A wooden post",
   "stem": "A wooden post is a cylinder with a hemisphere on top. The radius is $3$ cm, and the cylinder is $8$ cm high.\n\n[[solid cyl 3 8 | r 3 cm | h 8 cm | hemi 3 | r 3 cm]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the volume of the post to one decimal place.",
     "sol": [
      {
       "p": "Add the two volumes. Keep $\\pi$ until the end."
      },
      {
       "w": "$\\pi(3^2)(8) + \\dfrac23\\pi(3^3) = 72\\pi + 18\\pi$",
       "r": "Cylinder and hemisphere.",
       "m": "M1",
       "rules": [
        [
         "Composite solid",
         "volume of the whole $=$ sum of its parts, with any hole taken away",
         "a cylinder and a hemisphere"
        ]
       ],
       "y": "Parts that do not overlap fill the space once each."
      },
      {
       "w": "$90\\pi \\approx 282.7$ cm³",
       "r": "Round at the end.",
       "m": "A1"
      },
      {
       "k": "The post is $11$ cm high, and a full cylinder of this height has $99\\pi$ cm³, a little more."
      }
     ],
     "ans": "$282.7$ cm³"
    },
    {
     "label": "b",
     "marks": 4,
     "text": "The whole outside is painted, also the bottom. Find the painted area to one decimal place.",
     "sol": [
      {
       "p": "List what you can touch: the bottom circle, the side and the dome."
      },
      {
       "w": "bottom: $\\pi(3^2) = 9\\pi$",
       "r": "One circle only.",
       "m": "M1",
       "rules": [
        [
         "Area of a circle",
         "$A = \\pi r^2$, where $r$ is the radius",
         "$r = 3$"
        ]
       ],
       "y": "Cutting a circle into thin slices and fitting them together makes almost a rectangle $r$ high and $\\pi r$ long."
      },
      {
       "w": "side: $2\\pi(3)(8) = 48\\pi$",
       "r": "Circumference times height.",
       "m": "M1",
       "rules": [
        [
         "Cylinder surface area",
         "$S = 2\\pi r^2 + 2\\pi r h$",
         "the curved part only"
        ]
       ],
       "y": "Two circles make the ends, and the curved side unrolls to a rectangle $2\\pi r$ wide."
      },
      {
       "w": "dome: $2\\pi(3^2) = 18\\pi$",
       "r": "Half of a sphere.",
       "m": "M1",
       "rules": [
        [
         "Sphere surface area",
         "$S = 4\\pi r^2$",
         "$r = 3$, one half"
        ]
       ],
       "y": "It is the same as the area of four circles with the radius of the sphere."
      },
      {
       "w": "$75\\pi \\approx 235.6$ cm²",
       "r": "Add the three parts.",
       "m": "A1"
      },
      {
       "k": "A closed cylinder has $66\\pi$. The dome is $9\\pi$ larger than a flat top, and $66\\pi + 9\\pi = 75\\pi$."
      }
     ],
     "ans": "$235.6$ cm²"
    }
   ],
   "marks": 6,
   "pages": [
    13
   ],
   "calc": true
  },
  {
   "id": "u8-b-s-f14",
   "type": "frq",
   "level": "On-level",
   "title": "A square pyramid",
   "stem": "A pyramid has a square base with sides of $8$ cm. The top is above the center of the base, and each sloping edge is $11$ cm.\n\n[[solid pyr 8 9.434 | cap base 8 cm, sloping edge 11 cm]]",
   "parts": [
    {
     "label": "a",
     "marks": 4,
     "text": "Find the angle between a sloping edge and the base.",
     "sol": [
      {
       "p": "The shadow of a sloping edge goes from a corner to the center. So it is half of the diagonal of the base."
      },
      {
       "w": "Base diagonal: $\\sqrt{8^2 + 8^2} = \\sqrt{128} = 11.31\\ldots$",
       "r": "Use the right triangle in the base.",
       "m": "M1",
       "rules": [
        [
         "Pythagorean theorem",
         "$a^2 + b^2 = c^2$, where $c$ is the hypotenuse",
         "$a = 8$, $b = 8$"
        ]
       ],
       "y": "The squares built on the two legs have together the same area as the square on the hypotenuse: $9 + 16 = 25$."
      },
      {
       "w": "Half of it: $5.656\\ldots$ cm",
       "r": "Go from a corner to the center only.",
       "m": "A1"
      },
      {
       "w": "$\\cos\\theta = \\dfrac{5.656\\ldots}{11}$",
       "r": "Let $\\theta$ be the angle at the corner. The edge is the hypotenuse.",
       "m": "M1",
       "rules": [
        [
         "Cosine ratio",
         "$\\cos\\theta = \\dfrac{\\text{adjacent}}{\\text{hypotenuse}}$",
         "adjacent $5.656\\ldots$, hypotenuse $11$"
        ]
       ],
       "y": "Enlarging a right triangle stretches the adjacent side and the hypotenuse by the same factor, so their quotient does not change."
      },
      {
       "f": "[[geo auto | poly 0,0 5.657,0 5.657,9.434 | rt 5.657,0 0,0 5.657,9.434 | side 5.657,0 0,0 5.66 | side 0,0 5.657,9.434 11 | ang 0,0 5.657,0 5.657,9.434 θ | tag 0,0 w corner | tag 5.657,0 e center]]",
       "c": ""
      },
      {
       "w": "$\\theta = 59.1^\\circ$ $(59.05\\ldots^\\circ)$",
       "r": "Use the inverse of cosine.",
       "m": "A1",
       "rules": [
        [
         "Inverse trigonometric ratio",
         "if $\\sin\\theta = k$, then $\\theta = \\sin^{-1}k$, and the same for $\\cos$ and $\\tan$",
         "$k = 0.5142\\ldots$"
        ]
       ],
       "y": "The inverse runs the ratio backwards: it takes the ratio of the sides and gives the acute angle that has it."
      },
      {
       "k": "The height is $\\sqrt{121 - 32} = 9.43$ cm, and $\\tan^{-1}\\left(\\tfrac{9.43}{5.66}\\right)$ is also about $59^\\circ$."
      }
     ],
     "ans": "$59.1^\\circ$"
    }
   ],
   "marks": 4,
   "pages": [
    14
   ],
   "calc": true
  },
  {
   "id": "u8-b-s-f15",
   "type": "frq",
   "level": "Multistage",
   "title": "A right triangle on a grid",
   "stem": "A triangle has the corners $A(-3, 1)$, $B(5, 5)$ and $C(7, 1)$.\n\n[[plot -5 9 -2 7 | grid | poly -3,1 7,1 5,5 | tag -3,1 w A | tag 7,1 e C | tag 5,5 n B]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the slope of $AB$.",
     "sol": [
      {
       "p": "Both points are known, so compare the rise with the run."
      },
      {
       "w": "Slope of $AB$: $\\dfrac{5 - 1}{5 - (-3)} = \\dfrac{4}{8}$",
       "r": "Substitute $A$ and $B$.",
       "m": "M1",
       "rules": [
        [
         "Slope",
         "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
         "$(x_1, y_1) = (-3, 1)$, $(x_2, y_2) = (5, 5)$"
        ]
       ],
       "y": "Slope is the change in $y$ for each step of $1$ in $x$, so share the total change in $y$ over the total change in $x$."
      },
      {
       "w": "$\\dfrac{4}{8} = \\dfrac{1}{2}$",
       "r": "Divide top and bottom by $4$.",
       "m": "A1"
      },
      {
       "k": "On the grid, $AB$ climbs $1$ square for every $2$ across."
      }
     ],
     "ans": "$\\dfrac{1}{2}$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Show that the angle at $B$ is a right angle.",
     "sol": [
      {
       "p": "A right angle means that the two sides meeting at $B$ are perpendicular, so compare their slopes."
      },
      {
       "w": "Slope of $BC$: $\\dfrac{1 - 5}{7 - 5} = -2$",
       "r": "Find the slope of the other side at $B$.",
       "m": "M1",
       "rules": [
        [
         "Slope",
         "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
         "$(x_1, y_1) = (5, 5)$, $(x_2, y_2) = (7, 1)$"
        ]
       ],
       "y": "Slope is the change in $y$ for each step of $1$ in $x$, so share the total change in $y$ over the total change in $x$."
      },
      {
       "w": "$\\dfrac{1}{2} \\times (-2) = -1$, so $AB \\perp BC$",
       "r": "Multiply the slopes of the two sides.",
       "m": "A1",
       "rules": [
        [
         "Perpendicular lines",
         "$m_1 \\times m_2 = -1$",
         "$m_1 = \\tfrac12$, $m_2 = -2$"
        ]
       ],
       "y": "A quarter turn swaps the rise and the run and changes one sign, so $\\dfrac{p}{q}$ becomes $-\\dfrac{q}{p}$."
      },
      {
       "k": "The squared lengths agree: $AB^2 + BC^2 = 80 + 20 = 100$, and $AC^2 = 10^2$."
      }
     ],
     "ans": "$AB$ and $BC$ are perpendicular (AG)"
    },
    {
     "label": "c",
     "marks": 3,
     "text": "$M$ is the midpoint of $AC$. Show that $M$ is the same distance from $A$ and from $B$.",
     "sol": [
      {
       "p": "Find $M$ first. $A$ and $M$ are at the same height, so only $MB$ needs the distance formula."
      },
      {
       "f": "[[plot -5 9 -2 7 | grid | poly -3,1 7,1 5,5 | seg 2,1 5,5 cc | tag -3,1 w A | tag 7,1 e C | tag 5,5 n B | tag 2,1 s M]]",
       "c": "Mark $M$ halfway along $AC$, then join it to $B$."
      },
      {
       "w": "$M = \\left(\\dfrac{-3 + 7}{2}, \\dfrac{1 + 1}{2}\\right) = (2, 1)$",
       "r": "Take the means of the coordinates of $A$ and $C$.",
       "m": "M1",
       "rules": [
        [
         "Midpoint formula",
         "$M = \\left(\\dfrac{x_1 + x_2}{2}, \\dfrac{y_1 + y_2}{2}\\right)$",
         "$(x_1, y_1) = (-3, 1)$, $(x_2, y_2) = (7, 1)$"
        ]
       ],
       "y": "The midpoint is halfway across and halfway up, so each of its coordinates is the mean of the two ends."
      },
      {
       "w": "$MA = 2 - (-3) = 5$",
       "r": "Subtract the $x$-coordinates, because $MA$ is horizontal.",
       "m": "A1"
      },
      {
       "w": "$MB = \\sqrt{(5 - 2)^2 + (5 - 1)^2} = \\sqrt{25} = 5$",
       "r": "Substitute $M$ and $B$.",
       "m": "A1",
       "rules": [
        [
         "Distance formula",
         "$d = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$",
         "$(x_1, y_1) = (2, 1)$, $(x_2, y_2) = (5, 5)$"
        ]
       ],
       "y": "The two differences are the legs of a right triangle, and the distance is its hypotenuse."
      },
      {
       "k": "$M$ is also $5$ from $C$, so a circle with center $M$ passes through all three corners."
      }
     ],
     "ans": "$MA = MB = 5$ (AG)"
    },
    {
     "label": "d",
     "marks": 3,
     "text": "Find the equation of the line through $C$ that is parallel to $AB$.",
     "sol": [
      {
       "p": "Copy the slope of $AB$, then use $C$ to place the line."
      },
      {
       "w": "$y - 1 = \\dfrac{1}{2}(x - 7)$",
       "r": "Use slope $\\tfrac12$ and the point $C(7, 1)$.",
       "m": "M1",
       "rules": [
        [
         "Parallel lines",
         "$m_2 = m_1$",
         "$m_1 = m_2 = \\tfrac12$"
        ],
        [
         "Point-slope form",
         "$y - y_1 = m(x - x_1)$",
         "$m = \\tfrac12$, $x_1 = 7$, $y_1 = 1$"
        ]
       ],
       "y": "Parallel lines rise by the same amount for each step across, so they never get closer or farther apart.\nThe slope from $(x_1, y_1)$ to any point $(x, y)$ on the line is $\\dfrac{y - y_1}{x - x_1} = m$. Multiply across."
      },
      {
       "w": "$y = \\dfrac{1}{2}x - \\dfrac{7}{2} + 1$",
       "r": "Expand the bracket and add $1$ to both sides.",
       "m": "A1",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "$\\tfrac12$ multiplies $x - 7$"
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "w": "$y = \\dfrac{1}{2}x - \\dfrac{5}{2}$",
       "r": "Combine the constants.",
       "m": "A1"
      },
      {
       "k": "At $x = 7$ the height is $\\tfrac72 - \\tfrac52 = 1$, which is $C$."
      }
     ],
     "ans": "$y = \\dfrac{1}{2}x - \\dfrac{5}{2}$"
    }
   ],
   "marks": 10,
   "pages": [
    1,
    2,
    3
   ],
   "calc": true
  },
  {
   "id": "u8-b-s-f16",
   "type": "frq",
   "level": "Multistage",
   "title": "Does the line touch the circle?",
   "stem": "A circle has the equation $x^2 + y^2 - 10x - 6y + 14 = 0$. The line $L$ is $y = 2x + 3$.\n\n[[plot -9 15 -5 13 | step 2 2 | grid | fn 3+sqrt(20-(x-5)^2) ; 0.52787 9.47213 | fn 3-sqrt(20-(x-5)^2) ; 0.52787 9.47213 | line 2,3 | name 4.9,11.4 L]]",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Show that the center is $(5, 3)$ and find the exact radius.",
     "sol": [
      {
       "p": "Complete the square for $x$ and for $y$."
      },
      {
       "w": "$(x^2 - 10x) + (y^2 - 6y) = -14$",
       "r": "Group the terms.",
       "m": "M1"
      },
      {
       "w": "$(x - 5)^2 + (y - 3)^2 = -14 + 25 + 9 = 20$",
       "r": "Add $25$ and $9$ to both sides.",
       "m": "A1",
       "rules": [
        [
         "Completing the square",
         "$x^2 + bx + \\left(\\dfrac{b}{2}\\right)^2 = \\left(x + \\dfrac{b}{2}\\right)^2$",
         "halves of $-10$ and $-6$ are $-5$ and $-3$"
        ]
       ],
       "y": "A square of side $x + \\tfrac b2$ is made of $x^2$, two strips of $\\tfrac b2$ by $x$, and a corner square of side $\\tfrac b2$."
      },
      {
       "w": "center $(5, 3)$, radius $\\sqrt{20} = 2\\sqrt5$",
       "r": "Compare with the general form.",
       "m": "A1",
       "rules": [
        [
         "Equation of a circle",
         "$(x - h)^2 + (y - k)^2 = r^2$ has center $(h, k)$ and radius $r$",
         "$h = 5$, $k = 3$, $r^2 = 20$"
        ]
       ],
       "y": "It says that the distance from $(x, y)$ to the center is $r$, with both sides squared."
      },
      {
       "k": "$(7, 7)$ fits the first equation: $49 + 49 - 70 - 42 + 14 = 0$, and $4 + 16 = 20$."
      }
     ],
     "ans": "Radius $2\\sqrt5$"
    },
    {
     "label": "b",
     "marks": 4,
     "text": "Find the distance from the center to $L$.",
     "sol": [
      {
       "p": "Go from the center at a right angle to $L$, and find where you meet it."
      },
      {
       "w": "$y - 3 = -\\dfrac12(x - 5)$",
       "r": "The slope is the opposite reciprocal of $2$.",
       "m": "M1",
       "rules": [
        [
         "Perpendicular lines",
         "$m_1 \\times m_2 = -1$",
         "$2 \\times \\left(-\\dfrac12\\right) = -1$"
        ]
       ],
       "y": "A quarter turn swaps the rise and the run and changes one sign, so $\\dfrac{p}{q}$ becomes $-\\dfrac{q}{p}$."
      },
      {
       "w": "$2x + 3 - 3 = -\\dfrac12(x - 5)$",
       "r": "Put in $y = 2x + 3$.",
       "m": "M1"
      },
      {
       "w": "$x = 1$ and $y = 5$",
       "r": "$2.5x = 2.5$.",
       "m": "A1"
      },
      {
       "w": "$\\sqrt{(5 - 1)^2 + (3 - 5)^2} = \\sqrt{20}$",
       "r": "From $(5, 3)$ to $(1, 5)$.",
       "m": "A1",
       "rules": [
        [
         "Distance from a point to a line",
         "the length of the perpendicular segment from the point to the line",
         "the path ends at $(1, 5)$"
        ]
       ],
       "y": "Any other path to the line is the hypotenuse of a right triangle with this segment as a leg, so it is longer."
      },
      {
       "f": "[[plot -9 15 -5 13 | step 2 2 | grid | fn 3+sqrt(20-(x-5)^2) ; 0.52787 9.47213 | fn 3-sqrt(20-(x-5)^2) ; 0.52787 9.47213 | line 2,3 | seg 5,3 1,5 cc | tag 5,3 e (5, 3) | tag 1,5 nw (1, 5)]]",
       "c": ""
      },
      {
       "k": "$(1, 5)$ is on $L$, because $2 \\times 1 + 3 = 5$."
      }
     ],
     "ans": "$\\sqrt{20}$, or $2\\sqrt5$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "What does this tell you about $L$ and the circle?",
     "sol": [
      {
       "p": "Compare the distance with the radius."
      },
      {
       "w": "The distance is equal to the radius",
       "r": "Both are $2\\sqrt5$.",
       "m": "M1"
      },
      {
       "w": "So $L$ is a tangent, and it touches the circle at $(1, 5)$",
       "r": "Every other point of $L$ is farther away.",
       "m": "A1",
       "rules": [
        [
         "Tangent and radius",
         "a tangent to a circle is perpendicular to the radius at the point of contact",
         "the radius to $(1, 5)$ is perpendicular to $L$"
        ]
       ],
       "y": "The radius to that point is the shortest path from the center to the line, and the shortest path meets a line at a right angle."
      },
      {
       "k": "The point $(1, 5)$ is on the circle: $1 + 25 - 10 - 30 + 14 = 0$."
      }
     ],
     "ans": "$L$ is a tangent at $(1, 5)$"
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
   "id": "u8-b-s-f17",
   "type": "frq",
   "level": "Multistage",
   "title": "A glass pyramid",
   "stem": "A glass pyramid stands on a square base. The corners of the base are $O(0, 0, 0)$, $A(16, 0, 0)$, $B(16, 16, 0)$ and $C(0, 16, 0)$. The top $V$ is $15$ m above the center of the base. The units are meters.\n\n[[geo auto 300 230 | seg 0,0 16,0 | seg 16,0 23.2,5.6 | dash 0,0 7.2,5.6 | dash 7.2,5.6 23.2,5.6 | seg 0,0 11.6,17.8 | seg 16,0 11.6,17.8 | seg 23.2,5.6 11.6,17.8 | dash 7.2,5.6 11.6,17.8 | dash 11.6,2.8 11.6,17.8 | tag 0,0 sw O | tag 16,0 s A | tag 23.2,5.6 e B | tag 7.2,5.6 w C | tag 11.6,17.8 n V]]",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Write the coordinates of $V$ and find the length of the edge $OV$.",
     "sol": [
      {
       "p": "Find the center of the base first. $V$ is straight above it."
      },
      {
       "w": "The center is $(8, 8, 0)$, so $V$ is $(8, 8, 15)$",
       "r": "Halfway from $O$ to $B$, then $15$ up.",
       "m": "A1",
       "rules": [
        [
         "Midpoint in three dimensions",
         "$M = \\left(\\dfrac{x_1 + x_2}{2}, \\dfrac{y_1 + y_2}{2}, \\dfrac{z_1 + z_2}{2}\\right)$",
         "$O(0, 0, 0)$ and $B(16, 16, 0)$"
        ]
       ],
       "y": "The middle is halfway in each of the three directions."
      },
      {
       "w": "$OV = \\sqrt{8^2 + 8^2 + 15^2} = \\sqrt{353}$",
       "r": "The changes are the coordinates of $V$.",
       "m": "M1",
       "rules": [
        [
         "Distance in three dimensions",
         "$d = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2 + (z_2 - z_1)^2}$",
         "$(0, 0, 0)$ and $(8, 8, 15)$"
        ]
       ],
       "y": "It is the Pythagorean theorem used twice: first across the floor, then up."
      },
      {
       "w": "$18.8$ m",
       "r": "Round to one decimal place.",
       "m": "A1"
      },
      {
       "k": "The edge is longer than the height of $15$ m, as it must be."
      }
     ],
     "ans": "$V(8, 8, 15)$, $18.8$ m"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Find the angle between a triangular face and the base.",
     "sol": [
      {
       "p": "Use the center of the base, the midpoint of $OA$ and the top $V$."
      },
      {
       "f": "[[geo auto 200 230 | poly 0,0 8,0 8,15 | rt 8,0 0,0 8,15 | side 8,0 0,0 8 | side 8,15 8,0 15 | ang 0,0 8,0 8,15 θ | tag 8,15 n V]]",
       "c": "Let $\\theta$ be the angle."
      },
      {
       "w": "From the midpoint of $OA$ to the center is $8$ m",
       "r": "Half of the side.",
       "m": "M1"
      },
      {
       "w": "$\\tan\\theta = \\dfrac{15}{8}$",
       "r": "Opposite over adjacent.",
       "m": "M1",
       "rules": [
        [
         "Tangent ratio",
         "$\\tan\\theta = \\dfrac{\\text{opposite}}{\\text{adjacent}}$",
         "opposite $15$, adjacent $8$"
        ]
       ],
       "y": "Tangent measures the steepness of a line at angle $\\theta$: rise over run. Every right triangle with that angle has the same steepness."
      },
      {
       "w": "$61.9^\\circ$",
       "r": "Inverse tangent.",
       "m": "A1"
      },
      {
       "k": "A slant edge makes $\\tan^{-1}\\left(\\dfrac{15}{8\\sqrt2}\\right) \\approx 53.0^\\circ$, a little less steep than a face."
      }
     ],
     "ans": "$61.9^\\circ$"
    },
    {
     "label": "c",
     "marks": 3,
     "text": "The four faces are made of glass. Find the area of the glass.",
     "sol": [
      {
       "p": "Each face is a triangle with a base of $16$ m. Its height is the slant height."
      },
      {
       "w": "slant height: $\\sqrt{8^2 + 15^2} = 17$ m",
       "r": "From the triangle in (b).",
       "m": "M1",
       "rules": [
        [
         "Pythagorean theorem",
         "$a^2 + b^2 = c^2$, where $c$ is the hypotenuse",
         "legs $8$ and $15$"
        ]
       ],
       "y": "The squares built on the two legs have together the same area as the square on the hypotenuse: $9 + 16 = 25$."
      },
      {
       "w": "$4 \\times \\dfrac12 \\times 16 \\times 17$",
       "r": "Four equal triangles, without the base.",
       "m": "M1",
       "rules": [
        [
         "Surface area of a pyramid",
         "base area $+$ each triangle $\\left(\\dfrac12 \\times \\text{side} \\times \\text{slant height}\\right)$",
         "the four faces only"
        ]
       ],
       "y": "The faces of a pyramid are its base and one triangle on every side."
      },
      {
       "w": "$544$ m²",
       "r": "$32 \\times 17$.",
       "m": "A1"
      },
      {
       "k": "Four times the triangle area must be more than the base area, $256$ m², and it is."
      }
     ],
     "ans": "$544$ m²"
    }
   ],
   "marks": 9,
   "pages": [
    12,
    13,
    14
   ],
   "calc": true
  }
 ]
};
