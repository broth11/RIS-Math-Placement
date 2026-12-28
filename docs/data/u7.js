window.UNITS=window.UNITS||{};
window.UNITS.u7={
 "id": "u7",
 "no": 7,
 "title": "Triangle Trigonometry",
 "pages": [
  {
   "n": 1,
   "title": "The Pythagorean theorem and its converse",
   "skills": "7.01",
   "topic": "Right triangles",
   "uses": [],
   "goal": "Find a side of a right triangle, and decide if a triangle is acute, right or obtuse.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "u7-p1-m1",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A right triangle has hypotenuse $13$ and one leg $5$. A student finds the other leg with $13^2 + 5^2$. What is wrong?\n\n[[geo auto | poly 0,0 12,0 12,5 | rt 12,0 0,0 12,5 | side 12,0 0,0 ? | side 12,5 12,0 5 | side 0,0 12,5 13]]",
     "opts": [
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
       "t": "They should subtract: $13^2 - 5^2$",
       "fb": "The unknown is a leg, not the hypotenuse.",
       "ok": true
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
     "id": "u7-p1-m2",
     "type": "mcq",
     "kind": "First step",
     "stem": "A triangle has sides $8$, $15$ and $17$. What do you compare to decide whether it has a right angle?",
     "opts": [
      {
       "t": "$8^2$ with $15^2 + 17^2$",
       "fb": "Which side is longest?",
       "ok": false,
       "y": "The side on its own must be the longest, which is $17$."
      },
      {
       "t": "$17^2$ with $(8 + 15)^2$",
       "fb": "Square each side separately.",
       "ok": false,
       "y": "Added before squaring. The test adds the two squares."
      },
      {
       "t": "$17^2$ with $8^2 + 15^2$",
       "fb": "The longest side goes on its own.",
       "ok": true
      },
      {
       "t": "$17$ with $8 + 15$",
       "fb": "That tests whether there is a triangle.",
       "ok": false,
       "y": "Adding the lengths themselves tests whether the sides can meet, not the angle."
      }
     ],
     "sol": [
      {
       "p": "Only the longest side can face a right angle. Compare its square with the other two squares."
      },
      {
       "f": "[[geo auto 230 160 | poly 0,0 17,0 3.765,7.059 | side 17,0 0,0 17 | side 3.765,7.059 17,0 15 | side 0,0 3.765,7.059 8 | ang 3.765,7.059 0,0 17,0 ?]]",
       "c": "The largest angle is opposite the longest side."
      },
      {
       "w": "$17^2 = 289$ and $8^2 + 15^2 = 289$",
       "r": "Square the longest side and add the squares of the others.",
       "rules": [
        [
         "Pythagorean converse",
         "if $a^2 + b^2 = c^2$ for the longest side $c$, the triangle has a right angle",
         "$a = 8$, $b = 15$, $c = 17$"
        ]
       ],
       "y": "Only a right angle makes the squares balance. A wider angle makes $c^2$ too big and a sharper one too small."
      },
      {
       "k": "The two totals match, so the angle facing $17$ is $90^\\circ$."
      }
     ],
     "marks": 1
    },
    {
     "id": "u7-p1-m3",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "The longest side of a triangle is $c$ and the others are $a$ and $b$. If $c^2 > a^2 + b^2$, the triangle is",
     "opts": [
      {
       "t": "right",
       "fb": "That needs equal totals.",
       "ok": false,
       "y": "A right triangle has $c^2 = a^2 + b^2$ exactly."
      },
      {
       "t": "impossible",
       "fb": "Many triangles do this.",
       "ok": false,
       "y": "The sides still make a triangle if $a + b > c$."
      },
      {
       "t": "obtuse",
       "fb": "The side $c$ is longer than a right angle would make it.",
       "ok": true
      },
      {
       "t": "acute",
       "fb": "An acute triangle has a shorter $c$.",
       "ok": false,
       "y": "Acute needs $c^2 < a^2 + b^2$."
      }
     ],
     "sol": [
      {
       "p": "Picture the right triangle first, then ask what making $c$ longer does to the angle facing it."
      },
      {
       "f": "[[geo auto | poly 0,0 6,0 0,4 | rt 0,0 6,0 0,4 | dash 0,0 -2.5,3.12 | dash -2.5,3.12 6,0 | name 3,-0.8 a | name -0.8,2 b]]",
       "c": "Opening the angle past 90° pushes the far end away, so the third side grows."
      },
      {
       "w": "A longer $c$ means an angle larger than $90^\\circ$",
       "r": "Compare with the right triangle.",
       "rules": [
        [
         "Acute and obtuse test",
         "with longest side $c$: $c^2 < a^2 + b^2$ is acute and $c^2 > a^2 + b^2$ is obtuse",
         "$c^2 > a^2 + b^2$"
        ]
       ],
       "y": "Opening the angle facing $c$ past $90^\\circ$ pushes its ends apart, so $c$ grows longer than in the right triangle. Closing it makes $c$ shorter."
      },
      {
       "k": "Sides $2$, $2$, $3$: $9 > 8$, and the top angle is about $97^\\circ$."
      }
     ],
     "marks": 1
    },
    {
     "id": "u7-p1-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "Which is true about lengths $4$, $5$ and $10$?",
     "opts": [
      {
       "t": "They make an obtuse triangle",
       "fb": "Check that they meet first.",
       "ok": false,
       "y": "$100 > 41$, but the short sides cannot even reach each other."
      },
      {
       "t": "They make an acute triangle",
       "fb": "Check that they meet first.",
       "ok": false,
       "y": "$4 + 5 = 9$, which is shorter than $10$."
      },
      {
       "t": "They do not make a triangle",
       "fb": "$4 + 5$ is less than $10$.",
       "ok": true
      },
      {
       "t": "They make a right triangle",
       "fb": "$16 + 25$ is not $100$.",
       "ok": false,
       "y": "$16 + 25 = 41$, not $100$, and the sides do not meet."
      }
     ],
     "sol": [
      {
       "p": "Before testing the angle, test that the three lengths can close up."
      },
      {
       "f": "[[geo auto | seg 0,0 10,0 | seg 0,0 3.2,2.4 | seg 10,0 5.6,2.375 | name 5,-0.9 10 | name 0.9,1.8 4 | name 8.6,2 5]]",
       "c": "The two shorter sides cannot meet across the longest one."
      },
      {
       "w": "$4 + 5 = 9 < 10$",
       "r": "Add the two shorter lengths and compare with the longest.",
       "rules": [
        [
         "Triangle inequality",
         "three lengths make a triangle only when the two shorter ones add to more than the longest",
         "$4 + 5 < 10$"
        ]
       ],
       "y": "If they add to less, the two shorter sides cannot reach each other across the longest one."
      },
      {
       "k": "Laid end to end along the $10$, the two short pieces leave a gap of $1$."
      }
     ],
     "marks": 1
    },
    {
     "id": "u7-p1-f1",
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
     "id": "u7-p1-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Exists, then which kind",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Decide whether lengths $16$, $30$ and $35$ make a triangle. If so, classify it.",
       "sol": [
        {
         "p": "First test that the two shorter sides reach across. Then compare squares."
        },
        {
         "w": "$16 + 30 = 46 > 35$, so there is a triangle",
         "r": "Test the two shorter lengths.",
         "m": "R1",
         "rules": [
          [
           "Triangle inequality",
           "three lengths make a triangle only when the two shorter ones add to more than the longest",
           "$16 + 30 > 35$"
          ]
         ],
         "y": "If they add to less, the two shorter sides cannot reach each other across the longest one."
        },
        {
         "w": "$35^2 = 1225$ and $16^2 + 30^2 = 1156$",
         "r": "Square the longest, and add the other squares.",
         "m": "M1"
        },
        {
         "w": "$1225 > 1156$, so it is obtuse",
         "r": "Compare the totals.",
         "m": "A1",
         "rules": [
          [
           "Acute and obtuse test",
           "with longest side $c$: $c^2 < a^2 + b^2$ is acute and $c^2 > a^2 + b^2$ is obtuse",
           "$c = 35$"
          ]
         ],
         "y": "Opening the angle facing $c$ past $90^\\circ$ pushes its ends apart, so $c$ grows longer than in the right triangle. Closing it makes $c$ shorter."
        },
        {
         "f": "[[geo auto | poly 0,0 30,0 -1.15,15.96 | side 30,0 0,0 30 | side 0,0 -1.15,15.96 16 | side -1.15,15.96 30,0 35]]",
         "c": "Drawn to scale, the angle facing 35 is a little more than 90°."
        },
        {
         "k": "With $34$ the sides would be right, since $34^2 = 1156$. A side of $35$ is longer."
        }
       ],
       "ans": "A triangle, and it is obtuse"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Lengths $9$, $10$ and $k$ make a right triangle, where $k$ is the longest side. Find $k$ as a simplest radical, and say what kind of triangle $9$, $10$ and $13$ make.",
       "sol": [
        {
         "p": "A right angle fixes $k$ exactly. A longer third side than that opens the angle further."
        },
        {
         "w": "$k = \\sqrt{9^2 + 10^2} = \\sqrt{181}$",
         "r": "Use the Pythagorean theorem.",
         "m": "M1A1",
         "rules": [
          [
           "Pythagorean theorem",
           "$a^2 + b^2 = c^2$, where $c$ is the hypotenuse",
           "the legs are $9$ and $10$, and $c = k$"
          ]
         ],
         "y": "The squares built on the two legs have together the same area as the square on the hypotenuse: $9 + 16 = 25$."
        },
        {
         "w": "$13^2 = 169 < 181$, so $9$, $10$, $13$ is acute",
         "r": "Compare $13$ with $k$.",
         "m": "A1",
         "rules": [
          [
           "Acute and obtuse test",
           "with longest side $c$: $c^2 < a^2 + b^2$ is acute and $c^2 > a^2 + b^2$ is obtuse",
           "$c = 13$"
          ]
         ],
         "y": "Opening the angle facing $c$ past $90^\\circ$ pushes its ends apart, so $c$ grows longer than in the right triangle. Closing it makes $c$ shorter."
        },
        {
         "k": "$\\sqrt{181} \\approx 13.5$, and $13$ is just shorter."
        }
       ],
       "ans": "$k = \\sqrt{181}$; acute"
      }
     ],
     "marks": 6
    },
    {
     "id": "u7-p1-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "An unknown side",
     "stem": "Two sides of a triangle are $5$ and $12$, and the third side is $x$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find all values of $x$ for which there is a triangle.",
       "sol": [
        {
         "p": "The third side must be shorter than the other two together and longer than their difference."
        },
        {
         "w": "$x < 5 + 12$ and $x + 5 > 12$",
         "r": "Apply the triangle inequality to each possible longest side.",
         "m": "M1",
         "rules": [
          [
           "Triangle inequality",
           "three lengths make a triangle only when the two shorter ones add to more than the longest",
           "the longest side is $x$ or $12$"
          ]
         ],
         "y": "If they add to less, the two shorter sides cannot reach each other across the longest one."
        },
        {
         "w": "$7 < x < 17$",
         "r": "Join the two conditions.",
         "m": "A1"
        },
        {
         "k": "$x = 10$ works, while $x = 6$ cannot reach, since $5 + 6 < 12$."
        }
       ],
       "ans": "$7 < x < 17$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the values of $x$ that make a right triangle.",
       "sol": [
        {
         "p": "The right angle can face $x$ or it can face $12$, so there are two cases."
        },
        {
         "w": "$x^2 = 5^2 + 12^2$, so $x = 13$",
         "r": "Take $x$ as the longest side.",
         "m": "A1",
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
         "w": "$x^2 = 12^2 - 5^2 = 119$, so $x = \\sqrt{119}$",
         "r": "Take $12$ as the longest side.",
         "m": "A1"
        },
        {
         "k": "Both lie in $7 < x < 17$, since $\\sqrt{119} \\approx 10.9$."
        }
       ],
       "ans": "$x = 13$ or $x = \\sqrt{119}$"
      },
      {
       "label": "c",
       "marks": 3,
       "text": "Find all values of $x$ for which the triangle is obtuse.",
       "sol": [
        {
         "p": "The obtuse angle faces the longest side. Treat the two cases from part (b) as the boundaries."
        },
        {
         "w": "$x > 13$ when $x$ is longest",
         "r": "The third side must be longer than in the right triangle.",
         "m": "A1",
         "rules": [
          [
           "Acute and obtuse test",
           "with longest side $c$: $c^2 < a^2 + b^2$ is acute and $c^2 > a^2 + b^2$ is obtuse",
           "$c = x$"
          ]
         ],
         "y": "Opening the angle facing $c$ past $90^\\circ$ pushes its ends apart, so $c$ grows longer than in the right triangle. Closing it makes $c$ shorter."
        },
        {
         "w": "$x < \\sqrt{119}$ when $12$ is longest",
         "r": "Now $x$ must be shorter than in the right triangle.",
         "m": "A1",
         "rules": [
          [
           "Acute and obtuse test",
           "with longest side $c$: $c^2 < a^2 + b^2$ is acute and $c^2 > a^2 + b^2$ is obtuse",
           "$c = 12$"
          ]
         ],
         "y": "Opening the angle facing $c$ past $90^\\circ$ pushes its ends apart, so $c$ grows longer than in the right triangle. Closing it makes $c$ shorter."
        },
        {
         "w": "$7 < x < \\sqrt{119}$ or $13 < x < 17$",
         "r": "Keep only values that make a triangle.",
         "m": "A1"
        },
        {
         "f": "[[nl 5 19 1 | (7,10.909) U (13,17)]]",
         "c": "The obtuse values, with √119 ≈ 10.9."
        },
        {
         "k": "$x = 8$ gives $144 > 25 + 64$, and $x = 15$ gives $225 > 169$."
        }
       ],
       "ans": "$7 < x < \\sqrt{119}$ or $13 < x < 17$"
      }
     ],
     "marks": 7
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 2,
   "title": "Special right triangles and exact values",
   "skills": "7.02",
   "topic": "Right triangles",
   "uses": [
    1
   ],
   "goal": "Use the sides of $45^\\circ$-$45^\\circ$-$90^\\circ$ and $30^\\circ$-$60^\\circ$-$90^\\circ$ triangles to write exact lengths and ratios.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "u7-p2-m1",
     "type": "mcq",
     "kind": "First step",
     "stem": "A $30$-$60$-$90$ triangle has hypotenuse $14$. Which side has length $7$?\n\n[[geo auto | poly 0,0 12.12,0 12.12,7 | rt 12.12,0 0,0 12.12,7 | ang 0,0 12.12,0 12.12,7 30° | ang 12.12,7 0,0 12.12,0 60° | side 0,0 12.12,7 14]]",
     "opts": [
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
       "t": "Both of the shorter sides",
       "fb": "They have different lengths.",
       "ok": false,
       "y": "Only an isosceles right triangle has two equal legs, and this one has angles $30^\\circ$ and $60^\\circ$."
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
     "id": "u7-p2-m2",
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
       "t": "$1$",
       "fb": "That is $\\tan 45^\\circ$.",
       "ok": false,
       "y": "$1$ is opposite over adjacent, which is the tangent."
      },
      {
       "t": "$\\dfrac{\\sqrt3}{2}$",
       "fb": "That is $\\sin 60^\\circ$.",
       "ok": false,
       "y": "$\\dfrac{\\sqrt3}{2}$ belongs to $60^\\circ$."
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
     "id": "u7-p2-m3",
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
       "t": "$5\\sqrt2$",
       "fb": "$\\sqrt2$ belongs to the other triangle.",
       "ok": false,
       "y": "$\\sqrt2$ is the factor in a $45$-$45$-$90$ triangle."
      },
      {
       "t": "$10$",
       "fb": "That is the hypotenuse.",
       "ok": false,
       "y": "Doubling the shorter leg gives the hypotenuse."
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
     "id": "u7-p2-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "If $\\theta$ is acute and $\\tan\\theta = \\sqrt3$, then $\\theta =$",
     "opts": [
      {
       "t": "$30^\\circ$",
       "fb": "$\\tan 30^\\circ$ is less than $1$.",
       "ok": false,
       "y": "$\\tan 30^\\circ = \\dfrac{1}{\\sqrt3}$."
      },
      {
       "t": "$60^\\circ$",
       "fb": "The side facing $60^\\circ$ is $\\sqrt3$ times the side next to it.",
       "ok": true
      },
      {
       "t": "$45^\\circ$",
       "fb": "$\\tan 45^\\circ = 1$.",
       "ok": false,
       "y": "At $45^\\circ$ the two legs are equal."
      },
      {
       "t": "$90^\\circ$",
       "fb": "A right angle has no tangent.",
       "ok": false,
       "y": "In a right triangle the acute angles are less than $90^\\circ$."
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
     "id": "u7-p2-f1",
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
     "id": "u7-p2-f2",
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
     "id": "u7-p2-f3",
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
   "title": "Sine, cosine and tangent, and one ratio from another",
   "skills": "7.03, N7.17",
   "topic": "Ratios",
   "uses": [
    1
   ],
   "goal": "Write the three ratios of an acute angle, and use one of them to find the others.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "u7-p3-m1",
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
     "id": "u7-p3-m2",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "In a right triangle $\\sin\\theta = \\dfrac35$. What is $\\cos\\theta$?",
     "hint": "sketch",
     "opts": [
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
       "t": "$\\dfrac45$",
       "fb": "The third side is $4$.",
       "ok": true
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
     "id": "u7-p3-m3",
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
       "t": "$\\cos 65^\\circ$",
       "fb": "$25^\\circ$ and $65^\\circ$ add to $90^\\circ$.",
       "ok": true
      },
      {
       "t": "$\\cos 25^\\circ$",
       "fb": "These are different sides of the same triangle.",
       "ok": false,
       "y": "Kept the same angle."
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
     "id": "u7-p3-m4",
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
       "t": "$x + 10 + 50 = 180$",
       "fb": "The third angle of the triangle is already $90^\\circ$.",
       "ok": false,
       "y": "Used all three angles without the right angle."
      },
      {
       "t": "$x + 10 + 50 = 90$",
       "fb": "The two angles add to $90^\\circ$.",
       "ok": true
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
     "id": "u7-p3-f1",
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
     "id": "u7-p3-f2",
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
     "id": "u7-p3-f3",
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
   "skills": "7.04",
   "topic": "Ratios",
   "uses": [
    3,
    "u3.1"
   ],
   "goal": "Go between the slope of a line and its angle with the $x$-axis, and find the angle between two lines.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "u7-p4-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "A line goes up to the right and makes an angle of $\\theta$ with the $x$-axis. Its slope is\n\n[[geo auto 260 170 | seg -2,0 11,0 | seg 0,0 10,6 | dash 10,0 10,6 | rt 10,0 0,0 10,6 | ang 0,0 10,0 10,6 θ | tag 5,0 s run | tag 10,3 e rise]]",
     "opts": [
      {
       "t": "$\\theta$",
       "fb": "An angle in degrees is not a slope.",
       "ok": false,
       "y": "Mixed up the angle and the slope."
      },
      {
       "t": "$\\sin\\theta$",
       "fb": "This uses the length along the line.",
       "ok": false,
       "y": "Divided the rise by the length of the line."
      },
      {
       "t": "$\\tan\\theta$",
       "fb": "Rise over run is opposite over adjacent.",
       "ok": true
      },
      {
       "t": "$\\cos\\theta$",
       "fb": "This does not use the rise at all.",
       "ok": false,
       "y": "Divided the run by the length of the line."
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
     "id": "u7-p4-m2",
     "type": "mcq",
     "kind": "First step",
     "stem": "A line has slope $\\dfrac34$. How do you find its angle with the $x$-axis?",
     "opts": [
      {
       "t": "$\\tan^{-1}\\left(\\dfrac34\\right)$",
       "fb": "The slope is the tangent, so undo the tangent.",
       "ok": true
      },
      {
       "t": "$\\dfrac34 \\times 90^\\circ$",
       "fb": "The angle does not grow in proportion to the slope.",
       "ok": false,
       "y": "Used a proportion."
      },
      {
       "t": "$\\tan\\left(\\dfrac34\\right)$",
       "fb": "This treats the slope as an angle.",
       "ok": false,
       "y": "Used tangent in the wrong direction."
      },
      {
       "t": "$\\sin^{-1}\\left(\\dfrac34\\right)$",
       "fb": "$4$ is the run, not the length along the line.",
       "ok": false,
       "y": "Took the run as the hypotenuse."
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
     "id": "u7-p4-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "Line $K$ makes an angle of $30^\\circ$ with the $x$-axis and line $L$ makes $60^\\circ$. A student says \"line $L$ is twice as steep, so its slope is twice as large\". What is true?",
     "opts": [
      {
       "t": "The slope of $L$ is three times the slope of $K$",
       "fb": "$\\sqrt3 \\div \\dfrac{1}{\\sqrt3} = 3$.",
       "ok": true
      },
      {
       "t": "The slope of $L$ is $30$ more than the slope of $K$",
       "fb": "That is the difference between the angles in degrees.",
       "ok": false,
       "y": "Mixed up angle and slope."
      },
      {
       "t": "The slope of $L$ is twice the slope of $K$",
       "fb": "Doubling the angle does not double the tangent.",
       "ok": false,
       "y": "Used a proportion."
      },
      {
       "t": "The slopes are equal",
       "fb": "Different angles give different slopes.",
       "ok": false,
       "y": "Ignored the angles."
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
     "id": "u7-p4-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "A line through the origin makes an angle of $45^\\circ$ with the positive $x$-axis and goes up to the right. What is its equation?",
     "opts": [
      {
       "t": "$y = x + 45$",
       "fb": "This does not go through the origin.",
       "ok": false,
       "y": "Put the angle in as the intercept."
      },
      {
       "t": "$y = x$",
       "fb": "The slope is $\\tan 45^\\circ = 1$.",
       "ok": true
      },
      {
       "t": "$y = 45x$",
       "fb": "$45$ is the angle, not the slope.",
       "ok": false,
       "y": "Used the angle as the slope."
      },
      {
       "t": "$y = \\dfrac{\\sqrt2}{2}x$",
       "fb": "This is $\\sin 45^\\circ$.",
       "ok": false,
       "y": "Used sine in place of tangent."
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
     "id": "u7-p4-f1",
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
     "id": "u7-p4-f2",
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
     "id": "u7-p4-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "The angle between two lines",
     "stem": "The lines $y = 3x$ and $y = \\dfrac12 x + 5$ meet at $P$.\n\n[[plot -1 8 -1 10 | grid | line 3,0 | line 0.5,5 | pt 2,6 se P]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the angle that each line makes with the $x$-axis.",
       "sol": [
        {
         "p": "Read each slope from its equation. It is the tangent of the angle."
        },
        {
         "w": "$\\tan^{-1}(3) = 71.6^\\circ$",
         "r": "The slope of the first line is $3$.",
         "m": "A1",
         "rules": [
          [
           "Slope and angle of a line",
           "$m = \\tan\\theta$, where $\\theta$ is the angle with the $x$-axis",
           "$m = 3$"
          ]
         ],
         "y": "Slope is rise over run. In the triangle under the line, that is opposite over adjacent."
        },
        {
         "w": "$\\tan^{-1}\\left(\\dfrac12\\right) = 26.6^\\circ$",
         "r": "The slope of the second line is $\\dfrac12$.",
         "m": "A1"
        },
        {
         "k": "The steeper line has the larger angle."
        }
       ],
       "ans": "$71.6^\\circ$ and $26.6^\\circ$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the acute angle between the two lines.",
       "sol": [
        {
         "p": "Draw a horizontal line through $P$. Both angles from (a) start there."
        },
        {
         "f": "[[geo auto 260 230 | seg -1,0 7,0 | seg 0,0 2,6 | seg 0,0 6,3 | ang 0,0 6,3 2,6 ? | tag 0,0 sw P]]",
         "c": "The angle between the lines is the difference of the two angles."
        },
        {
         "w": "$71.57^\\circ - 26.57^\\circ$",
         "r": "Use unrounded values.",
         "m": "M1"
        },
        {
         "w": "$45.0^\\circ$",
         "r": "Subtract.",
         "m": "A1"
        },
        {
         "k": "With the calculator, $\\tan^{-1}(3) - \\tan^{-1}(0.5)$ shows $45$."
        }
       ],
       "ans": "$45.0^\\circ$"
      },
      {
       "label": "c",
       "marks": 3,
       "text": "A third line goes through $P(2, 6)$ and cuts the angle in (b) in half. Find its equation.",
       "sol": [
        {
         "p": "This line is halfway between the other two, so its angle with the $x$-axis is the mean of their angles."
        },
        {
         "w": "$\\dfrac{71.57^\\circ + 26.57^\\circ}{2} = 49.07^\\circ$",
         "r": "Take the middle of the two angles.",
         "m": "M1"
        },
        {
         "w": "$\\tan 49.07^\\circ = 1.153$",
         "r": "Turn the angle into a slope.",
         "m": "M1",
         "rules": [
          [
           "Slope and angle of a line",
           "$m = \\tan\\theta$, where $\\theta$ is the angle with the $x$-axis",
           "$\\theta = 49.07^\\circ$"
          ]
         ],
         "y": "Slope is rise over run. In the triangle under the line, that is opposite over adjacent."
        },
        {
         "w": "$y - 6 = 1.15(x - 2)$",
         "r": "Use the slope and $P$.",
         "m": "A1",
         "rules": [
          [
           "Point-slope form",
           "$y - y_1 = m(x - x_1)$",
           "$(2, 6)$, slope $1.15$"
          ]
         ],
         "y": "The slope from $(x_1, y_1)$ to any point $(x, y)$ on the line is $\\dfrac{y - y_1}{x - x_1} = m$. Multiply across."
        },
        {
         "k": "The slope $1.15$ is between $\\dfrac12$ and $3$, but it is not their mean, $1.75$, because slopes do not grow evenly with the angle."
        }
       ],
       "ans": "$y - 6 = 1.15(x - 2)$"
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
   "title": "Missing sides of right triangles",
   "skills": "7.05",
   "topic": "Sides and angles",
   "uses": [
    3
   ],
   "goal": "Choose sine, cosine or tangent from the sides you know and want, then find a side.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "u7-p5-m1",
     "type": "mcq",
     "kind": "First step",
     "stem": "You know an angle and the hypotenuse and want the opposite side. Which ratio?\n\n[[geo auto | poly 0,0 8,0 8,5.6 | rt 8,0 0,0 8,5.6 | side 8,5.6 8,0 ? | side 0,0 8,5.6 known | ang 0,0 8,5.6 8,0 known]]",
     "opts": [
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
     "id": "u7-p5-m2",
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
     "id": "u7-p5-m3",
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
       "t": "Degrees",
       "fb": "The angles are in degrees.",
       "ok": true
      },
      {
       "t": "Grads",
       "fb": "These are not used here.",
       "ok": false,
       "y": "Grads split a right angle into $100$ parts, which no question here uses."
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
     "id": "u7-p5-m4",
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
       "t": "The side must be longer than the other leg",
       "fb": "The angle is more than $45^\\circ$, so the side next to it is the shorter leg.",
       "ok": false,
       "y": "Compared the legs the wrong way round."
      },
      {
       "t": "A leg cannot be longer than the hypotenuse",
       "fb": "$26.1 > 20$, so no triangle fits.",
       "ok": true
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
     "id": "u7-p5-f1",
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
     "id": "u7-p5-f2",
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
     "id": "u7-p5-f3",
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
   "title": "Missing angles of right triangles",
   "skills": "7.06",
   "topic": "Sides and angles",
   "uses": [
    5
   ],
   "goal": "Use an inverse ratio to find an angle, and find all the sides and angles of a right triangle.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "u7-p6-m1",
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
      },
      {
       "t": "$\\theta = 2\\tan$",
       "fb": "This has no meaning.",
       "ok": false,
       "y": "Treated $\\tan$ as a number multiplying $\\theta$. It is a function and needs an angle."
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
     "id": "u7-p6-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "In a right triangle, adjacent $= 5$, hypotenuse $= 8$. Which finds $\\theta$?\n\n[[geo auto | poly 0,0 5,0 5,6.245 | rt 5,0 0,0 5,6.245 | side 5,0 0,0 5 | side 0,0 5,6.245 8 | ang 0,0 5,6.245 5,0 θ]]",
     "opts": [
      {
       "t": "$\\cos^{-1}\\left(\\dfrac58\\right)$",
       "fb": "Cosine uses adjacent over hypotenuse.",
       "ok": true
      },
      {
       "t": "$\\tan^{-1}\\left(\\dfrac58\\right)$",
       "fb": "Tangent needs both legs.",
       "ok": false,
       "y": "Used tangent, which takes two legs. The $8$ is the hypotenuse."
      },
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
     "id": "u7-p6-m3",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "The two acute angles of a right triangle add to",
     "opts": [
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
      },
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
     "id": "u7-p6-m4",
     "type": "mcq",
     "kind": "First step",
     "stem": "You know both legs of a right triangle, $6$ and $11$. You want all the other sides and angles. Which plan works?",
     "opts": [
      {
       "t": "Hypotenuse with the Pythagorean theorem, one angle with $\\tan^{-1}$, the other from $90^\\circ$",
       "fb": "Each step uses values that you have.",
       "ok": true
      },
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
     "id": "u7-p6-f1",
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
     "id": "u7-p6-f2",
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
     "id": "u7-p6-f3",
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
   "skills": "7.11, 7.12",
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
     "id": "u7-p7-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "An angle of depression is measured",
     "opts": [
      {
       "t": "down from the horizontal",
       "fb": "From the observer's level line.",
       "ok": true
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
     "id": "u7-p7-m2",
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
       "t": "$70^\\circ$",
       "fb": "That is the angle with the cliff face.",
       "ok": false,
       "y": "$70^\\circ$ is the angle between the line of sight and the cliff face, measured from the vertical."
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
     "id": "u7-p7-m3",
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
       "t": "$\\dfrac{15}{\\tan 50^\\circ}$",
       "fb": "The division is inverted.",
       "ok": false,
       "y": "Divided. The height is on top of the ratio, so multiply by $15$."
      },
      {
       "t": "$15\\cos 50^\\circ$",
       "fb": "That gives an adjacent side.",
       "ok": false,
       "y": "Used cosine, which needs the hypotenuse, and it is not given or wanted."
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
     "id": "u7-p7-m4",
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
       "t": "It stays the same",
       "fb": "Only the height of the tower stays the same.",
       "ok": false,
       "y": "Mixed up the height and the angle."
      },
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
     "id": "u7-p7-f1",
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
     "id": "u7-p7-f2",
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
     "id": "u7-p7-f3",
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
   "skills": "7.07",
   "topic": "Applications",
   "uses": [
    7
   ],
   "goal": "Split a figure into right triangles, find a side that they share, and use it in the next triangle.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "u7-p8-m1",
     "type": "mcq",
     "kind": "First step",
     "stem": "In a two-triangle problem, what is usually found first?\n\n[[geo auto 240 170 | poly 0,0 9,0 3,6 | seg 3,0 3,6 | rt 3,0 0,0 3,6 | tag 3,3 e shared]]",
     "opts": [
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
      },
      {
       "t": "An answer in one step",
       "fb": "The data is split between triangles.",
       "ok": false,
       "y": "One ratio covers one triangle, and here the data is split between two."
      },
      {
       "t": "The total perimeter",
       "fb": "It needs the sides first.",
       "ok": false,
       "y": "A perimeter needs every side, so it could only come last."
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
     "id": "u7-p8-m2",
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
      },
      {
       "t": "It is required by the triangle",
       "fb": "It is a numerical issue.",
       "ok": false,
       "y": "No triangle rule asks for it. It is about how small errors grow."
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
     "id": "u7-p8-m3",
     "type": "mcq",
     "kind": "First step",
     "stem": "How do you find a missing side in an isosceles triangle?",
     "opts": [
      {
       "t": "Double a side",
       "fb": "This gives a different length.",
       "ok": false,
       "y": "Doubling gives a different length. Only a half base is ever doubled."
      },
      {
       "t": "Add the three angles",
       "fb": "That gives angles only.",
       "ok": false,
       "y": "The angle sum finds angles. It gives no lengths."
      },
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
     "id": "u7-p8-m4",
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
      },
      {
       "t": "$b = 8$",
       "fb": "The two bases are equal only if the angles are equal.",
       "ok": false,
       "y": "Assumed that the height cuts the base in half."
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
     "id": "u7-p8-f1",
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
     "id": "u7-p8-f2",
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
     "id": "u7-p8-f3",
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
  },
  {
   "n": 9,
   "title": "The altitude to the hypotenuse",
   "skills": "N7.16",
   "topic": "Right triangles",
   "uses": [
    2,
    8
   ],
   "goal": "Use the similar triangles that appear when the altitude is drawn from the right angle.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "u7-p9-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "The altitude from the right angle splits a right triangle into",
     "hint": "sketch",
     "opts": [
      {
       "t": "two triangles similar to the original",
       "fb": "All have the same angles.",
       "ok": true
      },
      {
       "t": "two congruent triangles",
       "fb": "Only when it is isosceles.",
       "ok": false,
       "y": "Congruent means the same size too, which happens only when the big triangle is isosceles."
      },
      {
       "t": "two obtuse triangles",
       "fb": "Both are right triangles.",
       "ok": false,
       "y": "Each piece has a right angle, so neither can be obtuse."
      },
      {
       "t": "a triangle and a square",
       "fb": "No square is formed.",
       "ok": false,
       "y": "A square needs four equal sides, and the altitude makes only triangles."
      }
     ],
     "sol": [
      {
       "p": "Compare angles: each small triangle has a right angle and shares one acute angle with the big one."
      },
      {
       "f": "[[geo auto 280 160 | poly 0,0 10,0 3.6,4.8 | seg 3.6,0 3.6,4.8 | rt 3.6,4.8 0,0 10,0 | rt 3.6,0 3.6,4.8 10,0]]",
       "c": "All three triangles have the same angles."
      },
      {
       "w": "Each small triangle has the same three angles as the original",
       "r": "Match a right angle and a shared angle in each one.",
       "rules": [
        [
         "Angle-angle similarity",
         "two pairs of equal angles make two triangles similar",
         ""
        ]
       ],
       "y": "The third angles must then be equal too, so one triangle is an enlargement of the other."
      },
      {
       "k": "With legs $6$ and $8$, the pieces have sides $3.6$, $4.8$, $6$ and $4.8$, $6.4$, $8$: both are $3$, $4$, $5$ shapes."
      }
     ],
     "marks": 1
    },
    {
     "id": "u7-p9-m2",
     "type": "mcq",
     "kind": "First step",
     "stem": "The altitude from the right angle cuts the hypotenuse into parts of $4$ and $9$. Which proportion gives the altitude $h$?\n\n[[geo auto | poly 0,0 13,0 4,6 | seg 4,0 4,6 | rt 4,6 0,0 13,0 | rt 4,0 4,6 13,0 | side 4,0 0,0 4 | side 13,0 4,0 9 | tag 4,2.6 e h]]",
     "opts": [
      {
       "t": "$h = 4 + 9$",
       "fb": "This is the hypotenuse.",
       "ok": false,
       "y": "Added the parts."
      },
      {
       "t": "$\\dfrac{4}{h} = \\dfrac{9}{h}$",
       "fb": "This would mean $4 = 9$.",
       "ok": false,
       "y": "Matched the sides in the wrong order."
      },
      {
       "t": "$\\dfrac{4}{9} = \\dfrac{h}{13}$",
       "fb": "$h$ is not a part of the hypotenuse.",
       "ok": false,
       "y": "Used the whole hypotenuse for a small triangle."
      },
      {
       "t": "$\\dfrac{4}{h} = \\dfrac{h}{9}$",
       "fb": "The altitude is a side of both small triangles.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Both small triangles are similar. In the left one, $h$ is the longer leg. In the right one, it is the shorter leg."
      },
      {
       "w": "$\\dfrac{\\text{shorter leg}}{\\text{longer leg}}$: $\\dfrac4h$ on the left, $\\dfrac h9$ on the right",
       "r": "Write the same ratio for both triangles."
      },
      {
       "w": "$h^2 = 36$, so $h = 6$",
       "r": "Cross multiply.",
       "rules": [
        [
         "Altitude to the hypotenuse",
         "$h^2 = pq$, where $h$ is the altitude and $p$, $q$ are the two parts of the hypotenuse",
         "$p = 4$, $q = 9$"
        ]
       ],
       "y": "The altitude makes two similar triangles, so $\\dfrac{p}{h} = \\dfrac{h}{q}$."
      },
      {
       "k": "The two ratios are $\\dfrac46$ and $\\dfrac69$, and both are $\\dfrac23$."
      }
     ],
     "marks": 1
    },
    {
     "id": "u7-p9-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "The altitude to the hypotenuse cuts it into parts of $4$ and $12$. A student says that the altitude is $8$, halfway between $4$ and $12$. What is the altitude?",
     "opts": [
      {
       "t": "$16$",
       "fb": "This is the hypotenuse.",
       "ok": false,
       "y": "Added the parts."
      },
      {
       "t": "$48$",
       "fb": "This is $h^2$.",
       "ok": false,
       "y": "Did not take the square root."
      },
      {
       "t": "$4\\sqrt3$",
       "fb": "$h^2 = 4 \\times 12 = 48$.",
       "ok": true
      },
      {
       "t": "$8$",
       "fb": "$8$ is the mean of the parts, and it is only correct when they are equal.",
       "ok": false,
       "y": "Added and halved in place of multiplying."
      }
     ],
     "sol": [
      {
       "p": "The altitude comes from a product, not from a sum."
      },
      {
       "w": "$h^2 = 4 \\times 12 = 48$",
       "r": "Multiply the two parts.",
       "rules": [
        [
         "Altitude to the hypotenuse",
         "$h^2 = pq$, where $h$ is the altitude and $p$, $q$ are the two parts of the hypotenuse",
         "$p = 4$, $q = 12$"
        ]
       ],
       "y": "The altitude makes two similar triangles, so $\\dfrac{p}{h} = \\dfrac{h}{q}$."
      },
      {
       "w": "$h = \\sqrt{48} = 4\\sqrt3$",
       "r": "Take the root and simplify."
      },
      {
       "k": "$4\\sqrt3 \\approx 6.93$, between the parts $4$ and $12$, and less than half of the hypotenuse."
      }
     ],
     "marks": 1
    },
    {
     "id": "u7-p9-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "The altitude from the right angle cuts the hypotenuse into two **equal** parts. What are the acute angles of the triangle?",
     "opts": [
      {
       "t": "$45^\\circ$ and $45^\\circ$",
       "fb": "The two small triangles are congruent, so the legs are equal.",
       "ok": true
      },
      {
       "t": "$30^\\circ$ and $60^\\circ$",
       "fb": "Then one part would be three times the other.",
       "ok": false,
       "y": "Used the other special triangle."
      },
      {
       "t": "You cannot tell without a length",
       "fb": "The shape does not depend on the size.",
       "ok": false,
       "y": "Looked for a length."
      },
      {
       "t": "$60^\\circ$ and $60^\\circ$",
       "fb": "With the right angle this is more than $180^\\circ$.",
       "ok": false,
       "y": "Forgot the right angle."
      }
     ],
     "sol": [
      {
       "p": "Use $h^2 = pq$ with $p = q$."
      },
      {
       "w": "$h^2 = p \\times p$, so $h = p$",
       "r": "The altitude is as long as each part.",
       "rules": [
        [
         "Altitude to the hypotenuse",
         "$h^2 = pq$, where $h$ is the altitude and $p$, $q$ are the two parts of the hypotenuse",
         "$q = p$"
        ]
       ],
       "y": "The altitude makes two similar triangles, so $\\dfrac{p}{h} = \\dfrac{h}{q}$."
      },
      {
       "w": "Each small right triangle has two equal legs, so its acute angles are $45^\\circ$",
       "r": "One of them is an acute angle of the large triangle.",
       "rules": [
        [
         "45-45-90 triangle",
         "the legs are equal, and the hypotenuse is a leg $\\times \\sqrt{2}$",
         "legs $h$ and $p$"
        ]
       ],
       "y": "It is half of a square cut along its diagonal, and $1^2 + 1^2 = (\\sqrt{2})^2$."
      },
      {
       "k": "A square cut along its diagonal looks like this, and the other diagonal is the altitude."
      }
     ],
     "marks": 1
    },
    {
     "id": "u7-p9-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Two parts of the hypotenuse",
     "stem": "In triangle $ABC$ the right angle is at $C$. The altitude $CD$ cuts $AB$ into $AD = 2$ cm and $DB = 8$ cm.\n\n[[geo auto | poly 0,0 10,0 2,4 | seg 2,0 2,4 | rt 2,4 0,0 10,0 | rt 2,0 2,4 10,0 | side 2,0 0,0 2 cm | side 10,0 2,0 8 cm | tag 0,0 w A | tag 10,0 e B | tag 2,4 n C | tag 2,-0.7 s D]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find $CD$.",
       "sol": [
        {
         "p": "$CD$ is the altitude, and both parts of the hypotenuse are given."
        },
        {
         "w": "$CD^2 = 2 \\times 8$",
         "r": "Multiply the parts.",
         "m": "M1",
         "rules": [
          [
           "Altitude to the hypotenuse",
           "$h^2 = pq$, where $h$ is the altitude and $p$, $q$ are the two parts of the hypotenuse",
           "$p = 2$, $q = 8$"
          ]
         ],
         "y": "The altitude makes two similar triangles, so $\\dfrac{p}{h} = \\dfrac{h}{q}$."
        },
        {
         "w": "$CD = 4$ cm",
         "r": "Take the square root of $16$.",
         "m": "A1"
        },
        {
         "k": "$\\dfrac24 = \\dfrac48$, so the two small triangles are similar."
        }
       ],
       "ans": "$4$ cm"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the area of triangle $ABC$.",
       "sol": [
        {
         "p": "Use $AB$ as the base. Its height is $CD$."
        },
        {
         "w": "$AB = 2 + 8 = 10$ cm",
         "r": "Add the parts.",
         "m": "M1"
        },
        {
         "w": "$\\dfrac12 \\times 10 \\times 4 = 20$ cm$^2$",
         "r": "Half of base times height.",
         "m": "A1",
         "rules": [
          [
           "Area of a triangle",
           "$A = \\dfrac12 bh$",
           "$b = 10$, $h = 4$"
          ]
         ],
         "y": "A triangle is half of a rectangle with the same base and height."
        },
        {
         "k": "The legs are $\\sqrt{20}$ and $\\sqrt{80}$, and $\\dfrac12 \\times \\sqrt{1600} = 20$."
        }
       ],
       "ans": "$20$ cm$^2$"
      }
     ],
     "marks": 4
    },
    {
     "id": "u7-p9-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Altitude in a right triangle",
     "stem": "A right triangle has its right angle at $C$, legs $CA = 6$ and $CB = 8$. $CD$ is perpendicular to $AB$.\n\n[[geo auto 290 180 | poly 0,0 10,0 3.6,4.8 | seg 3.6,0 3.6,4.8 | rt 3.6,4.8 0,0 10,0 | rt 3.6,0 3.6,4.8 10,0 | side 0,0 3.6,4.8 6 | side 3.6,4.8 10,0 8 | tag 0,0 w A | tag 10,0 e B | tag 3.6,4.8 n C | tag 3.6,0 s D]]",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "Find $CD$ and $AD$.",
       "sol": [
        {
         "p": "$CD$ and $AD$ are in the small triangle $ACD$, which has only one known side. Borrow angle $A$ from the big triangle.",
         "chain": [
          "Big triangle $ABC$",
          "angle $A$",
          "Small triangle $ACD$"
         ]
        },
        {
         "f": "[[geo auto 290 180 | poly 0,0 10,0 3.6,4.8 | seg 3.6,0 3.6,4.8 | rt 3.6,4.8 0,0 10,0 | rt 3.6,0 3.6,4.8 10,0 | side 0,0 3.6,4.8 6 | side 3.6,4.8 10,0 8 | tag 0,0 w A | tag 10,0 e B | tag 3.6,4.8 n C | tag 3.6,0 s D]]",
         "c": "$CD$ splits off a small right triangle with hypotenuse $6$ and the same angle at $A$."
        },
        {
         "w": "$AB = 10$ and $\\tan A = \\dfrac86$, so $A = 53.13^\\circ$",
         "r": "Solve the big triangle: its hypotenuse is $10$, and its legs give angle $A$.",
         "m": "M1A1",
         "rules": [
          [
           "Tangent ratio",
           "$\\tan\\theta = \\dfrac{\\text{opposite}}{\\text{adjacent}}$",
           "opposite $8$, adjacent $6$"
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
         "w": "$CD = 6\\sin A = 4.8$",
         "r": "In triangle $ACD$ the right angle is at $D$, so $CA = 6$ is its hypotenuse.",
         "m": "A1",
         "rules": [
          [
           "Sine ratio",
           "$\\sin\\theta = \\dfrac{\\text{opposite}}{\\text{hypotenuse}}$",
           "opposite $CD$, hypotenuse $6$"
          ]
         ],
         "y": "Right triangles with the same acute angle are similar, so this ratio of sides is the same in all of them, whatever their size."
        },
        {
         "w": "$AD = 6\\cos A = 3.6$",
         "r": "$AD$ is the side that touches angle $A$.",
         "m": "A1",
         "rules": [
          [
           "Cosine ratio",
           "$\\cos\\theta = \\dfrac{\\text{adjacent}}{\\text{hypotenuse}}$",
           "adjacent $AD$, hypotenuse $6$"
          ]
         ],
         "y": "Enlarging a right triangle stretches the adjacent side and the hypotenuse by the same factor, so their quotient does not change."
        },
        {
         "k": "The area two ways agrees: $\\dfrac12(6)(8) = 24$ and $\\dfrac12(10)(4.8) = 24$."
        }
       ],
       "ans": "$CD = 4.8$, $AD = 3.6$"
      }
     ],
     "marks": 4
    },
    {
     "id": "u7-p9-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "An unknown part",
     "stem": "A right triangle has an altitude of $12$ cm to its hypotenuse. One part of the hypotenuse is $7$ cm longer than the other.\n\n[[geo auto | poly 0,0 25,0 9,12 | seg 9,0 9,12 | rt 9,12 0,0 25,0 | rt 9,0 9,12 25,0 | side 9,0 0,0 x | side 25,0 9,0 x + 7 | tag 9,5 e 12 cm]]",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find the two parts.",
       "sol": [
        {
         "p": "Write the product of the parts with $x$. This gives a quadratic equation."
        },
        {
         "w": "$x(x + 7) = 12^2$",
         "r": "The altitude squared is the product.",
         "m": "M1",
         "rules": [
          [
           "Altitude to the hypotenuse",
           "$h^2 = pq$, where $h$ is the altitude and $p$, $q$ are the two parts of the hypotenuse",
           "$p = x$, $q = x + 7$, $h = 12$"
          ]
         ],
         "y": "The altitude makes two similar triangles, so $\\dfrac{p}{h} = \\dfrac{h}{q}$."
        },
        {
         "w": "$x^2 + 7x - 144 = 0$, so $(x - 9)(x + 16) = 0$",
         "r": "Move all terms to one side and factor.",
         "m": "M1",
         "rules": [
          [
           "Zero product property",
           "if $pq = 0$, then $p = 0$ or $q = 0$",
           "$x = 9$ or $x = -16$"
          ]
         ],
         "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
        },
        {
         "w": "$9$ cm and $16$ cm",
         "r": "A length is positive.",
         "m": "A1"
        },
        {
         "k": "$9 \\times 16 = 144 = 12^2$, and $16 - 9 = 7$."
        }
       ],
       "ans": "$9$ cm and $16$ cm"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Find the two legs of the triangle.",
       "sol": [
        {
         "p": "Each leg is the hypotenuse of one of the small triangles."
        },
        {
         "w": "$\\sqrt{9^2 + 12^2} = \\sqrt{225} = 15$ cm",
         "r": "The small triangle with the part $9$.",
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
         "w": "$\\sqrt{16^2 + 12^2} = \\sqrt{400}$",
         "r": "The small triangle with the part $16$.",
         "m": "M1"
        },
        {
         "w": "$20$ cm",
         "r": "Take the square root.",
         "m": "A1"
        },
        {
         "k": "The other rule gives the same: $25 \\times 9 = 225$ and $25 \\times 16 = 400$."
        }
       ],
       "ans": "$15$ cm and $20$ cm"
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
   "title": "The law of sines",
   "skills": "7.08",
   "topic": "Triangles without a right angle",
   "uses": [
    6
   ],
   "goal": "Use a side and its opposite angle to find other sides and angles.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "u7-p10-m1",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "In triangle $ABC$, $A = 30^\\circ$, $B = 45^\\circ$ and the side opposite $A$ is $6$. What is the side opposite $B$?",
     "hint": "sketch",
     "opts": [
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
      },
      {
       "t": "$\\dfrac{6}{\\sqrt2}$",
       "fb": "The ratio is upside down.",
       "ok": false,
       "y": "Swapped the two sines."
      },
      {
       "t": "$9$",
       "fb": "Sides are not proportional to the angles.",
       "ok": false,
       "y": "Scaled by the angle sizes."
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
     "id": "u7-p10-m2",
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
     "id": "u7-p10-m3",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "In an acute triangle, $\\dfrac{\\sin\\theta}{8} = \\dfrac{\\sin 70^\\circ}{11}$. Which is the value of $\\theta$?",
     "opts": [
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
      },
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
     "id": "u7-p10-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "In triangle $PQR$, $P = 25^\\circ$ and $Q = 95^\\circ$. Which side is the longest?",
     "opts": [
      {
       "t": "You cannot tell without a side",
       "fb": "The angles decide the order of the sides.",
       "ok": false,
       "y": "Looked for a length."
      },
      {
       "t": "$QR$",
       "fb": "It faces the smallest angle, $25^\\circ$.",
       "ok": false,
       "y": "Matched the largest side with the smallest angle."
      },
      {
       "t": "$PQ$",
       "fb": "It faces $R = 60^\\circ$.",
       "ok": false,
       "y": "Took the side between the two given angles."
      },
      {
       "t": "$PR$",
       "fb": "It faces the largest angle, $95^\\circ$ at $Q$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "In every triangle the longest side faces the largest angle. Find the third angle first."
      },
      {
       "w": "$R = 180^\\circ - 25^\\circ - 95^\\circ = 60^\\circ$",
       "r": "All three angles are now known.",
       "rules": [
        [
         "Angle sum of a triangle",
         "$A + B + C = 180^\\circ$",
         "$25^\\circ$ and $95^\\circ$"
        ]
       ],
       "y": "A line through one corner, parallel to the opposite side, shows the three angles fitting together into a straight line."
      },
      {
       "w": "The largest angle is $Q$, and it faces $PR$",
       "r": "$PR$ is the side without the letter $Q$."
      },
      {
       "k": "The sines are $0.423$, $0.996$ and $0.866$, and the sides are in proportion to them."
      }
     ],
     "marks": 1
    },
    {
     "id": "u7-p10-f1",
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
     "id": "u7-p10-f2",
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
     "id": "u7-p10-f3",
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
  },
  {
   "n": 11,
   "title": "The law of cosines",
   "skills": "7.09",
   "topic": "Triangles without a right angle",
   "uses": [
    6
   ],
   "goal": "Find a side from two sides and the angle between them, or an angle from three sides.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "u7-p11-m1",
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
       "t": "$3$",
       "fb": "Sides do not subtract like this.",
       "ok": false,
       "y": "Subtracted the two sides."
      },
      {
       "t": "$7$",
       "fb": "$c^2 = 25 + 64 - 40 = 49$.",
       "ok": true
      },
      {
       "t": "$\\sqrt{129}$",
       "fb": "The cosine term is subtracted, not added.",
       "ok": false,
       "y": "Added the cosine term."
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
     "id": "u7-p11-m2",
     "type": "mcq",
     "kind": "First step",
     "stem": "The three sides of a triangle are $7$, $8$ and $9$. What should you do first to find the largest angle?",
     "hint": "sketch",
     "opts": [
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
      },
      {
       "t": "Assume the angle is $90^\\circ$",
       "fb": "$7^2 + 8^2 \\ne 9^2$.",
       "ok": false,
       "y": "Treated it as a right triangle."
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
     "id": "u7-p11-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "In a triangle, $c^2 = 6^2 + 9^2 - 2(6)(9)\\cos 130^\\circ$. How does $c$ compare with $\\sqrt{6^2 + 9^2}$?",
     "opts": [
      {
       "t": "$c$ is shorter, because a number is subtracted",
       "fb": "Look at the sign of $\\cos 130^\\circ$.",
       "ok": false,
       "y": "Did not notice that the cosine of an obtuse angle is negative."
      },
      {
       "t": "They are equal, because the last term is $0$",
       "fb": "The last term is $0$ only when the angle is $90^\\circ$.",
       "ok": false,
       "y": "Treated the triangle as a right triangle."
      },
      {
       "t": "$c$ is longer, because $\\cos 130^\\circ$ is negative",
       "fb": "Subtracting a negative number adds to $c^2$.",
       "ok": true
      },
      {
       "t": "$c$ is shorter, because $130^\\circ$ is an obtuse angle",
       "fb": "An obtuse angle opens the sides wider, so the third side is longer.",
       "ok": false,
       "y": "Linked a wide angle with a short side."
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
     "id": "u7-p11-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "For the angle $\\theta$ that faces the side $12$ in a triangle with sides $6$, $7$ and $12$, a student finds $\\cos\\theta = -0.702$. What does the negative sign mean?",
     "opts": [
      {
       "t": "$\\theta$ is obtuse",
       "fb": "The cosine of an angle between $90^\\circ$ and $180^\\circ$ is negative.",
       "ok": true
      },
      {
       "t": "$\\theta$ is negative",
       "fb": "Angles of a triangle are between $0^\\circ$ and $180^\\circ$.",
       "ok": false,
       "y": "Gave the sign to the angle."
      },
      {
       "t": "There is a mistake, because a cosine in a triangle is positive",
       "fb": "Only acute angles have a positive cosine.",
       "ok": false,
       "y": "Used what is true in right triangles only."
      },
      {
       "t": "The triangle does not exist",
       "fb": "$6 + 7 > 12$, so it exists.",
       "ok": false,
       "y": "Took the sign as \"impossible\"."
      }
     ],
     "sol": [
      {
       "p": "Check the calculation, then find which angles have a negative cosine."
      },
      {
       "w": "$\\cos\\theta = \\dfrac{6^2 + 7^2 - 12^2}{2(6)(7)} = \\dfrac{-59}{84} = -0.702$",
       "r": "The value is correct.",
       "rules": [
        [
         "Law of cosines",
         "$c^2 = a^2 + b^2 - 2ab\\cos C$",
         "$a = 6$, $b = 7$, $c = 12$"
        ]
       ],
       "y": "A height splits the triangle into right triangles, and the cosine term corrects for the angle not being $90^\\circ$."
      },
      {
       "w": "$\\theta = 134.6^\\circ$",
       "r": "Use the inverse of cosine. The angle is obtuse."
      },
      {
       "k": "$6^2 + 7^2 = 85$ is less than $12^2 = 144$, which also says that the angle is obtuse."
      }
     ],
     "marks": 1
    },
    {
     "id": "u7-p11-f1",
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
     "id": "u7-p11-f2",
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
     "id": "u7-p11-f3",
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
   "title": "The area of any triangle",
   "skills": "7.10",
   "topic": "Triangles without a right angle",
   "uses": [
    2,
    6
   ],
   "goal": "Find an area from two sides and the angle between them, and go back from an area to a side or an angle.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "u7-p12-m1",
     "type": "mcq",
     "kind": "Exam style",
     "stem": "What is the area of a triangle with sides $10$ and $12$ and an included angle of $150^\\circ$?",
     "hint": "sketch",
     "opts": [
      {
       "t": "$120$",
       "fb": "The half and the sine are both missing.",
       "ok": false,
       "y": "Multiplied the sides."
      },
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
     "id": "u7-p12-m2",
     "type": "mcq",
     "kind": "First step",
     "stem": "A triangle has sides $7$ cm, $10$ cm and $12$ cm. Which angle do you need to find its area with $\\dfrac12 (7)(10)\\sin\\theta$?\n\n[[geo auto | poly 0,0 10,0 0.24,7 | side 10,0 0,0 10 cm | side 0.24,7 10,0 12 cm | side 0,0 0.24,7 7 cm]]",
     "opts": [
      {
       "t": "Any of the three angles",
       "fb": "The angle has to match the two sides.",
       "ok": false,
       "y": "Thought that any angle works with any two sides."
      },
      {
       "t": "The angle opposite the $10$ cm side",
       "fb": "That angle is between the $7$ cm and $12$ cm sides.",
       "ok": false,
       "y": "Chose an angle opposite one of the two sides in the formula."
      },
      {
       "t": "The angle opposite the $12$ cm side",
       "fb": "The formula needs the angle between the two sides that you multiply.",
       "ok": true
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
     "id": "u7-p12-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A triangle has area $24$ cm$^2$. Two of its sides are $8$ cm and $12$ cm. Which could be the angle between them?",
     "opts": [
      {
       "t": "$30^\\circ$ or $150^\\circ$",
       "fb": "$\\sin\\theta = 0.5$ has an acute and an obtuse answer.",
       "ok": true
      },
      {
       "t": "$60^\\circ$ or $120^\\circ$",
       "fb": "These have cosine $\\pm 0.5$, not sine $0.5$.",
       "ok": false,
       "y": "Used the cosine in place of the sine."
      },
      {
       "t": "$30^\\circ$ only",
       "fb": "The obtuse angle $150^\\circ$ has the same sine.",
       "ok": false,
       "y": "Kept only the angle that the calculator shows."
      },
      {
       "t": "$14.5^\\circ$ or $165.5^\\circ$",
       "fb": "The formula has a factor of $\\dfrac12$.",
       "ok": false,
       "y": "Used $ab\\sin C$ and left out the half."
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
     "id": "u7-p12-m4",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Two sides of a triangle are $8$ and $10$. The angle between them can change. For which angle is the area the largest?",
     "opts": [
      {
       "t": "$180^\\circ$",
       "fb": "Then the triangle is flat and its area is $0$.",
       "ok": false,
       "y": "Thought that a larger angle always gives more area."
      },
      {
       "t": "$45^\\circ$",
       "fb": "$\\sin 45^\\circ = 0.707$ is less than $1$.",
       "ok": false,
       "y": "Took the middle of $0^\\circ$ and $90^\\circ$."
      },
      {
       "t": "$60^\\circ$",
       "fb": "$\\sin 60^\\circ = 0.866$ is less than $1$.",
       "ok": false,
       "y": "Thought of an equilateral triangle."
      },
      {
       "t": "$90^\\circ$",
       "fb": "$\\sin\\theta$ has its largest value, $1$, at $90^\\circ$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Write the area with $\\sin\\theta$. The two sides are fixed, so only the sine changes."
      },
      {
       "w": "Area $= \\dfrac12 (8)(10)\\sin\\theta = 40\\sin\\theta$",
       "r": "Put in the two sides.",
       "rules": [
        [
         "Area from two sides and an angle",
         "$\\text{Area} = \\dfrac12 ab\\sin C$, where $C$ is the angle between sides $a$ and $b$",
         "$a = 8$, $b = 10$"
        ]
       ],
       "y": "The height of the triangle is $b\\sin C$, so this is half of base times height."
      },
      {
       "w": "The largest value of $\\sin\\theta$ is $1$, at $\\theta = 90^\\circ$",
       "r": "The area is then $40$."
      },
      {
       "k": "With $8$ as the base, the height is at most $10$, when the other side stands straight up."
      }
     ],
     "marks": 1
    },
    {
     "id": "u7-p12-f1",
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
     "id": "u7-p12-f2",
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
     "id": "u7-p12-f3",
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
   "n": 13,
   "title": "Regular polygons and composite areas",
   "skills": "7.13, 7.15",
   "topic": "Area",
   "uses": [
    8,
    12
   ],
   "goal": "Cut a regular polygon into equal triangles, and add or subtract areas.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "u7-p13-m1",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "What is the central angle of each triangle in a regular hexagon?\n\n[[geo auto | poly -2.5,-4.33 2.5,-4.33 5,0 2.5,4.33 -2.5,4.33 -5,0 | dash 0,0 -2.5,-4.33 | dash 0,0 2.5,-4.33 | dash 0,0 5,0 | dash 0,0 2.5,4.33 | dash 0,0 -2.5,4.33 | dash 0,0 -5,0 | ang 0,0 -2.5,-4.33 2.5,-4.33 ?]]",
     "opts": [
      {
       "t": "$60^\\circ$",
       "fb": "$360 \\div 6$.",
       "ok": true
      },
      {
       "t": "$30^\\circ$",
       "fb": "This is half of the central angle.",
       "ok": false,
       "y": "$30^\\circ$ is the half angle you get after drawing an altitude."
      },
      {
       "t": "$120^\\circ$",
       "fb": "This is the interior angle.",
       "ok": false,
       "y": "$120^\\circ$ is the angle inside the hexagon at a corner, not at the center."
      },
      {
       "t": "$45^\\circ$",
       "fb": "This is for $8$ sides.",
       "ok": false,
       "y": "$45^\\circ$ is $360^\\circ \\div 8$, which is for an octagon."
      }
     ],
     "sol": [
      {
       "p": "The triangles meet at the center and fill it, so they share one full turn equally."
      },
      {
       "w": "$\\dfrac{360^\\circ}{6} = 60^\\circ$",
       "r": "Share the full turn between the six triangles.",
       "rules": [
        [
         "Central angle of a regular polygon",
         "central angle $= \\dfrac{360^\\circ}{n}$",
         "$n = 6$"
        ]
       ],
       "y": "The $n$ equal triangles meet at the center, and together their angles there make one full turn."
      },
      {
       "k": "Six angles of $60^\\circ$ make $360^\\circ$, and each triangle is then equilateral."
      }
     ],
     "marks": 1
    },
    {
     "id": "u7-p13-m2",
     "type": "mcq",
     "kind": "First step",
     "stem": "A regular octagon has sides of $6$ cm. Its apothem $a$ goes from the center to the middle of a side. Which expression is equal to $a$?\n\n[[geo auto 230 230 | poly -3,-7.24 3,-7.24 7.24,-3 7.24,3 3,7.24 -3,7.24 -7.24,3 -7.24,-3 | dash 0,0 -3,-7.24 | dash 0,0 3,-7.24 | seg 0,0 0,-7.24 | rt 0,-7.24 3,-7.24 0,0 | side 3,-7.24 -3,-7.24 6 cm | tag 0,-4.6 w a]]",
     "opts": [
      {
       "t": "$3\\tan 22.5^\\circ$",
       "fb": "$a$ is next to the angle, so it is at the bottom of the ratio.",
       "ok": false,
       "y": "Solved for $a$ the wrong way."
      },
      {
       "t": "$\\dfrac{6}{\\tan 45^\\circ}$",
       "fb": "The right triangle has half of the side and half of the angle.",
       "ok": false,
       "y": "Did not halve."
      },
      {
       "t": "$\\dfrac{3}{\\tan 22.5^\\circ}$",
       "fb": "Half of the side is $3$, and half of the central angle is $22.5^\\circ$.",
       "ok": true
      },
      {
       "t": "$\\dfrac{3}{\\sin 22.5^\\circ}$",
       "fb": "This is the distance from the center to a corner.",
       "ok": false,
       "y": "Found the hypotenuse."
      }
     ],
     "sol": [
      {
       "p": "The apothem cuts one of the eight triangles into two right triangles. Find the angle and the short leg."
      },
      {
       "w": "$360^\\circ \\div 8 = 45^\\circ$ and $45^\\circ \\div 2 = 22.5^\\circ$",
       "r": "The angle at the center of the right triangle.",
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
       "w": "$\\tan 22.5^\\circ = \\dfrac3a$, so $a = \\dfrac{3}{\\tan 22.5^\\circ} = 7.24$ cm",
       "r": "Half of the side is opposite the angle.",
       "rules": [
        [
         "Tangent ratio",
         "$\\tan\\theta = \\dfrac{\\text{opposite}}{\\text{adjacent}}$",
         "opposite $3$, adjacent $a$"
        ]
       ],
       "y": "Tangent measures the steepness of a line at angle $\\theta$: rise over run. Every right triangle with that angle has the same steepness."
      },
      {
       "k": "The whole octagon is $14.5$ cm wide, a little more than two sides, which fits the diagram."
      }
     ],
     "marks": 1
    },
    {
     "id": "u7-p13-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "To find the area of a regular hexagon with sides of $4$ cm, a student writes $\\dfrac12 (4)(4)\\sin 60^\\circ = 6.93$ cm$^2$. What is the area?",
     "opts": [
      {
       "t": "$27.7$ cm$^2$",
       "fb": "This is four triangles.",
       "ok": false,
       "y": "Multiplied by the length of a side."
      },
      {
       "t": "$6.93$ cm$^2$",
       "fb": "This is one of the six triangles.",
       "ok": false,
       "y": "Forgot the other triangles."
      },
      {
       "t": "$41.6$ cm$^2$",
       "fb": "The hexagon has six of these triangles.",
       "ok": true
      },
      {
       "t": "$83.1$ cm$^2$",
       "fb": "This is twelve triangles.",
       "ok": false,
       "y": "Left out the $\\dfrac12$."
      }
     ],
     "sol": [
      {
       "p": "Ask how many equal triangles there are around the center."
      },
      {
       "w": "$6 \\times \\dfrac12 (4)(4)\\sin 60^\\circ = 24\\sqrt3$",
       "r": "In a hexagon each triangle is equilateral.",
       "rules": [
        [
         "Area of a regular polygon",
         "$n$ equal triangles: $A = n \\times \\dfrac12 r^2 \\sin\\dfrac{360^\\circ}{n}$, or $A = \\dfrac12 \\times \\text{perimeter} \\times \\text{apothem}$",
         "$n = 6$, $r = 4$"
        ]
       ],
       "y": "Lines from the center to the corners cut the polygon into equal isosceles triangles. The apothem is the height of each one."
      },
      {
       "w": "$41.6$ cm$^2$",
       "r": "Multiply."
      },
      {
       "k": "The hexagon fits in a rectangle of $8$ by $6.93$ with area $55.4$, and it fills three quarters of it."
      }
     ],
     "marks": 1
    },
    {
     "id": "u7-p13-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "Regular polygons with more and more sides are drawn inside a circle of radius $10$ cm. Which number does their area get close to?",
     "opts": [
      {
       "t": "$20\\pi$ cm$^2$",
       "fb": "This is the length of the circle in centimeters.",
       "ok": false,
       "y": "Used the circumference."
      },
      {
       "t": "$100\\pi$ cm$^2$",
       "fb": "The polygons fill more and more of the circle.",
       "ok": true
      },
      {
       "t": "It grows without limit",
       "fb": "Every polygon stays inside the circle.",
       "ok": false,
       "y": "Thought that more sides always means much more area."
      },
      {
       "t": "$400$ cm$^2$",
       "fb": "This is the area of a square around the circle.",
       "ok": false,
       "y": "Took the outside square."
      }
     ],
     "sol": [
      {
       "p": "Think of what is left between the polygon and the circle when there are many sides."
      },
      {
       "w": "The gaps get smaller and smaller",
       "r": "The polygon looks more and more like the circle."
      },
      {
       "w": "$\\pi(10)^2 = 100\\pi$",
       "r": "The area of the circle.",
       "rules": [
        [
         "Area of a circle",
         "$A = \\pi r^2$, where $r$ is the radius",
         "$r = 10$"
        ]
       ],
       "y": "Cutting a circle into thin slices and fitting them together makes almost a rectangle $r$ high and $\\pi r$ long."
      },
      {
       "k": "$100\\pi = 314$. With $6$ sides the area is $260$, with $12$ sides $300$ and with $60$ sides $314$."
      }
     ],
     "marks": 1
    },
    {
     "id": "u7-p13-f1",
     "type": "frq",
     "level": "Basic",
     "title": "A hexagonal table",
     "stem": "A table top is a regular hexagon with sides of $10$ dm.\n\n[[geo auto 230 210 | poly -5,-8.66 5,-8.66 10,0 5,8.66 -5,8.66 -10,0 | dash 0,0 -5,-8.66 | dash 0,0 5,-8.66 | dash 0,0 10,0 | dash 0,0 5,8.66 | dash 0,0 -5,8.66 | dash 0,0 -10,0 | side 5,-8.66 -5,-8.66 10 dm]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Explain why each of the six triangles is equilateral.",
       "sol": [
        {
         "p": "Find the angle at the center first. Then use that two sides of each triangle are equal."
        },
        {
         "w": "$360^\\circ \\div 6 = 60^\\circ$",
         "r": "The angle at the center.",
         "m": "M1",
         "rules": [
          [
           "Central angle of a regular polygon",
           "central angle $= \\dfrac{360^\\circ}{n}$",
           "$n = 6$"
          ]
         ],
         "y": "The $n$ equal triangles meet at the center, and together their angles there make one full turn."
        },
        {
         "w": "The other two angles are equal and add to $120^\\circ$, so all angles are $60^\\circ$",
         "r": "The lines from the center to the corners are equal.",
         "m": "R1",
         "rules": [
          [
           "Angle sum of a triangle",
           "$A + B + C = 180^\\circ$",
           "$60^\\circ$ and two equal angles"
          ]
         ],
         "y": "A line through one corner, parallel to the opposite side, shows the three angles fitting together into a straight line."
        },
        {
         "k": "A triangle with three angles of $60^\\circ$ has three equal sides, so the lines from the center are also $10$ dm."
        }
       ],
       "ans": "All three angles are $60^\\circ$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the area of the table top. Give an exact answer.",
       "sol": [
        {
         "p": "Find the area of one triangle and multiply by $6$."
        },
        {
         "w": "$6 \\times \\dfrac12 (10)(10)\\sin 60^\\circ$",
         "r": "Six equal triangles.",
         "m": "M1",
         "rules": [
          [
           "Area of a regular polygon",
           "$n$ equal triangles: $A = n \\times \\dfrac12 r^2 \\sin\\dfrac{360^\\circ}{n}$, or $A = \\dfrac12 \\times \\text{perimeter} \\times \\text{apothem}$",
           "$n = 6$, $r = 10$"
          ]
         ],
         "y": "Lines from the center to the corners cut the polygon into equal isosceles triangles. The apothem is the height of each one."
        },
        {
         "w": "$150\\sqrt3$ dm$^2$",
         "r": "$\\sin 60^\\circ = \\dfrac{\\sqrt3}{2}$.",
         "m": "A1"
        },
        {
         "k": "The height of one triangle is $5\\sqrt3$, and $6 \\times \\dfrac12 \\times 10 \\times 5\\sqrt3 = 150\\sqrt3$, about $260$."
        }
       ],
       "ans": "$150\\sqrt3$ dm$^2$"
      }
     ],
     "marks": 4
    },
    {
     "id": "u7-p13-f2",
     "type": "frq",
     "level": "On-level",
     "title": "A regular pentagon",
     "stem": "A regular pentagon has sides of length $8$ cm.\n\n[[geo auto | poly -2.939,-4.045 2.939,-4.045 4.755,1.545 0,5 -4.755,1.545 | side 2.939,-4.045 -2.939,-4.045 8 cm]]",
     "parts": [
      {
       "label": "a",
       "marks": 5,
       "text": "Find the area.",
       "sol": [
        {
         "p": "Split the pentagon into five equal triangles from the center. Half of one is a right triangle with a $4$ cm leg."
        },
        {
         "f": "[[geo auto 260 260 | poly -2.939,-4.045 2.939,-4.045 4.755,1.545 0,5 -4.755,1.545 | part 0,0 -2.939,-4.045 2.939,-4.045 | dash 0,0 -2.939,-4.045 | dash 0,0 2.939,-4.045 | dash 0,0 4.755,1.545 | dash 0,0 0,5 | dash 0,0 -4.755,1.545 | seg 0,0 0,-4.045 | rt 0,-4.045 0,0 2.939,-4.045 | side 2.939,-4.045 0,-4.045 4 cm | side 0,-4.045 0,0 a | ang 0,0 0,-4.045 2.939,-4.045 36°]]",
         "c": "Let $a$ be the distance from the center to the middle of a side."
        },
        {
         "w": "Central angle $360 \\div 5 = 72^\\circ$, half is $36^\\circ$",
         "r": "Find the angle of one triangle at the center, then halve it.",
         "m": "M1",
         "rules": [
          [
           "Central angle of a regular polygon",
           "central angle $= \\dfrac{360^\\circ}{n}$",
           "$n = 5$"
          ],
          [
           "Isosceles triangle altitude",
           "the altitude to the base bisects the base and the top angle",
           ""
          ]
         ],
         "y": "The $n$ equal triangles meet at the center, and together their angles there make one full turn.\nThe altitude makes two right triangles with equal hypotenuses and a shared leg, so the two halves are congruent."
        },
        {
         "w": "$a = \\dfrac{4}{\\tan 36^\\circ} = 5.506$ cm",
         "r": "The $4$ cm side faces the $36^\\circ$ angle and $a$ touches it.",
         "m": "M1A1",
         "rules": [
          [
           "Tangent ratio",
           "$\\tan\\theta = \\dfrac{\\text{opposite}}{\\text{adjacent}}$",
           "opposite $4$, adjacent $a$"
          ]
         ],
         "y": "Tangent measures the steepness of a line at angle $\\theta$: rise over run. Every right triangle with that angle has the same steepness."
        },
        {
         "w": "Area $= 5 \\times \\dfrac12 \\times 8 \\times 5.506$",
         "r": "Add five triangles, each with base $8$ and height $a$.",
         "m": "M1",
         "rules": [
          [
           "Area of a triangle",
           "$A = \\dfrac12 bh$",
           "$b = 8$, and the height is $5.506$"
          ]
         ],
         "y": "A triangle is half of a rectangle with the same base and height."
        },
        {
         "w": "$110$ cm$^2$",
         "r": "Round to $3$ significant figures.",
         "m": "A1"
        },
        {
         "k": "The pentagon fits inside a circle of radius $\\dfrac{4}{\\sin 36^\\circ} \\approx 6.81$, area about $146$ cm$^2$, so $110$ is sensible."
        }
       ],
       "ans": "$110$ cm$^2$"
      }
     ],
     "marks": 5
    },
    {
     "id": "u7-p13-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "A frame with a hole",
     "stem": "A flat metal plate is a regular decagon ($10$ sides). Its center is $60$ cm from each corner. A circle of radius $15$ cm is cut out of the middle.\n\n[[geo auto 240 240 | poly 0,60 -35.27,48.54 -57.06,18.54 -57.06,-18.54 -35.27,-48.54 0,-60 35.27,-48.54 57.06,-18.54 57.06,18.54 35.27,48.54 | circ 0,0 15 | dash 0,0 57.06,18.54 | dot 0,0 | name 33,18 60 cm]]",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find the area of the plate after the circle is cut out.",
       "sol": [
        {
         "p": "The area is the decagon minus the circle. Cut the decagon into ten triangles."
        },
        {
         "w": "$360^\\circ \\div 10 = 36^\\circ$",
         "r": "The central angle of each triangle.",
         "m": "M1",
         "rules": [
          [
           "Central angle of a regular polygon",
           "central angle $= \\dfrac{360^\\circ}{n}$",
           "$n = 10$"
          ]
         ],
         "y": "The $n$ equal triangles meet at the center, and together their angles there make one full turn."
        },
        {
         "w": "$10 \\times \\dfrac12 (60)(60)\\sin 36^\\circ = 10\\,580$ cm$^2$",
         "r": "The area of the decagon.",
         "m": "M1",
         "rules": [
          [
           "Area of a regular polygon",
           "$n$ equal triangles: $A = n \\times \\dfrac12 r^2 \\sin\\dfrac{360^\\circ}{n}$, or $A = \\dfrac12 \\times \\text{perimeter} \\times \\text{apothem}$",
           "$n = 10$, $r = 60$"
          ]
         ],
         "y": "Lines from the center to the corners cut the polygon into equal isosceles triangles. The apothem is the height of each one."
        },
        {
         "w": "$10\\,580 - \\pi(15)^2 = 9873$ cm$^2$",
         "r": "Subtract the circle, $706.9$ cm$^2$.",
         "m": "A1",
         "rules": [
          [
           "Area of a circle",
           "$A = \\pi r^2$, where $r$ is the radius",
           "$r = 15$"
          ]
         ],
         "y": "Cutting a circle into thin slices and fitting them together makes almost a rectangle $r$ high and $\\pi r$ long."
        },
        {
         "k": "A circle of radius $60$ has area $11\\,310$ cm$^2$, and the decagon inside it is a little smaller."
        }
       ],
       "ans": "$9870$ cm$^2$ to $3$ significant figures"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Find the perimeter of the decagon.",
       "sol": [
        {
         "p": "Half of a side is a leg of a right triangle with hypotenuse $60$ and half of the central angle."
        },
        {
         "w": "half of a side: $60\\sin 18^\\circ = 18.54$ cm",
         "r": "Half of $36^\\circ$ is $18^\\circ$.",
         "m": "M1",
         "rules": [
          [
           "Sine ratio",
           "$\\sin\\theta = \\dfrac{\\text{opposite}}{\\text{hypotenuse}}$",
           "hypotenuse $60$, $\\theta = 18^\\circ$"
          ]
         ],
         "y": "Right triangles with the same acute angle are similar, so this ratio of sides is the same in all of them, whatever their size."
        },
        {
         "w": "side: $2 \\times 18.54 = 37.08$ cm",
         "r": "Double it.",
         "m": "A1"
        },
        {
         "w": "$10 \\times 37.08 = 371$ cm",
         "r": "Ten equal sides.",
         "m": "A1"
        },
        {
         "k": "The circle around the plate has length $2\\pi(60) = 377$ cm, a little more."
        }
       ],
       "ans": "$371$ cm"
      },
      {
       "label": "c",
       "marks": 1,
       "text": "The metal has a mass of $1.2$ g per cm$^2$. Find the mass of the plate in kilograms.",
       "sol": [
        {
         "p": "Multiply the area by the mass of one square centimeter, then change to kilograms."
        },
        {
         "w": "$9873 \\times 1.2 \\div 1000 = 11.8$ kg",
         "r": "$1000$ g is $1$ kg.",
         "m": "A1"
        },
        {
         "k": "$10\\,000 \\times 1.2 = 12\\,000$ g is $12$ kg, close to the answer."
        }
       ],
       "ans": "$11.8$ kg"
      }
     ],
     "marks": 7
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 14,
   "title": "Choosing and combining the rules",
   "skills": "7.14",
   "topic": "Triangles without a right angle",
   "uses": [
    10,
    11,
    12
   ],
   "goal": "Decide which rule fits what you know, and use more than one rule in a figure.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "u7-p14-m1",
     "type": "mcq",
     "kind": "First step",
     "stem": "You know the three sides of a triangle and want all of its angles. Which rule must come first?",
     "opts": [
      {
       "t": "The area formula with sine",
       "fb": "The area is not known.",
       "ok": false,
       "y": "Used a formula with two unknowns."
      },
      {
       "t": "The law of sines",
       "fb": "It needs one angle and the side opposite it.",
       "ok": false,
       "y": "Started with a rule that has no complete pair."
      },
      {
       "t": "The law of cosines",
       "fb": "It is the only one that works with no angle known.",
       "ok": true
      },
      {
       "t": "The angle sum of a triangle",
       "fb": "No angle is known yet.",
       "ok": false,
       "y": "Used the angle sum before finding any angle."
      }
     ],
     "sol": [
      {
       "p": "Check what each rule needs before it can start."
      },
      {
       "w": "Three sides and no angle: $\\cos C = \\dfrac{a^2 + b^2 - c^2}{2ab}$",
       "r": "Use the rule that links three sides with one angle, solved for the angle.",
       "rules": [
        [
         "Law of cosines",
         "$c^2 = a^2 + b^2 - 2ab\\cos C$",
         "$c$ is the side opposite the angle you want"
        ]
       ],
       "y": "A height splits the triangle into right triangles, and the cosine term corrects for the angle not being $90^\\circ$."
      },
      {
       "k": "After one angle is found there is a complete pair, and then the law of sines can be used too."
      }
     ],
     "marks": 1
    },
    {
     "id": "u7-p14-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "In the diagram, $BD$ is a side of both triangles. You want $CD$. What should you find first?\n\n[[geo auto | poly 0,0 10,0 6,5.2 | poly 10,0 6,5.2 13,7 | side 10,0 0,0 10 | side 0,0 6,5.2 8 | tag 0,0 sw A | tag 10,0 se B | tag 6,5.2 nw D | tag 13,7 ne C | ang 0,0 10,0 6,5.2 41° | ang 10,0 13,7 6,5.2 61° | ang 13,7 6,5.2 10,0 52°]]",
     "opts": [
      {
       "t": "$CD$, with the law of sines in triangle $BCD$",
       "fb": "No side of triangle $BCD$ is known yet.",
       "ok": false,
       "y": "Started in the triangle with no known side."
      },
      {
       "t": "$CD$, with the law of cosines in triangle $BCD$",
       "fb": "That needs two sides of triangle $BCD$.",
       "ok": false,
       "y": "Used a rule before its values were known."
      },
      {
       "t": "$BD$, with the law of sines in triangle $ABD$",
       "fb": "Triangle $ABD$ has no complete pair.",
       "ok": false,
       "y": "Used the law of sines when the angle is between the known sides."
      },
      {
       "t": "$BD$, with the law of cosines in triangle $ABD$",
       "fb": "Then $BD$ and the $52^\\circ$ angle are a complete pair in triangle $BCD$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Start in the triangle where you know more, and look for the side that the triangles share."
      },
      {
       "w": "In triangle $ABD$: two sides and the angle between them",
       "r": "List what is known in the first triangle.",
       "rules": [
        [
         "Law of cosines",
         "$c^2 = a^2 + b^2 - 2ab\\cos C$",
         "$a = 10$, $b = 8$, $C = 41^\\circ$, $c = BD$"
        ]
       ],
       "y": "A height splits the triangle into right triangles, and the cosine term corrects for the angle not being $90^\\circ$."
      },
      {
       "w": "In triangle $BCD$: $BD$ is opposite $52^\\circ$, and $CD$ is opposite $61^\\circ$",
       "r": "Use the shared side as the known side of the second triangle.",
       "rules": [
        [
         "Law of sines",
         "$\\dfrac{a}{\\sin A} = \\dfrac{b}{\\sin B} = \\dfrac{c}{\\sin C}$",
         "$a = BD$, $A = 52^\\circ$, $b = CD$, $B = 61^\\circ$"
        ]
       ],
       "y": "Each ratio equals the diameter of the circle through the three corners."
      },
      {
       "k": "Triangle $BCD$ has two angles but no side at the start, so nothing can be found there before $BD$."
      }
     ],
     "marks": 1
    },
    {
     "id": "u7-p14-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "In a triangle, $a = 5$, $b = 7$ and $c = 11$. A student finds $A$ correctly with the law of cosines, then uses the law of sines and gets $C = 47.8^\\circ$. What is wrong?",
     "opts": [
      {
       "t": "$C$ should be $42.2^\\circ$",
       "fb": "$C$ is opposite the longest side, so it is the largest angle.",
       "ok": false,
       "y": "Subtracted from $90^\\circ$ instead of $180^\\circ$."
      },
      {
       "t": "$C$ is obtuse, so it is $132.2^\\circ$",
       "fb": "$5^2 + 7^2 < 11^2$, so the largest angle is more than $90^\\circ$.",
       "ok": true
      },
      {
       "t": "The law of sines cannot be used after the law of cosines",
       "fb": "It can, but the inverse sine shows only acute angles.",
       "ok": false,
       "y": "Blamed the rule instead of the inverse sine."
      },
      {
       "t": "Nothing is wrong",
       "fb": "Test the largest angle: $25 + 49$ is less than $121$.",
       "ok": false,
       "y": "Accepted the acute angle that the calculator shows."
      }
     ],
     "sol": [
      {
       "p": "The inverse sine never shows an obtuse angle. Test whether the largest angle should be one."
      },
      {
       "w": "$5^2 + 7^2 = 74$ and $11^2 = 121$",
       "r": "Compare the squares of the sides.",
       "rules": [
        [
         "Acute and obtuse test",
         "with longest side $c$: $c^2 < a^2 + b^2$ is acute and $c^2 > a^2 + b^2$ is obtuse",
         "the longest side is $11$"
        ]
       ],
       "y": "Opening the angle facing $c$ past $90^\\circ$ pushes its ends apart, so $c$ grows longer than in the right triangle. Closing it makes $c$ shorter."
      },
      {
       "w": "$C = 180^\\circ - 47.8^\\circ = 132.2^\\circ$",
       "r": "The angle is obtuse, so take the other angle with the same sine.",
       "rules": [
        [
         "Ambiguous case",
         "$\\sin B = k < 1$ allows $B$ and $180^\\circ - B$; keep each one with $A + B < 180^\\circ$",
         "$k = \\sin 47.8^\\circ$"
        ]
       ],
       "y": "Supplementary angles have the same sine."
      },
      {
       "k": "The law of cosines gives $\\cos C = \\dfrac{25 + 49 - 121}{70} = -0.671$, so $C = 132.2^\\circ$ at once."
      }
     ],
     "marks": 1
    },
    {
     "id": "u7-p14-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "For which triangle can you use the law of sines in the **first** step?",
     "opts": [
      {
       "t": "$a = 8$, $b = 11$, $C = 47^\\circ$",
       "fb": "No side is known together with its opposite angle.",
       "ok": false,
       "y": "Took the angle between the sides as opposite."
      },
      {
       "t": "$a = 5$, $b = 6$, $c = 9$",
       "fb": "No angle is known.",
       "ok": false,
       "y": "Used the law of sines without an angle."
      },
      {
       "t": "$A = 40^\\circ$, $B = 75^\\circ$, $a = 9$",
       "fb": "You know the angle $A$ and the side that faces it.",
       "ok": true
      },
      {
       "t": "$A = 40^\\circ$, $B = 75^\\circ$, $C = 65^\\circ$",
       "fb": "Without a side you only know the shape, not the size.",
       "ok": false,
       "y": "Did not look for a side."
      }
     ],
     "sol": [
      {
       "p": "The law of sines needs one complete pair: a side and the angle that faces it."
      },
      {
       "w": "$a = 9$ faces $A = 40^\\circ$",
       "r": "This is a complete pair."
      },
      {
       "w": "$\\dfrac{b}{\\sin 75^\\circ} = \\dfrac{9}{\\sin 40^\\circ}$",
       "r": "Only $b$ is unknown.",
       "rules": [
        [
         "Law of sines",
         "$\\dfrac{a}{\\sin A} = \\dfrac{b}{\\sin B} = \\dfrac{c}{\\sin C}$",
         "$a = 9$, $A = 40^\\circ$, $B = 75^\\circ$"
        ]
       ],
       "y": "Each ratio equals the diameter of the circle through the three corners."
      },
      {
       "k": "It gives $b = 13.5$. This is longer than $9$, as it faces the larger angle."
      }
     ],
     "marks": 1
    },
    {
     "id": "u7-p14-f1",
     "type": "frq",
     "level": "Basic",
     "title": "A side, then an angle",
     "stem": "In triangle $ABC$, $AB = 10$ cm, $AC = 7$ cm and $A = 65^\\circ$.\n\n[[geo auto | poly 0,0 10,0 2.96,6.34 | side 10,0 0,0 10 cm | side 0,0 2.96,6.34 7 cm | ang 0,0 10,0 2.96,6.34 65° | tag 0,0 sw A | tag 10,0 e B | tag 2.96,6.34 n C]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find $BC$.",
       "sol": [
        {
         "p": "The known angle is between the known sides, so one rule fits."
        },
        {
         "w": "$BC^2 = 10^2 + 7^2 - 2(10)(7)\\cos 65^\\circ = 89.83\\ldots$",
         "r": "Substitute the two sides and the angle.",
         "m": "M1",
         "rules": [
          [
           "Law of cosines",
           "$c^2 = a^2 + b^2 - 2ab\\cos C$",
           "$a = 10$, $b = 7$, $C = 65^\\circ$, $c = BC$"
          ]
         ],
         "y": "A height splits the triangle into right triangles, and the cosine term corrects for the angle not being $90^\\circ$."
        },
        {
         "w": "$BC = 9.48$ $(9.4780\\ldots)$ cm",
         "r": "Take the square root.",
         "m": "A1"
        },
        {
         "k": "With a right angle at $A$ the side would be $12.2$, so an acute angle should give less."
        }
       ],
       "ans": "$9.48$ cm"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Find angle $B$.",
       "sol": [
        {
         "p": "Now $BC$ and angle $A$ are a complete pair. Angle $B$ is opposite the $7$ cm side."
        },
        {
         "w": "$\\dfrac{\\sin B}{7} = \\dfrac{\\sin 65^\\circ}{9.4780\\ldots}$",
         "r": "Write the law of sines with the sines on top.",
         "m": "M1",
         "rules": [
          [
           "Law of sines",
           "$\\dfrac{a}{\\sin A} = \\dfrac{b}{\\sin B} = \\dfrac{c}{\\sin C}$",
           "$a = 9.4780\\ldots$, $A = 65^\\circ$, $b = 7$"
          ]
         ],
         "y": "Each ratio equals the diameter of the circle through the three corners."
        },
        {
         "w": "$\\sin B = 0.6693\\ldots$",
         "r": "Multiply both sides by $7$.",
         "m": "M1"
        },
        {
         "w": "$B = 42.0^\\circ$ $(42.017\\ldots)$",
         "r": "Use the inverse sine. $B$ is acute, because $7$ cm is the shortest side.",
         "m": "A1",
         "rules": [
          [
           "Inverse trigonometric ratio",
           "if $\\sin\\theta = k$, then $\\theta = \\sin^{-1}k$, and the same for $\\cos$ and $\\tan$",
           "$k = 0.6693\\ldots$"
          ]
         ],
         "y": "The inverse runs the ratio backwards: it takes the ratio of the sides and gives the acute angle that has it."
        },
        {
         "k": "That leaves $73.0^\\circ$ for $C$, opposite the longest side, $10$ cm."
        }
       ],
       "ans": "$42.0^\\circ$"
      }
     ],
     "marks": 5
    },
    {
     "id": "u7-p14-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Two triangles in a sign",
     "stem": "A sign has the shape of the four-sided figure $ABCD$. $AB = 9$ dm, $BC = 7$ dm, $\\angle ABC = 110^\\circ$, $\\angle CAD = 48^\\circ$ and $\\angle ADC = 65^\\circ$.\n\n[[geo auto | poly 0,0 7.795,-4.499 13.157,0 8.942,9.931 | dash 0,0 13.157,0 | side 7.795,-4.499 0,0 9 dm | side 13.157,0 7.795,-4.499 7 dm | ang 7.795,-4.499 13.157,0 0,0 110° | ang 0,0 13.157,0 8.942,9.931 48° | ang 8.942,9.931 0,0 13.157,0 65° | tag 0,0 w A | tag 7.795,-4.499 s B | tag 13.157,0 e C | tag 8.942,9.931 n D]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find $AC$.",
       "sol": [
        {
         "p": "In triangle $ABC$ you know two sides and the angle between them."
        },
        {
         "w": "$AC^2 = 9^2 + 7^2 - 2(9)(7)\\cos 110^\\circ$",
         "r": "$AC$ faces the angle at $B$.",
         "m": "M1",
         "rules": [
          [
           "Law of cosines",
           "$c^2 = a^2 + b^2 - 2ab\\cos C$",
           "$a = 9$, $b = 7$, $C = 110^\\circ$"
          ]
         ],
         "y": "A height splits the triangle into right triangles, and the cosine term corrects for the angle not being $90^\\circ$."
        },
        {
         "w": "$AC = \\sqrt{173.09\\ldots} = 13.2$ dm",
         "r": "Take the square root.",
         "m": "A1"
        },
        {
         "k": "The angle is obtuse, so $AC$ is longer than $\\sqrt{9^2 + 7^2} = 11.4$."
        }
       ],
       "ans": "$13.2$ dm"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find $CD$.",
       "sol": [
        {
         "p": "$AC$ is also a side of triangle $ACD$, and it faces the known angle at $D$."
        },
        {
         "w": "$\\dfrac{CD}{\\sin 48^\\circ} = \\dfrac{13.156\\ldots}{\\sin 65^\\circ}$",
         "r": "$CD$ faces the angle at $A$.",
         "m": "M1",
         "rules": [
          [
           "Law of sines",
           "$\\dfrac{a}{\\sin A} = \\dfrac{b}{\\sin B} = \\dfrac{c}{\\sin C}$",
           "$AC = 13.156\\ldots$, $D = 65^\\circ$"
          ]
         ],
         "y": "Each ratio equals the diameter of the circle through the three corners."
        },
        {
         "w": "$CD = 10.8$ dm",
         "r": "Multiply by $\\sin 48^\\circ$.",
         "m": "A1"
        },
        {
         "k": "$48^\\circ < 65^\\circ$, so $CD$ must be shorter than $AC$, and $10.8 < 13.2$."
        }
       ],
       "ans": "$10.8$ dm"
      },
      {
       "label": "c",
       "marks": 3,
       "text": "Find the area of the sign.",
       "sol": [
        {
         "p": "Add the areas of the two triangles. For the second one you need the angle between $AC$ and $CD$."
        },
        {
         "w": "$\\angle ACD = 180^\\circ - 48^\\circ - 65^\\circ = 67^\\circ$",
         "r": "The third angle.",
         "m": "A1",
         "rules": [
          [
           "Angle sum of a triangle",
           "$A + B + C = 180^\\circ$",
           "$48^\\circ$ and $65^\\circ$"
          ]
         ],
         "y": "A line through one corner, parallel to the opposite side, shows the three angles fitting together into a straight line."
        },
        {
         "w": "$\\dfrac12 (9)(7)\\sin 110^\\circ + \\dfrac12 (13.156\\ldots)(10.787\\ldots)\\sin 67^\\circ$",
         "r": "Two sides and the angle between them, twice.",
         "m": "M1",
         "rules": [
          [
           "Area from two sides and an angle",
           "$\\text{Area} = \\dfrac12 ab\\sin C$, where $C$ is the angle between sides $a$ and $b$",
           "$110^\\circ$ and $67^\\circ$"
          ]
         ],
         "y": "The height of the triangle is $b\\sin C$, so this is half of base times height."
        },
        {
         "w": "$29.6 + 65.3 = 94.9$ dm$^2$",
         "r": "Add the two areas.",
         "m": "A1"
        },
        {
         "k": "The figure fits in a rectangle of $13.2$ by $14.4$ with area $190$, and it fills half of it."
        }
       ],
       "ans": "$94.9$ dm$^2$"
      }
     ],
     "marks": 7
    },
    {
     "id": "u7-p14-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "A four-sided field",
     "stem": "A field $ABCD$ has $AB = 80$ m, $BC = 110$ m, $CD = 100$ m and $DA = 90$ m. Angle $B = 95^\\circ$.\n\n[[geo auto | poly 0,0 110,0 72.1,92.5 -6.97,79.7 | dash 110,0 -6.97,79.7 | side 110,0 0,0 110 m | side 72.1,92.5 110,0 100 m | side -6.97,79.7 72.1,92.5 90 m | side 0,0 -6.97,79.7 80 m | ang 0,0 110,0 -6.97,79.7 95° | tag 0,0 sw B | tag 110,0 se C | tag 72.1,92.5 ne D | tag -6.97,79.7 nw A]]",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find the length of the diagonal $AC$.",
       "sol": [
        {
         "p": "$AC$ is the third side of triangle $ABC$, and the angle at $B$ is between the known sides."
        },
        {
         "w": "$AC^2 = 80^2 + 110^2 - 2(80)(110)\\cos 95^\\circ$",
         "r": "Substitute into the law of cosines.",
         "m": "M1",
         "rules": [
          [
           "Law of cosines",
           "$c^2 = a^2 + b^2 - 2ab\\cos C$",
           "$a = 80$, $b = 110$, $C = 95^\\circ$, $c = AC$"
          ]
         ],
         "y": "A height splits the triangle into right triangles, and the cosine term corrects for the angle not being $90^\\circ$."
        },
        {
         "w": "$AC^2 = 20\\,033.9\\ldots$",
         "r": "Work out the right side.",
         "m": "A1"
        },
        {
         "w": "$AC = 142$ $(141.54\\ldots)$ m",
         "r": "Take the square root.",
         "m": "A1"
        },
        {
         "k": "A right angle at $B$ would give $136$ m, and $95^\\circ$ is a little wider."
        }
       ],
       "ans": "$142$ m"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Find angle $D$.",
       "sol": [
        {
         "p": "Triangle $ACD$ now has three known sides."
        },
        {
         "w": "$\\cos D = \\dfrac{90^2 + 100^2 - 20\\,033.9\\ldots}{2(90)(100)}$",
         "r": "Solve the law of cosines for the angle. $AC$ is opposite $D$.",
         "m": "M1",
         "rules": [
          [
           "Law of cosines",
           "$c^2 = a^2 + b^2 - 2ab\\cos C$",
           "$a = 90$, $b = 100$, $c = AC$, $C = D$"
          ]
         ],
         "y": "A height splits the triangle into right triangles, and the cosine term corrects for the angle not being $90^\\circ$."
        },
        {
         "w": "$\\cos D = -0.1074\\ldots$",
         "r": "A negative cosine means that $D$ is obtuse.",
         "m": "A1"
        },
        {
         "w": "$D = 96.2^\\circ$ $(96.167\\ldots)$",
         "r": "Use the inverse cosine.",
         "m": "A1",
         "rules": [
          [
           "Inverse trigonometric ratio",
           "if $\\sin\\theta = k$, then $\\theta = \\sin^{-1}k$, and the same for $\\cos$ and $\\tan$",
           "$k = -0.1074\\ldots$"
          ]
         ],
         "y": "The inverse runs the ratio backwards: it takes the ratio of the sides and gives the acute angle that has it."
        },
        {
         "k": "$90^2 + 100^2 = 18\\,100$ is less than $AC^2$, so an angle over $90^\\circ$ is right."
        }
       ],
       "ans": "$96.2^\\circ$"
      },
      {
       "label": "c",
       "marks": 3,
       "text": "Find the area of the field, to the nearest $10$ m$^2$.",
       "sol": [
        {
         "p": "The diagonal cuts the field into two triangles. Each has two known sides and the angle between them."
        },
        {
         "w": "$\\dfrac12 (80)(110)\\sin 95^\\circ = 4383.2\\ldots$",
         "r": "Find the area of triangle $ABC$.",
         "m": "M1",
         "rules": [
          [
           "Area from two sides and an angle",
           "$\\text{Area} = \\dfrac12 ab\\sin C$, where $C$ is the angle between sides $a$ and $b$",
           "$a = 80$, $b = 110$, $C = 95^\\circ$"
          ]
         ],
         "y": "The height of the triangle is $b\\sin C$, so this is half of base times height."
        },
        {
         "w": "$\\dfrac12 (90)(100)\\sin 96.167\\ldots^\\circ = 4473.9\\ldots$",
         "r": "Find the area of triangle $ACD$.",
         "m": "M1",
         "rules": [
          [
           "Area from two sides and an angle",
           "$\\text{Area} = \\dfrac12 ab\\sin C$, where $C$ is the angle between sides $a$ and $b$",
           "$a = 90$, $b = 100$, $C = D$"
          ]
         ],
         "y": "The height of the triangle is $b\\sin C$, so this is half of base times height."
        },
        {
         "w": "$8857.2\\ldots$, so about $8860$ m$^2$",
         "r": "Add the two areas and round.",
         "m": "A1",
         "rules": [
          [
           "Composite area",
           "area of the whole $=$ sum of the parts, with any cut-out taken away",
           "two triangles"
          ]
         ],
         "y": "Parts that do not overlap cover the shape once each."
        },
        {
         "k": "The field is close to a rectangle of about $85$ m by $105$ m, which has an area of $8925$ m$^2$."
        }
       ],
       "ans": "$8860$ m$^2$"
      }
     ],
     "marks": 9
    }
   ],
   "calc": true,
   "mai": false
  }
 ],
 "set": [
  {
   "id": "u7-a-s-m1",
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
   "id": "u7-a-s-m2",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "What is the exact value of $\\cos 30^\\circ$?\n\n[[geo auto | poly 0,0 8.66,0 8.66,5 | rt 8.66,0 0,0 8.66,5 | ang 0,0 8.66,0 8.66,5 30° | ang 8.66,5 0,0 8.66,0 60°]]",
   "opts": [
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
    },
    {
     "t": "$\\dfrac{\\sqrt3}{2}$",
     "fb": "Adjacent $\\sqrt3$ over hypotenuse $2$.",
     "ok": true
    },
    {
     "t": "$\\dfrac12$",
     "fb": "That is $\\sin 30^\\circ$.",
     "ok": false,
     "y": "Used the side facing $30^\\circ$ and not the side next to it."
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
   "id": "u7-a-s-m3",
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
     "t": "$\\sin Q = 0.28$",
     "fb": "The side next to $P$ is opposite $Q$.",
     "ok": true
    },
    {
     "t": "$\\sin P = 0.28$",
     "fb": "The sine and cosine of $P$ use different legs.",
     "ok": false,
     "y": "Kept the same angle."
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
   "id": "u7-a-s-m4",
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
     "t": "$y = 25x + 3$",
     "fb": "An angle in degrees is not a slope.",
     "ok": false,
     "y": "Used the angle as the slope."
    },
    {
     "t": "$y = (\\tan^{-1} 25)x + 3$",
     "fb": "The inverse tangent goes from a slope to an angle.",
     "ok": false,
     "y": "Used the inverse the wrong way."
    },
    {
     "t": "$y = (\\tan 25^\\circ)x + 3$",
     "fb": "The slope is the tangent of the angle.",
     "ok": true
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
   "id": "u7-a-s-m5",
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
    5
   ],
   "calc": true
  },
  {
   "id": "u7-a-s-m6",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "If $\\sin\\theta = 0.5$ and $\\theta$ is acute, then $\\theta =$",
   "opts": [
    {
     "t": "$45^\\circ$",
     "fb": "$\\sin 45^\\circ = 0.707$.",
     "ok": false,
     "y": "$\\sin 45^\\circ$ is about $0.707$, which is too big."
    },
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
    6
   ],
   "calc": true
  },
  {
   "id": "u7-a-s-m7",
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
     "t": "$20\\tan 40^\\circ$",
     "fb": "Height over distance.",
     "ok": true
    },
    {
     "t": "$\\dfrac{20}{\\tan 40^\\circ}$",
     "fb": "The ratio is inverted.",
     "ok": false,
     "y": "Divided. The height is on top of the ratio, so multiply."
    },
    {
     "t": "$20\\cos 40^\\circ$",
     "fb": "This is not the height.",
     "ok": false,
     "y": "Cosine gives a side next to the angle, not the height facing it."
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
   "id": "u7-a-s-m8",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "In an isosceles triangle with legs $9$ and vertex angle $50^\\circ$, the half base is\n\n[[geo auto | poly -3.804,0 3.804,0 0,8.157 | side 0,8.157 3.804,0 9 | side -3.804,0 0,8.157 9 | ang 0,8.157 3.804,0 -3.804,0 50°]]",
   "opts": [
    {
     "t": "$9\\cos 25^\\circ$",
     "fb": "That gives the height.",
     "ok": false,
     "y": "That is the height, the leg that touches the $25^\\circ$ angle."
    },
    {
     "t": "$9\\sin 25^\\circ$",
     "fb": "The altitude halves the angle.",
     "ok": true
    },
    {
     "t": "$18\\sin 25^\\circ$",
     "fb": "That is the full base.",
     "ok": false,
     "y": "That is the whole base, twice what was asked."
    },
    {
     "t": "$9\\sin 50^\\circ$",
     "fb": "The angle must be halved.",
     "ok": false,
     "y": "Used the whole $50^\\circ$. The altitude cuts it into two angles of $25^\\circ$."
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
   "id": "u7-a-s-m9",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "The hypotenuse of a right triangle is $12$ cm. The altitude from the right angle cuts it into two parts, and the shorter part is $3$ cm. How long is the shorter leg?\n\n[[geo auto | poly 0,0 12,0 3,5.196 | seg 3,0 3,5.196 | rt 3,5.196 0,0 12,0 | rt 3,0 3,5.196 12,0 | side 3,0 0,0 3 cm | dim 12,-1.6 0,-1.6 12 cm | side 0,0 3,5.196 ?]]",
   "opts": [
    {
     "t": "$3\\sqrt3$ cm",
     "fb": "This is the altitude, $\\sqrt{3 \\times 9}$.",
     "ok": false,
     "y": "Found the altitude."
    },
    {
     "t": "$4$ cm",
     "fb": "The hypotenuse is not divided by the part.",
     "ok": false,
     "y": "Divided in place of multiplying."
    },
    {
     "t": "$6$ cm",
     "fb": "$\\text{leg}^2 = 12 \\times 3 = 36$.",
     "ok": true
    },
    {
     "t": "$6\\sqrt3$ cm",
     "fb": "This is the longer leg, $\\sqrt{12 \\times 9}$.",
     "ok": false,
     "y": "Used the wrong part."
    }
   ],
   "sol": [
    {
     "p": "The leg belongs to a small triangle and to the whole triangle. These are similar."
    },
    {
     "w": "$\\text{leg}^2 = 12 \\times 3 = 36$",
     "r": "The whole hypotenuse times the part next to the leg.",
     "rules": [
      [
       "Leg and its part of the hypotenuse",
       "$(\\text{leg})^2 = (\\text{hypotenuse}) \\times (\\text{part next to the leg})$",
       "hypotenuse $12$, part $3$"
      ]
     ],
     "y": "The small triangle with this leg is similar to the whole triangle, so the ratio of the leg to the hypotenuse is the same as the ratio of the part to the leg."
    },
    {
     "w": "leg $= 6$ cm",
     "r": "Take the square root."
    },
    {
     "k": "The leg is half of the hypotenuse, so this is a $30$-$60$-$90$ triangle, and half of $6$ is the part $3$."
    }
   ],
   "marks": 1,
   "pages": [
    9
   ],
   "calc": true
  },
  {
   "id": "u7-a-s-m10",
   "type": "mcq",
   "kind": "First step",
   "stem": "In triangle $PQR$, $P = 36^\\circ$, $Q = 104^\\circ$ and $PQ = 15$ cm. Which equation gives $QR$ in one step?\n\n[[geo auto | poly 0,0 15,0 18.32,13.31 | side 15,0 0,0 15 cm | ang 0,0 15,0 18.32,13.31 36° | ang 15,0 18.32,13.31 0,0 104° | tag 0,0 w P | tag 15,0 se Q | tag 18.32,13.31 ne R]]",
   "opts": [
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
    },
    {
     "t": "$\\dfrac{QR}{36} = \\dfrac{15}{40}$",
     "fb": "Sides are in proportion to the sines of the angles, not the angles.",
     "ok": false,
     "y": "Left out the sines."
    },
    {
     "t": "$\\dfrac{QR}{\\sin 36^\\circ} = \\dfrac{15}{\\sin 40^\\circ}$",
     "fb": "$QR$ faces $P$, and the $15$ cm side faces $R = 40^\\circ$.",
     "ok": true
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
    10
   ],
   "calc": true
  },
  {
   "id": "u7-a-s-m11",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "A triangle has sides $3$ and $5$ with an angle of $120^\\circ$ between them. What is the third side?",
   "hint": "sketch",
   "opts": [
    {
     "t": "$\\sqrt{34}$",
     "fb": "The angle is not $90^\\circ$.",
     "ok": false,
     "y": "Ignored the cosine term."
    },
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
   "id": "u7-a-s-m12",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "Which expression gives the area of the triangle?\n\n[[geo auto | poly 0,0 14,0 -4.23,7.95 | side 14,0 0,0 14 m | side 0,0 -4.23,7.95 9 m | ang 0,0 14,0 -4.23,7.95 118°]]",
   "opts": [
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
    },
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
    12
   ],
   "calc": true
  },
  {
   "id": "u7-a-s-m13",
   "type": "mcq",
   "kind": "First step",
   "stem": "A regular polygon has $9$ sides. Lines are drawn from its center to all of its corners. What are the angles of each triangle?",
   "opts": [
    {
     "t": "$140^\\circ$, $20^\\circ$, $20^\\circ$",
     "fb": "$140^\\circ$ is an angle of the polygon.",
     "ok": false,
     "y": "Put the interior angle at the center."
    },
    {
     "t": "$60^\\circ$, $60^\\circ$, $60^\\circ$",
     "fb": "This is true only for a hexagon.",
     "ok": false,
     "y": "Assumed equilateral triangles."
    },
    {
     "t": "$40^\\circ$, $70^\\circ$, $70^\\circ$",
     "fb": "$360^\\circ \\div 9 = 40^\\circ$ at the center.",
     "ok": true
    },
    {
     "t": "$20^\\circ$, $80^\\circ$, $80^\\circ$",
     "fb": "$20^\\circ$ is half of the angle at the center.",
     "ok": false,
     "y": "Used the right triangle."
    }
   ],
   "sol": [
    {
     "p": "The nine angles at the center are equal and make a full turn."
    },
    {
     "w": "$360^\\circ \\div 9 = 40^\\circ$",
     "r": "The angle at the center.",
     "rules": [
      [
       "Central angle of a regular polygon",
       "central angle $= \\dfrac{360^\\circ}{n}$",
       "$n = 9$"
      ]
     ],
     "y": "The $n$ equal triangles meet at the center, and together their angles there make one full turn."
    },
    {
     "w": "$(180^\\circ - 40^\\circ) \\div 2 = 70^\\circ$",
     "r": "The other two angles are equal.",
     "rules": [
      [
       "Angle sum of a triangle",
       "$A + B + C = 180^\\circ$",
       "$40^\\circ$ and two equal angles"
      ]
     ],
     "y": "A line through one corner, parallel to the opposite side, shows the three angles fitting together into a straight line."
    },
    {
     "k": "Two of the $70^\\circ$ angles meet at each corner of the polygon, and $140^\\circ$ is its interior angle."
    }
   ],
   "marks": 1,
   "pages": [
    13
   ],
   "calc": true
  },
  {
   "id": "u7-a-s-m14",
   "type": "mcq",
   "kind": "First step",
   "stem": "You know $AB = 6$, $AC = 9$ and $A = 48^\\circ$, and you want angle $B$. Which plan works?",
   "opts": [
    {
     "t": "Find $B$ as $\\dfrac{180^\\circ - 48^\\circ}{2}$",
     "fb": "That needs $AB = AC$.",
     "ok": false,
     "y": "Treated the triangle as isosceles."
    },
    {
     "t": "Find $B$ with $\\tan B = \\dfrac96$",
     "fb": "The triangle has no right angle.",
     "ok": false,
     "y": "Used a right triangle ratio."
    },
    {
     "t": "Find $B$ with the law of sines straight away",
     "fb": "The side opposite $A$ is not known.",
     "ok": false,
     "y": "Used the law of sines without a complete pair."
    },
    {
     "t": "Find $BC$ with the law of cosines, then $B$ with the law of cosines or the law of sines",
     "fb": "The angle is between the known sides, so the third side comes first.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "Check for a complete pair. $A$ is known, but the side facing it is not."
    },
    {
     "w": "$BC^2 = 6^2 + 9^2 - 2(6)(9)\\cos 48^\\circ$",
     "r": "Find the missing side first.",
     "rules": [
      [
       "Law of cosines",
       "$c^2 = a^2 + b^2 - 2ab\\cos C$",
       "$a = 6$, $b = 9$, $C = 48^\\circ$, $c = BC$"
      ]
     ],
     "y": "A height splits the triangle into right triangles, and the cosine term corrects for the angle not being $90^\\circ$."
    },
    {
     "w": "Then $\\dfrac{\\sin B}{9} = \\dfrac{\\sin 48^\\circ}{BC}$",
     "r": "Now $A$ and $BC$ are a complete pair, and $B$ faces $AC$.",
     "rules": [
      [
       "Law of sines",
       "$\\dfrac{a}{\\sin A} = \\dfrac{b}{\\sin B} = \\dfrac{c}{\\sin C}$",
       "$a = 9$, $A = B$, $b = BC$, $B = 48^\\circ$"
      ]
     ],
     "y": "Each ratio equals the diameter of the circle through the three corners."
    },
    {
     "k": "$AC$ is the longest side, so $B$ is the largest angle. Test if it is obtuse before you accept an answer."
    }
   ],
   "marks": 1,
   "pages": [
    14
   ],
   "calc": true
  },
  {
   "id": "u7-a-s-f1",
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
   "id": "u7-a-s-f2",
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
   "id": "u7-a-s-f3",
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
   "id": "u7-a-s-f4",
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
   "id": "u7-a-s-f5",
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
   "id": "u7-a-s-f6",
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
   "id": "u7-a-s-f7",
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
   "id": "u7-a-s-f8",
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
   "id": "u7-a-s-f9",
   "type": "frq",
   "level": "On-level",
   "title": "A support under a roof",
   "stem": "A roof has a right angle at the top, $T$. A vertical support $TM$ meets the base $LR$ at $M$, with $LM = 5$ m and $MR = 15$ m.\n\n[[geo auto | poly 0,0 20,0 5,8.66 | seg 5,0 5,8.66 | rt 5,8.66 0,0 20,0 | rt 5,0 5,8.66 20,0 | side 5,0 0,0 5 m | side 20,0 5,0 15 m | tag 0,0 w L | tag 20,0 e R | tag 5,8.66 n T | tag 5,-1.4 s M]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the exact length of the support.",
     "sol": [
      {
       "p": "The support is the altitude to the hypotenuse."
      },
      {
       "w": "$TM^2 = 5 \\times 15 = 75$",
       "r": "Multiply the two parts.",
       "m": "M1",
       "rules": [
        [
         "Altitude to the hypotenuse",
         "$h^2 = pq$, where $h$ is the altitude and $p$, $q$ are the two parts of the hypotenuse",
         "$p = 5$, $q = 15$"
        ]
       ],
       "y": "The altitude makes two similar triangles, so $\\dfrac{p}{h} = \\dfrac{h}{q}$."
      },
      {
       "w": "$TM = 5\\sqrt3$ m",
       "r": "$75 = 25 \\times 3$.",
       "m": "A1"
      },
      {
       "k": "The two small triangles have the same ratio of legs: $5 \\div 8.66$ and $8.66 \\div 15$ are both $0.577$."
      }
     ],
     "ans": "$5\\sqrt3$ m"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the length of the shorter side of the roof, $LT$.",
     "sol": [
      {
       "p": "$LT$ is the leg next to the part of $5$ m."
      },
      {
       "w": "$LT^2 = 20 \\times 5 = 100$",
       "r": "The hypotenuse is $5 + 15 = 20$ m.",
       "m": "M1",
       "rules": [
        [
         "Leg and its part of the hypotenuse",
         "$(\\text{leg})^2 = (\\text{hypotenuse}) \\times (\\text{part next to the leg})$",
         "hypotenuse $20$, part $5$"
        ]
       ],
       "y": "The small triangle with this leg is similar to the whole triangle, so the ratio of the leg to the hypotenuse is the same as the ratio of the part to the leg."
      },
      {
       "w": "$LT = 10$ m",
       "r": "Take the square root.",
       "m": "A1"
      },
      {
       "k": "The Pythagorean theorem in triangle $LMT$ agrees: $5^2 + (5\\sqrt3)^2 = 25 + 75 = 100$."
      }
     ],
     "ans": "$10$ m"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Write down the angle at $L$, and explain how you know it without a calculator.",
     "sol": [
      {
       "p": "Compare the sides of triangle $LMT$ with the special triangles."
      },
      {
       "w": "The sides are $5$, $5\\sqrt3$ and $10$",
       "r": "They are $k$, $k\\sqrt3$ and $2k$ with $k = 5$.",
       "m": "R1",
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
       "w": "$60^\\circ$",
       "r": "The angle at $L$ faces $5\\sqrt3$.",
       "m": "A1"
      },
      {
       "k": "$\\cos L = \\dfrac{5}{10} = \\dfrac12$, and $\\cos 60^\\circ = \\dfrac12$."
      }
     ],
     "ans": "$60^\\circ$"
    }
   ],
   "marks": 6,
   "pages": [
    9
   ],
   "calc": true
  },
  {
   "id": "u7-a-s-f10",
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
    10
   ],
   "calc": true
  },
  {
   "id": "u7-a-s-f11",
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
   "id": "u7-a-s-f12",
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
    12
   ],
   "calc": true
  },
  {
   "id": "u7-a-s-f13",
   "type": "frq",
   "level": "On-level",
   "title": "A swimming pool with twelve sides",
   "stem": "A pool has the shape of a regular polygon with $12$ sides of $3$ m.\n\n[[geo auto 230 230 | poly 5.6,1.5 4.1,4.1 1.5,5.6 -1.5,5.6 -4.1,4.1 -5.6,1.5 -5.6,-1.5 -4.1,-4.1 -1.5,-5.6 1.5,-5.6 4.1,-4.1 5.6,-1.5 | side 1.5,-5.6 -1.5,-5.6 3 m]]",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find the apothem, the distance from the center to the middle of a side.",
     "sol": [
      {
       "p": "Cut one of the twelve triangles into two right triangles."
      },
      {
       "w": "$360^\\circ \\div 12 = 30^\\circ$, and half of it is $15^\\circ$",
       "r": "The angle at the center of the right triangle.",
       "m": "A1",
       "rules": [
        [
         "Central angle of a regular polygon",
         "central angle $= \\dfrac{360^\\circ}{n}$",
         "$n = 12$"
        ]
       ],
       "y": "The $n$ equal triangles meet at the center, and together their angles there make one full turn."
      },
      {
       "f": "[[geo auto 200 250 | poly -1.5,-5.6 1.5,-5.6 0,0 | dash 0,0 0,-5.6 | rt 0,-5.6 1.5,-5.6 0,0 | side 1.5,-5.6 0,-5.6 1.5 m | tag 0,-3.8 w a]]",
       "c": "Let $a$ be the apothem. Half of a side is $1.5$ m."
      },
      {
       "w": "$\\tan 15^\\circ = \\dfrac{1.5}{a}$",
       "r": "Half of the side is opposite the angle.",
       "m": "M1",
       "rules": [
        [
         "Tangent ratio",
         "$\\tan\\theta = \\dfrac{\\text{opposite}}{\\text{adjacent}}$",
         "opposite $1.5$, adjacent $a$"
        ]
       ],
       "y": "Tangent measures the steepness of a line at angle $\\theta$: rise over run. Every right triangle with that angle has the same steepness."
      },
      {
       "w": "$a = \\dfrac{1.5}{\\tan 15^\\circ} = 5.60$ m",
       "r": "Swap $a$ and $\\tan 15^\\circ$.",
       "m": "A1"
      },
      {
       "k": "The pool is then $11.2$ m wide. A circle of this width has length $35.2$ m, close to the perimeter of $36$ m."
      }
     ],
     "ans": "$5.60$ m"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the area of the pool.",
     "sol": [
      {
       "p": "Use the perimeter and the apothem."
      },
      {
       "w": "$\\dfrac12 \\times 36 \\times 5.598\\ldots$",
       "r": "The perimeter is $12 \\times 3 = 36$ m.",
       "m": "M1",
       "rules": [
        [
         "Area of a regular polygon",
         "$n$ equal triangles: $A = n \\times \\dfrac12 r^2 \\sin\\dfrac{360^\\circ}{n}$, or $A = \\dfrac12 \\times \\text{perimeter} \\times \\text{apothem}$",
         "perimeter $36$, apothem $5.598\\ldots$"
        ]
       ],
       "y": "Lines from the center to the corners cut the polygon into equal isosceles triangles. The apothem is the height of each one."
      },
      {
       "w": "$101$ m$^2$",
       "r": "Use the unrounded apothem.",
       "m": "A1"
      },
      {
       "k": "A circle with radius $5.6$ m has area $98.5$ m$^2$. It fits just inside the pool."
      }
     ],
     "ans": "$101$ m$^2$"
    },
    {
     "label": "c",
     "marks": 1,
     "text": "A cover costs $850$ baht per square meter. Find the cost to $3$ significant figures.",
     "sol": [
      {
       "p": "Multiply the unrounded area by the price of one square meter."
      },
      {
       "w": "$100.76\\ldots \\times 850 = 85\\,700$ baht",
       "r": "Round only at the end.",
       "m": "A1"
      },
      {
       "k": "$100 \\times 850 = 85\\,000$, a little less."
      }
     ],
     "ans": "$85\\,700$ baht"
    }
   ],
   "marks": 6,
   "pages": [
    13
   ],
   "calc": true
  },
  {
   "id": "u7-a-s-f14",
   "type": "frq",
   "level": "On-level",
   "title": "Two ships",
   "stem": "Two ships leave a port $P$ at the same time. Ship $A$ travels $13$ km and ship $B$ travels $20$ km. The angle between their paths is $38^\\circ$.\n\n[[geo auto | poly 0,0 20,0 10.24,8 | side 20,0 0,0 20 km | side 0,0 10.24,8 13 km | ang 0,0 20,0 10.24,8 38° | tag 0,0 w P | tag 20,0 e B | tag 10.24,8 n A]]",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find the distance between the ships.",
     "sol": [
      {
       "p": "Two sides and the angle between them point to one rule."
      },
      {
       "w": "$AB^2 = 13^2 + 20^2 - 2(13)(20)\\cos 38^\\circ$",
       "r": "Substitute into the law of cosines.",
       "m": "M1",
       "rules": [
        [
         "Law of cosines",
         "$c^2 = a^2 + b^2 - 2ab\\cos C$",
         "$a = 13$, $b = 20$, $C = 38^\\circ$, $c = AB$"
        ]
       ],
       "y": "A height splits the triangle into right triangles, and the cosine term corrects for the angle not being $90^\\circ$."
      },
      {
       "w": "$AB^2 = 159.2\\ldots$",
       "r": "Work out the right side.",
       "m": "A1"
      },
      {
       "w": "$AB = 12.6$ $(12.618\\ldots)$ km",
       "r": "Take the square root.",
       "m": "A1"
      },
      {
       "k": "The distance must be more than $20 - 13 = 7$ km and less than $33$ km."
      }
     ],
     "ans": "$12.6$ km"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Find angle $PAB$.",
     "sol": [
      {
       "p": "$PAB$ faces the $20$ km side, the longest one, so it could be obtuse. The law of cosines shows this without a second step."
      },
      {
       "w": "$\\cos A = \\dfrac{13^2 + 159.2\\ldots - 20^2}{2(13)(12.618\\ldots)}$",
       "r": "Solve the law of cosines for the angle that faces $PB$.",
       "m": "M1",
       "rules": [
        [
         "Law of cosines",
         "$c^2 = a^2 + b^2 - 2ab\\cos C$",
         "$a = 13$, $b = AB$, $c = 20$, $C = A$"
        ]
       ],
       "y": "A height splits the triangle into right triangles, and the cosine term corrects for the angle not being $90^\\circ$."
      },
      {
       "w": "$\\cos A = -0.2187\\ldots$",
       "r": "The negative sign means that the angle is obtuse.",
       "m": "A1"
      },
      {
       "w": "$A = 102.6^\\circ$ $(102.63\\ldots)$",
       "r": "Use the inverse cosine.",
       "m": "A1",
       "rules": [
        [
         "Inverse trigonometric ratio",
         "if $\\sin\\theta = k$, then $\\theta = \\sin^{-1}k$, and the same for $\\cos$ and $\\tan$",
         "$k = -0.2187\\ldots$"
        ]
       ],
       "y": "The inverse runs the ratio backwards: it takes the ratio of the sides and gives the acute angle that has it."
      },
      {
       "n": "With the law of sines the calculator shows $77.4^\\circ$, and you would have to subtract it from $180^\\circ$."
      },
      {
       "k": "$B$ is then $39.4^\\circ$, and all three angles add to $180^\\circ$."
      }
     ],
     "ans": "$102.6^\\circ$"
    }
   ],
   "marks": 6,
   "pages": [
    14
   ],
   "calc": true
  },
  {
   "id": "u7-a-s-f15",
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
  },
  {
   "id": "u7-a-s-f16",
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
  },
  {
   "id": "u7-a-s-f17",
   "type": "frq",
   "level": "Multistage",
   "title": "A triangle inside a hexagon",
   "stem": "$ABCDEF$ is a regular hexagon with sides of $8$ cm.\n\n[[geo auto 240 220 | poly -4,-6.93 4,-6.93 8,0 4,6.93 -4,6.93 -8,0 | poly -4,-6.93 8,0 -4,6.93 | tag -4,-6.93 sw A | tag 4,-6.93 se B | tag 8,0 e C | tag 4,6.93 ne D | tag -4,6.93 nw E | tag -8,0 w F | side 4,-6.93 -4,-6.93 8 cm]]",
   "parts": [
    {
     "label": "a",
     "marks": 1,
     "text": "Show that $\\angle ABC = 120^\\circ$.",
     "sol": [
      {
       "p": "Two angles of the equilateral triangles around the center meet at each corner."
      },
      {
       "w": "$60^\\circ + 60^\\circ = 120^\\circ$",
       "r": "The six triangles around the center are equilateral.",
       "m": "A1",
       "rules": [
        [
         "Central angle of a regular polygon",
         "central angle $= \\dfrac{360^\\circ}{n}$",
         "$360^\\circ \\div 6 = 60^\\circ$"
        ]
       ],
       "y": "The $n$ equal triangles meet at the center, and together their angles there make one full turn."
      },
      {
       "k": "The angles of a hexagon add to $4 \\times 180^\\circ = 720^\\circ$, and $720^\\circ \\div 6 = 120^\\circ$."
      }
     ],
     "ans": "$120^\\circ$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Find $AC$ in exact form.",
     "sol": [
      {
       "p": "In triangle $ABC$ you know two sides and the angle between them."
      },
      {
       "w": "$AC^2 = 8^2 + 8^2 - 2(8)(8)\\cos 120^\\circ$",
       "r": "$AB = BC = 8$.",
       "m": "M1",
       "rules": [
        [
         "Law of cosines",
         "$c^2 = a^2 + b^2 - 2ab\\cos C$",
         "$a = b = 8$, $C = 120^\\circ$"
        ]
       ],
       "y": "A height splits the triangle into right triangles, and the cosine term corrects for the angle not being $90^\\circ$."
      },
      {
       "w": "$AC^2 = 128 + 64 = 192$",
       "r": "$\\cos 120^\\circ = -\\dfrac12$.",
       "m": "A1"
      },
      {
       "w": "$AC = 8\\sqrt3$ cm",
       "r": "$192 = 64 \\times 3$.",
       "m": "A1"
      },
      {
       "k": "The altitude from $B$ makes two $30$-$60$-$90$ triangles with hypotenuse $8$ and longer leg $4\\sqrt3$, and $AC$ is two of them."
      }
     ],
     "ans": "$8\\sqrt3$ cm"
    },
    {
     "label": "c",
     "marks": 3,
     "text": "Triangle $ACE$ is equilateral. Find its area in exact form.",
     "sol": [
      {
       "p": "All its sides are equal to $AC$ and all its angles are $60^\\circ$."
      },
      {
       "w": "$\\dfrac12 (8\\sqrt3)(8\\sqrt3)\\sin 60^\\circ$",
       "r": "Two sides and the angle between them.",
       "m": "M1",
       "rules": [
        [
         "Area from two sides and an angle",
         "$\\text{Area} = \\dfrac12 ab\\sin C$, where $C$ is the angle between sides $a$ and $b$",
         "$8\\sqrt3$, $8\\sqrt3$ and $60^\\circ$"
        ]
       ],
       "y": "The height of the triangle is $b\\sin C$, so this is half of base times height."
      },
      {
       "w": "$= \\dfrac12 \\times 192 \\times \\dfrac{\\sqrt3}{2}$",
       "r": "Use the exact sine.",
       "m": "M1"
      },
      {
       "w": "$= 48\\sqrt3$ cm$^2$",
       "r": "Multiply.",
       "m": "A1"
      },
      {
       "k": "Its height is $12$ cm, from $x = -4$ to $x = 8$ in the diagram, and $\\dfrac12 \\times 8\\sqrt3 \\times 12 = 48\\sqrt3$."
      }
     ],
     "ans": "$48\\sqrt3$ cm$^2$"
    },
    {
     "label": "d",
     "marks": 2,
     "text": "What fraction of the hexagon does triangle $ACE$ cover?",
     "sol": [
      {
       "p": "Find the area of the hexagon from its six triangles."
      },
      {
       "w": "$6 \\times \\dfrac12 (8)(8)\\sin 60^\\circ = 96\\sqrt3$",
       "r": "The whole hexagon.",
       "m": "M1",
       "rules": [
        [
         "Area of a regular polygon",
         "$n$ equal triangles: $A = n \\times \\dfrac12 r^2 \\sin\\dfrac{360^\\circ}{n}$, or $A = \\dfrac12 \\times \\text{perimeter} \\times \\text{apothem}$",
         "$n = 6$, $r = 8$"
        ]
       ],
       "y": "Lines from the center to the corners cut the polygon into equal isosceles triangles. The apothem is the height of each one."
      },
      {
       "w": "$\\dfrac{48\\sqrt3}{96\\sqrt3} = \\dfrac12$",
       "r": "Divide the areas.",
       "m": "A1"
      },
      {
       "k": "Each of the three triangles outside $ACE$ has area $\\dfrac12 (8)(8)\\sin 120^\\circ = 16\\sqrt3$, and three of them make $48\\sqrt3$, the other half."
      }
     ],
     "ans": "$\\dfrac12$"
    }
   ],
   "marks": 9,
   "pages": [
    2,
    11,
    12,
    13
   ],
   "calc": true
  }
 ],
 "setb": [
  {
   "id": "u7-b-s-m1",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "Which triangle has a right angle?",
   "opts": [
    {
     "t": "Sides $10$, $10$ and $10$",
     "fb": "All the angles are $60^\\circ$.",
     "ok": false,
     "y": "Mixed up equal sides and a right angle."
    },
    {
     "t": "Sides $5$, $6$ and $8$",
     "fb": "$25 + 36 = 61$, but $8^2 = 64$.",
     "ok": false,
     "y": "Accepted squares that are only close."
    },
    {
     "t": "Sides $1.5$, $2$ and $2.5$",
     "fb": "$2.25 + 4 = 6.25 = 2.5^2$.",
     "ok": true
    },
    {
     "t": "Sides $4$, $5$ and $9$",
     "fb": "$4 + 5 = 9$, so this is not even a triangle.",
     "ok": false,
     "y": "Added the lengths, not the squares."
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
   "id": "u7-b-s-m2",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "The sides of a triangle are in the ratio $1 : 1 : \\sqrt2$. What are its angles?",
   "opts": [
    {
     "t": "$60^\\circ$, $60^\\circ$, $60^\\circ$",
     "fb": "That needs equal sides.",
     "ok": false,
     "y": "An equilateral triangle has three equal sides."
    },
    {
     "t": "$30^\\circ$, $30^\\circ$, $120^\\circ$",
     "fb": "Test for a right angle.",
     "ok": false,
     "y": "$1^2 + 1^2 = (\\sqrt2)^2$, so the largest angle is $90^\\circ$."
    },
    {
     "t": "$30^\\circ$, $60^\\circ$, $90^\\circ$",
     "fb": "Its sides differ.",
     "ok": false,
     "y": "That triangle has sides in the ratio $1 : \\sqrt3 : 2$."
    },
    {
     "t": "$45^\\circ$, $45^\\circ$, $90^\\circ$",
     "fb": "Two equal legs and a right angle.",
     "ok": true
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
   "id": "u7-b-s-m3",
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
     "t": "$\\dfrac{5}{12}$",
     "fb": "Cosine uses the hypotenuse.",
     "ok": false,
     "y": "This is $\\tan A$, which compares the two legs."
    },
    {
     "t": "$\\dfrac{5}{13}$",
     "fb": "The side opposite $A$ is the side next to $B$.",
     "ok": true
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
   "id": "u7-b-s-m4",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "A line has slope $\\dfrac13$. A student says \"the angle with the $x$-axis is $30^\\circ$, because $\\dfrac13$ of $90^\\circ$ is $30^\\circ$\". What is the angle?",
   "opts": [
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
     "t": "$30^\\circ$",
     "fb": "$\\tan 30^\\circ = 0.577$, not $0.333$.",
     "ok": false,
     "y": "Used a proportion for the angle."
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
   "id": "u7-b-s-m5",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "A leg next to a $35^\\circ$ angle is $10$. Which is the hypotenuse?\n\n[[geo auto | poly 0,0 10,0 10,7.002 | rt 10,0 0,0 10,7.002 | side 10,0 0,0 10 | side 0,0 10,7.002 ? | ang 0,0 10,0 10,7.002 35°]]",
   "opts": [
    {
     "t": "$\\dfrac{10}{\\sin 35^\\circ}$",
     "fb": "Is the $10$ opposite the angle or next to it?",
     "ok": false,
     "y": "Used sine, but the $10$ is next to the angle."
    },
    {
     "t": "$10\\cos 35^\\circ$",
     "fb": "Is the hypotenuse longer or shorter than a leg?",
     "ok": false,
     "y": "Multiplied instead of dividing. This is about $8.2$, shorter than the leg."
    },
    {
     "t": "$\\dfrac{10}{\\cos 35^\\circ}$",
     "fb": "$\\cos 35^\\circ = \\dfrac{10}{\\text{hypotenuse}}$.",
     "ok": true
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
    5
   ],
   "calc": true
  },
  {
   "id": "u7-b-s-m6",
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
     "t": "$60^\\circ$",
     "fb": "$\\cos 60^\\circ = 0.5$.",
     "ok": true
    },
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
    6
   ],
   "calc": true
  },
  {
   "id": "u7-b-s-m7",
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
     "t": "$\\dfrac{30}{\\tan 25^\\circ}$",
     "fb": "The angle at the boat is also $25^\\circ$, and $30$ is opposite it.",
     "ok": true
    },
    {
     "t": "$30\\tan 25^\\circ$",
     "fb": "Which side is opposite the angle at the boat?",
     "ok": false,
     "y": "Put the unknown on top. Seen from the boat, the cliff is the opposite side."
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
   "id": "u7-b-s-m8",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "A chord of a circle with radius $10$ subtends an angle of $80^\\circ$ at the center. Which expression is the length of the chord?\n\n[[geo auto 200 200 | circ 0,0 10 | plain 0,0 -6.428,-7.66 6.428,-7.66 | side -6.428,-7.66 0,0 10 | side 0,0 6.428,-7.66 10 | ang 0,0 -6.428,-7.66 6.428,-7.66 80° | dot 0,0]]",
   "opts": [
    {
     "t": "$10\\sin 80^\\circ$",
     "fb": "Where is the right angle in the triangle?",
     "ok": false,
     "y": "Used sine in a triangle with no right angle. Split it in half first."
    },
    {
     "t": "$10\\sin 40^\\circ$",
     "fb": "Which part of the chord does this give?",
     "ok": false,
     "y": "Stopped at half of the chord."
    },
    {
     "t": "$20\\sin 40^\\circ$",
     "fb": "Half the chord is $10\\sin 40^\\circ$.",
     "ok": true
    },
    {
     "t": "$20\\cos 40^\\circ$",
     "fb": "Is half the chord next to the $40^\\circ$ angle or opposite it?",
     "ok": false,
     "y": "Cosine gives the distance from the center to the chord, not half of the chord."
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
   "id": "u7-b-s-m9",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "In a right triangle, a leg of $6$ cm is next to a part of $4$ cm of the hypotenuse, which is cut by the altitude. How long is the hypotenuse?\n\n[[geo auto | poly 0,0 9,0 4,4.472 | seg 4,0 4,4.472 | rt 4,4.472 0,0 9,0 | rt 4,0 4,4.472 9,0 | side 4,0 0,0 4 cm | side 0,0 4,4.472 6 cm]]",
   "opts": [
    {
     "t": "$10$ cm",
     "fb": "The leg and the part do not lie on one line.",
     "ok": false,
     "y": "Added the lengths."
    },
    {
     "t": "$13$ cm",
     "fb": "This takes $\\dfrac{6^2}{4} = 9$ as the second part and adds $4$.",
     "ok": false,
     "y": "Mixed up the hypotenuse and its part."
    },
    {
     "t": "$5$ cm",
     "fb": "This is the other part of the hypotenuse.",
     "ok": false,
     "y": "Stopped at the second part."
    },
    {
     "t": "$9$ cm",
     "fb": "$6^2 = 4 \\times 9$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "The leg squared is the hypotenuse times the part next to the leg."
    },
    {
     "w": "$36 = 4 \\times \\text{hypotenuse}$",
     "r": "Square the leg.",
     "rules": [
      [
       "Leg and its part of the hypotenuse",
       "$(\\text{leg})^2 = (\\text{hypotenuse}) \\times (\\text{part next to the leg})$",
       "leg $6$, part $4$"
      ]
     ],
     "y": "The small triangle with this leg is similar to the whole triangle, so the ratio of the leg to the hypotenuse is the same as the ratio of the part to the leg."
    },
    {
     "w": "hypotenuse $= 36 \\div 4 = 9$ cm",
     "r": "Divide by $4$."
    },
    {
     "k": "The altitude is $\\sqrt{6^2 - 4^2} = \\sqrt{20}$, and the parts $4$ and $5$ also have the product $20$."
    }
   ],
   "marks": 1,
   "pages": [
    9
   ],
   "calc": true
  },
  {
   "id": "u7-b-s-m10",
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
    10
   ],
   "calc": true
  },
  {
   "id": "u7-b-s-m11",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "Which is the correct first line to find the angle $\\theta$?\n\n[[geo auto | poly 0,0 9,0 3.6,4.8 | side 9,0 0,0 9 | side 3.6,4.8 9,0 7.2 | side 0,0 3.6,4.8 6 | ang 0,0 9,0 3.6,4.8 θ]]",
   "opts": [
    {
     "t": "$\\cos\\theta = \\dfrac{6^2 + 7.2^2 - 9^2}{2(6)(7.2)}$",
     "fb": "That is the cosine of the angle that faces the side of $9$.",
     "ok": false,
     "y": "Subtracted the longest side instead of the side that faces $\\theta$."
    },
    {
     "t": "$\\cos\\theta = \\dfrac{6^2 + 9^2 - 7.2^2}{2(6)(9)}$",
     "fb": "The side that faces $\\theta$ is the one that is subtracted.",
     "ok": true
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
   "id": "u7-b-s-m12",
   "type": "mcq",
   "kind": "First step",
   "stem": "A triangle has area $35$ cm$^2$. One side is $10$ cm and the angle between it and the side $x$ is $30^\\circ$. Which equation gives $x$?",
   "opts": [
    {
     "t": "$35 = 5x$",
     "fb": "The factor $\\sin 30^\\circ = \\dfrac12$ is missing.",
     "ok": false,
     "y": "Used half of base times side, as in a right triangle."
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
     "t": "$35 = 2.5x$",
     "fb": "$\\dfrac12 (10)(x)\\sin 30^\\circ$ is $\\dfrac12 \\times 10 \\times \\dfrac12 \\times x$.",
     "ok": true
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
    12
   ],
   "calc": true
  },
  {
   "id": "u7-b-s-m13",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "A regular pentagon is drawn inside a circle of radius $10$ cm. A student says that its area is $\\dfrac12 \\times 5 \\times 10 \\times 10 = 250$ cm$^2$. What is missing?\n\n[[geo auto 220 220 | circ 0,0 10 | poly 0,10 -9.51,3.09 -5.88,-8.09 5.88,-8.09 9.51,3.09 | dash 0,0 5.88,-8.09 | dash 0,0 -5.88,-8.09 | ang 0,0 -5.88,-8.09 5.88,-8.09 72° | dot 0,0]]",
   "opts": [
    {
     "t": "The factor $\\sin 108^\\circ \\times 2$, so the area is $476$ cm$^2$",
     "fb": "This is more than the area of the circle.",
     "ok": false,
     "y": "Doubled the area."
    },
    {
     "t": "Nothing is missing",
     "fb": "This would be right only for angles of $90^\\circ$ at the center.",
     "ok": false,
     "y": "Used the legs of a right triangle."
    },
    {
     "t": "The factor $\\sin 72^\\circ$, so the area is $238$ cm$^2$",
     "fb": "The two sides of $10$ cm do not meet at a right angle.",
     "ok": true
    },
    {
     "t": "The factor $\\cos 72^\\circ$, so the area is $77.3$ cm$^2$",
     "fb": "The height of a triangle comes from the sine here.",
     "ok": false,
     "y": "Chose the wrong ratio."
    }
   ],
   "sol": [
    {
     "p": "Each of the five triangles has two sides of $10$ cm. Look at the angle between them."
    },
    {
     "w": "$360^\\circ \\div 5 = 72^\\circ$",
     "r": "The angle at the center.",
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
     "w": "$5 \\times \\dfrac12 (10)(10)\\sin 72^\\circ = 238$ cm$^2$",
     "r": "Five triangles.",
     "rules": [
      [
       "Area of a regular polygon",
       "$n$ equal triangles: $A = n \\times \\dfrac12 r^2 \\sin\\dfrac{360^\\circ}{n}$, or $A = \\dfrac12 \\times \\text{perimeter} \\times \\text{apothem}$",
       "$n = 5$, $r = 10$"
      ]
     ],
     "y": "Lines from the center to the corners cut the polygon into equal isosceles triangles. The apothem is the height of each one."
    },
    {
     "k": "The circle has area $314$ cm$^2$, so the pentagon fills about three quarters of it."
    }
   ],
   "marks": 1,
   "pages": [
    13
   ],
   "calc": true
  },
  {
   "id": "u7-b-s-m14",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "Two triangles share the side $BD$. In triangle $ABD$ you know $AB$, $AD$ and angle $A$. In triangle $BCD$ you know angles $B$ and $C$. Which order of rules gives $CD$?",
   "opts": [
    {
     "t": "Law of cosines twice",
     "fb": "Triangle $BCD$ would have only one known side.",
     "ok": false,
     "y": "Did not see that two angles call for the law of sines."
    },
    {
     "t": "Law of cosines, then law of sines",
     "fb": "The first gives $BD$, and $BD$ then faces angle $C$.",
     "ok": true
    },
    {
     "t": "Law of sines, then law of cosines",
     "fb": "The first triangle has no side that faces a known angle.",
     "ok": false,
     "y": "Reversed the order."
    },
    {
     "t": "Law of sines twice",
     "fb": "The angle $A$ is between the two known sides.",
     "ok": false,
     "y": "Used the law of sines without a complete pair."
    }
   ],
   "sol": [
    {
     "p": "The shared side links the triangles. Look at what is known about each one."
    },
    {
     "w": "Triangle $ABD$: two sides and the angle between them",
     "r": "Find $BD$ here first.",
     "rules": [
      [
       "Law of cosines",
       "$c^2 = a^2 + b^2 - 2ab\\cos C$",
       "$c = BD$, $C = A$"
      ]
     ],
     "y": "A height splits the triangle into right triangles, and the cosine term corrects for the angle not being $90^\\circ$."
    },
    {
     "w": "Triangle $BCD$: $BD$ faces $C$, and $CD$ faces angle $B$",
     "r": "Use the pair $BD$ and $C$.",
     "rules": [
      [
       "Law of sines",
       "$\\dfrac{a}{\\sin A} = \\dfrac{b}{\\sin B} = \\dfrac{c}{\\sin C}$",
       "$a = BD$, $A = C$, $b = CD$"
      ]
     ],
     "y": "Each ratio equals the diameter of the circle through the three corners."
    },
    {
     "k": "Two sides and the angle between them never give a complete pair, so the law of sines could not come first."
    }
   ],
   "marks": 1,
   "pages": [
    14
   ],
   "calc": true
  },
  {
   "id": "u7-b-s-f1",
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
   "id": "u7-b-s-f2",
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
   "id": "u7-b-s-f3",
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
   "id": "u7-b-s-f4",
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
   "id": "u7-b-s-f5",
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
   "id": "u7-b-s-f6",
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
   "id": "u7-b-s-f7",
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
   "id": "u7-b-s-f8",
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
   "id": "u7-b-s-f9",
   "type": "frq",
   "level": "On-level",
   "title": "From the legs to the altitude",
   "stem": "A right triangle has legs of $10$ cm and $24$ cm. The altitude from the right angle meets the hypotenuse at $D$.\n\n[[geo auto | poly 0,0 26,0 3.846,9.231 | seg 3.846,0 3.846,9.231 | rt 3.846,9.231 0,0 26,0 | rt 3.846,0 3.846,9.231 26,0 | side 0,0 3.846,9.231 10 cm | side 3.846,9.231 26,0 24 cm | tag 3.846,0 s D]]",
   "parts": [
    {
     "label": "a",
     "marks": 1,
     "text": "Find the hypotenuse.",
     "sol": [
      {
       "p": "Both legs are known."
      },
      {
       "w": "$\\sqrt{10^2 + 24^2} = 26$ cm",
       "r": "The square root of $676$.",
       "m": "A1",
       "rules": [
        [
         "Pythagorean theorem",
         "$a^2 + b^2 = c^2$, where $c$ is the hypotenuse",
         "legs $10$ and $24$"
        ]
       ],
       "y": "The squares built on the two legs have together the same area as the square on the hypotenuse: $9 + 16 = 25$."
      },
      {
       "k": "$5$, $12$, $13$ is a well-known right triangle, and this one is twice as large."
      }
     ],
     "ans": "$26$ cm"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the altitude. Use the area of the triangle in two ways.",
     "sol": [
      {
       "p": "The legs are a base and a height. The hypotenuse and the altitude are another base and height."
      },
      {
       "f": "[[geo auto | poly 0,0 26,0 3.846,9.231 | seg 3.846,0 3.846,9.231 | rt 3.846,9.231 0,0 26,0 | rt 3.846,0 3.846,9.231 26,0 | side 0,0 3.846,9.231 10 | side 3.846,9.231 26,0 24 | side 3.846,0 0,0 p | tag 3.846,4 e h | dim 26,-3.4 0,-3.4 26]]",
       "c": "Mark the altitude $h$ and the part $p$ next to the shorter leg."
      },
      {
       "w": "$\\dfrac12 (10)(24) = \\dfrac12 (26)h$",
       "r": "Let $h$ be the altitude.",
       "m": "M1",
       "rules": [
        [
         "Area of a triangle",
         "$A = \\dfrac12 bh$",
         "base $10$, height $24$, or base $26$, height $h$"
        ]
       ],
       "y": "A triangle is half of a rectangle with the same base and height."
      },
      {
       "w": "$h = \\dfrac{240}{26} = 9.23$ cm",
       "r": "Multiply by $2$ and divide by $26$.",
       "m": "A1"
      },
      {
       "k": "The altitude is shorter than both legs: $9.23 < 10$."
      }
     ],
     "ans": "$9.23$ cm"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Find the two parts of the hypotenuse, to $3$ significant figures.",
     "sol": [
      {
       "p": "Use the shorter leg to find the part next to it. The rest is the other part."
      },
      {
       "w": "$10^2 = 26p$, so $p = \\dfrac{100}{26} = 3.85$ cm",
       "r": "Let $p$ be the part next to the leg of $10$ cm.",
       "m": "M1",
       "rules": [
        [
         "Leg and its part of the hypotenuse",
         "$(\\text{leg})^2 = (\\text{hypotenuse}) \\times (\\text{part next to the leg})$",
         "leg $10$, hypotenuse $26$"
        ]
       ],
       "y": "The small triangle with this leg is similar to the whole triangle, so the ratio of the leg to the hypotenuse is the same as the ratio of the part to the leg."
      },
      {
       "w": "$26 - 3.846\\ldots = 22.2$ cm",
       "r": "Subtract from the hypotenuse.",
       "m": "A1"
      },
      {
       "k": "Their product should be the altitude squared: $3.846 \\times 22.15 = 85.2 = 9.23^2$."
      }
     ],
     "ans": "$3.85$ cm and $22.2$ cm"
    }
   ],
   "marks": 5,
   "pages": [
    9
   ],
   "calc": true
  },
  {
   "id": "u7-b-s-f10",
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
    10
   ],
   "calc": true
  },
  {
   "id": "u7-b-s-f11",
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
   "id": "u7-b-s-f12",
   "type": "frq",
   "level": "On-level",
   "title": "Two angles, one area",
   "stem": "In triangle $ABC$, $AB = 14$ cm, $AC = 9$ cm and $\\angle A = 35^\\circ$.\n\n[[geo auto | poly 0,0 14,0 7.372,5.162 | side 14,0 0,0 14 cm | side 0,0 7.372,5.162 9 cm | ang 0,0 14,0 7.372,5.162 35° | tag 0,0 w A | tag 14,0 e B | tag 7.372,5.162 n C]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the area of the triangle.",
     "sol": [
      {
       "p": "Two sides and the angle between them are given."
      },
      {
       "w": "$\\dfrac12 (14)(9)\\sin 35^\\circ$",
       "r": "Put in the values.",
       "m": "M1",
       "rules": [
        [
         "Area from two sides and an angle",
         "$\\text{Area} = \\dfrac12 ab\\sin C$, where $C$ is the angle between sides $a$ and $b$",
         "$a = 14$, $b = 9$, angle $35^\\circ$"
        ]
       ],
       "y": "The height of the triangle is $b\\sin C$, so this is half of base times height."
      },
      {
       "w": "$36.1$ cm$^2$",
       "r": "Use degree mode.",
       "m": "A1"
      },
      {
       "k": "With a right angle at $A$ the area would be $63$, and $36.1$ is less."
      }
     ],
     "ans": "$36.1$ cm$^2$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Another triangle also has sides of $14$ cm and $9$ cm and the same area. Its angle is obtuse. Find this angle and give a reason.",
     "sol": [
      {
       "p": "The area depends on the sine. Look for an obtuse angle with the same sine."
      },
      {
       "w": "$\\sin\\theta = \\sin 35^\\circ$",
       "r": "The two sides are the same, so the sines must be equal.",
       "m": "R1",
       "rules": [
        [
         "Supplementary sine and cosine",
         "$\\sin(180^\\circ - \\theta) = \\sin\\theta$ and $\\cos(180^\\circ - \\theta) = -\\cos\\theta$",
         "$\\theta = 180^\\circ - 35^\\circ$"
        ]
       ],
       "y": "On the unit circle the points at $\\theta$ and $180^\\circ - \\theta$ are mirror images in the $y$-axis. They have the same height, and their distances across have opposite signs."
      },
      {
       "w": "$\\theta = 145^\\circ$",
       "r": "Subtract from $180^\\circ$.",
       "m": "A1"
      },
      {
       "k": "$\\dfrac12 (14)(9)\\sin 145^\\circ = 36.1$ too."
      }
     ],
     "ans": "$145^\\circ$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "A third triangle has sides of $x$ cm and $2x$ cm with an angle of $30^\\circ$ between them. Its area is $50$ cm$^2$. Find $x$.",
     "sol": [
      {
       "p": "Write the area with $x$ and solve."
      },
      {
       "w": "$\\dfrac12 (x)(2x)\\sin 30^\\circ = 50$",
       "r": "$\\sin 30^\\circ = \\dfrac12$.",
       "m": "M1",
       "rules": [
        [
         "Area from two sides and an angle",
         "$\\text{Area} = \\dfrac12 ab\\sin C$, where $C$ is the angle between sides $a$ and $b$",
         "$a = x$, $b = 2x$, angle $30^\\circ$"
        ]
       ],
       "y": "The height of the triangle is $b\\sin C$, so this is half of base times height."
      },
      {
       "w": "$\\dfrac{x^2}{2} = 50$, so $x = 10$",
       "r": "Multiply by $2$ and take the positive root.",
       "m": "A1"
      },
      {
       "k": "$\\dfrac12 (10)(20)\\left(\\dfrac12\\right) = 50$."
      }
     ],
     "ans": "$x = 10$"
    }
   ],
   "marks": 6,
   "pages": [
    12
   ],
   "calc": true
  },
  {
   "id": "u7-b-s-f13",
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
    13
   ],
   "calc": true
  },
  {
   "id": "u7-b-s-f14",
   "type": "frq",
   "level": "On-level",
   "title": "How close is the road?",
   "stem": "A straight road joins the towns $Q$ and $R$. A farm is at $P$, with $PQ = 8$ km, $PR = 5$ km and $\\angle QPR = 62^\\circ$.\n\n[[geo auto | poly 0,0 8,0 2.347,4.415 | side 8,0 0,0 8 km | side 0,0 2.347,4.415 5 km | ang 0,0 8,0 2.347,4.415 62° | tag 0,0 w P | tag 8,0 e Q | tag 2.347,4.415 n R]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the length of the road.",
     "sol": [
      {
       "p": "You know two sides and the angle between them. The road faces this angle."
      },
      {
       "w": "$QR^2 = 8^2 + 5^2 - 2(8)(5)\\cos 62^\\circ$",
       "r": "Put in the values.",
       "m": "M1",
       "rules": [
        [
         "Law of cosines",
         "$c^2 = a^2 + b^2 - 2ab\\cos C$",
         "$a = 8$, $b = 5$, $C = 62^\\circ$"
        ]
       ],
       "y": "A height splits the triangle into right triangles, and the cosine term corrects for the angle not being $90^\\circ$."
      },
      {
       "w": "$QR = \\sqrt{51.44\\ldots} = 7.17$ km",
       "r": "Take the square root.",
       "m": "A1"
      },
      {
       "k": "For a right angle at $P$ the road would be $9.43$ km. The angle is smaller, so the road is shorter."
      }
     ],
     "ans": "$7.17$ km"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find $\\angle PQR$.",
     "sol": [
      {
       "p": "Now one side and the angle that faces it are known."
      },
      {
       "w": "$\\dfrac{\\sin Q}{5} = \\dfrac{\\sin 62^\\circ}{7.172\\ldots}$",
       "r": "$PR = 5$ faces the angle at $Q$.",
       "m": "M1",
       "rules": [
        [
         "Law of sines",
         "$\\dfrac{a}{\\sin A} = \\dfrac{b}{\\sin B} = \\dfrac{c}{\\sin C}$",
         "$7.172\\ldots$ faces $62^\\circ$"
        ]
       ],
       "y": "Each ratio equals the diameter of the circle through the three corners."
      },
      {
       "w": "$Q = 38.0^\\circ$",
       "r": "Multiply by $5$ and use the inverse of sine.",
       "m": "A1"
      },
      {
       "k": "The other angle is $80.0^\\circ$ and faces the longest side, $8$ km."
      }
     ],
     "ans": "$38.0^\\circ$"
    },
    {
     "label": "c",
     "marks": 3,
     "text": "Find the shortest distance from the farm to the road.",
     "sol": [
      {
       "p": "The shortest distance meets the road at a right angle. It is the height of the triangle on the base $QR$."
      },
      {
       "f": "[[geo auto | poly 0,0 8,0 2.347,4.415 | dash 0,0 3.031,3.881 | rt 3.031,3.881 0,0 8,0 | tag 1.75,1.7 se d | tag 0,0 w P | tag 8,0 e Q | tag 2.347,4.415 n R | ang 8,0 2.347,4.415 0,0 38° | side 8,0 0,0 8 km]]",
       "c": "The dashed line and part of the road make a right triangle with $PQ$."
      },
      {
       "w": "$\\sin 37.99\\ldots^\\circ = \\dfrac{d}{8}$",
       "r": "Let $d$ be the shortest distance.",
       "m": "M1",
       "rules": [
        [
         "Sine ratio",
         "$\\sin\\theta = \\dfrac{\\text{opposite}}{\\text{hypotenuse}}$",
         "opposite $d$, hypotenuse $8$"
        ]
       ],
       "y": "Right triangles with the same acute angle are similar, so this ratio of sides is the same in all of them, whatever their size."
      },
      {
       "w": "$d = 8\\sin 37.99\\ldots^\\circ$",
       "r": "Multiply by $8$.",
       "m": "M1"
      },
      {
       "w": "$d = 4.92$ km",
       "r": "Use the unrounded angle.",
       "m": "A1"
      },
      {
       "k": "The area is $\\dfrac12 (8)(5)\\sin 62^\\circ = 17.66$, and $\\dfrac{2 \\times 17.66}{7.172} = 4.92$."
      }
     ],
     "ans": "$4.92$ km"
    }
   ],
   "marks": 7,
   "pages": [
    14
   ],
   "calc": true
  },
  {
   "id": "u7-b-s-f15",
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
  },
  {
   "id": "u7-b-s-f16",
   "type": "frq",
   "level": "Multistage",
   "title": "Sides in a pattern",
   "stem": "The sides of a triangle are $x$ cm, $(x + 2)$ cm and $(x + 4)$ cm. The angle that faces the longest side is $120^\\circ$.\n\n[[geo auto | poly 0,0 5,0 -1.5,2.6 | side 5,0 0,0 x + 2 | side -1.5,2.6 5,0 x + 4 | side 0,0 -1.5,2.6 x | ang 0,0 5,0 -1.5,2.6 120°]]",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Show that $x^2 - x - 6 = 0$.",
     "sol": [
      {
       "p": "Three sides and one angle belong in one rule. The longest side faces the known angle."
      },
      {
       "w": "$(x + 4)^2 = x^2 + (x + 2)^2 - 2x(x + 2)\\cos 120^\\circ$",
       "r": "Substitute the sides and the angle.",
       "m": "M1",
       "rules": [
        [
         "Law of cosines",
         "$c^2 = a^2 + b^2 - 2ab\\cos C$",
         "$a = x$, $b = x + 2$, $c = x + 4$, $C = 120^\\circ$"
        ]
       ],
       "y": "A height splits the triangle into right triangles, and the cosine term corrects for the angle not being $90^\\circ$."
      },
      {
       "w": "$x^2 + 8x + 16 = x^2 + x^2 + 4x + 4 + x^2 + 2x$",
       "r": "Use $\\cos 120^\\circ = -\\dfrac12$ and expand every bracket.",
       "m": "A1",
       "rules": [
        [
         "Square of a binomial",
         "$(a \\pm b)^2 = a^2 \\pm 2ab + b^2$",
         "$(x + 4)^2$ and $(x + 2)^2$"
        ]
       ],
       "y": "The bracket times itself has four products: $a^2$, two matching products $ab$ with the same sign, and $b^2$."
      },
      {
       "w": "$2x^2 - 2x - 12 = 0$, so $x^2 - x - 6 = 0$",
       "r": "Collect the terms on one side and divide by $2$.",
       "m": "A1"
      },
      {
       "k": "Try the equation with $x = 3$: $49 = 9 + 25 + 15$, and $9 - 3 - 6 = 0$."
      }
     ],
     "ans": "$x^2 - x - 6 = 0$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the three sides.",
     "sol": [
      {
       "p": "Factor the quadratic. Lengths must be positive."
      },
      {
       "w": "$(x - 3)(x + 2) = 0$",
       "r": "Find two numbers with product $-6$ and sum $-1$.",
       "m": "M1",
       "rules": [
        [
         "Factoring a trinomial",
         "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
         "$p = -3$, $q = 2$"
        ]
       ],
       "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
      },
      {
       "w": "$x = 3$, so the sides are $3$ cm, $5$ cm and $7$ cm",
       "r": "Reject $x = -2$.",
       "m": "A1",
       "rules": [
        [
         "Zero product property",
         "if $pq = 0$, then $p = 0$ or $q = 0$",
         "the factors are $x - 3$ and $x + 2$"
        ]
       ],
       "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
      },
      {
       "k": "$3 + 5 > 7$, so the three sides do make a triangle."
      }
     ],
     "ans": "$3$ cm, $5$ cm, $7$ cm"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Find the exact area.",
     "sol": [
      {
       "p": "The $120^\\circ$ angle is between the two shorter sides."
      },
      {
       "w": "$\\dfrac12 (3)(5)\\sin 120^\\circ$",
       "r": "Substitute the sides that meet at the angle.",
       "m": "M1",
       "rules": [
        [
         "Area from two sides and an angle",
         "$\\text{Area} = \\dfrac12 ab\\sin C$, where $C$ is the angle between sides $a$ and $b$",
         "$a = 3$, $b = 5$, $C = 120^\\circ$"
        ]
       ],
       "y": "The height of the triangle is $b\\sin C$, so this is half of base times height."
      },
      {
       "w": "$\\dfrac{15}{2} \\times \\dfrac{\\sqrt3}{2} = \\dfrac{15\\sqrt3}{4}$ cm$^2$",
       "r": "Use $\\sin 120^\\circ = \\sin 60^\\circ$.",
       "m": "A1",
       "rules": [
        [
         "Supplementary sine and cosine",
         "$\\sin(180^\\circ - \\theta) = \\sin\\theta$ and $\\cos(180^\\circ - \\theta) = -\\cos\\theta$",
         "$\\theta = 60^\\circ$"
        ]
       ],
       "y": "On the unit circle the points at $\\theta$ and $180^\\circ - \\theta$ are mirror images in the $y$-axis. They have the same height, and their distances across have opposite signs."
      },
      {
       "k": "The value is about $6.50$, less than the $7.5$ that a right angle would give."
      }
     ],
     "ans": "$\\dfrac{15\\sqrt3}{4}$ cm$^2$"
    },
    {
     "label": "d",
     "marks": 2,
     "text": "Find the smallest angle, to 1 decimal place.",
     "sol": [
      {
       "p": "The smallest angle faces the $3$ cm side, and the $7$ cm side with $120^\\circ$ is a complete pair."
      },
      {
       "w": "$\\sin\\alpha = \\dfrac{3\\sin 120^\\circ}{7} = 0.371\\ldots$",
       "r": "Let $\\alpha$ be the smallest angle.",
       "m": "M1",
       "rules": [
        [
         "Law of sines",
         "$\\dfrac{a}{\\sin A} = \\dfrac{b}{\\sin B} = \\dfrac{c}{\\sin C}$",
         "$a = 3$, $A = \\alpha$, $b = 7$, $B = 120^\\circ$"
        ]
       ],
       "y": "Each ratio equals the diameter of the circle through the three corners."
      },
      {
       "w": "$\\alpha = 21.8^\\circ$ $(21.786\\ldots)$",
       "r": "Use the inverse sine.",
       "m": "A1",
       "rules": [
        [
         "Inverse trigonometric ratio",
         "if $\\sin\\theta = k$, then $\\theta = \\sin^{-1}k$, and the same for $\\cos$ and $\\tan$",
         "$k = 0.371\\ldots$"
        ]
       ],
       "y": "The inverse runs the ratio backwards: it takes the ratio of the sides and gives the acute angle that has it."
      },
      {
       "k": "The other angle is then $38.2^\\circ$, which faces the $5$ cm side."
      }
     ],
     "ans": "$21.8^\\circ$"
    }
   ],
   "marks": 9,
   "pages": [
    11,
    12,
    14
   ],
   "calc": true
  },
  {
   "id": "u7-b-s-f17",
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
