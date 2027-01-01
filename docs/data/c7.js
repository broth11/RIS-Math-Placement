window.UNITS=window.UNITS||{};
window.UNITS.c7={
 "id": "c7",
 "no": 7,
 "title": "Trigonometry",
 "pages": [
  {
   "n": 1,
   "title": "The Pythagorean theorem",
   "skills": "7.1",
   "topic": "Right triangles",
   "uses": [],
   "goal": "Find a side of a right triangle from the other two, and test if a triangle has a right angle.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "c7-p1-m1",
     "type": "mcq",
     "kind": "Definition",
     "stem": "In $a^2 + b^2 = c^2$, which side is $c$?\n\n[[geo auto | poly 0,0 4,0 4,3 | rt 4,0 0,0 4,3 | side 4,0 0,0 b | side 4,3 4,0 a | side 0,0 4,3 c]]",
     "opts": [
      {
       "t": "The side next to the right angle",
       "fb": "Sides next to it are legs.",
       "ok": false,
       "y": "The sides that meet at the right angle are the legs."
      },
      {
       "t": "The shortest side",
       "fb": "The shortest side is a leg.",
       "ok": false,
       "y": "A leg is shorter than the side across from the right angle."
      },
      {
       "t": "The hypotenuse",
       "fb": "It is opposite the right angle and is the longest side.",
       "ok": true
      },
      {
       "t": "Either leg",
       "fb": "The legs are $a$ and $b$.",
       "ok": false,
       "y": "Those two letters are the legs."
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
     "id": "c7-p1-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "A right triangle has legs $6$ and $8$. What is the hypotenuse?\n\n[[geo auto | poly 0,0 8,0 8,6 | rt 8,0 0,0 8,6 | side 8,0 0,0 8 | side 8,6 8,0 6 | side 0,0 8,6 ?]]",
     "opts": [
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
      },
      {
       "t": "$\\sqrt{28}$",
       "fb": "Add the squares, do not subtract.",
       "ok": false,
       "y": "Subtracted the squares, which is how a leg is found."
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
     "id": "c7-p1-m3",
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
     "id": "c7-p1-m4",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Which side lengths make a right triangle?",
     "opts": [
      {
       "t": "$4, 5, 6$",
       "fb": "$16 + 25 = 41 \\ne 36$.",
       "ok": false,
       "y": "The two smaller squares come to more than the largest one."
      },
      {
       "t": "$8, 9, 10$",
       "fb": "$64 + 81 = 145 \\ne 100$.",
       "ok": false,
       "y": "The smaller squares overshoot by a long way, so no angle is a right angle."
      },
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
     "id": "c7-p1-f1",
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
     "id": "c7-p1-f2",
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
     "id": "c7-p1-f3",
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
   "title": "Sine, cosine and tangent",
   "skills": "7.2",
   "topic": "Right triangles",
   "uses": [
    1
   ],
   "goal": "Write the three ratios of an acute angle, and connect the sine of an angle with the cosine of the other acute angle.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "c7-p2-m1",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "Which ratio is $\\tan\\theta$?\n\n[[geo auto | poly 0,0 8,0 8,6 | rt 8,0 0,0 8,6 | ang 0,0 8,6 8,0 θ]]",
     "opts": [
      {
       "t": "$\\dfrac{\\text{opposite}}{\\text{adjacent}}$",
       "fb": "TOA.",
       "ok": true
      },
      {
       "t": "$\\dfrac{\\text{adjacent}}{\\text{opposite}}$",
       "fb": "This is upside down.",
       "ok": false,
       "y": "Put the legs the wrong way up. The opposite leg goes on top."
      },
      {
       "t": "$\\dfrac{\\text{adjacent}}{\\text{hypotenuse}}$",
       "fb": "That is cosine.",
       "ok": false,
       "y": "Used the hypotenuse, which gives cosine: CAH."
      },
      {
       "t": "$\\dfrac{\\text{opposite}}{\\text{hypotenuse}}$",
       "fb": "That is sine.",
       "ok": false,
       "y": "Used the hypotenuse, which gives sine: SOH."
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
     "id": "c7-p2-m2",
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
     "id": "c7-p2-m3",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "$\\sin 25^\\circ$ is equal to",
     "opts": [
      {
       "t": "$\\cos 25^\\circ$",
       "fb": "These are different sides of the same triangle.",
       "ok": false,
       "y": "Kept the same angle."
      },
      {
       "t": "$\\cos 155^\\circ$",
       "fb": "The two angles must add to $90^\\circ$, not to $180^\\circ$.",
       "ok": false,
       "y": "Used $180^\\circ$ in place of $90^\\circ$."
      },
      {
       "t": "$\\sin 65^\\circ$",
       "fb": "The sine grows when the angle grows, so these differ.",
       "ok": false,
       "y": "Changed the angle but not the ratio."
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
     "id": "c7-p2-m4",
     "type": "mcq",
     "kind": "First step",
     "stem": "Solve $\\sin(x + 10^\\circ) = \\cos 50^\\circ$, where $x$ is acute. What do you write first?",
     "opts": [
      {
       "t": "$x + 10 + 50 = 90$",
       "fb": "The two angles add to $90^\\circ$.",
       "ok": true
      },
      {
       "t": "$x + 10 + 50 = 180$",
       "fb": "The third angle of the triangle is already $90^\\circ$.",
       "ok": false,
       "y": "Used all three angles without the right angle."
      },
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
     "id": "c7-p2-f1",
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
     "id": "c7-p2-f2",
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
     "id": "c7-p2-f3",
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
   "n": 3,
   "title": "Missing sides",
   "skills": "7.3",
   "topic": "Right triangles",
   "uses": [
    2
   ],
   "goal": "Choose sine, cosine or tangent from the sides you know and want, then find a side.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "c7-p3-m1",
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
       "t": "Sine",
       "fb": "It links opposite and hypotenuse.",
       "ok": true
      },
      {
       "t": "Cosine",
       "fb": "It uses adjacent.",
       "ok": false,
       "y": "Chose CAH. Cosine links the hypotenuse to the adjacent side, not the opposite one."
      },
      {
       "t": "Tangent",
       "fb": "It does not use the hypotenuse.",
       "ok": false,
       "y": "Chose TOA. Tangent has no hypotenuse in it, so the known side cannot be used."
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
     "id": "c7-p3-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "$\\tan 40^\\circ = \\dfrac{7}{x}$. What is $x$?\n\n[[geo auto | poly 0,0 8.34,0 8.34,7 | rt 8.34,0 0,0 8.34,7 | side 8.34,0 0,0 x | side 8.34,7 8.34,0 7 | ang 0,0 8.34,7 8.34,0 40°]]",
     "opts": [
      {
       "t": "$\\dfrac{\\tan 40^\\circ}{7}$",
       "fb": "This is the reciprocal.",
       "ok": false,
       "y": "Turned the answer upside down. This is $\\dfrac1x$."
      },
      {
       "t": "$7\\tan 40^\\circ$",
       "fb": "That is for $\\tan 40^\\circ = \\tfrac x7$.",
       "ok": false,
       "y": "Multiplied as if $x$ were on top. Here $x$ is underneath, so divide by $\\tan 40^\\circ$."
      },
      {
       "t": "$\\dfrac{7}{\\tan 40^\\circ}$",
       "fb": "Multiply by $x$, then divide by $\\tan 40^\\circ$.",
       "ok": true
      },
      {
       "t": "$7 - \\tan 40^\\circ$",
       "fb": "Division is needed.",
       "ok": false,
       "y": "Subtracted. $x$ divides the $7$, so undo it by multiplying and then dividing."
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
     "id": "c7-p3-m3",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "You are about to use a calculator to find $14 \\sin 32^\\circ$. Which setting must you check first?",
     "opts": [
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
      },
      {
       "t": "Radians",
       "fb": "The given angles would be read wrongly.",
       "ok": false,
       "y": "Radians measure angles differently, so $32^\\circ$ would be read as $32$ radians."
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
     "id": "c7-p3-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "In a right triangle one angle is $50^\\circ$ and the hypotenuse is $20$ cm. A student finds that the side next to the angle is $26.1$ cm. How do you know that this is wrong?\n\n[[geo auto | poly 0,0 12.86,0 12.86,15.32 | rt 12.86,0 0,0 12.86,15.32 | side 12.86,0 0,0 x | side 0,0 12.86,15.32 20 cm | ang 0,0 12.86,0 12.86,15.32 50°]]",
     "opts": [
      {
       "t": "The answer must be a whole number",
       "fb": "Most lengths from trigonometry are not whole numbers.",
       "ok": false,
       "y": "Expected a \"nice\" answer."
      },
      {
       "t": "The side must be $10$ cm",
       "fb": "That is true only for an angle of $60^\\circ$.",
       "ok": false,
       "y": "Used a special triangle."
      },
      {
       "t": "A leg cannot be longer than the hypotenuse",
       "fb": "$26.1 > 20$, so no triangle fits.",
       "ok": true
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
     "id": "c7-p3-f1",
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
     "id": "c7-p3-f2",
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
     "id": "c7-p3-f3",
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
   "n": 4,
   "title": "Missing angles",
   "skills": "7.4",
   "topic": "Right triangles",
   "uses": [
    3
   ],
   "goal": "Use an inverse ratio to find an angle, and find all the sides and angles of a right triangle.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "c7-p4-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "If $\\tan\\theta = 2$, how do you find $\\theta$?",
     "opts": [
      {
       "t": "$\\theta = \\tan(2)$",
       "fb": "This treats $2$ as an angle.",
       "ok": false,
       "y": "Put $2$ in as an angle. The $2$ is the ratio, and the angle is what is unknown."
      },
      {
       "t": "$\\theta = \\dfrac{1}{\\tan 2}$",
       "fb": "This is a reciprocal.",
       "ok": false,
       "y": "Read $\\tan^{-1}$ as \"one over tan\". Here the $-1$ means the inverse, not a reciprocal."
      },
      {
       "t": "$\\theta = 2\\tan$",
       "fb": "This has no meaning.",
       "ok": false,
       "y": "Treated $\\tan$ as a number multiplying $\\theta$. It is a function and needs an angle."
      },
      {
       "t": "$\\theta = \\tan^{-1}(2)$",
       "fb": "The inverse tangent gives the angle.",
       "ok": true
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
     "id": "c7-p4-m2",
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
       "t": "$\\sin^{-1}\\left(\\dfrac58\\right)$",
       "fb": "Sine needs the opposite.",
       "ok": false,
       "y": "Used sine, which needs the side facing $\\theta$. The $5$ is next to $\\theta$."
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
     "id": "c7-p4-m3",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "The two acute angles of a right triangle add to",
     "opts": [
      {
       "t": "$180^\\circ$",
       "fb": "That is the whole triangle.",
       "ok": false,
       "y": "$180^\\circ$ is the total of all three angles, including the right angle."
      },
      {
       "t": "$90^\\circ$",
       "fb": "All three angles sum to $180^\\circ$.",
       "ok": true
      },
      {
       "t": "$60^\\circ$",
       "fb": "This is one angle of a special triangle.",
       "ok": false,
       "y": "$60^\\circ$ is one angle of a $30$-$60$-$90$ triangle, not two angles together."
      },
      {
       "t": "$45^\\circ$",
       "fb": "Only in no case for two angles together.",
       "ok": false,
       "y": "$45^\\circ$ is each angle only when the two legs are equal. It is not their sum."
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
     "id": "c7-p4-m4",
     "type": "mcq",
     "kind": "First step",
     "stem": "You know both legs of a right triangle, $6$ and $11$. You want all the other sides and angles. Which plan works?",
     "opts": [
      {
       "t": "Hypotenuse from $6 + 11$",
       "fb": "The straight path is shorter than the two legs together.",
       "ok": false,
       "y": "Added the legs."
      },
      {
       "t": "One angle with $\\sin^{-1}\\left(\\dfrac{6}{11}\\right)$",
       "fb": "$11$ is a leg, not the hypotenuse.",
       "ok": false,
       "y": "Took the longer leg as the hypotenuse."
      },
      {
       "t": "All three angles from $180^\\circ \\div 3$",
       "fb": "The angles are equal only in an equilateral triangle.",
       "ok": false,
       "y": "Assumed equal angles."
      },
      {
       "t": "Hypotenuse with the Pythagorean theorem, one angle with $\\tan^{-1}$, the other from $90^\\circ$",
       "fb": "Each step uses values that you have.",
       "ok": true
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
     "id": "c7-p4-f1",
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
     "id": "c7-p4-f2",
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
     "id": "c7-p4-f3",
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
   "n": 5,
   "title": "Elevation and depression",
   "skills": "7.5",
   "topic": "Right triangles",
   "uses": [
    3,
    4
   ],
   "goal": "Draw the triangle in a real situation, mark the angle from the horizontal and solve.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "c7-p5-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "An angle of depression is measured",
     "opts": [
      {
       "t": "between two objects",
       "fb": "It is from one observer.",
       "ok": false,
       "y": "The angle has its corner at one observer, not at two objects."
      },
      {
       "t": "down from the horizontal",
       "fb": "From the observer's level line.",
       "ok": true
      },
      {
       "t": "down from the vertical",
       "fb": "The reference is horizontal.",
       "ok": false,
       "y": "Measured from the vertical. That gives what is left of $90^\\circ$, not the depression."
      },
      {
       "t": "up from the ground at the object",
       "fb": "That is the elevation.",
       "ok": false,
       "y": "An angle at the object, looking up, is the angle of elevation."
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
     "id": "c7-p5-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "From a cliff, the depression to a boat is $20^\\circ$. What is the angle of elevation from the boat to the cliff top?\n\n[[geo auto 300 150 | seg 0,0 0,5 | seg 0,0 14,0 | seg 0,5 13.74,0 | dash 0,5 9,5 | ang 0,5 9,5 13.74,0 20° | dot 13.74,0 | tag 13.74,0 s boat | tag 0,5 nw cliff top]]",
     "opts": [
      {
       "t": "$40^\\circ$",
       "fb": "It is not doubled.",
       "ok": false,
       "y": "Nothing is doubled: there is one line of sight and it has one slant."
      },
      {
       "t": "$20^\\circ$",
       "fb": "Alternate angles with parallel horizontals are equal.",
       "ok": true
      },
      {
       "t": "$70^\\circ$",
       "fb": "That is the angle with the cliff face.",
       "ok": false,
       "y": "$70^\\circ$ is the angle between the line of sight and the cliff face, measured from the vertical."
      },
      {
       "t": "$160^\\circ$",
       "fb": "That is supplementary.",
       "ok": false,
       "y": "$160^\\circ$ is $180^\\circ - 20^\\circ$, the angle on the other side of the line."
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
     "id": "c7-p5-m3",
     "type": "mcq",
     "kind": "First step",
     "stem": "A tree casts a $15$ m shadow and the sun's elevation is $50^\\circ$. Which gives the height?\n\n[[geo auto | poly 0,0 15,0 15,17.876 | rt 15,0 0,0 15,17.876 | side 15,0 0,0 15 m | ang 0,0 15,17.876 15,0 50° | bold 15,0 15,17.88]]",
     "opts": [
      {
       "t": "$15\\cos 50^\\circ$",
       "fb": "That gives an adjacent side.",
       "ok": false,
       "y": "Used cosine, which needs the hypotenuse, and it is not given or wanted."
      },
      {
       "t": "$15\\sin 50^\\circ$",
       "fb": "The shadow is not the hypotenuse.",
       "ok": false,
       "y": "Used sine, which needs the hypotenuse. The shadow is a leg, not the sloping line."
      },
      {
       "t": "$\\dfrac{15}{\\tan 50^\\circ}$",
       "fb": "The division is inverted.",
       "ok": false,
       "y": "Divided. The height is on top of the ratio, so multiply by $15$."
      },
      {
       "t": "$15\\tan 50^\\circ$",
       "fb": "Height is opposite and shadow adjacent.",
       "ok": true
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
     "id": "c7-p5-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "You walk toward a tower on level ground. What happens to the angle of elevation of its top?\n\n[[geo auto 280 170 | seg 0,0 20,0 | bold 20,0 20,10 | seg 0,0 20,10 | dash 12,0 20,10 | tag 0,0 s far | tag 12,0 s near]]",
     "opts": [
      {
       "t": "It doubles when the distance is halved",
       "fb": "The tangent doubles, not the angle.",
       "ok": false,
       "y": "Used a proportion for the angle."
      },
      {
       "t": "It gets larger",
       "fb": "The height stays the same and the distance gets smaller, so the tangent grows.",
       "ok": true
      },
      {
       "t": "It stays the same",
       "fb": "Only the height of the tower stays the same.",
       "ok": false,
       "y": "Mixed up the height and the angle."
      },
      {
       "t": "It gets smaller",
       "fb": "The top looks higher when you are closer.",
       "ok": false,
       "y": "Reversed the change."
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
     "id": "c7-p5-f1",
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
     "id": "c7-p5-f2",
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
     "id": "c7-p5-f3",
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
   "n": 6,
   "title": "The unit circle and exact values",
   "skills": "7.6, N6",
   "topic": "Any angle",
   "uses": [
    2
   ],
   "goal": "Use the unit circle, reference angles and signs to find exact values.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "c7-p6-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Which point on the unit circle matches an angle of $90^\\circ$?",
     "opts": [
      {
       "t": "$(1, 0)$",
       "fb": "This is $0^\\circ$.",
       "ok": false,
       "y": "Took the starting point."
      },
      {
       "t": "$(0, -1)$",
       "fb": "This is $270^\\circ$.",
       "ok": false,
       "y": "Turned the wrong way."
      },
      {
       "t": "$(0, 1)$",
       "fb": "A quarter turn from the positive $x$-axis lands at the top.",
       "ok": true
      },
      {
       "t": "$(-1, 0)$",
       "fb": "This is $180^\\circ$.",
       "ok": false,
       "y": "Turned twice as far."
      }
     ],
     "sol": [
      {
       "p": "Turn counterclockwise from $(1, 0)$."
      },
      {
       "f": "[[geo auto 280 280 | circ 0,0 1 | arr -1.35,0 1.4,0 | arr 0,-1.35 0,1.4 | tag 1.4,0 e x | tag 0,1.4 n y | pt 0,1 ne (0, 1)]]",
       "c": ""
      },
      {
       "w": "$(\\cos 90^\\circ, \\sin 90^\\circ) = (0, 1)$",
       "r": "The top of the circle.",
       "rules": [
        [
         "Unit circle",
         "the point at angle $\\theta$ is $(\\cos\\theta, \\sin\\theta)$, and $\\tan\\theta = \\dfrac{\\sin\\theta}{\\cos\\theta}$",
         "angle $90^\\circ$"
        ]
       ],
       "y": "On a circle of radius $1$ the ratios of the triangle are its sides."
      },
      {
       "k": "The sine of a right angle is $1$."
      }
     ],
     "marks": 1
    },
    {
     "id": "c7-p6-m2",
     "type": "mcq",
     "kind": "Definition",
     "stem": "What is the reference angle of $150^\\circ$?",
     "opts": [
      {
       "t": "$210^\\circ$",
       "fb": "Do not add.",
       "ok": false,
       "y": "Added instead of subtracting."
      },
      {
       "t": "$30^\\circ$",
       "fb": "It is the acute angle to the $x$-axis: $180 - 150$.",
       "ok": true
      },
      {
       "t": "$60^\\circ$",
       "fb": "This measures to the $y$-axis.",
       "ok": false,
       "y": "Measured to the wrong axis."
      },
      {
       "t": "$150^\\circ$",
       "fb": "A reference angle is acute.",
       "ok": false,
       "y": "Left the angle unchanged."
      }
     ],
     "sol": [
      {
       "p": "Find the nearest part of the $x$-axis."
      },
      {
       "f": "[[geo auto 250 250 | circ 0,0 1 | arr -1.35,0 1.4,0 | arr 0,-1.35 0,1.4 | tag 1.4,0 e x | tag 0,1.4 n y | seg 0,0 -0.866,0.5 | pt -0.866,0.5 nw 150° | dash -0.866,0.5 -0.866,0 | ang 0,0 -0.866,0.5 -1,0 ?]]",
       "c": "The reference angle is measured to the $x$-axis."
      },
      {
       "w": "$180^\\circ - 150^\\circ = 30^\\circ$",
       "r": "The distance to the negative $x$-axis.",
       "rules": [
        [
         "Reference angle",
         "the values at $\\theta$ equal those of its reference angle, with the sign of the quadrant",
         "angle in quadrant II"
        ]
       ],
       "y": "The triangle drawn to the $x$-axis has the same side lengths, only the signs change."
      },
      {
       "k": "A reference angle of $30^\\circ$ is acute."
      }
     ],
     "marks": 1
    },
    {
     "id": "c7-p6-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "In which quadrant is $\\cos\\theta$ negative and $\\sin\\theta$ positive?",
     "opts": [
      {
       "t": "IV",
       "fb": "Cosine is positive there.",
       "ok": false,
       "y": "Swapped the signs."
      },
      {
       "t": "I",
       "fb": "Both are positive there.",
       "ok": false,
       "y": "Picked the first quadrant."
      },
      {
       "t": "III",
       "fb": "Both are negative there.",
       "ok": false,
       "y": "Both signs negative."
      },
      {
       "t": "II",
       "fb": "There $x < 0$ and $y > 0$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Cosine is the $x$-coordinate and sine the $y$-coordinate."
      },
      {
       "f": "[[geo auto 250 250 | circ 0,0 1 | arr -1.35,0 1.4,0 | arr 0,-1.35 0,1.4 | tag 1.4,0 e x | tag 0,1.4 n y | seg 0,0 -0.574,0.819 | pt -0.574,0.819 nw (−, +) | dash -0.574,0.819 -0.574,0]]",
       "c": "Cosine is the $x$-coordinate and sine is the $y$-coordinate."
      },
      {
       "w": "$x < 0$, $y > 0$ is upper left",
       "r": "Read the signs.",
       "rules": [
        [
         "Signs by quadrant",
         "all positive in I, only sine in II, only tangent in III, only cosine in IV",
         "$\\cos < 0$, $\\sin > 0$"
        ]
       ],
       "y": "Cosine has the sign of $x$, sine has the sign of $y$, and tangent has the sign of $\\dfrac yx$."
      },
      {
       "k": "An angle of $120^\\circ$ has these signs."
      }
     ],
     "marks": 1
    },
    {
     "id": "c7-p6-m4",
     "type": "mcq",
     "kind": "First step",
     "stem": "What is $\\sin 210^\\circ$?",
     "hint": "sketch",
     "opts": [
      {
       "t": "$-\\dfrac{\\sqrt3}{2}$",
       "fb": "That is the cosine.",
       "ok": false,
       "y": "Gave the other coordinate."
      },
      {
       "t": "$\\dfrac{\\sqrt3}{2}$",
       "fb": "Check the sign and the ratio.",
       "ok": false,
       "y": "Used a reference angle of $60^\\circ$."
      },
      {
       "t": "$-\\dfrac12$",
       "fb": "The reference angle is $30^\\circ$ and sine is negative in quadrant III.",
       "ok": true
      },
      {
       "t": "$\\dfrac12$",
       "fb": "The angle is below the $x$-axis.",
       "ok": false,
       "y": "Forgot the sign."
      }
     ],
     "sol": [
      {
       "p": "Use the reference angle, then decide the sign."
      },
      {
       "f": "[[geo auto 260 260 | circ 0,0 1 | arr -1.35,0 1.4,0 | arr 0,-1.35 0,1.4 | tag 1.4,0 e x | tag 0,1.4 n y | seg 0,0 -0.866,-0.5 | pt -0.866,-0.5 sw 210° | dash -0.866,-0.5 -0.866,0]]",
       "c": "The point is $30^\\circ$ past the negative $x$-axis, and its height is negative."
      },
      {
       "w": "$210 - 180 = 30^\\circ$",
       "r": "Reference angle.",
       "rules": [
        [
         "Reference angle",
         "the values at $\\theta$ equal those of its reference angle, with the sign of the quadrant",
         "quadrant III"
        ]
       ],
       "y": "The triangle drawn to the $x$-axis has the same side lengths, only the signs change."
      },
      {
       "w": "$\\sin 210^\\circ = -\\sin 30^\\circ = -\\dfrac12$",
       "r": "Sine is negative there.",
       "rules": [
        [
         "Signs by quadrant",
         "all positive in I, only sine in II, only tangent in III, only cosine in IV",
         "quadrant III"
        ]
       ],
       "y": "Cosine has the sign of $x$, sine has the sign of $y$, and tangent has the sign of $\\dfrac yx$."
      },
      {
       "k": "The point at $210^\\circ$ lies below the axis, so the value is negative."
      }
     ],
     "marks": 1
    },
    {
     "id": "c7-p6-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Exact values",
     "stem": "Give exact values.",
     "hint": "sketch",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "$\\sin 135^\\circ$ and $\\cos 135^\\circ$",
       "sol": [
        {
         "p": "Use the reference angle and the quadrant."
        },
        {
         "f": "[[geo auto 260 260 | circ 0,0 1 | arr -1.35,0 1.4,0 | arr 0,-1.35 0,1.4 | tag 1.4,0 e x | tag 0,1.4 n y | seg 0,0 -0.707,0.707 | pt -0.707,0.707 nw 135° | dash -0.707,0.707 -0.707,0]]",
         "c": "The point is $45^\\circ$ from the negative $x$-axis. Its height is positive and its $x$-value is negative."
        },
        {
         "f": "[[geo auto 250 250 | circ 0,0 1 | arr -1.35,0 1.4,0 | arr 0,-1.35 0,1.4 | tag 1.4,0 e x | tag 0,1.4 n y | seg 0,0 0.707,-0.707 | pt 0.707,-0.707 se −π/4 | dash 0.707,-0.707 0.707,0]]",
         "c": "Arcsin gives angles in the right half."
        },
        {
         "w": "Reference angle $45^\\circ$, in quadrant II",
         "r": "Find the acute angle to the axis.",
         "m": "M1",
         "rules": [
          [
           "Reference angle",
           "the values at $\\theta$ equal those of its reference angle, with the sign of the quadrant",
           "$180 - 135$"
          ]
         ],
         "y": "The triangle drawn to the $x$-axis has the same side lengths, only the signs change."
        },
        {
         "w": "$\\sin 135^\\circ = \\dfrac{\\sqrt2}{2}$, $\\cos 135^\\circ = -\\dfrac{\\sqrt2}{2}$",
         "r": "Attach the signs.",
         "m": "A1",
         "rules": [
          [
           "Signs by quadrant",
           "all positive in I, only sine in II, only tangent in III, only cosine in IV",
           "quadrant II"
          ]
         ],
         "y": "Cosine has the sign of $x$, sine has the sign of $y$, and tangent has the sign of $\\dfrac yx$."
        },
        {
         "k": "The squares of the two values add to $1$."
        }
       ],
       "ans": "$\\dfrac{\\sqrt2}{2}$ and $-\\dfrac{\\sqrt2}{2}$"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "$\\tan 135^\\circ$",
       "sol": [
        {
         "p": "Divide the two values from part (a)."
        },
        {
         "f": "[[geo auto 250 250 | circ 0,0 1 | arr -1.35,0 1.4,0 | arr 0,-1.35 0,1.4 | tag 1.4,0 e x | tag 0,1.4 n y | seg 0,0 -0.5,0.866 | pt -0.5,0.866 nw 2π/3 | dash -0.5,0.866 -0.5,0 | ang 0,0 -0.5,0.866 -1,0 π/3]]",
         "c": "Arccos gives angles in the top half. The $x$-coordinate is $-\\dfrac12$."
        },
        {
         "w": "$\\tan 135^\\circ = -1$",
         "r": "Sine over cosine.",
         "m": "A1",
         "rules": [
          [
           "Quotient identity",
           "$\\tan\\theta = \\dfrac{\\sin\\theta}{\\cos\\theta}$, $\\cot\\theta = \\dfrac{\\cos\\theta}{\\sin\\theta}$",
           "the two values from (a)"
          ]
         ],
         "y": "Divide opposite over hypotenuse by adjacent over hypotenuse and the hypotenuse cancels."
        },
        {
         "k": "The line at $135^\\circ$ has a slope of minus one."
        }
       ],
       "ans": "$-1$"
      }
     ],
     "marks": 3
    },
    {
     "id": "c7-p6-f2",
     "type": "frq",
     "level": "On-level",
     "title": "A point on the arm",
     "stem": "The terminal side of angle $\\theta$ passes through $P(-5, 12)$.\n\n[[plot -8 4 -2 14 | arr 0,0 -5,12 | pt -5,12 nw P | step 2 2]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the distance $r$ from the origin to $P$.",
       "sol": [
        {
         "p": "Use the two coordinates as legs."
        },
        {
         "f": "[[geo auto 230 200 | arr -15.6,0 15.65,0 | arr 0,-15.6 0,15.65 | tag 15.65,0 e x | tag 0,15.65 n y | poly 0,0 -5,0 -5,12 | rt -5,0 0,0 -5,12 | dot -5,12 | tag -2.5,0 s 5 | tag -5,6 w 12 | tag -2.5,6 ne r]]",
         "c": "Let $r$ be the distance from the origin. It is the hypotenuse."
        },
        {
         "w": "$r^2 = (-5)^2 + 12^2 = 169$",
         "r": "Square both coordinates.",
         "m": "M1",
         "rules": [
          [
           "Pythagorean theorem",
           "$a^2 + b^2 = c^2$, where $c$ is the hypotenuse",
           "legs $5$, $12$"
          ]
         ],
         "y": "The squares built on the two legs have together the same area as the square on the hypotenuse: $9 + 16 = 25$."
        },
        {
         "w": "$r = 13$",
         "r": "The distance is positive.",
         "m": "A1"
        },
        {
         "k": "The triple $5, 12, 13$ confirms it."
        }
       ],
       "ans": "$13$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Write down $\\sin\\theta$, $\\cos\\theta$ and $\\tan\\theta$.",
       "sol": [
        {
         "p": "Use the coordinates and $r$."
        },
        {
         "w": "$\\sin\\theta = \\dfrac{12}{13}$",
         "r": "$y$ over $r$.",
         "m": "A1",
         "rules": [
          [
           "Point on the terminal side",
           "$\\sin\\theta = \\dfrac yr$, $\\cos\\theta = \\dfrac xr$, $\\tan\\theta = \\dfrac yx$, with $r = \\sqrt{x^2 + y^2}$",
           "$y = 12$"
          ]
         ],
         "y": "Every point on the same ray makes a similar triangle, so the ratios do not depend on which point is used."
        },
        {
         "w": "$\\cos\\theta = -\\dfrac{5}{13}$",
         "r": "$x$ over $r$.",
         "m": "A1"
        },
        {
         "w": "$\\tan\\theta = -\\dfrac{12}{5}$",
         "r": "$y$ over $x$.",
         "m": "A1"
        },
        {
         "k": "Sine is positive and cosine negative, as in quadrant II."
        }
       ],
       "ans": "$\\dfrac{12}{13}$, $-\\dfrac{5}{13}$, $-\\dfrac{12}{5}$"
      }
     ],
     "marks": 5
    },
    {
     "id": "c7-p6-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "One ratio and a sign",
     "stem": "It is given that $\\sin\\theta = -\\dfrac35$ and $\\cos\\theta > 0$.",
     "hint": "sketch",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "State the quadrant and find $\\cos\\theta$ and $\\tan\\theta$.",
       "sol": [
        {
         "p": "The signs choose the quadrant. A right triangle gives the sizes."
        },
        {
         "w": "Quadrant IV",
         "r": "Sine negative, cosine positive.",
         "m": "R1",
         "rules": [
          [
           "Signs by quadrant",
           "all positive in I, only sine in II, only tangent in III, only cosine in IV",
           "$\\sin < 0$, $\\cos > 0$"
          ]
         ],
         "y": "Cosine has the sign of $x$, sine has the sign of $y$, and tangent has the sign of $\\dfrac yx$."
        },
        {
         "w": "$\\cos^2\\theta = 1 - \\dfrac{9}{25} = \\dfrac{16}{25}$, so $\\cos\\theta = \\dfrac45$",
         "r": "Use the circle equation.",
         "m": "M1",
         "rules": [
          [
           "Pythagorean identity",
           "$\\sin^2\\theta + \\cos^2\\theta = 1$, $1 + \\tan^2\\theta = \\sec^2\\theta$, $1 + \\cot^2\\theta = \\csc^2\\theta$",
           "$\\sin\\theta = -\\tfrac35$"
          ]
         ],
         "y": "The point $(\\cos\\theta, \\sin\\theta)$ is one unit from the origin."
        },
        {
         "w": "$\\tan\\theta = -\\dfrac34$",
         "r": "Divide sine by cosine.",
         "m": "A1",
         "rules": [
          [
           "Quotient identity",
           "$\\tan\\theta = \\dfrac{\\sin\\theta}{\\cos\\theta}$, $\\cot\\theta = \\dfrac{\\cos\\theta}{\\sin\\theta}$",
           "$\\sin\\theta \\div \\cos\\theta$"
          ]
         ],
         "y": "Divide opposite over hypotenuse by adjacent over hypotenuse and the hypotenuse cancels."
        },
        {
         "k": "The triangle has sides $3$, $4$ and $5$."
        }
       ],
       "ans": "IV, $\\dfrac45$, $-\\dfrac34$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find $\\sin(180^\\circ - \\theta)$ and $\\cos(180^\\circ + \\theta)$.",
       "sol": [
        {
         "p": "Picture where each related angle lands on the circle."
        },
        {
         "f": "[[geo auto 280 280 | circ 0,0 1 | arr -1.35,0 1.4,0 | arr 0,-1.35 0,1.4 | tag 1.4,0 e x | tag 0,1.4 n y | pt 0.8,-0.6 se θ | pt -0.8,-0.6 sw 180°−θ | pt -0.8,0.6 nw 180°+θ]]",
         "c": ""
        },
        {
         "w": "$\\sin(180^\\circ - \\theta) = \\sin\\theta = -\\dfrac35$",
         "r": "The height is unchanged by reflecting in the $y$-axis.",
         "m": "A1",
         "rules": [
          [
           "Unit circle",
           "the point at angle $\\theta$ is $(\\cos\\theta, \\sin\\theta)$, and $\\tan\\theta = \\dfrac{\\sin\\theta}{\\cos\\theta}$",
           "reflection in the $y$-axis"
          ]
         ],
         "y": "On a circle of radius $1$ the ratios of the triangle are its sides."
        },
        {
         "w": "$\\cos(180^\\circ + \\theta) = -\\cos\\theta = -\\dfrac45$",
         "r": "A half turn reverses both coordinates.",
         "m": "A1"
        },
        {
         "k": "Testing with $\\theta \\approx -36.9^\\circ$ gives the same two values."
        }
       ],
       "ans": "$-\\dfrac35$ and $-\\dfrac45$"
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
   "title": "The Pythagorean identity and reciprocal ratios",
   "skills": "7.2",
   "topic": "Any angle",
   "uses": [
    6
   ],
   "goal": "Use the Pythagorean identity, tangent and the reciprocal ratios to find values and simplify.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "c7-p7-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Which expression equals $1 - \\cos^2\\theta$?",
     "opts": [
      {
       "t": "$(1 - \\cos\\theta)^2$",
       "fb": "Squaring a difference gives a middle term.",
       "ok": false,
       "y": "Squared each term separately."
      },
      {
       "t": "$-\\sin^2\\theta$",
       "fb": "The identity has a plus sign, so subtracting gives a positive square.",
       "ok": false,
       "y": "Changed the sign."
      },
      {
       "t": "$\\sin\\theta$",
       "fb": "The sine has to be squared too.",
       "ok": false,
       "y": "Lost the square."
      },
      {
       "t": "$\\sin^2\\theta$",
       "fb": "The squares of sine and cosine add to $1$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Start from the identity that links the two squares, and rearrange it."
      },
      {
       "w": "$\\sin^2\\theta + \\cos^2\\theta = 1$",
       "r": "This is true for every angle.",
       "rules": [
        [
         "Pythagorean identity",
         "$\\sin^2\\theta + \\cos^2\\theta = 1$, $1 + \\tan^2\\theta = \\sec^2\\theta$, $1 + \\cot^2\\theta = \\csc^2\\theta$",
         "the point $(\\cos\\theta, \\sin\\theta)$ is $1$ from the origin"
        ]
       ],
       "y": "The point $(\\cos\\theta, \\sin\\theta)$ is one unit from the origin."
      },
      {
       "w": "$\\sin^2\\theta = 1 - \\cos^2\\theta$",
       "r": "Subtract $\\cos^2\\theta$ from both sides."
      },
      {
       "f": "[[geo auto | poly 0,0 8,0 8,6 | rt 8,0 0,0 8,6 | side 8,0 0,0 cos θ | side 8,6 8,0 sin θ | side 0,0 8,6 1 | ang 0,0 8,0 8,6 θ]]",
       "c": "In this triangle the hypotenuse is $1$."
      },
      {
       "k": "For $\\theta = 90^\\circ$ both sides are $1$, and for $\\theta = 0^\\circ$ both are $0$."
      }
     ],
     "marks": 1
    },
    {
     "id": "c7-p7-m2",
     "type": "mcq",
     "kind": "Definition",
     "stem": "What is the value of $\\sec 60^\\circ$?",
     "opts": [
      {
       "t": "$\\dfrac12$",
       "fb": "That is $\\cos 60^\\circ$ itself.",
       "ok": false,
       "y": "Forgot to take the reciprocal."
      },
      {
       "t": "$2$",
       "fb": "$\\sec 60^\\circ = \\dfrac{1}{\\cos 60^\\circ}$.",
       "ok": true
      },
      {
       "t": "$\\dfrac{2\\sqrt3}{3}$",
       "fb": "That is $\\csc 60^\\circ$.",
       "ok": false,
       "y": "Paired secant with sine."
      },
      {
       "t": "$-2$",
       "fb": "The cosine of $60^\\circ$ is positive.",
       "ok": false,
       "y": "Took a reciprocal for a negative."
      }
     ],
     "sol": [
      {
       "p": "Secant goes with cosine, not with sine."
      },
      {
       "w": "$\\sec 60^\\circ = \\dfrac{1}{\\cos 60^\\circ}$",
       "r": "Write the definition.",
       "rules": [
        [
         "Reciprocal trigonometric functions",
         "$\\csc\\theta = \\dfrac{1}{\\sin\\theta}$, $\\sec\\theta = \\dfrac{1}{\\cos\\theta}$, $\\cot\\theta = \\dfrac{1}{\\tan\\theta}$",
         "$\\theta = 60^\\circ$"
        ]
       ],
       "y": "They are names for the other three ratios of the sides, each one turned upside down."
      },
      {
       "w": "$\\dfrac{1}{1/2} = 2$",
       "r": "Dividing by one half doubles."
      },
      {
       "k": "$2 \\times \\cos 60^\\circ = 1$, as a number times its reciprocal should be."
      }
     ],
     "marks": 1
    },
    {
     "id": "c7-p7-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "$\\theta$ is acute and $\\sin\\theta = 0.6$. What is $\\cos\\theta$?",
     "opts": [
      {
       "t": "$0.8$",
       "fb": "$0.36 + 0.64 = 1$.",
       "ok": true
      },
      {
       "t": "$-0.8$",
       "fb": "The cosine of an acute angle is positive.",
       "ok": false,
       "y": "Chose the wrong sign for the quadrant."
      },
      {
       "t": "$0.4$",
       "fb": "The squares add to $1$, not the ratios.",
       "ok": false,
       "y": "Used $\\sin\\theta + \\cos\\theta = 1$."
      },
      {
       "t": "$0.64$",
       "fb": "This is $\\cos^2\\theta$.",
       "ok": false,
       "y": "Forgot the square root."
      }
     ],
     "sol": [
      {
       "p": "You know one of the two squares. Find the other, then take the square root."
      },
      {
       "w": "$\\cos^2\\theta = 1 - 0.6^2 = 0.64$",
       "r": "Substitute the sine.",
       "rules": [
        [
         "Pythagorean identity",
         "$\\sin^2\\theta + \\cos^2\\theta = 1$, $1 + \\tan^2\\theta = \\sec^2\\theta$, $1 + \\cot^2\\theta = \\csc^2\\theta$",
         "$\\sin\\theta = 0.6$"
        ]
       ],
       "y": "The point $(\\cos\\theta, \\sin\\theta)$ is one unit from the origin."
      },
      {
       "w": "$\\cos\\theta = 0.8$",
       "r": "Choose the positive root because $\\theta$ is acute.",
       "rules": [
        [
         "Signs by quadrant",
         "all positive in I, only sine in II, only tangent in III, only cosine in IV",
         "quadrant I"
        ]
       ],
       "y": "Cosine has the sign of $x$, sine has the sign of $y$, and tangent has the sign of $\\dfrac yx$."
      },
      {
       "k": "These are the sides of a $3, 4, 5$ triangle, each divided by $5$."
      }
     ],
     "marks": 1
    },
    {
     "id": "c7-p7-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "Which is the simplest form of $\\tan\\theta\\cos\\theta$, where $\\cos\\theta \\neq 0$?",
     "opts": [
      {
       "t": "$\\cot\\theta$",
       "fb": "Cotangent is $\\dfrac{\\cos\\theta}{\\sin\\theta}$.",
       "ok": false,
       "y": "Turned the fraction over."
      },
      {
       "t": "$1$",
       "fb": "Tangent and cosine are not reciprocals.",
       "ok": false,
       "y": "Treated $\\tan\\theta$ as $\\dfrac{1}{\\cos\\theta}$."
      },
      {
       "t": "$\\cos^2\\theta$",
       "fb": "Tangent has the sine on top.",
       "ok": false,
       "y": "Replaced tangent by cosine."
      },
      {
       "t": "$\\sin\\theta$",
       "fb": "The cosines divide out.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Write everything in terms of sine and cosine."
      },
      {
       "w": "$\\dfrac{\\sin\\theta}{\\cos\\theta} \\times \\cos\\theta$",
       "r": "Replace the tangent.",
       "rules": [
        [
         "Quotient identity",
         "$\\tan\\theta = \\dfrac{\\sin\\theta}{\\cos\\theta}$, $\\cot\\theta = \\dfrac{\\cos\\theta}{\\sin\\theta}$",
         "$\\tan\\theta$"
        ]
       ],
       "y": "Divide opposite over hypotenuse by adjacent over hypotenuse and the hypotenuse cancels."
      },
      {
       "w": "$\\sin\\theta$",
       "r": "Divide out the common factor $\\cos\\theta$."
      },
      {
       "k": "Try half a right angle: $1 \\times \\dfrac{\\sqrt2}{2} = \\sin 45^\\circ$."
      }
     ],
     "marks": 1
    },
    {
     "id": "c7-p7-f1",
     "type": "frq",
     "level": "Basic",
     "title": "From one ratio to the others",
     "stem": "$\\theta$ is acute and $\\cos\\theta = \\dfrac{5}{13}$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find $\\sin\\theta$.",
       "sol": [
        {
         "p": "Use the identity to find the square of the sine, then choose the sign."
        },
        {
         "w": "$\\sin^2\\theta = 1 - \\dfrac{25}{169} = \\dfrac{144}{169}$",
         "r": "Substitute the cosine.",
         "m": "M1",
         "rules": [
          [
           "Pythagorean identity",
           "$\\sin^2\\theta + \\cos^2\\theta = 1$, $1 + \\tan^2\\theta = \\sec^2\\theta$, $1 + \\cot^2\\theta = \\csc^2\\theta$",
           "$\\cos\\theta = \\dfrac{5}{13}$"
          ]
         ],
         "y": "The point $(\\cos\\theta, \\sin\\theta)$ is one unit from the origin."
        },
        {
         "w": "$\\sin\\theta = \\dfrac{12}{13}$",
         "r": "The angle is acute, so take the positive root.",
         "m": "A1"
        },
        {
         "f": "[[geo auto | poly 0,0 5,0 5,12 | rt 5,0 0,0 5,12 | side 5,0 0,0 5 | side 5,12 5,0 12 | side 0,0 5,12 13 | ang 0,0 5,0 5,12 θ]]",
         "c": ""
        },
        {
         "k": "A right triangle with sides $5$, $12$ and $13$ has these ratios, since $25 + 144 = 169$."
        }
       ],
       "ans": "$\\sin\\theta = \\dfrac{12}{13}$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find $\\tan\\theta$ and $\\csc\\theta$.",
       "sol": [
        {
         "p": "Both come from the sine and the cosine."
        },
        {
         "w": "$\\tan\\theta = \\dfrac{12/13}{5/13} = \\dfrac{12}{5}$",
         "r": "Divide the sine by the cosine.",
         "m": "A1",
         "rules": [
          [
           "Quotient identity",
           "$\\tan\\theta = \\dfrac{\\sin\\theta}{\\cos\\theta}$, $\\cot\\theta = \\dfrac{\\cos\\theta}{\\sin\\theta}$",
           "$\\sin\\theta = \\dfrac{12}{13}$, $\\cos\\theta = \\dfrac{5}{13}$"
          ]
         ],
         "y": "Divide opposite over hypotenuse by adjacent over hypotenuse and the hypotenuse cancels."
        },
        {
         "w": "$\\csc\\theta = \\dfrac{1}{\\sin\\theta} = \\dfrac{13}{12}$",
         "r": "Turn the sine over.",
         "m": "A1",
         "rules": [
          [
           "Reciprocal trigonometric functions",
           "$\\csc\\theta = \\dfrac{1}{\\sin\\theta}$, $\\sec\\theta = \\dfrac{1}{\\cos\\theta}$, $\\cot\\theta = \\dfrac{1}{\\tan\\theta}$",
           "$\\sin\\theta = \\dfrac{12}{13}$"
          ]
         ],
         "y": "They are names for the other three ratios of the sides, each one turned upside down."
        },
        {
         "k": "In the triangle, opposite over adjacent is $12$ over $5$."
        }
       ],
       "ans": "$\\tan\\theta = \\dfrac{12}{5}$, $\\csc\\theta = \\dfrac{13}{12}$"
      }
     ],
     "marks": 4
    },
    {
     "id": "c7-p7-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Simplify expressions",
     "stem": "Simplify each expression. Assume that no denominator is zero.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "$\\dfrac{1 - \\sin^2\\theta}{\\cos\\theta}$",
       "sol": [
        {
         "p": "The top looks like part of the Pythagorean identity."
        },
        {
         "w": "$\\dfrac{\\cos^2\\theta}{\\cos\\theta}$",
         "r": "Replace $1 - \\sin^2\\theta$.",
         "m": "M1",
         "rules": [
          [
           "Pythagorean identity",
           "$\\sin^2\\theta + \\cos^2\\theta = 1$, $1 + \\tan^2\\theta = \\sec^2\\theta$, $1 + \\cot^2\\theta = \\csc^2\\theta$",
           "$1 - \\sin^2\\theta = \\cos^2\\theta$"
          ]
         ],
         "y": "The point $(\\cos\\theta, \\sin\\theta)$ is one unit from the origin."
        },
        {
         "w": "$\\cos\\theta$",
         "r": "Divide out one factor of $\\cos\\theta$.",
         "m": "A1"
        },
        {
         "k": "Test the simplified form at $60^\\circ$: $\\left(1 - \\dfrac34\\right) \\div \\dfrac12 = \\dfrac12 = \\cos 60^\\circ$."
        }
       ],
       "ans": "$\\cos\\theta$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "$\\cot\\theta\\sec\\theta$",
       "sol": [
        {
         "p": "Change both factors to sine and cosine before you multiply."
        },
        {
         "w": "$\\dfrac{\\cos\\theta}{\\sin\\theta} \\times \\dfrac{1}{\\cos\\theta}$",
         "r": "Use the definitions.",
         "m": "M1A1",
         "rules": [
          [
           "Reciprocal trig functions",
           "$\\sec\\theta = \\dfrac{1}{\\cos\\theta}$, $\\csc\\theta = \\dfrac{1}{\\sin\\theta}$, $\\cot\\theta = \\dfrac{\\cos\\theta}{\\sin\\theta}$",
           "$\\cot\\theta$ and $\\sec\\theta$"
          ]
         ],
         "y": "They are undefined exactly where the function below is $0$."
        },
        {
         "w": "$\\dfrac{1}{\\sin\\theta} = \\csc\\theta$",
         "r": "Divide out $\\cos\\theta$.",
         "m": "A1"
        },
        {
         "k": "At $45^\\circ$ cotangent is $1$ and secant is $\\sqrt2$, so the product is $1 \\times \\sqrt2 = \\sqrt2 = \\csc 45^\\circ$."
        }
       ],
       "ans": "$\\csc\\theta$"
      },
      {
       "label": "c",
       "marks": 3,
       "text": "Show that $(1 + \\tan^2\\theta)\\cos^2\\theta = 1$.",
       "sol": [
        {
         "p": "Work on the left side only, and multiply out the bracket."
        },
        {
         "w": "$\\cos^2\\theta + \\tan^2\\theta\\cos^2\\theta$",
         "r": "Expand the left side.",
         "m": "M1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "$\\cos^2\\theta$ times each term"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "w": "$\\cos^2\\theta + \\dfrac{\\sin^2\\theta}{\\cos^2\\theta} \\times \\cos^2\\theta = \\cos^2\\theta + \\sin^2\\theta$",
         "r": "Replace $\\tan^2\\theta$ and simplify.",
         "m": "M1",
         "rules": [
          [
           "Quotient identity",
           "$\\tan\\theta = \\dfrac{\\sin\\theta}{\\cos\\theta}$, $\\cot\\theta = \\dfrac{\\cos\\theta}{\\sin\\theta}$",
           "$\\tan^2\\theta = \\dfrac{\\sin^2\\theta}{\\cos^2\\theta}$"
          ]
         ],
         "y": "Divide opposite over hypotenuse by adjacent over hypotenuse and the hypotenuse cancels."
        },
        {
         "w": "$= 1$, as required",
         "r": "Add the two squares.",
         "m": "A1",
         "rules": [
          [
           "Pythagorean identity",
           "$\\sin^2\\theta + \\cos^2\\theta = 1$, $1 + \\tan^2\\theta = \\sec^2\\theta$, $1 + \\cot^2\\theta = \\csc^2\\theta$",
           "$\\cos^2\\theta + \\sin^2\\theta = 1$"
          ]
         ],
         "y": "The point $(\\cos\\theta, \\sin\\theta)$ is one unit from the origin."
        },
        {
         "k": "For $\\theta = 45^\\circ$ the left side is $(1 + 1) \\times \\dfrac12 = 1$."
        }
       ],
       "ans": "Shown"
      }
     ],
     "marks": 8
    },
    {
     "id": "c7-p7-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "A sign and a proof",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "$\\sin\\theta = -\\dfrac14$ and $180^\\circ < \\theta < 270^\\circ$. Find the exact values of $\\cos\\theta$ and $\\tan\\theta$.",
       "sol": [
        {
         "p": "The identity gives the size of the cosine. The quadrant gives its sign."
        },
        {
         "w": "$\\cos^2\\theta = 1 - \\dfrac{1}{16} = \\dfrac{15}{16}$",
         "r": "Substitute the sine.",
         "m": "M1",
         "rules": [
          [
           "Pythagorean identity",
           "$\\sin^2\\theta + \\cos^2\\theta = 1$, $1 + \\tan^2\\theta = \\sec^2\\theta$, $1 + \\cot^2\\theta = \\csc^2\\theta$",
           "$\\sin\\theta = -\\dfrac14$"
          ]
         ],
         "y": "The point $(\\cos\\theta, \\sin\\theta)$ is one unit from the origin."
        },
        {
         "w": "$\\cos\\theta = -\\dfrac{\\sqrt{15}}{4}$",
         "r": "Cosine is negative in quadrant III.",
         "m": "A1",
         "rules": [
          [
           "Signs by quadrant",
           "all positive in I, only sine in II, only tangent in III, only cosine in IV",
           "quadrant III"
          ]
         ],
         "y": "Cosine has the sign of $x$, sine has the sign of $y$, and tangent has the sign of $\\dfrac yx$."
        },
        {
         "f": "[[geo auto 260 260 | circ 0,0 1 | arr -1.35,0 1.4,0 | arr 0,-1.35 0,1.4 | tag 1.4,0 e x | tag 0,1.4 n y | seg 0,0 -0.968,-0.250 | pt -0.968,-0.250 sw P | dash -0.968,-0.250 -0.968,0]]",
         "c": "$P$ is below the $x$-axis and to the left of the $y$-axis."
        },
        {
         "w": "$\\tan\\theta = \\dfrac{-1/4}{-\\sqrt{15}/4} = \\dfrac{1}{\\sqrt{15}} = \\dfrac{\\sqrt{15}}{15}$",
         "r": "Divide the sine by the cosine.",
         "m": "M1A1",
         "rules": [
          [
           "Quotient identity",
           "$\\tan\\theta = \\dfrac{\\sin\\theta}{\\cos\\theta}$, $\\cot\\theta = \\dfrac{\\cos\\theta}{\\sin\\theta}$",
           "$\\sin\\theta = -\\dfrac14$, $\\cos\\theta = -\\dfrac{\\sqrt{15}}{4}$"
          ]
         ],
         "y": "Divide opposite over hypotenuse by adjacent over hypotenuse and the hypotenuse cancels."
        },
        {
         "k": "Tangent is positive in quadrant III, and this answer is positive."
        }
       ],
       "ans": "$\\cos\\theta = -\\dfrac{\\sqrt{15}}{4}$, $\\tan\\theta = \\dfrac{\\sqrt{15}}{15}$"
      },
      {
       "label": "b",
       "marks": 4,
       "text": "Show that $\\tan\\theta + \\cot\\theta = \\sec\\theta\\csc\\theta$.",
       "sol": [
        {
         "p": "Write the left side with sine and cosine, then add the two fractions."
        },
        {
         "w": "$\\dfrac{\\sin\\theta}{\\cos\\theta} + \\dfrac{\\cos\\theta}{\\sin\\theta}$",
         "r": "Replace both ratios.",
         "m": "M1",
         "rules": [
          [
           "Quotient identity",
           "$\\tan\\theta = \\dfrac{\\sin\\theta}{\\cos\\theta}$, $\\cot\\theta = \\dfrac{\\cos\\theta}{\\sin\\theta}$",
           "$\\tan\\theta$ and $\\cot\\theta$"
          ]
         ],
         "y": "Divide opposite over hypotenuse by adjacent over hypotenuse and the hypotenuse cancels."
        },
        {
         "w": "$\\dfrac{\\sin^2\\theta + \\cos^2\\theta}{\\sin\\theta\\cos\\theta}$",
         "r": "Use the common denominator $\\sin\\theta\\cos\\theta$.",
         "m": "M1"
        },
        {
         "w": "$\\dfrac{1}{\\sin\\theta\\cos\\theta}$",
         "r": "The top is $1$.",
         "m": "A1",
         "rules": [
          [
           "Pythagorean identity",
           "$\\sin^2\\theta + \\cos^2\\theta = 1$, $1 + \\tan^2\\theta = \\sec^2\\theta$, $1 + \\cot^2\\theta = \\csc^2\\theta$",
           "the numerator"
          ]
         ],
         "y": "The point $(\\cos\\theta, \\sin\\theta)$ is one unit from the origin."
        },
        {
         "w": "$\\dfrac{1}{\\cos\\theta} \\times \\dfrac{1}{\\sin\\theta} = \\sec\\theta\\csc\\theta$, as required",
         "r": "Split the fraction.",
         "m": "A1",
         "rules": [
          [
           "Reciprocal trigonometric functions",
           "$\\csc\\theta = \\dfrac{1}{\\sin\\theta}$, $\\sec\\theta = \\dfrac{1}{\\cos\\theta}$, $\\cot\\theta = \\dfrac{1}{\\tan\\theta}$",
           "$\\sec\\theta$ and $\\csc\\theta$"
          ]
         ],
         "y": "They are names for the other three ratios of the sides, each one turned upside down."
        },
        {
         "k": "Tangent and cotangent are both $1$ at $45^\\circ$, so the left side is $2$. On the right, $\\sqrt2 \\times \\sqrt2 = 2$."
        }
       ],
       "ans": "Shown"
      }
     ],
     "marks": 8
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 8,
   "title": "Degrees and radians",
   "skills": "7.7",
   "topic": "Any angle",
   "uses": [],
   "goal": "Change angles between degrees and radians, and work with turns.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "c7-p8-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "How many radians are in $180^\\circ$?",
     "opts": [
      {
       "t": "$180$",
       "fb": "Degrees and radians are different units.",
       "ok": false,
       "y": "Kept the same number."
      },
      {
       "t": "$\\pi$",
       "fb": "Half of a full turn of $2\\pi$.",
       "ok": true
      },
      {
       "t": "$2\\pi$",
       "fb": "That is a full turn.",
       "ok": false,
       "y": "Doubled the angle."
      },
      {
       "t": "$\\dfrac{\\pi}{2}$",
       "fb": "That is a right angle.",
       "ok": false,
       "y": "Halved the angle."
      }
     ],
     "sol": [
      {
       "p": "A full turn is $2\\pi$ radians."
      },
      {
       "f": "[[geo auto 250 250 | circ 0,0 1 | arr -1.35,0 1.4,0 | arr 0,-1.35 0,1.4 | tag 1.4,0 e x | tag 0,1.4 n y | seg 0,0 1,0 | pt 1,0 ne 0 | seg 0,0 -1,0 | pt -1,0 nw π | seg 0,0 0,-1 | pt 0,-1 se 3π/2 | seg 0,0 0,1 | pt 0,1 ne π/2]]",
       "c": "A half turn is half of $2\\pi$."
      },
      {
       "w": "$360^\\circ = 2\\pi$, so $180^\\circ = \\pi$",
       "r": "Halve both.",
       "rules": [
        [
         "Degrees and radians",
         "$\\pi \\text{ rad} = 180^\\circ$",
         "half turn"
        ]
       ],
       "y": "Half a turn on the unit circle has arc length $\\pi$."
      },
      {
       "k": "Two of these make one complete circle."
      }
     ],
     "marks": 1
    },
    {
     "id": "c7-p8-m2",
     "type": "mcq",
     "kind": "First step",
     "stem": "What is $72^\\circ$ in radians?",
     "opts": [
      {
       "t": "$72\\pi$",
       "fb": "Divide by $180$ as well.",
       "ok": false,
       "y": "Multiplied by $\\pi$ only."
      },
      {
       "t": "$\\dfrac{5\\pi}{2}$",
       "fb": "The fraction is upside down.",
       "ok": false,
       "y": "Multiplied by the inverse."
      },
      {
       "t": "$\\dfrac{2\\pi}{5}$",
       "fb": "Multiply by $\\dfrac{\\pi}{180}$.",
       "ok": true
      },
      {
       "t": "$\\dfrac{\\pi}{5}$",
       "fb": "That is $36^\\circ$.",
       "ok": false,
       "y": "Halved the answer."
      }
     ],
     "sol": [
      {
       "p": "Multiply the degrees by the conversion factor."
      },
      {
       "w": "$72 \\times \\dfrac{\\pi}{180} = \\dfrac{2\\pi}{5}$",
       "r": "Simplify the fraction.",
       "rules": [
        [
         "Degrees and radians",
         "$\\pi \\text{ rad} = 180^\\circ$",
         "$72^\\circ$"
        ]
       ],
       "y": "Half a turn on the unit circle has arc length $\\pi$."
      },
      {
       "k": "Five of these angles make $2\\pi$, which is $360^\\circ$."
      }
     ],
     "marks": 1
    },
    {
     "id": "c7-p8-m3",
     "type": "mcq",
     "kind": "Definition",
     "stem": "What is $\\dfrac{5\\pi}{6}$ in degrees?",
     "opts": [
      {
       "t": "$216^\\circ$",
       "fb": "Check the fraction.",
       "ok": false,
       "y": "Turned the fraction over."
      },
      {
       "t": "$300^\\circ$",
       "fb": "That is $\\dfrac{5\\pi}{3}$.",
       "ok": false,
       "y": "Used $\\dfrac{\\pi}{3}$ as the unit."
      },
      {
       "t": "$150^\\circ$",
       "fb": "Multiply by $\\dfrac{180}{\\pi}$.",
       "ok": true
      },
      {
       "t": "$30^\\circ$",
       "fb": "That is $\\dfrac{\\pi}{6}$.",
       "ok": false,
       "y": "Dropped the $5$."
      }
     ],
     "sol": [
      {
       "p": "Use $\\pi = 180^\\circ$."
      },
      {
       "w": "$\\dfrac{5 \\times 180}{6} = 150$",
       "r": "Replace $\\pi$ by $180$.",
       "rules": [
        [
         "Degrees and radians",
         "$\\pi \\text{ rad} = 180^\\circ$",
         "$\\pi = 180^\\circ$"
        ]
       ],
       "y": "Half a turn on the unit circle has arc length $\\pi$."
      },
      {
       "f": "[[geo auto 250 250 | circ 0,0 1 | arr -1.35,0 1.4,0 | arr 0,-1.35 0,1.4 | tag 1.4,0 e x | tag 0,1.4 n y | seg 0,0 -0.866,0.5 | pt -0.866,0.5 nw 5π/6 | dash -0.866,0.5 -0.866,0 | ang 0,0 -0.866,0.5 -1,0 30°]]",
       "c": ""
      },
      {
       "k": "The angle is just under a half turn."
      }
     ],
     "marks": 1
    },
    {
     "id": "c7-p8-m4",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "Which is larger, $2$ radians or $100^\\circ$?",
     "hint": "units",
     "opts": [
      {
       "t": "They are equal",
       "fb": "$\\pi$ radians is $180^\\circ$.",
       "ok": false,
       "y": "Used $50^\\circ$ per radian."
      },
      {
       "t": "Cannot compare",
       "fb": "Both measure angles.",
       "ok": false,
       "y": "Thought the units are unrelated."
      },
      {
       "t": "$2$ radians",
       "fb": "It is about $115^\\circ$.",
       "ok": true
      },
      {
       "t": "$100^\\circ$",
       "fb": "One radian is about $57^\\circ$.",
       "ok": false,
       "y": "Read $2$ as smaller than $100$."
      }
     ],
     "sol": [
      {
       "p": "Convert to the same unit."
      },
      {
       "w": "$2 \\times \\dfrac{180}{\\pi} \\approx 114.6^\\circ$",
       "r": "Change radians to degrees.",
       "rules": [
        [
         "Degrees and radians",
         "$\\pi \\text{ rad} = 180^\\circ$",
         "$2$ radians"
        ]
       ],
       "y": "Half a turn on the unit circle has arc length $\\pi$."
      },
      {
       "f": "[[geo auto 250 250 | circ 0,0 1 | arr -1.35,0 1.4,0 | arr 0,-1.35 0,1.4 | tag 1.4,0 e x | tag 0,1.4 n y | seg 0,0 -0.416,0.909 | pt -0.416,0.909 w 2 rad | seg 0,0 -0.174,0.985 | pt -0.174,0.985 n 100°]]",
       "c": "$2$ radians is the larger turn."
      },
      {
       "k": "One radian is a little under $60^\\circ$, so two are under $120^\\circ$."
      }
     ],
     "marks": 1
    },
    {
     "id": "c7-p8-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Convert both ways",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Write $135^\\circ$ in radians, in terms of $\\pi$.",
       "sol": [
        {
         "p": "Multiply by $\\pi$ over $180$."
        },
        {
         "w": "$135 \\times \\dfrac{\\pi}{180}$",
         "r": "Use the conversion factor.",
         "m": "M1",
         "rules": [
          [
           "Degrees and radians",
           "$\\pi \\text{ rad} = 180^\\circ$",
           "$135^\\circ$"
          ]
         ],
         "y": "Half a turn on the unit circle has arc length $\\pi$."
        },
        {
         "w": "$= \\dfrac{3\\pi}{4}$",
         "r": "Cancel $45$.",
         "m": "A1"
        },
        {
         "k": "Four times this angle is $3\\pi$, which is $540^\\circ$, and that is four times $135^\\circ$."
        }
       ],
       "ans": "$\\dfrac{3\\pi}{4}$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Write $\\dfrac{7\\pi}{4}$ in degrees.",
       "sol": [
        {
         "p": "Replace $\\pi$ with $180^\\circ$."
        },
        {
         "w": "$\\dfrac{7 \\times 180}{4}$",
         "r": "Put in the angle to convert.",
         "m": "M1",
         "rules": [
          [
           "Degrees and radians",
           "$\\pi \\text{ rad} = 180^\\circ$",
           "$\\pi = 180$"
          ]
         ],
         "y": "Half a turn on the unit circle has arc length $\\pi$."
        },
        {
         "w": "$= 315^\\circ$",
         "r": "Cancel the common factor.",
         "m": "A1"
        },
        {
         "k": "This is $45^\\circ$ short of a full turn."
        }
       ],
       "ans": "$315^\\circ$"
      }
     ],
     "marks": 4
    },
    {
     "id": "c7-p8-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Turns and decimals",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "A wheel turns through $2.5$ full turns. Write the angle in radians, in terms of $\\pi$.",
       "sol": [
        {
         "p": "One full turn is $2\\pi$ radians, so scale it by the number of turns."
        },
        {
         "w": "$2.5 \\times 2\\pi$",
         "r": "Multiply the number of turns by the angle in one turn.",
         "m": "M1",
         "rules": [
          [
           "Degrees and radians",
           "$\\pi \\text{ rad} = 180^\\circ$",
           "one turn $= 360^\\circ = 2\\pi$ rad"
          ]
         ],
         "y": "Half a turn on the unit circle has arc length $\\pi$."
        },
        {
         "w": "$5\\pi$",
         "r": "Keep $\\pi$ in the answer.",
         "m": "A1"
        },
        {
         "k": "In degrees the wheel turns $900^\\circ$, and $900^\\circ \\times \\dfrac{\\pi}{180^\\circ} = 5\\pi$."
        }
       ],
       "ans": "$5\\pi$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Write $2.4$ radians in degrees.",
       "sol": [
        {
         "p": "There is no $\\pi$ in the angle. The conversion factor is still the same."
        },
        {
         "w": "$2.4 \\times \\dfrac{180^\\circ}{\\pi}$",
         "r": "Multiply by the number of degrees in one radian.",
         "m": "M1",
         "rules": [
          [
           "Degrees and radians",
           "$\\pi \\text{ rad} = 180^\\circ$",
           "$1 \\text{ rad} = \\dfrac{180^\\circ}{\\pi}$"
          ]
         ],
         "y": "Half a turn on the unit circle has arc length $\\pi$."
        },
        {
         "w": "$138^\\circ$ $(137.50\\ldots)$",
         "r": "Round to three significant figures.",
         "m": "A1"
        },
        {
         "k": "One radian is about $57^\\circ$, and $2.4 \\times 57 \\approx 137$."
        }
       ],
       "ans": "$138^\\circ$"
      }
     ],
     "marks": 4
    },
    {
     "id": "c7-p8-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Radians in a triangle",
     "stem": "The angles of a triangle, in radians, are $x$, $2x$ and $\\dfrac{\\pi}{10}$.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find $x$ in terms of $\\pi$.",
       "sol": [
        {
         "p": "The angle sum of a triangle is $180^\\circ$, which is $\\pi$ in radians."
        },
        {
         "w": "$x + 2x + \\dfrac{\\pi}{10} = \\pi$",
         "r": "Write the angle sum in radians.",
         "m": "M1",
         "rules": [
          [
           "Angle sum of a triangle",
           "$A + B + C = 180^\\circ$",
           "$x + 2x + \\dfrac{\\pi}{10} = 180^\\circ = \\pi$ rad"
          ]
         ],
         "y": "A line through one corner, parallel to the opposite side, shows the three angles fitting together into a straight line."
        },
        {
         "w": "$3x = \\dfrac{9\\pi}{10}$",
         "r": "Subtract $\\dfrac{\\pi}{10}$ from both sides.",
         "m": "M1"
        },
        {
         "w": "$x = \\dfrac{3\\pi}{10}$",
         "r": "Divide both sides by $3$.",
         "m": "A1"
        },
        {
         "k": "The angles are $\\dfrac{3\\pi}{10}$, $\\dfrac{6\\pi}{10}$ and $\\dfrac{\\pi}{10}$, and the tenths add to $10$."
        }
       ],
       "ans": "$x = \\dfrac{3\\pi}{10}$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Write the largest angle in degrees.",
       "sol": [
        {
         "p": "The largest angle is $2x$. Put $180^\\circ$ in place of $\\pi$."
        },
        {
         "w": "$2x = \\dfrac{3\\pi}{5} = \\dfrac{3 \\times 180^\\circ}{5}$",
         "r": "Double $x$ and replace $\\pi$.",
         "m": "M1",
         "rules": [
          [
           "Degrees and radians",
           "$\\pi \\text{ rad} = 180^\\circ$",
           "$\\dfrac{3\\pi}{5}$"
          ]
         ],
         "y": "Half a turn on the unit circle has arc length $\\pi$."
        },
        {
         "w": "$108^\\circ$",
         "r": "Work it out.",
         "m": "A1"
        },
        {
         "k": "The others are $54^\\circ$ and $18^\\circ$, and $108 + 54 + 18 = 180$."
        }
       ],
       "ans": "$108^\\circ$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "An angle of $\\dfrac{17\\pi}{4}$ is drawn from the positive $x$-axis. Which angle between $0$ and $2\\pi$ ends in the same place?",
       "sol": [
        {
         "p": "Full turns do not change where the angle ends, so take them away."
        },
        {
         "w": "$\\dfrac{17\\pi}{4} - 2(2\\pi) = \\dfrac{17\\pi}{4} - \\dfrac{16\\pi}{4}$",
         "r": "Subtract two full turns, written in quarters.",
         "m": "M1",
         "rules": [
          [
           "Degrees and radians",
           "$\\pi \\text{ rad} = 180^\\circ$",
           "one turn $= 2\\pi = \\dfrac{8\\pi}{4}$"
          ]
         ],
         "y": "Half a turn on the unit circle has arc length $\\pi$."
        },
        {
         "w": "$\\dfrac{\\pi}{4}$",
         "r": "This lies between $0$ and $2\\pi$.",
         "m": "A1"
        },
        {
         "k": "In degrees, $765^\\circ - 720^\\circ = 45^\\circ$."
        }
       ],
       "ans": "$\\dfrac{\\pi}{4}$"
      }
     ],
     "marks": 7
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 9,
   "title": "Arc length and sector area",
   "skills": "7.7",
   "topic": "Any angle",
   "uses": [
    8
   ],
   "goal": "Find arc lengths, sector areas and perimeters, and work back to the radius or the angle.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "c7-p9-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "An arc of a circle of radius $6$ subtends an angle of $2$ radians. How long is the arc?",
     "opts": [
      {
       "t": "$3$",
       "fb": "Multiply instead of dividing.",
       "ok": false,
       "y": "Divided the radius by the angle."
      },
      {
       "t": "$12\\pi$",
       "fb": "The angle is already in radians.",
       "ok": false,
       "y": "Multiplied by an extra $\\pi$."
      },
      {
       "t": "$12$",
       "fb": "The arc is radius times angle in radians.",
       "ok": true
      },
      {
       "t": "$36$",
       "fb": "That is the sector area.",
       "ok": false,
       "y": "Used the area expression."
      }
     ],
     "sol": [
      {
       "p": "With radians, the arc is the radius times the angle."
      },
      {
       "f": "[[geo auto | circ 0,0 6 | seg 0,0 6,0 | seg 0,0 -2.5,5.46 | arc 0,0 6,0 -2.5,5.46 | side 6,0 0,0 6 | tag 1,1 ne 2 rad]]",
       "c": ""
      },
      {
       "w": "Arc $=$ radius $\\times$ angle $= 6 \\times 2 = 12$",
       "r": "Put in the radius and angle.",
       "rules": [
        [
         "Arc length",
         "$s = r\\theta$, with $\\theta$ in radians",
         "$r = 6$, $\\theta = 2$"
        ]
       ],
       "y": "One radian is the angle whose arc is as long as the radius, so $\\theta$ radians give $\\theta$ radii of arc."
      },
      {
       "k": "Two radians is about $115^\\circ$, roughly a third of the circle, and a third of $12\\pi$ is about $12$."
      }
     ],
     "marks": 1
    },
    {
     "id": "c7-p9-m2",
     "type": "mcq",
     "kind": "Definition",
     "stem": "What is the area of a sector with radius $4$ and angle $1.5$ radians?",
     "opts": [
      {
       "t": "$9$",
       "fb": "Square the radius, not the angle.",
       "ok": false,
       "y": "Squared the angle."
      },
      {
       "t": "$24$",
       "fb": "The factor one half is needed.",
       "ok": false,
       "y": "Left out the half."
      },
      {
       "t": "$12$",
       "fb": "Half of $r^2$ times the angle.",
       "ok": true
      },
      {
       "t": "$6$",
       "fb": "That is the arc length.",
       "ok": false,
       "y": "Used $r\\theta$."
      }
     ],
     "sol": [
      {
       "p": "Use the area expression with radians."
      },
      {
       "f": "[[geo auto 220 200 | poly 0,0 4,0 3.997,0.167 3.986,0.333 3.969,0.499 3.945,0.664 3.914,0.827 3.876,0.99 3.831,1.15 3.78,1.309 3.722,1.465 3.658,1.619 3.587,1.77 3.51,1.918 3.427,2.062 3.339,2.203 3.244,2.34 3.144,2.473 3.038,2.602 2.927,2.727 2.811,2.846 2.69,2.961 2.564,3.07 2.434,3.174 2.3,3.273 2.161,3.366 2.019,3.453 1.874,3.534 1.725,3.609 1.573,3.678 1.418,3.74 1.261,3.796 1.102,3.845 0.941,3.888 0.778,3.924 0.614,3.953 0.449,3.975 0.283,3.99 | side 4,0 0,0 4 | tag 2.927,2.727 ne  | ang 0,0 4,0 0.283,3.99 1.5 | name 1.9,1.9 A]]",
       "c": "Let $A$ be the area."
      },
      {
       "w": "$A = \\dfrac12 (4^2)(1.5) = 12$",
       "r": "Put in the radius and angle.",
       "rules": [
        [
         "Sector area",
         "$A = \\dfrac12 r^2\\theta$, with $\\theta$ in radians",
         "$r = 4$, $\\theta = 1.5$"
        ]
       ],
       "y": "The sector is the fraction $\\dfrac{\\theta}{2\\pi}$ of the circle, and $\\dfrac{\\theta}{2\\pi} \\cdot \\pi r^2 = \\dfrac12 r^2 \\theta$."
      },
      {
       "k": "A full circle would be about $50$, and $1.5$ rad is about a quarter of it."
      }
     ],
     "marks": 1
    },
    {
     "id": "c7-p9-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student finds the arc of radius $10$ and angle $60^\\circ$ as $10 \\times 60 = 600$. What is wrong?",
     "opts": [
      {
       "t": "The radius must be doubled",
       "fb": "The arc uses the radius.",
       "ok": false,
       "y": "Thought the diameter is needed."
      },
      {
       "t": "The arc is $r^2\\theta$",
       "fb": "Arc length does not square the radius.",
       "ok": false,
       "y": "Mixed up with area."
      },
      {
       "t": "The answer is too small",
       "fb": "$600$ is far longer than the whole circle.",
       "ok": false,
       "y": "Ignored the size of the circle."
      },
      {
       "t": "The angle must be in radians",
       "fb": "$60^\\circ = \\dfrac{\\pi}{3}$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Compare the answer with the size of the circle."
      },
      {
       "f": "[[geo auto 220 200 | poly 0,0 10,0 9.996,0.291 9.983,0.581 9.962,0.872 9.932,1.161 9.894,1.449 9.848,1.736 9.793,2.022 9.73,2.306 9.659,2.588 9.58,2.868 9.492,3.145 9.397,3.42 9.293,3.692 9.182,3.961 9.063,4.226 8.936,4.488 8.802,4.746 8.66,5 8.511,5.25 8.355,5.495 8.192,5.736 8.021,5.972 7.844,6.202 7.66,6.428 7.47,6.648 7.274,6.862 7.071,7.071 6.862,7.274 6.648,7.47 6.428,7.66 6.202,7.844 5.972,8.021 5.736,8.192 5.495,8.355 5.25,8.511 5,8.66 | side 10,0 0,0 10 | tag 8.66,5 ne arc ? | ang 0,0 10,0 5,8.66 60°]]",
       "c": "The arc is only a little longer than the radius."
      },
      {
       "w": "Circumference $20\\pi \\approx 63$",
       "r": "The arc cannot be longer."
      },
      {
       "w": "Arc $= 10 \\times \\dfrac{\\pi}{3} \\approx 10.5$",
       "r": "Use radians.",
       "rules": [
        [
         "Arc length",
         "$s = r\\theta$, with $\\theta$ in radians",
         "angle in radians"
        ]
       ],
       "y": "One radian is the angle whose arc is as long as the radius, so $\\theta$ radians give $\\theta$ radii of arc."
      },
      {
       "k": "The arc is one sixth of the circumference."
      }
     ],
     "marks": 1
    },
    {
     "id": "c7-p9-m4",
     "type": "mcq",
     "kind": "First step",
     "stem": "To find the arc length for radius $8$ and angle $45^\\circ$, what should you do first?",
     "opts": [
      {
       "t": "Double the radius",
       "fb": "The expression uses the radius as it is.",
       "ok": false,
       "y": "Used the diameter."
      },
      {
       "t": "Change $45^\\circ$ to $\\dfrac{\\pi}{4}$",
       "fb": "The arc expression needs radians.",
       "ok": true
      },
      {
       "t": "Divide $45$ by $8$",
       "fb": "The angle and radius multiply.",
       "ok": false,
       "y": "Divided."
      },
      {
       "t": "Square the radius",
       "fb": "That is for the area.",
       "ok": false,
       "y": "Began with area."
      }
     ],
     "sol": [
      {
       "p": "The expression for arc length only works with one unit."
      },
      {
       "f": "[[geo auto 220 200 | poly 0,0 8,0 7.998,0.175 7.992,0.349 7.983,0.523 7.97,0.697 7.952,0.871 7.932,1.044 7.907,1.217 7.878,1.389 7.846,1.561 7.81,1.732 7.771,1.901 7.727,2.071 7.68,2.239 7.63,2.406 7.575,2.572 7.518,2.736 7.456,2.9 7.391,3.061 7.322,3.222 7.25,3.381 7.175,3.538 7.096,3.694 7.014,3.848 6.928,4 6.839,4.15 6.747,4.298 6.652,4.445 6.553,4.589 6.452,4.73 6.347,4.87 6.239,5.007 6.128,5.142 6.015,5.275 5.898,5.405 5.779,5.532 5.657,5.657 | side 8,0 0,0 8 | tag 7.391,3.061 ne arc ? | ang 0,0 8,0 5.657,5.657 45°]]",
       "c": ""
      },
      {
       "w": "$45^\\circ = \\dfrac{\\pi}{4}$",
       "r": "Convert.",
       "rules": [
        [
         "Degrees and radians",
         "$\\pi \\text{ rad} = 180^\\circ$",
         "$45^\\circ$"
        ]
       ],
       "y": "Half a turn on the unit circle has arc length $\\pi$."
      },
      {
       "w": "Arc $= 8 \\times \\dfrac{\\pi}{4} = 2\\pi$",
       "r": "Then multiply.",
       "rules": [
        [
         "Arc length",
         "$s = r\\theta$, with $\\theta$ in radians",
         "$r = 8$"
        ]
       ],
       "y": "One radian is the angle whose arc is as long as the radius, so $\\theta$ radians give $\\theta$ radii of arc."
      },
      {
       "k": "An eighth of the circle of radius $8$ is $2\\pi$."
      }
     ],
     "marks": 1
    },
    {
     "id": "c7-p9-f1",
     "type": "frq",
     "level": "Basic",
     "title": "An arc and a sector",
     "stem": "A sector has radius $9$ cm and angle $1.4$ radians.\n\n[[geo auto | seg 0,0 9,0 | seg 0,0 1.53,8.87 | circ 0,0 9 | part 0,0 9,0 8.4,3.2 6.9,5.8 4.6,7.7 1.53,8.87 | ang 0,0 9,0 1.53,8.87 1.4 | side 9,0 0,0 9 cm]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the arc length.",
       "sol": [
        {
         "p": "Radius times angle."
        },
        {
         "w": "Arc $= 9 \\times 1.4$",
         "r": "Put in the radius and angle.",
         "m": "M1",
         "rules": [
          [
           "Arc length",
           "$s = r\\theta$, with $\\theta$ in radians",
           "$r = 9$, $\\theta = 1.4$"
          ]
         ],
         "y": "One radian is the angle whose arc is as long as the radius, so $\\theta$ radians give $\\theta$ radii of arc."
        },
        {
         "w": "$= 12.6$ cm",
         "r": "Round to three figures.",
         "m": "A1"
        },
        {
         "k": "The circumference is about $56.5$ cm and this is under a quarter."
        }
       ],
       "ans": "$12.6$ cm"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the area of the sector.",
       "sol": [
        {
         "p": "Half of radius squared times angle."
        },
        {
         "w": "Area $= \\dfrac12 (9^2)(1.4)$",
         "r": "Put in the radius and angle.",
         "m": "M1",
         "rules": [
          [
           "Sector area",
           "$A = \\dfrac12 r^2\\theta$, with $\\theta$ in radians",
           "$r = 9$"
          ]
         ],
         "y": "The sector is the fraction $\\dfrac{\\theta}{2\\pi}$ of the circle, and $\\dfrac{\\theta}{2\\pi} \\cdot \\pi r^2 = \\dfrac12 r^2 \\theta$."
        },
        {
         "w": "$= 56.7$ cm$^2$",
         "r": "Square the radius first.",
         "m": "A1"
        },
        {
         "k": "The whole circle is about $254$ cm$^2$, so this is under a quarter."
        }
       ],
       "ans": "$56.7$ cm$^2$"
      }
     ],
     "marks": 4
    },
    {
     "id": "c7-p9-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Degrees given",
     "stem": "A sector has radius $12$ cm and angle $50^\\circ$.",
     "hint": "units",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the arc length.",
       "sol": [
        {
         "p": "Convert the angle, then multiply."
        },
        {
         "f": "[[geo auto 220 200 | poly 0,0 12,0 11.996,0.291 11.986,0.582 11.968,0.872 11.944,1.162 11.912,1.451 11.873,1.739 11.828,2.027 11.775,2.313 11.716,2.597 11.649,2.881 11.576,3.162 11.496,3.442 11.409,3.719 11.316,3.995 11.215,4.268 11.109,4.539 10.995,4.807 10.876,5.072 10.749,5.334 10.617,5.593 10.478,5.848 10.334,6.101 10.183,6.349 10.026,6.594 9.863,6.835 9.694,7.072 9.52,7.305 9.34,7.534 9.155,7.758 8.964,7.978 8.768,8.193 8.567,8.403 8.361,8.608 8.15,8.808 7.934,9.003 7.713,9.193 | side 12,0 0,0 12 cm | tag 10.876,5.072 ne arc ? | ang 0,0 12,0 7.713,9.193 50°]]",
         "c": ""
        },
        {
         "w": "$50^\\circ = \\dfrac{5\\pi}{18}$",
         "r": "Change to radians.",
         "m": "M1",
         "rules": [
          [
           "Degrees and radians",
           "$\\pi \\text{ rad} = 180^\\circ$",
           "$50^\\circ$"
          ]
         ],
         "y": "Half a turn on the unit circle has arc length $\\pi$."
        },
        {
         "w": "Arc $= 12 \\times \\dfrac{5\\pi}{18} = 10.5$ cm",
         "r": "Multiply by the radius.",
         "m": "A1"
        },
        {
         "k": "The arc is about $\\tfrac{5}{36}$ of the circumference $24\\pi$."
        }
       ],
       "ans": "$10.5$ cm"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the area of the sector.",
       "sol": [
        {
         "p": "Use the radians from part (a)."
        },
        {
         "w": "Area $= \\dfrac12 (12^2)\\left(\\dfrac{5\\pi}{18}\\right)$",
         "r": "Use the angle in radians.",
         "m": "M1",
         "rules": [
          [
           "Sector area",
           "$A = \\dfrac12 r^2\\theta$, with $\\theta$ in radians",
           "$r = 12$"
          ]
         ],
         "y": "The sector is the fraction $\\dfrac{\\theta}{2\\pi}$ of the circle, and $\\dfrac{\\theta}{2\\pi} \\cdot \\pi r^2 = \\dfrac12 r^2 \\theta$."
        },
        {
         "w": "$= 62.8$ cm$^2$",
         "r": "Round to three figures.",
         "m": "A1"
        },
        {
         "k": "It equals $20\\pi$, and $20 \\times 3.14$ is $62.8$."
        }
       ],
       "ans": "$62.8$ cm$^2$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Find the perimeter of the sector.",
       "sol": [
        {
         "p": "The boundary is two radii and the arc."
        },
        {
         "f": "[[geo auto 220 200 | poly 0,0 12,0 11.996,0.291 11.986,0.582 11.968,0.872 11.944,1.162 11.912,1.451 11.873,1.739 11.828,2.027 11.775,2.313 11.716,2.597 11.649,2.881 11.576,3.162 11.496,3.442 11.409,3.719 11.316,3.995 11.215,4.268 11.109,4.539 10.995,4.807 10.876,5.072 10.749,5.334 10.617,5.593 10.478,5.848 10.334,6.101 10.183,6.349 10.026,6.594 9.863,6.835 9.694,7.072 9.52,7.305 9.34,7.534 9.155,7.758 8.964,7.978 8.768,8.193 8.567,8.403 8.361,8.608 8.15,8.808 7.934,9.003 7.713,9.193 | side 12,0 0,0 12 cm | tag 10.876,5.072 ne 10.5 cm | ang 0,0 12,0 7.713,9.193 50° | side 0,0 7.713,9.193 12 cm]]",
         "c": "The perimeter has one arc and two radii."
        },
        {
         "w": "Perimeter $= 12 + 12 + 10.47\\ldots$",
         "r": "Add the three parts.",
         "m": "M1"
        },
        {
         "w": "$= 34.5$ cm",
         "r": "Round at the end.",
         "m": "A1",
         "rules": [
          [
           "Keep unrounded values",
           "store a value and use every digit until the final answer",
           "the arc from part (a)"
          ]
         ],
         "y": "A small rounding error grows when the number is multiplied or raised to a power."
        },
        {
         "k": "It is more than the two radii alone, $24$ cm."
        }
       ],
       "ans": "$34.5$ cm"
      }
     ],
     "marks": 6
    },
    {
     "id": "c7-p9-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Perimeter and area",
     "stem": "A sector has perimeter $30$ cm and area $50$ cm$^2$. Let $r$ be its radius and $\\theta$ its angle in radians.\n\n[[geo auto | seg 0,0 10,0 | seg 0,0 5.4,8.41 | arc 0,0 10,0 5.4,8.41 | tag 4,0 s r | tag 2,4 nw r | tag 1.2,0.6 ne θ]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Write two equations linking $r$ and $\\theta$.",
       "sol": [
        {
         "p": "Use the perimeter and the area."
        },
        {
         "w": "$2r + r\\theta = 30$",
         "r": "Two radii plus the arc.",
         "m": "A1",
         "rules": [
          [
           "Arc length",
           "$s = r\\theta$, with $\\theta$ in radians",
           "arc $r\\theta$"
          ]
         ],
         "y": "One radian is the angle whose arc is as long as the radius, so $\\theta$ radians give $\\theta$ radii of arc."
        },
        {
         "w": "$\\dfrac12 r^2 \\theta = 50$",
         "r": "The sector area.",
         "m": "A1",
         "rules": [
          [
           "Sector area",
           "$A = \\dfrac12 r^2\\theta$, with $\\theta$ in radians",
           "area $50$"
          ]
         ],
         "y": "The sector is the fraction $\\dfrac{\\theta}{2\\pi}$ of the circle, and $\\dfrac{\\theta}{2\\pi} \\cdot \\pi r^2 = \\dfrac12 r^2 \\theta$."
        },
        {
         "k": "With $r = 5$ and $\\theta = 4$, both equations hold."
        }
       ],
       "ans": "$2r + r\\theta = 30$ and $\\dfrac12 r^2\\theta = 50$"
      },
      {
       "label": "b",
       "marks": 4,
       "text": "Find the possible values of $r$ and $\\theta$.",
       "sol": [
        {
         "p": "Replace $r\\theta$ from the first equation in the second."
        },
        {
         "w": "$r\\theta = 30 - 2r$",
         "r": "Rearrange the perimeter.",
         "m": "M1"
        },
        {
         "w": "$\\dfrac12 r(30 - 2r) = 50$, so $r^2 - 15r + 50 = 0$",
         "r": "Substitute into the area.",
         "m": "M1"
        },
        {
         "w": "$(r - 5)(r - 10) = 0$, so $r = 5$ or $r = 10$",
         "r": "Factor the quadratic in $r$.",
         "m": "A1",
         "rules": [
          [
           "Factoring a trinomial",
           "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
           "$-5$ and $-10$"
          ]
         ],
         "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
        },
        {
         "w": "$(r, \\theta) = (5, 4)$ or $(10, 1)$",
         "r": "Find each angle from $\\theta = \\dfrac{30 - 2r}{r}$.",
         "m": "A1"
        },
        {
         "k": "For $r = 10$, $\\theta = 1$: perimeter $20 + 10$ and area $50$."
        }
       ],
       "ans": "$(r, \\theta) = (5, 4)$ or $(10, 1)$"
      }
     ],
     "marks": 6
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 10,
   "title": "Area of any triangle",
   "skills": "7.10",
   "topic": "Any triangle",
   "uses": [
    2
   ],
   "goal": "Find the area of a triangle from two sides and the angle between them, and work back from an area.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "c7-p10-m1",
     "type": "mcq",
     "kind": "Exam style",
     "stem": "What is the area of a triangle with sides $10$ and $12$ and an included angle of $150^\\circ$?",
     "hint": "sketch",
     "opts": [
      {
       "t": "$30$",
       "fb": "$\\dfrac12(10)(12)\\sin 150^\\circ$.",
       "ok": true
      },
      {
       "t": "$60$",
       "fb": "That forgets the sine.",
       "ok": false,
       "y": "Left out the angle."
      },
      {
       "t": "$-30\\sqrt3$",
       "fb": "Area uses the sine, not the cosine.",
       "ok": false,
       "y": "Used cosine."
      },
      {
       "t": "$120$",
       "fb": "The half and the sine are both missing.",
       "ok": false,
       "y": "Multiplied the sides."
      }
     ],
     "sol": [
      {
       "p": "Area needs two sides and the angle between them."
      },
      {
       "f": "[[geo auto 270 150 | poly 0,0 12,0 -8.66,5 | side 12,0 0,0 12 | side 0,0 -8.66,5 10 | arc 0,0 12,0 -8.66,5 | tag 0,0 s 150°]]",
       "c": "The angle is between the two known sides, so no height is needed."
      },
      {
       "w": "$\\dfrac12(10)(12)\\sin 150^\\circ = 30$",
       "r": "Substitute the values.",
       "rules": [
        [
         "Area from two sides and an angle",
         "$\\text{Area} = \\dfrac12 ab\\sin C$, where $C$ is the angle between sides $a$ and $b$",
         ""
        ]
       ],
       "y": "The height of the triangle is $b\\sin C$, so this is half of base times height."
      },
      {
       "k": "The sine of $150^\\circ$ equals the sine of $30^\\circ$, one half."
      }
     ],
     "marks": 1
    },
    {
     "id": "c7-p10-m2",
     "type": "mcq",
     "kind": "First step",
     "stem": "A triangle has sides $7$ cm, $10$ cm and $12$ cm. Which angle do you need to find its area with $\\dfrac12 (7)(10)\\sin\\theta$?\n\n[[geo auto | poly 0,0 10,0 0.24,7 | side 10,0 0,0 10 cm | side 0.24,7 10,0 12 cm | side 0,0 0.24,7 7 cm]]",
     "opts": [
      {
       "t": "The angle opposite the $12$ cm side",
       "fb": "The formula needs the angle between the two sides that you multiply.",
       "ok": true
      },
      {
       "t": "The angle opposite the $10$ cm side",
       "fb": "That angle is between the $7$ cm and $12$ cm sides.",
       "ok": false,
       "y": "Chose an angle opposite one of the two sides in the formula."
      },
      {
       "t": "Any of the three angles",
       "fb": "The angle has to match the two sides.",
       "ok": false,
       "y": "Thought that any angle works with any two sides."
      },
      {
       "t": "The angle opposite the $7$ cm side",
       "fb": "That angle is between the $10$ cm and $12$ cm sides.",
       "ok": false,
       "y": "Chose an angle opposite one of the two sides in the formula."
      }
     ],
     "sol": [
      {
       "p": "Mark the two sides in the formula. The angle has to sit where they meet."
      },
      {
       "f": "[[geo auto | poly 0,0 10,0 0.24,7 | side 10,0 0,0 10 cm | side 0,0 0.24,7 7 cm | side 0.24,7 10,0 12 cm | ang 0,0 10,0 0.24,7 θ]]",
       "c": "The $7$ cm and $10$ cm sides meet at $\\theta$, which faces the third side."
      },
      {
       "w": "$\\theta$ is opposite the $12$ cm side",
       "r": "Name the side across from the corner where the two sides meet.",
       "rules": [
        [
         "Area from two sides and an angle",
         "$\\text{Area} = \\dfrac12 ab\\sin C$, where $C$ is the angle between sides $a$ and $b$",
         "$a = 7$, $b = 10$, $C = \\theta$"
        ]
       ],
       "y": "The height of the triangle is $b\\sin C$, so this is half of base times height."
      },
      {
       "k": "The third side is the only one that does not appear in the formula, so it is the one that faces the angle."
      }
     ],
     "marks": 1
    },
    {
     "id": "c7-p10-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A triangle has area $24$ cm$^2$. Two of its sides are $8$ cm and $12$ cm. Which could be the angle between them?",
     "opts": [
      {
       "t": "$30^\\circ$ only",
       "fb": "The obtuse angle $150^\\circ$ has the same sine.",
       "ok": false,
       "y": "Kept only the angle that the calculator shows."
      },
      {
       "t": "$30^\\circ$ or $150^\\circ$",
       "fb": "$\\sin\\theta = 0.5$ has an acute and an obtuse answer.",
       "ok": true
      },
      {
       "t": "$14.5^\\circ$ or $165.5^\\circ$",
       "fb": "The formula has a factor of $\\dfrac12$.",
       "ok": false,
       "y": "Used $ab\\sin C$ and left out the half."
      },
      {
       "t": "$60^\\circ$ or $120^\\circ$",
       "fb": "These have cosine $\\pm 0.5$, not sine $0.5$.",
       "ok": false,
       "y": "Used the cosine in place of the sine."
      }
     ],
     "sol": [
      {
       "p": "Put the area and both sides in the formula. Only the sine of the angle is left."
      },
      {
       "w": "$24 = \\dfrac12 (8)(12)\\sin\\theta$",
       "r": "Write the area formula with $\\theta$ for the angle between the sides.",
       "rules": [
        [
         "Area from two sides and an angle",
         "$\\text{Area} = \\dfrac12 ab\\sin C$, where $C$ is the angle between sides $a$ and $b$",
         "$a = 8$, $b = 12$, $C = \\theta$"
        ]
       ],
       "y": "The height of the triangle is $b\\sin C$, so this is half of base times height."
      },
      {
       "w": "$\\sin\\theta = \\dfrac{24}{48} = 0.5$",
       "r": "Divide both sides by $48$."
      },
      {
       "w": "$\\theta = 30^\\circ$ or $\\theta = 180^\\circ - 30^\\circ = 150^\\circ$",
       "r": "Find the acute angle, then the obtuse angle with the same sine.",
       "rules": [
        [
         "Ambiguous case",
         "$\\sin B = k < 1$ allows $B$ and $180^\\circ - B$; keep each one with $A + B < 180^\\circ$",
         "$k = 0.5$"
        ]
       ],
       "y": "Supplementary angles have the same sine."
      },
      {
       "k": "$48\\sin 150^\\circ = 48 \\times 0.5$, which gives the area again."
      }
     ],
     "marks": 1
    },
    {
     "id": "c7-p10-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Triangle and parallelogram",
     "stem": "Two sides of a triangle are $8$ cm and $11$ cm. The angle between them is $40^\\circ$.\n\n[[geo auto | poly 0,0 11,0 6.13,5.14 | side 11,0 0,0 11 cm | side 0,0 6.13,5.14 8 cm | ang 0,0 11,0 6.13,5.14 40°]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the area of the triangle.",
       "sol": [
        {
         "p": "You know two sides and the angle between them, which is all that the area formula with sine needs."
        },
        {
         "w": "$\\text{Area} = \\dfrac12 (8)(11)\\sin 40^\\circ$",
         "r": "Substitute the two sides and the angle.",
         "m": "M1",
         "rules": [
          [
           "Area from two sides and an angle",
           "$\\text{Area} = \\dfrac12 ab\\sin C$, where $C$ is the angle between sides $a$ and $b$",
           "$a = 8$, $b = 11$, $C = 40^\\circ$"
          ]
         ],
         "y": "The height of the triangle is $b\\sin C$, so this is half of base times height."
        },
        {
         "w": "$\\text{Area} = 28.3$ $(28.282\\ldots)$ cm$^2$",
         "r": "Work out the product in degree mode.",
         "m": "A1"
        },
        {
         "k": "With a right angle the area would be $44$. A smaller angle must give less."
        }
       ],
       "ans": "$28.3$ cm$^2$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "A parallelogram has the same two sides and the same angle. Find its area.",
       "sol": [
        {
         "p": "A diagonal cuts a parallelogram into two equal triangles."
        },
        {
         "f": "[[geo auto | poly 0,0 11,0 17.13,5.14 6.13,5.14 | dash 11,0 6.13,5.14 | side 11,0 0,0 11 cm | side 0,0 6.13,5.14 8 cm | ang 0,0 11,0 6.13,5.14 40°]]",
         "c": "The dashed diagonal makes two triangles like the one in part (a)."
        },
        {
         "w": "$2 \\times 28.282\\ldots$",
         "r": "Double the area of the triangle.",
         "m": "M1",
         "rules": [
          [
           "Composite area",
           "area of the whole $=$ sum of the parts, with any cut-out taken away",
           "two equal triangles"
          ]
         ],
         "y": "Parts that do not overlap cover the shape once each."
        },
        {
         "w": "$56.6$ $(56.565\\ldots)$ cm$^2$",
         "r": "Use the unrounded value from part (a), then round.",
         "m": "A1"
        },
        {
         "k": "The height is $8\\sin 40^\\circ = 5.14$ cm, and $11 \\times 5.14 = 56.6$."
        }
       ],
       "ans": "$56.6$ cm$^2$"
      }
     ],
     "marks": 4
    },
    {
     "id": "c7-p10-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Working back from the area",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "A triangle has area $45$ m$^2$. One side is $12$ m, another is $x$ m, and the angle between them is $50^\\circ$. Find $x$.\n\n[[geo auto | poly 0,0 12,0 6.29,7.5 | side 12,0 0,0 12 m | side 0,0 6.29,7.5 x | ang 0,0 12,0 6.29,7.5 50°]]",
       "sol": [
        {
         "p": "The area is known and a side is not. Write the same formula, then solve it for $x$."
        },
        {
         "w": "$45 = \\dfrac12 (12)(x)\\sin 50^\\circ$",
         "r": "Substitute everything that is known.",
         "m": "M1",
         "rules": [
          [
           "Area from two sides and an angle",
           "$\\text{Area} = \\dfrac12 ab\\sin C$, where $C$ is the angle between sides $a$ and $b$",
           "$a = 12$, $b = x$, $C = 50^\\circ$"
          ]
         ],
         "y": "The height of the triangle is $b\\sin C$, so this is half of base times height."
        },
        {
         "w": "$x = \\dfrac{45}{6\\sin 50^\\circ}$",
         "r": "Divide both sides by $6\\sin 50^\\circ$.",
         "m": "M1"
        },
        {
         "w": "$x = 9.79$ $(9.7905\\ldots)$ m",
         "r": "Work out the bottom first, then divide.",
         "m": "A1"
        },
        {
         "k": "Put $9.79$ back in the formula: the area comes to $45.0$ m$^2$."
        }
       ],
       "ans": "$x = 9.79$ m"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "A triangle has area $52$ cm$^2$ and sides of $10$ cm and $13$ cm. Find the two possible sizes of the angle between these sides.",
       "sol": [
        {
         "p": "This time the angle is unknown. \"Two possible sizes\" is a sign that one is acute and one is obtuse."
        },
        {
         "w": "$52 = \\dfrac12 (10)(13)\\sin\\theta$, so $\\sin\\theta = 0.8$",
         "r": "Let $\\theta$ be the angle, and solve for its sine.",
         "m": "M1",
         "rules": [
          [
           "Area from two sides and an angle",
           "$\\text{Area} = \\dfrac12 ab\\sin C$, where $C$ is the angle between sides $a$ and $b$",
           "$a = 10$, $b = 13$, $C = \\theta$"
          ]
         ],
         "y": "The height of the triangle is $b\\sin C$, so this is half of base times height."
        },
        {
         "w": "$\\theta = 53.1^\\circ$ $(53.130\\ldots)$",
         "r": "Use the inverse sine.",
         "m": "A1",
         "rules": [
          [
           "Inverse trigonometric ratio",
           "if $\\sin\\theta = k$, then $\\theta = \\sin^{-1}k$, and the same for $\\cos$ and $\\tan$",
           "$k = 0.8$"
          ]
         ],
         "y": "The inverse runs the ratio backwards: it takes the ratio of the sides and gives the acute angle that has it."
        },
        {
         "w": "$\\theta = 180^\\circ - 53.130\\ldots^\\circ = 126.9^\\circ$",
         "r": "Subtract from $180^\\circ$ to get the obtuse angle.",
         "m": "A1",
         "rules": [
          [
           "Ambiguous case",
           "$\\sin B = k < 1$ allows $B$ and $180^\\circ - B$; keep each one with $A + B < 180^\\circ$",
           "$k = 0.8$"
          ]
         ],
         "y": "Supplementary angles have the same sine."
        },
        {
         "f": "[[geo auto | poly 0,0 13,0 6,8 | poly 24,0 37,0 18,8 | side 13,0 0,0 13 cm | side 0,0 6,8 10 cm | side 37,0 24,0 13 cm | name 25.4,5.9 10 cm | ang 0,0 13,0 6,8 53.1° | arc 24,0 37,0 18,8 | name 26.6,1.7 126.9° | dash 18,8 18,0 24,0]]",
         "c": "Both triangles have the base $13$ cm and the height $8$ cm."
        },
        {
         "k": "Each triangle has height $10 \\times 0.8 = 8$ cm, and half of $13 \\times 8$ is $52$."
        }
       ],
       "ans": "$53.1^\\circ$ and $126.9^\\circ$"
      }
     ],
     "marks": 6
    },
    {
     "id": "c7-p10-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "An octagon",
     "stem": "A regular octagon is drawn inside a circle with radius $6$ cm and center $O$.\n\n[[geo auto | circ 0,0 6 | poly 6,0 4.243,4.243 0,6 -4.243,4.243 -6,0 -4.243,-4.243 0,-6 4.243,-4.243 | seg 0,0 6,0 | seg 0,0 4.243,4.243 | side 6,0 0,0 6 cm | tag 0,0 sw O]]",
     "parts": [
      {
       "label": "a",
       "marks": 1,
       "text": "Find the angle at $O$ in one of the eight equal triangles.",
       "sol": [
        {
         "p": "The eight angles at $O$ are equal and make a full turn."
        },
        {
         "w": "$\\dfrac{360^\\circ}{8} = 45^\\circ$",
         "r": "Divide the full turn by the number of triangles.",
         "m": "A1",
         "rules": [
          [
           "Central angle of a regular polygon",
           "central angle $= \\dfrac{360^\\circ}{n}$",
           "$n = 8$"
          ]
         ],
         "y": "The $n$ equal triangles meet at the center, and together their angles there make one full turn."
        },
        {
         "k": "Eight angles of $45^\\circ$ add to $360^\\circ$."
        }
       ],
       "ans": "$45^\\circ$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Find the exact area of the octagon.",
       "sol": [
        {
         "p": "Two sides of each triangle are radii, and you now have the angle between them. \"Exact\" means keep the root."
        },
        {
         "w": "One triangle: $\\dfrac12 (6)(6)\\sin 45^\\circ$",
         "r": "Substitute the two radii and the angle.",
         "m": "M1",
         "rules": [
          [
           "Area from two sides and an angle",
           "$\\text{Area} = \\dfrac12 ab\\sin C$, where $C$ is the angle between sides $a$ and $b$",
           "$a = b = 6$, $C = 45^\\circ$"
          ]
         ],
         "y": "The height of the triangle is $b\\sin C$, so this is half of base times height."
        },
        {
         "w": "$18 \\times \\dfrac{\\sqrt2}{2} = 9\\sqrt2$",
         "r": "Use the exact value of $\\sin 45^\\circ$.",
         "m": "A1",
         "rules": [
          [
           "45-45-90 triangle",
           "the legs are equal, and the hypotenuse is a leg $\\times \\sqrt{2}$",
           "$\\sin 45^\\circ = \\dfrac{\\sqrt2}{2}$"
          ]
         ],
         "y": "It is half of a square cut along its diagonal, and $1^2 + 1^2 = (\\sqrt{2})^2$."
        },
        {
         "w": "$8 \\times 9\\sqrt2 = 72\\sqrt2$ cm$^2$",
         "r": "Multiply by the number of triangles.",
         "m": "A1"
        },
        {
         "k": "$72\\sqrt2 \\approx 102$, a little less than the area of the circle, $36\\pi \\approx 113$."
        }
       ],
       "ans": "$72\\sqrt2$ cm$^2$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "What percent of the circle does the octagon cover, to 1 decimal place?",
       "sol": [
        {
         "p": "Compare the two areas as part over whole."
        },
        {
         "w": "$\\dfrac{72\\sqrt2}{\\pi (6)^2} \\times 100$",
         "r": "Divide the area of the octagon by the area of the circle.",
         "m": "M1",
         "rules": [
          [
           "Area of a circle",
           "$A = \\pi r^2$, where $r$ is the radius",
           "$r = 6$"
          ]
         ],
         "y": "Cutting a circle into thin slices and fitting them together makes almost a rectangle $r$ high and $\\pi r$ long."
        },
        {
         "w": "$90.0\\%$ $(90.031\\ldots)$",
         "r": "Work out the percent and round.",
         "m": "A1"
        },
        {
         "k": "The thin gaps outside the octagon look like about one tenth of the circle."
        }
       ],
       "ans": "$90.0\\%$"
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
   "title": "The law of cosines",
   "skills": "7.9",
   "topic": "Any triangle",
   "uses": [
    2
   ],
   "goal": "Find the third side from two sides and the angle between them, or an angle from three sides.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "c7-p11-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Two sides of a triangle are $5$ and $8$, and the angle between them is $60^\\circ$. What is the third side?",
     "hint": "sketch",
     "opts": [
      {
       "t": "$\\sqrt{89}$",
       "fb": "The cosine term must be subtracted.",
       "ok": false,
       "y": "Used the right triangle relation."
      },
      {
       "t": "$\\sqrt{129}$",
       "fb": "The cosine term is subtracted, not added.",
       "ok": false,
       "y": "Added the cosine term."
      },
      {
       "t": "$7$",
       "fb": "$c^2 = 25 + 64 - 40 = 49$.",
       "ok": true
      },
      {
       "t": "$3$",
       "fb": "Sides do not subtract like this.",
       "ok": false,
       "y": "Subtracted the two sides."
      }
     ],
     "sol": [
      {
       "p": "Two sides and the angle between them call for the cosine relation."
      },
      {
       "f": "[[geo auto 230 180 | poly 0,0 8,0 2.5,4.33 | side 8,0 0,0 8 | side 0,0 2.5,4.33 5 | side 2.5,4.33 8,0 c | ang 0,0 8,0 2.5,4.33 60°]]",
       "c": "The known angle is between the two known sides, so use the law of cosines."
      },
      {
       "w": "$c^2 = 5^2 + 8^2 - 2(5)(8)\\cos 60^\\circ = 49$, so $c = 7$",
       "r": "Put the three values in.",
       "rules": [
        [
         "Law of cosines",
         "$c^2 = a^2 + b^2 - 2ab\\cos C$",
         ""
        ]
       ],
       "y": "A height splits the triangle into right triangles, and the cosine term corrects for the angle not being $90^\\circ$."
      },
      {
       "k": "The answer lies between $8 - 5$ and $8 + 5$."
      }
     ],
     "marks": 1
    },
    {
     "id": "c7-p11-m2",
     "type": "mcq",
     "kind": "First step",
     "stem": "The three sides of a triangle are $7$, $8$ and $9$. What should you do first to find the largest angle?",
     "hint": "sketch",
     "opts": [
      {
       "t": "Assume the angle is $90^\\circ$",
       "fb": "$7^2 + 8^2 \\ne 9^2$.",
       "ok": false,
       "y": "Treated it as a right triangle."
      },
      {
       "t": "Use the cosine relation with $9$ opposite the angle",
       "fb": "No angle is known yet.",
       "ok": true
      },
      {
       "t": "Use the sine relation",
       "fb": "It needs one angle and its opposite side.",
       "ok": false,
       "y": "Had no angle to start from."
      },
      {
       "t": "Divide $180^\\circ$ by three",
       "fb": "The sides differ.",
       "ok": false,
       "y": "Assumed an equilateral triangle."
      }
     ],
     "sol": [
      {
       "p": "With three sides, only the cosine relation has one unknown."
      },
      {
       "f": "[[geo auto 230 180 | poly 0,0 8,0 2,6.708 | side 8,0 0,0 8 | side 0,0 2,6.708 7 | side 2,6.708 8,0 9 | ang 0,0 8,0 2,6.708 C]]",
       "c": "The largest angle is across from the longest side."
      },
      {
       "w": "$\\cos C = \\dfrac{7^2 + 8^2 - 9^2}{2(7)(8)} = \\dfrac27$, where $C$ is the angle that faces the side $9$",
       "r": "Solve for the angle.",
       "rules": [
        [
         "Law of cosines",
         "$c^2 = a^2 + b^2 - 2ab\\cos C$",
         ""
        ]
       ],
       "y": "A height splits the triangle into right triangles, and the cosine term corrects for the angle not being $90^\\circ$."
      },
      {
       "k": "A positive cosine means the largest angle is acute."
      }
     ],
     "marks": 1
    },
    {
     "id": "c7-p11-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "In a triangle, $c^2 = 6^2 + 9^2 - 2(6)(9)\\cos 130^\\circ$. How does $c$ compare with $\\sqrt{6^2 + 9^2}$?",
     "opts": [
      {
       "t": "$c$ is shorter, because $130^\\circ$ is an obtuse angle",
       "fb": "An obtuse angle opens the sides wider, so the third side is longer.",
       "ok": false,
       "y": "Linked a wide angle with a short side."
      },
      {
       "t": "They are equal, because the last term is $0$",
       "fb": "The last term is $0$ only when the angle is $90^\\circ$.",
       "ok": false,
       "y": "Treated the triangle as a right triangle."
      },
      {
       "t": "$c$ is shorter, because a number is subtracted",
       "fb": "Look at the sign of $\\cos 130^\\circ$.",
       "ok": false,
       "y": "Did not notice that the cosine of an obtuse angle is negative."
      },
      {
       "t": "$c$ is longer, because $\\cos 130^\\circ$ is negative",
       "fb": "Subtracting a negative number adds to $c^2$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "$\\sqrt{6^2 + 9^2}$ is the third side when the angle is $90^\\circ$. Here the angle is wider than that."
      },
      {
       "w": "$\\cos 130^\\circ = -0.642\\ldots$",
       "r": "Find the sign of the cosine.",
       "rules": [
        [
         "Signs by quadrant",
         "all positive in I, only sine in II, only tangent in III, only cosine in IV",
         "$130^\\circ$ is in quadrant II"
        ]
       ],
       "y": "Cosine has the sign of $x$, sine has the sign of $y$, and tangent has the sign of $\\dfrac yx$."
      },
      {
       "w": "$c^2 = 36 + 81 + 69.4\\ldots$",
       "r": "Subtracting the negative term makes the total larger than $117$.",
       "rules": [
        [
         "Law of cosines",
         "$c^2 = a^2 + b^2 - 2ab\\cos C$",
         "$a = 6$, $b = 9$, $C = 130^\\circ$"
        ]
       ],
       "y": "A height splits the triangle into right triangles, and the cosine term corrects for the angle not being $90^\\circ$."
      },
      {
       "k": "The two lengths are $13.7$ and $10.8$, so the wide angle does give the longer side."
      }
     ],
     "marks": 1
    },
    {
     "id": "c7-p11-f1",
     "type": "frq",
     "level": "Basic",
     "title": "The third side",
     "stem": "In triangle $PQR$, $PQ = 14$ cm, $PR = 9$ cm and angle $P = 52^\\circ$.\n\n[[geo auto | poly 0,0 14,0 5.54,7.09 | side 14,0 0,0 14 cm | side 0,0 5.54,7.09 9 cm | ang 0,0 14,0 5.54,7.09 52° | tag 0,0 w P | tag 14,0 e Q | tag 5.54,7.09 n R]]",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find $QR$.",
       "sol": [
        {
         "p": "Two sides and the angle between them are known, so the law of cosines gives the side opposite that angle."
        },
        {
         "w": "$QR^2 = 14^2 + 9^2 - 2(14)(9)\\cos 52^\\circ$",
         "r": "Substitute the two sides and the angle between them.",
         "m": "M1",
         "rules": [
          [
           "Law of cosines",
           "$c^2 = a^2 + b^2 - 2ab\\cos C$",
           "$a = 14$, $b = 9$, $C = 52^\\circ$, $c = QR$"
          ]
         ],
         "y": "A height splits the triangle into right triangles, and the cosine term corrects for the angle not being $90^\\circ$."
        },
        {
         "w": "$QR^2 = 121.85\\ldots$",
         "r": "Work out the right side in one calculator entry.",
         "m": "A1"
        },
        {
         "w": "$QR = 11.0$ $(11.038\\ldots)$ cm",
         "r": "Take the square root.",
         "m": "A1"
        },
        {
         "n": "A common slip is to work out $14^2 + 9^2 - 2(14)(9)$ first and then multiply by the cosine."
        },
        {
         "k": "$QR$ is between $14 - 9 = 5$ and $14 + 9 = 23$, as the third side must be."
        }
       ],
       "ans": "$11.0$ cm"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "Find the perimeter of the triangle.",
       "sol": [
        {
         "p": "Add the three sides, using the unrounded value for $QR$."
        },
        {
         "w": "$14 + 9 + 11.038\\ldots = 34.0$ cm",
         "r": "Add all three sides.",
         "m": "A1"
        },
        {
         "k": "The new side is about $11$, and $14 + 9 + 11 = 34$."
        }
       ],
       "ans": "$34.0$ cm"
      }
     ],
     "marks": 4
    },
    {
     "id": "c7-p11-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Three sides",
     "stem": "A triangle has sides $AC = 11$, $BC = 13$ and $AB = 20$.\n\n[[geo auto | poly 0,0 20,0 8.8,6.6 | side 20,0 0,0 20 | side 0,0 8.8,6.6 11 | side 8.8,6.6 20,0 13 | tag 0,0 sw A | tag 20,0 se B | tag 8.8,6.6 n C]]",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find the largest angle.",
       "sol": [
        {
         "p": "The largest angle faces the longest side, $AB$."
        },
        {
         "w": "$\\cos C = \\dfrac{11^2 + 13^2 - 20^2}{2(11)(13)}$",
         "r": "Solve the cosine relation for the angle.",
         "m": "M1",
         "rules": [
          [
           "Law of cosines",
           "$c^2 = a^2 + b^2 - 2ab\\cos C$",
           ""
          ]
         ],
         "y": "A height splits the triangle into right triangles, and the cosine term corrects for the angle not being $90^\\circ$."
        },
        {
         "w": "$\\cos C = -\\dfrac{5}{13}$",
         "r": "Reduce the fraction.",
         "m": "A1"
        },
        {
         "w": "$C \\approx 112.6^\\circ$",
         "r": "Use inverse cosine.",
         "m": "A1"
        },
        {
         "k": "A negative cosine means the angle is obtuse."
        }
       ],
       "ans": "$112.6^\\circ$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Find the exact area.",
       "sol": [
        {
         "p": "Get the sine from the cosine, then use two sides."
        },
        {
         "w": "$\\sin C = \\sqrt{1 - \\tfrac{25}{169}} = \\dfrac{12}{13}$",
         "r": "An angle in a triangle has positive sine.",
         "m": "M1",
         "rules": [
          [
           "Pythagorean identity",
           "$\\sin^2\\theta + \\cos^2\\theta = 1$, $1 + \\tan^2\\theta = \\sec^2\\theta$, $1 + \\cot^2\\theta = \\csc^2\\theta$",
           ""
          ]
         ],
         "y": "The point $(\\cos\\theta, \\sin\\theta)$ is one unit from the origin."
        },
        {
         "w": "$\\dfrac12(11)(13)\\cdot\\dfrac{12}{13}$",
         "r": "Set up the area.",
         "m": "M1",
         "rules": [
          [
           "Area from two sides and an angle",
           "$\\text{Area} = \\dfrac12 ab\\sin C$, where $C$ is the angle between sides $a$ and $b$",
           ""
          ]
         ],
         "y": "The height of the triangle is $b\\sin C$, so this is half of base times height."
        },
        {
         "w": "$= 66$",
         "r": "Collect the like terms.",
         "m": "A1"
        },
        {
         "k": "The height from $C$ is $6.6$ and half of $20 \\times 6.6$ is $66$."
        }
       ],
       "ans": "$66$"
      }
     ],
     "marks": 6
    },
    {
     "id": "c7-p11-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Sides with a letter",
     "stem": "Two sides of a triangle are $x$ cm and $(x + 2)$ cm long. The angle between them is $60^\\circ$ and the third side is $2\\sqrt{13}$ cm.\n\n[[geo auto | poly 0,0 8,0 3,5.2 | side 8,0 0,0 x + 2 | side 3,5.2 8,0 2√13 | side 0,0 3,5.2 x | ang 0,0 8,0 3,5.2 60°]]",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Show that $x^2 + 2x - 48 = 0$.",
       "sol": [
        {
         "p": "All three sides and one angle appear, so the law of cosines links them in one equation."
        },
        {
         "w": "$\\left(2\\sqrt{13}\\right)^2 = x^2 + (x + 2)^2 - 2x(x + 2)\\cos 60^\\circ$",
         "r": "Substitute the sides and the angle.",
         "m": "M1",
         "rules": [
          [
           "Law of cosines",
           "$c^2 = a^2 + b^2 - 2ab\\cos C$",
           "$a = x$, $b = x + 2$, $C = 60^\\circ$, $c = 2\\sqrt{13}$"
          ]
         ],
         "y": "A height splits the triangle into right triangles, and the cosine term corrects for the angle not being $90^\\circ$."
        },
        {
         "w": "$52 = x^2 + x^2 + 4x + 4 - x^2 - 2x$",
         "r": "Use $\\cos 60^\\circ = \\dfrac12$ and expand the brackets.",
         "m": "A1",
         "rules": [
          [
           "Square of a binomial",
           "$(a \\pm b)^2 = a^2 \\pm 2ab + b^2$",
           "$a = x$, $b = 2$"
          ]
         ],
         "y": "The bracket times itself has four products: $a^2$, two matching products $ab$ with the same sign, and $b^2$."
        },
        {
         "w": "$x^2 + 2x - 48 = 0$",
         "r": "Collect like terms and subtract $52$ from both sides.",
         "m": "A1"
        },
        {
         "k": "$\\left(2\\sqrt{13}\\right)^2 = 4 \\times 13 = 52$, and $4 - 52 = -48$."
        }
       ],
       "ans": "$x^2 + 2x - 48 = 0$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the two sides.",
       "sol": [
        {
         "p": "Solve the quadratic, and remember that $x$ is a length."
        },
        {
         "w": "$(x + 8)(x - 6) = 0$",
         "r": "Find two numbers with product $-48$ and sum $2$.",
         "m": "M1",
         "rules": [
          [
           "Factoring a trinomial",
           "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
           "$p = 8$, $q = -6$"
          ]
         ],
         "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
        },
        {
         "w": "$x = 6$, so the sides are $6$ cm and $8$ cm",
         "r": "Reject $x = -8$, because a length is positive.",
         "m": "A1",
         "rules": [
          [
           "Zero product property",
           "if $pq = 0$, then $p = 0$ or $q = 0$",
           "the factors are $x + 8$ and $x - 6$"
          ]
         ],
         "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
        },
        {
         "k": "$36 + 64 - 48 = 52$, which is the square of the third side."
        }
       ],
       "ans": "$6$ cm and $8$ cm"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Find the exact area of the triangle.",
       "sol": [
        {
         "p": "The $60^\\circ$ angle is between the two sides from part (b)."
        },
        {
         "w": "$\\dfrac12 (6)(8)\\sin 60^\\circ$",
         "r": "Substitute the sides and the angle between them.",
         "m": "M1",
         "rules": [
          [
           "Area from two sides and an angle",
           "$\\text{Area} = \\dfrac12 ab\\sin C$, where $C$ is the angle between sides $a$ and $b$",
           "$a = 6$, $b = 8$, $C = 60^\\circ$"
          ]
         ],
         "y": "The height of the triangle is $b\\sin C$, so this is half of base times height."
        },
        {
         "w": "$24 \\times \\dfrac{\\sqrt3}{2} = 12\\sqrt3$ cm$^2$",
         "r": "Use the exact value of $\\sin 60^\\circ$.",
         "m": "A1",
         "rules": [
          [
           "30-60-90 triangle",
           "the sides facing $30^\\circ$, $60^\\circ$ and $90^\\circ$ are $k$, $k\\sqrt{3}$ and $2k$",
           "$\\sin 60^\\circ = \\dfrac{\\sqrt3}{2}$"
          ]
         ],
         "y": "It is half of an equilateral triangle of side $2k$, and the Pythagorean theorem gives its height, $k\\sqrt{3}$."
        },
        {
         "k": "$12\\sqrt3 \\approx 20.8$, less than the $24$ that a right angle would give."
        }
       ],
       "ans": "$12\\sqrt3$ cm$^2$"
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
   "title": "The law of sines",
   "skills": "7.8",
   "topic": "Any triangle",
   "uses": [
    2
   ],
   "goal": "Use a side and its opposite angle to find other sides and angles.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "c7-p12-m1",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "In triangle $ABC$, $A = 30^\\circ$, $B = 45^\\circ$ and the side opposite $A$ is $6$. What is the side opposite $B$?",
     "hint": "sketch",
     "opts": [
      {
       "t": "$9$",
       "fb": "Sides are not proportional to the angles.",
       "ok": false,
       "y": "Scaled by the angle sizes."
      },
      {
       "t": "$\\dfrac{6}{\\sqrt2}$",
       "fb": "The ratio is upside down.",
       "ok": false,
       "y": "Swapped the two sines."
      },
      {
       "t": "$3\\sqrt2$",
       "fb": "The sine of $30^\\circ$ goes underneath.",
       "ok": false,
       "y": "Multiplied by both sines."
      },
      {
       "t": "$6\\sqrt2$",
       "fb": "$\\dfrac{6\\sin 45^\\circ}{\\sin 30^\\circ}$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Each side is matched with the angle across from it."
      },
      {
       "f": "[[geo auto 260 170 | poly 0,0 11.59,0 7.35,4.243 | side 0,0 7.35,4.243 b | side 7.35,4.243 11.59,0 6 | ang 0,0 11.59,0 7.35,4.243 30° | ang 11.59,0 7.35,4.243 0,0 45° | tag 0,0 w A | tag 11.59,0 e B | tag 7.35,4.243 n C]]",
       "c": "Match each side with the angle across from it: $6$ with $30^\\circ$ and $b$ with $45^\\circ$."
      },
      {
       "w": "$\\dfrac{b}{\\sin 45^\\circ} = \\dfrac{6}{\\sin 30^\\circ}$, so $b = 6\\sqrt2$, where $b$ is the side opposite $B$",
       "r": "Set up the two ratios.",
       "rules": [
        [
         "Law of sines",
         "$\\dfrac{a}{\\sin A} = \\dfrac{b}{\\sin B} = \\dfrac{c}{\\sin C}$",
         ""
        ]
       ],
       "y": "Each ratio equals the diameter of the circle through the three corners."
      },
      {
       "k": "The larger angle faces the longer side."
      }
     ],
     "marks": 1
    },
    {
     "id": "c7-p12-m2",
     "type": "mcq",
     "kind": "First step",
     "stem": "In the triangle, you want the side $x$. What should you find first?\n\n[[geo auto | poly 0,0 13,0 4.36,8.55 | side 13,0 0,0 13 cm | side 0,0 4.36,8.55 x | ang 0,0 13,0 4.36,8.55 63° | ang 13,0 4.36,8.55 0,0 46°]]",
     "opts": [
      {
       "t": "The area of the triangle",
       "fb": "The area does not give $x$ directly.",
       "ok": false,
       "y": "Started with a formula that has too many unknowns."
      },
      {
       "t": "$x$, from $\\dfrac{x}{\\sin 46^\\circ} = \\dfrac{13}{\\sin 63^\\circ}$",
       "fb": "The $13$ cm side is not opposite the $63^\\circ$ angle.",
       "ok": false,
       "y": "Matched the side with an angle at its end instead of the angle opposite it."
      },
      {
       "t": "The third angle, $71^\\circ$",
       "fb": "It is opposite the $13$ cm side, which gives a complete pair.",
       "ok": true
      },
      {
       "t": "$x$, from the law of cosines",
       "fb": "That needs two sides, and only one is known.",
       "ok": false,
       "y": "Used the law of cosines with one known side."
      }
     ],
     "sol": [
      {
       "p": "The law of sines needs one complete pair: a side and the angle opposite it. Check whether there is one yet."
      },
      {
       "w": "$180^\\circ - 63^\\circ - 46^\\circ = 71^\\circ$",
       "r": "Find the angle opposite the $13$ cm side.",
       "rules": [
        [
         "Angle sum of a triangle",
         "$A + B + C = 180^\\circ$",
         "$A = 63^\\circ$, $B = 46^\\circ$"
        ]
       ],
       "y": "A line through one corner, parallel to the opposite side, shows the three angles fitting together into a straight line."
      },
      {
       "w": "$\\dfrac{x}{\\sin 46^\\circ} = \\dfrac{13}{\\sin 71^\\circ}$",
       "r": "Now the pair is complete, and $x$ faces $46^\\circ$.",
       "rules": [
        [
         "Law of sines",
         "$\\dfrac{a}{\\sin A} = \\dfrac{b}{\\sin B} = \\dfrac{c}{\\sin C}$",
         "$a = x$, $A = 46^\\circ$, $b = 13$, $B = 71^\\circ$"
        ]
       ],
       "y": "Each ratio equals the diameter of the circle through the three corners."
      },
      {
       "k": "This gives $x \\approx 9.9$, shorter than $13$, and $46^\\circ$ is smaller than $71^\\circ$."
      }
     ],
     "marks": 1
    },
    {
     "id": "c7-p12-m3",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "In an acute triangle, $\\dfrac{\\sin\\theta}{8} = \\dfrac{\\sin 70^\\circ}{11}$. Which is the value of $\\theta$?",
     "opts": [
      {
       "t": "$43.1^\\circ$",
       "fb": "Multiply by $8$, then use the inverse sine.",
       "ok": true
      },
      {
       "t": "$46.9^\\circ$",
       "fb": "$\\theta$ comes from the inverse sine, not the inverse cosine.",
       "ok": false,
       "y": "Used the inverse cosine."
      },
      {
       "t": "$0.683^\\circ$",
       "fb": "This is $\\sin\\theta$, not $\\theta$.",
       "ok": false,
       "y": "Stopped before using the inverse sine."
      },
      {
       "t": "$50.9^\\circ$",
       "fb": "$\\dfrac{8 \\times 70}{11}$ uses the angles instead of their sines.",
       "ok": false,
       "y": "Treated the sine as a factor that cancels."
      }
     ],
     "sol": [
      {
       "p": "The unknown is inside a sine. Get $\\sin\\theta$ alone first, then undo the sine."
      },
      {
       "w": "$\\sin\\theta = \\dfrac{8\\sin 70^\\circ}{11} = 0.6834\\ldots$",
       "r": "Multiply both sides by $8$.",
       "rules": [
        [
         "Law of sines",
         "$\\dfrac{a}{\\sin A} = \\dfrac{b}{\\sin B} = \\dfrac{c}{\\sin C}$",
         "$a = 8$, $A = \\theta$, $b = 11$, $B = 70^\\circ$"
        ]
       ],
       "y": "Each ratio equals the diameter of the circle through the three corners."
      },
      {
       "w": "$\\theta = 43.1^\\circ$",
       "r": "Use the inverse sine.",
       "rules": [
        [
         "Inverse trigonometric ratio",
         "if $\\sin\\theta = k$, then $\\theta = \\sin^{-1}k$, and the same for $\\cos$ and $\\tan$",
         "$k = 0.6834\\ldots$"
        ]
       ],
       "y": "The inverse runs the ratio backwards: it takes the ratio of the sides and gives the acute angle that has it."
      },
      {
       "k": "$8$ is shorter than $11$, so $\\theta$ has to be smaller than $70^\\circ$."
      }
     ],
     "marks": 1
    },
    {
     "id": "c7-p12-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Two sides from two angles",
     "stem": "In triangle $ABC$, $A = 48^\\circ$, $B = 71^\\circ$ and $BC = 10$ cm.\n\n[[geo auto | poly 0,0 11.77,0 8.51,9.45 | side 8.51,9.45 11.77,0 10 cm | ang 0,0 11.77,0 8.51,9.45 48° | ang 11.77,0 8.51,9.45 0,0 71° | tag 0,0 sw A | tag 11.77,0 se B | tag 8.51,9.45 n C]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find $AC$.",
       "sol": [
        {
         "p": "$BC$ is opposite angle $A$, so there is a complete pair. $AC$ is opposite angle $B$."
        },
        {
         "w": "$\\dfrac{AC}{\\sin 71^\\circ} = \\dfrac{10}{\\sin 48^\\circ}$",
         "r": "Match each side with the angle opposite it.",
         "m": "M1",
         "rules": [
          [
           "Law of sines",
           "$\\dfrac{a}{\\sin A} = \\dfrac{b}{\\sin B} = \\dfrac{c}{\\sin C}$",
           "$a = 10$, $A = 48^\\circ$, $b = AC$, $B = 71^\\circ$"
          ]
         ],
         "y": "Each ratio equals the diameter of the circle through the three corners."
        },
        {
         "w": "$AC = \\dfrac{10\\sin 71^\\circ}{\\sin 48^\\circ} = 12.7$ $(12.723\\ldots)$ cm",
         "r": "Multiply both sides by $\\sin 71^\\circ$.",
         "m": "A1"
        },
        {
         "k": "The larger angle, $71^\\circ$, is opposite the longer of these two sides."
        }
       ],
       "ans": "$12.7$ cm"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Find $AB$.",
       "sol": [
        {
         "p": "$AB$ is opposite angle $C$, which is not given yet."
        },
        {
         "w": "$C = 180^\\circ - 48^\\circ - 71^\\circ = 61^\\circ$",
         "r": "Subtract the two known angles from $180^\\circ$.",
         "m": "A1",
         "rules": [
          [
           "Angle sum of a triangle",
           "$A + B + C = 180^\\circ$",
           "$A = 48^\\circ$, $B = 71^\\circ$"
          ]
         ],
         "y": "A line through one corner, parallel to the opposite side, shows the three angles fitting together into a straight line."
        },
        {
         "w": "$AB = \\dfrac{10\\sin 61^\\circ}{\\sin 48^\\circ}$",
         "r": "Use the same known pair again.",
         "m": "M1",
         "rules": [
          [
           "Law of sines",
           "$\\dfrac{a}{\\sin A} = \\dfrac{b}{\\sin B} = \\dfrac{c}{\\sin C}$",
           "$c = AB$, $C = 61^\\circ$, $a = 10$, $A = 48^\\circ$"
          ]
         ],
         "y": "Each ratio equals the diameter of the circle through the three corners."
        },
        {
         "w": "$AB = 11.8$ $(11.769\\ldots)$ cm",
         "r": "Work out the quotient.",
         "m": "A1"
        },
        {
         "k": "In order of size, the angles $48^\\circ$, $61^\\circ$, $71^\\circ$ face $10$, $11.8$, $12.7$."
        }
       ],
       "ans": "$11.8$ cm"
      }
     ],
     "marks": 5
    },
    {
     "id": "c7-p12-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Two sightings",
     "stem": "Points $A$ and $B$ are $200$ m apart on a straight bank. The angles to a tree $C$ across the river are $52^\\circ$ at $A$ and $68^\\circ$ at $B$.\n\n[[geo auto | poly 0,0 200,0 131.8,168.7 | side 200,0 0,0 200 m | ang 0,0 200,0 131.8,168.7 52° | ang 200,0 131.8,168.7 0,0 68° | tag 0,0 sw A | tag 200,0 se B | tag 131.8,168.7 n C]]",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find the distance from $A$ to the tree.",
       "sol": [
        {
         "p": "Find the third angle, then use the sine relation."
        },
        {
         "w": "$C = 180^\\circ - 52^\\circ - 68^\\circ = 60^\\circ$",
         "r": "The angles of a triangle add to a straight angle.",
         "m": "M1"
        },
        {
         "w": "$\\dfrac{AC}{\\sin 68^\\circ} = \\dfrac{200}{\\sin 60^\\circ}$",
         "r": "Match each side with its opposite angle.",
         "m": "M1",
         "rules": [
          [
           "Law of sines",
           "$\\dfrac{a}{\\sin A} = \\dfrac{b}{\\sin B} = \\dfrac{c}{\\sin C}$",
           ""
          ]
         ],
         "y": "Each ratio equals the diameter of the circle through the three corners."
        },
        {
         "w": "$AC \\approx 214$ m",
         "r": "Work out the value.",
         "m": "A1"
        },
        {
         "k": "The largest angle, $68^\\circ$, faces the longest side."
        }
       ],
       "ans": "$214$ m"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the width of the river, the distance from $C$ to the line $AB$.",
       "sol": [
        {
         "p": "Drop a height from the tree to the bank."
        },
        {
         "f": "[[geo auto 230 210 | poly 0,0 200,0 131.8,168.7 | dash 131.8,0 131.8,168.7 | rt 131.8,0 200,0 131.8,168.7 | side 0,0 131.8,168.7 214 m | ang 0,0 200,0 131.8,168.7 52° | tag 131.8,75 e ? | tag 0,0 sw A | tag 200,0 se B | tag 131.8,168.7 n C]]",
         "c": "The width is the side opposite $52^\\circ$ in the left right triangle."
        },
        {
         "w": "Width $= AC\\sin 52^\\circ$",
         "r": "Use the right triangle below $C$.",
         "m": "M1",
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
         "w": "$\\approx 169$ m",
         "r": "Evaluate with the unrounded length.",
         "m": "A1"
        },
        {
         "k": "The width is shorter than the slanted distance."
        }
       ],
       "ans": "$169$ m"
      }
     ],
     "marks": 5
    },
    {
     "id": "c7-p12-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "A tower from two places",
     "stem": "From a point $A$ on level ground, the angle of elevation of the top $T$ of a tower is $28^\\circ$. From $B$, which is $60$ m closer to the tower, it is $41^\\circ$. The foot of the tower is $F$.\n\n[[geo auto | poly 0,0 154.5,0 154.5,82.15 | seg 60,0 154.5,82.15 | rt 154.5,0 0,0 154.5,82.15 | side 60,0 0,0 60 m | ang 0,0 154.5,0 154.5,82.15 28° | ang 60,0 154.5,0 154.5,82.15 41° | tag 0,0 sw A | tag 60,0 s B | tag 154.5,0 se F | tag 154.5,82.15 ne T]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Show that angle $ATB = 13^\\circ$.",
       "sol": [
        {
         "p": "Look at triangle $ABT$. Its angle at $B$ is on a straight line with $41^\\circ$."
        },
        {
         "w": "$\\angle ABT = 180^\\circ - 41^\\circ = 139^\\circ$",
         "r": "Subtract from a straight angle.",
         "m": "M1",
         "rules": [
          [
           "Angles on a straight line",
           "angles side by side on a straight line add to $180^\\circ$",
           "one angle is $41^\\circ$"
          ]
         ],
         "y": "A straight line is half of a full turn of $360^\\circ$."
        },
        {
         "w": "$\\angle ATB = 180^\\circ - 28^\\circ - 139^\\circ = 13^\\circ$",
         "r": "Use the angles of triangle $ABT$.",
         "m": "A1",
         "rules": [
          [
           "Angle sum of a triangle",
           "$A + B + C = 180^\\circ$",
           "$A = 28^\\circ$, $B = 139^\\circ$"
          ]
         ],
         "y": "A line through one corner, parallel to the opposite side, shows the three angles fitting together into a straight line."
        },
        {
         "k": "The exterior angle at $B$ equals the two far angles together: $28^\\circ + 13^\\circ = 41^\\circ$."
        }
       ],
       "ans": "$\\angle ATB = 13^\\circ$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Find the distance $BT$.",
       "sol": [
        {
         "p": "In triangle $ABT$, the $60$ m side is opposite $13^\\circ$. That is the complete pair."
        },
        {
         "w": "$\\dfrac{BT}{\\sin 28^\\circ} = \\dfrac{60}{\\sin 13^\\circ}$",
         "r": "$BT$ is opposite the $28^\\circ$ angle at $A$.",
         "m": "M1",
         "rules": [
          [
           "Law of sines",
           "$\\dfrac{a}{\\sin A} = \\dfrac{b}{\\sin B} = \\dfrac{c}{\\sin C}$",
           "$a = BT$, $A = 28^\\circ$, $b = 60$, $B = 13^\\circ$"
          ]
         ],
         "y": "Each ratio equals the diameter of the circle through the three corners."
        },
        {
         "w": "$BT = \\dfrac{60\\sin 28^\\circ}{\\sin 13^\\circ}$",
         "r": "Multiply both sides by $\\sin 28^\\circ$.",
         "m": "M1"
        },
        {
         "w": "$BT = 125$ $(125.21\\ldots)$ m",
         "r": "Work out the quotient.",
         "m": "A1"
        },
        {
         "k": "$28^\\circ$ is a little more than twice $13^\\circ$, and $125$ is a little more than twice $60$."
        }
       ],
       "ans": "$125$ m"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Find the height of the tower.",
       "sol": [
        {
         "p": "Triangle $BFT$ has a right angle, and you now know its hypotenuse."
        },
        {
         "w": "$FT = 125.21\\ldots \\times \\sin 41^\\circ$",
         "r": "The height is opposite the $41^\\circ$ angle.",
         "m": "M1",
         "rules": [
          [
           "Sine ratio",
           "$\\sin\\theta = \\dfrac{\\text{opposite}}{\\text{hypotenuse}}$",
           "$\\theta = 41^\\circ$, hypotenuse $BT$, opposite $FT$"
          ]
         ],
         "y": "Right triangles with the same acute angle are similar, so this ratio of sides is the same in all of them, whatever their size."
        },
        {
         "w": "$FT = 82.2$ $(82.151\\ldots)$ m",
         "r": "Use the unrounded length.",
         "m": "A1"
        },
        {
         "k": "$BF = \\dfrac{82.15}{\\tan 41^\\circ} = 94.5$ m, and $\\dfrac{82.15}{60 + 94.5}$ is $\\tan 28^\\circ$."
        }
       ],
       "ans": "$82.2$ m"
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
   "id": "c7-a-s-m1",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "A right triangle has a hypotenuse of $10$ cm and one leg of $4$ cm. What is the other leg?\n\n[[geo auto | poly 0,0 9.165,0 9.165,4 | rt 9.165,0 0,0 9.165,4 | side 9.165,0 0,0 x | side 9.165,4 9.165,0 4 cm | side 0,0 9.165,4 10 cm]]",
   "opts": [
    {
     "t": "$\\sqrt{84}$ cm",
     "fb": "$10^2 - 4^2 = 84$.",
     "ok": true
    },
    {
     "t": "$\\sqrt{116}$ cm",
     "fb": "This is longer than the hypotenuse.",
     "ok": false,
     "y": "Added the squares in place of subtracting."
    },
    {
     "t": "$6$ cm",
     "fb": "The squares are subtracted, not the lengths.",
     "ok": false,
     "y": "Subtracted before squaring."
    },
    {
     "t": "$84$ cm",
     "fb": "Take the square root at the end.",
     "ok": false,
     "y": "Stopped at the square."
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
   "id": "c7-a-s-m2",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "In a right triangle with acute angles $P$ and $Q$, $\\cos P = 0.28$. Which value do you also know at once?",
   "opts": [
    {
     "t": "$\\tan Q = 0.28$",
     "fb": "The tangent does not use the hypotenuse.",
     "ok": false,
     "y": "Mixed up the ratios."
    },
    {
     "t": "$\\cos Q = 0.28$",
     "fb": "Then $P$ and $Q$ would be equal.",
     "ok": false,
     "y": "Changed the angle but not the ratio."
    },
    {
     "t": "$\\sin P = 0.28$",
     "fb": "The sine and cosine of $P$ use different legs.",
     "ok": false,
     "y": "Kept the same angle."
    },
    {
     "t": "$\\sin Q = 0.28$",
     "fb": "The side next to $P$ is opposite $Q$.",
     "ok": true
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
    2
   ],
   "calc": false
  },
  {
   "id": "c7-a-s-m3",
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
     "t": "$7\\tan 25^\\circ$",
     "fb": "Opposite $=$ adjacent $\\times \\tan$.",
     "ok": true
    },
    {
     "t": "$7\\sin 25^\\circ$",
     "fb": "That needs the hypotenuse.",
     "ok": false,
     "y": "Sine needs the hypotenuse, and $7$ is a leg."
    },
    {
     "t": "$7\\cos 25^\\circ$",
     "fb": "That gives an adjacent side from a hypotenuse.",
     "ok": false,
     "y": "Cosine links the hypotenuse to the adjacent leg, and there is no hypotenuse here."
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
    3
   ],
   "calc": true
  },
  {
   "id": "c7-a-s-m4",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "If $\\sin\\theta = 0.5$ and $\\theta$ is acute, then $\\theta =$",
   "opts": [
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
    },
    {
     "t": "$30^\\circ$",
     "fb": "$\\sin^{-1}(0.5)$.",
     "ok": true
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
    4
   ],
   "calc": true
  },
  {
   "id": "c7-a-s-m5",
   "type": "mcq",
   "kind": "First step",
   "stem": "An angle of elevation is $40^\\circ$ from $20$ m away. The height is\n\n[[geo auto | poly 0,0 20,0 20,16.782 | rt 20,0 0,0 20,16.782 | side 20,0 0,0 20 m | side 20,16.782 20,0 h | ang 0,0 20,16.782 20,0 40°]]",
   "opts": [
    {
     "t": "$20\\sin 40^\\circ$",
     "fb": "The distance is not the hypotenuse.",
     "ok": false,
     "y": "Sine needs the hypotenuse, and the $20$ m is along the ground."
    },
    {
     "t": "$20\\cos 40^\\circ$",
     "fb": "This is not the height.",
     "ok": false,
     "y": "Cosine gives a side next to the angle, not the height facing it."
    },
    {
     "t": "$20\\tan 40^\\circ$",
     "fb": "Height over distance.",
     "ok": true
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
    5
   ],
   "calc": true
  },
  {
   "id": "c7-a-s-m6",
   "type": "mcq",
   "kind": "Definition",
   "stem": "What is $\\cos 300^\\circ$?",
   "opts": [
    {
     "t": "$\\dfrac12$",
     "fb": "Reference angle $60^\\circ$ and cosine is positive in quadrant IV.",
     "ok": true
    },
    {
     "t": "$-\\dfrac{\\sqrt3}{2}$",
     "fb": "That is $\\sin 300^\\circ$.",
     "ok": false,
     "y": "Gave the sine."
    },
    {
     "t": "$-\\dfrac12$",
     "fb": "Cosine is positive in quadrant IV.",
     "ok": false,
     "y": "Attached the wrong sign."
    },
    {
     "t": "$\\dfrac{\\sqrt3}{2}$",
     "fb": "The reference angle is $60^\\circ$, not $30^\\circ$.",
     "ok": false,
     "y": "Used the wrong reference."
    }
   ],
   "sol": [
    {
     "p": "Find the reference angle and the quadrant."
    },
    {
     "f": "[[geo auto 250 250 | circ 0,0 1 | arr -1.35,0 1.4,0 | arr 0,-1.35 0,1.4 | tag 1.4,0 e x | tag 0,1.4 n y | seg 0,0 0.5,-0.866 | pt 0.5,-0.866 se 300° | dash 0.5,-0.866 0.5,0 | ang 0,0 0.5,-0.866 1,0 60°]]",
     "c": "The $x$-coordinate is positive."
    },
    {
     "w": "$360 - 300 = 60^\\circ$",
     "r": "Measured to the positive $x$-axis.",
     "rules": [
      [
       "Reference angle",
       "the values at $\\theta$ equal those of its reference angle, with the sign of the quadrant",
       "quadrant IV"
      ]
     ],
     "y": "The triangle drawn to the $x$-axis has the same side lengths, only the signs change."
    },
    {
     "w": "$\\cos 60^\\circ = \\dfrac12$",
     "r": "Cosine stays positive.",
     "rules": [
      [
       "Signs by quadrant",
       "all positive in I, only sine in II, only tangent in III, only cosine in IV",
       "cosine in IV"
      ]
     ],
     "y": "Cosine has the sign of $x$, sine has the sign of $y$, and tangent has the sign of $\\dfrac yx$."
    },
    {
     "k": "The point is to the right of the origin."
    }
   ],
   "marks": 1,
   "pages": [
    6
   ],
   "calc": false
  },
  {
   "id": "c7-a-s-m7",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "Which expression equals $\\dfrac{1 - \\sin^2\\theta}{\\cos^2\\theta}$, where $\\cos\\theta \\neq 0$?",
   "opts": [
    {
     "t": "$\\cos\\theta$",
     "fb": "Both squares divide out completely.",
     "ok": false,
     "y": "Divided out only one factor."
    },
    {
     "t": "$0$",
     "fb": "A number divided by itself is $1$.",
     "ok": false,
     "y": "Subtracted in place of dividing."
    },
    {
     "t": "$1$",
     "fb": "The top is $\\cos^2\\theta$ too.",
     "ok": true
    },
    {
     "t": "$\\tan^2\\theta$",
     "fb": "The top is not $\\sin^2\\theta$.",
     "ok": false,
     "y": "Read $1 - \\sin^2\\theta$ as $\\sin^2\\theta$."
    }
   ],
   "sol": [
    {
     "p": "Rewrite the top with the identity."
    },
    {
     "w": "$\\dfrac{\\cos^2\\theta}{\\cos^2\\theta} = 1$",
     "r": "Replace $1 - \\sin^2\\theta$ and simplify.",
     "rules": [
      [
       "Pythagorean identity",
       "$\\sin^2\\theta + \\cos^2\\theta = 1$, $1 + \\tan^2\\theta = \\sec^2\\theta$, $1 + \\cot^2\\theta = \\csc^2\\theta$",
       "$1 - \\sin^2\\theta = \\cos^2\\theta$"
      ]
     ],
     "y": "The point $(\\cos\\theta, \\sin\\theta)$ is one unit from the origin."
    },
    {
     "k": "For $\\theta = 60^\\circ$ both top and bottom are $\\dfrac14$."
    }
   ],
   "marks": 1,
   "pages": [
    7
   ],
   "calc": false
  },
  {
   "id": "c7-a-s-m8",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "What is $\\dfrac{2\\pi}{9}$ radians in degrees?",
   "opts": [
    {
     "t": "$40^\\circ$",
     "fb": "Use $\\pi = 180^\\circ$.",
     "ok": true
    },
    {
     "t": "$20^\\circ$",
     "fb": "The factor is $2$.",
     "ok": false,
     "y": "Forgot the $2$."
    },
    {
     "t": "$810^\\circ$",
     "fb": "The fraction is upside down.",
     "ok": false,
     "y": "Inverted the ratio."
    },
    {
     "t": "$80^\\circ$",
     "fb": "Multiply $180$ by $\\tfrac29$, not $\\tfrac49$.",
     "ok": false,
     "y": "Doubled again."
    }
   ],
   "sol": [
    {
     "p": "Replace $\\pi$ by $180$."
    },
    {
     "w": "$\\dfrac{2 \\times 180}{9} = 40$",
     "r": "Compute.",
     "rules": [
      [
       "Degrees and radians",
       "$\\pi \\text{ rad} = 180^\\circ$",
       "$\\pi = 180$"
      ]
     ],
     "y": "Half a turn on the unit circle has arc length $\\pi$."
    },
    {
     "k": "Nine of these angles make $360^\\circ$."
    }
   ],
   "marks": 1,
   "pages": [
    8
   ],
   "calc": true
  },
  {
   "id": "c7-a-s-m9",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "An arc of length $15$ cm lies on a circle of radius $5$ cm. What is its angle in radians?",
   "opts": [
    {
     "t": "$3\\pi$",
     "fb": "No $\\pi$ is needed here.",
     "ok": false,
     "y": "Added a factor of $\\pi$."
    },
    {
     "t": "$\\dfrac13$",
     "fb": "The fraction is upside down.",
     "ok": false,
     "y": "Divided radius by arc."
    },
    {
     "t": "$75$",
     "fb": "Do not multiply.",
     "ok": false,
     "y": "Multiplied the lengths."
    },
    {
     "t": "$3$",
     "fb": "Angle is arc divided by radius.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "Rearrange the arc expression."
    },
    {
     "f": "[[geo auto 240 140 | poly 0,0 5,0 4.983,0.416 4.931,0.829 4.845,1.237 4.725,1.636 4.572,2.024 4.388,2.397 4.173,2.754 3.929,3.092 3.658,3.408 3.362,3.701 3.042,3.968 2.702,4.207 2.342,4.418 1.966,4.597 1.577,4.745 1.176,4.86 0.768,4.941 0.354,4.987 -0.063,5 -0.479,4.977 -0.891,4.92 -1.298,4.829 -1.695,4.704 -2.081,4.546 -2.452,4.358 -2.806,4.138 -3.141,3.89 -3.454,3.615 -3.743,3.315 -4.006,2.992 -4.241,2.649 -4.447,2.286 -4.622,1.908 -4.764,1.517 -4.874,1.115 -4.95,0.706 | side 5,0 0,0 5 cm | tag 0.354,4.987 ne 15 cm | ang 0,0 5,0 -4.95,0.706 θ]]",
     "c": "The arc is three times as long as the radius."
    },
    {
     "w": "$\\theta = \\dfrac{15}{5} = 3$",
     "r": "Divide the arc by the radius.",
     "rules": [
      [
       "Arc length",
       "$s = r\\theta$, with $\\theta$ in radians",
       "$l = 15$, $r = 5$"
      ]
     ],
     "y": "One radian is the angle whose arc is as long as the radius, so $\\theta$ radians give $\\theta$ radii of arc."
    },
    {
     "k": "The arc $5 \\times 3$ returns $15$."
    }
   ],
   "marks": 1,
   "pages": [
    9
   ],
   "calc": true
  },
  {
   "id": "c7-a-s-m10",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "Which expression gives the area of the triangle?\n\n[[geo auto | poly 0,0 14,0 -4.23,7.95 | side 14,0 0,0 14 m | side 0,0 -4.23,7.95 9 m | ang 0,0 14,0 -4.23,7.95 118°]]",
   "opts": [
    {
     "t": "$\\dfrac12 (9)(14)\\sin 118^\\circ$",
     "fb": "The angle is between the two sides, so the formula applies directly.",
     "ok": true
    },
    {
     "t": "$(9)(14)\\sin 118^\\circ$",
     "fb": "That is the area of a parallelogram.",
     "ok": false,
     "y": "Left out the $\\dfrac12$."
    },
    {
     "t": "$\\dfrac12 (9)(14)$",
     "fb": "That is the area only when the sides are perpendicular.",
     "ok": false,
     "y": "Treated the triangle as a right triangle."
    },
    {
     "t": "$\\dfrac12 (9)(14)\\cos 118^\\circ$",
     "fb": "The cosine is negative here, so this would give a negative area.",
     "ok": false,
     "y": "Used the cosine in the area formula."
    }
   ],
   "sol": [
    {
     "p": "Two sides are labeled, and the labeled angle is where they meet."
    },
    {
     "w": "$\\text{Area} = \\dfrac12 (9)(14)\\sin 118^\\circ$",
     "r": "Substitute into the area formula.",
     "rules": [
      [
       "Area from two sides and an angle",
       "$\\text{Area} = \\dfrac12 ab\\sin C$, where $C$ is the angle between sides $a$ and $b$",
       "$a = 9$, $b = 14$, $C = 118^\\circ$"
      ]
     ],
     "y": "The height of the triangle is $b\\sin C$, so this is half of base times height."
    },
    {
     "k": "The value is $55.6$ m$^2$, less than the $63$ m$^2$ that perpendicular sides would give."
    }
   ],
   "marks": 1,
   "pages": [
    10
   ],
   "calc": true
  },
  {
   "id": "c7-a-s-m11",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "A triangle has sides $3$ and $5$ with an angle of $120^\\circ$ between them. What is the third side?",
   "hint": "sketch",
   "opts": [
    {
     "t": "$8$",
     "fb": "Sides do not add directly.",
     "ok": false,
     "y": "Added the two sides."
    },
    {
     "t": "$\\sqrt{19}$",
     "fb": "The cosine of $120^\\circ$ is negative, so the term is added.",
     "ok": false,
     "y": "Lost the sign of the cosine."
    },
    {
     "t": "$\\sqrt{34}$",
     "fb": "The angle is not $90^\\circ$.",
     "ok": false,
     "y": "Ignored the cosine term."
    },
    {
     "t": "$7$",
     "fb": "$9 + 25 + 15 = 49$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "Use the cosine relation and watch the sign."
    },
    {
     "f": "[[geo auto 250 150 | poly 0,0 5,0 -1.5,2.598 | side 5,0 0,0 5 | side 0,0 -1.5,2.598 3 | side -1.5,2.598 5,0 ? | ang 0,0 5,0 -1.5,2.598 120°]]",
     "c": "The angle is more than $90^\\circ$, so its cosine is negative and the third side is long."
    },
    {
     "w": "$9 + 25 - 2(3)(5)\\left(-\\dfrac12\\right) = 49$",
     "r": "Put the values in.",
     "rules": [
      [
       "Law of cosines",
       "$c^2 = a^2 + b^2 - 2ab\\cos C$",
       ""
      ]
     ],
     "y": "A height splits the triangle into right triangles, and the cosine term corrects for the angle not being $90^\\circ$."
    },
    {
     "k": "An obtuse angle gives a side longer than for a right angle."
    }
   ],
   "marks": 1,
   "pages": [
    11
   ],
   "calc": true
  },
  {
   "id": "c7-a-s-m12",
   "type": "mcq",
   "kind": "First step",
   "stem": "In triangle $PQR$, $P = 36^\\circ$, $Q = 104^\\circ$ and $PQ = 15$ cm. Which equation gives $QR$ in one step?\n\n[[geo auto | poly 0,0 15,0 18.32,13.31 | side 15,0 0,0 15 cm | ang 0,0 15,0 18.32,13.31 36° | ang 15,0 18.32,13.31 0,0 104° | tag 0,0 w P | tag 15,0 se Q | tag 18.32,13.31 ne R]]",
   "opts": [
    {
     "t": "$\\dfrac{QR}{\\sin 36^\\circ} = \\dfrac{15}{\\sin 40^\\circ}$",
     "fb": "$QR$ faces $P$, and the $15$ cm side faces $R = 40^\\circ$.",
     "ok": true
    },
    {
     "t": "$\\dfrac{QR}{36} = \\dfrac{15}{40}$",
     "fb": "Sides are in proportion to the sines of the angles, not the angles.",
     "ok": false,
     "y": "Left out the sines."
    },
    {
     "t": "$\\dfrac{QR}{\\sin 36^\\circ} = \\dfrac{15}{\\sin 104^\\circ}$",
     "fb": "The $15$ cm side does not face $Q$.",
     "ok": false,
     "y": "Matched the side with an angle at its end."
    },
    {
     "t": "$\\dfrac{QR}{\\sin 40^\\circ} = \\dfrac{15}{\\sin 36^\\circ}$",
     "fb": "$QR$ faces $P$, not $R$.",
     "ok": false,
     "y": "Swapped the two angles."
    }
   ],
   "sol": [
    {
     "p": "Write down the angle that faces each side. One of the angles is not given."
    },
    {
     "w": "$R = 180^\\circ - 36^\\circ - 104^\\circ = 40^\\circ$",
     "r": "Find the third angle, which faces $PQ$.",
     "rules": [
      [
       "Angle sum of a triangle",
       "$A + B + C = 180^\\circ$",
       "$A = 36^\\circ$, $B = 104^\\circ$"
      ]
     ],
     "y": "A line through one corner, parallel to the opposite side, shows the three angles fitting together into a straight line."
    },
    {
     "w": "$\\dfrac{QR}{\\sin 36^\\circ} = \\dfrac{15}{\\sin 40^\\circ}$",
     "r": "Match each side with the angle it faces.",
     "rules": [
      [
       "Law of sines",
       "$\\dfrac{a}{\\sin A} = \\dfrac{b}{\\sin B} = \\dfrac{c}{\\sin C}$",
       "$a = QR$, $A = 36^\\circ$, $b = 15$, $B = 40^\\circ$"
      ]
     ],
     "y": "Each ratio equals the diameter of the circle through the three corners."
    },
    {
     "k": "$36^\\circ$ is a little smaller than $40^\\circ$, and the equation gives $QR = 13.7$, a little less than $15$."
    }
   ],
   "marks": 1,
   "pages": [
    12
   ],
   "calc": true
  },
  {
   "id": "c7-a-s-f1",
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
   "id": "c7-a-s-f2",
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
    2
   ],
   "calc": false
  },
  {
   "id": "c7-a-s-f3",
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
    3
   ],
   "calc": true
  },
  {
   "id": "c7-a-s-f4",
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
    4
   ],
   "calc": true
  },
  {
   "id": "c7-a-s-f5",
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
    5
   ],
   "calc": true
  },
  {
   "id": "c7-a-s-f6",
   "type": "frq",
   "level": "On-level",
   "title": "One ratio and a quadrant",
   "stem": "$\\theta$ is in quadrant III and $\\cos\\theta = -\\dfrac23$.",
   "hint": "sketch",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find the exact values of $\\sin\\theta$ and $\\tan\\theta$.",
     "sol": [
      {
       "p": "Use the circle equation, then the signs."
      },
      {
       "f": "[[geo auto 240 200 | arr -3.019,0 3.019,0 | arr 0,-3.019 0,3.019 | tag 3.019,0 e x | tag 0,3.019 n y | poly 0,0 -2,0 -2,-2.236 | rt -2,0 0,0 -2,-2.236 | dot -2,-2.236 | name -1,0.241 −2 | tag -2,-1.118 w ? | name -0.617,-1.51 3]]",
       "c": "In quadrant III both coordinates are negative. The hypotenuse is always positive."
      },
      {
       "w": "$\\sin^2\\theta = 1 - \\dfrac49 = \\dfrac59$",
       "r": "Make $\\sin^2\\theta$ the subject.",
       "m": "M1",
       "rules": [
        [
         "Pythagorean identity",
         "$\\sin^2\\theta + \\cos^2\\theta = 1$, $1 + \\tan^2\\theta = \\sec^2\\theta$, $1 + \\cot^2\\theta = \\csc^2\\theta$",
         "$\\cos\\theta = -\\tfrac23$"
        ]
       ],
       "y": "The point $(\\cos\\theta, \\sin\\theta)$ is one unit from the origin."
      },
      {
       "w": "$\\sin\\theta = -\\dfrac{\\sqrt5}{3}$",
       "r": "Sine is negative in III.",
       "m": "A1",
       "rules": [
        [
         "Signs by quadrant",
         "all positive in I, only sine in II, only tangent in III, only cosine in IV",
         "quadrant III"
        ]
       ],
       "y": "Cosine has the sign of $x$, sine has the sign of $y$, and tangent has the sign of $\\dfrac yx$."
      },
      {
       "w": "$\\tan\\theta = \\dfrac{\\sqrt5}{2}$",
       "r": "Divide sine by cosine.",
       "m": "A1",
       "rules": [
        [
         "Quotient identity",
         "$\\tan\\theta = \\dfrac{\\sin\\theta}{\\cos\\theta}$, $\\cot\\theta = \\dfrac{\\cos\\theta}{\\sin\\theta}$",
         "two negatives"
        ]
       ],
       "y": "Divide opposite over hypotenuse by adjacent over hypotenuse and the hypotenuse cancels."
      },
      {
       "k": "Tangent is positive in quadrant III."
      }
     ],
     "ans": "$-\\dfrac{\\sqrt5}{3}$, $\\dfrac{\\sqrt5}{2}$"
    }
   ],
   "marks": 3,
   "pages": [
    6
   ],
   "calc": false
  },
  {
   "id": "c7-a-s-f7",
   "type": "frq",
   "level": "On-level",
   "title": "An obtuse angle",
   "stem": "$\\theta$ is obtuse and $\\sin\\theta = \\dfrac{8}{17}$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find $\\cos\\theta$.",
     "sol": [
      {
       "p": "Use the identity for the size and the quadrant for the sign."
      },
      {
       "w": "$\\cos^2\\theta = 1 - \\dfrac{64}{289} = \\dfrac{225}{289}$",
       "r": "Substitute the sine.",
       "m": "M1",
       "rules": [
        [
         "Pythagorean identity",
         "$\\sin^2\\theta + \\cos^2\\theta = 1$, $1 + \\tan^2\\theta = \\sec^2\\theta$, $1 + \\cot^2\\theta = \\csc^2\\theta$",
         "$\\sin\\theta = \\dfrac{8}{17}$"
        ]
       ],
       "y": "The point $(\\cos\\theta, \\sin\\theta)$ is one unit from the origin."
      },
      {
       "w": "$\\cos\\theta = -\\dfrac{15}{17}$",
       "r": "Cosine is negative for an obtuse angle.",
       "m": "A1",
       "rules": [
        [
         "Signs by quadrant",
         "all positive in I, only sine in II, only tangent in III, only cosine in IV",
         "quadrant II"
        ]
       ],
       "y": "Cosine has the sign of $x$, sine has the sign of $y$, and tangent has the sign of $\\dfrac yx$."
      },
      {
       "k": "$8$, $15$, $17$ are the sides of a right triangle: $64 + 225 = 289$."
      }
     ],
     "ans": "$\\cos\\theta = -\\dfrac{15}{17}$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find $\\sec\\theta$ and $\\cot\\theta$.",
     "sol": [
      {
       "p": "Turn over the cosine and the tangent."
      },
      {
       "w": "$\\sec\\theta = -\\dfrac{17}{15}$",
       "r": "Take the reciprocal of the cosine.",
       "m": "A1",
       "rules": [
        [
         "Reciprocal trigonometric functions",
         "$\\csc\\theta = \\dfrac{1}{\\sin\\theta}$, $\\sec\\theta = \\dfrac{1}{\\cos\\theta}$, $\\cot\\theta = \\dfrac{1}{\\tan\\theta}$",
         "$\\cos\\theta = -\\dfrac{15}{17}$"
        ]
       ],
       "y": "They are names for the other three ratios of the sides, each one turned upside down."
      },
      {
       "w": "$\\cot\\theta = \\dfrac{-15/17}{8/17} = -\\dfrac{15}{8}$",
       "r": "Divide the cosine by the sine.",
       "m": "A1"
      },
      {
       "k": "Both are negative, as they should be in quadrant II."
      }
     ],
     "ans": "$\\sec\\theta = -\\dfrac{17}{15}$, $\\cot\\theta = -\\dfrac{15}{8}$"
    }
   ],
   "marks": 4,
   "pages": [
    7
   ],
   "calc": false
  },
  {
   "id": "c7-a-s-f8",
   "type": "frq",
   "level": "On-level",
   "title": "Between degrees and radians",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write $75^\\circ$ in radians, in terms of $\\pi$.",
     "sol": [
      {
       "p": "Multiply by the conversion factor that has degrees on the bottom."
      },
      {
       "w": "$75^\\circ \\times \\dfrac{\\pi}{180^\\circ}$",
       "r": "Set up the conversion.",
       "m": "M1",
       "rules": [
        [
         "Degrees and radians",
         "$\\pi \\text{ rad} = 180^\\circ$",
         "$75^\\circ$"
        ]
       ],
       "y": "Half a turn on the unit circle has arc length $\\pi$."
      },
      {
       "w": "$\\dfrac{5\\pi}{12}$",
       "r": "Divide top and bottom by $15$.",
       "m": "A1"
      },
      {
       "k": "$\\dfrac{5\\pi}{12}$ is a little less than $\\dfrac{6\\pi}{12}$, which is $90^\\circ$."
      }
     ],
     "ans": "$\\dfrac{5\\pi}{12}$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Write $\\dfrac{5\\pi}{9}$ in degrees.",
     "sol": [
      {
       "p": "Replace $\\pi$ by $180^\\circ$."
      },
      {
       "w": "$\\dfrac{5 \\times 180^\\circ}{9}$",
       "r": "Substitute for $\\pi$.",
       "m": "M1",
       "rules": [
        [
         "Degrees and radians",
         "$\\pi \\text{ rad} = 180^\\circ$",
         "$\\dfrac{5\\pi}{9}$"
        ]
       ],
       "y": "Half a turn on the unit circle has arc length $\\pi$."
      },
      {
       "w": "$100^\\circ$",
       "r": "$180 \\div 9 = 20$.",
       "m": "A1"
      },
      {
       "k": "Five ninths is a little more than one half, and half of $180^\\circ$ is $90^\\circ$."
      }
     ],
     "ans": "$100^\\circ$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Put $1.5$ radians, $80^\\circ$ and $\\dfrac{\\pi}{2}$ in order, smallest first.",
     "sol": [
      {
       "p": "Compare all three in the same unit. Degrees are easiest to picture."
      },
      {
       "w": "$1.5 \\times \\dfrac{180^\\circ}{\\pi} = 85.9^\\circ$ and $\\dfrac{\\pi}{2} = 90^\\circ$",
       "r": "Convert both to degrees.",
       "m": "M1",
       "rules": [
        [
         "Degrees and radians",
         "$\\pi \\text{ rad} = 180^\\circ$",
         "$1.5$ rad"
        ]
       ],
       "y": "Half a turn on the unit circle has arc length $\\pi$."
      },
      {
       "w": "$80^\\circ$, $1.5$ radians, $\\dfrac{\\pi}{2}$",
       "r": "Put them in order.",
       "m": "A1"
      },
      {
       "k": "$\\dfrac{\\pi}{2} \\approx 1.571$, just above $1.5$, so those two are in the right order."
      }
     ],
     "ans": "$80^\\circ$, $1.5$ rad, $\\dfrac{\\pi}{2}$"
    }
   ],
   "marks": 6,
   "pages": [
    8
   ],
   "calc": true
  },
  {
   "id": "c7-a-s-f9",
   "type": "frq",
   "level": "On-level",
   "title": "A wiper blade",
   "stem": "A wiper arm turns through $120^\\circ$ about a pivot. The blade covers distances from $20$ cm to $50$ cm from the pivot.\n\n[[geo auto 260 160 | circ 0,0 50 | circ 0,0 20 | seg 0,0 43.3,25 | seg 0,0 -43.3,25 | tag 0,29 n 120° | tag 0,0 s O | tag 43.3,25 e 50 | tag 17.3,10 se 20]]",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find the area swept by the blade.",
     "sol": [
      {
       "p": "Subtract the small sector from the large one."
      },
      {
       "w": "$120^\\circ = \\dfrac{2\\pi}{3}$",
       "r": "Convert the angle.",
       "m": "M1",
       "rules": [
        [
         "Degrees and radians",
         "$\\pi \\text{ rad} = 180^\\circ$",
         "$120^\\circ$"
        ]
       ],
       "y": "Half a turn on the unit circle has arc length $\\pi$."
      },
      {
       "w": "Area $= \\dfrac12\\cdot\\dfrac{2\\pi}{3}(50^2 - 20^2)$",
       "r": "Large minus small sector.",
       "m": "M1",
       "rules": [
        [
         "Sector area",
         "$A = \\dfrac12 r^2\\theta$, with $\\theta$ in radians",
         "two sectors"
        ]
       ],
       "y": "The sector is the fraction $\\dfrac{\\theta}{2\\pi}$ of the circle, and $\\dfrac{\\theta}{2\\pi} \\cdot \\pi r^2 = \\dfrac12 r^2 \\theta$."
      },
      {
       "w": "Area $= 2200$ cm$^2$",
       "r": "To 3 significant figures.",
       "m": "A1"
      },
      {
       "k": "The area is about $\\tfrac13$ of a ring of area $6600$ cm$^2$."
      }
     ],
     "ans": "$2200$ cm$^2$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Find the perimeter of the swept region.",
     "sol": [
      {
       "p": "The boundary has two arcs and two straight pieces."
      },
      {
       "w": "Arcs $50\\cdot\\dfrac{2\\pi}{3} + 20\\cdot\\dfrac{2\\pi}{3}$",
       "r": "Add both arcs.",
       "m": "M1",
       "rules": [
        [
         "Arc length",
         "$s = r\\theta$, with $\\theta$ in radians",
         "radii $50$ and $20$"
        ]
       ],
       "y": "One radian is the angle whose arc is as long as the radius, so $\\theta$ radians give $\\theta$ radii of arc."
      },
      {
       "w": "Straight parts $30 + 30$",
       "r": "Each is $50 - 20$.",
       "m": "A1"
      },
      {
       "w": "Perimeter $= 207$ cm",
       "r": "Sum.",
       "m": "A1"
      },
      {
       "k": "The arcs contribute about $147$ cm."
      }
     ],
     "ans": "$207$ cm"
    }
   ],
   "marks": 6,
   "pages": [
    9
   ],
   "calc": true
  },
  {
   "id": "c7-a-s-f10",
   "type": "frq",
   "level": "On-level",
   "title": "A garden bed",
   "stem": "A triangular garden bed has sides of $4.5$ m and $6$ m that meet at an angle of $72^\\circ$.\n\n[[geo auto | poly 0,0 6,0 1.39,4.28 | side 6,0 0,0 6 m | side 0,0 1.39,4.28 4.5 m | ang 0,0 6,0 1.39,4.28 72°]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the area of the bed.",
     "sol": [
      {
       "p": "The angle is where the two known sides meet, so the area formula with sine fits."
      },
      {
       "w": "$\\text{Area} = \\dfrac12 (4.5)(6)\\sin 72^\\circ$",
       "r": "Substitute the sides and the angle.",
       "m": "M1",
       "rules": [
        [
         "Area from two sides and an angle",
         "$\\text{Area} = \\dfrac12 ab\\sin C$, where $C$ is the angle between sides $a$ and $b$",
         "$a = 4.5$, $b = 6$, $C = 72^\\circ$"
        ]
       ],
       "y": "The height of the triangle is $b\\sin C$, so this is half of base times height."
      },
      {
       "w": "$\\text{Area} = 12.8$ $(12.839\\ldots)$ m$^2$",
       "r": "Work out the product.",
       "m": "A1"
      },
      {
       "k": "The largest possible area with these sides is $13.5$ m$^2$, and $72^\\circ$ is not far from $90^\\circ$."
      }
     ],
     "ans": "$12.8$ m$^2$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "The gardener keeps the two sides but changes the angle so that the area is $10$ m$^2$. Find the two possible angles.",
     "sol": [
      {
       "p": "Now the area is known and the angle is not. Solve for the sine, and remember that it has two angles."
      },
      {
       "w": "$10 = \\dfrac12 (4.5)(6)\\sin\\theta$, so $\\sin\\theta = 0.7407\\ldots$",
       "r": "Let $\\theta$ be the new angle, and divide by $13.5$.",
       "m": "M1",
       "rules": [
        [
         "Area from two sides and an angle",
         "$\\text{Area} = \\dfrac12 ab\\sin C$, where $C$ is the angle between sides $a$ and $b$",
         "$a = 4.5$, $b = 6$, $C = \\theta$"
        ]
       ],
       "y": "The height of the triangle is $b\\sin C$, so this is half of base times height."
      },
      {
       "w": "$\\theta = 47.8^\\circ$ $(47.794\\ldots)$",
       "r": "Use the inverse sine.",
       "m": "A1",
       "rules": [
        [
         "Inverse trigonometric ratio",
         "if $\\sin\\theta = k$, then $\\theta = \\sin^{-1}k$, and the same for $\\cos$ and $\\tan$",
         "$k = 0.7407\\ldots$"
        ]
       ],
       "y": "The inverse runs the ratio backwards: it takes the ratio of the sides and gives the acute angle that has it."
      },
      {
       "w": "$\\theta = 180^\\circ - 47.794\\ldots^\\circ = 132.2^\\circ$",
       "r": "Subtract from $180^\\circ$ for the obtuse angle.",
       "m": "A1",
       "rules": [
        [
         "Supplementary sine and cosine",
         "$\\sin(180^\\circ - \\theta) = \\sin\\theta$ and $\\cos(180^\\circ - \\theta) = -\\cos\\theta$",
         "the acute angle is $47.8^\\circ$"
        ]
       ],
       "y": "On the unit circle the points at $\\theta$ and $180^\\circ - \\theta$ are mirror images in the $y$-axis. They have the same height, and their distances across have opposite signs."
      },
      {
       "k": "Both angles have the sine $0.741$, and $13.5 \\times 0.741 = 10.0$."
      }
     ],
     "ans": "$47.8^\\circ$ and $132.2^\\circ$"
    }
   ],
   "marks": 5,
   "pages": [
    10
   ],
   "calc": true
  },
  {
   "id": "c7-a-s-f11",
   "type": "frq",
   "level": "On-level",
   "title": "A shortcut",
   "stem": "Mina walks $450$ m from her home $H$ to a shop $S$, turns, and walks $700$ m to the station $T$. The angle at $S$ is $115^\\circ$.\n\n[[geo auto | poly 0,0 700,0 -190.18,407.84 | side 700,0 0,0 700 m | side 0,0 -190.18,407.84 450 m | ang 0,0 700,0 -190.18,407.84 115° | tag 0,0 sw S | tag 700,0 e T | tag -190.18,407.84 nw H]]",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find the straight distance $HT$.",
     "sol": [
      {
       "p": "$HT$ faces the known angle, and the other two sides are known."
      },
      {
       "w": "$HT^2 = 450^2 + 700^2 - 2(450)(700)\\cos 115^\\circ$",
       "r": "Substitute into the law of cosines.",
       "m": "M1",
       "rules": [
        [
         "Law of cosines",
         "$c^2 = a^2 + b^2 - 2ab\\cos C$",
         "$a = 450$, $b = 700$, $C = 115^\\circ$, $c = HT$"
        ]
       ],
       "y": "A height splits the triangle into right triangles, and the cosine term corrects for the angle not being $90^\\circ$."
      },
      {
       "w": "$HT^2 = 958\\,749.5\\ldots$",
       "r": "Work out the right side in one entry. The cosine is negative.",
       "m": "A1"
      },
      {
       "w": "$HT = 979$ $(979.15\\ldots)$ m",
       "r": "Take the square root.",
       "m": "A1"
      },
      {
       "k": "With a right angle at $S$ the distance would be $832$ m. The wider angle gives more."
      }
     ],
     "ans": "$979$ m"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "How much shorter is the straight path?",
     "sol": [
      {
       "p": "Compare the straight path with the two legs added together."
      },
      {
       "w": "$450 + 700 - 979.15\\ldots = 171$ m",
       "r": "Subtract, using the unrounded distance.",
       "m": "A1"
      },
      {
       "k": "The direct path has to be the shorter one, so the difference is positive."
      }
     ],
     "ans": "$171$ m"
    },
    {
     "label": "c",
     "marks": 3,
     "text": "Find angle $H$.",
     "sol": [
      {
       "p": "You now know all three sides, and $H$ faces $ST$."
      },
      {
       "w": "$\\dfrac{\\sin H}{700} = \\dfrac{\\sin 115^\\circ}{979.15\\ldots}$",
       "r": "Use $HT$ and the $115^\\circ$ angle as the known pair.",
       "m": "M1",
       "rules": [
        [
         "Law of sines",
         "$\\dfrac{a}{\\sin A} = \\dfrac{b}{\\sin B} = \\dfrac{c}{\\sin C}$",
         "$a = 700$, $A = H$, $b = 979.15\\ldots$, $B = 115^\\circ$"
        ]
       ],
       "y": "Each ratio equals the diameter of the circle through the three corners."
      },
      {
       "w": "$\\sin H = 0.6479\\ldots$",
       "r": "Multiply both sides by $700$.",
       "m": "M1"
      },
      {
       "w": "$H = 40.4^\\circ$ $(40.384\\ldots)$",
       "r": "Use the inverse sine. $H$ is acute, because $S$ is already obtuse.",
       "m": "A1",
       "rules": [
        [
         "Inverse trigonometric ratio",
         "if $\\sin\\theta = k$, then $\\theta = \\sin^{-1}k$, and the same for $\\cos$ and $\\tan$",
         "$k = 0.6479\\ldots$"
        ]
       ],
       "y": "The inverse runs the ratio backwards: it takes the ratio of the sides and gives the acute angle that has it."
      },
      {
       "k": "Then $T = 24.6^\\circ$, the smallest angle, and it faces the shortest side."
      }
     ],
     "ans": "$40.4^\\circ$"
    }
   ],
   "marks": 7,
   "pages": [
    11
   ],
   "calc": true
  },
  {
   "id": "c7-a-s-f12",
   "type": "frq",
   "level": "On-level",
   "title": "A cable to a mast",
   "stem": "A mast $MN$ leans on a slope. A cable runs from the top $M$ to a point $K$ on the ground. In triangle $KMN$, angle $K = 34^\\circ$, angle $N = 101^\\circ$ and $MN = 8.5$ m.\n\n[[geo auto | poly 0,0 10.75,0 12.37,8.34 | side 12.37,8.34 10.75,0 8.5 m | ang 0,0 10.75,0 12.37,8.34 34° | ang 10.75,0 12.37,8.34 0,0 101° | tag 0,0 w K | tag 10.75,0 se N | tag 12.37,8.34 ne M]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the length of the cable, $KM$.",
     "sol": [
      {
       "p": "$MN$ faces $K$, which gives a complete pair, and the cable faces $N$."
      },
      {
       "w": "$\\dfrac{KM}{\\sin 101^\\circ} = \\dfrac{8.5}{\\sin 34^\\circ}$",
       "r": "Match each side with the angle that it faces.",
       "m": "M1",
       "rules": [
        [
         "Law of sines",
         "$\\dfrac{a}{\\sin A} = \\dfrac{b}{\\sin B} = \\dfrac{c}{\\sin C}$",
         "$a = KM$, $A = 101^\\circ$, $b = 8.5$, $B = 34^\\circ$"
        ]
       ],
       "y": "Each ratio equals the diameter of the circle through the three corners."
      },
      {
       "w": "$KM = 14.9$ $(14.921\\ldots)$ m",
       "r": "Multiply both sides by $\\sin 101^\\circ$.",
       "m": "A1"
      },
      {
       "k": "The cable faces the largest angle, so it should be the longest side."
      }
     ],
     "ans": "$14.9$ m"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Find the distance $KN$.",
     "sol": [
      {
       "p": "$KN$ faces angle $M$, so find that angle first."
      },
      {
       "w": "$M = 180^\\circ - 34^\\circ - 101^\\circ = 45^\\circ$",
       "r": "Subtract the known angles from $180^\\circ$.",
       "m": "A1",
       "rules": [
        [
         "Angle sum of a triangle",
         "$A + B + C = 180^\\circ$",
         "$A = 34^\\circ$, $B = 101^\\circ$"
        ]
       ],
       "y": "A line through one corner, parallel to the opposite side, shows the three angles fitting together into a straight line."
      },
      {
       "w": "$\\dfrac{KN}{\\sin 45^\\circ} = \\dfrac{8.5}{\\sin 34^\\circ}$",
       "r": "Use the same known pair.",
       "m": "M1",
       "rules": [
        [
         "Law of sines",
         "$\\dfrac{a}{\\sin A} = \\dfrac{b}{\\sin B} = \\dfrac{c}{\\sin C}$",
         "$a = KN$, $A = 45^\\circ$, $b = 8.5$, $B = 34^\\circ$"
        ]
       ],
       "y": "Each ratio equals the diameter of the circle through the three corners."
      },
      {
       "w": "$KN = 10.7$ $(10.748\\ldots)$ m",
       "r": "Multiply both sides by $\\sin 45^\\circ$.",
       "m": "A1"
      },
      {
       "k": "The sides $8.5$, $10.7$, $14.9$ go up in the same order as $34^\\circ$, $45^\\circ$, $101^\\circ$."
      }
     ],
     "ans": "$10.7$ m"
    }
   ],
   "marks": 5,
   "pages": [
    12
   ],
   "calc": true
  },
  {
   "id": "c7-a-s-f13",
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
    3,
    4
   ],
   "calc": true
  },
  {
   "id": "c7-a-s-f14",
   "type": "frq",
   "level": "Multistage",
   "title": "A triangular park",
   "stem": "A park has the shape of a triangle with sides $AB = 70$ m, $BC = 50$ m and $AC = 90$ m.\n\n[[geo auto | poly 0,0 90,0 58.33,38.69 | side 90,0 0,0 90 m | side 0,0 58.33,38.69 70 m | side 58.33,38.69 90,0 50 m | tag 0,0 sw A | tag 90,0 se C | tag 58.33,38.69 n B]]",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find angle $B$.",
     "sol": [
      {
       "p": "Three sides are known and no angle. $B$ faces the longest side."
      },
      {
       "w": "$\\cos B = \\dfrac{70^2 + 50^2 - 90^2}{2(70)(50)}$",
       "r": "Solve the law of cosines for the angle.",
       "m": "M1",
       "rules": [
        [
         "Law of cosines",
         "$c^2 = a^2 + b^2 - 2ab\\cos C$",
         "$a = 70$, $b = 50$, $c = 90$, $C = B$"
        ]
       ],
       "y": "A height splits the triangle into right triangles, and the cosine term corrects for the angle not being $90^\\circ$."
      },
      {
       "w": "$\\cos B = -0.1$",
       "r": "Work out the fraction.",
       "m": "A1"
      },
      {
       "w": "$B = 95.7^\\circ$ $(95.739\\ldots)$",
       "r": "Use the inverse cosine.",
       "m": "A1",
       "rules": [
        [
         "Inverse trigonometric ratio",
         "if $\\sin\\theta = k$, then $\\theta = \\sin^{-1}k$, and the same for $\\cos$ and $\\tan$",
         "$k = -0.1$"
        ]
       ],
       "y": "The inverse runs the ratio backwards: it takes the ratio of the sides and gives the acute angle that has it."
      },
      {
       "k": "$70^2 + 50^2 = 7400$ is less than $90^2 = 8100$, so the angle is a little over $90^\\circ$."
      }
     ],
     "ans": "$95.7^\\circ$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the area of the park, to the nearest $10$ m$^2$.",
     "sol": [
      {
       "p": "$B$ is between the $70$ m and $50$ m sides."
      },
      {
       "w": "$\\dfrac12 (70)(50)\\sin 95.739\\ldots^\\circ$",
       "r": "Substitute the two sides that meet at $B$.",
       "m": "M1",
       "rules": [
        [
         "Area from two sides and an angle",
         "$\\text{Area} = \\dfrac12 ab\\sin C$, where $C$ is the angle between sides $a$ and $b$",
         "$a = 70$, $b = 50$, $C = B$"
        ]
       ],
       "y": "The height of the triangle is $b\\sin C$, so this is half of base times height."
      },
      {
       "w": "$1741.2\\ldots$, so $1740$ m$^2$",
       "r": "Work out the product and round.",
       "m": "A1"
      },
      {
       "k": "A right angle at $B$ would give $1750$ m$^2$, only a little more."
      }
     ],
     "ans": "$1740$ m$^2$"
    },
    {
     "label": "c",
     "marks": 3,
     "text": "A path goes from $B$ to a gate $G$ on $AC$. Angle $ABG = 40^\\circ$. Find the length $BG$.",
     "sol": [
      {
       "p": "In triangle $ABG$ you know $AB$ and one angle. Find angle $A$ from the whole park, then the angle at $G$."
      },
      {
       "w": "$\\cos A = \\dfrac{70^2 + 90^2 - 50^2}{2(70)(90)}$, so $A = 33.55\\ldots^\\circ$",
       "r": "Use the three sides of the park again.",
       "m": "M1",
       "rules": [
        [
         "Law of cosines",
         "$c^2 = a^2 + b^2 - 2ab\\cos C$",
         "$a = 70$, $b = 90$, $c = 50$, $C = A$"
        ]
       ],
       "y": "A height splits the triangle into right triangles, and the cosine term corrects for the angle not being $90^\\circ$."
      },
      {
       "w": "$\\angle AGB = 180^\\circ - 40^\\circ - 33.55\\ldots^\\circ = 106.4\\ldots^\\circ$",
       "r": "Use the angles of triangle $ABG$.",
       "m": "M1",
       "rules": [
        [
         "Angle sum of a triangle",
         "$A + B + C = 180^\\circ$",
         "the angles at $B$ and $A$ are $40^\\circ$ and $33.55\\ldots^\\circ$"
        ]
       ],
       "y": "A line through one corner, parallel to the opposite side, shows the three angles fitting together into a straight line."
      },
      {
       "f": "[[geo auto | poly 0,0 90,0 58.33,38.69 | seg 58.33,38.69 46.9,0 | side 0,0 58.33,38.69 70 m | tag 0,0 sw A | tag 90,0 se C | tag 58.33,38.69 n B | tag 46.9,0 s G | ang 0,0 90,0 58.33,38.69 33.6°]]",
       "c": "$G$ is on $AC$, and $BG$ faces the angle at $A$."
      },
      {
       "w": "$BG = \\dfrac{70\\sin 33.55\\ldots^\\circ}{\\sin 106.4\\ldots^\\circ} = 40.3$ m",
       "r": "$BG$ faces $A$, and the $70$ m side faces $G$.",
       "m": "A1",
       "rules": [
        [
         "Law of sines",
         "$\\dfrac{a}{\\sin A} = \\dfrac{b}{\\sin B} = \\dfrac{c}{\\sin C}$",
         "$a = BG$, $A = 33.55\\ldots^\\circ$, $b = 70$, $B = 106.4\\ldots^\\circ$"
        ]
       ],
       "y": "Each ratio equals the diameter of the circle through the three corners."
      },
      {
       "k": "The height of the park above $AC$ is $38.7$ m, so no path to $AC$ can be shorter than that."
      }
     ],
     "ans": "$40.3$ m"
    }
   ],
   "marks": 8,
   "pages": [
    10,
    11,
    12
   ],
   "calc": true
  }
 ],
 "setb": [
  {
   "id": "c7-b-s-m1",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "Which triangle has a right angle?",
   "opts": [
    {
     "t": "Sides $5$, $6$ and $8$",
     "fb": "$25 + 36 = 61$, but $8^2 = 64$.",
     "ok": false,
     "y": "Accepted squares that are only close."
    },
    {
     "t": "Sides $10$, $10$ and $10$",
     "fb": "All the angles are $60^\\circ$.",
     "ok": false,
     "y": "Mixed up equal sides and a right angle."
    },
    {
     "t": "Sides $4$, $5$ and $9$",
     "fb": "$4 + 5 = 9$, so this is not even a triangle.",
     "ok": false,
     "y": "Added the lengths, not the squares."
    },
    {
     "t": "Sides $1.5$, $2$ and $2.5$",
     "fb": "$2.25 + 4 = 6.25 = 2.5^2$.",
     "ok": true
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
   "id": "c7-b-s-m2",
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
     "t": "$\\dfrac{12}{13}$",
     "fb": "Which leg is next to angle $B$?",
     "ok": false,
     "y": "This is $\\cos A$. Seen from $B$ the two legs change roles."
    },
    {
     "t": "$\\dfrac{5}{12}$",
     "fb": "Cosine uses the hypotenuse.",
     "ok": false,
     "y": "This is $\\tan A$, which compares the two legs."
    },
    {
     "t": "$\\dfrac{5}{13}$",
     "fb": "The side opposite $A$ is the side next to $B$.",
     "ok": true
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
    2
   ],
   "calc": false
  },
  {
   "id": "c7-b-s-m3",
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
    3
   ],
   "calc": true
  },
  {
   "id": "c7-b-s-m4",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "In a right triangle, the leg next to the angle $\\theta$ is half as long as the hypotenuse. What is $\\theta$?",
   "hint": "sketch",
   "opts": [
    {
     "t": "$45^\\circ$",
     "fb": "What are the legs like at $45^\\circ$?",
     "ok": false,
     "y": "Read \"half\" as half of $90^\\circ$. At $45^\\circ$ the two legs are equal."
    },
    {
     "t": "$30^\\circ$",
     "fb": "Is the short leg next to $\\theta$ or opposite it?",
     "ok": false,
     "y": "Used $\\sin\\theta = 0.5$. That needs the opposite leg to be half of the hypotenuse."
    },
    {
     "t": "$26.6^\\circ$",
     "fb": "Which side is the hypotenuse in the ratio?",
     "ok": false,
     "y": "Used $\\tan\\theta = 0.5$, which compares the two legs."
    },
    {
     "t": "$60^\\circ$",
     "fb": "$\\cos 60^\\circ = 0.5$.",
     "ok": true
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
    4
   ],
   "calc": true
  },
  {
   "id": "c7-b-s-m5",
   "type": "mcq",
   "kind": "First step",
   "stem": "From the top of a $30$ m cliff, the angle of depression of a boat is $25^\\circ$. How far is the boat from the foot of the cliff?\n\n[[geo auto | poly 0,0 64.34,0 0,30 | rt 0,0 64.34,0 0,30 | dash 0,30 40,30 | side 0,30 0,0 30 m | ang 0,30 64.34,0 40,30 25° | tag 64.34,0 s boat]]",
   "opts": [
    {
     "t": "$\\dfrac{30}{\\tan 25^\\circ}$",
     "fb": "The angle at the boat is also $25^\\circ$, and $30$ is opposite it.",
     "ok": true
    },
    {
     "t": "$\\dfrac{30}{\\sin 25^\\circ}$",
     "fb": "Which side is the hypotenuse here?",
     "ok": false,
     "y": "This is the straight line from the cliff top to the boat, not the distance along the sea."
    },
    {
     "t": "$30\\tan 25^\\circ$",
     "fb": "Which side is opposite the angle at the boat?",
     "ok": false,
     "y": "Put the unknown on top. Seen from the boat, the cliff is the opposite side."
    },
    {
     "t": "$30\\cos 25^\\circ$",
     "fb": "Is the $30$ m the hypotenuse?",
     "ok": false,
     "y": "Treated the cliff as the longest side of the triangle."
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
    5
   ],
   "calc": true
  },
  {
   "id": "c7-b-s-m6",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "$\\sin\\theta < 0$ and $\\cos\\theta < 0$. In which quadrant is $\\theta$?",
   "opts": [
    {
     "t": "I",
     "fb": "Both are positive there.",
     "ok": false,
     "y": "Chose the first quadrant."
    },
    {
     "t": "III",
     "fb": "Both coordinates are negative.",
     "ok": true
    },
    {
     "t": "II",
     "fb": "Sine is positive there.",
     "ok": false,
     "y": "Chose the upper left."
    },
    {
     "t": "IV",
     "fb": "Cosine is positive there.",
     "ok": false,
     "y": "Chose the lower right."
    }
   ],
   "sol": [
    {
     "p": "Cosine is $x$ and sine is $y$."
    },
    {
     "f": "[[geo auto 250 250 | circ 0,0 1 | arr -1.35,0 1.4,0 | arr 0,-1.35 0,1.4 | tag 1.4,0 e x | tag 0,1.4 n y | seg 0,0 -0.643,-0.766 | pt -0.643,-0.766 sw (−, −) | dash -0.643,-0.766 -0.643,0]]",
     "c": "Both coordinates are negative."
    },
    {
     "w": "$x < 0$ and $y < 0$",
     "r": "The lower left.",
     "rules": [
      [
       "Signs by quadrant",
       "all positive in I, only sine in II, only tangent in III, only cosine in IV",
       "both negative"
      ]
     ],
     "y": "Cosine has the sign of $x$, sine has the sign of $y$, and tangent has the sign of $\\dfrac yx$."
    },
    {
     "k": "An angle of $225^\\circ$ has these signs."
    }
   ],
   "marks": 1,
   "pages": [
    6
   ],
   "calc": false
  },
  {
   "id": "c7-b-s-m7",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "$\\tan\\theta = \\dfrac{7}{24}$ and $\\theta$ is acute. What is $\\cot\\theta$?",
   "opts": [
    {
     "t": "$\\dfrac{17}{24}$",
     "fb": "That is $1 - \\tan\\theta$.",
     "ok": false,
     "y": "Subtracted from $1$."
    },
    {
     "t": "$\\dfrac{24}{7}$",
     "fb": "Cotangent is the reciprocal of tangent.",
     "ok": true
    },
    {
     "t": "$\\dfrac{25}{7}$",
     "fb": "That is $\\csc\\theta$.",
     "ok": false,
     "y": "Used the hypotenuse."
    },
    {
     "t": "$-\\dfrac{7}{24}$",
     "fb": "A reciprocal is not a negative.",
     "ok": false,
     "y": "Changed the sign in place of turning over."
    }
   ],
   "sol": [
    {
     "p": "Remember which ratio goes with which reciprocal."
    },
    {
     "w": "$\\cot\\theta = \\dfrac{1}{\\tan\\theta} = \\dfrac{24}{7}$",
     "r": "Turn the fraction over.",
     "rules": [
      [
       "Reciprocal trigonometric functions",
       "$\\csc\\theta = \\dfrac{1}{\\sin\\theta}$, $\\sec\\theta = \\dfrac{1}{\\cos\\theta}$, $\\cot\\theta = \\dfrac{1}{\\tan\\theta}$",
       "$\\tan\\theta = \\dfrac{7}{24}$"
      ]
     ],
     "y": "They are names for the other three ratios of the sides, each one turned upside down."
    },
    {
     "k": "Multiply the two ratios: $\\dfrac{7}{24} \\times \\dfrac{24}{7} = 1$, as reciprocals should."
    }
   ],
   "marks": 1,
   "pages": [
    7
   ],
   "calc": false
  },
  {
   "id": "c7-b-s-m8",
   "type": "mcq",
   "kind": "First step",
   "stem": "What is $210^\\circ$ in radians?",
   "opts": [
    {
     "t": "$\\dfrac{21\\pi}{6}$",
     "fb": "Cancel fully with $180$.",
     "ok": false,
     "y": "Simplified the fraction wrongly."
    },
    {
     "t": "$\\dfrac{7\\pi}{6}$",
     "fb": "Multiply by $\\dfrac{\\pi}{180}$.",
     "ok": true
    },
    {
     "t": "$\\dfrac{7\\pi}{12}$",
     "fb": "That is half.",
     "ok": false,
     "y": "Used $360$ as a half turn."
    },
    {
     "t": "$\\dfrac{6\\pi}{7}$",
     "fb": "The fraction is inverted.",
     "ok": false,
     "y": "Turned the ratio over."
    }
   ],
   "sol": [
    {
     "p": "Use the conversion factor."
    },
    {
     "w": "$210 \\times \\dfrac{\\pi}{180} = \\dfrac{7\\pi}{6}$",
     "r": "Cancel $30$.",
     "rules": [
      [
       "Degrees and radians",
       "$\\pi \\text{ rad} = 180^\\circ$",
       "$210^\\circ$"
      ]
     ],
     "y": "Half a turn on the unit circle has arc length $\\pi$."
    },
    {
     "k": "The angle is a little past $\\pi$."
    }
   ],
   "marks": 1,
   "pages": [
    8
   ],
   "calc": true
  },
  {
   "id": "c7-b-s-m9",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "A sector has radius $10$ and angle $\\dfrac{\\pi}{5}$. What is its area?",
   "opts": [
    {
     "t": "$10\\pi$",
     "fb": "Half of radius squared times the angle.",
     "ok": true
    },
    {
     "t": "$50\\pi$",
     "fb": "Use the angle $\\dfrac{\\pi}{5}$, not $\\pi$.",
     "ok": false,
     "y": "Dropped the $5$."
    },
    {
     "t": "$20\\pi$",
     "fb": "The one half was left out.",
     "ok": false,
     "y": "Forgot the half."
    },
    {
     "t": "$2\\pi$",
     "fb": "That is the arc length.",
     "ok": false,
     "y": "Used the arc expression."
    }
   ],
   "sol": [
    {
     "p": "Use the sector area with radians."
    },
    {
     "f": "[[geo auto 220 200 | poly 0,0 10,0 9.998,0.175 9.994,0.349 9.986,0.523 9.976,0.698 9.962,0.872 9.945,1.045 9.925,1.219 9.903,1.392 9.877,1.564 9.848,1.736 9.816,1.908 9.781,2.079 9.744,2.25 9.703,2.419 9.659,2.588 9.613,2.756 9.563,2.924 9.511,3.09 9.455,3.256 9.397,3.42 9.336,3.584 9.272,3.746 9.205,3.907 9.135,4.067 9.063,4.226 8.988,4.384 8.91,4.54 8.829,4.695 8.746,4.848 8.66,5 8.572,5.15 8.48,5.299 8.387,5.446 8.29,5.592 8.192,5.736 8.09,5.878 | side 10,0 0,0 10 | tag 9.511,3.09 ne  | ang 0,0 10,0 8.09,5.878 π/5]]",
     "c": ""
    },
    {
     "w": "$\\dfrac12\\cdot 100\\cdot\\dfrac{\\pi}{5} = 10\\pi$",
     "r": "Put in the radius and angle.",
     "rules": [
      [
       "Sector area",
       "$A = \\dfrac12 r^2\\theta$, with $\\theta$ in radians",
       "$r = 10$"
      ]
     ],
     "y": "The sector is the fraction $\\dfrac{\\theta}{2\\pi}$ of the circle, and $\\dfrac{\\theta}{2\\pi} \\cdot \\pi r^2 = \\dfrac12 r^2 \\theta$."
    },
    {
     "k": "It is one tenth of the circle area $100\\pi$."
    }
   ],
   "marks": 1,
   "pages": [
    9
   ],
   "calc": true
  },
  {
   "id": "c7-b-s-m10",
   "type": "mcq",
   "kind": "First step",
   "stem": "A triangle has area $35$ cm$^2$. One side is $10$ cm and the angle between it and the side $x$ is $30^\\circ$. Which equation gives $x$?",
   "opts": [
    {
     "t": "$35 = 2.5x$",
     "fb": "$\\dfrac12 (10)(x)\\sin 30^\\circ$ is $\\dfrac12 \\times 10 \\times \\dfrac12 \\times x$.",
     "ok": true
    },
    {
     "t": "$35 = 4.33x$",
     "fb": "That uses $\\cos 30^\\circ$.",
     "ok": false,
     "y": "Used the cosine in place of the sine."
    },
    {
     "t": "$35 = 10x$",
     "fb": "Neither the half nor the sine has been used.",
     "ok": false,
     "y": "Multiplied the two sides only."
    },
    {
     "t": "$35 = 5x$",
     "fb": "The factor $\\sin 30^\\circ = \\dfrac12$ is missing.",
     "ok": false,
     "y": "Used half of base times side, as in a right triangle."
    }
   ],
   "sol": [
    {
     "p": "Put the known values in the area formula and tidy up the numbers in front of $x$."
    },
    {
     "w": "$35 = \\dfrac12 (10)(x)\\sin 30^\\circ$",
     "r": "Substitute the area, the side and the angle.",
     "rules": [
      [
       "Area from two sides and an angle",
       "$\\text{Area} = \\dfrac12 ab\\sin C$, where $C$ is the angle between sides $a$ and $b$",
       "$a = 10$, $b = x$, $C = 30^\\circ$"
      ]
     ],
     "y": "The height of the triangle is $b\\sin C$, so this is half of base times height."
    },
    {
     "w": "$35 = 2.5x$",
     "r": "Use $\\sin 30^\\circ = \\dfrac12$ and multiply.",
     "rules": [
      [
       "30-60-90 triangle",
       "the sides facing $30^\\circ$, $60^\\circ$ and $90^\\circ$ are $k$, $k\\sqrt{3}$ and $2k$",
       "$\\sin 30^\\circ = \\dfrac12$"
      ]
     ],
     "y": "It is half of an equilateral triangle of side $2k$, and the Pythagorean theorem gives its height, $k\\sqrt{3}$."
    },
    {
     "k": "This gives $x = 14$, and half of $10 \\times 14 \\times \\dfrac12$ is $35$."
    }
   ],
   "marks": 1,
   "pages": [
    10
   ],
   "calc": true
  },
  {
   "id": "c7-b-s-m11",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "Which is the correct first line to find the angle $\\theta$?\n\n[[geo auto | poly 0,0 9,0 3.6,4.8 | side 9,0 0,0 9 | side 3.6,4.8 9,0 7.2 | side 0,0 3.6,4.8 6 | ang 0,0 9,0 3.6,4.8 θ]]",
   "opts": [
    {
     "t": "$\\cos\\theta = \\dfrac{6^2 + 9^2 - 7.2^2}{2(6)(9)}$",
     "fb": "The side that faces $\\theta$ is the one that is subtracted.",
     "ok": true
    },
    {
     "t": "$\\cos\\theta = \\dfrac{6^2 + 7.2^2 - 9^2}{2(6)(7.2)}$",
     "fb": "That is the cosine of the angle that faces the side of $9$.",
     "ok": false,
     "y": "Subtracted the longest side instead of the side that faces $\\theta$."
    },
    {
     "t": "$\\cos\\theta = \\dfrac69$",
     "fb": "The triangle has no right angle.",
     "ok": false,
     "y": "Used the cosine ratio of a right triangle."
    },
    {
     "t": "$\\cos\\theta = \\dfrac{7.2^2 - 6^2 - 9^2}{2(6)(9)}$",
     "fb": "The signs are all reversed.",
     "ok": false,
     "y": "Lost a minus sign when solving for the cosine."
    }
   ],
   "sol": [
    {
     "p": "Find the side that faces $\\theta$. It plays a different part from the other two."
    },
    {
     "w": "$7.2^2 = 6^2 + 9^2 - 2(6)(9)\\cos\\theta$",
     "r": "Put the side that faces $\\theta$ alone on the left.",
     "rules": [
      [
       "Law of cosines",
       "$c^2 = a^2 + b^2 - 2ab\\cos C$",
       "$a = 6$, $b = 9$, $c = 7.2$, $C = \\theta$"
      ]
     ],
     "y": "A height splits the triangle into right triangles, and the cosine term corrects for the angle not being $90^\\circ$."
    },
    {
     "w": "$\\cos\\theta = \\dfrac{6^2 + 9^2 - 7.2^2}{2(6)(9)}$",
     "r": "Solve for the cosine."
    },
    {
     "k": "The value is about $0.60$. It is positive, so $\\theta$ is acute, as drawn."
    }
   ],
   "marks": 1,
   "pages": [
    11
   ],
   "calc": true
  },
  {
   "id": "c7-b-s-m12",
   "type": "mcq",
   "kind": "First step",
   "stem": "In triangle $PQR$, $P = 40^\\circ$, $Q = 75^\\circ$ and side $PQ = 12$. What should you find first to get side $QR$?",
   "hint": "sketch",
   "opts": [
    {
     "t": "$\\cos P$ with the cosine relation",
     "fb": "Only one side is known.",
     "ok": false,
     "y": "Used two sides that are not known."
    },
    {
     "t": "Angle $R$",
     "fb": "It is the angle opposite the known side.",
     "ok": true
    },
    {
     "t": "The area",
     "fb": "The area needs two sides.",
     "ok": false,
     "y": "Chose an unrelated quantity."
    },
    {
     "t": "Side $PR$",
     "fb": "That needs angle $R$ too.",
     "ok": false,
     "y": "Skipped a step."
    }
   ],
   "sol": [
    {
     "p": "The sine relation needs a side with its opposite angle."
    },
    {
     "f": "[[geo auto 240 190 | poly 0,0 12,0 9.797,8.221 | side 12,0 0,0 12 | ang 0,0 12,0 9.797,8.221 40° | ang 12,0 9.797,8.221 0,0 75° | tag 0,0 w P | tag 12,0 e Q | tag 9.797,8.221 n R]]",
     "c": "The known side $PQ$ is across from $R$, so $R$ makes the first matched pair."
    },
    {
     "w": "$R = 180^\\circ - 40^\\circ - 75^\\circ = 65^\\circ$",
     "r": "Complete the angles first.",
     "rules": [
      [
       "Law of sines",
       "$\\dfrac{a}{\\sin A} = \\dfrac{b}{\\sin B} = \\dfrac{c}{\\sin C}$",
       ""
      ]
     ],
     "y": "Each ratio equals the diameter of the circle through the three corners."
    },
    {
     "k": "The three angles then add to a straight angle."
    }
   ],
   "marks": 1,
   "pages": [
    12
   ],
   "calc": true
  },
  {
   "id": "c7-b-s-f1",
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
   "id": "c7-b-s-f2",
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
    2
   ],
   "calc": false
  },
  {
   "id": "c7-b-s-f3",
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
    3
   ],
   "calc": true
  },
  {
   "id": "c7-b-s-f4",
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
    4
   ],
   "calc": true
  },
  {
   "id": "c7-b-s-f5",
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
    5
   ],
   "calc": true
  },
  {
   "id": "c7-b-s-f6",
   "type": "frq",
   "level": "On-level",
   "title": "A point below the axis",
   "stem": "The terminal side of $\\theta$ passes through $(8, -6)$.\n\n[[plot -2 10 -8 4 | arr 0,0 8,-6 | pt 8,-6 e P | step 2 2]]",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find $\\sin\\theta$, $\\cos\\theta$ and $\\tan\\theta$.",
     "sol": [
      {
       "p": "Find the radius first."
      },
      {
       "f": "[[geo auto 230 200 | arr -10.4,0 10.45,0 | arr 0,-10.4 0,10.45 | tag 10.45,0 e x | tag 0,10.45 n y | poly 0,0 8,0 8,-6 | rt 8,0 0,0 8,-6 | dot 8,-6 | tag 4,0 n 8 | tag 8,-3 e −6 | tag 4,-3 sw ?]]",
       "c": "The radius is the hypotenuse. The $y$-coordinate is negative."
      },
      {
       "w": "Radius $= \\sqrt{8^2 + 6^2} = 10$",
       "r": "Distance from the origin.",
       "m": "M1",
       "rules": [
        [
         "Pythagorean theorem",
         "$a^2 + b^2 = c^2$, where $c$ is the hypotenuse",
         "$8$ and $6$"
        ]
       ],
       "y": "The squares built on the two legs have together the same area as the square on the hypotenuse: $9 + 16 = 25$."
      },
      {
       "w": "$\\sin\\theta = -\\dfrac35$, $\\cos\\theta = \\dfrac45$",
       "r": "Divide the coordinates by the radius.",
       "m": "A1",
       "rules": [
        [
         "Point on the terminal side",
         "$\\sin\\theta = \\dfrac yr$, $\\cos\\theta = \\dfrac xr$, $\\tan\\theta = \\dfrac yx$, with $r = \\sqrt{x^2 + y^2}$",
         "$(8, -6)$"
        ]
       ],
       "y": "Every point on the same ray makes a similar triangle, so the ratios do not depend on which point is used."
      },
      {
       "w": "$\\tan\\theta = -\\dfrac34$",
       "r": "Divide $y$ by $x$.",
       "m": "A1"
      },
      {
       "k": "Cosine is positive and sine negative in quadrant IV."
      }
     ],
     "ans": "$-\\dfrac35$, $\\dfrac45$, $-\\dfrac34$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find $\\theta$ in degrees, with $0^\\circ \\leq \\theta < 360^\\circ$.",
     "sol": [
      {
       "p": "Use the reference angle and the quadrant."
      },
      {
       "w": "Reference angle $\\tan^{-1}0.75 = 36.9^\\circ$",
       "r": "Ignore the signs.",
       "m": "M1",
       "rules": [
        [
         "Reference angle",
         "the values at $\\theta$ equal those of its reference angle, with the sign of the quadrant",
         "quadrant IV"
        ]
       ],
       "y": "The triangle drawn to the $x$-axis has the same side lengths, only the signs change."
      },
      {
       "w": "$360 - 36.9 = 323^\\circ$",
       "r": "Subtract from a full turn.",
       "m": "A1"
      },
      {
       "k": "The angle lies in the fourth quadrant."
      }
     ],
     "ans": "$323^\\circ$"
    }
   ],
   "marks": 5,
   "pages": [
    6
   ],
   "calc": false
  },
  {
   "id": "c7-b-s-f7",
   "type": "frq",
   "level": "On-level",
   "title": "Below the axis",
   "stem": "$270^\\circ < \\theta < 360^\\circ$ and $\\cos\\theta = \\dfrac{20}{29}$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find $\\sin\\theta$.",
     "sol": [
      {
       "p": "Find the square of the sine, then choose the sign for quadrant IV."
      },
      {
       "w": "$\\sin^2\\theta = 1 - \\dfrac{400}{841} = \\dfrac{441}{841}$",
       "r": "Substitute the cosine.",
       "m": "M1",
       "rules": [
        [
         "Pythagorean identity",
         "$\\sin^2\\theta + \\cos^2\\theta = 1$, $1 + \\tan^2\\theta = \\sec^2\\theta$, $1 + \\cot^2\\theta = \\csc^2\\theta$",
         "$\\cos\\theta = \\dfrac{20}{29}$"
        ]
       ],
       "y": "The point $(\\cos\\theta, \\sin\\theta)$ is one unit from the origin."
      },
      {
       "w": "$\\sin\\theta = -\\dfrac{21}{29}$",
       "r": "Points in quadrant IV are below the axis.",
       "m": "A1",
       "rules": [
        [
         "Signs by quadrant",
         "all positive in I, only sine in II, only tangent in III, only cosine in IV",
         "quadrant IV"
        ]
       ],
       "y": "Cosine has the sign of $x$, sine has the sign of $y$, and tangent has the sign of $\\dfrac yx$."
      },
      {
       "k": "$20^2 + 21^2 = 400 + 441 = 841 = 29^2$."
      }
     ],
     "ans": "$\\sin\\theta = -\\dfrac{21}{29}$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Simplify $\\sin\\theta\\cot\\theta\\sec\\theta$, and check your answer with this angle.",
     "sol": [
      {
       "p": "Change all three factors to sine and cosine."
      },
      {
       "w": "$\\sin\\theta \\times \\dfrac{\\cos\\theta}{\\sin\\theta} \\times \\dfrac{1}{\\cos\\theta}$",
       "r": "Use the definitions.",
       "m": "M1",
       "rules": [
        [
         "Reciprocal trig functions",
         "$\\sec\\theta = \\dfrac{1}{\\cos\\theta}$, $\\csc\\theta = \\dfrac{1}{\\sin\\theta}$, $\\cot\\theta = \\dfrac{\\cos\\theta}{\\sin\\theta}$",
         "$\\cot\\theta$ and $\\sec\\theta$"
        ]
       ],
       "y": "They are undefined exactly where the function below is $0$."
      },
      {
       "w": "$1$",
       "r": "Everything divides out.",
       "m": "A1"
      },
      {
       "w": "$-\\dfrac{21}{29} \\times \\left(-\\dfrac{20}{21}\\right) \\times \\dfrac{29}{20} = 1$",
       "r": "Put in the values for this angle.",
       "m": "A1"
      },
      {
       "k": "For $\\theta = 45^\\circ$ the product is $\\dfrac{\\sqrt2}{2} \\times 1 \\times \\sqrt2 = 1$ as well."
      }
     ],
     "ans": "$1$"
    }
   ],
   "marks": 5,
   "pages": [
    7
   ],
   "calc": false
  },
  {
   "id": "c7-b-s-f8",
   "type": "frq",
   "level": "On-level",
   "title": "Radians both ways",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write $140^\\circ$ in radians, in terms of $\\pi$.",
     "sol": [
      {
       "p": "Degrees must cancel, so $180^\\circ$ goes on the bottom."
      },
      {
       "w": "$140^\\circ \\times \\dfrac{\\pi}{180^\\circ}$",
       "r": "Set up the conversion.",
       "m": "M1",
       "rules": [
        [
         "Degrees and radians",
         "$\\pi \\text{ rad} = 180^\\circ$",
         "$140^\\circ$"
        ]
       ],
       "y": "Half a turn on the unit circle has arc length $\\pi$."
      },
      {
       "w": "$\\dfrac{7\\pi}{9}$",
       "r": "Divide top and bottom by $20$.",
       "m": "A1"
      },
      {
       "k": "$\\dfrac79$ of $180^\\circ$ is $140^\\circ$."
      }
     ],
     "ans": "$\\dfrac{7\\pi}{9}$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Write $\\dfrac{11\\pi}{6}$ in degrees.",
     "sol": [
      {
       "p": "Put $180^\\circ$ in place of $\\pi$."
      },
      {
       "w": "$\\dfrac{11 \\times 180^\\circ}{6}$",
       "r": "Substitute for $\\pi$.",
       "m": "M1",
       "rules": [
        [
         "Degrees and radians",
         "$\\pi \\text{ rad} = 180^\\circ$",
         "$\\dfrac{11\\pi}{6}$"
        ]
       ],
       "y": "Half a turn on the unit circle has arc length $\\pi$."
      },
      {
       "w": "$330^\\circ$",
       "r": "$180 \\div 6 = 30$, then multiply by $11$.",
       "m": "A1"
      },
      {
       "k": "The angle is $\\dfrac{\\pi}{6}$ short of a full turn, and $360 - 30 = 330$."
      }
     ],
     "ans": "$330^\\circ$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "A fan turns $1.6$ radians every second. How many degrees does it turn in $3$ seconds?",
     "sol": [
      {
       "p": "Find the total angle in radians first, then convert once."
      },
      {
       "w": "$1.6 \\times 3 = 4.8$ radians",
       "r": "Multiply the rate by the time.",
       "m": "M1"
      },
      {
       "w": "$4.8 \\times \\dfrac{180^\\circ}{\\pi} = 275^\\circ$ $(275.01\\ldots)$",
       "r": "Convert to degrees.",
       "m": "A1",
       "rules": [
        [
         "Degrees and radians",
         "$\\pi \\text{ rad} = 180^\\circ$",
         "$4.8$ rad"
        ]
       ],
       "y": "Half a turn on the unit circle has arc length $\\pi$."
      },
      {
       "k": "A full turn is about $6.28$ radians, so $4.8$ radians is about three quarters of a turn."
      }
     ],
     "ans": "$275^\\circ$"
    }
   ],
   "marks": 6,
   "pages": [
    8
   ],
   "calc": true
  },
  {
   "id": "c7-b-s-f9",
   "type": "frq",
   "level": "On-level",
   "title": "Find the radius",
   "stem": "A sector has arc length $8$ cm and area $40$ cm$^2$.",
   "parts": [
    {
     "label": "a",
     "marks": 4,
     "text": "Find its radius and its angle in radians.",
     "sol": [
      {
       "p": "Combine the arc and area expressions."
      },
      {
       "f": "[[geo auto 220 200 | poly 0,0 10,0 9.998,0.222 9.99,0.444 9.978,0.666 9.961,0.888 9.938,1.109 9.911,1.329 9.879,1.549 9.842,1.768 9.801,1.987 9.754,2.204 9.703,2.42 9.647,2.635 9.586,2.849 9.52,3.061 9.45,3.272 9.375,3.481 9.295,3.689 9.211,3.894 9.122,4.098 9.028,4.3 8.931,4.499 8.829,4.696 8.722,4.891 8.611,5.084 8.496,5.274 8.377,5.462 8.253,5.646 8.126,5.828 7.994,6.008 7.859,6.184 7.72,6.357 7.576,6.527 7.429,6.693 7.279,6.857 7.125,7.017 6.967,7.174 | side 10,0 0,0 r | tag 9.211,3.894 ne 8 cm | ang 0,0 10,0 6.967,7.174 θ]]",
       "c": "Let $r$ be the radius and let $\\theta$ be the angle in radians."
      },
      {
       "w": "$r\\theta = 8$ and $\\dfrac12 r^2\\theta = 40$",
       "r": "Write both facts.",
       "m": "M1",
       "rules": [
        [
         "Arc length",
         "$s = r\\theta$, with $\\theta$ in radians",
         "arc $8$"
        ]
       ],
       "y": "One radian is the angle whose arc is as long as the radius, so $\\theta$ radians give $\\theta$ radii of arc."
      },
      {
       "w": "$\\dfrac12 r (r\\theta) = 40$, so $4r = 40$",
       "r": "Substitute $r\\theta$.",
       "m": "M1",
       "rules": [
        [
         "Sector area",
         "$A = \\dfrac12 r^2\\theta$, with $\\theta$ in radians",
         "area $40$"
        ]
       ],
       "y": "The sector is the fraction $\\dfrac{\\theta}{2\\pi}$ of the circle, and $\\dfrac{\\theta}{2\\pi} \\cdot \\pi r^2 = \\dfrac12 r^2 \\theta$."
      },
      {
       "w": "$r = 10$",
       "r": "Divide both sides by $4$.",
       "m": "A1"
      },
      {
       "w": "$\\theta = 0.8$",
       "r": "From $r\\theta = 8$.",
       "m": "A1"
      },
      {
       "k": "Half of $100 \\times 0.8$ recovers the area $40$."
      }
     ],
     "ans": "$r = 10$, $\\theta = 0.8$"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "Find the perimeter.",
     "sol": [
      {
       "p": "Two radii and the arc."
      },
      {
       "w": "$10 + 10 + 8 = 28$ cm",
       "r": "Add.",
       "m": "A1"
      },
      {
       "k": "The boundary is longer than the two radii alone."
      }
     ],
     "ans": "$28$ cm"
    }
   ],
   "marks": 5,
   "pages": [
    9
   ],
   "calc": true
  },
  {
   "id": "c7-b-s-f10",
   "type": "frq",
   "level": "On-level",
   "title": "A pentagon window",
   "stem": "A window is a regular pentagon. The distance from its center $O$ to each corner is $80$ cm.\n\n[[geo auto | poly 0,8 -7.608,2.472 -4.702,-6.472 4.702,-6.472 7.608,2.472 | seg 0,0 0,8 | seg 0,0 7.608,2.472 | side 0,0 7.608,2.472 80 cm | tag 0,0 sw O]]",
   "parts": [
    {
     "label": "a",
     "marks": 1,
     "text": "Show that the angle at $O$ in each triangle is $72^\\circ$.",
     "sol": [
      {
       "p": "Lines from $O$ to the corners make five equal angles."
      },
      {
       "w": "$\\dfrac{360^\\circ}{5} = 72^\\circ$",
       "r": "Share the full turn between five triangles.",
       "m": "A1",
       "rules": [
        [
         "Central angle of a regular polygon",
         "central angle $= \\dfrac{360^\\circ}{n}$",
         "$n = 5$"
        ]
       ],
       "y": "The $n$ equal triangles meet at the center, and together their angles there make one full turn."
      },
      {
       "k": "$5 \\times 72^\\circ = 360^\\circ$."
      }
     ],
     "ans": "$72^\\circ$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Find the area of the glass, to the nearest $100$ cm$^2$.",
     "sol": [
      {
       "p": "Find one triangle from two sides and the angle between them, then use all five."
      },
      {
       "w": "$\\dfrac12 (80)(80)\\sin 72^\\circ = 3043.3\\ldots$",
       "r": "Find the area of one triangle.",
       "m": "M1",
       "rules": [
        [
         "Area from two sides and an angle",
         "$\\text{Area} = \\dfrac12 ab\\sin C$, where $C$ is the angle between sides $a$ and $b$",
         "$a = b = 80$, $C = 72^\\circ$"
        ]
       ],
       "y": "The height of the triangle is $b\\sin C$, so this is half of base times height."
      },
      {
       "w": "$5 \\times 3043.3\\ldots = 15\\,216.9\\ldots$",
       "r": "Multiply by the number of triangles.",
       "m": "M1"
      },
      {
       "w": "$15\\,200$ cm$^2$",
       "r": "Round to the nearest hundred.",
       "m": "A1"
      },
      {
       "k": "A circle of radius $80$ cm has area about $20\\,100$ cm$^2$, and the pentagon covers most of it."
      }
     ],
     "ans": "$15\\,200$ cm$^2$"
    }
   ],
   "marks": 4,
   "pages": [
    10
   ],
   "calc": true
  },
  {
   "id": "c7-b-s-f11",
   "type": "frq",
   "level": "On-level",
   "title": "A sail",
   "stem": "A triangular sail has sides $6$ m, $9$ m and $11$ m.\n\n[[geo auto | poly 0,0 9,0 -0.22,6 | side 9,0 0,0 9 m | side 0,0 -0.22,6 6 m | side -0.22,6 9,0 11 m | tag 0,0 sw C]]",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find the angle opposite the $11$ m side.",
     "sol": [
      {
       "p": "The cosine relation gives an angle from three sides."
      },
      {
       "w": "$\\cos C = \\dfrac{6^2 + 9^2 - 11^2}{2(6)(9)}$, where $C$ faces the $11$ m side",
       "r": "Set up.",
       "m": "M1",
       "rules": [
        [
         "Law of cosines",
         "$c^2 = a^2 + b^2 - 2ab\\cos C$",
         ""
        ]
       ],
       "y": "A height splits the triangle into right triangles, and the cosine term corrects for the angle not being $90^\\circ$."
      },
      {
       "w": "$\\cos C = -\\dfrac{1}{27}$",
       "r": "Reduce.",
       "m": "A1"
      },
      {
       "w": "$C \\approx 92.1^\\circ$",
       "r": "Inverse cosine.",
       "m": "A1"
      },
      {
       "k": "A slightly negative cosine is just past a right angle."
      }
     ],
     "ans": "$92.1^\\circ$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the area of the sail.",
     "sol": [
      {
       "p": "Use two sides and the angle found."
      },
      {
       "w": "$\\dfrac12(6)(9)\\sin 92.1^\\circ$",
       "r": "Set up.",
       "m": "M1",
       "rules": [
        [
         "Area from two sides and an angle",
         "$\\text{Area} = \\dfrac12 ab\\sin C$, where $C$ is the angle between sides $a$ and $b$",
         ""
        ]
       ],
       "y": "The height of the triangle is $b\\sin C$, so this is half of base times height."
      },
      {
       "w": "$\\approx 27.0$ m$^2$",
       "r": "Work out the value.",
       "m": "A1"
      },
      {
       "k": "It is close to half of six times nine."
      }
     ],
     "ans": "$27.0$ m$^2$"
    }
   ],
   "marks": 5,
   "pages": [
    11
   ],
   "calc": true
  },
  {
   "id": "c7-b-s-f12",
   "type": "frq",
   "level": "On-level",
   "title": "A roof frame",
   "stem": "A roof frame is a triangle $DEF$ with angle $D = 47^\\circ$, angle $E = 52^\\circ$ and $DE = 18$ m.\n\n[[geo auto | poly 0,0 18,0 9.79,10.5 | side 18,0 0,0 18 m | ang 0,0 18,0 9.79,10.5 47° | ang 18,0 9.79,10.5 0,0 52° | tag 0,0 w D | tag 18,0 e E | tag 9.79,10.5 n F]]",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find the length of $EF$.",
     "sol": [
      {
       "p": "The known side faces $F$, which is not given. Find it to complete the pair."
      },
      {
       "w": "$F = 180^\\circ - 47^\\circ - 52^\\circ = 81^\\circ$",
       "r": "Use the angle sum.",
       "m": "A1",
       "rules": [
        [
         "Angle sum of a triangle",
         "$A + B + C = 180^\\circ$",
         "$A = 47^\\circ$, $B = 52^\\circ$"
        ]
       ],
       "y": "A line through one corner, parallel to the opposite side, shows the three angles fitting together into a straight line."
      },
      {
       "w": "$\\dfrac{EF}{\\sin 47^\\circ} = \\dfrac{18}{\\sin 81^\\circ}$",
       "r": "$EF$ faces $D$.",
       "m": "M1",
       "rules": [
        [
         "Law of sines",
         "$\\dfrac{a}{\\sin A} = \\dfrac{b}{\\sin B} = \\dfrac{c}{\\sin C}$",
         "$a = EF$, $A = 47^\\circ$, $b = 18$, $B = 81^\\circ$"
        ]
       ],
       "y": "Each ratio equals the diameter of the circle through the three corners."
      },
      {
       "w": "$EF = 13.3$ $(13.328\\ldots)$ m",
       "r": "Multiply both sides by $\\sin 47^\\circ$.",
       "m": "A1"
      },
      {
       "k": "$47^\\circ$ is the smallest angle, so $EF$ must be the shortest side."
      }
     ],
     "ans": "$13.3$ m"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "A straight beam runs from $F$ at a right angle to $DE$. Find its length.",
     "sol": [
      {
       "p": "The beam makes a right triangle with $EF$ as its hypotenuse."
      },
      {
       "w": "$13.328\\ldots \\times \\sin 52^\\circ$",
       "r": "The beam faces the $52^\\circ$ angle.",
       "m": "M1",
       "rules": [
        [
         "Sine ratio",
         "$\\sin\\theta = \\dfrac{\\text{opposite}}{\\text{hypotenuse}}$",
         "$\\theta = 52^\\circ$, hypotenuse $EF$"
        ]
       ],
       "y": "Right triangles with the same acute angle are similar, so this ratio of sides is the same in all of them, whatever their size."
      },
      {
       "w": "$10.5$ $(10.503\\ldots)$ m",
       "r": "Use the unrounded length, then round.",
       "m": "A1"
      },
      {
       "k": "From the other end: $DF = 14.36$ m, and $14.36\\sin 47^\\circ = 10.5$."
      }
     ],
     "ans": "$10.5$ m"
    }
   ],
   "marks": 5,
   "pages": [
    12
   ],
   "calc": true
  },
  {
   "id": "c7-b-s-f13",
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
    3,
    4
   ],
   "calc": true
  },
  {
   "id": "c7-b-s-f14",
   "type": "frq",
   "level": "Multistage",
   "title": "Two triangles in one kite frame",
   "stem": "In the diagram, $AB = 12$ cm, $AD = 9$ cm, angle $A = 70^\\circ$, angle $CBD = 55^\\circ$ and angle $C = 48^\\circ$.\n\n[[geo auto | poly 0,0 12,0 3.08,8.46 | poly 12,0 14.38,15.94 3.08,8.46 | side 12,0 0,0 12 cm | side 0,0 3.08,8.46 9 cm | ang 0,0 12,0 3.08,8.46 70° | ang 12,0 14.38,15.94 3.08,8.46 55° | ang 14.38,15.94 3.08,8.46 12,0 48° | tag 0,0 sw A | tag 12,0 se B | tag 14.38,15.94 ne C | tag 3.08,8.46 nw D]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find $BD$.",
     "sol": [
      {
       "p": "Triangle $ABD$ has two known sides and the angle between them."
      },
      {
       "w": "$BD^2 = 12^2 + 9^2 - 2(12)(9)\\cos 70^\\circ = 151.1\\ldots$",
       "r": "Substitute into the law of cosines.",
       "m": "M1",
       "rules": [
        [
         "Law of cosines",
         "$c^2 = a^2 + b^2 - 2ab\\cos C$",
         "$a = 12$, $b = 9$, $C = 70^\\circ$, $c = BD$"
        ]
       ],
       "y": "A height splits the triangle into right triangles, and the cosine term corrects for the angle not being $90^\\circ$."
      },
      {
       "w": "$BD = 12.3$ $(12.293\\ldots)$ cm",
       "r": "Take the square root.",
       "m": "A1"
      },
      {
       "k": "With a right angle at $A$ the length would be $15$ cm, so an acute angle gives less."
      }
     ],
     "ans": "$12.3$ cm"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find $CD$.",
     "sol": [
      {
       "p": "In triangle $BCD$ the side $BD$ faces angle $C$, so the pair is complete."
      },
      {
       "w": "$\\dfrac{CD}{\\sin 55^\\circ} = \\dfrac{12.293\\ldots}{\\sin 48^\\circ}$",
       "r": "$CD$ faces angle $CBD$.",
       "m": "M1",
       "rules": [
        [
         "Law of sines",
         "$\\dfrac{a}{\\sin A} = \\dfrac{b}{\\sin B} = \\dfrac{c}{\\sin C}$",
         "$a = CD$, $A = 55^\\circ$, $b = BD$, $B = 48^\\circ$"
        ]
       ],
       "y": "Each ratio equals the diameter of the circle through the three corners."
      },
      {
       "w": "$CD = 13.6$ $(13.550\\ldots)$ cm",
       "r": "Multiply both sides by $\\sin 55^\\circ$.",
       "m": "A1"
      },
      {
       "k": "$55^\\circ$ is larger than $48^\\circ$, so $CD$ is longer than $BD$."
      }
     ],
     "ans": "$13.6$ cm"
    },
    {
     "label": "c",
     "marks": 4,
     "text": "Find the area of the whole shape.",
     "sol": [
      {
       "p": "Add two triangles. For the second one you still need the angle between $BD$ and $CD$."
      },
      {
       "w": "Triangle $ABD$: $\\dfrac12 (12)(9)\\sin 70^\\circ = 50.74\\ldots$",
       "r": "Use the two given sides.",
       "m": "M1",
       "rules": [
        [
         "Area from two sides and an angle",
         "$\\text{Area} = \\dfrac12 ab\\sin C$, where $C$ is the angle between sides $a$ and $b$",
         "$a = 12$, $b = 9$, $C = 70^\\circ$"
        ]
       ],
       "y": "The height of the triangle is $b\\sin C$, so this is half of base times height."
      },
      {
       "w": "$\\angle BDC = 180^\\circ - 55^\\circ - 48^\\circ = 77^\\circ$",
       "r": "Find the angle between $BD$ and $CD$.",
       "m": "A1",
       "rules": [
        [
         "Angle sum of a triangle",
         "$A + B + C = 180^\\circ$",
         "the known angles are $55^\\circ$ and $48^\\circ$"
        ]
       ],
       "y": "A line through one corner, parallel to the opposite side, shows the three angles fitting together into a straight line."
      },
      {
       "w": "Triangle $BCD$: $\\dfrac12 (12.293\\ldots)(13.550\\ldots)\\sin 77^\\circ = 81.15\\ldots$",
       "r": "Use the unrounded lengths.",
       "m": "M1",
       "rules": [
        [
         "Area from two sides and an angle",
         "$\\text{Area} = \\dfrac12 ab\\sin C$, where $C$ is the angle between sides $a$ and $b$",
         "$a = BD$, $b = CD$, $C = 77^\\circ$"
        ]
       ],
       "y": "The height of the triangle is $b\\sin C$, so this is half of base times height."
      },
      {
       "w": "$132$ $(131.89\\ldots)$ cm$^2$",
       "r": "Add the two areas.",
       "m": "A1"
      },
      {
       "k": "The shape fits in a rectangle of about $14$ cm by $16$ cm, which has area $224$ cm$^2$."
      }
     ],
     "ans": "$132$ cm$^2$"
    }
   ],
   "marks": 8,
   "pages": [
    10,
    11,
    12
   ],
   "calc": true
  }
 ]
};
