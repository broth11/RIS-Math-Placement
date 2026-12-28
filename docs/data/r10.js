window.UNITS=window.UNITS||{};
window.UNITS.r10={
 "id": "r10",
 "no": 10,
 "title": "Right Angle Trigonometry",
 "pages": [
  {
   "n": 1,
   "title": "The Pythagorean theorem",
   "skills": "9.03",
   "topic": "Right triangles",
   "uses": [],
   "goal": "Find a side of a right triangle from the other two, and test if a triangle has a right angle.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "r10-p1-m1",
     "type": "mcq",
     "kind": "Definition",
     "stem": "In $a^2 + b^2 = c^2$, which side is $c$?\n\n[[geo auto | poly 0,0 4,0 4,3 | rt 4,0 0,0 4,3 | side 4,0 0,0 b | side 4,3 4,0 a | side 0,0 4,3 c]]",
     "opts": [
      {
       "t": "The hypotenuse",
       "fb": "It is opposite the right angle and is the longest side.",
       "ok": true
      },
      {
       "t": "The side next to the right angle",
       "fb": "Sides next to it are legs.",
       "ok": false,
       "y": "The sides that meet at the right angle are the legs."
      },
      {
       "t": "Either leg",
       "fb": "The legs are $a$ and $b$.",
       "ok": false,
       "y": "Those two letters are the legs."
      },
      {
       "t": "The shortest side",
       "fb": "The shortest side is a leg.",
       "ok": false,
       "y": "A leg is shorter than the side across from the right angle."
      }
     ],
     "sol": [
      {
       "p": "Find the right angle in the picture first, then look across from it."
      },
      {
       "w": "$c$ faces the right angle",
       "r": "The hypotenuse is always the longest side.",
       "rules": [
        [
         "Pythagorean theorem",
         "$a^2 + b^2 = c^2$, where $c$ is the hypotenuse",
         "$c$ stands alone on its side of the equation"
        ]
       ],
       "y": "The squares built on the two legs have together the same area as the square on the hypotenuse: $9 + 16 = 25$."
      },
      {
       "k": "With legs $3$ and $4$ the value of $c$ is $5$, longer than both."
      }
     ],
     "marks": 1
    },
    {
     "id": "r10-p1-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "A right triangle has legs $6$ and $8$. What is the hypotenuse?\n\n[[geo auto | poly 0,0 8,0 8,6 | rt 8,0 0,0 8,6 | side 8,0 0,0 8 | side 8,6 8,0 6 | side 0,0 8,6 ?]]",
     "opts": [
      {
       "t": "$\\sqrt{28}$",
       "fb": "Add the squares, do not subtract.",
       "ok": false,
       "y": "Subtracted the squares, which is how a leg is found."
      },
      {
       "t": "$10$",
       "fb": "$36 + 64 = 100$.",
       "ok": true
      },
      {
       "t": "$14$",
       "fb": "The legs are squared before adding.",
       "ok": false,
       "y": "Added the sides without squaring them."
      },
      {
       "t": "$100$",
       "fb": "Take the square root at the end.",
       "ok": false,
       "y": "Stopped before taking the square root."
      }
     ],
     "sol": [
      {
       "p": "The unknown side is across from the right angle, so square the two known sides and add."
      },
      {
       "f": "[[geo auto | poly 0,0 8,0 8,6 | rt 8,0 0,0 8,6 | side 8,0 0,0 8 | side 8,6 8,0 6 | side 0,0 8,6 c]]",
       "c": ""
      },
      {
       "w": "$c^2 = 6^2 + 8^2 = 100$",
       "r": "Let $c$ be the hypotenuse, and add the squares of the legs.",
       "rules": [
        [
         "Pythagorean theorem",
         "$a^2 + b^2 = c^2$, where $c$ is the hypotenuse",
         "$a = 6$, $b = 8$"
        ]
       ],
       "y": "The squares built on the two legs have together the same area as the square on the hypotenuse: $9 + 16 = 25$."
      },
      {
       "w": "$c = 10$",
       "r": "Take the square root."
      },
      {
       "k": "The result is longer than $8$ and shorter than $6 + 8$, as a hypotenuse must be."
      }
     ],
     "marks": 1
    },
    {
     "id": "r10-p1-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A right triangle has hypotenuse $13$ and one leg $5$. A student finds the other leg with $13^2 + 5^2$. What is wrong?\n\n[[geo auto | poly 0,0 12,0 12,5 | rt 12,0 0,0 12,5 | side 12,0 0,0 ? | side 12,5 12,0 5 | side 0,0 12,5 13]]",
     "opts": [
      {
       "t": "They should subtract: $13^2 - 5^2$",
       "fb": "The unknown is a leg, not the hypotenuse.",
       "ok": true
      },
      {
       "t": "The leg is the longest side",
       "fb": "The hypotenuse is longest.",
       "ok": false,
       "y": "The longest side is already known here."
      },
      {
       "t": "They should add $13 + 5$",
       "fb": "Use the squares.",
       "ok": false,
       "y": "Adding the squares is right only when the hypotenuse is missing."
      },
      {
       "t": "Nothing is wrong",
       "fb": "The answer would be longer than the hypotenuse.",
       "ok": false,
       "y": "That sum gives a side longer than the hypotenuse, which a leg cannot be."
      }
     ],
     "sol": [
      {
       "p": "Use the picture to decide whether the unknown side is a leg or the hypotenuse."
      },
      {
       "f": "[[geo auto | poly 0,0 12,0 12,5 | rt 12,0 0,0 12,5 | side 12,0 0,0 b | side 12,5 12,0 5 | side 0,0 12,5 13]]",
       "c": ""
      },
      {
       "w": "$b^2 = 13^2 - 5^2 = 144$, so $b = 12$",
       "r": "Let $b$ be the unknown leg, and subtract the known leg squared.",
       "rules": [
        [
         "Pythagorean theorem",
         "$a^2 + b^2 = c^2$, where $c$ is the hypotenuse",
         "$c = 13$, $a = 5$"
        ]
       ],
       "y": "The squares built on the two legs have together the same area as the square on the hypotenuse: $9 + 16 = 25$."
      },
      {
       "k": "Adding back, $5^2 + 12^2 = 169 = 13^2$."
      }
     ],
     "marks": 1
    },
    {
     "id": "r10-p1-m4",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Which side lengths make a right triangle?",
     "opts": [
      {
       "t": "$7, 24, 25$",
       "fb": "$49 + 576 = 625$.",
       "ok": true
      },
      {
       "t": "$5, 10, 12$",
       "fb": "$25 + 100 = 125 \\ne 144$.",
       "ok": false,
       "y": "The smaller squares fall short here, so the angle is wider than a right angle."
      },
      {
       "t": "$8, 9, 10$",
       "fb": "$64 + 81 = 145 \\ne 100$.",
       "ok": false,
       "y": "The smaller squares overshoot by a long way, so no angle is a right angle."
      },
      {
       "t": "$4, 5, 6$",
       "fb": "$16 + 25 = 41 \\ne 36$.",
       "ok": false,
       "y": "The two smaller squares come to more than the largest one."
      }
     ],
     "sol": [
      {
       "p": "Only the longest side can be a hypotenuse. Test each set of sides by squaring."
      },
      {
       "f": "[[geo auto | poly 0,0 24,0 24,7 | rt 24,0 0,0 24,7 | side 24,0 0,0 24 | side 24,7 24,0 7 | side 0,0 24,7 25]]",
       "c": ""
      },
      {
       "w": "$7^2 + 24^2 = 625 = 25^2$",
       "r": "Test the two shorter squares against the longest.",
       "rules": [
        [
         "Pythagorean converse",
         "if $a^2 + b^2 = c^2$ for the longest side $c$, the triangle has a right angle",
         "$a = 7$, $b = 24$, $c = 25$"
        ]
       ],
       "y": "Only a right angle makes the squares balance. A wider angle makes $c^2$ too big and a sharper one too small."
      },
      {
       "k": "Working backwards, $625 - 576 = 49$, the square of the third side."
      }
     ],
     "marks": 1
    },
    {
     "id": "r10-p1-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Find the hypotenuse",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "A right triangle has legs $9$ cm and $12$ cm. Find the hypotenuse.\n\n[[geo auto | poly 0,0 12,0 12,9 | rt 12,0 0,0 12,9 | side 12,0 0,0 12 cm | side 12,9 12,0 9 cm | side 0,0 12,9 ?]]",
       "sol": [
        {
         "p": "Both known sides are legs, so the missing side is the hypotenuse."
        },
        {
         "f": "[[geo auto | poly 0,0 12,0 12,9 | rt 12,0 0,0 12,9 | side 12,0 0,0 12 cm | side 12,9 12,0 9 cm | side 0,0 12,9 c]]",
         "c": ""
        },
        {
         "w": "$c^2 = 9^2 + 12^2 = 225$",
         "r": "Let $c$ be the hypotenuse, and add the squares of the legs.",
         "m": "M1",
         "rules": [
          [
           "Pythagorean theorem",
           "$a^2 + b^2 = c^2$, where $c$ is the hypotenuse",
           "$a = 9$, $b = 12$"
          ]
         ],
         "y": "The squares built on the two legs have together the same area as the square on the hypotenuse: $9 + 16 = 25$."
        },
        {
         "w": "$c = 15$ cm",
         "r": "Take the positive square root.",
         "m": "A1"
        },
        {
         "k": "It is a $3$, $4$, $5$ triangle made three times as big."
        }
       ],
       "ans": "$15$ cm"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "A right triangle has hypotenuse $17$ cm and one leg $8$ cm. Find the other leg.\n\n[[geo auto | poly 0,0 15,0 15,8 | rt 15,0 0,0 15,8 | side 15,0 0,0 ? | side 15,8 15,0 8 cm | side 0,0 15,8 17 cm]]",
       "sol": [
        {
         "p": "The longest side is given, so this time a leg is missing."
        },
        {
         "f": "[[geo auto | poly 0,0 15,0 15,8 | rt 15,0 0,0 15,8 | side 15,0 0,0 b | side 15,8 15,0 8 cm | side 0,0 15,8 17 cm]]",
         "c": ""
        },
        {
         "w": "$b^2 = 17^2 - 8^2 = 225$",
         "r": "Let $b$ be the other leg, and subtract the known leg squared.",
         "m": "M1",
         "rules": [
          [
           "Pythagorean theorem",
           "$a^2 + b^2 = c^2$, where $c$ is the hypotenuse",
           "$c = 17$, $a = 8$"
          ]
         ],
         "y": "The squares built on the two legs have together the same area as the square on the hypotenuse: $9 + 16 = 25$."
        },
        {
         "w": "$b = 15$ cm",
         "r": "Take the square root.",
         "m": "A1"
        },
        {
         "k": "Putting the legs back, $64 + 225 = 289$, which is $17^2$."
        }
       ],
       "ans": "$15$ cm"
      }
     ],
     "marks": 4
    },
    {
     "id": "r10-p1-f2",
     "type": "frq",
     "level": "On-level",
     "title": "In a rectangle",
     "stem": "A rectangle is $24$ cm long and $10$ cm wide.\n\n[[geo auto | poly 0,0 24,0 24,10 0,10 | side 24,0 0,0 24 cm | side 24,10 24,0 10 cm | dash 0,0 24,10]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the length of its diagonal.",
       "sol": [
        {
         "p": "The diagonal cuts the rectangle into two right triangles, with the sides as legs."
        },
        {
         "f": "[[geo auto | plain 0,0 24,0 24,10 0,10 | poly 0,0 24,0 24,10 | rt 24,0 0,0 24,10 | side 24,0 0,0 24 cm | side 24,10 24,0 10 cm | side 0,0 24,10 d]]",
         "c": "Use the shaded triangle. Its right angle is at the corner, so $d$ is the hypotenuse."
        },
        {
         "w": "$d^2 = 24^2 + 10^2 = 676$",
         "r": "Let $d$ be the length of the diagonal, the hypotenuse of a right triangle.",
         "m": "M1",
         "rules": [
          [
           "Pythagorean theorem",
           "$a^2 + b^2 = c^2$, where $c$ is the hypotenuse",
           "$a = 24$, $b = 10$"
          ]
         ],
         "y": "The squares built on the two legs have together the same area as the square on the hypotenuse: $9 + 16 = 25$."
        },
        {
         "w": "$d = 26$ cm",
         "r": "Take the square root.",
         "m": "A1"
        },
        {
         "k": "The diagonal is longer than either side and shorter than the two together."
        }
       ],
       "ans": "$26$ cm"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "How much longer is walking along two sides than along the diagonal?",
       "sol": [
        {
         "p": "Compare two routes between the same corners: along the edges, or straight across."
        },
        {
         "w": "$24 + 10 = 34$ cm",
         "r": "Add the two sides.",
         "m": "M1"
        },
        {
         "w": "$34 - 26 = 8$ cm",
         "r": "Subtract the diagonal.",
         "m": "A1"
        },
        {
         "k": "The straight route is the shorter one, and $26 + 8 = 34$."
        }
       ],
       "ans": "$8$ cm"
      }
     ],
     "marks": 4
    },
    {
     "id": "r10-p1-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Ladder",
     "stem": "A $6$ m ladder leans against a wall. Its foot is $2$ m from the wall.\n\n[[geo auto | seg -0.8,0 2.5,0 | seg 2,0 2,6.339 | bold 0,0 2,5.66 | rt 2,0 0,0 2,5.66 | side 2,0 0,0 2 m | side 2,5.66 2,0 h | side 0,0 2,5.66 6 m]]",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "How high up the wall does it reach? Give the answer to $3$ significant figures.",
       "sol": [
        {
         "p": "The wall and ground meet at a right angle, so the ladder is the longest side of a right triangle."
        },
        {
         "w": "$h^2 + 2^2 = 6^2$",
         "r": "The ladder is the hypotenuse.",
         "m": "M1",
         "rules": [
          [
           "Pythagorean theorem",
           "$a^2 + b^2 = c^2$, where $c$ is the hypotenuse",
           "legs $h$ and $2$, hypotenuse $6$"
          ]
         ],
         "y": "The squares built on the two legs have together the same area as the square on the hypotenuse: $9 + 16 = 25$."
        },
        {
         "w": "$h^2 = 32$",
         "r": "Subtract $4$.",
         "m": "M1"
        },
        {
         "w": "$h = \\sqrt{32} = 5.66$ m",
         "r": "Take the square root.",
         "m": "A1"
        },
        {
         "k": "The height must be less than the $6$ m ladder."
        }
       ],
       "ans": "$5.66$ m"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "To reach $5.8$ m, should the foot move closer or further?",
       "sol": [
        {
         "p": "The ladder stays $6$ m long, so the height and the base trade off."
        },
        {
         "f": "[[geo auto 230 200 | seg -0.4,0 2.4,0 | seg 2,0 2,6.3 | bold 0.464,0 2,5.8 | dash 0,0 2,5.657 | side 2,5.8 2,0 5.8 m | tag 1.232,2.9 w 6 m | tag 1.232,0 s ? ]]",
         "c": "The dashed ladder is the old position. The new one is steeper."
        },
        {
         "w": "Closer, because a smaller base gives a greater height",
         "r": "A smaller base leaves more of the $6^2$ for the height.",
         "m": "R1",
         "rules": [
          [
           "Pythagorean theorem",
           "$a^2 + b^2 = c^2$, where $c$ is the hypotenuse",
           "the two squares always add to $36$"
          ]
         ],
         "y": "The squares built on the two legs have together the same area as the square on the hypotenuse: $9 + 16 = 25$."
        },
        {
         "k": "At $5.8$ m the base would be $\\sqrt{36 - 33.64} \\approx 1.5$ m, less than $2$ m."
        }
       ],
       "ans": "Closer"
      }
     ],
     "marks": 4
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 2,
   "title": "Special right triangles and exact values",
   "skills": "9.04",
   "topic": "Right triangles",
   "uses": [
    1
   ],
   "goal": "Use the sides of $45^\\circ$-$45^\\circ$-$90^\\circ$ and $30^\\circ$-$60^\\circ$-$90^\\circ$ triangles to write exact lengths and ratios.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "r10-p2-m1",
     "type": "mcq",
     "kind": "First step",
     "stem": "A $30$-$60$-$90$ triangle has hypotenuse $14$. Which side has length $7$?\n\n[[geo auto | poly 0,0 12.12,0 12.12,7 | rt 12.12,0 0,0 12.12,7 | ang 0,0 12.12,0 12.12,7 30° | ang 12.12,7 0,0 12.12,0 60° | side 0,0 12.12,7 14]]",
     "opts": [
      {
       "t": "Both of the shorter sides",
       "fb": "They have different lengths.",
       "ok": false,
       "y": "Only an isosceles right triangle has two equal legs, and this one has angles $30^\\circ$ and $60^\\circ$."
      },
      {
       "t": "The side facing the $60^\\circ$ angle",
       "fb": "That side is longer than half.",
       "ok": false,
       "y": "The side facing $60^\\circ$ is $7\\sqrt{3}$, about $12.1$."
      },
      {
       "t": "The altitude to the hypotenuse",
       "fb": "That is not a side of the triangle.",
       "ok": false,
       "y": "The altitude is $\\dfrac{7\\sqrt3}{2}$, about $6.1$."
      },
      {
       "t": "The side facing the $30^\\circ$ angle",
       "fb": "The shortest side is half the hypotenuse.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "The smallest side faces the smallest angle. In this triangle it has a fixed share of the hypotenuse."
      },
      {
       "f": "[[geo auto 220 170 | poly 0,0 8.66,0 8.66,5 | rt 8.66,0 0,0 8.66,5 | side 8.66,0 0,0 x√3 | side 8.66,5 8.66,0 x | side 0,0 8.66,5 2x = 14 | ang 0,0 8.66,0 8.66,5 30° | ang 8.66,5 0,0 8.66,0 60°]]",
       "c": "Let $x$ be the shortest side. It is opposite $30^\\circ$."
      },
      {
       "w": "Shortest side $= \\dfrac{14}{2} = 7$",
       "r": "Halve the hypotenuse.",
       "rules": [
        [
         "30-60-90 triangle",
         "the sides facing $30^\\circ$, $60^\\circ$ and $90^\\circ$ are $k$, $k\\sqrt{3}$ and $2k$",
         "$2k = 14$, so $k = 7$"
        ]
       ],
       "y": "It is half of an equilateral triangle of side $2k$, and the Pythagorean theorem gives its height, $k\\sqrt{3}$."
      },
      {
       "k": "The other leg is $7\\sqrt3$, and $49 + 147 = 196 = 14^2$."
      }
     ],
     "marks": 1
    },
    {
     "id": "r10-p2-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "What is the exact value of $\\sin 45^\\circ$?\n\n[[geo auto | poly 0,0 4,0 4,4 | rt 4,0 0,0 4,4 | ang 0,0 4,0 4,4 45° | tick 0,0 4,0 | tick 4,0 4,4]]",
     "opts": [
      {
       "t": "$\\dfrac{\\sqrt2}{2}$",
       "fb": "Opposite $1$ over hypotenuse $\\sqrt2$.",
       "ok": true
      },
      {
       "t": "$\\dfrac{\\sqrt3}{2}$",
       "fb": "That is $\\sin 60^\\circ$.",
       "ok": false,
       "y": "$\\dfrac{\\sqrt3}{2}$ belongs to $60^\\circ$."
      },
      {
       "t": "$1$",
       "fb": "That is $\\tan 45^\\circ$.",
       "ok": false,
       "y": "$1$ is opposite over adjacent, which is the tangent."
      },
      {
       "t": "$\\dfrac12$",
       "fb": "That is $\\sin 30^\\circ$.",
       "ok": false,
       "y": "$\\dfrac12$ belongs to $30^\\circ$."
      }
     ],
     "sol": [
      {
       "p": "An isosceles right triangle with legs $1$ gives every exact value for $45^\\circ$."
      },
      {
       "f": "[[geo auto 220 170 | poly 0,0 4,0 4,4 | rt 4,0 0,0 4,4 | side 4,0 0,0 1 | side 4,4 4,0 1 | side 0,0 4,4 √2 | ang 0,0 4,0 4,4 45°]]",
       "c": "Half of a unit square."
      },
      {
       "w": "Legs $1$ and $1$, hypotenuse $\\sqrt2$",
       "r": "Draw the simplest such triangle.",
       "rules": [
        [
         "45-45-90 triangle",
         "the legs are equal, and the hypotenuse is a leg $\\times \\sqrt{2}$",
         "the legs are $1$"
        ]
       ],
       "y": "It is half of a square cut along its diagonal, and $1^2 + 1^2 = (\\sqrt{2})^2$."
      },
      {
       "w": "$\\sin 45^\\circ = \\dfrac{1}{\\sqrt2} = \\dfrac{\\sqrt2}{2}$",
       "r": "Divide the opposite side by the hypotenuse, then clear the root below.",
       "rules": [
        [
         "Sine ratio",
         "$\\sin\\theta = \\dfrac{\\text{opposite}}{\\text{hypotenuse}}$",
         "opposite $1$, hypotenuse $\\sqrt2$"
        ]
       ],
       "y": "Right triangles with the same acute angle are similar, so this ratio of sides is the same in all of them, whatever their size."
      },
      {
       "k": "$\\dfrac{\\sqrt2}{2} \\approx 0.707$, which matches the calculator value of $\\sin 45^\\circ$."
      }
     ],
     "marks": 1
    },
    {
     "id": "r10-p2-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "The shorter leg of a $30$-$60$-$90$ triangle is $5$. What is the longer leg?\n\n[[geo auto | poly 0,0 8.66,0 8.66,5 | rt 8.66,0 0,0 8.66,5 | ang 0,0 8.66,0 8.66,5 30° | side 8.66,0 8.66,5 5]]",
     "opts": [
      {
       "t": "$5\\sqrt3$",
       "fb": "Multiply the shorter leg by $\\sqrt3$.",
       "ok": true
      },
      {
       "t": "$10$",
       "fb": "That is the hypotenuse.",
       "ok": false,
       "y": "Doubling the shorter leg gives the hypotenuse."
      },
      {
       "t": "$5\\sqrt2$",
       "fb": "$\\sqrt2$ belongs to the other triangle.",
       "ok": false,
       "y": "$\\sqrt2$ is the factor in a $45$-$45$-$90$ triangle."
      },
      {
       "t": "$\\dfrac{5}{\\sqrt3}$",
       "fb": "The longer leg is longer.",
       "ok": false,
       "y": "Divided instead of multiplying, which gives a length less than $5$."
      }
     ],
     "sol": [
      {
       "p": "Name the three sides of the pattern, then match the one that is given."
      },
      {
       "f": "[[geo auto 220 170 | poly 0,0 8.66,0 8.66,5 | rt 8.66,0 0,0 8.66,5 | side 8.66,0 0,0 ? | side 8.66,5 8.66,0 5 | side 0,0 8.66,5 10 | ang 0,0 8.66,0 8.66,5 30° | ang 8.66,5 0,0 8.66,0 60°]]",
       "c": "The hypotenuse is twice the shorter leg."
      },
      {
       "w": "Longer leg $= 5\\sqrt3$",
       "r": "Multiply the shorter leg by $\\sqrt3$.",
       "rules": [
        [
         "30-60-90 triangle",
         "the sides facing $30^\\circ$, $60^\\circ$ and $90^\\circ$ are $k$, $k\\sqrt{3}$ and $2k$",
         "$k = 5$"
        ]
       ],
       "y": "It is half of an equilateral triangle of side $2k$, and the Pythagorean theorem gives its height, $k\\sqrt{3}$."
      },
      {
       "k": "The hypotenuse would be $10$, and Pythagoras agrees: the squares $25$ and $75$ add to $100$."
      }
     ],
     "marks": 1
    },
    {
     "id": "r10-p2-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "If $\\theta$ is acute and $\\tan\\theta = \\sqrt3$, then $\\theta =$",
     "opts": [
      {
       "t": "$90^\\circ$",
       "fb": "A right angle has no tangent.",
       "ok": false,
       "y": "In a right triangle the acute angles are less than $90^\\circ$."
      },
      {
       "t": "$30^\\circ$",
       "fb": "$\\tan 30^\\circ$ is less than $1$.",
       "ok": false,
       "y": "$\\tan 30^\\circ = \\dfrac{1}{\\sqrt3}$."
      },
      {
       "t": "$45^\\circ$",
       "fb": "$\\tan 45^\\circ = 1$.",
       "ok": false,
       "y": "At $45^\\circ$ the two legs are equal."
      },
      {
       "t": "$60^\\circ$",
       "fb": "The side facing $60^\\circ$ is $\\sqrt3$ times the side next to it.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Look for the special triangle whose two legs are in the ratio $\\sqrt3$ to $1$."
      },
      {
       "f": "[[geo auto | poly 0,0 1,0 1,1.732 | rt 1,0 0,0 1,1.732 | side 1,0 0,0 1 | side 1,1.732 1,0 √3 | side 0,0 1,1.732 2 | ang 0,0 1,0 1,1.732 θ]]",
       "c": "The legs are 1 and √3."
      },
      {
       "w": "$\\theta = 60^\\circ$",
       "r": "The side facing $\\theta$ is $\\sqrt3$ times the side next to it.",
       "rules": [
        [
         "Tangent ratio",
         "$\\tan\\theta = \\dfrac{\\text{opposite}}{\\text{adjacent}}$",
         "opposite $\\sqrt3$, adjacent $1$"
        ]
       ],
       "y": "Tangent measures the steepness of a line at angle $\\theta$: rise over run. Every right triangle with that angle has the same steepness."
      },
      {
       "k": "A tangent above $1$ needs an angle above $45^\\circ$."
      }
     ],
     "marks": 1
    },
    {
     "id": "r10-p2-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Two triangles",
     "stem": "",
     "hint": "sketch",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "A $45$-$45$-$90$ triangle has legs of length $6$. Find the hypotenuse in exact form.",
       "sol": [
        {
         "p": "Both legs are equal, so the hypotenuse follows the isosceles right triangle pattern."
        },
        {
         "f": "[[geo auto | poly 0,0 6,0 6,6 | rt 6,0 0,0 6,6 | side 6,0 0,0 6 | side 6,6 6,0 6 | side 0,0 6,6 ?]]",
         "c": ""
        },
        {
         "w": "Hypotenuse $=$ leg $\\times \\sqrt2$",
         "r": "Use the pattern for this triangle.",
         "m": "M1",
         "rules": [
          [
           "45-45-90 triangle",
           "the legs are equal, and the hypotenuse is a leg $\\times \\sqrt{2}$",
           "the leg is $6$"
          ]
         ],
         "y": "It is half of a square cut along its diagonal, and $1^2 + 1^2 = (\\sqrt{2})^2$."
        },
        {
         "w": "$6\\sqrt2$",
         "r": "Substitute the leg.",
         "m": "A1"
        },
        {
         "k": "In decimals $6\\sqrt2 \\approx 8.49$, longer than a leg and shorter than the two legs together."
        }
       ],
       "ans": "$6\\sqrt2$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "A $30$-$60$-$90$ triangle has hypotenuse $18$. Find both legs in exact form.",
       "sol": [
        {
         "p": "The hypotenuse is twice the shortest side, so start by halving it."
        },
        {
         "w": "Shorter leg $9$",
         "r": "Halve the hypotenuse.",
         "m": "A1",
         "rules": [
          [
           "30-60-90 triangle",
           "the sides facing $30^\\circ$, $60^\\circ$ and $90^\\circ$ are $k$, $k\\sqrt{3}$ and $2k$",
           "$2k = 18$"
          ]
         ],
         "y": "It is half of an equilateral triangle of side $2k$, and the Pythagorean theorem gives its height, $k\\sqrt{3}$."
        },
        {
         "w": "Longer leg $9\\sqrt3$",
         "r": "Multiply the shorter leg by $\\sqrt3$.",
         "m": "A1"
        },
        {
         "k": "The longer leg is about $15.6$, which fits between $9$ and $18$."
        }
       ],
       "ans": "$9$ and $9\\sqrt3$"
      }
     ],
     "marks": 4
    },
    {
     "id": "r10-p2-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Equilateral triangle",
     "stem": "An equilateral triangle has sides of length $10$.\n\n[[geo auto | poly 0,0 10,0 5,8.66 | side 10,0 0,0 10 | side 5,8.66 10,0 10 | side 0,0 5,8.66 10]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find its height and area in exact form.",
       "sol": [
        {
         "p": "A height splits an equilateral triangle into two $30$-$60$-$90$ triangles."
        },
        {
         "f": "[[geo auto | poly 0,0 10,0 5,8.66 | dash 5,8.66 5,0 | rt 5,0 5,8.66 10,0 | side 5,0 0,0 5 | side 5,0 5,8.66 height | side 0,0 5,8.66 10 | ang 0,0 10,0 5,8.66 60°]]",
         "c": "The height cuts the base in half, which makes a right triangle."
        },
        {
         "w": "Height $5\\sqrt3$",
         "r": "Halve the base to $5$, then multiply by $\\sqrt3$.",
         "m": "A1",
         "rules": [
          [
           "30-60-90 triangle",
           "the sides facing $30^\\circ$, $60^\\circ$ and $90^\\circ$ are $k$, $k\\sqrt{3}$ and $2k$",
           "$k = 5$"
          ]
         ],
         "y": "It is half of an equilateral triangle of side $2k$, and the Pythagorean theorem gives its height, $k\\sqrt{3}$."
        },
        {
         "w": "Area $= \\dfrac12 (10)(5\\sqrt3) = 25\\sqrt3$",
         "r": "Use half of base times height.",
         "m": "A1",
         "rules": [
          [
           "Area of a triangle",
           "$A = \\dfrac12 bh$",
           "$b = 10$, and the height is $5\\sqrt3$"
          ]
         ],
         "y": "A triangle is half of a rectangle with the same base and height."
        },
        {
         "k": "$5^2 + (5\\sqrt3)^2 = 100$, so the height fits the side of $10$."
        }
       ],
       "ans": "$5\\sqrt3$ and $25\\sqrt3$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Without a calculator, find the value of $\\sin 60^\\circ \\times \\tan 30^\\circ + \\cos 60^\\circ$.",
       "sol": [
        {
         "p": "Each angle is in the $30$-$60$-$90$ triangle, so read the three ratios from the half triangle in part (a)."
        },
        {
         "w": "$\\sin 60^\\circ = \\dfrac{\\sqrt3}{2}$, $\\tan 30^\\circ = \\dfrac{1}{\\sqrt3}$, $\\cos 60^\\circ = \\dfrac12$",
         "r": "Read the exact values.",
         "m": "A1",
         "rules": [
          [
           "30-60-90 triangle",
           "the sides facing $30^\\circ$, $60^\\circ$ and $90^\\circ$ are $k$, $k\\sqrt{3}$ and $2k$",
           "the sides are $1$, $\\sqrt3$ and $2$"
          ]
         ],
         "y": "It is half of an equilateral triangle of side $2k$, and the Pythagorean theorem gives its height, $k\\sqrt{3}$."
        },
        {
         "w": "$\\dfrac{\\sqrt3}{2} \\times \\dfrac{1}{\\sqrt3} + \\dfrac12$",
         "r": "Substitute the values.",
         "m": "M1"
        },
        {
         "w": "$\\dfrac12 + \\dfrac12 = 1$",
         "r": "Cancel $\\sqrt3$ and add.",
         "m": "A1",
         "rules": [
          [
           "Multiplying fractions",
           "$\\dfrac ab \\cdot \\dfrac cd = \\dfrac{ac}{bd}$",
           ""
          ]
         ],
         "y": "Taking $\\dfrac ab$ of $\\dfrac cd$ cuts into $b$ times as many parts and keeps $a$ times as many of them."
        },
        {
         "k": "In decimals: $0.866 \\times 0.577 + 0.5 \\approx 1.00$."
        }
       ],
       "ans": "$1$"
      }
     ],
     "marks": 5
    },
    {
     "id": "r10-p2-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "A shared height",
     "stem": "In triangle $PQR$ the angle at $P$ is $45^\\circ$, the angle at $Q$ is $60^\\circ$, and the height from $R$ to $PQ$ is $6$.\n\n[[geo auto | poly 0,0 9.464,0 6,6 | dash 6,6 6,0 | rt 6,0 6,6 9.464,0 | side 6,0 6,6 6 | ang 0,0 9.464,0 6,6 45° | ang 9.464,0 6,6 0,0 60° | tag 0,0 sw P | tag 9.464,0 se Q | tag 6,6 n R]]",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find the exact length of $PQ$.",
       "sol": [
        {
         "p": "The height cuts the triangle into one of each special right triangle. Find each part of the base."
        },
        {
         "w": "Left part $= 6$",
         "r": "In the $45$-$45$-$90$ triangle the legs are equal.",
         "m": "A1",
         "rules": [
          [
           "45-45-90 triangle",
           "the legs are equal, and the hypotenuse is a leg $\\times \\sqrt{2}$",
           "the leg is $6$"
          ]
         ],
         "y": "It is half of a square cut along its diagonal, and $1^2 + 1^2 = (\\sqrt{2})^2$."
        },
        {
         "w": "Right part $= \\dfrac{6}{\\sqrt3} = 2\\sqrt3$",
         "r": "In the other triangle the height faces $60^\\circ$.",
         "m": "A1",
         "rules": [
          [
           "30-60-90 triangle",
           "the sides facing $30^\\circ$, $60^\\circ$ and $90^\\circ$ are $k$, $k\\sqrt{3}$ and $2k$",
           "$k\\sqrt3 = 6$"
          ]
         ],
         "y": "It is half of an equilateral triangle of side $2k$, and the Pythagorean theorem gives its height, $k\\sqrt{3}$."
        },
        {
         "w": "$PQ = 6 + 2\\sqrt3$",
         "r": "Add the two parts.",
         "m": "A1"
        },
        {
         "k": "$6 + 2\\sqrt3 \\approx 9.46$, matching the drawing."
        }
       ],
       "ans": "$6 + 2\\sqrt3$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Find the exact perimeter of the triangle.",
       "sol": [
        {
         "p": "The two sloping sides are the hypotenuses of the same two right triangles."
        },
        {
         "f": "[[geo auto | poly 0,0 9.464,0 6,6 | dash 6,6 6,0 | rt 6,0 6,6 9.464,0 | side 6,6 6,0 6 | side 6,0 0,0 6 | side 9.464,0 6,0 2√3 | side 0,0 6,6 ? | side 6,6 9.464,0 ? | tag 0,0 sw P | tag 9.464,0 se Q | tag 6,6 n R]]",
         "c": "The two slanted sides are the hypotenuses of the two special triangles."
        },
        {
         "w": "$PR = 6\\sqrt2$",
         "r": "Multiply the leg $6$ by $\\sqrt2$.",
         "m": "A1",
         "rules": [
          [
           "45-45-90 triangle",
           "the legs are equal, and the hypotenuse is a leg $\\times \\sqrt{2}$",
           "the leg is $6$"
          ]
         ],
         "y": "It is half of a square cut along its diagonal, and $1^2 + 1^2 = (\\sqrt{2})^2$."
        },
        {
         "w": "$QR = 2 \\times 2\\sqrt3 = 4\\sqrt3$",
         "r": "Double the shorter leg.",
         "m": "A1",
         "rules": [
          [
           "30-60-90 triangle",
           "the sides facing $30^\\circ$, $60^\\circ$ and $90^\\circ$ are $k$, $k\\sqrt{3}$ and $2k$",
           "$k = 2\\sqrt3$"
          ]
         ],
         "y": "It is half of an equilateral triangle of side $2k$, and the Pythagorean theorem gives its height, $k\\sqrt{3}$."
        },
        {
         "w": "$6 + 2\\sqrt3 + 6\\sqrt2 + 4\\sqrt3 = 6 + 6\\sqrt2 + 6\\sqrt3$",
         "r": "Add the three sides and collect like radicals.",
         "m": "A1",
         "rules": [
          [
           "Like radicals",
           "$p\\sqrt[n]{a} + q\\sqrt[n]{a} = (p + q)\\sqrt[n]{a}$",
           "$2\\sqrt3 + 4\\sqrt3$"
          ]
         ],
         "y": "The root is the thing being counted: $2$ of them and $7$ more make $9$ of them."
        },
        {
         "k": "In decimals the sides are $9.46$, $8.49$ and $6.93$, a total of $24.88$."
        }
       ],
       "ans": "$6 + 6\\sqrt2 + 6\\sqrt3$"
      }
     ],
     "marks": 6
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 3,
   "title": "Sine, cosine and tangent",
   "skills": "9.02",
   "topic": "Ratios",
   "uses": [
    1
   ],
   "goal": "Write the three ratios of an acute angle, and connect the sine of an angle with the cosine of the other acute angle.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "r10-p3-m1",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "Which ratio is $\\tan\\theta$?\n\n[[geo auto | poly 0,0 8,0 8,6 | rt 8,0 0,0 8,6 | ang 0,0 8,6 8,0 θ]]",
     "opts": [
      {
       "t": "$\\dfrac{\\text{adjacent}}{\\text{hypotenuse}}$",
       "fb": "That is cosine.",
       "ok": false,
       "y": "Used the hypotenuse, which gives cosine: CAH."
      },
      {
       "t": "$\\dfrac{\\text{opposite}}{\\text{adjacent}}$",
       "fb": "TOA.",
       "ok": true
      },
      {
       "t": "$\\dfrac{\\text{opposite}}{\\text{hypotenuse}}$",
       "fb": "That is sine.",
       "ok": false,
       "y": "Used the hypotenuse, which gives sine: SOH."
      },
      {
       "t": "$\\dfrac{\\text{adjacent}}{\\text{opposite}}$",
       "fb": "This is upside down.",
       "ok": false,
       "y": "Put the legs the wrong way up. The opposite leg goes on top."
      }
     ],
     "sol": [
      {
       "p": "In SOH CAH TOA, find the T: tangent compares the two legs and leaves out the hypotenuse."
      },
      {
       "f": "[[geo auto | poly 0,0 8,0 8,6 | rt 8,0 0,0 8,6 | side 8,0 0,0 adjacent | side 8,6 8,0 opposite | side 0,0 8,6 hypotenuse | ang 0,0 8,6 8,0 θ]]",
       "c": ""
      },
      {
       "w": "$\\tan\\theta = \\dfrac{\\text{opposite}}{\\text{adjacent}}$",
       "r": "Read the three letters TOA.",
       "rules": [
        [
         "Tangent ratio",
         "$\\tan\\theta = \\dfrac{\\text{opposite}}{\\text{adjacent}}$",
         ""
        ]
       ],
       "y": "Tangent measures the steepness of a line at angle $\\theta$: rise over run. Every right triangle with that angle has the same steepness."
      },
      {
       "k": "$\\tan\\theta$ can be bigger than $1$, when the opposite leg is the longer one. A ratio with the hypotenuse on the bottom never can."
      }
     ],
     "marks": 1
    },
    {
     "id": "r10-p3-m2",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "In a right triangle $\\sin\\theta = \\dfrac35$. What is $\\cos\\theta$?",
     "hint": "sketch",
     "opts": [
      {
       "t": "$\\dfrac45$",
       "fb": "The third side is $4$.",
       "ok": true
      },
      {
       "t": "$\\dfrac34$",
       "fb": "That is the tangent.",
       "ok": false,
       "y": "Found the third side correctly, then used opposite over adjacent, which is tangent."
      },
      {
       "t": "$\\dfrac25$",
       "fb": "$1 - \\tfrac35$ is not the cosine.",
       "ok": false,
       "y": "Subtracted from $1$. Sine and cosine do not add to $1$; their squares do."
      },
      {
       "t": "$\\dfrac53$",
       "fb": "A cosine is at most $1$.",
       "ok": false,
       "y": "Turned the sine upside down. A cosine can never be more than $1$."
      }
     ],
     "sol": [
      {
       "p": "The sine gives two sides of a triangle. Find the third side, then read the cosine from the same picture."
      },
      {
       "f": "[[geo auto | poly 0,0 8,0 8,6 | rt 8,0 0,0 8,6 | side 8,0 0,0 4 | side 8,6 8,0 3 | side 0,0 8,6 5 | ang 0,0 8,6 8,0 θ]]",
       "c": "sin θ = 3/5 fits a 3, 4, 5 triangle."
      },
      {
       "w": "$\\text{opposite} = 3$ and $\\text{hypotenuse} = 5$",
       "r": "Read two side lengths from the sine.",
       "rules": [
        [
         "Sine ratio",
         "$\\sin\\theta = \\dfrac{\\text{opposite}}{\\text{hypotenuse}}$",
         ""
        ]
       ],
       "y": "Right triangles with the same acute angle are similar, so this ratio of sides is the same in all of them, whatever their size."
      },
      {
       "w": "$\\text{adjacent} = \\sqrt{5^2 - 3^2} = 4$",
       "r": "Find the third side.",
       "rules": [
        [
         "Pythagorean theorem",
         "$a^2 + b^2 = c^2$, where $c$ is the hypotenuse",
         "$c = 5$ and one leg is $3$"
        ]
       ],
       "y": "The squares built on the two legs have together the same area as the square on the hypotenuse: $9 + 16 = 25$."
      },
      {
       "w": "$\\cos\\theta = \\dfrac45$",
       "r": "Read the cosine from the triangle.",
       "rules": [
        [
         "Cosine ratio",
         "$\\cos\\theta = \\dfrac{\\text{adjacent}}{\\text{hypotenuse}}$",
         "adjacent $4$, hypotenuse $5$"
        ]
       ],
       "y": "Enlarging a right triangle stretches the adjacent side and the hypotenuse by the same factor, so their quotient does not change."
      },
      {
       "k": "$\\left(\\dfrac35\\right)^2 + \\left(\\dfrac45\\right)^2 = \\dfrac{9 + 16}{25} = 1$, which holds for every angle."
      }
     ],
     "marks": 1
    },
    {
     "id": "r10-p3-m3",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "$\\sin 25^\\circ$ is equal to",
     "opts": [
      {
       "t": "$\\sin 65^\\circ$",
       "fb": "The sine grows when the angle grows, so these differ.",
       "ok": false,
       "y": "Changed the angle but not the ratio."
      },
      {
       "t": "$\\cos 155^\\circ$",
       "fb": "The two angles must add to $90^\\circ$, not to $180^\\circ$.",
       "ok": false,
       "y": "Used $180^\\circ$ in place of $90^\\circ$."
      },
      {
       "t": "$\\cos 25^\\circ$",
       "fb": "These are different sides of the same triangle.",
       "ok": false,
       "y": "Kept the same angle."
      },
      {
       "t": "$\\cos 65^\\circ$",
       "fb": "$25^\\circ$ and $65^\\circ$ add to $90^\\circ$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Think of a right triangle with an angle of $25^\\circ$. Find its other acute angle."
      },
      {
       "w": "$90^\\circ - 25^\\circ = 65^\\circ$",
       "r": "The other acute angle."
      },
      {
       "w": "$\\sin 25^\\circ = \\cos 65^\\circ$",
       "r": "The side opposite $25^\\circ$ is the side next to $65^\\circ$.",
       "rules": [
        [
         "Complementary sine and cosine",
         "$\\sin(90^\\circ - \\theta) = \\cos\\theta$ and $\\cos(90^\\circ - \\theta) = \\sin\\theta$",
         "$\\theta = 25^\\circ$"
        ]
       ],
       "y": "The side opposite one acute angle of a right triangle is the side adjacent to the other. So the sine of one angle and the cosine of the other are the same fraction."
      },
      {
       "k": "In degree mode, $\\sin 25$ and $\\cos 65$ both show $0.4226$ on the screen."
      }
     ],
     "marks": 1
    },
    {
     "id": "r10-p3-m4",
     "type": "mcq",
     "kind": "First step",
     "stem": "Solve $\\sin(x + 10^\\circ) = \\cos 50^\\circ$, where $x$ is acute. What do you write first?",
     "opts": [
      {
       "t": "$\\sin x + \\sin 10^\\circ = \\cos 50^\\circ$",
       "fb": "The sine of a sum is not the sum of the sines.",
       "ok": false,
       "y": "Split the sine."
      },
      {
       "t": "$x + 10 = 50$",
       "fb": "That is for $\\sin$ and $\\sin$ of the same angle.",
       "ok": false,
       "y": "Treated sine and cosine as equal."
      },
      {
       "t": "$x + 10 + 50 = 180$",
       "fb": "The third angle of the triangle is already $90^\\circ$.",
       "ok": false,
       "y": "Used all three angles without the right angle."
      },
      {
       "t": "$x + 10 + 50 = 90$",
       "fb": "The two angles add to $90^\\circ$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "A sine is equal to a cosine. This happens when the two angles are the acute angles of one right triangle."
      },
      {
       "w": "$(x + 10) + 50 = 90$",
       "r": "The angles add to $90^\\circ$.",
       "rules": [
        [
         "Complementary sine and cosine",
         "$\\sin(90^\\circ - \\theta) = \\cos\\theta$ and $\\cos(90^\\circ - \\theta) = \\sin\\theta$",
         "the angles are $x + 10$ and $50$"
        ]
       ],
       "y": "The side opposite one acute angle of a right triangle is the side adjacent to the other. So the sine of one angle and the cosine of the other are the same fraction."
      },
      {
       "w": "$x = 30$",
       "r": "Subtract $60$ from both sides."
      },
      {
       "k": "$\\sin 40^\\circ = 0.643$ and $\\cos 50^\\circ = 0.643$."
      }
     ],
     "marks": 1
    },
    {
     "id": "r10-p3-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Write the ratios",
     "stem": "The triangle has a right angle at $C$, with $BC = 7$, $AC = 24$ and $AB = 25$.\n\n[[geo auto 320 150 | poly 0,0 24,0 24,7 | rt 24,0 0,0 24,7 | side 24,0 0,0 24 | side 24,7 24,0 7 | side 0,0 24,7 25 | tag 0,0 w A | tag 24,7 ne B | tag 24,0 se C]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Write $\\sin A$ and $\\cos A$.",
       "sol": [
        {
         "p": "Stand at angle $A$ and name the sides from there: the one facing it, the one touching it, and the one facing the right angle."
        },
        {
         "f": "[[geo auto 320 150 | poly 0,0 24,0 24,7 | rt 24,0 0,0 24,7 | side 24,0 0,0 adjacent 24 | side 24,7 24,0 opposite 7 | side 0,0 24,7 hypotenuse 25 | ang 0,0 24,7 24,0 A | tag 24,0 se C]]",
         "c": "The names of the sides as seen from angle $A$."
        },
        {
         "w": "$\\sin A = \\dfrac{7}{25}$",
         "r": "Divide the opposite side by the hypotenuse.",
         "m": "A1",
         "rules": [
          [
           "Sine ratio",
           "$\\sin\\theta = \\dfrac{\\text{opposite}}{\\text{hypotenuse}}$",
           "opposite $7$, hypotenuse $25$"
          ]
         ],
         "y": "Right triangles with the same acute angle are similar, so this ratio of sides is the same in all of them, whatever their size."
        },
        {
         "w": "$\\cos A = \\dfrac{24}{25}$",
         "r": "Divide the adjacent side by the hypotenuse.",
         "m": "A1",
         "rules": [
          [
           "Cosine ratio",
           "$\\cos\\theta = \\dfrac{\\text{adjacent}}{\\text{hypotenuse}}$",
           "adjacent $24$, hypotenuse $25$"
          ]
         ],
         "y": "Enlarging a right triangle stretches the adjacent side and the hypotenuse by the same factor, so their quotient does not change."
        },
        {
         "k": "Both ratios are below $1$, and $7^2 + 24^2 = 625 = 25^2$, so the triangle does have a right angle at $C$."
        }
       ],
       "ans": "$\\dfrac{7}{25}$, $\\dfrac{24}{25}$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Write $\\tan A$ and $\\tan B$.",
       "sol": [
        {
         "p": "Tangent uses only the two legs. Moving from $A$ to $B$ swaps which leg is the opposite one."
        },
        {
         "w": "$\\tan A = \\dfrac{7}{24}$",
         "r": "From $A$, the opposite leg is $BC = 7$.",
         "m": "A1",
         "rules": [
          [
           "Tangent ratio",
           "$\\tan\\theta = \\dfrac{\\text{opposite}}{\\text{adjacent}}$",
           "opposite $7$, adjacent $24$"
          ]
         ],
         "y": "Tangent measures the steepness of a line at angle $\\theta$: rise over run. Every right triangle with that angle has the same steepness."
        },
        {
         "w": "$\\tan B = \\dfrac{24}{7}$",
         "r": "From $B$, the opposite leg is $AC = 24$.",
         "m": "A1",
         "rules": [
          [
           "Tangent ratio",
           "$\\tan\\theta = \\dfrac{\\text{opposite}}{\\text{adjacent}}$",
           "opposite $24$, adjacent $7$"
          ]
         ],
         "y": "Tangent measures the steepness of a line at angle $\\theta$: rise over run. Every right triangle with that angle has the same steepness."
        },
        {
         "k": "The two angles use the same legs the other way up, so $\\dfrac{7}{24} \\times \\dfrac{24}{7} = 1$."
        }
       ],
       "ans": "$\\dfrac{7}{24}$, $\\dfrac{24}{7}$"
      }
     ],
     "marks": 4
    },
    {
     "id": "r10-p3-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Two angles, one triangle",
     "stem": "In triangle $ABC$ the right angle is at $C$. $AC = 12$, $BC = 9$ and $AB = 15$.\n\n[[geo auto | poly 0,0 12,0 12,9 | rt 12,0 0,0 12,9 | side 12,0 0,0 12 | side 12,9 12,0 9 | side 0,0 12,9 15 | tag 0,0 w A | tag 12,9 ne B | tag 12,0 se C]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Write $\\sin A$ and $\\cos B$ as fractions in lowest terms.",
       "sol": [
        {
         "p": "Name the sides again for each angle. The side opposite $A$ is next to $B$."
        },
        {
         "w": "$\\sin A = \\dfrac{9}{15} = \\dfrac35$",
         "r": "$BC$ is opposite $A$.",
         "m": "A1",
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
         "w": "$\\cos B = \\dfrac{9}{15} = \\dfrac35$",
         "r": "$BC$ is next to $B$.",
         "m": "A1",
         "rules": [
          [
           "Cosine ratio",
           "$\\cos\\theta = \\dfrac{\\text{adjacent}}{\\text{hypotenuse}}$",
           "adjacent $9$, hypotenuse $15$"
          ]
         ],
         "y": "Enlarging a right triangle stretches the adjacent side and the hypotenuse by the same factor, so their quotient does not change."
        },
        {
         "k": "Both ratios use the same two sides, so they must be equal."
        }
       ],
       "ans": "$\\sin A = \\cos B = \\dfrac35$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Explain why $\\sin A = \\cos B$ in every right triangle with the right angle at $C$.",
       "sol": [
        {
         "p": "Say which side the two ratios share."
        },
        {
         "w": "The side opposite $A$ is $BC$, and $BC$ is also the side next to $B$",
         "r": "One side has two names.",
         "m": "R1",
         "rules": [
          [
           "Complementary sine and cosine",
           "$\\sin(90^\\circ - \\theta) = \\cos\\theta$ and $\\cos(90^\\circ - \\theta) = \\sin\\theta$",
           "$B = 90^\\circ - A$"
          ]
         ],
         "y": "The side opposite one acute angle of a right triangle is the side adjacent to the other. So the sine of one angle and the cosine of the other are the same fraction."
        },
        {
         "w": "The hypotenuse is the same, so both ratios are $\\dfrac{BC}{AB}$",
         "r": "Compare the two fractions.",
         "m": "R1"
        },
        {
         "k": "Here $\\dfrac{BC}{AB} = \\dfrac{9}{15}$ for both angles."
        }
       ],
       "ans": "Both are $\\dfrac{BC}{AB}$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Another acute angle has $\\sin 37^\\circ = \\cos y^\\circ$. Find $y$.",
       "sol": [
        {
         "p": "The sine of an angle is the cosine of the angle that completes $90^\\circ$."
        },
        {
         "w": "$37 + y = 90$",
         "r": "The two angles add to $90^\\circ$.",
         "m": "M1",
         "rules": [
          [
           "Complementary sine and cosine",
           "$\\sin(90^\\circ - \\theta) = \\cos\\theta$ and $\\cos(90^\\circ - \\theta) = \\sin\\theta$",
           "$\\theta = 37^\\circ$"
          ]
         ],
         "y": "The side opposite one acute angle of a right triangle is the side adjacent to the other. So the sine of one angle and the cosine of the other are the same fraction."
        },
        {
         "w": "$y = 53$",
         "r": "Subtract $37$.",
         "m": "A1"
        },
        {
         "k": "The calculator gives $\\sin 37^\\circ = 0.602$ and $\\cos 53^\\circ = 0.602$."
        }
       ],
       "ans": "$y = 53$"
      }
     ],
     "marks": 6
    },
    {
     "id": "r10-p3-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "From one ratio",
     "stem": "$\\theta$ is acute and $\\cos\\theta = \\dfrac{2}{3}$.",
     "hint": "sketch",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find $\\sin\\theta$ and $\\tan\\theta$ exactly.",
       "sol": [
        {
         "p": "One ratio fixes the shape of the triangle. Draw it with adjacent side $2$ and hypotenuse $3$, and find the missing side."
        },
        {
         "f": "[[geo auto | poly 0,0 4,0 4,4.472 | rt 4,0 0,0 4,4.472 | side 4,0 0,0 2 | side 4,4.472 4,0 a | side 0,0 4,4.472 3 | ang 0,0 4,4.472 4,0 θ]]",
         "c": "Let $a$ be the side opposite $\\theta$."
        },
        {
         "w": "$a = \\sqrt{3^2 - 2^2} = \\sqrt5$",
         "r": "Find the missing leg. Keep it as a square root, because the answer must be exact.",
         "m": "M1A1",
         "rules": [
          [
           "Pythagorean theorem",
           "$a^2 + b^2 = c^2$, where $c$ is the hypotenuse",
           "$c = 3$, one leg is $2$ and the other is $a$"
          ]
         ],
         "y": "The squares built on the two legs have together the same area as the square on the hypotenuse: $9 + 16 = 25$."
        },
        {
         "w": "$\\sin\\theta = \\dfrac{\\sqrt5}{3}$, $\\tan\\theta = \\dfrac{\\sqrt5}{2}$",
         "r": "Read the two ratios from the triangle.",
         "m": "A1",
         "rules": [
          [
           "Sine ratio",
           "$\\sin\\theta = \\dfrac{\\text{opposite}}{\\text{hypotenuse}}$",
           "opposite $\\sqrt5$, hypotenuse $3$"
          ],
          [
           "Tangent ratio",
           "$\\tan\\theta = \\dfrac{\\text{opposite}}{\\text{adjacent}}$",
           "opposite $\\sqrt5$, adjacent $2$"
          ]
         ],
         "y": "Right triangles with the same acute angle are similar, so this ratio of sides is the same in all of them, whatever their size.\nTangent measures the steepness of a line at angle $\\theta$: rise over run. Every right triangle with that angle has the same steepness."
        },
        {
         "k": "$\\sqrt5 \\approx 2.24$ is shorter than the hypotenuse $3$, so $\\sin\\theta$ is below $1$ as it should be."
        }
       ],
       "ans": "$\\sin\\theta = \\dfrac{\\sqrt5}{3}$, $\\tan\\theta = \\dfrac{\\sqrt5}{2}$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Show that $\\sin^2\\theta + \\cos^2\\theta = 1$ for this angle.",
       "sol": [
        {
         "p": "Start from the two exact ratios, square each one and add. Do not start from the result you are showing."
        },
        {
         "w": "$\\left(\\dfrac{\\sqrt5}{3}\\right)^2 + \\left(\\dfrac23\\right)^2 = \\dfrac59 + \\dfrac49$",
         "r": "Square the sine from part (a) and the given cosine.",
         "m": "M1"
        },
        {
         "w": "$\\dfrac{5 + 4}{9} = 1$",
         "r": "Add the numerators over the common denominator.",
         "m": "A1"
        },
        {
         "w": "$\\sin^2\\theta + \\cos^2\\theta = 1$",
         "r": "State the result that was to be shown.",
         "m": "AG"
        },
        {
         "k": "The triangle says the same: $2^2 + (\\sqrt5)^2 = 3^2$, and dividing by $9$ gives this result."
        }
       ],
       "ans": "Shown"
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
   "title": "Slope and the angle of a line",
   "skills": "9.01",
   "topic": "Ratios",
   "uses": [
    3
   ],
   "goal": "Use the tangent to go between the slope of a line and the angle it makes with the $x$-axis.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "r10-p4-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "A line goes up to the right and makes an angle of $\\theta$ with the $x$-axis. Its slope is\n\n[[geo auto 260 170 | seg -2,0 11,0 | seg 0,0 10,6 | dash 10,0 10,6 | rt 10,0 0,0 10,6 | ang 0,0 10,0 10,6 θ | tag 5,0 s run | tag 10,3 e rise]]",
     "opts": [
      {
       "t": "$\\cos\\theta$",
       "fb": "This does not use the rise at all.",
       "ok": false,
       "y": "Divided the run by the length of the line."
      },
      {
       "t": "$\\theta$",
       "fb": "An angle in degrees is not a slope.",
       "ok": false,
       "y": "Mixed up the angle and the slope."
      },
      {
       "t": "$\\tan\\theta$",
       "fb": "Rise over run is opposite over adjacent.",
       "ok": true
      },
      {
       "t": "$\\sin\\theta$",
       "fb": "This uses the length along the line.",
       "ok": false,
       "y": "Divided the rise by the length of the line."
      }
     ],
     "sol": [
      {
       "p": "Look at the right triangle under the line. Match \"rise\" and \"run\" with the sides of the triangle."
      },
      {
       "w": "slope $= \\dfrac{\\text{rise}}{\\text{run}} = \\dfrac{\\text{opposite}}{\\text{adjacent}} = \\tan\\theta$",
       "r": "The rise is opposite $\\theta$.",
       "rules": [
        [
         "Slope and angle of a line",
         "$m = \\tan\\theta$, where $\\theta$ is the angle with the $x$-axis",
         "rise is opposite, run is adjacent"
        ]
       ],
       "y": "Slope is rise over run. In the triangle under the line, that is opposite over adjacent."
      },
      {
       "k": "For $\\theta = 45^\\circ$ the rise equals the run, so the slope is $1$, and $\\tan 45^\\circ = 1$."
      }
     ],
     "marks": 1
    },
    {
     "id": "r10-p4-m2",
     "type": "mcq",
     "kind": "First step",
     "stem": "A line has slope $\\dfrac34$. How do you find its angle with the $x$-axis?",
     "opts": [
      {
       "t": "$\\tan\\left(\\dfrac34\\right)$",
       "fb": "This treats the slope as an angle.",
       "ok": false,
       "y": "Used tangent in the wrong direction."
      },
      {
       "t": "$\\dfrac34 \\times 90^\\circ$",
       "fb": "The angle does not grow in proportion to the slope.",
       "ok": false,
       "y": "Used a proportion."
      },
      {
       "t": "$\\sin^{-1}\\left(\\dfrac34\\right)$",
       "fb": "$4$ is the run, not the length along the line.",
       "ok": false,
       "y": "Took the run as the hypotenuse."
      },
      {
       "t": "$\\tan^{-1}\\left(\\dfrac34\\right)$",
       "fb": "The slope is the tangent, so undo the tangent.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "You know the slope, which is the tangent of the angle. You want the angle."
      },
      {
       "w": "$\\tan\\theta = \\dfrac34$",
       "r": "Write the slope as a tangent.",
       "rules": [
        [
         "Slope and angle of a line",
         "$m = \\tan\\theta$, where $\\theta$ is the angle with the $x$-axis",
         "$m = \\dfrac34$"
        ]
       ],
       "y": "Slope is rise over run. In the triangle under the line, that is opposite over adjacent."
      },
      {
       "w": "$\\theta = \\tan^{-1}\\left(\\dfrac34\\right) = 36.9^\\circ$",
       "r": "Undo the tangent.",
       "rules": [
        [
         "Inverse trigonometric ratio",
         "if $\\sin\\theta = k$, then $\\theta = \\sin^{-1}k$, and the same for $\\cos$ and $\\tan$",
         "$k = \\dfrac34$"
        ]
       ],
       "y": "The inverse runs the ratio backwards: it takes the ratio of the sides and gives the acute angle that has it."
      },
      {
       "k": "The slope is less than $1$, so the angle must be less than $45^\\circ$."
      }
     ],
     "marks": 1
    },
    {
     "id": "r10-p4-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "Line $K$ makes an angle of $30^\\circ$ with the $x$-axis and line $L$ makes $60^\\circ$. A student says \"line $L$ is twice as steep, so its slope is twice as large\". What is true?",
     "opts": [
      {
       "t": "The slope of $L$ is $30$ more than the slope of $K$",
       "fb": "That is the difference between the angles in degrees.",
       "ok": false,
       "y": "Mixed up angle and slope."
      },
      {
       "t": "The slopes are equal",
       "fb": "Different angles give different slopes.",
       "ok": false,
       "y": "Ignored the angles."
      },
      {
       "t": "The slope of $L$ is twice the slope of $K$",
       "fb": "Doubling the angle does not double the tangent.",
       "ok": false,
       "y": "Used a proportion."
      },
      {
       "t": "The slope of $L$ is three times the slope of $K$",
       "fb": "$\\sqrt3 \\div \\dfrac{1}{\\sqrt3} = 3$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Find both slopes with the exact values, then compare them."
      },
      {
       "w": "slope of $K$: $\\tan 30^\\circ = \\dfrac{1}{\\sqrt3}$",
       "r": "Slope is the tangent of the angle.",
       "rules": [
        [
         "Slope and angle of a line",
         "$m = \\tan\\theta$, where $\\theta$ is the angle with the $x$-axis",
         "$\\theta = 30^\\circ$"
        ]
       ],
       "y": "Slope is rise over run. In the triangle under the line, that is opposite over adjacent."
      },
      {
       "w": "slope of $L$: $\\tan 60^\\circ = \\sqrt3$",
       "r": "Do the same with $60^\\circ$."
      },
      {
       "w": "$\\sqrt3 \\div \\dfrac{1}{\\sqrt3} = \\sqrt3 \\times \\sqrt3 = 3$",
       "r": "Divide the slopes."
      },
      {
       "k": "As decimals the slopes are $0.577$ and $1.732$, and $3 \\times 0.577 = 1.73$."
      }
     ],
     "marks": 1
    },
    {
     "id": "r10-p4-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "A line through the origin makes an angle of $45^\\circ$ with the positive $x$-axis and goes up to the right. What is its equation?",
     "opts": [
      {
       "t": "$y = \\dfrac{\\sqrt2}{2}x$",
       "fb": "This is $\\sin 45^\\circ$.",
       "ok": false,
       "y": "Used sine in place of tangent."
      },
      {
       "t": "$y = x$",
       "fb": "The slope is $\\tan 45^\\circ = 1$.",
       "ok": true
      },
      {
       "t": "$y = x + 45$",
       "fb": "This does not go through the origin.",
       "ok": false,
       "y": "Put the angle in as the intercept."
      },
      {
       "t": "$y = 45x$",
       "fb": "$45$ is the angle, not the slope.",
       "ok": false,
       "y": "Used the angle as the slope."
      }
     ],
     "sol": [
      {
       "p": "The slope comes from the tangent and the intercept is $0$."
      },
      {
       "w": "$m = \\tan 45^\\circ = 1$",
       "r": "Turn the angle into a slope.",
       "rules": [
        [
         "Slope and angle of a line",
         "$m = \\tan\\theta$, where $\\theta$ is the angle with the $x$-axis",
         "$\\theta = 45^\\circ$"
        ]
       ],
       "y": "Slope is rise over run. In the triangle under the line, that is opposite over adjacent."
      },
      {
       "w": "$y = 1x + 0$, or $y = x$",
       "r": "The line goes through the origin."
      },
      {
       "k": "The point $(3, 3)$ is on the line, and it is as far up as it is across."
      }
     ],
     "marks": 1
    },
    {
     "id": "r10-p4-f1",
     "type": "frq",
     "level": "Basic",
     "title": "From slope to angle and back",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the angle between the line $y = 2x$ and the $x$-axis.",
       "sol": [
        {
         "p": "The slope is the number in front of $x$. The angle is the inverse tangent of it."
        },
        {
         "w": "$\\tan\\theta = 2$",
         "r": "The slope is $2$.",
         "m": "M1",
         "rules": [
          [
           "Slope and angle of a line",
           "$m = \\tan\\theta$, where $\\theta$ is the angle with the $x$-axis",
           "$m = 2$"
          ]
         ],
         "y": "Slope is rise over run. In the triangle under the line, that is opposite over adjacent."
        },
        {
         "w": "$\\theta = \\tan^{-1}(2) = 63.4^\\circ$",
         "r": "Undo the tangent.",
         "m": "A1",
         "rules": [
          [
           "Inverse trigonometric ratio",
           "if $\\sin\\theta = k$, then $\\theta = \\sin^{-1}k$, and the same for $\\cos$ and $\\tan$",
           "$k = 2$"
          ]
         ],
         "y": "The inverse runs the ratio backwards: it takes the ratio of the sides and gives the acute angle that has it."
        },
        {
         "f": "[[plot -1 5 -1 7 | grid | line 2,0 | seg 0,0 3,0 | seg 3,0 3,6 | pt 3,6 e (3, 6)]]",
         "c": "Across $3$ and up $6$: the line is steep."
        },
        {
         "k": "The slope is more than $1$, so the angle is more than $45^\\circ$."
        }
       ],
       "ans": "$63.4^\\circ$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "A line makes an angle of $20^\\circ$ with the $x$-axis and goes up to the right. Find its slope.",
       "sol": [
        {
         "p": "Now the angle is known, so use the tangent directly."
        },
        {
         "w": "$m = \\tan 20^\\circ$",
         "r": "Slope is the tangent of the angle.",
         "m": "M1",
         "rules": [
          [
           "Slope and angle of a line",
           "$m = \\tan\\theta$, where $\\theta$ is the angle with the $x$-axis",
           "$\\theta = 20^\\circ$"
          ]
         ],
         "y": "Slope is rise over run. In the triangle under the line, that is opposite over adjacent."
        },
        {
         "w": "$m = 0.364$",
         "r": "Use degree mode.",
         "m": "A1"
        },
        {
         "k": "The inverse gives back the angle: $\\tan^{-1}(0.364) = 20.0^\\circ$."
        }
       ],
       "ans": "$0.364$"
      }
     ],
     "marks": 4
    },
    {
     "id": "r10-p4-f2",
     "type": "frq",
     "level": "On-level",
     "title": "A line through two points",
     "stem": "A line goes through $A(1, 2)$ and $B(6, 5)$.\n\n[[plot -1 8 -1 7 | grid | line 0.6,1.4 | pt 1,2 nw A | pt 6,5 nw B]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the slope of the line.",
       "sol": [
        {
         "p": "Compare how far you go up with how far you go across between the points."
        },
        {
         "w": "slope $= \\dfrac{5 - 2}{6 - 1}$",
         "r": "Up $3$ and across $5$.",
         "m": "M1",
         "rules": [
          [
           "Slope",
           "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
           "$(1, 2)$ and $(6, 5)$"
          ]
         ],
         "y": "Slope is the change in $y$ for each step of $1$ in $x$, so share the total change in $y$ over the total change in $x$."
        },
        {
         "w": "$= \\dfrac35 = 0.6$",
         "r": "Subtract, then divide.",
         "m": "A1"
        },
        {
         "k": "Starting at $A$, five steps of $0.6$ go up $3$, from $2$ to $5$."
        }
       ],
       "ans": "$0.6$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the angle that the line makes with the $x$-axis.",
       "sol": [
        {
         "p": "The slope is the tangent of the angle."
        },
        {
         "w": "$\\tan\\theta = 0.6$",
         "r": "Use the slope from (a).",
         "m": "M1",
         "rules": [
          [
           "Slope and angle of a line",
           "$m = \\tan\\theta$, where $\\theta$ is the angle with the $x$-axis",
           "$m = 0.6$"
          ]
         ],
         "y": "Slope is rise over run. In the triangle under the line, that is opposite over adjacent."
        },
        {
         "w": "$\\theta = 31.0^\\circ$",
         "r": "Take the inverse tangent.",
         "m": "A1",
         "rules": [
          [
           "Inverse trigonometric ratio",
           "if $\\sin\\theta = k$, then $\\theta = \\sin^{-1}k$, and the same for $\\cos$ and $\\tan$",
           "$k = 0.6$"
          ]
         ],
         "y": "The inverse runs the ratio backwards: it takes the ratio of the sides and gives the acute angle that has it."
        },
        {
         "f": "[[plot -1 8 -1 7 | grid | line 0.6,1.4 | seg 1,2 6,2 | seg 6,2 6,5 | pt 1,2 nw A | pt 6,5 nw B | tag 3.5,2 s 5 | tag 6,3.5 e 3]]",
         "c": "The angle at $A$ in this triangle is the angle of the line."
        },
        {
         "k": "$\\tan 31^\\circ = 0.601$, close to the slope."
        }
       ],
       "ans": "$31.0^\\circ$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "A steeper line goes through $A$ and makes an angle of $60^\\circ$ with the $x$-axis. Find its slope in exact form, and say how high it is when $x = 6$.",
       "sol": [
        {
         "p": "The exact tangent of $60^\\circ$ comes from the $30^\\circ$-$60^\\circ$-$90^\\circ$ triangle. Then go across $5$ from $A$."
        },
        {
         "w": "$m = \\tan 60^\\circ = \\sqrt3$",
         "r": "Use the exact value.",
         "m": "A1",
         "rules": [
          [
           "Slope and angle of a line",
           "$m = \\tan\\theta$, where $\\theta$ is the angle with the $x$-axis",
           "$\\theta = 60^\\circ$"
          ]
         ],
         "y": "Slope is rise over run. In the triangle under the line, that is opposite over adjacent."
        },
        {
         "w": "$y = 2 + 5\\sqrt3 \\approx 10.7$",
         "r": "Start at $2$ and go up $5$ times the slope.",
         "m": "A1"
        },
        {
         "k": "The rise is $10.7 - 2 = 8.7$, and $8.7 \\div 5 = 1.74$, close to $\\sqrt3$."
        }
       ],
       "ans": "Slope $\\sqrt3$, height $2 + 5\\sqrt3 \\approx 10.7$"
      }
     ],
     "marks": 6
    },
    {
     "id": "r10-p4-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "A road sign",
     "stem": "A road sign says \"$12\\%$\". This means that the road goes up $12$ m for every $100$ m across.\n\n[[geo auto 320 110 | poly 0,0 100,0 100,18 | rt 100,0 0,0 100,18 | side 100,0 0,0 100 m | side 100,18 100,0 12 m | tag 50,-14 s Not to scale]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the angle of the road with the horizontal.",
       "sol": [
        {
         "p": "\"Up $12$ for $100$ across\" is a slope."
        },
        {
         "w": "$\\tan\\theta = \\dfrac{12}{100}$",
         "r": "Rise over run.",
         "m": "M1",
         "rules": [
          [
           "Slope and angle of a line",
           "$m = \\tan\\theta$, where $\\theta$ is the angle with the $x$-axis",
           "$m = 0.12$"
          ]
         ],
         "y": "Slope is rise over run. In the triangle under the line, that is opposite over adjacent."
        },
        {
         "w": "$\\theta = 6.84^\\circ$",
         "r": "Take the inverse tangent.",
         "m": "A1",
         "rules": [
          [
           "Inverse trigonometric ratio",
           "if $\\sin\\theta = k$, then $\\theta = \\sin^{-1}k$, and the same for $\\cos$ and $\\tan$",
           "$k = 0.12$"
          ]
         ],
         "y": "The inverse runs the ratio backwards: it takes the ratio of the sides and gives the acute angle that has it."
        },
        {
         "k": "The slope is small, so a small angle makes sense: $\\tan 6.84^\\circ = 0.120$."
        }
       ],
       "ans": "$6.84^\\circ$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "A cyclist rides $1.5$ km along this road. How many meters higher is the cyclist at the end?",
       "sol": [
        {
         "p": "The $1.5$ km are along the road. This is the hypotenuse, not the run."
        },
        {
         "w": "$1.5$ km $= 1500$ m",
         "r": "Work in meters.",
         "m": "M1"
        },
        {
         "f": "[[geo auto 320 130 | poly 0,0 100,0 100,30 | rt 100,0 0,0 100,30 | side 0,0 100,30 1500 m | side 100,30 100,0 h | ang 0,0 100,0 100,30 6.84°]]",
         "c": "Let $h$ be the height gained. The angle is drawn larger."
        },
        {
         "w": "$\\sin 6.84\\ldots^\\circ = \\dfrac{h}{1500}$",
         "r": "The height is opposite the angle.",
         "m": "M1",
         "rules": [
          [
           "Sine ratio",
           "$\\sin\\theta = \\dfrac{\\text{opposite}}{\\text{hypotenuse}}$",
           "opposite $h$, hypotenuse $1500$"
          ]
         ],
         "y": "Right triangles with the same acute angle are similar, so this ratio of sides is the same in all of them, whatever their size."
        },
        {
         "w": "$h = 179$ m",
         "r": "Multiply by $1500$.",
         "m": "A1"
        },
        {
         "k": "For $1500$ m across, the rise would be $0.12 \\times 1500 = 180$ m. Along the road it is a little less."
        }
       ],
       "ans": "$179$ m"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Is a $100\\%$ road vertical? Explain.",
       "sol": [
        {
         "p": "Turn $100\\%$ into a rise and a run."
        },
        {
         "w": "$100\\%$ means up $100$ m for $100$ m across, so $\\tan\\theta = 1$",
         "r": "The rise equals the run.",
         "m": "M1",
         "rules": [
          [
           "Slope and angle of a line",
           "$m = \\tan\\theta$, where $\\theta$ is the angle with the $x$-axis",
           "$m = 1$"
          ]
         ],
         "y": "Slope is rise over run. In the triangle under the line, that is opposite over adjacent."
        },
        {
         "w": "$\\theta = 45^\\circ$, so the road is not vertical",
         "r": "A vertical road has a run of $0$.",
         "m": "A1"
        },
        {
         "k": "The triangle has two equal legs, so both acute angles are $45^\\circ$."
        }
       ],
       "ans": "No, the angle is $45^\\circ$"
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
   "title": "Missing sides",
   "skills": "9.05",
   "topic": "Sides and angles",
   "uses": [
    3
   ],
   "goal": "Choose sine, cosine or tangent from the sides you know and want, then find a side.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "r10-p5-m1",
     "type": "mcq",
     "kind": "First step",
     "stem": "You know an angle and the hypotenuse and want the opposite side. Which ratio?\n\n[[geo auto | poly 0,0 8,0 8,5.6 | rt 8,0 0,0 8,5.6 | side 8,5.6 8,0 ? | side 0,0 8,5.6 known | ang 0,0 8,5.6 8,0 known]]",
     "opts": [
      {
       "t": "Pythagoras",
       "fb": "It needs two sides.",
       "ok": false,
       "y": "The Pythagorean theorem links three sides and no angle, and only one side is known."
      },
      {
       "t": "Tangent",
       "fb": "It does not use the hypotenuse.",
       "ok": false,
       "y": "Chose TOA. Tangent has no hypotenuse in it, so the known side cannot be used."
      },
      {
       "t": "Sine",
       "fb": "It links opposite and hypotenuse.",
       "ok": true
      },
      {
       "t": "Cosine",
       "fb": "It uses adjacent.",
       "ok": false,
       "y": "Chose CAH. Cosine links the hypotenuse to the adjacent side, not the opposite one."
      }
     ],
     "sol": [
      {
       "p": "Write down what you know and what you want, then pick the ratio that contains exactly those."
      },
      {
       "w": "$\\sin\\theta = \\dfrac{\\text{opposite}}{\\text{hypotenuse}}$",
       "r": "Match the known hypotenuse with the wanted opposite side.",
       "rules": [
        [
         "Sine ratio",
         "$\\sin\\theta = \\dfrac{\\text{opposite}}{\\text{hypotenuse}}$",
         ""
        ]
       ],
       "y": "Right triangles with the same acute angle are similar, so this ratio of sides is the same in all of them, whatever their size."
      },
      {
       "k": "Rearranged, the opposite side is the hypotenuse times $\\sin\\theta$: one multiplication finds it."
      }
     ],
     "marks": 1
    },
    {
     "id": "r10-p5-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "$\\tan 40^\\circ = \\dfrac{7}{x}$. What is $x$?\n\n[[geo auto | poly 0,0 8.34,0 8.34,7 | rt 8.34,0 0,0 8.34,7 | side 8.34,0 0,0 x | side 8.34,7 8.34,0 7 | ang 0,0 8.34,7 8.34,0 40°]]",
     "opts": [
      {
       "t": "$7\\tan 40^\\circ$",
       "fb": "That is for $\\tan 40^\\circ = \\tfrac x7$.",
       "ok": false,
       "y": "Multiplied as if $x$ were on top. Here $x$ is underneath, so divide by $\\tan 40^\\circ$."
      },
      {
       "t": "$7 - \\tan 40^\\circ$",
       "fb": "Division is needed.",
       "ok": false,
       "y": "Subtracted. $x$ divides the $7$, so undo it by multiplying and then dividing."
      },
      {
       "t": "$\\dfrac{7}{\\tan 40^\\circ}$",
       "fb": "Multiply by $x$, then divide by $\\tan 40^\\circ$.",
       "ok": true
      },
      {
       "t": "$\\dfrac{\\tan 40^\\circ}{7}$",
       "fb": "This is the reciprocal.",
       "ok": false,
       "y": "Turned the answer upside down. This is $\\dfrac1x$."
      }
     ],
     "sol": [
      {
       "p": "The unknown is on the bottom of the fraction. Get it off the bottom first, then get it alone."
      },
      {
       "w": "$\\tan 40^\\circ = \\dfrac{7}{x}$",
       "r": "Start from the ratio that the triangle gives.",
       "rules": [
        [
         "Tangent ratio",
         "$\\tan\\theta = \\dfrac{\\text{opposite}}{\\text{adjacent}}$",
         "opposite $7$, adjacent $x$"
        ]
       ],
       "y": "Tangent measures the steepness of a line at angle $\\theta$: rise over run. Every right triangle with that angle has the same steepness."
      },
      {
       "w": "$x\\tan 40^\\circ = 7$",
       "r": "Multiply both sides by $x$."
      },
      {
       "w": "$x = \\dfrac{7}{\\tan 40^\\circ}$",
       "r": "Divide both sides by $\\tan 40^\\circ$."
      },
      {
       "k": "$40^\\circ$ is below $45^\\circ$, so the side facing it is the shorter leg. So $x$ must be more than $7$, and it is about $8.3$."
      }
     ],
     "marks": 1
    },
    {
     "id": "r10-p5-m3",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "You are about to use a calculator to find $14 \\sin 32^\\circ$. Which setting must you check first?",
     "opts": [
      {
       "t": "Radians",
       "fb": "The given angles would be read wrongly.",
       "ok": false,
       "y": "Radians measure angles differently, so $32^\\circ$ would be read as $32$ radians."
      },
      {
       "t": "Fix 2",
       "fb": "This only affects rounding.",
       "ok": false,
       "y": "Fix only sets how many decimals show. It does not change what an angle means."
      },
      {
       "t": "Grads",
       "fb": "These are not used here.",
       "ok": false,
       "y": "Grads split a right angle into $100$ parts, which no question here uses."
      },
      {
       "t": "Degrees",
       "fb": "The angles are in degrees.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "The angles here carry a degree sign, so the calculator has to read them as degrees."
      },
      {
       "w": "SET UP (SHIFT MENU), then Angle: Deg",
       "r": "Set the angle unit before you start."
      },
      {
       "k": "Test it: $\\sin 30^\\circ$ must show $0.5$. In radian mode it shows about $-0.988$."
      }
     ],
     "marks": 1
    },
    {
     "id": "r10-p5-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "In a right triangle one angle is $50^\\circ$ and the hypotenuse is $20$ cm. A student finds that the side next to the angle is $26.1$ cm. How do you know that this is wrong?\n\n[[geo auto | poly 0,0 12.86,0 12.86,15.32 | rt 12.86,0 0,0 12.86,15.32 | side 12.86,0 0,0 x | side 0,0 12.86,15.32 20 cm | ang 0,0 12.86,0 12.86,15.32 50°]]",
     "opts": [
      {
       "t": "A leg cannot be longer than the hypotenuse",
       "fb": "$26.1 > 20$, so no triangle fits.",
       "ok": true
      },
      {
       "t": "The side must be $10$ cm",
       "fb": "That is true only for an angle of $60^\\circ$.",
       "ok": false,
       "y": "Used a special triangle."
      },
      {
       "t": "The answer must be a whole number",
       "fb": "Most lengths from trigonometry are not whole numbers.",
       "ok": false,
       "y": "Expected a \"nice\" answer."
      },
      {
       "t": "The side must be longer than the other leg",
       "fb": "The angle is more than $45^\\circ$, so the side next to it is the shorter leg.",
       "ok": false,
       "y": "Compared the legs the wrong way round."
      }
     ],
     "sol": [
      {
       "p": "Compare the answer with the longest side of a right triangle."
      },
      {
       "w": "$26.1 > 20$",
       "r": "The hypotenuse is always the longest side."
      },
      {
       "w": "$x = 20\\cos 50^\\circ = 12.9$ cm",
       "r": "The correct side.",
       "rules": [
        [
         "Cosine ratio",
         "$\\cos\\theta = \\dfrac{\\text{adjacent}}{\\text{hypotenuse}}$",
         "adjacent $x$, hypotenuse $20$"
        ]
       ],
       "y": "Enlarging a right triangle stretches the adjacent side and the hypotenuse by the same factor, so their quotient does not change."
      },
      {
       "k": "$12.9 < 20$. The student multiplied by $\\dfrac{1}{\\cos 40^\\circ}$, a number greater than $1$."
      }
     ],
     "marks": 1
    },
    {
     "id": "r10-p5-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Sine",
     "stem": "In a right triangle the hypotenuse is $14$ cm and one acute angle is $32^\\circ$.\n\n[[geo auto | poly 0,0 11.873,0 11.873,7.419 | rt 11.873,0 0,0 11.873,7.419 | side 11.873,7.419 11.873,0 x | side 0,0 11.873,7.419 14 cm | ang 0,0 11.873,7.419 11.873,0 32°]]",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find the side opposite the $32^\\circ$ angle.",
       "sol": [
        {
         "p": "The hypotenuse is known and the side facing the angle is wanted. Sine is the ratio with exactly those two."
        },
        {
         "w": "$\\sin 32^\\circ = \\dfrac{x}{14}$",
         "r": "Write the sine of the given angle.",
         "m": "M1",
         "rules": [
          [
           "Sine ratio",
           "$\\sin\\theta = \\dfrac{\\text{opposite}}{\\text{hypotenuse}}$",
           "$\\theta = 32^\\circ$, opposite $x$, hypotenuse $14$"
          ]
         ],
         "y": "Right triangles with the same acute angle are similar, so this ratio of sides is the same in all of them, whatever their size."
        },
        {
         "w": "$x = 14\\sin 32^\\circ$",
         "r": "Multiply both sides by $14$.",
         "m": "M1"
        },
        {
         "w": "$x = 7.42$ cm $\\; (7.4188\\ldots)$",
         "r": "Use the calculator in degree mode and round to $3$ significant figures.",
         "m": "A1"
        },
        {
         "k": "$32^\\circ$ is a little more than $30^\\circ$, and $14\\sin 30^\\circ = 7$, so a little more than $7$ is right."
        }
       ],
       "ans": "$7.42$ cm"
      }
     ],
     "marks": 3
    },
    {
     "id": "r10-p5-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Unknown at the bottom",
     "stem": "In the triangle, the side opposite the $38^\\circ$ angle is $9$ m.\n\n[[geo auto | poly 0,0 11.519,0 11.519,9 | rt 11.519,0 0,0 11.519,9 | side 11.519,9 11.519,0 9 m | ang 0,0 11.519,9 11.519,0 38°]]",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find the hypotenuse.",
       "sol": [
        {
         "p": "The side facing the angle is known and the hypotenuse is wanted, so use sine. The unknown will be on the bottom."
        },
        {
         "f": "[[geo auto | poly 0,0 11.519,0 11.519,9 | rt 11.519,0 0,0 11.519,9 | side 11.519,9 11.519,0 9 m | side 0,0 11.519,9 h | ang 0,0 11.519,9 11.519,0 38°]]",
         "c": "Let $h$ be the hypotenuse."
        },
        {
         "w": "$\\sin 38^\\circ = \\dfrac{9}{h}$",
         "r": "Write the sine of $38^\\circ$.",
         "m": "M1",
         "rules": [
          [
           "Sine ratio",
           "$\\sin\\theta = \\dfrac{\\text{opposite}}{\\text{hypotenuse}}$",
           "opposite $9$, hypotenuse $h$"
          ]
         ],
         "y": "Right triangles with the same acute angle are similar, so this ratio of sides is the same in all of them, whatever their size."
        },
        {
         "w": "$h = \\dfrac{9}{\\sin 38^\\circ}$",
         "r": "Multiply both sides by $h$, then divide by $\\sin 38^\\circ$.",
         "m": "M1"
        },
        {
         "w": "$h = 14.6$ m",
         "r": "Use the calculator in degree mode.",
         "m": "A1"
        },
        {
         "k": "The hypotenuse must be the longest side, and $14.6 > 9$."
        }
       ],
       "ans": "$14.6$ m"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Find the other leg.",
       "sol": [
        {
         "p": "Use the given $9$ m again rather than the rounded hypotenuse. The two legs and the angle are linked by tangent."
        },
        {
         "f": "[[geo auto | poly 0,0 11.519,0 11.519,9 | rt 11.519,0 0,0 11.519,9 | side 11.519,0 0,0 a | side 11.519,9 11.519,0 9 m | ang 0,0 11.519,9 11.519,0 38°]]",
         "c": "Let $a$ be the leg next to the $38^\\circ$ angle."
        },
        {
         "w": "$\\tan 38^\\circ = \\dfrac{9}{a}$",
         "r": "Write the tangent of $38^\\circ$.",
         "m": "M1",
         "rules": [
          [
           "Tangent ratio",
           "$\\tan\\theta = \\dfrac{\\text{opposite}}{\\text{adjacent}}$",
           "opposite $9$, adjacent $a$"
          ]
         ],
         "y": "Tangent measures the steepness of a line at angle $\\theta$: rise over run. Every right triangle with that angle has the same steepness."
        },
        {
         "w": "$a = \\dfrac{9}{\\tan 38^\\circ}$",
         "r": "Multiply both sides by $a$, then divide by $\\tan 38^\\circ$.",
         "m": "M1"
        },
        {
         "w": "$a = 11.5$ m",
         "r": "Use the calculator in degree mode.",
         "m": "A1"
        },
        {
         "f": "[[geo auto | poly 0,0 11.519,0 11.519,9 | rt 11.519,0 0,0 11.519,9 | side 11.519,0 0,0 11.5 m | side 11.519,9 11.519,0 9 m | side 0,0 11.519,9 14.6 m | ang 0,0 11.519,9 11.519,0 38°]]",
         "c": ""
        },
        {
         "k": "All three lengths fit together: $9^2 + 11.5^2$ and $14.6^2$ are both about $213$."
        }
       ],
       "ans": "$11.5$ m"
      }
     ],
     "marks": 6
    },
    {
     "id": "r10-p5-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "A shared height",
     "stem": "A right triangle $ABC$ has the right angle at $B$, $AB = 12$ cm and $\\angle A = 55^\\circ$. $D$ is on $BC$ with $\\angle BAD = 30^\\circ$.\n\n[[geo auto 260 260 | poly 0,0 12,0 12,17.14 | seg 0,0 12,6.93 | rt 12,0 0,0 12,17.14 | ang 0,0 12,0 12,6.93 30° | side 12,0 0,0 12 cm | tag 0,0 w A | tag 12,0 se B | tag 12,17.14 ne C | tag 12,6.93 e D]]",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "Find $CD$.",
       "sol": [
        {
         "p": "$CD$ is not a side of a right triangle, but $BC$ and $BD$ both are. Find each from the shared side $AB$, then subtract.",
         "chain": [
          "Side $AB$",
          "tangent of $55^\\circ$ and $30^\\circ$",
          "Sides $BC$ and $BD$",
          "subtract",
          "Length $CD$"
         ]
        },
        {
         "f": "[[geo auto 240 260 | poly 0,0 12,0 12,17.138 | seg 0,0 12,6.928 | part 0,0 12,6.928 12,17.138 | rt 12,0 0,0 12,17 | ang 0,0 12,0 12,6.928 30° | side 12,0 0,0 12 cm | tag 0,0 w A | tag 12,0 se B | tag 12,17.14 ne C | tag 12,6.93 e D]]",
         "c": "$BC$ is a leg of the large triangle and $BD$ is a leg of the small one. $CD$ is the difference."
        },
        {
         "w": "$BC = 12\\tan 55^\\circ = 17.14$ cm",
         "r": "In triangle $ABC$, $BC$ faces the $55^\\circ$ angle and $AB$ touches it.",
         "m": "M1A1",
         "rules": [
          [
           "Tangent ratio",
           "$\\tan\\theta = \\dfrac{\\text{opposite}}{\\text{adjacent}}$",
           "$\\theta = 55^\\circ$, opposite $BC$, adjacent $12$"
          ]
         ],
         "y": "Tangent measures the steepness of a line at angle $\\theta$: rise over run. Every right triangle with that angle has the same steepness."
        },
        {
         "w": "$BD = 12\\tan 30^\\circ = 6.93$ cm",
         "r": "Do the same in triangle $ABD$ with $30^\\circ$.",
         "m": "A1",
         "rules": [
          [
           "Tangent ratio",
           "$\\tan\\theta = \\dfrac{\\text{opposite}}{\\text{adjacent}}$",
           "$\\theta = 30^\\circ$, opposite $BD$, adjacent $12$"
          ]
         ],
         "y": "Tangent measures the steepness of a line at angle $\\theta$: rise over run. Every right triangle with that angle has the same steepness."
        },
        {
         "w": "$CD = 17.138 - 6.928 = 10.2$ cm",
         "r": "Subtract, keeping extra decimals until the end.",
         "m": "A1"
        },
        {
         "k": "Test $BC$ another way: $AC = \\dfrac{12}{\\cos 55^\\circ} = 20.92$, and $\\sqrt{12^2 + 17.14^2} = 20.92$ too."
        }
       ],
       "ans": "$10.2$ cm"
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
   "title": "Missing angles",
   "skills": "9.06",
   "topic": "Sides and angles",
   "uses": [
    5
   ],
   "goal": "Use an inverse ratio to find an angle, and find all the sides and angles of a right triangle.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "r10-p6-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "If $\\tan\\theta = 2$, how do you find $\\theta$?",
     "opts": [
      {
       "t": "$\\theta = \\tan^{-1}(2)$",
       "fb": "The inverse tangent gives the angle.",
       "ok": true
      },
      {
       "t": "$\\theta = 2\\tan$",
       "fb": "This has no meaning.",
       "ok": false,
       "y": "Treated $\\tan$ as a number multiplying $\\theta$. It is a function and needs an angle."
      },
      {
       "t": "$\\theta = \\dfrac{1}{\\tan 2}$",
       "fb": "This is a reciprocal.",
       "ok": false,
       "y": "Read $\\tan^{-1}$ as \"one over tan\". Here the $-1$ means the inverse, not a reciprocal."
      },
      {
       "t": "$\\theta = \\tan(2)$",
       "fb": "This treats $2$ as an angle.",
       "ok": false,
       "y": "Put $2$ in as an angle. The $2$ is the ratio, and the angle is what is unknown."
      }
     ],
     "sol": [
      {
       "p": "The ratio is known and the angle is wanted, so the tangent has to be undone."
      },
      {
       "f": "[[geo auto 90 160 | poly 0,0 2.5,0 2.5,5 | rt 2.5,0 0,0 2.5,5 | side 2.5,0 0,0 1 | side 2.5,5 2.5,0 2 | ang 0,0 2.5,0 2.5,5 θ]]",
       "c": "The opposite side is twice the adjacent side."
      },
      {
       "w": "$\\theta = \\tan^{-1}(2) \\approx 63.4^\\circ$",
       "r": "Use the inverse tangent, SHIFT tan on the calculator.",
       "rules": [
        [
         "Inverse trigonometric ratio",
         "if $\\sin\\theta = k$, then $\\theta = \\sin^{-1}k$, and the same for $\\cos$ and $\\tan$",
         "the ratio is $\\tan\\theta = 2$"
        ]
       ],
       "y": "The inverse runs the ratio backwards: it takes the ratio of the sides and gives the acute angle that has it."
      },
      {
       "k": "Going forwards again, $\\tan 63.4^\\circ \\approx 2.00$."
      }
     ],
     "marks": 1
    },
    {
     "id": "r10-p6-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "In a right triangle, adjacent $= 5$, hypotenuse $= 8$. Which finds $\\theta$?\n\n[[geo auto | poly 0,0 5,0 5,6.245 | rt 5,0 0,0 5,6.245 | side 5,0 0,0 5 | side 0,0 5,6.245 8 | ang 0,0 5,6.245 5,0 θ]]",
     "opts": [
      {
       "t": "$\\cos^{-1}\\left(\\dfrac85\\right)$",
       "fb": "A cosine cannot exceed $1$.",
       "ok": false,
       "y": "Put the hypotenuse on top. A cosine is never more than $1$, so no angle has this one."
      },
      {
       "t": "$\\tan^{-1}\\left(\\dfrac58\\right)$",
       "fb": "Tangent needs both legs.",
       "ok": false,
       "y": "Used tangent, which takes two legs. The $8$ is the hypotenuse."
      },
      {
       "t": "$\\cos^{-1}\\left(\\dfrac58\\right)$",
       "fb": "Cosine uses adjacent over hypotenuse.",
       "ok": true
      },
      {
       "t": "$\\sin^{-1}\\left(\\dfrac58\\right)$",
       "fb": "Sine needs the opposite.",
       "ok": false,
       "y": "Used sine, which needs the side facing $\\theta$. The $5$ is next to $\\theta$."
      }
     ],
     "sol": [
      {
       "p": "Name the two given sides as seen from $\\theta$. The ratio that uses both of them is the one to undo."
      },
      {
       "w": "$\\cos\\theta = \\dfrac58$",
       "r": "Write the ratio with the adjacent side and the hypotenuse.",
       "rules": [
        [
         "Cosine ratio",
         "$\\cos\\theta = \\dfrac{\\text{adjacent}}{\\text{hypotenuse}}$",
         "adjacent $5$, hypotenuse $8$"
        ]
       ],
       "y": "Enlarging a right triangle stretches the adjacent side and the hypotenuse by the same factor, so their quotient does not change."
      },
      {
       "w": "$\\theta = \\cos^{-1}\\left(\\dfrac58\\right) \\approx 51.3^\\circ$",
       "r": "Undo the cosine.",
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
       "k": "The adjacent side is more than half the hypotenuse, and $\\cos 60^\\circ = \\dfrac12$, so $\\theta$ is below $60^\\circ$."
      }
     ],
     "marks": 1
    },
    {
     "id": "r10-p6-m3",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "The two acute angles of a right triangle add to",
     "opts": [
      {
       "t": "$90^\\circ$",
       "fb": "All three angles sum to $180^\\circ$.",
       "ok": true
      },
      {
       "t": "$180^\\circ$",
       "fb": "That is the whole triangle.",
       "ok": false,
       "y": "$180^\\circ$ is the total of all three angles, including the right angle."
      },
      {
       "t": "$45^\\circ$",
       "fb": "Only in no case for two angles together.",
       "ok": false,
       "y": "$45^\\circ$ is each angle only when the two legs are equal. It is not their sum."
      },
      {
       "t": "$60^\\circ$",
       "fb": "This is one angle of a special triangle.",
       "ok": false,
       "y": "$60^\\circ$ is one angle of a $30$-$60$-$90$ triangle, not two angles together."
      }
     ],
     "sol": [
      {
       "p": "A right triangle has already used $90^\\circ$. The other two angles share what is left."
      },
      {
       "f": "[[geo auto 220 170 | poly 0,0 6,0 6,4 | rt 6,0 0,0 6,4 | ang 0,0 6,0 6,4 A | ang 6,4 0,0 6,0 B]]",
       "c": "Let $A$ and $B$ be the acute angles. All three angles add to $180^\\circ$."
      },
      {
       "w": "$180^\\circ - 90^\\circ = 90^\\circ$",
       "r": "Take the right angle from the total.",
       "rules": [
        [
         "Angle sum of a triangle",
         "$A + B + C = 180^\\circ$",
         ""
        ]
       ],
       "y": "A line through one corner, parallel to the opposite side, shows the three angles fitting together into a straight line."
      },
      {
       "k": "In the $30$-$60$-$90$ triangle, $30 + 60 = 90$."
      }
     ],
     "marks": 1
    },
    {
     "id": "r10-p6-m4",
     "type": "mcq",
     "kind": "First step",
     "stem": "You know both legs of a right triangle, $6$ and $11$. You want all the other sides and angles. Which plan works?",
     "opts": [
      {
       "t": "One angle with $\\sin^{-1}\\left(\\dfrac{6}{11}\\right)$",
       "fb": "$11$ is a leg, not the hypotenuse.",
       "ok": false,
       "y": "Took the longer leg as the hypotenuse."
      },
      {
       "t": "Hypotenuse from $6 + 11$",
       "fb": "The straight path is shorter than the two legs together.",
       "ok": false,
       "y": "Added the legs."
      },
      {
       "t": "Hypotenuse with the Pythagorean theorem, one angle with $\\tan^{-1}$, the other from $90^\\circ$",
       "fb": "Each step uses values that you have.",
       "ok": true
      },
      {
       "t": "All three angles from $180^\\circ \\div 3$",
       "fb": "The angles are equal only in an equilateral triangle.",
       "ok": false,
       "y": "Assumed equal angles."
      }
     ],
     "sol": [
      {
       "p": "List what is missing: the hypotenuse and two acute angles. Choose a rule for each."
      },
      {
       "w": "$\\sqrt{6^2 + 11^2} = \\sqrt{157} = 12.5$",
       "r": "Both legs are known.",
       "rules": [
        [
         "Pythagorean theorem",
         "$a^2 + b^2 = c^2$, where $c$ is the hypotenuse",
         "$a = 6$, $b = 11$"
        ]
       ],
       "y": "The squares built on the two legs have together the same area as the square on the hypotenuse: $9 + 16 = 25$."
      },
      {
       "w": "$\\tan^{-1}\\left(\\dfrac{6}{11}\\right) = 28.6^\\circ$",
       "r": "The angle that faces the leg of length $6$.",
       "rules": [
        [
         "Inverse trigonometric ratio",
         "if $\\sin\\theta = k$, then $\\theta = \\sin^{-1}k$, and the same for $\\cos$ and $\\tan$",
         "$k = \\dfrac{6}{11}$"
        ]
       ],
       "y": "The inverse runs the ratio backwards: it takes the ratio of the sides and gives the acute angle that has it."
      },
      {
       "w": "$90^\\circ - 28.6^\\circ = 61.4^\\circ$",
       "r": "The last angle.",
       "rules": [
        [
         "Acute angles of a right triangle",
         "they add to $90^\\circ$",
         "one of them is $28.6^\\circ$"
        ]
       ],
       "y": "The three angles add to $180^\\circ$, and the right angle takes $90^\\circ$ of it."
      },
      {
       "k": "The longer leg, $11$, faces the larger angle, $61.4^\\circ$."
      }
     ],
     "marks": 1
    },
    {
     "id": "r10-p6-f1",
     "type": "frq",
     "level": "Basic",
     "title": "One angle",
     "stem": "A right triangle has a hypotenuse of $17$ and one leg of $7$.\n\n[[geo auto | poly 0,0 7,0 7,15.492 | rt 7,0 0,0 7,15.492 | side 7,0 0,0 7 | side 0,0 7,15.492 17 | ang 0,0 7,15.492 7,0 B]]",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find the angle $B$ between them.",
       "sol": [
        {
         "p": "Both known sides touch angle $B$: one is the hypotenuse and one is the leg next to it. That is cosine, used backwards."
        },
        {
         "w": "$\\cos B = \\dfrac{7}{17}$",
         "r": "Write the cosine of $B$.",
         "m": "M1",
         "rules": [
          [
           "Cosine ratio",
           "$\\cos\\theta = \\dfrac{\\text{adjacent}}{\\text{hypotenuse}}$",
           "adjacent $7$, hypotenuse $17$"
          ]
         ],
         "y": "Enlarging a right triangle stretches the adjacent side and the hypotenuse by the same factor, so their quotient does not change."
        },
        {
         "w": "$B = \\cos^{-1}\\left(\\dfrac{7}{17}\\right)$",
         "r": "Undo the cosine to get the angle.",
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
         "w": "$B = 65.7^\\circ$",
         "r": "Use the calculator in degree mode, to one decimal place.",
         "m": "A1"
        },
        {
         "k": "$17\\cos 65.7^\\circ \\approx 7.00$, which gives back the known leg."
        }
       ],
       "ans": "$65.7^\\circ$"
      }
     ],
     "marks": 3
    },
    {
     "id": "r10-p6-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Solve the triangle",
     "stem": "A right triangle has legs $9$ and $16$.\n\n[[geo auto | poly 0,0 16,0 16,9 | rt 16,0 0,0 16,9 | side 16,0 0,0 16 | side 16,9 16,0 9]]",
     "parts": [
      {
       "label": "a",
       "marks": 5,
       "text": "Find the hypotenuse and both acute angles.",
       "sol": [
        {
         "p": "With both legs known, the hypotenuse comes first and tangent gives one angle. The other angle follows from the angle sum."
        },
        {
         "f": "[[geo auto | poly 0,0 16,0 16,9 | rt 16,0 0,0 16,9 | side 16,0 0,0 16 | side 16,9 16,0 9 | side 0,0 16,9 h | ang 0,0 16,9 16,0 θ]]",
         "c": "Let $h$ be the hypotenuse and $\\theta$ the angle facing the side $9$."
        },
        {
         "w": "$h = \\sqrt{9^2 + 16^2} = \\sqrt{337} = 18.4$",
         "r": "Find the hypotenuse.",
         "m": "M1A1",
         "rules": [
          [
           "Pythagorean theorem",
           "$a^2 + b^2 = c^2$, where $c$ is the hypotenuse",
           "the legs are $9$ and $16$, and $c = h$"
          ]
         ],
         "y": "The squares built on the two legs have together the same area as the square on the hypotenuse: $9 + 16 = 25$."
        },
        {
         "w": "$\\theta = \\tan^{-1}\\left(\\dfrac{9}{16}\\right) = 29.4^\\circ$",
         "r": "Use the two legs, which are exact.",
         "m": "M1A1",
         "rules": [
          [
           "Tangent ratio",
           "$\\tan\\theta = \\dfrac{\\text{opposite}}{\\text{adjacent}}$",
           "opposite $9$, adjacent $16$"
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
         "w": "$90^\\circ - 29.4^\\circ = 60.6^\\circ$",
         "r": "Find the other acute angle.",
         "m": "A1",
         "rules": [
          [
           "Angle sum of a triangle",
           "$A + B + C = 180^\\circ$",
           ""
          ]
         ],
         "y": "A line through one corner, parallel to the opposite side, shows the three angles fitting together into a straight line."
        },
        {
         "f": "[[geo auto | poly 0,0 16,0 16,9 | rt 16,0 0,0 16,9 | side 16,0 0,0 16 | side 16,9 16,0 9 | side 0,0 16,9 18.4 | ang 0,0 16,9 16,0 29.4° | ang 16,9 16,0 0,0 60.6°]]",
         "c": ""
        },
        {
         "k": "The other angle swaps the legs: $\\tan 60.6^\\circ \\approx 1.77$, close to $\\dfrac{16}{9} \\approx 1.78$."
        }
       ],
       "ans": "$18.4$, $29.4^\\circ$, $60.6^\\circ$"
      }
     ],
     "marks": 5
    },
    {
     "id": "r10-p6-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "A ladder",
     "stem": "A ladder $5.2$ m long leans on a vertical wall. Its top is $4.6$ m above the ground.\n\n[[geo auto | poly 0,0 2.425,0 2.425,4.6 | rt 2.425,0 0,0 2.425,4.6 | side 2.425,4.6 2.425,0 4.6 m | side 0,0 2.425,4.6 5.2 m | seg 2.43,0 2.43,5.2 | seg -1,0 3.4,0]]",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "Find the distance of its foot from the wall and the angle it makes with the ground.",
       "sol": [
        {
         "p": "The ladder is the hypotenuse of a right triangle with the wall and the ground. Two sides give the third side and the angle."
        },
        {
         "f": "[[geo auto | poly 0,0 2.425,0 2.425,4.6 | rt 2.425,0 0,0 2.425,4.6 | side 2.425,0 0,0 d | side 2.425,4.6 2.425,0 4.6 m | side 0,0 2.425,4.6 5.2 m | ang 0,0 2.425,4.6 2.425,0 θ | seg 2.43,0 2.43,5.2 | seg -1,0 3.4,0]]",
         "c": "Let $d$ be the distance from the foot to the wall and $\\theta$ the angle with the ground."
        },
        {
         "w": "$d = \\sqrt{5.2^2 - 4.6^2} = 2.42$ m",
         "r": "Find the missing leg.",
         "m": "M1A1",
         "rules": [
          [
           "Pythagorean theorem",
           "$a^2 + b^2 = c^2$, where $c$ is the hypotenuse",
           "$c = 5.2$ and one leg is $4.6$"
          ]
         ],
         "y": "The squares built on the two legs have together the same area as the square on the hypotenuse: $9 + 16 = 25$."
        },
        {
         "w": "$\\sin\\theta = \\dfrac{4.6}{5.2}$, so $\\theta = 62.2^\\circ$",
         "r": "Use the two given lengths, not the rounded $d$.",
         "m": "M1A1",
         "rules": [
          [
           "Sine ratio",
           "$\\sin\\theta = \\dfrac{\\text{opposite}}{\\text{hypotenuse}}$",
           "opposite $4.6$, hypotenuse $5.2$"
          ],
          [
           "Inverse trigonometric ratio",
           "if $\\sin\\theta = k$, then $\\theta = \\sin^{-1}k$, and the same for $\\cos$ and $\\tan$",
           ""
          ]
         ],
         "y": "Right triangles with the same acute angle are similar, so this ratio of sides is the same in all of them, whatever their size.\nThe inverse runs the ratio backwards: it takes the ratio of the sides and gives the acute angle that has it."
        },
        {
         "k": "$\\tan 62.2^\\circ$ and $\\dfrac{4.6}{2.42}$ are both about $1.90$, so $d$ and $\\theta$ agree."
        }
       ],
       "ans": "$2.42$ m and $62.2^\\circ$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the angle between the ladder and the wall.",
       "sol": [
        {
         "p": "The wall, ground and ladder make a triangle with a right angle, so the top angle is what is left beside $\\theta$."
        },
        {
         "f": "[[geo auto | poly 0,0 2.425,0 2.425,4.6 | rt 2.425,0 0,0 2.425,4.6 | side 2.425,0 0,0 2.42 m | side 2.425,4.6 2.425,0 4.6 m | side 0,0 2.425,4.6 5.2 m | ang 0,0 2.425,4.6 2.425,0 62.2° | ang 2.425,4.6 2.425,0 0,0 ? | seg 2.43,0 2.43,5.2 | seg -1,0 3.4,0]]",
         "c": "The two sharp angles of a right triangle add to $90^\\circ$."
        },
        {
         "w": "$90^\\circ - 62.2^\\circ$",
         "r": "The wall is at right angles to the ground, so take the ground angle from $90^\\circ$.",
         "m": "M1",
         "rules": [
          [
           "Angle sum of a triangle",
           "$A + B + C = 180^\\circ$",
           "the right angle and $62.2^\\circ$ are known"
          ]
         ],
         "y": "A line through one corner, parallel to the opposite side, shows the three angles fitting together into a straight line."
        },
        {
         "w": "$27.8^\\circ$",
         "r": "Subtract.",
         "m": "A1"
        },
        {
         "k": "From the top, the distance $d$ faces this angle: $5.2\\sin 27.8^\\circ \\approx 2.4$ m."
        }
       ],
       "ans": "$27.8^\\circ$"
      }
     ],
     "marks": 6
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 7,
   "title": "Elevation and depression",
   "skills": "9.07",
   "topic": "Applications",
   "uses": [
    5,
    6
   ],
   "goal": "Draw the triangle in a real situation, mark the angle from the horizontal and solve.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "r10-p7-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "An angle of depression is measured",
     "opts": [
      {
       "t": "up from the ground at the object",
       "fb": "That is the elevation.",
       "ok": false,
       "y": "An angle at the object, looking up, is the angle of elevation."
      },
      {
       "t": "between two objects",
       "fb": "It is from one observer.",
       "ok": false,
       "y": "The angle has its corner at one observer, not at two objects."
      },
      {
       "t": "down from the vertical",
       "fb": "The reference is horizontal.",
       "ok": false,
       "y": "Measured from the vertical. That gives what is left of $90^\\circ$, not the depression."
      },
      {
       "t": "down from the horizontal",
       "fb": "From the observer's level line.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Depression means looking down, and an angle needs a fixed line to start from."
      },
      {
       "f": "[[geo auto 300 170 | dash 0,5 10,5 | seg 0,5 10,0 | seg 0,0 0,5 | seg 0,0 11,0 | ang 0,5 10,5 10,0 depression | dot 10,0 | tag 5,5 n horizontal]]",
       "c": ""
      },
      {
       "w": "Start from a horizontal line at the observer",
       "r": "Turn downward from the horizontal to the line of sight."
      },
      {
       "k": "Looking straight ahead is a depression of $0^\\circ$, which only works if you start from the horizontal."
      }
     ],
     "marks": 1
    },
    {
     "id": "r10-p7-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "From a cliff, the depression to a boat is $20^\\circ$. What is the angle of elevation from the boat to the cliff top?\n\n[[geo auto 300 150 | seg 0,0 0,5 | seg 0,0 14,0 | seg 0,5 13.74,0 | dash 0,5 9,5 | ang 0,5 9,5 13.74,0 20° | dot 13.74,0 | tag 13.74,0 s boat | tag 0,5 nw cliff top]]",
     "opts": [
      {
       "t": "$20^\\circ$",
       "fb": "Alternate angles with parallel horizontals are equal.",
       "ok": true
      },
      {
       "t": "$40^\\circ$",
       "fb": "It is not doubled.",
       "ok": false,
       "y": "Nothing is doubled: there is one line of sight and it has one slant."
      },
      {
       "t": "$160^\\circ$",
       "fb": "That is supplementary.",
       "ok": false,
       "y": "$160^\\circ$ is $180^\\circ - 20^\\circ$, the angle on the other side of the line."
      },
      {
       "t": "$70^\\circ$",
       "fb": "That is the angle with the cliff face.",
       "ok": false,
       "y": "$70^\\circ$ is the angle between the line of sight and the cliff face, measured from the vertical."
      }
     ],
     "sol": [
      {
       "p": "The horizontals at the cliff top and at the boat are parallel, and the line of sight crosses both."
      },
      {
       "f": "[[geo auto 300 150 | seg 0,0 0,5 | seg 0,0 14,0 | seg 0,5 13.74,0 | dash 0,5 9,5 | ang 0,5 9,5 13.74,0 20° | ang 13.74,0 0,5 0,0 20°]]",
       "c": "The horizontal lines are parallel, so the two angles are alternate angles."
      },
      {
       "w": "Alternate angles are equal, so the elevation is $20^\\circ$",
       "r": "Copy the angle down to the boat.",
       "rules": [
        [
         "Alternate angles",
         "a line crossing two parallel lines makes equal alternate angles",
         ""
        ]
       ],
       "y": "A straight line meets two parallels at the same slant. So an angle of depression equals the angle of elevation back up the same line."
      },
      {
       "k": "The same straight line must be equally steep seen from either end."
      }
     ],
     "marks": 1
    },
    {
     "id": "r10-p7-m3",
     "type": "mcq",
     "kind": "First step",
     "stem": "A tree casts a $15$ m shadow and the sun's elevation is $50^\\circ$. Which gives the height?\n\n[[geo auto | poly 0,0 15,0 15,17.876 | rt 15,0 0,0 15,17.876 | side 15,0 0,0 15 m | ang 0,0 15,17.876 15,0 50° | bold 15,0 15,17.88]]",
     "opts": [
      {
       "t": "$15\\sin 50^\\circ$",
       "fb": "The shadow is not the hypotenuse.",
       "ok": false,
       "y": "Used sine, which needs the hypotenuse. The shadow is a leg, not the sloping line."
      },
      {
       "t": "$15\\tan 50^\\circ$",
       "fb": "Height is opposite and shadow adjacent.",
       "ok": true
      },
      {
       "t": "$15\\cos 50^\\circ$",
       "fb": "That gives an adjacent side.",
       "ok": false,
       "y": "Used cosine, which needs the hypotenuse, and it is not given or wanted."
      },
      {
       "t": "$\\dfrac{15}{\\tan 50^\\circ}$",
       "fb": "The division is inverted.",
       "ok": false,
       "y": "Divided. The height is on top of the ratio, so multiply by $15$."
      }
     ],
     "sol": [
      {
       "p": "The shadow lies along the ground next to the angle, and the height faces it. Two legs means tangent."
      },
      {
       "f": "[[geo auto | poly 0,0 15,0 15,17.876 | rt 15,0 0,0 15,17.876 | side 15,0 0,0 15 m | side 15,17.876 15,0 h | ang 0,0 15,17.876 15,0 50° | bold 15,0 15,17.88]]",
       "c": "Let $h$ be the height of the tree."
      },
      {
       "w": "$\\tan 50^\\circ = \\dfrac{h}{15}$, so $h = 15\\tan 50^\\circ$",
       "r": "Write the ratio, then multiply both sides by $15$.",
       "rules": [
        [
         "Tangent ratio",
         "$\\tan\\theta = \\dfrac{\\text{opposite}}{\\text{adjacent}}$",
         "opposite $h$, adjacent $15$"
        ]
       ],
       "y": "Tangent measures the steepness of a line at angle $\\theta$: rise over run. Every right triangle with that angle has the same steepness."
      },
      {
       "k": "Above $45^\\circ$ the tree is taller than its shadow: $15\\tan 50^\\circ \\approx 17.9$ m."
      }
     ],
     "marks": 1
    },
    {
     "id": "r10-p7-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "You walk toward a tower on level ground. What happens to the angle of elevation of its top?\n\n[[geo auto 280 170 | seg 0,0 20,0 | bold 20,0 20,10 | seg 0,0 20,10 | dash 12,0 20,10 | tag 0,0 s far | tag 12,0 s near]]",
     "opts": [
      {
       "t": "It gets larger",
       "fb": "The height stays the same and the distance gets smaller, so the tangent grows.",
       "ok": true
      },
      {
       "t": "It gets smaller",
       "fb": "The top looks higher when you are closer.",
       "ok": false,
       "y": "Reversed the change."
      },
      {
       "t": "It stays the same",
       "fb": "Only the height of the tower stays the same.",
       "ok": false,
       "y": "Mixed up the height and the angle."
      },
      {
       "t": "It doubles when the distance is halved",
       "fb": "The tangent doubles, not the angle.",
       "ok": false,
       "y": "Used a proportion for the angle."
      }
     ],
     "sol": [
      {
       "p": "Write the tangent of the angle with the height and the distance. See which number changes."
      },
      {
       "w": "$\\tan\\theta = \\dfrac{\\text{height}}{\\text{distance}}$",
       "r": "The height does not change.",
       "rules": [
        [
         "Tangent ratio",
         "$\\tan\\theta = \\dfrac{\\text{opposite}}{\\text{adjacent}}$",
         "opposite: height, adjacent: distance"
        ]
       ],
       "y": "Tangent measures the steepness of a line at angle $\\theta$: rise over run. Every right triangle with that angle has the same steepness."
      },
      {
       "w": "A smaller distance gives a larger $\\tan\\theta$ and a larger $\\theta$",
       "r": "Divide by a smaller number."
      },
      {
       "k": "For a height of $10$ m, the angle is $26.6^\\circ$ from $20$ m away and $51.3^\\circ$ from $8$ m away."
      }
     ],
     "marks": 1
    },
    {
     "id": "r10-p7-f1",
     "type": "frq",
     "level": "Basic",
     "title": "A tower",
     "stem": "From a point $40$ m from the base of a tower, the angle of elevation of the top is $52^\\circ$.\n\n[[geo auto | poly 0,0 40,0 40,51.198 | rt 40,0 0,0 40,51.198 | side 40,0 0,0 40 m | side 40,51.198 40,0 h | ang 0,0 40,51.198 40,0 52° | bold 40,0 40,51.2]]",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find the height of the tower.",
       "sol": [
        {
         "p": "The $40$ m is next to the angle and the height faces it, so use tangent."
        },
        {
         "w": "$\\tan 52^\\circ = \\dfrac{h}{40}$",
         "r": "Write the tangent of the angle of elevation.",
         "m": "M1",
         "rules": [
          [
           "Tangent ratio",
           "$\\tan\\theta = \\dfrac{\\text{opposite}}{\\text{adjacent}}$",
           "opposite $h$, adjacent $40$"
          ]
         ],
         "y": "Tangent measures the steepness of a line at angle $\\theta$: rise over run. Every right triangle with that angle has the same steepness."
        },
        {
         "w": "$h = 40\\tan 52^\\circ$",
         "r": "Multiply both sides by $40$.",
         "m": "M1"
        },
        {
         "w": "$h = 51.2$ m",
         "r": "Use the calculator in degree mode.",
         "m": "A1"
        },
        {
         "k": "The angle is above $45^\\circ$, so the height is more than the distance: $51.2 > 40$."
        }
       ],
       "ans": "$51.2$ m"
      }
     ],
     "marks": 3
    },
    {
     "id": "r10-p7-f2",
     "type": "frq",
     "level": "On-level",
     "title": "From a lighthouse",
     "stem": "A lighthouse top is $60$ m above sea level. The angle of depression of a boat is $8^\\circ$.\n\n[[geo auto 320 170 | seg 0,0 22,0 | bold 0,0 0,7 | seg 0,7 20,0 | dash 0,7 14,7 | ang 0,7 14,7 20,0 8° | dot 20,0 | side 0,7 0,0 60 m | tag 20,0 s boat | tag 11,-2.4 s Not to scale]]",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find the horizontal distance to the boat.",
       "sol": [
        {
         "p": "The $8^\\circ$ is outside the triangle, above the line of sight. Move it down to the boat, then use tangent."
        },
        {
         "f": "[[geo auto 320 170 | seg 0,0 22,0 | bold 0,0 0,7 | seg 0,7 20,0 | dash 0,7 14,7 | ang 0,7 14,7 20,0 8° | ang 20,0 0,7 0,0 8° | dot 20,0 | side 0,7 0,0 60 m | side 20,0 0,0 d | tag 20,0 s boat | tag 11,-4.2 s Not to scale]]",
         "c": "Let $d$ be the horizontal distance. The angle at the boat equals the angle of depression."
        },
        {
         "w": "The angle at the boat is $8^\\circ$",
         "r": "The horizontal at the top is parallel to the sea, so copy the angle down.",
         "m": "M1",
         "rules": [
          [
           "Alternate angles",
           "a line crossing two parallel lines makes equal alternate angles",
           ""
          ]
         ],
         "y": "A straight line meets two parallels at the same slant. So an angle of depression equals the angle of elevation back up the same line."
        },
        {
         "w": "$d = \\dfrac{60}{\\tan 8^\\circ}$",
         "r": "From the boat, $\\tan 8^\\circ = \\dfrac{60}{d}$. Rearrange for $d$.",
         "m": "M1",
         "rules": [
          [
           "Tangent ratio",
           "$\\tan\\theta = \\dfrac{\\text{opposite}}{\\text{adjacent}}$",
           "opposite $60$, adjacent $d$"
          ]
         ],
         "y": "Tangent measures the steepness of a line at angle $\\theta$: rise over run. Every right triangle with that angle has the same steepness."
        },
        {
         "w": "$d = 427$ m",
         "r": "Use the calculator in degree mode.",
         "m": "A1"
        },
        {
         "k": "Going forwards, $427\\tan 8^\\circ \\approx 60.0$, the height of the lighthouse."
        }
       ],
       "ans": "$427$ m"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "A second boat is at depression $15^\\circ$ on the same side. Find the distance between the boats.",
       "sol": [
        {
         "p": "The second boat makes its own right triangle with the same $60$ m. Find its distance the same way, then compare."
        },
        {
         "f": "[[geo auto 340 190 | seg 0,0 22,0 | bold 0,0 0,8 | seg 0,8 20,0 | seg 0,8 10,0 | dash 0,8 16,8 | ang 20,0 0,8 0,0 8° | ang 10,0 0,8 0,0 15° | dot 20,0 10,0 | side 0,8 0,0 60 m | side 10,0 0,0 d₂ | tag 11,-3.6 s Not to scale]]",
         "c": "Let $d_2$ be the distance to the second boat. Each angle of depression is copied down to its boat."
        },
        {
         "w": "$d_2 = \\dfrac{60}{\\tan 15^\\circ} = 223.9$ m",
         "r": "Use the $15^\\circ$ at the second boat.",
         "m": "M1A1",
         "rules": [
          [
           "Alternate angles",
           "a line crossing two parallel lines makes equal alternate angles",
           ""
          ],
          [
           "Tangent ratio",
           "$\\tan\\theta = \\dfrac{\\text{opposite}}{\\text{adjacent}}$",
           "opposite $60$, adjacent $d_2$"
          ]
         ],
         "y": "A straight line meets two parallels at the same slant. So an angle of depression equals the angle of elevation back up the same line."
        },
        {
         "w": "$427 - 223.9 = 203$ m",
         "r": "Both boats are on the same side, so subtract their distances.",
         "m": "A1"
        },
        {
         "k": "A steeper depression means a nearer boat, and $223.9 < 427$."
        }
       ],
       "ans": "$203$ m"
      }
     ],
     "marks": 6
    },
    {
     "id": "r10-p7-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Two sides of a tower",
     "stem": "From the top of an $85$ m building, the angles of depression of two parked cars on opposite sides are $52^\\circ$ and $28^\\circ$.\n\n[[geo auto 360 200 | seg 0,0 226,0 | seg 66.4,0 66.4,85 | seg 66.4,85 0,0 | seg 66.4,85 226,0 | dash 0,85 226,85 | rt 66.4,0 226,0 66.4,85 | ang 66.4,85 0,85 0,0 52° | ang 66.4,85 226,0 226,85 28° | side 66.4,85 66.4,0 85 m | tag 66.4,85 n T | tag 0,0 w A | tag 226,0 e B]]",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "Find the distance between the cars.",
       "sol": [
        {
         "p": "Two right triangles share the $85$ m side. Move each angle of depression down to its car, find each car's distance, then add.",
         "chain": [
          "Angle of depression",
          "alternate angles",
          "the same angle at the car",
          "tangent",
          "distance"
         ]
        },
        {
         "f": "[[geo auto 360 200 | seg 0,0 226,0 | seg 66.4,0 66.4,85 | seg 66.4,85 0,0 | seg 66.4,85 226,0 | dash 0,85 226,85 | rt 66.4,0 226,0 66.4,85 | ang 66.4,85 0,85 0,0 52° | ang 66.4,85 226,0 226,85 28° | ang 0,0 66.4,0 66.4,85 52° | ang 226,0 66.4,85 66.4,0 28° | side 66.4,85 66.4,0 85 m | side 66.4,0 0,0 a | side 226,0 66.4,0 b | tag 66.4,85 n T | tag 0,0 w A | tag 226,0 e B | tag 66.4,0 s F]]",
         "c": "Let $a$ and $b$ be the distances from $F$, the foot of the building, to the cars at $A$ and $B$. The angles at the cars equal the angles of depression."
        },
        {
         "w": "$a = \\dfrac{85}{\\tan 52^\\circ} = 66.41$ m",
         "r": "In the left triangle, $85$ m faces the $52^\\circ$ angle and $a$ touches it.",
         "m": "M1A1",
         "rules": [
          [
           "Alternate angles",
           "a line crossing two parallel lines makes equal alternate angles",
           "the horizontal at $T$ is parallel to the ground"
          ],
          [
           "Tangent ratio",
           "$\\tan\\theta = \\dfrac{\\text{opposite}}{\\text{adjacent}}$",
           "opposite $85$, adjacent $a$"
          ]
         ],
         "y": "A straight line meets two parallels at the same slant. So an angle of depression equals the angle of elevation back up the same line."
        },
        {
         "w": "$b = \\dfrac{85}{\\tan 28^\\circ} = 159.86$ m",
         "r": "Do the same in the right triangle with $28^\\circ$.",
         "m": "A1",
         "rules": [
          [
           "Tangent ratio",
           "$\\tan\\theta = \\dfrac{\\text{opposite}}{\\text{adjacent}}$",
           "opposite $85$, adjacent $b$"
          ]
         ],
         "y": "Tangent measures the steepness of a line at angle $\\theta$: rise over run. Every right triangle with that angle has the same steepness."
        },
        {
         "w": "$a + b = 226$ m",
         "r": "The cars are on opposite sides of the building, so add.",
         "m": "A1"
        },
        {
         "k": "The car seen at the smaller angle of depression is farther away: $159.86 > 66.41$."
        }
       ],
       "ans": "$226$ m"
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
   "title": "Two or more right triangles",
   "skills": "9.07",
   "topic": "Applications",
   "uses": [
    7
   ],
   "goal": "Split a figure into right triangles, find a side that they share, and use it in the next triangle.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "r10-p8-m1",
     "type": "mcq",
     "kind": "First step",
     "stem": "In a two-triangle problem, what is usually found first?\n\n[[geo auto 240 170 | poly 0,0 9,0 3,6 | seg 3,0 3,6 | rt 3,0 0,0 3,6 | tag 3,3 e shared]]",
     "opts": [
      {
       "t": "The total perimeter",
       "fb": "It needs the sides first.",
       "ok": false,
       "y": "A perimeter needs every side, so it could only come last."
      },
      {
       "t": "An answer in one step",
       "fb": "The data is split between triangles.",
       "ok": false,
       "y": "One ratio covers one triangle, and here the data is split between two."
      },
      {
       "t": "A side shared by both triangles",
       "fb": "It connects the two calculations.",
       "ok": true
      },
      {
       "t": "The largest angle in the figure",
       "fb": "It may not help.",
       "ok": false,
       "y": "The largest angle may have nothing to do with the side you want."
      }
     ],
     "sol": [
      {
       "p": "The data is split between the two triangles, so look for what links them."
      },
      {
       "w": "Solve one triangle, then use the common side",
       "r": "Find the side that both triangles use, and carry it across."
      },
      {
       "k": "In the figure, the shared side is the only length that belongs to both triangles."
      }
     ],
     "marks": 1
    },
    {
     "id": "r10-p8-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "Why keep unrounded values until the end?",
     "opts": [
      {
       "t": "To avoid accumulated rounding error",
       "fb": "Errors grow when rounded early.",
       "ok": true
      },
      {
       "t": "It is required by the triangle",
       "fb": "It is a numerical issue.",
       "ok": false,
       "y": "No triangle rule asks for it. It is about how small errors grow."
      },
      {
       "t": "The calculator cannot round",
       "fb": "It can.",
       "ok": false,
       "y": "Calculators can round. The trouble is that rounding too soon changes later answers."
      },
      {
       "t": "Rounding changes the angle unit",
       "fb": "It does not.",
       "ok": false,
       "y": "Rounding a number has no effect on the angle unit."
      }
     ],
     "sol": [
      {
       "p": "Think about what happens to a small rounding error when that number is used again."
      },
      {
       "w": "Use ANS or memory",
       "r": "Keep every digit on the calculator and round only the final answer."
      },
      {
       "k": "For example, $100 \\times 1.4 = 140$, but $100 \\times 1.41421 \\approx 141$. Rounding early moved the answer."
      }
     ],
     "marks": 1
    },
    {
     "id": "r10-p8-m3",
     "type": "mcq",
     "kind": "First step",
     "stem": "How do you find a missing side in an isosceles triangle?",
     "opts": [
      {
       "t": "Use SOH CAH TOA directly",
       "fb": "The triangle has no right angle yet.",
       "ok": false,
       "y": "SOH CAH TOA needs a right angle, and an isosceles triangle usually has none."
      },
      {
       "t": "Draw the altitude to the base",
       "fb": "It makes two congruent right triangles.",
       "ok": true
      },
      {
       "t": "Add the three angles",
       "fb": "That gives angles only.",
       "ok": false,
       "y": "The angle sum finds angles. It gives no lengths."
      },
      {
       "t": "Double a side",
       "fb": "This gives a different length.",
       "ok": false,
       "y": "Doubling gives a different length. Only a half base is ever doubled."
      }
     ],
     "sol": [
      {
       "p": "The ratios only work in right triangles, so the first job is to make one."
      },
      {
       "f": "[[geo auto | poly 0,0 8,0 4,7 | dash 4,7 4,0 | rt 4,0 4,7 8,0 | tick 0,0 4,7 | tick 8,0 4,7 | tick 0,0 4,0 2 | tick 4,0 8,0 2]]",
       "c": "The altitude gives two congruent right triangles."
      },
      {
       "w": "The altitude bisects the base and the top angle",
       "r": "Draw the altitude from the top to the base.",
       "rules": [
        [
         "Isosceles triangle altitude",
         "the altitude to the base bisects the base and the top angle",
         ""
        ]
       ],
       "y": "The altitude makes two right triangles with equal hypotenuses and a shared leg, so the two halves are congruent."
      },
      {
       "k": "Each half has a right angle, with an equal side as its hypotenuse and half the base as a leg, so SOH CAH TOA now applies."
      }
     ],
     "marks": 1
    },
    {
     "id": "r10-p8-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "Two right triangles share the height $h$. In one, $h = 8\\tan 50^\\circ$. The other has $h$ opposite an angle of $35^\\circ$. How do you find its base $b$?\n\n[[geo auto 300 180 | poly 0,0 21.62,0 8,9.534 | dash 8,9.534 8,0 | rt 8,0 21.62,0 8,9.534 | side 8,0 0,0 8 | side 21.62,0 8,0 b | tag 8,4 e h | ang 0,0 21.62,0 8,9.534 50° | ang 21.62,0 8,9.534 0,0 35°]]",
     "opts": [
      {
       "t": "$b = \\dfrac{8\\tan 50^\\circ}{\\tan 35^\\circ}$",
       "fb": "$\\tan 35^\\circ = \\dfrac hb$, so $b = \\dfrac{h}{\\tan 35^\\circ}$.",
       "ok": true
      },
      {
       "t": "$b = 8$",
       "fb": "The two bases are equal only if the angles are equal.",
       "ok": false,
       "y": "Assumed that the height cuts the base in half."
      },
      {
       "t": "$b = \\dfrac{8\\tan 50^\\circ}{\\sin 35^\\circ}$",
       "fb": "This is the sloping side.",
       "ok": false,
       "y": "Used sine, so found the hypotenuse."
      },
      {
       "t": "$b = 8\\tan 50^\\circ \\times \\tan 35^\\circ$",
       "fb": "This multiplies by the tangent, but $b$ is at the bottom of the ratio.",
       "ok": false,
       "y": "Solved for the unknown in the wrong way."
      }
     ],
     "sol": [
      {
       "p": "Use the height, which belongs to both triangles, as the bridge."
      },
      {
       "w": "$\\tan 35^\\circ = \\dfrac{h}{b}$",
       "r": "In the second triangle $h$ is opposite and $b$ is adjacent.",
       "rules": [
        [
         "Tangent ratio",
         "$\\tan\\theta = \\dfrac{\\text{opposite}}{\\text{adjacent}}$",
         "opposite $h$, adjacent $b$"
        ]
       ],
       "y": "Tangent measures the steepness of a line at angle $\\theta$: rise over run. Every right triangle with that angle has the same steepness."
      },
      {
       "w": "$b = \\dfrac{h}{\\tan 35^\\circ} = \\dfrac{8\\tan 50^\\circ}{\\tan 35^\\circ} = 13.6$",
       "r": "Put in the exact form of $h$."
      },
      {
       "k": "The smaller angle needs the longer base, and $13.6 > 8$."
      }
     ],
     "marks": 1
    },
    {
     "id": "r10-p8-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Isosceles area",
     "stem": "An isosceles triangle has equal sides $10$ cm and base $12$ cm.\n\n[[geo auto | poly 0,0 12,0 6,8 | side 12,0 0,0 12 cm | side 6,8 12,0 10 cm | side 0,0 6,8 10 cm]]",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "Find its height, area and base angle.",
       "sol": [
        {
         "p": "Draw the height to make right triangles. In an isosceles triangle it cuts the base into two equal halves."
        },
        {
         "f": "[[geo auto | poly 0,0 12,0 6,8 | side 6,8 12,0 10 cm | side 0,0 6,8 10 cm | dash 6,8 6,0 | rt 6,0 6,8 12,0 | side 6,0 0,0 6 cm | side 12,0 6,0 6 cm | side 6,0 6,8 h | ang 0,0 12,0 6,8 θ]]",
         "c": "Let $h$ be the height and $\\theta$ a base angle. The height cuts the base into halves of $6$ cm."
        },
        {
         "w": "$h = \\sqrt{10^2 - 6^2} = 8$ cm",
         "r": "Find the height in one half, where $10$ cm is the hypotenuse.",
         "m": "M1A1",
         "rules": [
          [
           "Isosceles triangle altitude",
           "the altitude to the base bisects the base and the top angle",
           ""
          ],
          [
           "Pythagorean theorem",
           "$a^2 + b^2 = c^2$, where $c$ is the hypotenuse",
           "$c = 10$ and one leg is $6$"
          ]
         ],
         "y": "The altitude makes two right triangles with equal hypotenuses and a shared leg, so the two halves are congruent.\nThe squares built on the two legs have together the same area as the square on the hypotenuse: $9 + 16 = 25$."
        },
        {
         "w": "Area $= \\dfrac12(12)(8) = 48$ cm$^2$",
         "r": "Use the whole base of $12$ cm.",
         "m": "A1",
         "rules": [
          [
           "Area of a triangle",
           "$A = \\dfrac12 bh$",
           "$b = 12$, and the height is $8$"
          ]
         ],
         "y": "A triangle is half of a rectangle with the same base and height."
        },
        {
         "w": "$\\theta = \\cos^{-1}(0.6) = 53.1^\\circ$",
         "r": "From the base angle, the adjacent side is $6$ and the hypotenuse is $10$.",
         "m": "A1",
         "rules": [
          [
           "Cosine ratio",
           "$\\cos\\theta = \\dfrac{\\text{adjacent}}{\\text{hypotenuse}}$",
           "adjacent $6$, hypotenuse $10$"
          ],
          [
           "Inverse trigonometric ratio",
           "if $\\sin\\theta = k$, then $\\theta = \\sin^{-1}k$, and the same for $\\cos$ and $\\tan$",
           ""
          ]
         ],
         "y": "Enlarging a right triangle stretches the adjacent side and the hypotenuse by the same factor, so their quotient does not change.\nThe inverse runs the ratio backwards: it takes the ratio of the sides and gives the acute angle that has it."
        },
        {
         "k": "The sides $6$, $8$, $10$ are a $3$, $4$, $5$ triangle doubled, and $\\sin 53.1^\\circ \\approx 0.80 = \\dfrac{8}{10}$."
        }
       ],
       "ans": "$8$ cm, $48$ cm$^2$, $53.1^\\circ$"
      }
     ],
     "marks": 4
    },
    {
     "id": "r10-p8-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Two heights",
     "stem": "From a point on level ground $50$ m from a building, the angle of elevation of the roof is $40^\\circ$, and of the top of a flagpole on the roof is $46^\\circ$.\n\n[[geo auto 270 260 | poly 0,0 50,0 50,41.955 | seg 0,0 50,51.777 | bold 50,41.955 50,51.777 | rt 50,0 0,0 50,40 | side 50,0 0,0 50 m | ang 0,0 50,0 50,41.955 40° | tag 50,46.626 e flagpole | tag 50,21 e building]]",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "Find the height of the flagpole.",
       "sol": [
        {
         "p": "The flagpole is not a side of a right triangle. Find how high its top and its foot are, using the same $50$ m, then subtract."
        },
        {
         "f": "[[geo auto 260 250 | poly 0,0 50,0 50,41.955 | seg 0,0 50,51.777 | bold 50,41.955 50,51.777 | rt 50,0 0,0 50,40 | ang 0,0 50,0 50,41.955 40° | side 50,0 0,0 50 m]]",
         "c": "Two right triangles share the $50$ m base. The angle to the top of the flagpole is $46^\\circ$."
        },
        {
         "w": "Roof height $50\\tan 40^\\circ = 41.95$ m",
         "r": "In the triangle up to the roof, the height faces $40^\\circ$.",
         "m": "M1",
         "rules": [
          [
           "Tangent ratio",
           "$\\tan\\theta = \\dfrac{\\text{opposite}}{\\text{adjacent}}$",
           "opposite is the roof height, adjacent $50$"
          ]
         ],
         "y": "Tangent measures the steepness of a line at angle $\\theta$: rise over run. Every right triangle with that angle has the same steepness."
        },
        {
         "w": "Top height $50\\tan 46^\\circ = 51.78$ m",
         "r": "In the triangle up to the top of the flagpole, use $46^\\circ$.",
         "m": "M1",
         "rules": [
          [
           "Tangent ratio",
           "$\\tan\\theta = \\dfrac{\\text{opposite}}{\\text{adjacent}}$",
           "opposite is the top height, adjacent $50$"
          ]
         ],
         "y": "Tangent measures the steepness of a line at angle $\\theta$: rise over run. Every right triangle with that angle has the same steepness."
        },
        {
         "w": "$51.777 - 41.955$",
         "r": "Subtract the two heights, keeping extra decimals.",
         "m": "A1"
        },
        {
         "w": "$9.82$ m",
         "r": "The flagpole is the difference, rounded at the end.",
         "m": "A1"
        },
        {
         "k": "The angles differ by only $6^\\circ$, so the flagpole should be much shorter than the building: $9.82$ against $41.95$."
        }
       ],
       "ans": "$9.82$ m"
      }
     ],
     "marks": 4
    },
    {
     "id": "r10-p8-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Two observers",
     "stem": "The top of a hill is seen at an elevation of $31^\\circ$ from point $P$, and at $47^\\circ$ from point $Q$, $200$ m closer to the foot of the hill on level ground.\n\n[[geo auto 330 210 | seg 0,0 454.868,0 | seg 0,0 454.868,273.312 | seg 200,0 454.868,273.312 | bold 454.868,0 454.868,273.312 | rt 454.868,0 200,0 454.868,273.312 | ang 0,0 200,0 454.868,273.312 31° | ang 200,0 454.868,0 454.868,273.312 47° | side 200,0 0,0 200 m | side 454.868,273.312 454.868,0 h | tag 0,0 w P | tag 200,0 s Q]]",
     "parts": [
      {
       "label": "a",
       "marks": 6,
       "text": "Find the height of the hill.",
       "sol": [
        {
         "p": "Neither triangle can be solved alone, but both share the height. Write it from each point and set the two equal."
        },
        {
         "f": "[[geo auto 330 210 | seg 0,0 454.868,0 | seg 0,0 454.868,273.312 | seg 200,0 454.868,273.312 | bold 454.868,0 454.868,273.312 | rt 454.868,0 200,0 454.868,273.312 | ang 0,0 200,0 454.868,273.312 31° | ang 200,0 454.868,0 454.868,273.312 47° | side 200,0 0,0 200 m | side 454.868,273.312 454.868,0 h | side 454.868,0 200,0 x | tag 0,0 w P | tag 200,0 s Q]]",
         "c": "Call the distance from Q to the foot of the hill x."
        },
        {
         "w": "Let $h$ be the height and $x$ the distance from $Q$ to the foot of the hill",
         "r": "Name the two unknown lengths.",
         "m": "M1"
        },
        {
         "w": "$h = x\\tan 47^\\circ$ and $h = (x + 200)\\tan 31^\\circ$",
         "r": "Write the height from $Q$, then from $P$.",
         "m": "M1A1",
         "rules": [
          [
           "Tangent ratio",
           "$\\tan\\theta = \\dfrac{\\text{opposite}}{\\text{adjacent}}$",
           "opposite $h$, adjacent $x$ from $Q$ and $x + 200$ from $P$"
          ]
         ],
         "y": "Tangent measures the steepness of a line at angle $\\theta$: rise over run. Every right triangle with that angle has the same steepness."
        },
        {
         "w": "$x\\tan 47^\\circ - x\\tan 31^\\circ = 200\\tan 31^\\circ$",
         "r": "Set the two heights equal, expand the bracket and collect the $x$ terms on one side.",
         "m": "",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "$a = \\tan 31^\\circ$, with $x + 200$ in the bracket"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "w": "$x = \\dfrac{200\\tan 31^\\circ}{\\tan 47^\\circ - \\tan 31^\\circ} = 255$ m",
         "r": "Take out $x$ and divide.",
         "m": "M1A1"
        },
        {
         "w": "$h = 254.9\\tan 47^\\circ = 273$ m",
         "r": "Put $x$ back into the shorter equation.",
         "m": "A1"
        },
        {
         "k": "The other equation gives the same height: $(254.9 + 200)\\tan 31^\\circ \\approx 273$."
        }
       ],
       "ans": "$273$ m"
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
   "id": "r10-a-s-m1",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "A right triangle has a hypotenuse of $10$ cm and one leg of $4$ cm. What is the other leg?\n\n[[geo auto | poly 0,0 9.165,0 9.165,4 | rt 9.165,0 0,0 9.165,4 | side 9.165,0 0,0 x | side 9.165,4 9.165,0 4 cm | side 0,0 9.165,4 10 cm]]",
   "opts": [
    {
     "t": "$84$ cm",
     "fb": "Take the square root at the end.",
     "ok": false,
     "y": "Stopped at the square."
    },
    {
     "t": "$\\sqrt{84}$ cm",
     "fb": "$10^2 - 4^2 = 84$.",
     "ok": true
    },
    {
     "t": "$6$ cm",
     "fb": "The squares are subtracted, not the lengths.",
     "ok": false,
     "y": "Subtracted before squaring."
    },
    {
     "t": "$\\sqrt{116}$ cm",
     "fb": "This is longer than the hypotenuse.",
     "ok": false,
     "y": "Added the squares in place of subtracting."
    }
   ],
   "sol": [
    {
     "p": "The hypotenuse is known, so subtract the squares."
    },
    {
     "w": "$x^2 + 4^2 = 10^2$",
     "r": "The longest side stands alone.",
     "rules": [
      [
       "Pythagorean theorem",
       "$a^2 + b^2 = c^2$, where $c$ is the hypotenuse",
       "$c = 10$, one leg $4$"
      ]
     ],
     "y": "The squares built on the two legs have together the same area as the square on the hypotenuse: $9 + 16 = 25$."
    },
    {
     "w": "$x = \\sqrt{100 - 16} = \\sqrt{84}$",
     "r": "Subtract $16$ and take the root."
    },
    {
     "k": "$\\sqrt{84} \\approx 9.17$, which is shorter than $10$."
    }
   ],
   "marks": 1,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "r10-a-s-m2",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "What is the exact value of $\\cos 30^\\circ$?\n\n[[geo auto | poly 0,0 8.66,0 8.66,5 | rt 8.66,0 0,0 8.66,5 | ang 0,0 8.66,0 8.66,5 30° | ang 8.66,5 0,0 8.66,0 60°]]",
   "opts": [
    {
     "t": "$\\dfrac12$",
     "fb": "That is $\\sin 30^\\circ$.",
     "ok": false,
     "y": "Used the side facing $30^\\circ$ and not the side next to it."
    },
    {
     "t": "$\\dfrac{\\sqrt3}{2}$",
     "fb": "Adjacent $\\sqrt3$ over hypotenuse $2$.",
     "ok": true
    },
    {
     "t": "$\\dfrac{\\sqrt2}{2}$",
     "fb": "That belongs to $45^\\circ$.",
     "ok": false,
     "y": "$\\sqrt2$ comes from the isosceles right triangle."
    },
    {
     "t": "$\\sqrt3$",
     "fb": "A cosine cannot pass $1$.",
     "ok": false,
     "y": "$\\sqrt3$ is $\\tan 60^\\circ$. A cosine is at most $1$."
    }
   ],
   "sol": [
    {
     "p": "Put the pattern $1$, $\\sqrt3$, $2$ on the triangle, then read the side next to $30^\\circ$."
    },
    {
     "f": "[[geo auto 220 170 | poly 0,0 8.66,0 8.66,5 | rt 8.66,0 0,0 8.66,5 | side 8.66,0 0,0 √3 | side 8.66,5 8.66,0 1 | side 0,0 8.66,5 2 | ang 0,0 8.66,0 8.66,5 30° | ang 8.66,5 0,0 8.66,0 60°]]",
     "c": "The side next to $30^\\circ$ is the longer leg."
    },
    {
     "w": "$\\cos 30^\\circ = \\dfrac{\\sqrt3}{2}$",
     "r": "Divide the adjacent side by the hypotenuse.",
     "rules": [
      [
       "Cosine ratio",
       "$\\cos\\theta = \\dfrac{\\text{adjacent}}{\\text{hypotenuse}}$",
       "adjacent $\\sqrt3$, hypotenuse $2$"
      ]
     ],
     "y": "Enlarging a right triangle stretches the adjacent side and the hypotenuse by the same factor, so their quotient does not change."
    },
    {
     "k": "$\\dfrac{\\sqrt3}{2} \\approx 0.866$, close to $1$ as for a small angle."
    }
   ],
   "marks": 1,
   "pages": [
    2
   ],
   "calc": false
  },
  {
   "id": "r10-a-s-m3",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "In a right triangle with acute angles $P$ and $Q$, $\\cos P = 0.28$. Which value do you also know at once?",
   "opts": [
    {
     "t": "$\\sin Q = 0.28$",
     "fb": "The side next to $P$ is opposite $Q$.",
     "ok": true
    },
    {
     "t": "$\\tan Q = 0.28$",
     "fb": "The tangent does not use the hypotenuse.",
     "ok": false,
     "y": "Mixed up the ratios."
    },
    {
     "t": "$\\sin P = 0.28$",
     "fb": "The sine and cosine of $P$ use different legs.",
     "ok": false,
     "y": "Kept the same angle."
    },
    {
     "t": "$\\cos Q = 0.28$",
     "fb": "Then $P$ and $Q$ would be equal.",
     "ok": false,
     "y": "Changed the angle but not the ratio."
    }
   ],
   "sol": [
    {
     "p": "The leg next to $P$ has another name when you look from $Q$."
    },
    {
     "w": "$P + Q = 90^\\circ$",
     "r": "They are the two acute angles.",
     "rules": [
      [
       "Acute angles of a right triangle",
       "they add to $90^\\circ$",
       "$P$ and $Q$"
      ]
     ],
     "y": "The three angles add to $180^\\circ$, and the right angle takes $90^\\circ$ of it."
    },
    {
     "w": "$\\sin Q = \\cos P = 0.28$",
     "r": "Same leg, same hypotenuse.",
     "rules": [
      [
       "Complementary sine and cosine",
       "$\\sin(90^\\circ - \\theta) = \\cos\\theta$ and $\\cos(90^\\circ - \\theta) = \\sin\\theta$",
       "$\\theta = Q$"
      ]
     ],
     "y": "The side opposite one acute angle of a right triangle is the side adjacent to the other. So the sine of one angle and the cosine of the other are the same fraction."
    },
    {
     "k": "$P = \\cos^{-1}(0.28) = 73.7^\\circ$ and $Q = 16.3^\\circ$, and $\\sin 16.3^\\circ = 0.28$."
    }
   ],
   "marks": 1,
   "pages": [
    3
   ],
   "calc": false
  },
  {
   "id": "r10-a-s-m4",
   "type": "mcq",
   "kind": "First step",
   "stem": "A line makes an angle of $25^\\circ$ with the $x$-axis and goes up to the right. It crosses the $y$-axis at $3$. What is its equation?",
   "opts": [
    {
     "t": "$y = (\\sin 25^\\circ)x + 3$",
     "fb": "Slope is rise over run, not rise over length.",
     "ok": false,
     "y": "Chose the wrong ratio."
    },
    {
     "t": "$y = (\\tan 25^\\circ)x + 3$",
     "fb": "The slope is the tangent of the angle.",
     "ok": true
    },
    {
     "t": "$y = (\\tan^{-1} 25)x + 3$",
     "fb": "The inverse tangent goes from a slope to an angle.",
     "ok": false,
     "y": "Used the inverse the wrong way."
    },
    {
     "t": "$y = 25x + 3$",
     "fb": "An angle in degrees is not a slope.",
     "ok": false,
     "y": "Used the angle as the slope."
    }
   ],
   "sol": [
    {
     "p": "You need a slope and an intercept. The intercept is given."
    },
    {
     "w": "$m = \\tan 25^\\circ$",
     "r": "Turn the angle into a slope.",
     "rules": [
      [
       "Slope and angle of a line",
       "$m = \\tan\\theta$, where $\\theta$ is the angle with the $x$-axis",
       "$\\theta = 25^\\circ$"
      ]
     ],
     "y": "Slope is rise over run. In the triangle under the line, that is opposite over adjacent."
    },
    {
     "w": "$y = (\\tan 25^\\circ)x + 3$",
     "r": "Put in the slope and the intercept.",
     "rules": [
      [
       "Slope-intercept form",
       "$y = mx + b$",
       "$b = 3$"
      ]
     ],
     "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
    },
    {
     "k": "$\\tan 25^\\circ = 0.466$, a slope less than $1$ for an angle less than $45^\\circ$."
    }
   ],
   "marks": 1,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "r10-a-s-m5",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "A leg next to a $25^\\circ$ angle is $7$. Which is the opposite leg?\n\n[[geo auto | poly 0,0 9,0 9,4.197 | rt 9,0 0,0 9,4.197 | side 9,0 0,0 7 | side 9,4.197 9,0 ? | ang 0,0 9,4.197 9,0 25°]]",
   "opts": [
    {
     "t": "$\\dfrac{7}{\\tan 25^\\circ}$",
     "fb": "That divides by tangent.",
     "ok": false,
     "y": "Divided by the tangent, which is how to find the adjacent leg from the opposite one."
    },
    {
     "t": "$7\\cos 25^\\circ$",
     "fb": "That gives an adjacent side from a hypotenuse.",
     "ok": false,
     "y": "Cosine links the hypotenuse to the adjacent leg, and there is no hypotenuse here."
    },
    {
     "t": "$7\\sin 25^\\circ$",
     "fb": "That needs the hypotenuse.",
     "ok": false,
     "y": "Sine needs the hypotenuse, and $7$ is a leg."
    },
    {
     "t": "$7\\tan 25^\\circ$",
     "fb": "Opposite $=$ adjacent $\\times \\tan$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "Both sides in play are legs, so the ratio is tangent."
    },
    {
     "f": "[[geo auto | poly 0,0 9,0 9,4.197 | rt 9,0 0,0 9,4.197 | side 9,0 0,0 7 | side 9,4.197 9,0 x | ang 0,0 9,4.197 9,0 25°]]",
     "c": "Let $x$ be the opposite leg."
    },
    {
     "w": "$\\tan 25^\\circ = \\dfrac{x}{7}$, so $x = 7\\tan 25^\\circ$",
     "r": "Write the ratio, then multiply both sides by $7$.",
     "rules": [
      [
       "Tangent ratio",
       "$\\tan\\theta = \\dfrac{\\text{opposite}}{\\text{adjacent}}$",
       "opposite $x$, adjacent $7$"
      ]
     ],
     "y": "Tangent measures the steepness of a line at angle $\\theta$: rise over run. Every right triangle with that angle has the same steepness."
    },
    {
     "k": "$25^\\circ$ is below $45^\\circ$, so the opposite leg is shorter than $7$. It is about $3.26$."
    }
   ],
   "marks": 1,
   "pages": [
    5,
    6
   ],
   "calc": true
  },
  {
   "id": "r10-a-s-m6",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "If $\\sin\\theta = 0.5$ and $\\theta$ is acute, then $\\theta =$",
   "opts": [
    {
     "t": "$30^\\circ$",
     "fb": "$\\sin^{-1}(0.5)$.",
     "ok": true
    },
    {
     "t": "$60^\\circ$",
     "fb": "That is $\\sin^{-1}(0.866)$.",
     "ok": false,
     "y": "$\\sin 60^\\circ$ is about $0.866$. It is $\\cos 60^\\circ$ that equals $0.5$."
    },
    {
     "t": "$45^\\circ$",
     "fb": "$\\sin 45^\\circ = 0.707$.",
     "ok": false,
     "y": "$\\sin 45^\\circ$ is about $0.707$, which is too big."
    },
    {
     "t": "$50^\\circ$",
     "fb": "The ratio is not the angle.",
     "ok": false,
     "y": "Read the ratio as a share of $100$. The sine does not grow in step with the angle."
    }
   ],
   "sol": [
    {
     "p": "The ratio is known and the angle is wanted, so undo the sine."
    },
    {
     "w": "$\\theta = \\sin^{-1}(0.5) = 30^\\circ$",
     "r": "Use the inverse sine.",
     "rules": [
      [
       "Inverse trigonometric ratio",
       "if $\\sin\\theta = k$, then $\\theta = \\sin^{-1}k$, and the same for $\\cos$ and $\\tan$",
       "the ratio is $\\sin\\theta = 0.5$"
      ]
     ],
     "y": "The inverse runs the ratio backwards: it takes the ratio of the sides and gives the acute angle that has it."
    },
    {
     "f": "[[geo auto 220 170 | poly 0,0 8.66,0 8.66,5 | rt 8.66,0 0,0 8.66,5 | side 8.66,5 8.66,0 1 | side 0,0 8.66,5 2 | ang 0,0 8.66,0 8.66,5 30°]]",
     "c": "The opposite side is half of the hypotenuse."
    },
    {
     "k": "Going forwards, $\\sin 30^\\circ = \\dfrac12$."
    }
   ],
   "marks": 1,
   "pages": [
    5,
    6
   ],
   "calc": true
  },
  {
   "id": "r10-a-s-m7",
   "type": "mcq",
   "kind": "First step",
   "stem": "An angle of elevation is $40^\\circ$ from $20$ m away. The height is\n\n[[geo auto | poly 0,0 20,0 20,16.782 | rt 20,0 0,0 20,16.782 | side 20,0 0,0 20 m | side 20,16.782 20,0 h | ang 0,0 20,16.782 20,0 40°]]",
   "opts": [
    {
     "t": "$20\\tan 40^\\circ$",
     "fb": "Height over distance.",
     "ok": true
    },
    {
     "t": "$20\\cos 40^\\circ$",
     "fb": "This is not the height.",
     "ok": false,
     "y": "Cosine gives a side next to the angle, not the height facing it."
    },
    {
     "t": "$20\\sin 40^\\circ$",
     "fb": "The distance is not the hypotenuse.",
     "ok": false,
     "y": "Sine needs the hypotenuse, and the $20$ m is along the ground."
    },
    {
     "t": "$\\dfrac{20}{\\tan 40^\\circ}$",
     "fb": "The ratio is inverted.",
     "ok": false,
     "y": "Divided. The height is on top of the ratio, so multiply."
    }
   ],
   "sol": [
    {
     "p": "The $20$ m is next to the angle and the height faces it, so use tangent."
    },
    {
     "w": "$\\tan 40^\\circ = \\dfrac{h}{20}$, so $h = 20\\tan 40^\\circ$",
     "r": "Write the ratio, then multiply both sides by $20$.",
     "rules": [
      [
       "Tangent ratio",
       "$\\tan\\theta = \\dfrac{\\text{opposite}}{\\text{adjacent}}$",
       "opposite $h$, adjacent $20$"
      ]
     ],
     "y": "Tangent measures the steepness of a line at angle $\\theta$: rise over run. Every right triangle with that angle has the same steepness."
    },
    {
     "k": "Below $45^\\circ$ the height is less than the distance: $20\\tan 40^\\circ \\approx 16.8$."
    }
   ],
   "marks": 1,
   "pages": [
    7
   ],
   "calc": true
  },
  {
   "id": "r10-a-s-m8",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "In an isosceles triangle with legs $9$ and vertex angle $50^\\circ$, the half base is\n\n[[geo auto | poly -3.804,0 3.804,0 0,8.157 | side 0,8.157 3.804,0 9 | side -3.804,0 0,8.157 9 | ang 0,8.157 3.804,0 -3.804,0 50°]]",
   "opts": [
    {
     "t": "$9\\sin 25^\\circ$",
     "fb": "The altitude halves the angle.",
     "ok": true
    },
    {
     "t": "$9\\sin 50^\\circ$",
     "fb": "The angle must be halved.",
     "ok": false,
     "y": "Used the whole $50^\\circ$. The altitude cuts it into two angles of $25^\\circ$."
    },
    {
     "t": "$9\\cos 25^\\circ$",
     "fb": "That gives the height.",
     "ok": false,
     "y": "That is the height, the leg that touches the $25^\\circ$ angle."
    },
    {
     "t": "$18\\sin 25^\\circ$",
     "fb": "That is the full base.",
     "ok": false,
     "y": "That is the whole base, twice what was asked."
    }
   ],
   "sol": [
    {
     "p": "The ratios need a right angle, so draw the altitude. It halves both the $50^\\circ$ and the base."
    },
    {
     "f": "[[geo auto | poly -3.804,0 3.804,0 0,8.157 | side 0,8.157 3.804,0 9 | side -3.804,0 0,8.157 9 | dash 0,0 0,8.157 | rt 0,0 0,8 3,0 | ang 0,8.157 0,0 3.804,0 25° | side 3.804,0 0,0 x]]",
     "c": "Let $x$ be half of the base."
    },
    {
     "w": "$\\sin 25^\\circ = \\dfrac{x}{9}$, so $x = 9\\sin 25^\\circ$",
     "r": "In one half, $x$ faces $25^\\circ$ and $9$ is the hypotenuse.",
     "rules": [
      [
       "Isosceles triangle altitude",
       "the altitude to the base bisects the base and the top angle",
       ""
      ],
      [
       "Sine ratio",
       "$\\sin\\theta = \\dfrac{\\text{opposite}}{\\text{hypotenuse}}$",
       "opposite $x$, hypotenuse $9$"
      ]
     ],
     "y": "The altitude makes two right triangles with equal hypotenuses and a shared leg, so the two halves are congruent.\nRight triangles with the same acute angle are similar, so this ratio of sides is the same in all of them, whatever their size."
    },
    {
     "k": "The whole base is then about $7.6$, shorter than the equal sides, as expected for a top angle under $60^\\circ$."
    }
   ],
   "marks": 1,
   "pages": [
    8
   ],
   "calc": true
  },
  {
   "id": "r10-a-s-f1",
   "type": "frq",
   "level": "On-level",
   "title": "A shortcut through a field",
   "stem": "Nok walks $90$ m along one side of a rectangular field and then $56$ m along the next side. Pim walks straight across the field to the same corner.\n\n[[geo auto | poly 0,0 90,0 90,56 0,56 | dash 0,0 90,56 | side 90,0 0,0 90 m | side 90,56 90,0 56 m]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "How far does Pim walk?",
     "sol": [
      {
       "p": "The two sides of the field and the diagonal make a right triangle."
      },
      {
       "w": "$\\sqrt{90^2 + 56^2}$",
       "r": "The diagonal is the hypotenuse.",
       "m": "M1",
       "rules": [
        [
         "Pythagorean theorem",
         "$a^2 + b^2 = c^2$, where $c$ is the hypotenuse",
         "legs $90$ and $56$"
        ]
       ],
       "y": "The squares built on the two legs have together the same area as the square on the hypotenuse: $9 + 16 = 25$."
      },
      {
       "w": "$\\sqrt{11236} = 106$ m",
       "r": "Take the square root.",
       "m": "A1"
      },
      {
       "k": "$106$ is longer than $90$ and shorter than $90 + 56 = 146$."
      }
     ],
     "ans": "$106$ m"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "How much shorter is Pim's walk?",
     "sol": [
      {
       "p": "Compare the two paths."
      },
      {
       "w": "$(90 + 56) - 106 = 40$ m",
       "r": "Nok walks $146$ m.",
       "m": "A1"
      },
      {
       "k": "$106 + 40 = 146$."
      }
     ],
     "ans": "$40$ m"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "A triangular flower bed has sides $20$ m, $48$ m and $53$ m. Does it have a right angle? Give a reason.",
     "sol": [
      {
       "p": "Test the longest side against the other two."
      },
      {
       "w": "$20^2 + 48^2 = 2704$ and $53^2 = 2809$",
       "r": "Square all three sides.",
       "m": "M1",
       "rules": [
        [
         "Pythagorean converse",
         "if $a^2 + b^2 = c^2$ for the longest side $c$, the triangle has a right angle",
         "$c = 53$"
        ]
       ],
       "y": "Only a right angle makes the squares balance. A wider angle makes $c^2$ too big and a sharper one too small."
      },
      {
       "w": "The two values are different, so there is no right angle",
       "r": "Compare.",
       "m": "A1"
      },
      {
       "k": "A right triangle with legs $20$ and $48$ has a hypotenuse of $\\sqrt{2704} = 52$, not $53$."
      }
     ],
     "ans": "No, because $2704 \\neq 2809$"
    }
   ],
   "marks": 5,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "r10-a-s-f2",
   "type": "frq",
   "level": "On-level",
   "title": "A parallelogram",
   "stem": "A parallelogram has sides $12$ and $8$, with an angle of $60^\\circ$ between them.\n\n[[geo auto | poly 0,0 12,0 16,6.93 4,6.93 | side 12,0 0,0 12 | side 0,0 4,6.93 8 | ang 0,0 12,0 4,6.93 60°]]",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find its height and its area in exact form.",
     "sol": [
      {
       "p": "Drop a height from a top corner to make a $30$-$60$-$90$ triangle with hypotenuse $8$."
      },
      {
       "f": "[[geo auto | poly 0,0 12,0 16,6.93 4,6.93 | dash 4,6.93 4,0 | rt 4,0 4,6.93 12,0 | side 4,0 0,0 4 | side 4,0 4,6.93 ? | side 0,0 4,6.93 8 | ang 0,0 12,0 4,6.93 60°]]",
       "c": "The height, a base part of $4$ and the side of $8$ make a $30$-$60$-$90$ triangle."
      },
      {
       "w": "Base of that triangle $4$, height $4\\sqrt3$",
       "r": "Halve $8$, then multiply by $\\sqrt3$.",
       "m": "M1A1",
       "rules": [
        [
         "30-60-90 triangle",
         "the sides facing $30^\\circ$, $60^\\circ$ and $90^\\circ$ are $k$, $k\\sqrt{3}$ and $2k$",
         "$2k = 8$"
        ]
       ],
       "y": "It is half of an equilateral triangle of side $2k$, and the Pythagorean theorem gives its height, $k\\sqrt{3}$."
      },
      {
       "w": "Area $= 12 \\times 4\\sqrt3 = 48\\sqrt3$",
       "r": "Multiply base by height.",
       "m": "A1"
      },
      {
       "k": "$4^2 + (4\\sqrt3)^2 = 64 = 8^2$."
      }
     ],
     "ans": "$4\\sqrt3$ and $48\\sqrt3$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the length of the shorter diagonal in exact form.",
     "sol": [
      {
       "p": "The shorter diagonal joins the $12$ side's far end to the top corner above the near end. Its triangle uses the same height."
      },
      {
       "f": "[[geo auto | poly 0,0 12,0 16,6.93 4,6.93 | bold 12,0 4,6.93 | dash 4,6.93 4,0 | rt 4,0 4,6.93 12,0 | side 12,0 4,0 8 | side 4,0 4,6.93 4√3]]",
       "c": ""
      },
      {
       "w": "Horizontal part $12 - 4 = 8$",
       "r": "Take the $4$ from the base.",
       "m": "M1"
      },
      {
       "w": "$\\sqrt{8^2 + (4\\sqrt3)^2} = \\sqrt{112} = 4\\sqrt7$",
       "r": "Use the Pythagorean theorem.",
       "m": "A1",
       "rules": [
        [
         "Pythagorean theorem",
         "$a^2 + b^2 = c^2$, where $c$ is the hypotenuse",
         "the legs are $8$ and $4\\sqrt3$"
        ]
       ],
       "y": "The squares built on the two legs have together the same area as the square on the hypotenuse: $9 + 16 = 25$."
      },
      {
       "k": "$4\\sqrt7 \\approx 10.6$, between the sides $8$ and $12$."
      }
     ],
     "ans": "$4\\sqrt7$"
    }
   ],
   "marks": 5,
   "pages": [
    2
   ],
   "calc": false
  },
  {
   "id": "r10-a-s-f3",
   "type": "frq",
   "level": "On-level",
   "title": "One ratio gives the others",
   "stem": "In a right triangle, $\\theta$ is an acute angle with $\\tan\\theta = \\dfrac{20}{21}$.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find $\\sin\\theta$ and $\\cos\\theta$ as fractions.",
     "sol": [
      {
       "p": "Draw a triangle with opposite side $20$ and adjacent side $21$. The third side gives the other ratios."
      },
      {
       "f": "[[geo auto | poly 0,0 21,0 21,20 | rt 21,0 0,0 21,20 | side 21,0 0,0 21 | side 21,20 21,0 20 | side 0,0 21,20 29 | ang 0,0 21,0 21,20 θ]]",
       "c": "Tangent gives the two legs."
      },
      {
       "w": "$\\sqrt{20^2 + 21^2} = \\sqrt{841} = 29$",
       "r": "Find the hypotenuse.",
       "m": "M1",
       "rules": [
        [
         "Pythagorean theorem",
         "$a^2 + b^2 = c^2$, where $c$ is the hypotenuse",
         "legs $20$ and $21$"
        ]
       ],
       "y": "The squares built on the two legs have together the same area as the square on the hypotenuse: $9 + 16 = 25$."
      },
      {
       "w": "$\\sin\\theta = \\dfrac{20}{29}$",
       "r": "Opposite over hypotenuse.",
       "m": "A1",
       "rules": [
        [
         "Sine ratio",
         "$\\sin\\theta = \\dfrac{\\text{opposite}}{\\text{hypotenuse}}$",
         "opposite $20$, hypotenuse $29$"
        ]
       ],
       "y": "Right triangles with the same acute angle are similar, so this ratio of sides is the same in all of them, whatever their size."
      },
      {
       "w": "$\\cos\\theta = \\dfrac{21}{29}$",
       "r": "Adjacent over hypotenuse.",
       "m": "A1",
       "rules": [
        [
         "Cosine ratio",
         "$\\cos\\theta = \\dfrac{\\text{adjacent}}{\\text{hypotenuse}}$",
         "adjacent $21$, hypotenuse $29$"
        ]
       ],
       "y": "Enlarging a right triangle stretches the adjacent side and the hypotenuse by the same factor, so their quotient does not change."
      },
      {
       "k": "Dividing gives back the tangent: $\\dfrac{20}{29} \\div \\dfrac{21}{29} = \\dfrac{20}{21}$."
      }
     ],
     "ans": "$\\sin\\theta = \\dfrac{20}{29}$, $\\cos\\theta = \\dfrac{21}{29}$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Without a calculator, write $\\cos(90^\\circ - \\theta)$ and $\\tan(90^\\circ - \\theta)$.",
     "sol": [
      {
       "p": "$90^\\circ - \\theta$ is the other acute angle. For it, the two legs change places."
      },
      {
       "w": "$\\cos(90^\\circ - \\theta) = \\sin\\theta = \\dfrac{20}{29}$",
       "r": "The leg $20$ is next to the other angle.",
       "m": "A1",
       "rules": [
        [
         "Complementary sine and cosine",
         "$\\sin(90^\\circ - \\theta) = \\cos\\theta$ and $\\cos(90^\\circ - \\theta) = \\sin\\theta$",
         "$\\sin\\theta = \\dfrac{20}{29}$"
        ]
       ],
       "y": "The side opposite one acute angle of a right triangle is the side adjacent to the other. So the sine of one angle and the cosine of the other are the same fraction."
      },
      {
       "w": "$\\tan(90^\\circ - \\theta) = \\dfrac{21}{20}$",
       "r": "Now $21$ is opposite and $20$ is adjacent.",
       "m": "A1",
       "rules": [
        [
         "Tangent ratio",
         "$\\tan\\theta = \\dfrac{\\text{opposite}}{\\text{adjacent}}$",
         "opposite $21$, adjacent $20$"
        ]
       ],
       "y": "Tangent measures the steepness of a line at angle $\\theta$: rise over run. Every right triangle with that angle has the same steepness."
      },
      {
       "k": "$\\theta = 43.6^\\circ$ and the other angle is $46.4^\\circ$, a little more than $45^\\circ$, so its tangent is a little more than $1$."
      }
     ],
     "ans": "$\\dfrac{20}{29}$ and $\\dfrac{21}{20}$"
    }
   ],
   "marks": 5,
   "pages": [
    3
   ],
   "calc": false
  },
  {
   "id": "r10-a-s-f4",
   "type": "frq",
   "level": "On-level",
   "title": "A ramp on a graph",
   "stem": "The straight line $y = \\dfrac{1}{4}x + 1$ shows the side view of a ramp. $x$ and $y$ are in meters.\n\n[[plot -1 9 -1 5 | grid | line 0.25,1 | xl x | yl y]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the angle between the ramp and the horizontal.",
     "sol": [
      {
       "p": "Read the slope from the equation. It is the tangent of the angle."
      },
      {
       "w": "$\\tan\\theta = \\dfrac14$",
       "r": "The number in front of $x$.",
       "m": "M1",
       "rules": [
        [
         "Slope and angle of a line",
         "$m = \\tan\\theta$, where $\\theta$ is the angle with the $x$-axis",
         "$m = \\dfrac14$"
        ]
       ],
       "y": "Slope is rise over run. In the triangle under the line, that is opposite over adjacent."
      },
      {
       "w": "$\\theta = 14.0^\\circ$",
       "r": "Take the inverse tangent.",
       "m": "A1",
       "rules": [
        [
         "Inverse trigonometric ratio",
         "if $\\sin\\theta = k$, then $\\theta = \\sin^{-1}k$, and the same for $\\cos$ and $\\tan$",
         "$k = 0.25$"
        ]
       ],
       "y": "The inverse runs the ratio backwards: it takes the ratio of the sides and gives the acute angle that has it."
      },
      {
       "k": "$\\tan 14^\\circ = 0.249$, almost exactly $\\dfrac14$."
      }
     ],
     "ans": "$14.0^\\circ$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Another ramp starts at the same point and makes an angle of $10^\\circ$ with the horizontal. Write its equation.",
     "sol": [
      {
       "p": "The new slope is the tangent of $10^\\circ$. The start is still at height $1$."
      },
      {
       "w": "$m = \\tan 10^\\circ = 0.176$",
       "r": "Use degree mode.",
       "m": "M1",
       "rules": [
        [
         "Slope and angle of a line",
         "$m = \\tan\\theta$, where $\\theta$ is the angle with the $x$-axis",
         "$\\theta = 10^\\circ$"
        ]
       ],
       "y": "Slope is rise over run. In the triangle under the line, that is opposite over adjacent."
      },
      {
       "w": "$y = 0.176x + 1$",
       "r": "Keep the intercept.",
       "m": "A1",
       "rules": [
        [
         "Slope-intercept form",
         "$y = mx + b$",
         "$m = 0.176$, $b = 1$"
        ]
       ],
       "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
      },
      {
       "k": "A smaller angle gives a smaller slope, and $0.176 < 0.25$."
      }
     ],
     "ans": "$y = 0.176x + 1$"
    },
    {
     "label": "c",
     "marks": 1,
     "text": "How high is the new ramp when $x = 8$?",
     "sol": [
      {
       "p": "Put $x = 8$ in the new equation."
      },
      {
       "w": "$y = 0.176 \\times 8 + 1 = 2.41$ m",
       "r": "Multiply first, then add $1$.",
       "m": "A1",
       "rules": [
        [
         "Evaluating an expression",
         "replace each variable with its value, then follow the order of operations",
         "$x = 8$"
        ]
       ],
       "y": "The expression is a set of instructions, and the values say what to apply them to."
      },
      {
       "k": "The first ramp is at $\\dfrac14 \\times 8 + 1 = 3$ m there, and the new one is lower."
      }
     ],
     "ans": "$2.41$ m"
    }
   ],
   "marks": 5,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "r10-a-s-f5",
   "type": "frq",
   "level": "On-level",
   "title": "Solve with one angle",
   "stem": "A right triangle has an angle of $34^\\circ$ and hypotenuse $16$.\n\n[[geo auto | poly 0,0 13.265,0 13.265,8.947 | rt 13.265,0 0,0 13.265,8.947 | side 0,0 13.265,8.947 16 | ang 0,0 13.265,8.947 13.265,0 34°]]",
   "parts": [
    {
     "label": "a",
     "marks": 4,
     "text": "Find both legs.",
     "sol": [
      {
       "p": "With the hypotenuse known, sine gives the leg facing the angle and cosine the leg touching it."
      },
      {
       "f": "[[geo auto | poly 0,0 13.265,0 13.265,8.947 | rt 13.265,0 0,0 13.265,8.947 | side 0,0 13.265,8.947 16 | side 13.265,8.947 13.265,0 a | side 13.265,0 0,0 b | ang 0,0 13.265,8.947 13.265,0 34°]]",
       "c": "Let $a$ be the leg facing $34^\\circ$ and $b$ the leg next to it."
      },
      {
       "w": "$a = 16\\sin 34^\\circ = 8.95$",
       "r": "Find the opposite leg.",
       "m": "M1A1",
       "rules": [
        [
         "Sine ratio",
         "$\\sin\\theta = \\dfrac{\\text{opposite}}{\\text{hypotenuse}}$",
         "opposite $a$, hypotenuse $16$"
        ]
       ],
       "y": "Right triangles with the same acute angle are similar, so this ratio of sides is the same in all of them, whatever their size."
      },
      {
       "w": "$b = 16\\cos 34^\\circ = 13.3$",
       "r": "Find the adjacent leg.",
       "m": "M1A1",
       "rules": [
        [
         "Cosine ratio",
         "$\\cos\\theta = \\dfrac{\\text{adjacent}}{\\text{hypotenuse}}$",
         "adjacent $b$, hypotenuse $16$"
        ]
       ],
       "y": "Enlarging a right triangle stretches the adjacent side and the hypotenuse by the same factor, so their quotient does not change."
      },
      {
       "k": "The legs fit the hypotenuse: $8.95^2 + 13.26^2$ is about $256 = 16^2$."
      }
     ],
     "ans": "$8.95$ and $13.3$"
    }
   ],
   "marks": 4,
   "pages": [
    5
   ],
   "calc": true
  },
  {
   "id": "r10-a-s-f6",
   "type": "frq",
   "level": "On-level",
   "title": "Find angles",
   "stem": "A right triangle has legs $5$ and $12$.\n\n[[geo auto | poly 0,0 12,0 12,5 | rt 12,0 0,0 12,5 | side 12,0 0,0 12 | side 12,5 12,0 5]]",
   "parts": [
    {
     "label": "a",
     "marks": 4,
     "text": "Find the hypotenuse and the smallest angle.",
     "sol": [
      {
       "p": "Two legs give the third side. The smallest angle is the one facing the shortest side."
      },
      {
       "f": "[[geo auto | poly 0,0 12,0 12,5 | rt 12,0 0,0 12,5 | side 12,0 0,0 12 | side 12,5 12,0 5 | ang 0,0 12,5 12,0 θ]]",
       "c": "Let $\\theta$ be the angle facing the side $5$."
      },
      {
       "w": "$\\sqrt{25 + 144} = 13$",
       "r": "Find the hypotenuse.",
       "m": "M1A1",
       "rules": [
        [
         "Pythagorean theorem",
         "$a^2 + b^2 = c^2$, where $c$ is the hypotenuse",
         "the legs are $5$ and $12$"
        ]
       ],
       "y": "The squares built on the two legs have together the same area as the square on the hypotenuse: $9 + 16 = 25$."
      },
      {
       "w": "$\\theta = \\tan^{-1}\\left(\\dfrac{5}{12}\\right) = 22.6^\\circ$",
       "r": "Use the two legs to find the angle.",
       "m": "M1A1",
       "rules": [
        [
         "Tangent ratio",
         "$\\tan\\theta = \\dfrac{\\text{opposite}}{\\text{adjacent}}$",
         "opposite $5$, adjacent $12$"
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
       "k": "The other acute angle is $90^\\circ - 22.6^\\circ = 67.4^\\circ$, which is bigger, so $22.6^\\circ$ is the smallest."
      }
     ],
     "ans": "$13$ and $22.6^\\circ$"
    }
   ],
   "marks": 4,
   "pages": [
    6
   ],
   "calc": true
  },
  {
   "id": "r10-a-s-f7",
   "type": "frq",
   "level": "On-level",
   "title": "Looking up",
   "stem": "A student stands on level ground, $35$ m from a building. The student's eyes are $1.6$ m above the ground. The angle of elevation of the top of the building is $38^\\circ$.\n\n[[geo auto 240 200 | seg 0,0 35,27.345 | dash 0,0 35,0 | seg 35,-6 35,27.345 | seg 0,-6 35,-6 | seg 0,-6 0,0 | side 35,-6 0,-6 35 m | side 0,0 0,-6 1.6 m | ang 0,0 35,0 35,27.345 38°]]",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find the height of the building.",
     "sol": [
      {
       "p": "The angle starts at the eyes, not at the ground. So the right triangle gives only the part above eye level."
      },
      {
       "w": "$\\tan 38^\\circ = \\dfrac{h}{35}$",
       "r": "Let $h$ be the height above eye level.",
       "m": "M1",
       "rules": [
        [
         "Tangent ratio",
         "$\\tan\\theta = \\dfrac{\\text{opposite}}{\\text{adjacent}}$",
         "$\\theta = 38^\\circ$, adjacent $35$"
        ]
       ],
       "y": "Tangent measures the steepness of a line at angle $\\theta$: rise over run. Every right triangle with that angle has the same steepness."
      },
      {
       "f": "[[geo auto 220 190 | poly 0,0 35,0 35,27.345 | rt 35,0 0,0 35,27.345 | side 35,0 0,0 35 | side 35,27.345 35,0 h | ang 0,0 35,0 35,27.345 38°]]",
       "c": ""
      },
      {
       "w": "$h = 35\\tan 38^\\circ = 27.34\\ldots$",
       "r": "Multiply both sides by $35$. Keep the unrounded value.",
       "m": "A1"
      },
      {
       "w": "$27.34\\ldots + 1.6 = 28.9$ m",
       "r": "Add the height of the eyes.",
       "m": "A1"
      },
      {
       "k": "At $45^\\circ$ the height above the eyes would be $35$ m, so $27$ m is reasonable for $38^\\circ$."
      }
     ],
     "ans": "$28.9$ m"
    }
   ],
   "marks": 3,
   "pages": [
    7
   ],
   "calc": true
  },
  {
   "id": "r10-a-s-f8",
   "type": "frq",
   "level": "On-level",
   "title": "A rhombus",
   "stem": "A rhombus has diagonals $16$ cm and $12$ cm.\n\n[[geo auto | poly 0,-6 8,0 0,6 -8,0 | dash -8,0 8,0 | dash 0,-6 0,6 | tag 4,0 s 16 cm | tag 0,-3 w 12 cm]]",
   "parts": [
    {
     "label": "a",
     "marks": 4,
     "text": "Find a side and an interior angle.",
     "sol": [
      {
       "p": "The diagonals cross at right angles and halve each other, so a quarter of the rhombus is a right triangle."
      },
      {
       "f": "[[geo auto | poly 0,0 8,0 8,6 | rt 8,0 0,0 8,6 | side 8,0 0,0 8 | side 8,6 8,0 6 | side 0,0 8,6 side]]",
       "c": "The diagonals bisect each other at right angles, so each half diagonal is a leg."
      },
      {
       "w": "$\\sqrt{8^2 + 6^2} = 10$ cm",
       "r": "The half diagonals $8$ and $6$ are the legs, and the side is the hypotenuse.",
       "m": "M1A1",
       "rules": [
        [
         "Rhombus diagonals",
         "the diagonals of a rhombus bisect each other at right angles",
         ""
        ],
        [
         "Pythagorean theorem",
         "$a^2 + b^2 = c^2$, where $c$ is the hypotenuse",
         "the legs are $8$ and $6$"
        ]
       ],
       "y": "All four sides are equal, so each diagonal is a line of symmetry of the rhombus.\nThe squares built on the two legs have together the same area as the square on the hypotenuse: $9 + 16 = 25$."
      },
      {
       "w": "$2\\tan^{-1}\\left(\\dfrac{6}{8}\\right) = 73.7^\\circ$",
       "r": "Find the angle in one triangle and double it, as the diagonal halves the corner.",
       "m": "M1A1",
       "rules": [
        [
         "Tangent ratio",
         "$\\tan\\theta = \\dfrac{\\text{opposite}}{\\text{adjacent}}$",
         "opposite $6$, adjacent $8$"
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
       "k": "The other corner is $2\\tan^{-1}\\left(\\dfrac86\\right) = 106.3^\\circ$, and $73.7 + 106.3 = 180$."
      }
     ],
     "ans": "$10$ cm, $73.7^\\circ$"
    }
   ],
   "marks": 4,
   "pages": [
    8
   ],
   "calc": true
  },
  {
   "id": "r10-a-s-f9",
   "type": "frq",
   "level": "Multistage",
   "title": "A ramp",
   "stem": "A ramp of length $6$ m rises to a door $0.9$ m above the ground.\n\n[[geo auto | poly 0,0 8,0 8,1.6 | rt 8,0 0,0 8,1.6 | side 8,1.6 8,0 0.9 m | side 0,0 8,1.6 6 m]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the angle of the ramp.",
     "sol": [
      {
       "p": "The ramp is the hypotenuse and the rise faces the angle, so use sine."
      },
      {
       "f": "[[geo auto | poly 0,0 8,0 8,1.6 | rt 8,0 0,0 8,1.6 | side 8,1.6 8,0 0.9 m | side 0,0 8,1.6 6 m | ang 0,0 8,1.6 8,0 θ]]",
       "c": "Let $\\theta$ be the angle of the ramp."
      },
      {
       "w": "$\\sin\\theta = \\dfrac{0.9}{6}$",
       "r": "Divide the rise by the length of the ramp.",
       "m": "M1",
       "rules": [
        [
         "Sine ratio",
         "$\\sin\\theta = \\dfrac{\\text{opposite}}{\\text{hypotenuse}}$",
         "opposite $0.9$, hypotenuse $6$"
        ]
       ],
       "y": "Right triangles with the same acute angle are similar, so this ratio of sides is the same in all of them, whatever their size."
      },
      {
       "w": "$\\theta = 8.63^\\circ$",
       "r": "Undo the sine.",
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
       "k": "Going forwards, $6\\sin 8.63^\\circ \\approx 0.90$ m, the rise."
      }
     ],
     "ans": "$8.63^\\circ$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the horizontal length.",
     "sol": [
      {
       "p": "Two sides of the right triangle are known and no angle is needed for the third."
      },
      {
       "f": "[[geo auto | poly 0,0 8,0 8,1.6 | rt 8,0 0,0 8,1.6 | side 8,0 0,0 ? | side 8,1.6 8,0 0.9 m | side 0,0 8,1.6 6 m | ang 0,0 8,1.6 8,0 8.63°]]",
       "c": "The ramp is the hypotenuse. Not to scale."
      },
      {
       "w": "$\\sqrt{6^2 - 0.9^2}$",
       "r": "Set up the missing leg.",
       "m": "M1",
       "rules": [
        [
         "Pythagorean theorem",
         "$a^2 + b^2 = c^2$, where $c$ is the hypotenuse",
         "$c = 6$ and one leg is $0.9$"
        ]
       ],
       "y": "The squares built on the two legs have together the same area as the square on the hypotenuse: $9 + 16 = 25$."
      },
      {
       "w": "$5.93$ m",
       "r": "Work out the square root.",
       "m": "A1"
      },
      {
       "k": "A leg is shorter than the hypotenuse, and $5.93 < 6$, only just, because the ramp is gentle."
      }
     ],
     "ans": "$5.93$ m"
    },
    {
     "label": "c",
     "marks": 3,
     "text": "A rule says the angle must be at most $5^\\circ$. Find the length needed.",
     "sol": [
      {
       "p": "The rise stays $0.9$ m and the angle is now $5^\\circ$. The ramp length is an unknown hypotenuse."
      },
      {
       "f": "[[geo auto | poly 0,0 10,0 10,1.5 | rt 10,0 0,0 10,1.5 | side 10,1.5 10,0 0.9 m | side 0,0 10,1.5 L | ang 0,0 10,1.5 10,0 5° | tag 5,0 s Not to scale]]",
       "c": "Let $L$ be the length of ramp needed."
      },
      {
       "w": "$\\sin 5^\\circ = \\dfrac{0.9}{L}$",
       "r": "Write the sine with the largest angle allowed.",
       "m": "M1",
       "rules": [
        [
         "Sine ratio",
         "$\\sin\\theta = \\dfrac{\\text{opposite}}{\\text{hypotenuse}}$",
         "opposite $0.9$, hypotenuse $L$"
        ]
       ],
       "y": "Right triangles with the same acute angle are similar, so this ratio of sides is the same in all of them, whatever their size."
      },
      {
       "w": "$L = \\dfrac{0.9}{\\sin 5^\\circ}$",
       "r": "Multiply both sides by $L$, then divide by $\\sin 5^\\circ$.",
       "m": "M1"
      },
      {
       "w": "$10.3$ m",
       "r": "Use the calculator in degree mode.",
       "m": "A1"
      },
      {
       "k": "A gentler ramp has to be longer than the $6$ m one, and $10.3 > 6$."
      }
     ],
     "ans": "$10.3$ m"
    }
   ],
   "marks": 7,
   "pages": [
    1,
    5,
    6
   ],
   "calc": true
  },
  {
   "id": "r10-a-s-f10",
   "type": "frq",
   "level": "Multistage",
   "title": "A trapezoid with exact sides",
   "stem": "In trapezoid $ABCD$, $AB$ is parallel to $DC$. $DC = 6$ cm, $AD = 8$ cm, angle $A = 60^\\circ$ and angle $B = 45^\\circ$.\n\n[[geo auto 320 180 | poly 0,0 16.93,0 10,6.93 4,6.93 | dash 4,6.93 4,0 | dash 10,6.93 10,0 | rt 4,0 0,0 4,6.93 | rt 10,0 16.93,0 10,6.93 | side 4,6.93 10,6.93 6 cm | side 0,0 4,6.93 8 cm | ang 0,0 16.93,0 4,6.93 60° | ang 16.93,0 10,6.93 0,0 45° | tag 0,0 w A | tag 16.93,0 e B | tag 10,6.93 ne C | tag 4,6.93 nw D]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Show that the height of the trapezoid is $4\\sqrt3$ cm.",
     "sol": [
      {
       "p": "The left triangle has a $60^\\circ$ angle and a hypotenuse of $8$. Use its exact sides."
      },
      {
       "w": "The sides are $4$, $4\\sqrt3$ and $8$",
       "r": "The hypotenuse is twice the shortest side.",
       "m": "M1",
       "rules": [
        [
         "30-60-90 triangle",
         "the sides facing $30^\\circ$, $60^\\circ$ and $90^\\circ$ are $k$, $k\\sqrt{3}$ and $2k$",
         "$2k = 8$, so $k = 4$"
        ]
       ],
       "y": "It is half of an equilateral triangle of side $2k$, and the Pythagorean theorem gives its height, $k\\sqrt{3}$."
      },
      {
       "w": "The height faces $60^\\circ$, so it is $4\\sqrt3$",
       "r": "The longer leg.",
       "m": "A1"
      },
      {
       "k": "$4^2 + (4\\sqrt3)^2 = 16 + 48 = 64 = 8^2$."
      }
     ],
     "ans": "$4\\sqrt3$ cm"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Find $AB$ in exact form.",
     "sol": [
      {
       "p": "$AB$ has three parts: under the left triangle, under $DC$ and under the right triangle."
      },
      {
       "w": "left part: $4$ cm",
       "r": "The shorter leg of the first triangle.",
       "m": "A1"
      },
      {
       "w": "right part: $4\\sqrt3$ cm",
       "r": "The angle is $45^\\circ$, so its two legs are equal.",
       "m": "M1",
       "rules": [
        [
         "45-45-90 triangle",
         "the legs are equal, and the hypotenuse is a leg $\\times \\sqrt{2}$",
         "leg $4\\sqrt3$"
        ]
       ],
       "y": "It is half of a square cut along its diagonal, and $1^2 + 1^2 = (\\sqrt{2})^2$."
      },
      {
       "w": "$AB = 4 + 6 + 4\\sqrt3 = 10 + 4\\sqrt3$",
       "r": "Add the three parts.",
       "m": "A1"
      },
      {
       "k": "As a decimal, $10 + 4\\sqrt3 = 16.9$ cm, longer than $DC = 6$ cm, as in the diagram."
      }
     ],
     "ans": "$10 + 4\\sqrt3$ cm"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Find $BC$ in simplest radical form.",
     "sol": [
      {
       "p": "$BC$ is the hypotenuse of the triangle with two equal legs."
      },
      {
       "w": "$BC = 4\\sqrt3 \\times \\sqrt2$",
       "r": "Multiply a leg by $\\sqrt2$.",
       "m": "M1",
       "rules": [
        [
         "45-45-90 triangle",
         "the legs are equal, and the hypotenuse is a leg $\\times \\sqrt{2}$",
         "leg $4\\sqrt3$"
        ]
       ],
       "y": "It is half of a square cut along its diagonal, and $1^2 + 1^2 = (\\sqrt{2})^2$."
      },
      {
       "w": "$BC = 4\\sqrt6$",
       "r": "Multiply the radicals.",
       "m": "A1"
      },
      {
       "k": "$BC^2 = 16 \\times 6 = 96$ and the two legs give $48 + 48 = 96$."
      }
     ],
     "ans": "$4\\sqrt6$ cm"
    },
    {
     "label": "d",
     "marks": 1,
     "text": "Write $\\sin A - \\cos(90^\\circ - A)$ without working out any ratio.",
     "sol": [
      {
       "p": "Look at the two ratios. Their angles add to $90^\\circ$."
      },
      {
       "w": "$\\sin A = \\cos(90^\\circ - A)$, so the difference is $0$",
       "r": "The two ratios are equal.",
       "m": "A1",
       "rules": [
        [
         "Complementary sine and cosine",
         "$\\sin(90^\\circ - \\theta) = \\cos\\theta$ and $\\cos(90^\\circ - \\theta) = \\sin\\theta$",
         "$\\theta = A$"
        ]
       ],
       "y": "The side opposite one acute angle of a right triangle is the side adjacent to the other. So the sine of one angle and the cosine of the other are the same fraction."
      },
      {
       "k": "$\\sin 60^\\circ$ and $\\cos 30^\\circ$ are both $\\dfrac{\\sqrt3}{2}$."
      }
     ],
     "ans": "$0$"
    }
   ],
   "marks": 8,
   "pages": [
    2,
    3,
    8
   ],
   "calc": true
  },
  {
   "id": "r10-a-s-f11",
   "type": "frq",
   "level": "Multistage",
   "title": "A hill path",
   "stem": "A straight path goes up a hill. On a map with a grid in meters, the foot of the path is at $F(0, 0)$ and the top is at $T(240, 70)$, where the second number is the height.\n\n[[geo auto 320 140 | poly 0,0 240,0 240,70 | rt 240,0 0,0 240,70 | tag 0,0 w F | tag 240,70 ne T | side 240,0 0,0 240 m | side 240,70 240,0 70 m]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the angle of elevation of $T$ from $F$.",
     "sol": [
      {
       "p": "The slope of the path is the tangent of the angle."
      },
      {
       "w": "$\\tan\\theta = \\dfrac{70}{240}$",
       "r": "Rise over run.",
       "m": "M1",
       "rules": [
        [
         "Slope and angle of a line",
         "$m = \\tan\\theta$, where $\\theta$ is the angle with the $x$-axis",
         "$m = \\dfrac{70}{240}$"
        ]
       ],
       "y": "Slope is rise over run. In the triangle under the line, that is opposite over adjacent."
      },
      {
       "w": "$\\theta = 16.3^\\circ$",
       "r": "Take the inverse tangent.",
       "m": "A1",
       "rules": [
        [
         "Inverse trigonometric ratio",
         "if $\\sin\\theta = k$, then $\\theta = \\sin^{-1}k$, and the same for $\\cos$ and $\\tan$",
         "$k = \\dfrac{7}{24}$"
        ]
       ],
       "y": "The inverse runs the ratio backwards: it takes the ratio of the sides and gives the acute angle that has it."
      },
      {
       "k": "The path is much longer across than up, so the angle is small."
      }
     ],
     "ans": "$16.3^\\circ$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the length of the path.",
     "sol": [
      {
       "p": "Both legs are exact, so do not use the rounded angle."
      },
      {
       "w": "$\\sqrt{240^2 + 70^2}$",
       "r": "The path is the hypotenuse.",
       "m": "M1",
       "rules": [
        [
         "Pythagorean theorem",
         "$a^2 + b^2 = c^2$, where $c$ is the hypotenuse",
         "legs $240$ and $70$"
        ]
       ],
       "y": "The squares built on the two legs have together the same area as the square on the hypotenuse: $9 + 16 = 25$."
      },
      {
       "w": "$250$ m",
       "r": "Take the square root of $62500$.",
       "m": "A1"
      },
      {
       "k": "With the angle, $\\dfrac{70}{\\sin 16.26^\\circ} = 250$."
      }
     ],
     "ans": "$250$ m"
    },
    {
     "label": "c",
     "marks": 3,
     "text": "From $T$, the angle of depression of a hut on the other side of the hill is $22^\\circ$. The hut is at the same height as $F$. How far is the hut from $F$, in a straight line?",
     "sol": [
      {
       "p": "The height of $70$ m belongs to a second right triangle. Find its base and add."
      },
      {
       "f": "[[geo auto 340 130 | poly 0,0 413.3,0 240,70 | dash 240,70 240,0 | dash 240,70 400,70 | rt 240,0 0,0 240,70 | ang 240,70 400,70 413.3,0 22° | side 413.3,0 240,0 b | tag 0,0 w F | tag 240,70 n T | tag 413.3,0 s hut]]",
       "c": "The angle of depression is measured from the horizontal."
      },
      {
       "w": "$\\tan 22^\\circ = \\dfrac{70}{b}$",
       "r": "Let $b$ be the base of the second triangle.",
       "m": "M1",
       "rules": [
        [
         "Tangent ratio",
         "$\\tan\\theta = \\dfrac{\\text{opposite}}{\\text{adjacent}}$",
         "opposite $70$, adjacent $b$"
        ]
       ],
       "y": "Tangent measures the steepness of a line at angle $\\theta$: rise over run. Every right triangle with that angle has the same steepness."
      },
      {
       "w": "$b = \\dfrac{70}{\\tan 22^\\circ} = 173.2\\ldots$ m",
       "r": "Swap $b$ and $\\tan 22^\\circ$.",
       "m": "A1"
      },
      {
       "w": "$240 + 173.2\\ldots = 413$ m",
       "r": "Add the two bases.",
       "m": "A1"
      },
      {
       "k": "The second side is steeper than the first, so its base is shorter: $173 < 240$."
      }
     ],
     "ans": "$413$ m"
    }
   ],
   "marks": 7,
   "pages": [
    4,
    6,
    7
   ],
   "calc": true
  }
 ],
 "setb": [
  {
   "id": "r10-b-s-m1",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "Which triangle has a right angle?",
   "opts": [
    {
     "t": "Sides $1.5$, $2$ and $2.5$",
     "fb": "$2.25 + 4 = 6.25 = 2.5^2$.",
     "ok": true
    },
    {
     "t": "Sides $5$, $6$ and $8$",
     "fb": "$25 + 36 = 61$, but $8^2 = 64$.",
     "ok": false,
     "y": "Accepted squares that are only close."
    },
    {
     "t": "Sides $4$, $5$ and $9$",
     "fb": "$4 + 5 = 9$, so this is not even a triangle.",
     "ok": false,
     "y": "Added the lengths, not the squares."
    },
    {
     "t": "Sides $10$, $10$ and $10$",
     "fb": "All the angles are $60^\\circ$.",
     "ok": false,
     "y": "Mixed up equal sides and a right angle."
    }
   ],
   "sol": [
    {
     "p": "Square the sides. Compare the largest square with the sum of the other two."
    },
    {
     "w": "$1.5^2 + 2^2 = 2.25 + 4 = 6.25$",
     "r": "Add the two smaller squares."
    },
    {
     "w": "$2.5^2 = 6.25$",
     "r": "The same value, so there is a right angle.",
     "rules": [
      [
       "Pythagorean converse",
       "if $a^2 + b^2 = c^2$ for the longest side $c$, the triangle has a right angle",
       "$c = 2.5$"
      ]
     ],
     "y": "Only a right angle makes the squares balance. A wider angle makes $c^2$ too big and a sharper one too small."
    },
    {
     "k": "Doubling every side gives $3$, $4$, $5$, a well-known right triangle."
    }
   ],
   "marks": 1,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "r10-b-s-m2",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "The sides of a triangle are in the ratio $1 : 1 : \\sqrt2$. What are its angles?",
   "opts": [
    {
     "t": "$45^\\circ$, $45^\\circ$, $90^\\circ$",
     "fb": "Two equal legs and a right angle.",
     "ok": true
    },
    {
     "t": "$60^\\circ$, $60^\\circ$, $60^\\circ$",
     "fb": "That needs equal sides.",
     "ok": false,
     "y": "An equilateral triangle has three equal sides."
    },
    {
     "t": "$30^\\circ$, $60^\\circ$, $90^\\circ$",
     "fb": "Its sides differ.",
     "ok": false,
     "y": "That triangle has sides in the ratio $1 : \\sqrt3 : 2$."
    },
    {
     "t": "$30^\\circ$, $30^\\circ$, $120^\\circ$",
     "fb": "Test for a right angle.",
     "ok": false,
     "y": "$1^2 + 1^2 = (\\sqrt2)^2$, so the largest angle is $90^\\circ$."
    }
   ],
   "sol": [
    {
     "p": "Two sides are equal, and the squares show what the third angle is."
    },
    {
     "w": "$1^2 + 1^2 = 2 = (\\sqrt2)^2$, and the other two angles are equal",
     "r": "Test for a right angle, then use the equal sides.",
     "rules": [
      [
       "45-45-90 triangle",
       "the legs are equal, and the hypotenuse is a leg $\\times \\sqrt{2}$",
       "the legs are $1$"
      ]
     ],
     "y": "It is half of a square cut along its diagonal, and $1^2 + 1^2 = (\\sqrt{2})^2$."
    },
    {
     "f": "[[geo auto 220 170 | poly 0,0 4,0 4,4 | rt 4,0 0,0 4,4 | side 4,0 0,0 1 | side 4,4 4,0 1 | side 0,0 4,4 √2 | ang 0,0 4,0 4,4 45° | ang 4,4 0,0 4,0 45°]]",
     "c": ""
    },
    {
     "k": "$45 + 45 + 90 = 180$."
    }
   ],
   "marks": 1,
   "pages": [
    2
   ],
   "calc": false
  },
  {
   "id": "r10-b-s-m3",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "In a right triangle $ABC$ with the right angle at $C$, $\\sin A = \\dfrac{5}{13}$. What is $\\cos B$?",
   "hint": "sketch",
   "opts": [
    {
     "t": "$\\dfrac{13}{5}$",
     "fb": "Can a cosine be greater than $1$?",
     "ok": false,
     "y": "Turned the ratio over. The hypotenuse goes on the bottom."
    },
    {
     "t": "$\\dfrac{5}{13}$",
     "fb": "The side opposite $A$ is the side next to $B$.",
     "ok": true
    },
    {
     "t": "$\\dfrac{5}{12}$",
     "fb": "Cosine uses the hypotenuse.",
     "ok": false,
     "y": "This is $\\tan A$, which compares the two legs."
    },
    {
     "t": "$\\dfrac{12}{13}$",
     "fb": "Which leg is next to angle $B$?",
     "ok": false,
     "y": "This is $\\cos A$. Seen from $B$ the two legs change roles."
    }
   ],
   "sol": [
    {
     "p": "Draw the triangle and mark the two lengths. Then look at the same sides from the other angle."
    },
    {
     "f": "[[geo auto | poly 0,0 12,0 12,5 | rt 12,0 0,0 12,5 | side 12,5 12,0 5 | side 0,0 12,5 13 | tag 0,0 w A | tag 12,0 se C | tag 12,5 ne B]]",
     "c": ""
    },
    {
     "w": "$\\sin A = \\dfrac{BC}{AB} = \\dfrac{5}{13}$",
     "r": "Read the side opposite $A$ and the hypotenuse.",
     "rules": [
      [
       "Sine ratio",
       "$\\sin\\theta = \\dfrac{\\text{opposite}}{\\text{hypotenuse}}$",
       "opposite $BC = 5$, hypotenuse $AB = 13$"
      ]
     ],
     "y": "Right triangles with the same acute angle are similar, so this ratio of sides is the same in all of them, whatever their size."
    },
    {
     "w": "$\\cos B = \\dfrac{BC}{AB} = \\dfrac{5}{13}$",
     "r": "Notice that $BC$ is next to angle $B$.",
     "rules": [
      [
       "Cosine ratio",
       "$\\cos\\theta = \\dfrac{\\text{adjacent}}{\\text{hypotenuse}}$",
       "adjacent $BC = 5$, hypotenuse $AB = 13$"
      ]
     ],
     "y": "Enlarging a right triangle stretches the adjacent side and the hypotenuse by the same factor, so their quotient does not change."
    },
    {
     "k": "$A \\approx 22.6^\\circ$ and $B \\approx 67.4^\\circ$ add to $90^\\circ$, and $\\cos 67.4^\\circ \\approx \\tfrac{5}{13}$."
    }
   ],
   "marks": 1,
   "pages": [
    3
   ],
   "calc": false
  },
  {
   "id": "r10-b-s-m4",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "A line has slope $\\dfrac13$. A student says \"the angle with the $x$-axis is $30^\\circ$, because $\\dfrac13$ of $90^\\circ$ is $30^\\circ$\". What is the angle?",
   "opts": [
    {
     "t": "$30^\\circ$",
     "fb": "$\\tan 30^\\circ = 0.577$, not $0.333$.",
     "ok": false,
     "y": "Used a proportion for the angle."
    },
    {
     "t": "About $18.4^\\circ$",
     "fb": "$\\tan^{-1}\\left(\\dfrac13\\right) = 18.4^\\circ$.",
     "ok": true
    },
    {
     "t": "About $71.6^\\circ$",
     "fb": "This is the angle with the $y$-axis.",
     "ok": false,
     "y": "Swapped the rise and the run."
    },
    {
     "t": "About $19.5^\\circ$",
     "fb": "This is $\\sin^{-1}\\left(\\dfrac13\\right)$.",
     "ok": false,
     "y": "Took the run as the hypotenuse."
    }
   ],
   "sol": [
    {
     "p": "The slope is the tangent of the angle, not a part of $90^\\circ$."
    },
    {
     "w": "$\\tan\\theta = \\dfrac13$",
     "r": "Rise $1$ for a run of $3$.",
     "rules": [
      [
       "Slope and angle of a line",
       "$m = \\tan\\theta$, where $\\theta$ is the angle with the $x$-axis",
       "$m = \\dfrac13$"
      ]
     ],
     "y": "Slope is rise over run. In the triangle under the line, that is opposite over adjacent."
    },
    {
     "w": "$\\theta = 18.4^\\circ$",
     "r": "Undo the tangent.",
     "rules": [
      [
       "Inverse trigonometric ratio",
       "if $\\sin\\theta = k$, then $\\theta = \\sin^{-1}k$, and the same for $\\cos$ and $\\tan$",
       "$k = \\dfrac13$"
      ]
     ],
     "y": "The inverse runs the ratio backwards: it takes the ratio of the sides and gives the acute angle that has it."
    },
    {
     "k": "For $\\tan 30^\\circ$ the slope is $0.577$, so a slope of $0.333$ needs an angle smaller than $30^\\circ$."
    }
   ],
   "marks": 1,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "r10-b-s-m5",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "A leg next to a $35^\\circ$ angle is $10$. Which is the hypotenuse?\n\n[[geo auto | poly 0,0 10,0 10,7.002 | rt 10,0 0,0 10,7.002 | side 10,0 0,0 10 | side 0,0 10,7.002 ? | ang 0,0 10,0 10,7.002 35°]]",
   "opts": [
    {
     "t": "$\\dfrac{10}{\\cos 35^\\circ}$",
     "fb": "$\\cos 35^\\circ = \\dfrac{10}{\\text{hypotenuse}}$.",
     "ok": true
    },
    {
     "t": "$10\\cos 35^\\circ$",
     "fb": "Is the hypotenuse longer or shorter than a leg?",
     "ok": false,
     "y": "Multiplied instead of dividing. This is about $8.2$, shorter than the leg."
    },
    {
     "t": "$\\dfrac{10}{\\sin 35^\\circ}$",
     "fb": "Is the $10$ opposite the angle or next to it?",
     "ok": false,
     "y": "Used sine, but the $10$ is next to the angle."
    },
    {
     "t": "$10\\tan 35^\\circ$",
     "fb": "Which two sides does tangent compare?",
     "ok": false,
     "y": "This is the other leg. Tangent does not use the hypotenuse."
    }
   ],
   "sol": [
    {
     "p": "Two sides matter here: the leg next to the angle and the hypotenuse. One ratio links them."
    },
    {
     "w": "$\\cos 35^\\circ = \\dfrac{10}{x}$",
     "r": "Let $x$ be the hypotenuse. Write the ratio with the $10$ on top.",
     "rules": [
      [
       "Cosine ratio",
       "$\\cos\\theta = \\dfrac{\\text{adjacent}}{\\text{hypotenuse}}$",
       "$\\theta = 35^\\circ$, adjacent $10$"
      ]
     ],
     "y": "Enlarging a right triangle stretches the adjacent side and the hypotenuse by the same factor, so their quotient does not change."
    },
    {
     "w": "$x = \\dfrac{10}{\\cos 35^\\circ}$",
     "r": "Multiply by $x$, then divide by $\\cos 35^\\circ$."
    },
    {
     "k": "This is about $12.2$, which is longer than the leg, as a hypotenuse must be."
    }
   ],
   "marks": 1,
   "pages": [
    5,
    6
   ],
   "calc": true
  },
  {
   "id": "r10-b-s-m6",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "In a right triangle, the leg next to the angle $\\theta$ is half as long as the hypotenuse. What is $\\theta$?",
   "hint": "sketch",
   "opts": [
    {
     "t": "$26.6^\\circ$",
     "fb": "Which side is the hypotenuse in the ratio?",
     "ok": false,
     "y": "Used $\\tan\\theta = 0.5$, which compares the two legs."
    },
    {
     "t": "$45^\\circ$",
     "fb": "What are the legs like at $45^\\circ$?",
     "ok": false,
     "y": "Read \"half\" as half of $90^\\circ$. At $45^\\circ$ the two legs are equal."
    },
    {
     "t": "$60^\\circ$",
     "fb": "$\\cos 60^\\circ = 0.5$.",
     "ok": true
    },
    {
     "t": "$30^\\circ$",
     "fb": "Is the short leg next to $\\theta$ or opposite it?",
     "ok": false,
     "y": "Used $\\sin\\theta = 0.5$. That needs the opposite leg to be half of the hypotenuse."
    }
   ],
   "sol": [
    {
     "p": "The words name two sides, the adjacent leg and the hypotenuse. That points to one ratio."
    },
    {
     "f": "[[geo auto | poly 0,0 5,0 5,8.66 | rt 5,0 0,0 5,8.66 | side 5,0 0,0 1 | side 0,0 5,8.66 2 | ang 0,0 5,0 5,8.66 θ]]",
     "c": ""
    },
    {
     "w": "$\\cos\\theta = \\dfrac{1}{2}$",
     "r": "Write the adjacent leg over the hypotenuse.",
     "rules": [
      [
       "Cosine ratio",
       "$\\cos\\theta = \\dfrac{\\text{adjacent}}{\\text{hypotenuse}}$",
       "adjacent $1$, hypotenuse $2$"
      ]
     ],
     "y": "Enlarging a right triangle stretches the adjacent side and the hypotenuse by the same factor, so their quotient does not change."
    },
    {
     "w": "$\\theta = \\cos^{-1}(0.5) = 60^\\circ$",
     "r": "Use the inverse of cosine.",
     "rules": [
      [
       "Inverse trigonometric ratio",
       "if $\\sin\\theta = k$, then $\\theta = \\sin^{-1}k$, and the same for $\\cos$ and $\\tan$",
       "$k = 0.5$"
      ]
     ],
     "y": "The inverse runs the ratio backwards: it takes the ratio of the sides and gives the acute angle that has it."
    },
    {
     "k": "Two such triangles side by side make a triangle with three equal sides, and its angles are $60^\\circ$."
    }
   ],
   "marks": 1,
   "pages": [
    5,
    6
   ],
   "calc": true
  },
  {
   "id": "r10-b-s-m7",
   "type": "mcq",
   "kind": "First step",
   "stem": "From the top of a $30$ m cliff, the angle of depression of a boat is $25^\\circ$. How far is the boat from the foot of the cliff?\n\n[[geo auto | poly 0,0 64.34,0 0,30 | rt 0,0 64.34,0 0,30 | dash 0,30 40,30 | side 0,30 0,0 30 m | ang 0,30 64.34,0 40,30 25° | tag 64.34,0 s boat]]",
   "opts": [
    {
     "t": "$\\dfrac{30}{\\sin 25^\\circ}$",
     "fb": "Which side is the hypotenuse here?",
     "ok": false,
     "y": "This is the straight line from the cliff top to the boat, not the distance along the sea."
    },
    {
     "t": "$30\\cos 25^\\circ$",
     "fb": "Is the $30$ m the hypotenuse?",
     "ok": false,
     "y": "Treated the cliff as the longest side of the triangle."
    },
    {
     "t": "$30\\tan 25^\\circ$",
     "fb": "Which side is opposite the angle at the boat?",
     "ok": false,
     "y": "Put the unknown on top. Seen from the boat, the cliff is the opposite side."
    },
    {
     "t": "$\\dfrac{30}{\\tan 25^\\circ}$",
     "fb": "The angle at the boat is also $25^\\circ$, and $30$ is opposite it.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "The angle of depression is measured from the horizontal, outside the triangle. Move it down to the boat first."
    },
    {
     "f": "[[geo auto | poly 0,0 64.34,0 0,30 | rt 0,0 64.34,0 0,30 | side 0,30 0,0 30 | side 64.34,0 0,0 x | ang 64.34,0 0,30 0,0 25° | tag 64.34,0 e boat]]",
     "c": "The angle of depression equals the angle at the boat, because the horizontal lines are parallel."
    },
    {
     "w": "The angle at the boat is $25^\\circ$",
     "r": "Use the two horizontal lines, which are parallel.",
     "rules": [
      [
       "Alternate angles",
       "a line crossing two parallel lines makes equal alternate angles",
       "the line of sight crosses both horizontals"
      ]
     ],
     "y": "A straight line meets two parallels at the same slant, so the angles on opposite sides of it match."
    },
    {
     "w": "$\\tan 25^\\circ = \\dfrac{30}{x}$, so $x = \\dfrac{30}{\\tan 25^\\circ}$",
     "r": "Let $x$ be the distance. Write opposite over adjacent, then solve for $x$.",
     "rules": [
      [
       "Tangent ratio",
       "$\\tan\\theta = \\dfrac{\\text{opposite}}{\\text{adjacent}}$",
       "opposite $30$, adjacent $x$"
      ]
     ],
     "y": "Tangent measures the steepness of a line at angle $\\theta$: rise over run. Every right triangle with that angle has the same steepness."
    },
    {
     "k": "This is about $64$ m. The angle is less than $45^\\circ$, so the distance should be more than the height."
    }
   ],
   "marks": 1,
   "pages": [
    7
   ],
   "calc": true
  },
  {
   "id": "r10-b-s-m8",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "A chord of a circle with radius $10$ subtends an angle of $80^\\circ$ at the center. Which expression is the length of the chord?\n\n[[geo auto 200 200 | circ 0,0 10 | plain 0,0 -6.428,-7.66 6.428,-7.66 | side -6.428,-7.66 0,0 10 | side 0,0 6.428,-7.66 10 | ang 0,0 -6.428,-7.66 6.428,-7.66 80° | dot 0,0]]",
   "opts": [
    {
     "t": "$10\\sin 40^\\circ$",
     "fb": "Which part of the chord does this give?",
     "ok": false,
     "y": "Stopped at half of the chord."
    },
    {
     "t": "$20\\cos 40^\\circ$",
     "fb": "Is half the chord next to the $40^\\circ$ angle or opposite it?",
     "ok": false,
     "y": "Cosine gives the distance from the center to the chord, not half of the chord."
    },
    {
     "t": "$10\\sin 80^\\circ$",
     "fb": "Where is the right angle in the triangle?",
     "ok": false,
     "y": "Used sine in a triangle with no right angle. Split it in half first."
    },
    {
     "t": "$20\\sin 40^\\circ$",
     "fb": "Half the chord is $10\\sin 40^\\circ$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "Two radii and the chord make an isosceles triangle. Cut it down the middle to get right angles."
    },
    {
     "f": "[[geo auto 200 200 | circ 0,0 10 | plain 0,0 -6.428,-7.66 6.428,-7.66 | dash 0,0 0,-7.66 | rt 0,-7.66 0,0 6.428,-7.66 | side 0,0 6.428,-7.66 10 | ang 0,0 0,-7.66 6.428,-7.66 40°]]",
     "c": ""
    },
    {
     "w": "Half the angle is $40^\\circ$",
     "r": "Draw the altitude from the center.",
     "rules": [
      [
       "Isosceles triangle altitude",
       "the altitude to the base bisects the base and the top angle",
       "it cuts the $80^\\circ$ angle and the chord in half"
      ]
     ],
     "y": "The altitude makes two right triangles with equal hypotenuses and a shared leg, so the two halves are congruent."
    },
    {
     "w": "Half the chord is $10\\sin 40^\\circ$, so the chord is $20\\sin 40^\\circ$",
     "r": "Use the ratio for the opposite side, then double it.",
     "rules": [
      [
       "Sine ratio",
       "$\\sin\\theta = \\dfrac{\\text{opposite}}{\\text{hypotenuse}}$",
       "$\\theta = 40^\\circ$, hypotenuse $10$"
      ]
     ],
     "y": "Right triangles with the same acute angle are similar, so this ratio of sides is the same in all of them, whatever their size."
    },
    {
     "k": "This is about $12.9$, which is less than the diameter, $20$."
    }
   ],
   "marks": 1,
   "pages": [
    8
   ],
   "calc": true
  },
  {
   "id": "r10-b-s-f1",
   "type": "frq",
   "level": "On-level",
   "title": "An isosceles sail",
   "stem": "A sail is an isosceles triangle. Its two equal sides are $6.5$ m and its base is $5$ m.\n\n[[geo auto | poly -2.5,0 2.5,0 0,6 | side 2.5,0 -2.5,0 5 m | side 0,6 2.5,0 6.5 m]]",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find the height of the sail.",
     "sol": [
      {
       "p": "The height cuts the isosceles triangle into two equal right triangles."
      },
      {
       "f": "[[geo auto | poly -2.5,0 2.5,0 0,6 | dash 0,6 0,0 | rt 0,0 2.5,0 0,6 | side 2.5,0 0,0 2.5 | side 0,6 2.5,0 6.5 | tag 0,2.6 w h]]",
       "c": "Let $h$ be the height."
      },
      {
       "w": "$5 \\div 2 = 2.5$",
       "r": "Half of the base.",
       "m": "A1"
      },
      {
       "w": "$h = \\sqrt{6.5^2 - 2.5^2}$",
       "r": "$6.5$ is the hypotenuse.",
       "m": "M1",
       "rules": [
        [
         "Pythagorean theorem",
         "$a^2 + b^2 = c^2$, where $c$ is the hypotenuse",
         "hypotenuse $6.5$, one leg $2.5$"
        ]
       ],
       "y": "The squares built on the two legs have together the same area as the square on the hypotenuse: $9 + 16 = 25$."
      },
      {
       "w": "$h = \\sqrt{36} = 6$ m",
       "r": "Subtract, then take the root.",
       "m": "A1"
      },
      {
       "k": "$2.5$, $6$ and $6.5$ are half of $5$, $12$ and $13$."
      }
     ],
     "ans": "$6$ m"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the area of the sail.",
     "sol": [
      {
       "p": "Use the whole base and the height from (a)."
      },
      {
       "w": "$\\dfrac12 \\times 5 \\times 6$",
       "r": "The full base is $5$ m.",
       "m": "M1",
       "rules": [
        [
         "Area of a triangle",
         "$A = \\dfrac12 bh$",
         "$b = 5$, $h = 6$"
        ]
       ],
       "y": "A triangle is half of a rectangle with the same base and height."
      },
      {
       "w": "$15$ m$^2$",
       "r": "Multiply.",
       "m": "A1"
      },
      {
       "k": "Each half has area $\\dfrac12 \\times 2.5 \\times 6 = 7.5$, and two halves make $15$."
      }
     ],
     "ans": "$15$ m$^2$"
    }
   ],
   "marks": 5,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "r10-b-s-f2",
   "type": "frq",
   "level": "On-level",
   "title": "A support wire",
   "stem": "A wire $18$ m long runs from level ground to a point $9\\sqrt3$ m up a vertical mast.\n\n[[geo auto | poly 0,0 9,0 9,15.59 | rt 9,0 0,0 9,15.59 | side 9,15.59 9,0 9√3 m | side 0,0 9,15.59 18 m | ang 0,0 9,0 9,15.59 θ]]",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Without a calculator, find the angle $\\theta$ and the distance from the wire to the foot of the mast.",
     "sol": [
      {
       "p": "Compare the two given sides. Their ratio is one from a special triangle."
      },
      {
       "w": "$\\sin\\theta = \\dfrac{9\\sqrt3}{18} = \\dfrac{\\sqrt3}{2}$",
       "r": "Divide the height by the wire.",
       "m": "M1",
       "rules": [
        [
         "Sine ratio",
         "$\\sin\\theta = \\dfrac{\\text{opposite}}{\\text{hypotenuse}}$",
         "opposite $9\\sqrt3$, hypotenuse $18$"
        ]
       ],
       "y": "Right triangles with the same acute angle are similar, so this ratio of sides is the same in all of them, whatever their size."
      },
      {
       "w": "$\\theta = 60^\\circ$",
       "r": "Recognize the exact value.",
       "m": "A1"
      },
      {
       "w": "Distance $= \\dfrac{18}{2} = 9$ m",
       "r": "The shortest side is half the hypotenuse.",
       "m": "A1",
       "rules": [
        [
         "30-60-90 triangle",
         "the sides facing $30^\\circ$, $60^\\circ$ and $90^\\circ$ are $k$, $k\\sqrt{3}$ and $2k$",
         "$2k = 18$"
        ]
       ],
       "y": "It is half of an equilateral triangle of side $2k$, and the Pythagorean theorem gives its height, $k\\sqrt{3}$."
      },
      {
       "k": "The cosine agrees: $9$ over $18$ is $\\dfrac12$, which is $\\cos 60^\\circ$."
      }
     ],
     "ans": "$60^\\circ$ and $9$ m"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "A second wire meets the ground at $45^\\circ$ and reaches the same point. Find its length in exact form.",
     "sol": [
      {
       "p": "At $45^\\circ$ the height and the ground distance are equal, so the wire is the hypotenuse of an isosceles right triangle."
      },
      {
       "f": "[[geo auto | poly 0,0 15.59,0 15.59,15.59 | rt 15.59,0 0,0 15.59,15.59 | side 15.59,15.59 15.59,0 9√3 m | ang 0,0 15.59,0 15.59,15.59 45°]]",
       "c": ""
      },
      {
       "w": "Length $=$ leg $\\times \\sqrt2$",
       "r": "Use the height as the leg.",
       "m": "M1",
       "rules": [
        [
         "45-45-90 triangle",
         "the legs are equal, and the hypotenuse is a leg $\\times \\sqrt{2}$",
         "the leg is $9\\sqrt3$"
        ]
       ],
       "y": "It is half of a square cut along its diagonal, and $1^2 + 1^2 = (\\sqrt{2})^2$."
      },
      {
       "w": "$9\\sqrt6$ m",
       "r": "Multiply the roots.",
       "m": "A1",
       "rules": [
        [
         "Product of roots",
         "$\\sqrt[n]{ab} = \\sqrt[n]{a} \\cdot \\sqrt[n]{b}$",
         "$\\sqrt3 \\cdot \\sqrt2 = \\sqrt6$"
        ]
       ],
       "y": "Raise $\\sqrt[n]{a} \\cdot \\sqrt[n]{b}$ to the power $n$ and you get $ab$, so it is the $n$th root of $ab$."
      },
      {
       "k": "$9\\sqrt6 \\approx 22.0$ m, longer than the first wire, as a lower angle needs."
      }
     ],
     "ans": "$9\\sqrt6$ m"
    }
   ],
   "marks": 5,
   "pages": [
    2
   ],
   "calc": false
  },
  {
   "id": "r10-b-s-f3",
   "type": "frq",
   "level": "On-level",
   "title": "Equal ratios",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the acute angle $x$ if $\\cos(2x) = \\sin 34^\\circ$, where $2x$ is measured in degrees.",
     "sol": [
      {
       "p": "A cosine is equal to a sine, so the two angles add to $90^\\circ$."
      },
      {
       "w": "$2x + 34 = 90$",
       "r": "Add the two angles.",
       "m": "M1",
       "rules": [
        [
         "Complementary sine and cosine",
         "$\\sin(90^\\circ - \\theta) = \\cos\\theta$ and $\\cos(90^\\circ - \\theta) = \\sin\\theta$",
         "the angles are $2x$ and $34^\\circ$"
        ]
       ],
       "y": "The side opposite one acute angle of a right triangle is the side adjacent to the other. So the sine of one angle and the cosine of the other are the same fraction."
      },
      {
       "w": "$x = 28^\\circ$",
       "r": "Subtract $34$ and divide by $2$.",
       "m": "A1"
      },
      {
       "k": "Put $x = 28^\\circ$ back: $\\cos 56^\\circ = 0.559 = \\sin 34^\\circ$."
      }
     ],
     "ans": "$x = 28^\\circ$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "In a right triangle, $\\sin A = \\dfrac{8}{17}$. Find $\\cos A$, and write down $\\cos B$, where $B$ is the other acute angle.",
     "sol": [
      {
       "p": "Sine gives the opposite side and the hypotenuse. Find the third side first."
      },
      {
       "w": "$\\sqrt{17^2 - 8^2} = \\sqrt{225} = 15$",
       "r": "The side next to $A$.",
       "m": "M1",
       "rules": [
        [
         "Pythagorean theorem",
         "$a^2 + b^2 = c^2$, where $c$ is the hypotenuse",
         "hypotenuse $17$, one leg $8$"
        ]
       ],
       "y": "The squares built on the two legs have together the same area as the square on the hypotenuse: $9 + 16 = 25$."
      },
      {
       "f": "[[geo auto | poly 0,0 15,0 15,8 | rt 15,0 0,0 15,8 | side 15,0 0,0 15 | side 15,8 15,0 8 | side 0,0 15,8 17 | tag 0,0 w A | tag 15,8 ne B]]",
       "c": ""
      },
      {
       "w": "$\\cos A = \\dfrac{15}{17}$",
       "r": "Adjacent over hypotenuse.",
       "m": "A1",
       "rules": [
        [
         "Cosine ratio",
         "$\\cos\\theta = \\dfrac{\\text{adjacent}}{\\text{hypotenuse}}$",
         "adjacent $15$, hypotenuse $17$"
        ]
       ],
       "y": "Enlarging a right triangle stretches the adjacent side and the hypotenuse by the same factor, so their quotient does not change."
      },
      {
       "w": "$\\cos B = \\sin A = \\dfrac{8}{17}$",
       "r": "No new working is needed.",
       "m": "A1",
       "rules": [
        [
         "Complementary sine and cosine",
         "$\\sin(90^\\circ - \\theta) = \\cos\\theta$ and $\\cos(90^\\circ - \\theta) = \\sin\\theta$",
         "$B = 90^\\circ - A$"
        ]
       ],
       "y": "The side opposite one acute angle of a right triangle is the side adjacent to the other. So the sine of one angle and the cosine of the other are the same fraction."
      },
      {
       "k": "$B$ is the larger angle, so its cosine, $\\dfrac{8}{17}$, is the smaller of the two."
      }
     ],
     "ans": "$\\cos A = \\dfrac{15}{17}$, $\\cos B = \\dfrac{8}{17}$"
    }
   ],
   "marks": 5,
   "pages": [
    3
   ],
   "calc": false
  },
  {
   "id": "r10-b-s-f4",
   "type": "frq",
   "level": "On-level",
   "title": "Two flight paths",
   "stem": "Two drones start at the point $(0, 0)$ and fly in straight lines. The height is $y$ meters when the distance across the ground is $x$ meters. Drone $P$ goes through $(50, 20)$. Drone $Q$ flies at an angle of $35^\\circ$ to the ground.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the angle between the path of drone $P$ and the ground.",
     "sol": [
      {
       "p": "Find how much $P$ rises for its distance across. This slope is a tangent."
      },
      {
       "w": "$\\tan\\theta = \\dfrac{20}{50} = 0.4$",
       "r": "The path starts at $(0, 0)$.",
       "m": "M1",
       "rules": [
        [
         "Slope and angle of a line",
         "$m = \\tan\\theta$, where $\\theta$ is the angle with the $x$-axis",
         "rise $20$, run $50$"
        ]
       ],
       "y": "Slope is rise over run. In the triangle under the line, that is opposite over adjacent."
      },
      {
       "w": "$\\theta = 21.8^\\circ$",
       "r": "Take the inverse tangent.",
       "m": "A1",
       "rules": [
        [
         "Inverse trigonometric ratio",
         "if $\\sin\\theta = k$, then $\\theta = \\sin^{-1}k$, and the same for $\\cos$ and $\\tan$",
         "$k = 0.4$"
        ]
       ],
       "y": "The inverse runs the ratio backwards: it takes the ratio of the sides and gives the acute angle that has it."
      },
      {
       "k": "It is less than $45^\\circ$, because the rise is less than the run."
      }
     ],
     "ans": "$21.8^\\circ$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Write an equation for the path of drone $Q$.",
     "sol": [
      {
       "p": "The path starts at the origin, so only a slope is needed."
      },
      {
       "w": "$m = \\tan 35^\\circ = 0.700$",
       "r": "Turn the angle into a slope.",
       "m": "M1",
       "rules": [
        [
         "Slope and angle of a line",
         "$m = \\tan\\theta$, where $\\theta$ is the angle with the $x$-axis",
         "$\\theta = 35^\\circ$"
        ]
       ],
       "y": "Slope is rise over run. In the triangle under the line, that is opposite over adjacent."
      },
      {
       "w": "$y = 0.700x$",
       "r": "The intercept is $0$.",
       "m": "A1"
      },
      {
       "k": "At $x = 50$ this gives $35$ m, higher than drone $P$ at $20$ m, and $35^\\circ > 21.8^\\circ$."
      }
     ],
     "ans": "$y = 0.700x$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Both drones are $80$ m across from the start. How much higher is $Q$?",
     "sol": [
      {
       "p": "Find both heights at $x = 80$ and subtract."
      },
      {
       "w": "$P$: $0.4 \\times 80 = 32$ m, $Q$: $80\\tan 35^\\circ = 56.0$ m",
       "r": "Use the two slopes.",
       "m": "M1",
       "rules": [
        [
         "Evaluating an expression",
         "replace each variable with its value, then follow the order of operations",
         "$x = 80$"
        ]
       ],
       "y": "The expression is a set of instructions, and the values say what to apply them to."
      },
      {
       "w": "$56.0 - 32 = 24.0$ m",
       "r": "Subtract the heights.",
       "m": "A1"
      },
      {
       "f": "[[plot -5 90 -5 70 | line 0.4,0 | line 0.7,0 | step 20 10 | seg 80,32 80,56 | pt 80,32 se P | pt 80,56 nw Q]]",
       "c": "The gap at $80$ m."
      },
      {
       "k": "The slopes differ by $0.3$, and $0.3 \\times 80 = 24$."
      }
     ],
     "ans": "$24.0$ m"
    }
   ],
   "marks": 6,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "r10-b-s-f5",
   "type": "frq",
   "level": "On-level",
   "title": "A support wire",
   "stem": "A straight wire goes from the top of an $11$ m vertical pole to the ground. It makes an angle of $41^\\circ$ with the ground.\n\n[[geo auto | poly 0,0 12.654,0 12.654,11 | rt 12.654,0 0,0 12.654,11 | side 12.654,11 12.654,0 11 m | ang 0,0 12.654,0 12.654,11 41°]]",
   "parts": [
    {
     "label": "a",
     "marks": 4,
     "text": "Find the length of the wire, and the distance from the foot of the pole to the end of the wire.",
     "sol": [
      {
       "p": "The pole is opposite the known angle. One ratio links it to the wire and another links it to the ground."
      },
      {
       "w": "$\\sin 41^\\circ = \\dfrac{11}{w}$ and $\\tan 41^\\circ = \\dfrac{11}{d}$",
       "r": "Let $w$ be the length of the wire and $d$ the distance on the ground.",
       "m": "M1M1",
       "rules": [
        [
         "Sine ratio",
         "$\\sin\\theta = \\dfrac{\\text{opposite}}{\\text{hypotenuse}}$",
         "$\\theta = 41^\\circ$, opposite $11$, hypotenuse $w$"
        ],
        [
         "Tangent ratio",
         "$\\tan\\theta = \\dfrac{\\text{opposite}}{\\text{adjacent}}$",
         "$\\theta = 41^\\circ$, opposite $11$, adjacent $d$"
        ]
       ],
       "y": "Right triangles with the same acute angle are similar, so this ratio of sides is the same in all of them, whatever their size.\nTangent measures the steepness of a line at angle $\\theta$: rise over run. Every right triangle with that angle has the same steepness."
      },
      {
       "f": "[[geo auto | poly 0,0 12.654,0 12.654,11 | rt 12.654,0 0,0 12.654,11 | side 12.654,11 12.654,0 11 | side 0,0 12.654,11 w | side 12.654,0 0,0 d | ang 0,0 12.654,0 12.654,11 41°]]",
       "c": ""
      },
      {
       "w": "$w = \\dfrac{11}{\\sin 41^\\circ} = 16.8$ m $(16.76\\ldots)$",
       "r": "Multiply by $w$ and divide by $\\sin 41^\\circ$.",
       "m": "A1"
      },
      {
       "w": "$d = \\dfrac{11}{\\tan 41^\\circ} = 12.7$ m $(12.65\\ldots)$",
       "r": "Do the same with the tangent.",
       "m": "A1"
      },
      {
       "k": "The three sides should fit the Pythagorean theorem: $11^2 + 12.65^2$ and $16.77^2$ are both about $281$."
      }
     ],
     "ans": "Wire $16.8$ m, distance $12.7$ m"
    }
   ],
   "marks": 4,
   "pages": [
    5
   ],
   "calc": true
  },
  {
   "id": "r10-b-s-f6",
   "type": "frq",
   "level": "On-level",
   "title": "The diagonal of a screen",
   "stem": "A rectangular screen is $12$ cm high. Its diagonal is $20$ cm.\n\n[[geo auto | poly 0,0 16,0 16,12 0,12 | seg 0,0 16,12 | side 16,12 16,0 12 cm | side 16,12 0,0 20 cm]]",
   "parts": [
    {
     "label": "a",
     "marks": 4,
     "text": "Find the length of the screen, and the angle between the diagonal and the longer side.",
     "sol": [
      {
       "p": "The diagonal cuts the rectangle into right triangles, and the diagonal is the hypotenuse."
      },
      {
       "f": "[[geo auto | poly 0,0 16,0 16,12 | rt 16,0 0,0 16,12 | side 16,0 0,0 l | side 16,12 16,0 12 | side 0,0 16,12 20 | ang 0,0 16,0 16,12 θ]]",
       "c": ""
      },
      {
       "w": "$l^2 + 12^2 = 20^2$",
       "r": "Let $l$ be the length of the screen.",
       "m": "M1",
       "rules": [
        [
         "Pythagorean theorem",
         "$a^2 + b^2 = c^2$, where $c$ is the hypotenuse",
         "hypotenuse $20$, one leg $12$"
        ]
       ],
       "y": "The squares built on the two legs have together the same area as the square on the hypotenuse: $9 + 16 = 25$."
      },
      {
       "w": "$l = \\sqrt{400 - 144} = 16$ cm",
       "r": "Subtract, then take the root.",
       "m": "A1"
      },
      {
       "w": "$\\sin\\theta = \\dfrac{12}{20}$",
       "r": "Let $\\theta$ be the angle. The height is opposite it.",
       "m": "M1",
       "rules": [
        [
         "Sine ratio",
         "$\\sin\\theta = \\dfrac{\\text{opposite}}{\\text{hypotenuse}}$",
         "opposite $12$, hypotenuse $20$"
        ]
       ],
       "y": "Right triangles with the same acute angle are similar, so this ratio of sides is the same in all of them, whatever their size."
      },
      {
       "w": "$\\theta = \\sin^{-1}(0.6) = 36.9^\\circ$ $(36.86\\ldots^\\circ)$",
       "r": "Use the inverse of sine.",
       "m": "A1",
       "rules": [
        [
         "Inverse trigonometric ratio",
         "if $\\sin\\theta = k$, then $\\theta = \\sin^{-1}k$, and the same for $\\cos$ and $\\tan$",
         "$k = 0.6$"
        ]
       ],
       "y": "The inverse runs the ratio backwards: it takes the ratio of the sides and gives the acute angle that has it."
      },
      {
       "k": "With the other ratio, $\\tan^{-1}\\left(\\tfrac{12}{16}\\right) = 36.9^\\circ$ as well."
      }
     ],
     "ans": "$16$ cm and $36.9^\\circ$"
    }
   ],
   "marks": 4,
   "pages": [
    6
   ],
   "calc": true
  },
  {
   "id": "r10-b-s-f7",
   "type": "frq",
   "level": "On-level",
   "title": "A balloon over a road",
   "stem": "A balloon is $120$ m above a straight, level road. From the balloon, the angle of depression of a truck on the road is $33^\\circ$.\n\n[[geo auto 300 190 | seg 0,0 200,0 | seg 0,120 184.8,0 | dash 0,120 0,0 | dash 0,120 150,120 | rt 0,0 184.8,0 0,120 | ang 0,120 150,120 184.8,0 33° | side 0,120 0,0 120 m | dot 184.8,0 | tag 184.8,0 s truck | tag 0,120 n balloon]]",
   "parts": [
    {
     "label": "a",
     "marks": 1,
     "text": "Write down the angle of elevation of the balloon from the truck.",
     "sol": [
      {
       "p": "The horizontal line at the balloon and the road are parallel."
      },
      {
       "w": "$33^\\circ$",
       "r": "The two angles are equal between parallel lines.",
       "m": "A1",
       "rules": [
        [
         "Alternate angles",
         "a line crossing two parallel lines makes equal alternate angles",
         "the horizontal line at the balloon and the road"
        ]
       ],
       "y": "A straight line meets two parallels at the same slant, so the angles on opposite sides of it match."
      },
      {
       "k": "The third angle of the triangle is $57^\\circ$, and $57^\\circ + 33^\\circ = 90^\\circ$ at the balloon."
      }
     ],
     "ans": "$33^\\circ$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "How far is the truck from the point on the road under the balloon?",
     "sol": [
      {
       "p": "The height is opposite the angle at the truck. The distance is next to it."
      },
      {
       "f": "[[geo auto 260 180 | poly 0,0 184.8,0 0,120 | rt 0,0 184.8,0 0,120 | side 0,120 0,0 120 m | side 184.8,0 0,0 d | ang 184.8,0 0,0 0,120 33°]]",
       "c": "Let $d$ be the distance along the road."
      },
      {
       "w": "$\\tan 33^\\circ = \\dfrac{120}{d}$",
       "r": "Use the angle at the truck.",
       "m": "M1",
       "rules": [
        [
         "Tangent ratio",
         "$\\tan\\theta = \\dfrac{\\text{opposite}}{\\text{adjacent}}$",
         "opposite $120$, adjacent $d$"
        ]
       ],
       "y": "Tangent measures the steepness of a line at angle $\\theta$: rise over run. Every right triangle with that angle has the same steepness."
      },
      {
       "w": "$d = \\dfrac{120}{\\tan 33^\\circ} = 185$ m",
       "r": "Swap $d$ and the tangent.",
       "m": "A1"
      },
      {
       "k": "$33^\\circ$ is less than $45^\\circ$, so the distance must be more than the height, and $185 > 120$."
      }
     ],
     "ans": "$185$ m"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "The truck moves toward the balloon and the angle of depression becomes $50^\\circ$. How far did it move?",
     "sol": [
      {
       "p": "Find the new distance with the same height, then subtract."
      },
      {
       "w": "$\\dfrac{120}{\\tan 50^\\circ} = 100.7$ m",
       "r": "The new distance.",
       "m": "M1",
       "rules": [
        [
         "Tangent ratio",
         "$\\tan\\theta = \\dfrac{\\text{opposite}}{\\text{adjacent}}$",
         "opposite $120$, $\\theta = 50^\\circ$"
        ]
       ],
       "y": "Tangent measures the steepness of a line at angle $\\theta$: rise over run. Every right triangle with that angle has the same steepness."
      },
      {
       "w": "$184.8 - 100.7 = 84.1$ m",
       "r": "Use the unrounded first distance.",
       "m": "A1"
      },
      {
       "k": "A larger angle means that the truck is nearer, so the new distance is smaller."
      }
     ],
     "ans": "$84.1$ m"
    }
   ],
   "marks": 5,
   "pages": [
    7
   ],
   "calc": true
  },
  {
   "id": "r10-b-s-f8",
   "type": "frq",
   "level": "On-level",
   "title": "From the angle to the diagonals",
   "stem": "A rhombus has sides of $9$ cm. One of its angles is $70^\\circ$.\n\n[[geo auto | poly -7.372,0 0,-5.162 7.372,0 0,5.162 | side 0,5.162 -7.372,0 9 cm | ang -7.372,0 0,-5.162 0,5.162 70°]]",
   "parts": [
    {
     "label": "a",
     "marks": 4,
     "text": "Find the lengths of both diagonals.",
     "sol": [
      {
       "p": "The diagonals cut the rhombus into four equal right triangles. Work in one of them, then double."
      },
      {
       "w": "Each right triangle has hypotenuse $9$ and an angle of $35^\\circ$",
       "r": "Draw both diagonals. They cut the angles in half.",
       "m": "M1",
       "rules": [
        [
         "Rhombus diagonals",
         "the diagonals of a rhombus bisect each other at right angles",
         "half of $70^\\circ$ is $35^\\circ$"
        ]
       ],
       "y": "All four sides are equal, so each diagonal is a line of symmetry of the rhombus."
      },
      {
       "f": "[[geo auto | poly -7.372,0 0,-5.162 7.372,0 0,5.162 | part -7.372,0 0,0 0,5.162 | dash -7.372,0 7.372,0 | dash 0,-5.162 0,5.162 | rt 0,0 -7.372,0 0,5.162 | side 0,5.162 -7.372,0 9 | ang -7.372,0 0,0 0,5.162 35°]]",
       "c": ""
      },
      {
       "w": "Half diagonals: $9\\sin 35^\\circ$ and $9\\cos 35^\\circ$",
       "r": "Find the legs opposite and next to the $35^\\circ$ angle.",
       "m": "M1",
       "rules": [
        [
         "Sine ratio",
         "$\\sin\\theta = \\dfrac{\\text{opposite}}{\\text{hypotenuse}}$",
         "hypotenuse $9$"
        ],
        [
         "Cosine ratio",
         "$\\cos\\theta = \\dfrac{\\text{adjacent}}{\\text{hypotenuse}}$",
         "hypotenuse $9$"
        ]
       ],
       "y": "Right triangles with the same acute angle are similar, so this ratio of sides is the same in all of them, whatever their size.\nEnlarging a right triangle stretches the adjacent side and the hypotenuse by the same factor, so their quotient does not change."
      },
      {
       "w": "$2 \\times 9\\sin 35^\\circ = 10.3$ cm $(10.32\\ldots)$",
       "r": "Double the shorter half.",
       "m": "A1"
      },
      {
       "w": "$2 \\times 9\\cos 35^\\circ = 14.7$ cm $(14.74\\ldots)$",
       "r": "Double the longer half.",
       "m": "A1"
      },
      {
       "k": "The halves are the legs of the triangle: $5.162^2 + 7.372^2 \\approx 81 = 9^2$."
      }
     ],
     "ans": "$10.3$ cm and $14.7$ cm"
    }
   ],
   "marks": 4,
   "pages": [
    8
   ],
   "calc": true
  },
  {
   "id": "r10-b-s-f9",
   "type": "frq",
   "level": "Multistage",
   "title": "A zip line",
   "stem": "A straight zip line is $85$ m long. It goes from the top of a tower to a point on level ground, $80$ m from the foot of the tower.\n\n[[geo auto | poly 0,0 80,0 80,28.723 | rt 80,0 0,0 80,28.723 | side 80,0 0,0 80 m | side 0,0 80,28.723 85 m]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the angle between the zip line and the ground.",
     "sol": [
      {
       "p": "The known sides are next to the angle and opposite the right angle. That decides the ratio."
      },
      {
       "w": "$\\cos\\theta = \\dfrac{80}{85}$",
       "r": "Let $\\theta$ be the angle with the ground.",
       "m": "M1",
       "rules": [
        [
         "Cosine ratio",
         "$\\cos\\theta = \\dfrac{\\text{adjacent}}{\\text{hypotenuse}}$",
         "adjacent $80$, hypotenuse $85$"
        ]
       ],
       "y": "Enlarging a right triangle stretches the adjacent side and the hypotenuse by the same factor, so their quotient does not change."
      },
      {
       "f": "[[geo auto | poly 0,0 80,0 80,28.723 | rt 80,0 0,0 80,28.723 | side 80,0 0,0 80 | side 0,0 80,28.723 85 | ang 0,0 80,0 80,28.723 θ]]",
       "c": ""
      },
      {
       "w": "$\\theta = 19.7^\\circ$ $(19.74\\ldots^\\circ)$",
       "r": "Use the inverse of cosine.",
       "m": "A1",
       "rules": [
        [
         "Inverse trigonometric ratio",
         "if $\\sin\\theta = k$, then $\\theta = \\sin^{-1}k$, and the same for $\\cos$ and $\\tan$",
         "$k = \\tfrac{80}{85}$"
        ]
       ],
       "y": "The inverse runs the ratio backwards: it takes the ratio of the sides and gives the acute angle that has it."
      },
      {
       "k": "The two sides are nearly equal, so the angle between them should be small."
      }
     ],
     "ans": "$19.7^\\circ$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the height of the tower.",
     "sol": [
      {
       "p": "Two sides of the right triangle are given exactly, so there is no need for the rounded angle."
      },
      {
       "w": "$\\sqrt{85^2 - 80^2} = \\sqrt{825}$",
       "r": "Subtract the square of the leg from the square of the hypotenuse.",
       "m": "M1",
       "rules": [
        [
         "Pythagorean theorem",
         "$a^2 + b^2 = c^2$, where $c$ is the hypotenuse",
         "hypotenuse $85$, one leg $80$"
        ]
       ],
       "y": "The squares built on the two legs have together the same area as the square on the hypotenuse: $9 + 16 = 25$."
      },
      {
       "w": "$= 28.7$ m $(28.72\\ldots)$",
       "r": "Take the square root.",
       "m": "A1"
      },
      {
       "k": "With the angle, $85\\sin 19.74^\\circ \\approx 28.7$."
      }
     ],
     "ans": "$28.7$ m"
    },
    {
     "label": "c",
     "marks": 3,
     "text": "A safety rule says that the angle with the ground must be at most $15^\\circ$. The tower stays the same. How much farther from the tower must the point on the ground be?",
     "sol": [
      {
       "p": "The height is now the fixed side. Find the new distance on the ground, then compare it with $80$ m."
      },
      {
       "w": "$\\tan 15^\\circ = \\dfrac{28.72\\ldots}{x}$",
       "r": "Let $x$ be the new distance from the foot of the tower. Use the unrounded height, $\\sqrt{85^2 - 80^2}$.",
       "m": "M1",
       "rules": [
        [
         "Tangent ratio",
         "$\\tan\\theta = \\dfrac{\\text{opposite}}{\\text{adjacent}}$",
         "$\\theta = 15^\\circ$, opposite $28.72\\ldots$"
        ]
       ],
       "y": "Tangent measures the steepness of a line at angle $\\theta$: rise over run. Every right triangle with that angle has the same steepness."
      },
      {
       "w": "$x = \\dfrac{28.72\\ldots}{\\tan 15^\\circ} = 107.1\\ldots$ m",
       "r": "Multiply by $x$ and divide by $\\tan 15^\\circ$.",
       "m": "A1"
      },
      {
       "f": "[[geo auto | poly 0,0 107.2,0 107.2,28.723 | rt 107.2,0 0,0 107.2,28.723 | side 107.2,0 0,0 x | side 107.2,28.723 107.2,0 28.7 | ang 0,0 107.2,0 107.2,28.723 15°]]",
       "c": ""
      },
      {
       "w": "$107.1\\ldots - 80 = 27.2$ m",
       "r": "Subtract the first distance.",
       "m": "A1"
      },
      {
       "k": "A smaller angle needs a longer distance for the same height, so the answer is positive."
      }
     ],
     "ans": "At least $27.2$ m farther"
    }
   ],
   "marks": 7,
   "pages": [
    1,
    5,
    6
   ],
   "calc": true
  },
  {
   "id": "r10-b-s-f10",
   "type": "frq",
   "level": "Multistage",
   "title": "A tile made of two triangles",
   "stem": "Two right triangles share the side $BD$. In triangle $ABD$ the right angle is at $A$ and $AB = AD = 6$ cm. In triangle $BCD$ the right angle is at $D$ and angle $C = 30^\\circ$.\n\n[[geo auto 320 180 | poly 0,0 4.243,4.243 0,8.485 -14.697,0 | seg 0,0 0,8.485 | rt 0,0 -14.697,0 0,8.485 | rt 4.243,4.243 0,0 0,8.485 | side 4.243,4.243 0,0 6 cm | side 0,8.485 4.243,4.243 6 cm | ang -14.697,0 0,0 0,8.485 30° | tag 4.243,4.243 e A | tag 0,8.485 n B | tag -14.697,0 w C | tag 0,0 s D]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find $BD$ in exact form.",
     "sol": [
      {
       "p": "Triangle $ABD$ has two equal legs, so its sides are special."
      },
      {
       "w": "$BD = 6 \\times \\sqrt2$",
       "r": "$BD$ is the hypotenuse.",
       "m": "M1",
       "rules": [
        [
         "45-45-90 triangle",
         "the legs are equal, and the hypotenuse is a leg $\\times \\sqrt{2}$",
         "leg $6$"
        ]
       ],
       "y": "It is half of a square cut along its diagonal, and $1^2 + 1^2 = (\\sqrt{2})^2$."
      },
      {
       "w": "$BD = 6\\sqrt2$ cm",
       "r": "Leave the radical.",
       "m": "A1"
      },
      {
       "k": "The square with side $6$ has this diagonal, and as a decimal $BD = 8.49$, longer than $6$."
      }
     ],
     "ans": "$6\\sqrt2$ cm"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Find $BC$ and $CD$ in exact form.",
     "sol": [
      {
       "p": "$BD$ is also a side of the second triangle. It faces the $30^\\circ$ angle, so it is the shortest side."
      },
      {
       "w": "$BD = 6\\sqrt2$ is the shortest side",
       "r": "It faces $30^\\circ$.",
       "m": "M1",
       "rules": [
        [
         "30-60-90 triangle",
         "the sides facing $30^\\circ$, $60^\\circ$ and $90^\\circ$ are $k$, $k\\sqrt{3}$ and $2k$",
         "shortest side $6\\sqrt2$"
        ]
       ],
       "y": "It is half of an equilateral triangle of side $2k$, and the Pythagorean theorem gives its height, $k\\sqrt{3}$."
      },
      {
       "w": "$BC = 2 \\times 6\\sqrt2 = 12\\sqrt2$ cm",
       "r": "The hypotenuse is twice the shortest side.",
       "m": "A1"
      },
      {
       "w": "$CD = 6\\sqrt2 \\times \\sqrt3 = 6\\sqrt6$ cm",
       "r": "The side that faces $60^\\circ$.",
       "m": "A1"
      },
      {
       "k": "$(6\\sqrt2)^2 + (6\\sqrt6)^2 = 72 + 216 = 288$, and $(12\\sqrt2)^2 = 288$."
      }
     ],
     "ans": "$BC = 12\\sqrt2$ cm, $CD = 6\\sqrt6$ cm"
    },
    {
     "label": "c",
     "marks": 3,
     "text": "Find the area of the whole tile in exact form.",
     "sol": [
      {
       "p": "Add the areas of the two right triangles. Their legs are now known."
      },
      {
       "w": "$\\dfrac12 \\times 6 \\times 6 = 18$",
       "r": "Triangle $ABD$.",
       "m": "A1",
       "rules": [
        [
         "Area of a triangle",
         "$A = \\dfrac12 bh$",
         "$b = 6$, $h = 6$"
        ]
       ],
       "y": "A triangle is half of a rectangle with the same base and height."
      },
      {
       "w": "$\\dfrac12 \\times 6\\sqrt2 \\times 6\\sqrt6 = 18\\sqrt{12} = 36\\sqrt3$",
       "r": "Triangle $BCD$.",
       "m": "M1"
      },
      {
       "w": "$18 + 36\\sqrt3$ cm$^2$",
       "r": "Add the two parts.",
       "m": "A1"
      },
      {
       "k": "As decimals, $\\dfrac12 \\times 8.49 \\times 14.7 = 62.4$ and $36\\sqrt3 = 62.4$."
      }
     ],
     "ans": "$18 + 36\\sqrt3$ cm$^2$"
    }
   ],
   "marks": 8,
   "pages": [
    2,
    3,
    8
   ],
   "calc": true
  },
  {
   "id": "r10-b-s-f11",
   "type": "frq",
   "level": "Multistage",
   "title": "A cable car",
   "stem": "A cable car goes in a straight line from $A$ to $B$. $B$ is $640$ m across from $A$ and $300$ m higher.\n\n[[geo auto 320 190 | poly 0,0 640,0 640,300 | rt 640,0 0,0 640,300 | side 640,0 0,0 640 m | side 640,300 640,0 300 m | tag 0,0 w A | tag 640,300 ne B]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the slope of the cable and its angle with the horizontal.",
     "sol": [
      {
       "p": "Slope is rise over run, and it is the tangent of the angle."
      },
      {
       "w": "$m = \\dfrac{300}{640} = 0.469$",
       "r": "Rise $300$, run $640$.",
       "m": "A1",
       "rules": [
        [
         "Slope and angle of a line",
         "$m = \\tan\\theta$, where $\\theta$ is the angle with the $x$-axis",
         "$m = \\dfrac{300}{640}$"
        ]
       ],
       "y": "Slope is rise over run. In the triangle under the line, that is opposite over adjacent."
      },
      {
       "w": "$\\theta = 25.1^\\circ$",
       "r": "Take the inverse tangent of the unrounded slope.",
       "m": "A1",
       "rules": [
        [
         "Inverse trigonometric ratio",
         "if $\\sin\\theta = k$, then $\\theta = \\sin^{-1}k$, and the same for $\\cos$ and $\\tan$",
         "$k = \\dfrac{300}{640}$"
        ]
       ],
       "y": "The inverse runs the ratio backwards: it takes the ratio of the sides and gives the acute angle that has it."
      },
      {
       "k": "$\\tan 25^\\circ = 0.466$, very near the slope."
      }
     ],
     "ans": "Slope $0.469$, angle $25.1^\\circ$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "The car moves at $6$ m per second along the cable. How long does the trip take, to the nearest second?",
     "sol": [
      {
       "p": "Time needs the length of the cable, which is the hypotenuse."
      },
      {
       "w": "$\\sqrt{640^2 + 300^2}$",
       "r": "Use both legs.",
       "m": "M1",
       "rules": [
        [
         "Pythagorean theorem",
         "$a^2 + b^2 = c^2$, where $c$ is the hypotenuse",
         "legs $640$ and $300$"
        ]
       ],
       "y": "The squares built on the two legs have together the same area as the square on the hypotenuse: $9 + 16 = 25$."
      },
      {
       "w": "$706.8\\ldots$ m",
       "r": "Take the square root.",
       "m": "A1"
      },
      {
       "w": "$706.8 \\div 6 = 118$ seconds",
       "r": "Distance divided by speed.",
       "m": "A1"
      },
      {
       "k": "$118 \\times 6 = 708$, close to the length of the cable."
      }
     ],
     "ans": "$118$ seconds"
    },
    {
     "label": "c",
     "marks": 3,
     "text": "A viewer stands on level ground $C$, at the height of $A$, on the far side of $B$. The angle of elevation of $B$ from $C$ is $40^\\circ$. Find the angle $ABC$ and the distance $AC$.",
     "sol": [
      {
       "p": "The vertical line through $B$ makes two right triangles with the same height."
      },
      {
       "f": "[[geo auto 340 140 | poly 0,0 997.5,0 640,300 | dash 640,300 640,0 | rt 640,0 0,0 640,300 | side 640,300 640,0 300 | ang 0,0 997.5,0 640,300 25.1° | ang 997.5,0 640,300 0,0 40° | tag 0,0 w A | tag 640,300 n B | tag 997.5,0 e C]]",
       "c": "The height belongs to both triangles."
      },
      {
       "w": "$\\angle ABC = 180^\\circ - 25.1^\\circ - 40^\\circ = 114.9^\\circ$",
       "r": "The angles of the large triangle.",
       "m": "A1",
       "rules": [
        [
         "Angle sum of a triangle",
         "$A + B + C = 180^\\circ$",
         "two of them are $25.1^\\circ$ and $40^\\circ$"
        ]
       ],
       "y": "A line through one corner, parallel to the opposite side, shows the three angles fitting together into a straight line."
      },
      {
       "w": "$\\dfrac{300}{\\tan 40^\\circ} = 357.5\\ldots$ m",
       "r": "The base of the second triangle.",
       "m": "M1",
       "rules": [
        [
         "Tangent ratio",
         "$\\tan\\theta = \\dfrac{\\text{opposite}}{\\text{adjacent}}$",
         "opposite $300$, $\\theta = 40^\\circ$"
        ]
       ],
       "y": "Tangent measures the steepness of a line at angle $\\theta$: rise over run. Every right triangle with that angle has the same steepness."
      },
      {
       "w": "$AC = 640 + 357.5\\ldots = 998$ m",
       "r": "Add the two bases.",
       "m": "A1"
      },
      {
       "k": "The steeper side has the shorter base: $40^\\circ > 25.1^\\circ$ and $358 < 640$."
      }
     ],
     "ans": "$114.9^\\circ$ and $998$ m"
    }
   ],
   "marks": 8,
   "pages": [
    4,
    6,
    7
   ],
   "calc": true
  }
 ]
};
