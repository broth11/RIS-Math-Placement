window.UNITS=window.UNITS||{};
window.UNITS.t4={
 "id": "t4",
 "no": 4,
 "title": "Right Angle Trigonometry",
 "pages": [
  {
   "n": 10,
   "title": "Converse of Pythagoras: acute, right or obtuse",
   "skills": "4.10",
   "topic": "Triangles",
   "uses": [],
   "goal": "Use three side lengths to decide whether a triangle exists, and whether it is acute, right or obtuse.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "t4-p10-m1",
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
       "t": "$17$ with $8 + 15$",
       "fb": "That tests whether there is a triangle.",
       "ok": false,
       "y": "Adding the lengths themselves tests whether the sides can meet, not the angle."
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
     "id": "t4-p10-m2",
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
       "t": "acute",
       "fb": "An acute triangle has a shorter $c$.",
       "ok": false,
       "y": "Acute needs $c^2 < a^2 + b^2$."
      },
      {
       "t": "obtuse",
       "fb": "The side $c$ is longer than a right angle would make it.",
       "ok": true
      },
      {
       "t": "impossible",
       "fb": "Many triangles do this.",
       "ok": false,
       "y": "The sides still make a triangle if $a + b > c$."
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
     "id": "t4-p10-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "For sides $13$, $5$ and $12$, a student finds $5^2 = 25$ and $12^2 + 13^2 = 313$ and writes \"not a right triangle\". What went wrong?",
     "opts": [
      {
       "t": "The squares should not be added",
       "fb": "Adding squares is right.",
       "ok": false,
       "y": "The test does add two squares. The wrong pair was added."
      },
      {
       "t": "The sides should not be squared",
       "fb": "The test uses squares.",
       "ok": false,
       "y": "Without squares the test says nothing about the angle."
      },
      {
       "t": "The longest side, $13$, must be the one on its own",
       "fb": "$5^2 + 12^2 = 13^2$.",
       "ok": true
      },
      {
       "t": "Nothing is wrong",
       "fb": "Try the other order.",
       "ok": false,
       "y": "$25 + 144 = 169 = 13^2$, so there is a right angle."
      }
     ],
     "sol": [
      {
       "p": "Check which side the student treated as $c$."
      },
      {
       "w": "$5^2 + 12^2 = 169 = 13^2$",
       "r": "Put the longest side alone and add the other two squares.",
       "rules": [
        [
         "Pythagorean converse",
         "if $a^2 + b^2 = c^2$ for the longest side $c$, the triangle has a right angle",
         "$a = 5$, $b = 12$, $c = 13$"
        ]
       ],
       "y": "Only a right angle makes the squares balance. A wider angle makes $c^2$ too big and a sharper one too small."
      },
      {
       "f": "[[geo auto 230 160 | poly 0,0 13,0 1.923,4.615 | side 13,0 0,0 13 | side 1.923,4.615 13,0 12 | side 0,0 1.923,4.615 5 | rt 1.923,4.615 0,0 13,0]]",
       "c": "The longest side stays alone. Here it is the hypotenuse."
      },
      {
       "k": "$5$, $12$, $13$ is a right triangle."
      }
     ],
     "marks": 1
    },
    {
     "id": "t4-p10-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "Which is true about lengths $4$, $5$ and $10$?",
     "opts": [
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
      },
      {
       "t": "They make an obtuse triangle",
       "fb": "Check that they meet first.",
       "ok": false,
       "y": "$100 > 41$, but the short sides cannot even reach each other."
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
     "id": "t4-p10-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Two triples",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Is a triangle with sides $20$, $21$ and $29$ a right triangle? Justify your answer.",
       "sol": [
        {
         "p": "Compare the square of the longest side with the sum of the other two squares."
        },
        {
         "f": "[[geo auto 230 160 | poly 0,0 29,0 13.793,14.483 | side 29,0 0,0 29 | side 13.793,14.483 29,0 21 | side 0,0 13.793,14.483 20 | ang 13.793,14.483 0,0 29,0 ?]]",
         "c": "If there is a right angle, it is opposite $29$."
        },
        {
         "w": "$20^2 + 21^2 = 400 + 441 = 841$",
         "r": "Add the squares of the two shorter sides.",
         "m": "M1"
        },
        {
         "w": "$29^2 = 841$, so it is a right triangle",
         "r": "Compare with the longest side squared.",
         "m": "R1",
         "rules": [
          [
           "Pythagorean converse",
           "if $a^2 + b^2 = c^2$ for the longest side $c$, the triangle has a right angle",
           "$c = 29$"
          ]
         ],
         "y": "Only a right angle makes the squares balance. A wider angle makes $c^2$ too big and a sharper one too small."
        },
        {
         "k": "As a difference of squares, $(29 - 21)(29 + 21) = 400$, which is $20^2$."
        }
       ],
       "ans": "Yes, it is right"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Classify the triangle with sides $7$, $8$ and $12$ as acute, right or obtuse.",
       "sol": [
        {
         "p": "The same comparison tells which kind it is, by which total is larger."
        },
        {
         "w": "$12^2 = 144$ and $7^2 + 8^2 = 113$",
         "r": "Square the longest side, and add the other squares.",
         "m": "M1"
        },
        {
         "w": "$144 > 113$, so it is obtuse",
         "r": "Compare the two totals.",
         "m": "R1",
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
         "f": "[[geo auto 230 160 | poly 0,0 12,0 5.375,4.484 | side 12,0 0,0 12 | side 5.375,4.484 12,0 8 | side 0,0 5.375,4.484 7 | ang 5.375,4.484 0,0 12,0 obtuse]]",
         "c": "The angle opposite $12$ is greater than $90^\\circ$."
        },
        {
         "k": "$7 + 8 = 15 > 12$, so the triangle does exist."
        }
       ],
       "ans": "Obtuse"
      }
     ],
     "marks": 4
    },
    {
     "id": "t4-p10-f2",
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
     "id": "t4-p10-f3",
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
   "calc": false,
   "mai": false
  },
  {
   "n": 1,
   "title": "Sine, cosine and tangent",
   "skills": "4.01",
   "topic": "Ratios",
   "uses": [],
   "goal": "Label the sides of a right triangle and write the three ratios.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "t4-p1-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Which side is always the hypotenuse?",
     "opts": [
      {
       "t": "The side opposite the right angle",
       "fb": "It is the longest side.",
       "ok": true
      },
      {
       "t": "The side opposite angle $\\theta$",
       "fb": "That is the opposite side.",
       "ok": false,
       "y": "Named the side that faces $\\theta$, which is the opposite side. The hypotenuse faces the right angle."
      },
      {
       "t": "The side next to angle $\\theta$",
       "fb": "That is the adjacent leg or the hypotenuse.",
       "ok": false,
       "y": "Took \"next to the angle\" to mean the longest side. Two sides touch $\\theta$: the adjacent leg and the hypotenuse."
      },
      {
       "t": "The shortest side",
       "fb": "The hypotenuse is the longest.",
       "ok": false,
       "y": "Chose the wrong end of the scale. The hypotenuse faces the largest angle, so it is the longest side."
      }
     ],
     "sol": [
      {
       "p": "The word \"always\" matters. Look for the side whose name does not depend on which acute angle you pick."
      },
      {
       "f": "[[geo auto | poly 0,0 8,0 8,6 | rt 8,0 0,0 8,6 | side 8,0 0,0 adjacent | side 8,6 8,0 opposite | side 0,0 8,6 hypotenuse | ang 0,0 8,6 8,0 θ]]",
       "c": ""
      },
      {
       "w": "Right angle $\\to$ the side across from it is the hypotenuse",
       "r": "Find the right angle first, then look straight across it."
      },
      {
       "k": "Move $\\theta$ to the other acute angle: the two legs trade names, but the side facing the right angle does not."
      }
     ],
     "marks": 1
    },
    {
     "id": "t4-p1-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "Which ratio is $\\tan\\theta$?\n\n[[geo auto | poly 0,0 8,0 8,6 | rt 8,0 0,0 8,6 | ang 0,0 8,6 8,0 θ]]",
     "opts": [
      {
       "t": "$\\dfrac{\\text{opposite}}{\\text{hypotenuse}}$",
       "fb": "That is sine.",
       "ok": false,
       "y": "Used the hypotenuse, which gives sine: SOH."
      },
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
     "id": "t4-p1-m3",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "In a right triangle $\\sin\\theta = \\dfrac35$. What is $\\cos\\theta$?",
     "hint": "sketch",
     "opts": [
      {
       "t": "$\\dfrac53$",
       "fb": "A cosine is at most $1$.",
       "ok": false,
       "y": "Turned the sine upside down. A cosine can never be more than $1$."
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
       "t": "$\\dfrac34$",
       "fb": "That is the tangent.",
       "ok": false,
       "y": "Found the third side correctly, then used opposite over adjacent, which is tangent."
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
     "id": "t4-p1-f1",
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
     "id": "t4-p1-f2",
     "type": "frq",
     "level": "On-level",
     "title": "A missing side first",
     "stem": "A right triangle has legs $8$ and $15$. Angle $\\theta$ is opposite the leg of length $8$.\n\n[[geo auto | poly 0,0 15,0 15,8 | rt 15,0 0,0 15,8 | side 15,0 0,0 15 | side 15,8 15,0 8 | ang 0,0 15,8 15,0 θ]]",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find the three ratios of $\\theta$.",
       "sol": [
        {
         "p": "Sine and cosine need the hypotenuse, which is not given, so find it before writing any ratio."
        },
        {
         "f": "[[geo auto | poly 0,0 15,0 15,8 | rt 15,0 0,0 15,8 | side 15,0 0,0 15 | side 15,8 15,0 8 | side 0,0 15,8 h | ang 0,0 15,8 15,0 θ]]",
         "c": "Let $h$ be the hypotenuse."
        },
        {
         "w": "$h = \\sqrt{8^2 + 15^2} = 17$",
         "r": "Find the hypotenuse from the two legs.",
         "m": "M1",
         "rules": [
          [
           "Pythagorean theorem",
           "$a^2 + b^2 = c^2$, where $c$ is the hypotenuse",
           "the legs are $8$ and $15$, and $c = h$"
          ]
         ],
         "y": "The squares built on the two legs have together the same area as the square on the hypotenuse: $9 + 16 = 25$."
        },
        {
         "w": "$\\sin\\theta = \\dfrac{8}{17}$, $\\cos\\theta = \\dfrac{15}{17}$",
         "r": "Put the opposite leg, then the adjacent leg, over the hypotenuse.",
         "m": "A1",
         "rules": [
          [
           "Sine ratio",
           "$\\sin\\theta = \\dfrac{\\text{opposite}}{\\text{hypotenuse}}$",
           "opposite $8$, hypotenuse $17$"
          ],
          [
           "Cosine ratio",
           "$\\cos\\theta = \\dfrac{\\text{adjacent}}{\\text{hypotenuse}}$",
           "adjacent $15$, hypotenuse $17$"
          ]
         ],
         "y": "Right triangles with the same acute angle are similar, so this ratio of sides is the same in all of them, whatever their size.\nEnlarging a right triangle stretches the adjacent side and the hypotenuse by the same factor, so their quotient does not change."
        },
        {
         "w": "$\\tan\\theta = \\dfrac{8}{15}$",
         "r": "Divide the opposite leg by the adjacent leg.",
         "m": "A1",
         "rules": [
          [
           "Tangent ratio",
           "$\\tan\\theta = \\dfrac{\\text{opposite}}{\\text{adjacent}}$",
           "opposite $8$, adjacent $15$"
          ]
         ],
         "y": "Tangent measures the steepness of a line at angle $\\theta$: rise over run. Every right triangle with that angle has the same steepness."
        },
        {
         "k": "Dividing the first two ratios gives the third: $\\dfrac{8}{17} \\div \\dfrac{15}{17} = \\dfrac{8}{15}$."
        }
       ],
       "ans": "$\\dfrac{8}{17}$, $\\dfrac{15}{17}$, $\\dfrac{8}{15}$"
      }
     ],
     "marks": 3
    },
    {
     "id": "t4-p1-f3",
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
   "n": 9,
   "title": "Special right triangles and exact values",
   "skills": "4.09",
   "topic": "Ratios",
   "uses": [
    1
   ],
   "goal": "Use the $45$-$45$-$90$ and $30$-$60$-$90$ triangles to find lengths and exact trigonometric values.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "t4-p9-m1",
     "type": "mcq",
     "kind": "First step",
     "stem": "A $30$-$60$-$90$ triangle has hypotenuse $14$. Which side has length $7$?\n\n[[geo auto | poly 0,0 12.12,0 12.12,7 | rt 12.12,0 0,0 12.12,7 | ang 0,0 12.12,0 12.12,7 30° | ang 12.12,7 0,0 12.12,0 60° | side 0,0 12.12,7 14]]",
     "opts": [
      {
       "t": "The altitude to the hypotenuse",
       "fb": "That is not a side of the triangle.",
       "ok": false,
       "y": "The altitude is $\\dfrac{7\\sqrt3}{2}$, about $6.1$."
      },
      {
       "t": "The side facing the $60^\\circ$ angle",
       "fb": "That side is longer than half.",
       "ok": false,
       "y": "The side facing $60^\\circ$ is $7\\sqrt{3}$, about $12.1$."
      },
      {
       "t": "The side facing the $30^\\circ$ angle",
       "fb": "The shortest side is half the hypotenuse.",
       "ok": true
      },
      {
       "t": "Both of the shorter sides",
       "fb": "They have different lengths.",
       "ok": false,
       "y": "Only an isosceles right triangle has two equal legs, and this one has angles $30^\\circ$ and $60^\\circ$."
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
     "id": "t4-p9-m2",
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
       "t": "$\\dfrac12$",
       "fb": "That is $\\sin 30^\\circ$.",
       "ok": false,
       "y": "$\\dfrac12$ belongs to $30^\\circ$."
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
     "id": "t4-p9-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "The shorter leg of a $30$-$60$-$90$ triangle is $5$. What is the longer leg?\n\n[[geo auto | poly 0,0 8.66,0 8.66,5 | rt 8.66,0 0,0 8.66,5 | ang 0,0 8.66,0 8.66,5 30° | side 8.66,0 8.66,5 5]]",
     "opts": [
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
       "t": "$5\\sqrt3$",
       "fb": "Multiply the shorter leg by $\\sqrt3$.",
       "ok": true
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
     "id": "t4-p9-m4",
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
       "t": "$45^\\circ$",
       "fb": "$\\tan 45^\\circ = 1$.",
       "ok": false,
       "y": "At $45^\\circ$ the two legs are equal."
      },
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
     "id": "t4-p9-f1",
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
     "id": "t4-p9-f2",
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
     "id": "t4-p9-f3",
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
   "n": 2,
   "title": "Finding side lengths",
   "skills": "4.02",
   "topic": "Sides",
   "uses": [
    1
   ],
   "goal": "Choose a ratio that links the known side, the angle and the wanted side.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "t4-p2-m1",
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
       "t": "Tangent",
       "fb": "It does not use the hypotenuse.",
       "ok": false,
       "y": "Chose TOA. Tangent has no hypotenuse in it, so the known side cannot be used."
      },
      {
       "t": "Pythagoras",
       "fb": "It needs two sides.",
       "ok": false,
       "y": "The Pythagorean theorem links three sides and no angle, and only one side is known."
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
     "id": "t4-p2-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "$\\tan 40^\\circ = \\dfrac{7}{x}$. What is $x$?\n\n[[geo auto | poly 0,0 8.34,0 8.34,7 | rt 8.34,0 0,0 8.34,7 | side 8.34,0 0,0 x | side 8.34,7 8.34,0 7 | ang 0,0 8.34,7 8.34,0 40°]]",
     "opts": [
      {
       "t": "$7 - \\tan 40^\\circ$",
       "fb": "Division is needed.",
       "ok": false,
       "y": "Subtracted. $x$ divides the $7$, so undo it by multiplying and then dividing."
      },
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
     "id": "t4-p2-m3",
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
       "t": "Radians",
       "fb": "The given angles would be read wrongly.",
       "ok": false,
       "y": "Radians measure angles differently, so $32^\\circ$ would be read as $32$ radians."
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
     "id": "t4-p2-f1",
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
     "id": "t4-p2-f2",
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
     "id": "t4-p2-f3",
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
   "n": 3,
   "title": "Finding angles",
   "skills": "4.03",
   "topic": "Angles",
   "uses": [
    2
   ],
   "goal": "Use the inverse trigonometric functions to find an acute angle.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "t4-p3-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "If $\\tan\\theta = 2$, how do you find $\\theta$?",
     "opts": [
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
     "id": "t4-p3-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "In a right triangle, adjacent $= 5$, hypotenuse $= 8$. Which finds $\\theta$?\n\n[[geo auto | poly 0,0 5,0 5,6.245 | rt 5,0 0,0 5,6.245 | side 5,0 0,0 5 | side 0,0 5,6.245 8 | ang 0,0 5,6.245 5,0 θ]]",
     "opts": [
      {
       "t": "$\\sin^{-1}\\left(\\dfrac58\\right)$",
       "fb": "Sine needs the opposite.",
       "ok": false,
       "y": "Used sine, which needs the side facing $\\theta$. The $5$ is next to $\\theta$."
      },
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
     "id": "t4-p3-m3",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "The two acute angles of a right triangle add to",
     "opts": [
      {
       "t": "$45^\\circ$",
       "fb": "Only in no case for two angles together.",
       "ok": false,
       "y": "$45^\\circ$ is each angle only when the two legs are equal. It is not their sum."
      },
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
     "id": "t4-p3-f1",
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
     "id": "t4-p3-f2",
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
     "id": "t4-p3-f3",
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
   "n": 4,
   "title": "Triangles inside shapes",
   "skills": "4.04",
   "topic": "Shapes",
   "uses": [
    3
   ],
   "goal": "Split isosceles triangles, rhombi, polygons and circles into right triangles.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "t4-p4-m1",
     "type": "mcq",
     "kind": "First step",
     "stem": "How do you find a missing side in an isosceles triangle?",
     "opts": [
      {
       "t": "Draw the altitude to the base",
       "fb": "It makes two congruent right triangles.",
       "ok": true
      },
      {
       "t": "Double a side",
       "fb": "This gives a different length.",
       "ok": false,
       "y": "Doubling gives a different length. Only a half base is ever doubled."
      },
      {
       "t": "Use SOH CAH TOA directly",
       "fb": "The triangle has no right angle yet.",
       "ok": false,
       "y": "SOH CAH TOA needs a right angle, and an isosceles triangle usually has none."
      },
      {
       "t": "Add the three angles",
       "fb": "That gives angles only.",
       "ok": false,
       "y": "The angle sum finds angles. It gives no lengths."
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
     "id": "t4-p4-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "The diagonals of a rhombus",
     "opts": [
      {
       "t": "have no special property",
       "fb": "They are perpendicular.",
       "ok": false,
       "y": "There is a special property: the diagonals of a rhombus are perpendicular."
      },
      {
       "t": "are parallel",
       "fb": "They cross.",
       "ok": false,
       "y": "Diagonals join opposite corners, so they cross each other and cannot be parallel."
      },
      {
       "t": "are always equal",
       "fb": "That is a rectangle or square.",
       "ok": false,
       "y": "Equal diagonals belong to rectangles and squares. A slanted rhombus has a long one and a short one."
      },
      {
       "t": "bisect each other at right angles",
       "fb": "This gives four right triangles.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "A rhombus has four equal sides. Ask what that forces where the two diagonals cross."
      },
      {
       "f": "[[geo auto | poly 0,-6 8,0 0,6 -8,0 | seg -8,0 8,0 | seg 0,-6 0,6 | rt 0,0 8,0 0,6 | tick -8,0 0,0 2 | tick 0,0 8,0 2 | tick 0,0 0,6 | tick 0,-6 0,0]]",
       "c": "Equal marks show equal halves."
      },
      {
       "w": "Perpendicular bisectors",
       "r": "Read the equal halves and the right angles from the diagram.",
       "rules": [
        [
         "Rhombus diagonals",
         "the diagonals of a rhombus bisect each other at right angles",
         ""
        ]
       ],
       "y": "All four sides are equal, so each diagonal is a line of symmetry of the rhombus."
      },
      {
       "k": "With diagonals $6$ and $8$, the halves $3$ and $4$ make every side $5$, so all four sides do match."
      }
     ],
     "marks": 1
    },
    {
     "id": "t4-p4-m3",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "What is the central angle of each triangle in a regular hexagon?\n\n[[geo auto | poly -2.5,-4.33 2.5,-4.33 5,0 2.5,4.33 -2.5,4.33 -5,0 | dash 0,0 -2.5,-4.33 | dash 0,0 2.5,-4.33 | dash 0,0 5,0 | dash 0,0 2.5,4.33 | dash 0,0 -2.5,4.33 | dash 0,0 -5,0 | ang 0,0 -2.5,-4.33 2.5,-4.33 ?]]",
     "opts": [
      {
       "t": "$45^\\circ$",
       "fb": "This is for $8$ sides.",
       "ok": false,
       "y": "$45^\\circ$ is $360^\\circ \\div 8$, which is for an octagon."
      },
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
     "id": "t4-p4-f1",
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
     "id": "t4-p4-f2",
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
     "id": "t4-p4-f4",
     "type": "frq",
     "level": "On-level",
     "title": "A kite and a trapezoid",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "$ABCD$ is a kite with $AB = AD = 10$ cm and $CB = CD = 17$ cm. The diagonal $BD$ is $16$ cm long. Find angle $BAD$ and the length of $AC$.\n\n[[geo auto 320 220 | poly 0,0 6,-8 21,0 6,8 | dash 0,0 21,0 | dash 6,-8 6,8 | side 0,0 6,8 10 cm | side 6,8 21,0 17 cm | tag 0,0 w A | tag 6,8 n B | tag 21,0 e C | tag 6,-8 s D]]",
       "sol": [
        {
         "p": "The diagonals of a kite cut it into right triangles. Half of $BD$ is a leg of each one."
        },
        {
         "f": "[[geo auto 320 220 | poly 0,0 6,-8 21,0 6,8 | dash 0,0 21,0 | seg 6,0 6,8 | dash 6,0 6,-8 | rt 6,0 0,0 6,8 | ang 0,0 6,0 6,8 θ | side 0,0 6,8 10 cm | side 6,8 21,0 17 cm | side 6,-8 6,0 8 cm | tag 0,0 w A | tag 6,8 n B | tag 21,0 e C | tag 6,-8 s D]]",
         "c": "Let $\\theta$ be half of angle $BAD$. The long diagonal cuts $BD$ into two $8$ cm parts."
        },
        {
         "w": "$\\sin\\theta = \\dfrac{8}{10}$, so $\\theta = 53.13\\ldots^\\circ$",
         "r": "Use the left triangle. The $8$ cm side faces $\\theta$ and $10$ cm is the hypotenuse.",
         "m": "M1",
         "rules": [
          [
           "Kite diagonals",
           "the diagonals of a kite meet at right angles, and the one through the equal sides' corners bisects the other and its own two angles",
           "$BD = 16$, so each half is $8$"
          ],
          [
           "Sine ratio",
           "$\\sin\\theta = \\dfrac{\\text{opposite}}{\\text{hypotenuse}}$",
           "opposite $8$, hypotenuse $10$"
          ]
         ],
         "y": "A kite folds onto itself along that diagonal, so the two halves match.\nRight triangles with the same acute angle are similar, so this ratio of sides is the same in all of them, whatever their size."
        },
        {
         "w": "Angle $BAD = 2\\theta = 106^\\circ$",
         "r": "Double it, because the diagonal $AC$ halves the angle at $A$.",
         "m": "A1"
        },
        {
         "w": "$\\sqrt{10^2 - 8^2} = 6$ and $\\sqrt{17^2 - 8^2} = 15$",
         "r": "Find the two parts of $AC$, one in each triangle.",
         "m": "M1",
         "rules": [
          [
           "Pythagorean theorem",
           "$a^2 + b^2 = c^2$, where $c$ is the hypotenuse",
           "$8$ is a leg of both, and the hypotenuses are $10$ and $17$"
          ]
         ],
         "y": "The squares built on the two legs have together the same area as the square on the hypotenuse: $9 + 16 = 25$."
        },
        {
         "w": "$AC = 6 + 15 = 21$ cm",
         "r": "Add the two parts.",
         "m": "A1"
        },
        {
         "k": "In the left triangle $\\cos\\theta = \\dfrac{6}{10}$, and $\\cos^{-1}(0.6)$ is $53.13^\\circ$ as well."
        }
       ],
       "ans": "$106^\\circ$ and $21$ cm"
      },
      {
       "label": "b",
       "marks": 4,
       "text": "In a trapezoid, the left side is $6$ m long and makes $70^\\circ$ with the base. The right side is $8$ m long. Find the angle $\\theta$ between the right side and the base.\n\n[[geo auto 320 180 | poly 0,0 12.728,0 7.052,5.638 2.052,5.638 | para 0,0 12.728,0 | para 2.052,5.638 7.052,5.638 | side 0,0 2.052,5.638 6 m | side 7.052,5.638 12.728,0 8 m | ang 0,0 12.728,0 2.052,5.638 70° | ang 12.728,0 7.052,5.638 0,0 θ]]",
       "sol": [
        {
         "p": "The two slanted sides share one thing: they climb the same height, because the top and the base are parallel. Find that height first."
        },
        {
         "f": "[[geo auto 320 180 | poly 0,0 12.728,0 7.052,5.638 2.052,5.638 | dash 2.052,5.638 2.052,0 | dash 7.052,5.638 7.052,0 | rt 2.052,0 0,0 2.052,5.638 | rt 7.052,0 12.728,0 7.052,5.638 | side 2.052,5.638 2.052,0 h | side 7.052,5.638 7.052,0 h | side 0,0 2.052,5.638 6 m | side 7.052,5.638 12.728,0 8 m | ang 0,0 12.728,0 2.052,5.638 70° | ang 12.728,0 7.052,5.638 0,0 θ]]",
         "c": "Let $h$ be the height. It is a leg of both right triangles."
        },
        {
         "w": "$h = 6\\sin 70^\\circ$",
         "r": "Use the left triangle, where $h$ faces $70^\\circ$.",
         "m": "M1",
         "rules": [
          [
           "Sine ratio",
           "$\\sin\\theta = \\dfrac{\\text{opposite}}{\\text{hypotenuse}}$",
           "opposite $h$, hypotenuse $6$"
          ]
         ],
         "y": "Right triangles with the same acute angle are similar, so this ratio of sides is the same in all of them, whatever their size."
        },
        {
         "w": "$h = 5.638\\ldots$ m",
         "r": "Keep the unrounded value in the calculator.",
         "m": "A1"
        },
        {
         "w": "$\\sin\\theta = \\dfrac{5.638\\ldots}{8}$",
         "r": "Use the right triangle with the same height.",
         "m": "M1",
         "rules": [
          [
           "Sine ratio",
           "$\\sin\\theta = \\dfrac{\\text{opposite}}{\\text{hypotenuse}}$",
           "opposite $h$, hypotenuse $8$"
          ]
         ],
         "y": "Right triangles with the same acute angle are similar, so this ratio of sides is the same in all of them, whatever their size."
        },
        {
         "w": "$\\theta = 44.8^\\circ$",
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
         "k": "The right side is longer but climbs no higher, so it must lean more, and $44.8^\\circ$ is less than $70^\\circ$."
        }
       ],
       "ans": "$44.8^\\circ$"
      }
     ],
     "marks": 8
    },
    {
     "id": "t4-p4-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "A chord",
     "stem": "A circle has radius $9$ cm. A chord subtends an angle of $104^\\circ$ at the centre.\n\n[[geo auto | circ 0,0 9 | seg 0,0 -7.092,-5.541 | seg 0,0 7.092,-5.541 | seg -7.092,-5.541 7.092,-5.541 | ang 0,0 -7.092,-5.541 7.092,-5.541 104° | side -7.092,-5.541 0,0 9 cm | dot 0,0]]",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find the chord length.",
       "sol": [
        {
         "p": "The two radii make an isosceles triangle. A perpendicular from the center splits it into two right triangles."
        },
        {
         "f": "[[geo auto | circ 0,0 9 | seg 0,0 -7.092,-5.541 | seg 0,0 7.092,-5.541 | seg -7.092,-5.541 7.092,-5.541 | dash 0,0 0,-5.541 | rt 0,-5.541 0,0 7.092,-5.541 | ang 0,0 0,-5.541 7.092,-5.541 52° | side -7.092,-5.541 0,0 9 cm | dot 0,0]]",
         "c": "The perpendicular from the center halves the angle and the chord."
        },
        {
         "w": "Half angle $52^\\circ$, half chord $9\\sin 52^\\circ$",
         "r": "Halve $104^\\circ$. The radius is the hypotenuse, and the half chord faces $52^\\circ$.",
         "m": "M1",
         "rules": [
          [
           "Isosceles triangle altitude",
           "the altitude to the base bisects the base and the top angle",
           "the two equal sides are radii"
          ],
          [
           "Sine ratio",
           "$\\sin\\theta = \\dfrac{\\text{opposite}}{\\text{hypotenuse}}$",
           "opposite is the half chord, hypotenuse $9$"
          ]
         ],
         "y": "The altitude makes two right triangles with equal hypotenuses and a shared leg, so the two halves are congruent.\nRight triangles with the same acute angle are similar, so this ratio of sides is the same in all of them, whatever their size."
        },
        {
         "w": "$2 \\times 9\\sin 52^\\circ$",
         "r": "Double the half chord.",
         "m": "M1"
        },
        {
         "w": "$14.2$ cm",
         "r": "Use the calculator in degree mode.",
         "m": "A1"
        },
        {
         "k": "A chord cannot be longer than the diameter, and $14.2 < 18$."
        }
       ],
       "ans": "$14.2$ cm"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the distance from the center to the chord.",
       "sol": [
        {
         "p": "A distance from a point to a line is measured along the perpendicular. That is the other leg of the same right triangle."
        },
        {
         "f": "[[geo auto | circ 0,0 9 | seg 0,0 -7.092,-5.541 | seg 0,0 7.092,-5.541 | seg -7.092,-5.541 7.092,-5.541 | dash 0,0 0,-5.541 | rt 0,-5.541 0,0 7.092,-5.541 | ang 0,0 0,-5.541 7.092,-5.541 52° | side -7.092,-5.541 0,0 9 cm | side 0,-5.541 0,0 d | dot 0,0]]",
         "c": "Let $d$ be the distance from the center to the chord."
        },
        {
         "w": "$d = 9\\cos 52^\\circ$",
         "r": "$d$ touches the $52^\\circ$ angle, and $9$ is the hypotenuse.",
         "m": "M1",
         "rules": [
          [
           "Cosine ratio",
           "$\\cos\\theta = \\dfrac{\\text{adjacent}}{\\text{hypotenuse}}$",
           "adjacent $d$, hypotenuse $9$"
          ]
         ],
         "y": "Enlarging a right triangle stretches the adjacent side and the hypotenuse by the same factor, so their quotient does not change."
        },
        {
         "w": "$d = 5.54$ cm",
         "r": "Use the calculator in degree mode.",
         "m": "A1"
        },
        {
         "k": "With the half chord $7.09$: $7.09^2 + 5.54^2$ is about $81 = 9^2$."
        }
       ],
       "ans": "$5.54$ cm"
      }
     ],
     "marks": 5
    },
    {
     "id": "t4-p4-f5",
     "type": "frq",
     "level": "Advanced",
     "title": "A triangle on a diameter",
     "stem": "$AB$ is a diameter of a circle with radius $10$ cm. $C$ is a point on the circle, and angle $BAC$ is $32^\\circ$.\n\n[[geo auto 230 230 | circ 0,0 10 | poly -10,0 10,0 4.384,8.988 | dot 0,0 | ang -10,0 10,0 4.384,8.988 32° | tag -10,0 w A | tag 10,0 e B | tag 4.384,8.988 ne C | tag -5,0 s 10 cm]]",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "Find the lengths of $AC$ and $BC$.",
       "sol": [
        {
         "p": "One side of the triangle is a diameter. That is the clue that the angle at $C$ is a right angle, so the trigonometric ratios apply."
        },
        {
         "w": "Angle $ACB = 90^\\circ$ and $AB = 20$ cm",
         "r": "Use the diameter, which is twice the radius.",
         "m": "M1",
         "rules": [
          [
           "Angle in a semicircle",
           "if $AB$ is a diameter and $C$ is on the circle, then angle $ACB = 90^\\circ$",
           "$AB$ is the diameter and $C$ is on the circle"
          ]
         ],
         "y": "The radius to $C$ makes two isosceles triangles. The angle at $C$ equals the sum of the angles at $A$ and $B$, so it is half of $180^\\circ$."
        },
        {
         "f": "[[geo auto 230 230 | circ 0,0 10 | poly -10,0 10,0 4.384,8.988 | rt 4.384,8.988 -10,0 10,0 | ang -10,0 10,0 4.384,8.988 32° | tag -10,0 w A | tag 10,0 e B | tag 4.384,8.988 ne C | side 10,0 -10,0 20 cm]]",
         "c": "The right angle at $C$ makes $AB$ the hypotenuse."
        },
        {
         "w": "$AC = 20\\cos 32^\\circ$ and $BC = 20\\sin 32^\\circ$",
         "r": "Choose the ratio for each leg. $AC$ touches the $32^\\circ$ angle and $BC$ faces it.",
         "m": "M1",
         "rules": [
          [
           "Cosine ratio",
           "$\\cos\\theta = \\dfrac{\\text{adjacent}}{\\text{hypotenuse}}$",
           "adjacent $AC$, hypotenuse $20$"
          ],
          [
           "Sine ratio",
           "$\\sin\\theta = \\dfrac{\\text{opposite}}{\\text{hypotenuse}}$",
           "opposite $BC$, hypotenuse $20$"
          ]
         ],
         "y": "Enlarging a right triangle stretches the adjacent side and the hypotenuse by the same factor, so their quotient does not change.\nRight triangles with the same acute angle are similar, so this ratio of sides is the same in all of them, whatever their size."
        },
        {
         "w": "$AC = 17.0$ cm and $BC = 10.6$ cm",
         "r": "Work out both values in degree mode.",
         "m": "A1A1"
        },
        {
         "k": "Squares of the unrounded legs add to $287.7 + 112.3 = 400 = 20^2$."
        }
       ],
       "ans": "$AC = 17.0$ cm, $BC = 10.6$ cm"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Find the area of the circle that lies outside the triangle.",
       "sol": [
        {
         "p": "The region is what is left when the triangle is cut out of the circle. The legs meet at a right angle, so one can be the base and the other the height."
        },
        {
         "w": "Triangle: $\\dfrac12(16.96\\ldots)(10.59\\ldots) = 89.87\\ldots$ cm$^2$",
         "r": "Use the two legs from part (a), unrounded.",
         "m": "M1",
         "rules": [
          [
           "Area of a triangle",
           "$A = \\dfrac12 bh$",
           "$b = AC$, $h = BC$"
          ]
         ],
         "y": "A triangle is half of a rectangle with the same base and height."
        },
        {
         "w": "Circle: $\\pi(10)^2 = 314.15\\ldots$ cm$^2$",
         "r": "Find the area of the whole circle.",
         "m": "M1",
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
         "w": "$314.15\\ldots - 89.87\\ldots = 224$ cm$^2$",
         "r": "Subtract the triangle.",
         "m": "A1"
        },
        {
         "k": "The half of the circle below $AB$ is $157$ cm$^2$. The part above it, $157.1 - 89.9 = 67.2$, brings the total to about $224$."
        }
       ],
       "ans": "$224$ cm$^2$"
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
   "title": "Elevation and depression",
   "skills": "4.05",
   "topic": "Applications",
   "uses": [
    3
   ],
   "goal": "Draw the horizontal line first, then measure the angle from it.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "t4-p5-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "An angle of depression is measured",
     "opts": [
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
      },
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
     "id": "t4-p5-m2",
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
       "t": "$160^\\circ$",
       "fb": "That is supplementary.",
       "ok": false,
       "y": "$160^\\circ$ is $180^\\circ - 20^\\circ$, the angle on the other side of the line."
      },
      {
       "t": "$40^\\circ$",
       "fb": "It is not doubled.",
       "ok": false,
       "y": "Nothing is doubled: there is one line of sight and it has one slant."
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
     "id": "t4-p5-m3",
     "type": "mcq",
     "kind": "First step",
     "stem": "A tree casts a $15$ m shadow and the sun's elevation is $50^\\circ$. Which gives the height?\n\n[[geo auto | poly 0,0 15,0 15,17.876 | rt 15,0 0,0 15,17.876 | side 15,0 0,0 15 m | ang 0,0 15,17.876 15,0 50° | bold 15,0 15,17.88]]",
     "opts": [
      {
       "t": "$15\\tan 50^\\circ$",
       "fb": "Height is opposite and shadow adjacent.",
       "ok": true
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
       "t": "$15\\cos 50^\\circ$",
       "fb": "That gives an adjacent side.",
       "ok": false,
       "y": "Used cosine, which needs the hypotenuse, and it is not given or wanted."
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
     "id": "t4-p5-f1",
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
     "id": "t4-p5-f2",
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
     "id": "t4-p5-f3",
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
   "title": "Problems with several triangles",
   "skills": "4.06",
   "topic": "Applications",
   "uses": [
    4,
    5
   ],
   "goal": "Find a shared side in one triangle and use it in the next.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "t4-p6-m1",
     "type": "mcq",
     "kind": "First step",
     "stem": "In a two-triangle problem, what is usually found first?\n\n[[geo auto 240 170 | poly 0,0 9,0 3,6 | seg 3,0 3,6 | rt 3,0 0,0 3,6 | tag 3,3 e shared]]",
     "opts": [
      {
       "t": "The largest angle in the figure",
       "fb": "It may not help.",
       "ok": false,
       "y": "The largest angle may have nothing to do with the side you want."
      },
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
     "id": "t4-p6-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "Why keep unrounded values until the end?",
     "opts": [
      {
       "t": "The calculator cannot round",
       "fb": "It can.",
       "ok": false,
       "y": "Calculators can round. The trouble is that rounding too soon changes later answers."
      },
      {
       "t": "It is required by the triangle",
       "fb": "It is a numerical issue.",
       "ok": false,
       "y": "No triangle rule asks for it. It is about how small errors grow."
      },
      {
       "t": "Rounding changes the angle unit",
       "fb": "It does not.",
       "ok": false,
       "y": "Rounding a number has no effect on the angle unit."
      },
      {
       "t": "To avoid accumulated rounding error",
       "fb": "Errors grow when rounded early.",
       "ok": true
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
     "id": "t4-p6-m3",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "The altitude from the right angle splits a right triangle into",
     "hint": "sketch",
     "opts": [
      {
       "t": "a triangle and a square",
       "fb": "No square is formed.",
       "ok": false,
       "y": "A square needs four equal sides, and the altitude makes only triangles."
      },
      {
       "t": "two obtuse triangles",
       "fb": "Both are right triangles.",
       "ok": false,
       "y": "Each piece has a right angle, so neither can be obtuse."
      },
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
     "id": "t4-p6-f1",
     "type": "frq",
     "level": "Basic",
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
     "id": "t4-p6-f2",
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
     "id": "t4-p6-f3",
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
   "n": 7,
   "title": "True bearings",
   "skills": "4.07",
   "topic": "Bearings",
   "uses": [
    3
   ],
   "goal": "Measure clockwise from north and write three figures.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "t4-p7-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "How is a true bearing measured?",
     "opts": [
      {
       "t": "Clockwise from north",
       "fb": "Written with three figures.",
       "ok": true
      },
      {
       "t": "Clockwise from south",
       "fb": "North is the reference.",
       "ok": false,
       "y": "Bearings start at north, not south."
      },
      {
       "t": "Anticlockwise from east",
       "fb": "That is the mathematics convention.",
       "ok": false,
       "y": "That is how angles are measured on a graph, not how bearings are."
      },
      {
       "t": "From the nearest axis",
       "fb": "Compass-style bearings differ.",
       "ok": false,
       "y": "A compass bearing such as N$40^\\circ$E uses the nearest axis. A true bearing is one clockwise angle."
      }
     ],
     "sol": [
      {
       "p": "A bearing has to mean the same to everyone, so it has a fixed starting line and a fixed turning direction."
      },
      {
       "f": "[[geo auto | north 0,0 5 | seg 0,0 7.25,-3.381 | bear 0,0 115 115° | tag 0,0 w A | tag 7.25,-3.381 e B]]",
       "c": "An example: the bearing of B from A is 115°."
      },
      {
       "w": "North is $000^\\circ$, east $090^\\circ$",
       "r": "Turn clockwise from north and write three figures."
      },
      {
       "k": "A quarter turn clockwise from north faces east, written $090^\\circ$."
      }
     ],
     "marks": 1
    },
    {
     "id": "t4-p7-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "The bearing of $B$ from $A$ is $070^\\circ$. What is the bearing of $A$ from $B$?\n\n[[geo auto | north 0,0 5 | north 8.457,3.078 5 | seg 0,0 8.457,3.078 | bear 0,0 70 070° | tag 0,0 sw A | tag 8.457,3.078 se B]]",
     "opts": [
      {
       "t": "$250^\\circ$",
       "fb": "Add $180^\\circ$.",
       "ok": true
      },
      {
       "t": "$290^\\circ$",
       "fb": "That is $360 - 70$.",
       "ok": false,
       "y": "Took $360^\\circ - 70^\\circ$, which mirrors the direction across the north line."
      },
      {
       "t": "$110^\\circ$",
       "fb": "That is $180 - 70$.",
       "ok": false,
       "y": "Took $180^\\circ - 70^\\circ$, which mirrors the direction instead of reversing it."
      },
      {
       "t": "$070^\\circ$",
       "fb": "The direction reverses.",
       "ok": false,
       "y": "The same number means the same direction, but the way back goes the other way."
      }
     ],
     "sol": [
      {
       "p": "The way back points exactly the opposite way, which is half a turn more."
      },
      {
       "f": "[[geo auto | north 0,0 5 | north 8.457,3.078 5 | seg 0,0 8.457,3.078 | bear 0,0 70 070° | bear 8.457,3.078 250 250° | tag 0,0 sw A | tag 8.457,3.078 nw B]]",
       "c": "Turning back adds 180°."
      },
      {
       "w": "$070 + 180 = 250$",
       "r": "Add half a turn to the bearing.",
       "rules": [
        [
         "Back bearing",
         "back bearing $=$ bearing $\\pm 180^\\circ$",
         "the bearing is $070^\\circ$"
        ]
       ],
       "y": "Turning round is half a turn, and north points the same way at both ends."
      },
      {
       "k": "$070^\\circ$ is between north and east, so the reverse must be between south and west, and $250^\\circ$ is."
      }
     ],
     "marks": 1
    },
    {
     "id": "t4-p7-m3",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "A bearing of $225^\\circ$ points",
     "opts": [
      {
       "t": "northeast",
       "fb": "That is $045^\\circ$.",
       "ok": false,
       "y": "Northeast is $045^\\circ$, exactly the opposite direction."
      },
      {
       "t": "northwest",
       "fb": "That is $315^\\circ$.",
       "ok": false,
       "y": "Northwest is $315^\\circ$, a long way past west."
      },
      {
       "t": "southeast",
       "fb": "That is $135^\\circ$.",
       "ok": false,
       "y": "Southeast is $135^\\circ$, before the turn has reached south."
      },
      {
       "t": "southwest",
       "fb": "It is $45^\\circ$ past south.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Compare with the main directions: $090^\\circ$ is east, $180^\\circ$ south and $270^\\circ$ west."
      },
      {
       "f": "[[geo auto 200 220 | north 0,0 5 | arr 0,0 -4.243,-4.243 | bear 0,0 225 225° | dash 0,0 0,-5 | dash -5,0 5,0 | tag 0,-5 s S | tag -5,0 w W | tag 5,0 e E]]",
       "c": ""
      },
      {
       "w": "$225 = 180 + 45$",
       "r": "See how far past south the turn goes."
      },
      {
       "k": "$225^\\circ$ is halfway between $180^\\circ$ and $270^\\circ$, so halfway between south and west."
      }
     ],
     "marks": 1
    },
    {
     "id": "t4-p7-f1",
     "type": "frq",
     "level": "Basic",
     "title": "North and east parts",
     "stem": "A boat sails $12$ km on a bearing of $062^\\circ$.\n\n[[geo auto | north 0,0 9 | seg 0,0 10.595,5.634 | side 0,0 10.595,5.634 12 km | bear 0,0 62 062°]]",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "Find how far north and how far east it has travelled.",
       "sol": [
        {
         "p": "North and east are at right angles, so the $12$ km path is the hypotenuse, with a $62^\\circ$ angle at the start."
        },
        {
         "f": "[[geo auto | north 0,0 9 | seg 0,0 10.595,5.634 | side 0,0 10.595,5.634 12 km | bear 0,0 62 062° | dash 0,5.634 10.595,5.634 | rt 0,5.634 0,0 10.595,5.634]]",
         "c": "The north part is next to the 62° angle, and the east part is opposite it."
        },
        {
         "w": "North $= 12\\cos 62^\\circ$",
         "r": "The north side touches the $62^\\circ$ angle.",
         "m": "M1",
         "rules": [
          [
           "Cosine ratio",
           "$\\cos\\theta = \\dfrac{\\text{adjacent}}{\\text{hypotenuse}}$",
           "adjacent is the north distance, hypotenuse $12$"
          ]
         ],
         "y": "Enlarging a right triangle stretches the adjacent side and the hypotenuse by the same factor, so their quotient does not change."
        },
        {
         "w": "$5.63$ km north",
         "r": "Use the calculator in degree mode.",
         "m": "A1"
        },
        {
         "w": "East $= 12\\sin 62^\\circ$",
         "r": "The east side faces the angle.",
         "m": "M1",
         "rules": [
          [
           "Sine ratio",
           "$\\sin\\theta = \\dfrac{\\text{opposite}}{\\text{hypotenuse}}$",
           "opposite is the east distance, hypotenuse $12$"
          ]
         ],
         "y": "Right triangles with the same acute angle are similar, so this ratio of sides is the same in all of them, whatever their size."
        },
        {
         "w": "$10.6$ km east",
         "r": "Use the calculator again.",
         "m": "A1"
        },
        {
         "k": "The bearing is past $045^\\circ$, so more east than north is right, and $5.63^2 + 10.6^2$ is about $144 = 12^2$."
        }
       ],
       "ans": "$5.63$ km north, $10.6$ km east"
      }
     ],
     "marks": 4
    },
    {
     "id": "t4-p7-f4",
     "type": "frq",
     "level": "Basic",
     "title": "Angles not measured from north",
     "stem": "Two boats, $P$ and $Q$, leave a harbor $H$. The line $HP$ makes $28^\\circ$ with the line due west, on its north side. The line $HQ$ makes $35^\\circ$ with the line due south, on its east side.\n\n[[geo auto 260 260 | north 0,0 9 | dash -10,0 9,0 | dash 0,0 0,-10 | arr 0,0 -8.829,4.695 | arr 0,0 5.736,-8.192 | ang 0,0 -8.829,4.695 -10,0 28° | ang 0,0 0,-10 5.736,-8.192 35° | tag -8.829,4.695 nw P | tag 5.736,-8.192 se Q | tag 0,0 ne H]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the bearing of $P$ from $H$.",
       "sol": [
        {
         "p": "The $28^\\circ$ is measured from west, not from north. Turn clockwise from north as far as west, then see how much more is needed."
        },
        {
         "w": "$270^\\circ + 28^\\circ$",
         "r": "Turn to due west, then go on past it toward north.",
         "m": "M1",
         "rules": [
          [
           "True bearing",
           "the angle turned clockwise from north, written with three figures; east is $090^\\circ$, south $180^\\circ$, west $270^\\circ$",
           "clockwise from north, with west at $270^\\circ$"
          ]
         ],
         "y": "Everyone starts from the same line and turns the same way, so one number names one direction."
        },
        {
         "w": "$298^\\circ$",
         "r": "Add.",
         "m": "A1"
        },
        {
         "f": "[[geo auto 260 260 | north 0,0 9 | dash -10,0 9,0 | dash 0,0 0,-10 | arr 0,0 -8.829,4.695 | bear 0,0 298 298° | tag -8.829,4.695 nw P | tag 9,0 e E | tag 0,-10 s S | tag -9.2,0 n W]]",
         "c": ""
        },
        {
         "k": "Northwest is $315^\\circ$, and $P$ is a little nearer to west than that."
        }
       ],
       "ans": "$298^\\circ$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the bearing of $Q$ from $H$.",
       "sol": [
        {
         "p": "Here the angle is measured from south. $Q$ is on the east side, so the clockwise turn stops before it reaches south."
        },
        {
         "w": "$180^\\circ - 35^\\circ$",
         "r": "Turn as far as south, then take back the $35^\\circ$.",
         "m": "M1",
         "rules": [
          [
           "True bearing",
           "the angle turned clockwise from north, written with three figures; east is $090^\\circ$, south $180^\\circ$, west $270^\\circ$",
           "clockwise from north, with south at $180^\\circ$"
          ]
         ],
         "y": "Everyone starts from the same line and turns the same way, so one number names one direction."
        },
        {
         "w": "$145^\\circ$",
         "r": "Subtract.",
         "m": "A1"
        },
        {
         "f": "[[geo auto 260 260 | north 0,0 9 | dash -10,0 9,0 | dash 0,0 0,-10 | arr 0,0 5.736,-8.192 | bear 0,0 145 145° | tag 5.736,-8.192 se Q | tag 9,0 e E | tag 0,-10 s S | tag -9.2,0 n W]]",
         "c": ""
        },
        {
         "k": "The direction is between east and south, so its bearing has to be between $090^\\circ$ and $180^\\circ$."
        }
       ],
       "ans": "$145^\\circ$"
      }
     ],
     "marks": 4
    },
    {
     "id": "t4-p7-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Two legs",
     "stem": "A ship sails $15$ km due north, then $20$ km due east.",
     "hint": "sketch",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "Find its distance and bearing from the start.",
       "sol": [
        {
         "p": "North and then east make a right angle. The distance is the hypotenuse, and the angle at the start gives the bearing."
        },
        {
         "f": "[[geo auto | north 0,0 20 | seg 0,0 0,15 | seg 0,15 20,15 | seg 0,0 20,15 | rt 0,15 0,0 20,15 | ang 0,0 0,15 20,15 θ | side 0,0 0,15 15 km | side 0,15 20,15 20 km | side 20,15 0,0 d]]",
         "c": "Let $d$ be the distance from the start and $\\theta$ the angle turned from north."
        },
        {
         "w": "$d = \\sqrt{15^2 + 20^2} = 25$ km",
         "r": "Find the hypotenuse.",
         "m": "M1A1",
         "rules": [
          [
           "Pythagorean theorem",
           "$a^2 + b^2 = c^2$, where $c$ is the hypotenuse",
           "the legs are $15$ and $20$, and $c = d$"
          ]
         ],
         "y": "The squares built on the two legs have together the same area as the square on the hypotenuse: $9 + 16 = 25$."
        },
        {
         "w": "$\\theta = \\tan^{-1}\\left(\\dfrac{20}{15}\\right) = 53.1^\\circ$",
         "r": "The $20$ km side faces $\\theta$ and the $15$ km side touches it.",
         "m": "M1",
         "rules": [
          [
           "Tangent ratio",
           "$\\tan\\theta = \\dfrac{\\text{opposite}}{\\text{adjacent}}$",
           "opposite $20$, adjacent $15$"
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
         "w": "Bearing $053^\\circ$",
         "r": "Write the angle from north with three figures.",
         "m": "A1"
        },
        {
         "f": "[[geo auto | north 0,0 20 | seg 0,0 0,15 | seg 0,15 20,15 | seg 0,0 20,15 | rt 0,15 0,0 20,15 | bear 0,0 53.13 053° | side 0,0 0,15 15 km | side 0,15 20,15 20 km | side 20,15 0,0 25 km]]",
         "c": ""
        },
        {
         "k": "The sides are a $3$, $4$, $5$ triangle times $5$, and a ship that went farther east than north has a bearing above $045^\\circ$."
        }
       ],
       "ans": "$25$ km on a bearing of $053^\\circ$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the bearing of the start from the ship.",
       "sol": [
        {
         "p": "Looking back is the reverse direction, so only the bearing from part (a) is needed."
        },
        {
         "f": "[[geo auto | north 0,0 20 | north 20,15 6 | seg 0,0 20,15 | bear 0,0 53.13 053° | bear 20,15 233.13 ? | tag 0,0 s start | tag 20,15 nw ship]]",
         "c": "Draw a second north line at the ship. The way back is a half turn from the way out."
        },
        {
         "w": "$053 + 180$",
         "r": "Add half a turn to reverse the direction.",
         "m": "M1",
         "rules": [
          [
           "Back bearing",
           "back bearing $=$ bearing $\\pm 180^\\circ$",
           "the bearing is $053^\\circ$"
          ]
         ],
         "y": "Turning round is half a turn, and north points the same way at both ends."
        },
        {
         "w": "$233^\\circ$",
         "r": "Add.",
         "m": "A1"
        },
        {
         "k": "The ship is northeast of the start, so home must be southwest, which $233^\\circ$ is."
        }
       ],
       "ans": "$233^\\circ$"
      }
     ],
     "marks": 6
    },
    {
     "id": "t4-p7-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Two directions",
     "stem": "A walker goes $4$ km on bearing $040^\\circ$, then $3$ km on bearing $130^\\circ$.\n\n[[geo auto | north 0,0 3 | north 2.571,3.064 2 | seg 0,0 2.571,3.064 | side 0,0 2.571,3.064 4 km | seg 2.571,3.064 4.869,1.136 | side 2.571,3.064 4.869,1.136 3 km | bear 0,0 40 040° | bear 2.571,3.064 130 130°]]",
     "parts": [
      {
       "label": "a",
       "marks": 6,
       "text": "Find the distance and bearing from the start.",
       "sol": [
        {
         "p": "The change between the two bearings shows how sharply the walker turned. Here it leaves a right angle in the triangle."
        },
        {
         "f": "[[geo auto | north 0,0 3 | seg 0,0 2.571,3.064 | side 0,0 2.571,3.064 4 km | seg 2.571,3.064 4.869,1.136 | side 2.571,3.064 4.869,1.136 3 km | seg 0,0 4.869,1.136 | side 4.869,1.136 0,0 d | rt 2.571,3.064 0,0 4.869,1.136 | ang 0,0 2.571,3.064 4.869,1.136 α]]",
         "c": "Let $d$ be the distance from the start and $\\alpha$ the angle between the first leg and the line from the start."
        },
        {
         "w": "The angle between the two legs is $90^\\circ$",
         "r": "The walker turns $130 - 40 = 90$ degrees, which leaves $180 - 90 = 90$ inside.",
         "m": "R1"
        },
        {
         "w": "$d = \\sqrt{4^2 + 3^2} = 5$ km",
         "r": "Find the hypotenuse.",
         "m": "M1A1",
         "rules": [
          [
           "Pythagorean theorem",
           "$a^2 + b^2 = c^2$, where $c$ is the hypotenuse",
           "the legs are $4$ and $3$, and $c = d$"
          ]
         ],
         "y": "The squares built on the two legs have together the same area as the square on the hypotenuse: $9 + 16 = 25$."
        },
        {
         "w": "$\\tan\\alpha = \\dfrac34$, so $\\alpha = 36.9^\\circ$",
         "r": "The $3$ km leg faces $\\alpha$ and the $4$ km leg touches it.",
         "m": "M1A1",
         "rules": [
          [
           "Tangent ratio",
           "$\\tan\\theta = \\dfrac{\\text{opposite}}{\\text{adjacent}}$",
           "opposite $3$, adjacent $4$"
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
         "w": "Bearing $040 + 37 = 077^\\circ$",
         "r": "The second leg turns to the right of the first, so add $\\alpha$ to the first bearing.",
         "m": "A1"
        },
        {
         "f": "[[geo auto | north 0,0 3 | seg 0,0 2.571,3.064 | side 0,0 2.571,3.064 4 km | seg 2.571,3.064 4.869,1.136 | side 2.571,3.064 4.869,1.136 3 km | seg 0,0 4.869,1.136 | side 4.869,1.136 0,0 5 km | rt 2.571,3.064 0,0 4.869,1.136 | ang 0,0 2.571,3.064 4.869,1.136 36.9°]]",
         "c": "130° − 40° = 90°, so the two legs meet at a right angle."
        },
        {
         "k": "$077^\\circ$ lies between the two leg bearings, $040^\\circ$ and $130^\\circ$, and nearer the longer leg."
        }
       ],
       "ans": "$5$ km on bearing $077^\\circ$"
      }
     ],
     "marks": 6
    },
    {
     "id": "t4-p7-f5",
     "type": "frq",
     "level": "Advanced",
     "title": "Three camps",
     "stem": "The bearing of camp $B$ from camp $A$ is $065^\\circ$. Camp $C$ is southeast of $B$, angle $ABC$ is $100^\\circ$, and $AB = BC$.\n\n[[geo auto 320 220 | poly 0,0 7.4,-1.983 4.532,2.113 | north 0,0 2.6 | north 4.532,2.113 2 | north 7.4,-1.983 2.6 | bear 0,0 65 065° | ang 4.532,2.113 0,0 7.4,-1.983 100° | tick 0,0 4.532,2.113 1 | tick 4.532,2.113 7.4,-1.983 1 | tag 0,0 sw A | tag 4.532,2.113 ne B | tag 7.4,-1.983 se C]]",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find the bearing of $A$ from $B$, and then the bearing of $C$ from $B$.",
       "sol": [
        {
         "p": "Stand at $B$. Looking back to $A$ is the reverse of a bearing you know, and from there $C$ is $100^\\circ$ away."
        },
        {
         "w": "$065^\\circ + 180^\\circ = 245^\\circ$",
         "r": "Turn around to find the bearing of $A$ from $B$.",
         "m": "A1",
         "rules": [
          [
           "Back bearing",
           "back bearing $=$ bearing $\\pm 180^\\circ$",
           "the bearing is $065^\\circ$"
          ]
         ],
         "y": "Turning round is half a turn, and north points the same way at both ends."
        },
        {
         "w": "$245^\\circ - 100^\\circ$",
         "r": "Turn back through angle $ABC$. The clockwise turn from north reaches $C$ before it reaches $A$.",
         "m": "M1"
        },
        {
         "w": "$145^\\circ$",
         "r": "Subtract.",
         "m": "A1"
        },
        {
         "f": "[[geo auto 260 240 | north 4.532,2.113 2.4 | seg 4.532,2.113 0,0 | seg 4.532,2.113 7.4,-1.983 | bear 4.532,2.113 145 145° | ang 4.532,2.113 0,0 7.4,-1.983 100° | tag 0,0 sw A | tag 4.532,2.113 nw B | tag 7.4,-1.983 se C]]",
         "c": "The two angles at $B$ add to the bearing of $A$."
        },
        {
         "k": "$C$ is southeast of $B$, so its bearing should be near $135^\\circ$, and $145^\\circ$ is."
        }
       ],
       "ans": "$245^\\circ$ and $145^\\circ$"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "Find the bearing of $B$ from $C$.",
       "sol": [
        {
         "p": "This is the reverse of the bearing of $C$ from $B$."
        },
        {
         "w": "$145^\\circ + 180^\\circ = 325^\\circ$",
         "r": "Add half a turn.",
         "m": "A1",
         "rules": [
          [
           "Back bearing",
           "back bearing $=$ bearing $\\pm 180^\\circ$",
           "the bearing is $145^\\circ$"
          ]
         ],
         "y": "Turning round is half a turn, and north points the same way at both ends."
        },
        {
         "k": "Seen from $C$, camp $B$ is to the northwest, between $270^\\circ$ and $360^\\circ$."
        }
       ],
       "ans": "$325^\\circ$"
      },
      {
       "label": "c",
       "marks": 3,
       "text": "Find the bearing of $C$ from $A$.",
       "sol": [
        {
         "p": "Two sides of the triangle are equal, so two of its angles are equal too. The angle at $A$ is what must be added to $065^\\circ$."
        },
        {
         "w": "$\\text{angle } BAC = \\dfrac{180^\\circ - 100^\\circ}{2} = 40^\\circ$",
         "r": "Share what is left of $180^\\circ$ between the two equal angles.",
         "m": "M1A1",
         "rules": [
          [
           "Angle sum of a triangle",
           "$A + B + C = 180^\\circ$",
           "one angle is $100^\\circ$ and the other two are equal"
          ]
         ],
         "y": "A line through one corner, parallel to the opposite side, shows the three angles fitting together into a straight line."
        },
        {
         "f": "[[geo auto 320 220 | poly 0,0 7.4,-1.983 4.532,2.113 | north 0,0 2.6 | bear 0,0 65 065° | ang 0,0 7.4,-1.983 4.532,2.113 40° | tick 0,0 4.532,2.113 1 | tick 4.532,2.113 7.4,-1.983 1 | tag 0,0 sw A | tag 4.532,2.113 ne B | tag 7.4,-1.983 se C]]",
         "c": ""
        },
        {
         "w": "$065^\\circ + 40^\\circ = 105^\\circ$",
         "r": "Turn clockwise from $AB$ to $AC$.",
         "m": "A1"
        },
        {
         "k": "The back bearing agrees: $325^\\circ - 40^\\circ = 285^\\circ$ for $A$ from $C$, and $285 - 180 = 105$."
        }
       ],
       "ans": "$105^\\circ$"
      }
     ],
     "marks": 7
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 8,
   "title": "Angles in three dimensions",
   "skills": "4.08",
   "topic": "3D",
   "uses": [
    6
   ],
   "goal": "Find the right triangle that joins a line to its shadow on a plane.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "t4-p8-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "The angle between a line and a plane is the angle between the line and",
     "opts": [
      {
       "t": "the normal to the plane",
       "fb": "That is the complement.",
       "ok": false,
       "y": "The normal stands at $90^\\circ$ to the plane, so that angle is what is left of $90^\\circ$."
      },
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
     "id": "t4-p8-m2",
     "type": "mcq",
     "kind": "First step",
     "stem": "In a cuboid $a \\times b \\times c$, what is the diagonal of the base?\n\n[[solid box 7 4 4 | w a | d b | h c | bd ?]]",
     "opts": [
      {
       "t": "$\\sqrt{a^2 + c^2}$",
       "fb": "That uses the height, not the base width.",
       "ok": false,
       "y": "Used the height $c$, which is not part of the base."
      },
      {
       "t": "$\\sqrt{a^2 + b^2}$",
       "fb": "Pythagoras in the base rectangle.",
       "ok": true
      },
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
     "id": "t4-p8-m3",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "The space diagonal of a cube of side $s$ makes what angle with the base?",
     "hint": "sketch",
     "opts": [
      {
       "t": "$35.3^\\circ$",
       "fb": "$\\tan^{-1}\\left(\\tfrac{1}{\\sqrt2}\\right)$.",
       "ok": true
      },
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
     "id": "t4-p8-f1",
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
     "id": "t4-p8-f2",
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
     "id": "t4-p8-f3",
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
    },
    {
     "id": "t4-p8-f4",
     "type": "frq",
     "level": "Advanced",
     "title": "A triangle inside a box",
     "stem": "The box $ABCDEFGH$ has $AB = 12$ cm, $BC = 9$ cm and $CG = 8$ cm. Triangle $ABG$ is drawn inside it.\n\n[[geo auto 330 240 | part 0,0 12,0 16.5,11.6 | seg 0,0 12,0 | seg 12,0 16.5,3.6 | seg 0,0 0,8 | seg 12,0 12,8 | seg 16.5,3.6 16.5,11.6 | seg 0,8 12,8 | seg 12,8 16.5,11.6 | seg 16.5,11.6 4.5,11.6 | seg 4.5,11.6 0,8 | dash 0,0 4.5,3.6 | dash 4.5,3.6 16.5,3.6 | dash 4.5,3.6 4.5,11.6 | side 12,0 0,0 12 cm | side 16.5,3.6 12,0 9 cm | side 16.5,11.6 16.5,3.6 8 cm | tag 0,0 sw A | tag 12,0 s B | tag 16.5,3.6 e C | tag 4.5,3.6 nw D | tag 0,8 w E | tag 12,8 nw F | tag 16.5,11.6 ne G | tag 4.5,11.6 nw H]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "State the size of angle $ABG$, and explain how you know.",
       "sol": [
        {
         "p": "The drawing tilts the angle, so do not trust how it looks. Ask which face of the box contains $BG$, and how $AB$ meets that face."
        },
        {
         "w": "$BG$ lies in the face $BCGF$, and $AB$ is perpendicular to that face",
         "r": "Look at the edge $AB$, which meets both $BC$ and $BF$ at right angles.",
         "m": "R1",
         "rules": [
          [
           "Line perpendicular to a plane",
           "a line perpendicular to a plane makes a right angle with every line of the plane that it meets",
           "the line is $AB$ and the plane is the face $BCGF$"
          ]
         ],
         "y": "It leans toward no direction in the plane, so no line there can be closer to it than another."
        },
        {
         "w": "Angle $ABG = 90^\\circ$",
         "r": "Use the fact that $AB$ is at right angles to every line in that face through $B$.",
         "m": "A1"
        },
        {
         "k": "A pencil standing upright on a table makes a right angle with every line drawn through its foot. Here the face is the table."
        }
       ],
       "ans": "$90^\\circ$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Find the lengths of $BG$ and $AG$.",
       "sol": [
        {
         "p": "Two right triangles, one after the other: $BG$ crosses a flat face, and then it becomes a leg of triangle $ABG$."
        },
        {
         "w": "$BG = \\sqrt{9^2 + 8^2} = \\sqrt{145} = 12.0$ cm",
         "r": "Use the right triangle $BCG$ in the face.",
         "m": "M1",
         "rules": [
          [
           "Pythagorean theorem",
           "$a^2 + b^2 = c^2$, where $c$ is the hypotenuse",
           "the legs are $BC = 9$ and $CG = 8$"
          ]
         ],
         "y": "The squares built on the two legs have together the same area as the square on the hypotenuse: $9 + 16 = 25$."
        },
        {
         "f": "[[geo auto 300 200 | poly 0,0 12,0 12,12.042 | rt 12,0 0,0 12,12.042 | side 12,0 0,0 12 cm | side 12,12.042 12,0 √145 cm | tag 0,0 sw A | tag 12,0 se B | tag 12,12.042 ne G]]",
         "c": "Triangle $ABG$ drawn flat, with its right angle at $B$."
        },
        {
         "w": "$AG = \\sqrt{12^2 + 145}$",
         "r": "Use $BG^2 = 145$, not the rounded length.",
         "m": "M1",
         "rules": [
          [
           "Pythagorean theorem",
           "$a^2 + b^2 = c^2$, where $c$ is the hypotenuse",
           "the legs are $AB = 12$ and $BG = \\sqrt{145}$"
          ]
         ],
         "y": "The squares built on the two legs have together the same area as the square on the hypotenuse: $9 + 16 = 25$."
        },
        {
         "w": "$AG = 17$ cm",
         "r": "Take the square root of $289$.",
         "m": "A1"
        },
        {
         "k": "The three edges give the same thing at once: $\\sqrt{12^2 + 9^2 + 8^2} = \\sqrt{289} = 17$."
        }
       ],
       "ans": "$BG = 12.0$ cm, $AG = 17$ cm"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Find the area of triangle $ABG$.",
       "sol": [
        {
         "p": "The right angle at $B$ makes $AB$ a base and $BG$ its height."
        },
        {
         "w": "$\\dfrac12 \\times 12 \\times \\sqrt{145}$",
         "r": "Substitute the two legs.",
         "m": "M1",
         "rules": [
          [
           "Area of a triangle",
           "$A = \\dfrac12 bh$",
           "$b = 12$, $h = \\sqrt{145}$"
          ]
         ],
         "y": "A triangle is half of a rectangle with the same base and height."
        },
        {
         "w": "$72.2$ cm$^2$",
         "r": "Work out the value.",
         "m": "A1"
        },
        {
         "k": "The legs are both close to $12$, and half of $12 \\times 12$ is $72$."
        }
       ],
       "ans": "$72.2$ cm$^2$"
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
   "id": "t4-a-s-m1",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "Which equals $\\sin 30^\\circ$?",
   "opts": [
    {
     "t": "$\\dfrac{1}{\\sqrt3}$",
     "fb": "That is $\\tan 30^\\circ$.",
     "ok": false,
     "y": "That is the short leg over the long leg, which is $\\tan 30^\\circ$."
    },
    {
     "t": "$\\dfrac12$",
     "fb": "The side opposite $30^\\circ$ is half the hypotenuse.",
     "ok": true
    },
    {
     "t": "$\\dfrac{\\sqrt3}{2}$",
     "fb": "That is $\\cos 30^\\circ$.",
     "ok": false,
     "y": "That is the other leg over the hypotenuse, which is $\\cos 30^\\circ$."
    },
    {
     "t": "$1$",
     "fb": "That is $\\sin 90^\\circ$.",
     "ok": false,
     "y": "A sine of $1$ needs the opposite side to be the hypotenuse, which happens at $90^\\circ$."
    }
   ],
   "sol": [
    {
     "p": "Find a triangle with a $30^\\circ$ angle whose sides you know: half of an equilateral triangle."
    },
    {
     "f": "[[geo auto | poly 0,0 4,0 2,3.464 | dash 2,3.464 2,0 | rt 2,0 2,3.464 4,0 | side 2,3.464 4,0 2 | side 4,0 2,0 1 | ang 2,3.464 2,0 4,0 30°]]",
     "c": "Half of an equilateral triangle with side 2."
    },
    {
     "w": "Triangle with sides $1$, $\\sqrt3$, $2$",
     "r": "Half of an equilateral triangle of side $2$ has these sides.",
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
     "w": "$\\sin 30^\\circ = \\dfrac12$",
     "r": "The side facing $30^\\circ$ is $1$, and the hypotenuse is $2$.",
     "rules": [
      [
       "Sine ratio",
       "$\\sin\\theta = \\dfrac{\\text{opposite}}{\\text{hypotenuse}}$",
       "opposite $1$, hypotenuse $2$"
      ]
     ],
     "y": "Right triangles with the same acute angle are similar, so this ratio of sides is the same in all of them, whatever their size."
    },
    {
     "k": "The calculator in degree mode also gives $0.5$."
    }
   ],
   "marks": 1,
   "pages": [
    1
   ],
   "calc": false
  },
  {
   "id": "t4-a-s-m2",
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
     "t": "$7\\sin 25^\\circ$",
     "fb": "That needs the hypotenuse.",
     "ok": false,
     "y": "Sine needs the hypotenuse, and $7$ is a leg."
    },
    {
     "t": "$7\\tan 25^\\circ$",
     "fb": "Opposite $=$ adjacent $\\times \\tan$.",
     "ok": true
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
    2
   ],
   "calc": true
  },
  {
   "id": "t4-a-s-m3",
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
     "t": "$30^\\circ$",
     "fb": "$\\sin^{-1}(0.5)$.",
     "ok": true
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
    3
   ],
   "calc": true
  },
  {
   "id": "t4-a-s-m4",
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
     "t": "$\\dfrac{20}{\\tan 40^\\circ}$",
     "fb": "The ratio is inverted.",
     "ok": false,
     "y": "Divided. The height is on top of the ratio, so multiply."
    },
    {
     "t": "$20\\tan 40^\\circ$",
     "fb": "Height over distance.",
     "ok": true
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
   "id": "t4-a-s-m5",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "The bearing due west is",
   "opts": [
    {
     "t": "$270^\\circ$",
     "fb": "Three quarters of a turn clockwise.",
     "ok": true
    },
    {
     "t": "$360^\\circ$",
     "fb": "That is north.",
     "ok": false,
     "y": "$360^\\circ$ is a full turn, back to north."
    },
    {
     "t": "$180^\\circ$",
     "fb": "That is south.",
     "ok": false,
     "y": "$180^\\circ$ is half a turn, which faces south."
    },
    {
     "t": "$090^\\circ$",
     "fb": "That is east.",
     "ok": false,
     "y": "$090^\\circ$ is a quarter turn, which faces east."
    }
   ],
   "sol": [
    {
     "p": "Count clockwise from north in quarter turns."
    },
    {
     "f": "[[geo auto | north 0,0 5 | arr 0,0 -6,0 | dash 0,0 0,-3 | bear 0,0 270 270°]]",
     "c": ""
    },
    {
     "w": "Clockwise from north: east $090^\\circ$, south $180^\\circ$, west $270^\\circ$",
     "r": "Turn three quarters of the way round."
    },
    {
     "k": "One more quarter turn gives $360^\\circ$, back at north."
    }
   ],
   "marks": 1,
   "pages": [
    7
   ],
   "calc": true
  },
  {
   "id": "t4-a-s-m6",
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
     "t": "$9\\sin 50^\\circ$",
     "fb": "The angle must be halved.",
     "ok": false,
     "y": "Used the whole $50^\\circ$. The altitude cuts it into two angles of $25^\\circ$."
    },
    {
     "t": "$18\\sin 25^\\circ$",
     "fb": "That is the full base.",
     "ok": false,
     "y": "That is the whole base, twice what was asked."
    },
    {
     "t": "$9\\sin 25^\\circ$",
     "fb": "The altitude halves the angle.",
     "ok": true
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
    4
   ],
   "calc": true
  },
  {
   "id": "t4-a-s-m7",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "The angle between a vertical pole and level ground is",
   "opts": [
    {
     "t": "$180^\\circ$",
     "fb": "That is a straight line.",
     "ok": false,
     "y": "$180^\\circ$ is a straight line, with no turn up from the ground."
    },
    {
     "t": "$0^\\circ$",
     "fb": "That is a line in the plane.",
     "ok": false,
     "y": "$0^\\circ$ would mean the pole lies flat on the ground."
    },
    {
     "t": "$90^\\circ$",
     "fb": "A vertical line is perpendicular to the plane.",
     "ok": true
    },
    {
     "t": "$45^\\circ$",
     "fb": "This is not vertical.",
     "ok": false,
     "y": "$45^\\circ$ is a pole leaning halfway over."
    }
   ],
   "sol": [
    {
     "p": "A vertical line meets level ground square, whichever direction you measure from."
    },
    {
     "w": "Perpendicular to the ground, so $90^\\circ$",
     "r": "Take the angle between the pole and any line on the ground through its foot."
    },
    {
     "f": "[[geo auto 180 140 | seg -4,0 4,0 | bold 0,0 0,5 | rt 0,0 4,0 0,5 | tag 0,2.5 w pole | tag 3,0 s ground]]",
     "c": ""
    },
    {
     "k": "Seen from the east, the north or anywhere else, a pole that does not lean looks square to the ground."
    }
   ],
   "marks": 1,
   "pages": [
    8
   ],
   "calc": true
  },
  {
   "id": "t4-a-s-m8",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "A triangle has sides $9$, $10$ and $14$. What kind of triangle is it?",
   "opts": [
    {
     "t": "Right",
     "fb": "Compare the squares.",
     "ok": false,
     "y": "$9^2 + 10^2 = 181$, which is not $196$."
    },
    {
     "t": "Obtuse",
     "fb": "$196$ is more than $181$.",
     "ok": true
    },
    {
     "t": "Not a triangle",
     "fb": "Test whether the sides meet.",
     "ok": false,
     "y": "$9 + 10 = 19 > 14$, so they do."
    },
    {
     "t": "Acute",
     "fb": "Which total is larger?",
     "ok": false,
     "y": "Acute needs the longest side squared to be less than $181$."
    }
   ],
   "sol": [
    {
     "p": "Square the longest side and compare it with the other two squares together."
    },
    {
     "w": "$14^2 = 196 > 9^2 + 10^2 = 181$",
     "r": "Compare the squares.",
     "rules": [
      [
       "Acute and obtuse test",
       "with longest side $c$: $c^2 < a^2 + b^2$ is acute and $c^2 > a^2 + b^2$ is obtuse",
       "$c = 14$"
      ]
     ],
     "y": "Opening the angle facing $c$ past $90^\\circ$ pushes its ends apart, so $c$ grows longer than in the right triangle. Closing it makes $c$ shorter."
    },
    {
     "f": "[[geo auto 230 160 | poly 0,0 14,0 6.321,6.406 | side 14,0 0,0 14 | side 6.321,6.406 14,0 10 | side 0,0 6.321,6.406 9 | ang 6.321,6.406 0,0 14,0 obtuse]]",
     "c": "The longest side is a little too long for a right angle."
    },
    {
     "k": "With $13$ instead, $169 < 181$ and the triangle would be acute."
    }
   ],
   "marks": 1,
   "pages": [
    10
   ],
   "calc": false
  },
  {
   "id": "t4-a-s-m9",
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
     "t": "$\\dfrac{\\sqrt3}{2}$",
     "fb": "Adjacent $\\sqrt3$ over hypotenuse $2$.",
     "ok": true
    },
    {
     "t": "$\\dfrac12$",
     "fb": "That is $\\sin 30^\\circ$.",
     "ok": false,
     "y": "Used the side facing $30^\\circ$ and not the side next to it."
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
    9
   ],
   "calc": false
  },
  {
   "id": "t4-a-s-f1",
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
    1,
    2
   ],
   "calc": true
  },
  {
   "id": "t4-a-s-f2",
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
    1,
    3
   ],
   "calc": true
  },
  {
   "id": "t4-a-s-f3",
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
    4
   ],
   "calc": true
  },
  {
   "id": "t4-a-s-f4",
   "type": "frq",
   "level": "On-level",
   "title": "A kite",
   "stem": "A kite string is $70$ m long and makes $48^\\circ$ with the ground. The hand holding it is $1.2$ m above ground.\n\n[[geo auto 250 230 | seg 0,0 46.839,52.02 | dash 0,0 46.839,0 | dash 46.839,52.02 46.839,0 | seg -8,-7 60,-7 | seg 0,-7 0,0 | side 0,0 46.839,52.02 70 m | ang 0,0 46.839,0 46.839,52.02 48° | side 0,0 0,-7 1.2 m | dot 46.839,52.02]]",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find the height of the kite.",
     "sol": [
      {
       "p": "The string is the hypotenuse of a triangle that starts at the hand, not the ground. Find the rise, then add the hand's height."
      },
      {
       "w": "$70\\sin 48^\\circ = 52.02$ m above the hand",
       "r": "The height above the hand faces the $48^\\circ$.",
       "m": "M1",
       "rules": [
        [
         "Sine ratio",
         "$\\sin\\theta = \\dfrac{\\text{opposite}}{\\text{hypotenuse}}$",
         "opposite is the rise, hypotenuse $70$"
        ]
       ],
       "y": "Right triangles with the same acute angle are similar, so this ratio of sides is the same in all of them, whatever their size."
      },
      {
       "w": "$52.02 + 1.2$",
       "r": "Add the height of the hand.",
       "m": "M1"
      },
      {
       "w": "$53.2$ m",
       "r": "Round to $3$ significant figures.",
       "m": "A1"
      },
      {
       "k": "The kite cannot be higher than the string plus the hand, and $53.2 < 71.2$."
      }
     ],
     "ans": "$53.2$ m"
    }
   ],
   "marks": 3,
   "pages": [
    5,
    6
   ],
   "calc": true
  },
  {
   "id": "t4-a-s-f5",
   "type": "frq",
   "level": "On-level",
   "title": "A bearing",
   "stem": "A plane flies $90$ km east and then $40$ km south.",
   "hint": "sketch",
   "parts": [
    {
     "label": "a",
     "marks": 4,
     "text": "Find its distance and bearing from the start.",
     "sol": [
      {
       "p": "East and then south make a right angle. A bearing starts at north, so the angle found from east needs $90^\\circ$ added."
      },
      {
       "f": "[[geo auto 310 220 | north 0,0 35 | seg 0,0 90,0 | seg 90,0 90,-40 | seg 0,0 90,-40 | rt 90,0 0,0 90,-40 | side 0,0 90,0 90 km | side 90,0 90,-40 40 km | ang 0,0 90,0 90,-40 θ]]",
       "c": "Let $\\theta$ be the angle of the direct path below due east."
      },
      {
       "w": "$\\sqrt{90^2 + 40^2} = 98.5$ km",
       "r": "Find the direct distance.",
       "m": "M1A1",
       "rules": [
        [
         "Pythagorean theorem",
         "$a^2 + b^2 = c^2$, where $c$ is the hypotenuse",
         "the legs are $90$ and $40$"
        ]
       ],
       "y": "The squares built on the two legs have together the same area as the square on the hypotenuse: $9 + 16 = 25$."
      },
      {
       "w": "$\\tan\\theta = \\dfrac{40}{90}$, $\\theta = 24.0^\\circ$ south of east",
       "r": "Use the two legs.",
       "m": "M1",
       "rules": [
        [
         "Tangent ratio",
         "$\\tan\\theta = \\dfrac{\\text{opposite}}{\\text{adjacent}}$",
         "opposite $40$, adjacent $90$"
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
       "w": "Bearing $090 + 24 = 114^\\circ$",
       "r": "Turn $90^\\circ$ from north to east, then $24^\\circ$ more.",
       "m": "A1"
      },
      {
       "f": "[[geo auto 310 220 | north 0,0 35 | seg 0,0 90,0 | seg 90,0 90,-40 | seg 0,0 90,-40 | rt 90,0 0,0 90,-40 | side 0,0 90,0 90 km | side 90,0 90,-40 40 km | side 90,-40 0,0 98.5 km | ang 0,0 90,0 90,-40 24° | bear 0,0 114]]",
       "c": "The bearing is 90° + 24° = 114°."
      },
      {
       "k": "$114^\\circ$ is a little past east towards south, which matches far east and not so far south."
      }
     ],
     "ans": "$98.5$ km, $114^\\circ$"
    }
   ],
   "marks": 4,
   "pages": [
    3,
    7
   ],
   "calc": true
  },
  {
   "id": "t4-a-s-f6",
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
    8
   ],
   "calc": true
  },
  {
   "id": "t4-a-s-f9",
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
    9
   ],
   "calc": false
  },
  {
   "id": "t4-a-s-f10",
   "type": "frq",
   "level": "On-level",
   "title": "A picture frame",
   "stem": "A carpenter builds a rectangular frame with sides $1.8$ m and $2.4$ m. A diagonal measures $3.1$ m.",
   "hint": "sketch",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Are the corners right angles? Justify your answer.",
     "sol": [
      {
       "p": "A right corner would make the diagonal the hypotenuse of a right triangle with the two sides."
      },
      {
       "w": "$1.8^2 + 2.4^2 = 9$ and $3.1^2 = 9.61$",
       "r": "Compare the squares.",
       "m": "M1"
      },
      {
       "w": "Not equal, so the corner is not a right angle",
       "r": "State the conclusion.",
       "m": "R1",
       "rules": [
        [
         "Pythagorean converse",
         "if $a^2 + b^2 = c^2$ for the longest side $c$, the triangle has a right angle",
         "$c = 3.1$"
        ]
       ],
       "y": "Only a right angle makes the squares balance. A wider angle makes $c^2$ too big and a sharper one too small."
      },
      {
       "k": "A right corner would need a diagonal of exactly $3$ m."
      }
     ],
     "ans": "No"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Is the angle facing that diagonal more or less than $90^\\circ$? What should the diagonal measure for a square corner?",
     "sol": [
      {
       "p": "Which total is larger tells which way the corner has moved."
      },
      {
       "f": "[[geo auto | poly 0,0 2.4,0 2.4,1.8 0,1.8 | dash 0,0 2.4,1.8 | rt 2.4,0 0,0 2.4,1.8 | side 2.4,0 0,0 2.4 m | side 2.4,1.8 2.4,0 1.8 m | side 0,0 2.4,1.8 d]]",
       "c": "The frame when it is square, with diagonal d."
      },
      {
       "w": "$9.61 > 9$, so the angle is more than $90^\\circ$",
       "r": "Compare the longest side with the right triangle.",
       "m": "R1",
       "rules": [
        [
         "Acute and obtuse test",
         "with longest side $c$: $c^2 < a^2 + b^2$ is acute and $c^2 > a^2 + b^2$ is obtuse",
         "$c^2 = 9.61$"
        ]
       ],
       "y": "Opening the angle facing $c$ past $90^\\circ$ pushes its ends apart, so $c$ grows longer than in the right triangle. Closing it makes $c$ shorter."
      },
      {
       "w": "$d = \\sqrt{1.8^2 + 2.4^2} = 3$ m",
       "r": "Let $d$ be the correct diagonal, and use the Pythagorean theorem.",
       "m": "M1A1",
       "rules": [
        [
         "Pythagorean theorem",
         "$a^2 + b^2 = c^2$, where $c$ is the hypotenuse",
         "the legs are $1.8$ and $2.4$, and $c = d$, the correct diagonal"
        ]
       ],
       "y": "The squares built on the two legs have together the same area as the square on the hypotenuse: $9 + 16 = 25$."
      },
      {
       "k": "$1.8$, $2.4$, $3$ is the $3$, $4$, $5$ triangle times $0.6$."
      }
     ],
     "ans": "More than $90^\\circ$; $3$ m"
    }
   ],
   "marks": 5,
   "pages": [
    10
   ],
   "calc": false
  },
  {
   "id": "t4-a-s-f7",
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
    2,
    3,
    6
   ],
   "calc": true
  },
  {
   "id": "t4-a-s-f8",
   "type": "frq",
   "level": "Multistage",
   "title": "A regular hexagon",
   "stem": "A regular hexagonal garden has sides $6$ m.\n\n[[geo auto | poly -3,-5.196 3,-5.196 6,0 3,5.196 -3,5.196 -6,0 | side 3,-5.196 -3,-5.196 6 m]]",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find the area.",
     "sol": [
      {
       "p": "A regular hexagon is six equal triangles round the center. Find the area of one and multiply."
      },
      {
       "f": "[[geo auto | poly -3,-5.196 3,-5.196 6,0 3,5.196 -3,5.196 -6,0 | part 0,0 -3,-5.196 3,-5.196 | dash 0,0 -3,-5.196 | dash 0,0 3,-5.196 | dash 0,0 6,0 | dash 0,0 3,5.196 | dash 0,0 -3,5.196 | dash 0,0 -6,0 | side 3,-5.196 -3,-5.196 6 m]]",
       "c": "Six equilateral triangles with side 6 m."
      },
      {
       "w": "Six equilateral triangles of side $6$",
       "r": "Each central angle is $60^\\circ$ and the two sides from the center are equal.",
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
       "w": "One area $\\dfrac12(6)(6\\sin 60^\\circ) = 15.59$ m$^2$",
       "r": "The height of one triangle is $6\\sin 60^\\circ$.",
       "m": "A1",
       "rules": [
        [
         "Sine ratio",
         "$\\sin\\theta = \\dfrac{\\text{opposite}}{\\text{hypotenuse}}$",
         "opposite is the height, hypotenuse $6$"
        ],
        [
         "Area of a triangle",
         "$A = \\dfrac12 bh$",
         "$b = 6$, and the height is $6\\sin 60^\\circ$"
        ]
       ],
       "y": "Right triangles with the same acute angle are similar, so this ratio of sides is the same in all of them, whatever their size.\nA triangle is half of a rectangle with the same base and height."
      },
      {
       "w": "Total $93.5$ m$^2$",
       "r": "Multiply the unrounded area by $6$.",
       "m": "A1"
      },
      {
       "k": "The hexagon fits inside a circle of radius $6$, area about $113$ m$^2$, so $93.5$ is sensible."
      }
     ],
     "ans": "$93.5$ m$^2$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "A pole at the center is $4$ m high. Find the angle of elevation of its top from a corner.",
     "sol": [
      {
       "p": "The triangles are equilateral, so a corner is $6$ m from the center. The pole stands square to the ground there."
      },
      {
       "f": "[[geo auto | poly 0,0 6,0 6,4 | rt 6,0 0,0 6,4 | side 6,0 0,0 6 m | side 6,4 6,0 4 m | ang 0,0 6,4 6,0 θ]]",
       "c": "Let $\\theta$ be the angle of elevation of the top of the pole from a corner."
      },
      {
       "w": "Distance from center to corner is $6$ m",
       "r": "Use a side of the equilateral triangle.",
       "m": "M1"
      },
      {
       "w": "$\\tan\\theta = \\dfrac46$",
       "r": "Divide the height of the pole by the distance to it.",
       "m": "M1",
       "rules": [
        [
         "Tangent ratio",
         "$\\tan\\theta = \\dfrac{\\text{opposite}}{\\text{adjacent}}$",
         "opposite $4$, adjacent $6$"
        ]
       ],
       "y": "Tangent measures the steepness of a line at angle $\\theta$: rise over run. Every right triangle with that angle has the same steepness."
      },
      {
       "w": "$\\theta = 33.7^\\circ$",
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
       "k": "The pole is shorter than the distance to it, so the angle is below $45^\\circ$."
      }
     ],
     "ans": "$33.7^\\circ$"
    }
   ],
   "marks": 6,
   "pages": [
    4,
    5,
    6
   ],
   "calc": true
  }
 ],
 "setb": [
  {
   "id": "t4-b-s-m1",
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
     "t": "$\\dfrac{5}{13}$",
     "fb": "The side opposite $A$ is the side next to $B$.",
     "ok": true
    },
    {
     "t": "$\\dfrac{5}{12}$",
     "fb": "Cosine uses the hypotenuse.",
     "ok": false,
     "y": "This is $\\tan A$, which compares the two legs."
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
    1
   ],
   "calc": false
  },
  {
   "id": "t4-b-s-m2",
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
    },
    {
     "t": "$10\\cos 35^\\circ$",
     "fb": "Is the hypotenuse longer or shorter than a leg?",
     "ok": false,
     "y": "Multiplied instead of dividing. This is about $8.2$, shorter than the leg."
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
    2
   ],
   "calc": true
  },
  {
   "id": "t4-b-s-m3",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "In a right triangle, the leg next to the angle $\\theta$ is half as long as the hypotenuse. What is $\\theta$?",
   "hint": "sketch",
   "opts": [
    {
     "t": "$30^\\circ$",
     "fb": "Is the short leg next to $\\theta$ or opposite it?",
     "ok": false,
     "y": "Used $\\sin\\theta = 0.5$. That needs the opposite leg to be half of the hypotenuse."
    },
    {
     "t": "$45^\\circ$",
     "fb": "What are the legs like at $45^\\circ$?",
     "ok": false,
     "y": "Read \"half\" as half of $90^\\circ$. At $45^\\circ$ the two legs are equal."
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
    3
   ],
   "calc": true
  },
  {
   "id": "t4-b-s-m4",
   "type": "mcq",
   "kind": "First step",
   "stem": "From the top of a $30$ m cliff, the angle of depression of a boat is $25^\\circ$. How far is the boat from the foot of the cliff?\n\n[[geo auto | poly 0,0 64.34,0 0,30 | rt 0,0 64.34,0 0,30 | dash 0,30 40,30 | side 0,30 0,0 30 m | ang 0,30 64.34,0 40,30 25° | tag 64.34,0 s boat]]",
   "opts": [
    {
     "t": "$30\\tan 25^\\circ$",
     "fb": "Which side is opposite the angle at the boat?",
     "ok": false,
     "y": "Put the unknown on top. Seen from the boat, the cliff is the opposite side."
    },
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
   "id": "t4-b-s-m5",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "Town $B$ is due southeast of town $A$. What is the bearing of $A$ from $B$?",
   "hint": "sketch",
   "opts": [
    {
     "t": "$045^\\circ$",
     "fb": "Measure clockwise from north.",
     "ok": false,
     "y": "Measured $45^\\circ$ to the west of north. A true bearing always goes clockwise."
    },
    {
     "t": "$135^\\circ$",
     "fb": "From which town are you looking?",
     "ok": false,
     "y": "This is the bearing of $B$ from $A$, the opposite direction."
    },
    {
     "t": "$225^\\circ$",
     "fb": "Which way does $225^\\circ$ point?",
     "ok": false,
     "y": "This is southwest, so only one of the two directions was reversed."
    },
    {
     "t": "$315^\\circ$",
     "fb": "From $B$ you look northwest, which is $360^\\circ - 45^\\circ$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "\"From $B$\" means that you stand at $B$ and draw the north line there. Look back towards $A$."
    },
    {
     "f": "[[geo -1 6 -1.6 5.4 | seg 0,4 4,0 | north 4,0 4 | bear 4,0 315 315° | dot 0,4 | dot 4,0 | tag 0,4 w A | tag 4.4,0 e B]]",
     "c": ""
    },
    {
     "w": "The bearing of $B$ from $A$ is $135^\\circ$",
     "r": "Southeast is halfway between $090^\\circ$ and $180^\\circ$."
    },
    {
     "w": "$135^\\circ + 180^\\circ = 315^\\circ$",
     "r": "Turn around to look the other way.",
     "rules": [
      [
       "Back bearing",
       "back bearing $=$ bearing $\\pm 180^\\circ$",
       "the bearing from $A$ is $135^\\circ$"
      ]
     ],
     "y": "Turning round is half a turn, and north points the same way at both ends."
    },
    {
     "k": "Northwest is halfway between west, $270^\\circ$, and north, $360^\\circ$, which is $315^\\circ$."
    }
   ],
   "marks": 1,
   "pages": [
    7
   ],
   "calc": true
  },
  {
   "id": "t4-b-s-m6",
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
     "t": "$20\\sin 40^\\circ$",
     "fb": "Half the chord is $10\\sin 40^\\circ$.",
     "ok": true
    },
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
    4
   ],
   "calc": true
  },
  {
   "id": "t4-b-s-m7",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "A box has a base of $3$ cm by $4$ cm and a height of $5$ cm. What angle does its space diagonal make with the base?\n\n[[solid box 4 3 5 | w 4 cm | d 3 cm | h 5 cm]]",
   "opts": [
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
    },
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
    8
   ],
   "calc": true
  },
  {
   "id": "t4-b-s-m8",
   "type": "mcq",
   "kind": "First step",
   "stem": "Which set of lengths makes a right triangle?",
   "opts": [
    {
     "t": "$10$, $24$, $25$",
     "fb": "Compare the squares.",
     "ok": false,
     "y": "$625 < 676$, so this triangle is acute."
    },
    {
     "t": "$10$, $24$, $26$",
     "fb": "$100 + 576 = 676$.",
     "ok": true
    },
    {
     "t": "$3$, $4$, $8$",
     "fb": "Do the sides meet?",
     "ok": false,
     "y": "$3 + 4 < 8$, so there is no triangle."
    },
    {
     "t": "$5$, $6$, $8$",
     "fb": "Compare the squares.",
     "ok": false,
     "y": "$64 > 61$, so this triangle is obtuse."
    }
   ],
   "sol": [
    {
     "p": "In each set, square the longest length and compare it with the other two squares together."
    },
    {
     "w": "$26^2 = 676 = 10^2 + 24^2$",
     "r": "Test each set in the same way.",
     "rules": [
      [
       "Pythagorean converse",
       "if $a^2 + b^2 = c^2$ for the longest side $c$, the triangle has a right angle",
       "$c = 26$"
      ]
     ],
     "y": "Only a right angle makes the squares balance. A wider angle makes $c^2$ too big and a sharper one too small."
    },
    {
     "f": "[[geo auto 230 160 | poly 0,0 26,0 3.846,9.231 | side 26,0 0,0 26 | side 3.846,9.231 26,0 24 | side 0,0 3.846,9.231 10 | rt 3.846,9.231 0,0 26,0]]",
     "c": "The right angle is opposite the longest side."
    },
    {
     "k": "$10$, $24$, $26$ is $5$, $12$, $13$ doubled."
    }
   ],
   "marks": 1,
   "pages": [
    10
   ],
   "calc": false
  },
  {
   "id": "t4-b-s-m9",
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
    9
   ],
   "calc": false
  },
  {
   "id": "t4-b-s-f1",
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
    1,
    2
   ],
   "calc": true
  },
  {
   "id": "t4-b-s-f2",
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
    1,
    3
   ],
   "calc": true
  },
  {
   "id": "t4-b-s-f3",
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
    4
   ],
   "calc": true
  },
  {
   "id": "t4-b-s-f4",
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
    5,
    6
   ],
   "calc": true
  },
  {
   "id": "t4-b-s-f5",
   "type": "frq",
   "level": "On-level",
   "title": "The way back",
   "stem": "A ship is $30$ km west and $45$ km north of a port.",
   "hint": "sketch",
   "parts": [
    {
     "label": "a",
     "marks": 4,
     "text": "Find the distance to the port and the bearing of the port from the ship.",
     "sol": [
      {
       "p": "Stand at the ship. The port is to the east and to the south, so the bearing is between $090^\\circ$ and $180^\\circ$."
      },
      {
       "f": "[[geo auto 190 230 | poly 0,45 0,0 30,0 | rt 0,0 0,45 30,0 | side 30,0 0,0 30 | side 0,45 0,0 45 | north 0,45 15 | tag 0,45 w ship | tag 30,0 e port | ang 0,45 0,0 30,0 θ]]",
       "c": ""
      },
      {
       "w": "$\\sqrt{30^2 + 45^2} = \\sqrt{2925} = 54.1$ km $(54.08\\ldots)$",
       "r": "The two distances are the legs of a right triangle.",
       "m": "M1A1",
       "rules": [
        [
         "Pythagorean theorem",
         "$a^2 + b^2 = c^2$, where $c$ is the hypotenuse",
         "$a = 30$, $b = 45$"
        ]
       ],
       "y": "The squares built on the two legs have together the same area as the square on the hypotenuse: $9 + 16 = 25$."
      },
      {
       "w": "$\\theta = \\tan^{-1}\\left(\\dfrac{30}{45}\\right) = 33.7^\\circ$ $(33.69\\ldots^\\circ)$",
       "r": "Let $\\theta$ be the angle at the ship, measured from south.",
       "m": "M1",
       "rules": [
        [
         "Tangent ratio",
         "$\\tan\\theta = \\dfrac{\\text{opposite}}{\\text{adjacent}}$",
         "opposite $30$, adjacent $45$"
        ],
        [
         "Inverse trigonometric ratio",
         "if $\\sin\\theta = k$, then $\\theta = \\sin^{-1}k$, and the same for $\\cos$ and $\\tan$",
         "$k = \\tfrac{30}{45}$"
        ]
       ],
       "y": "Tangent measures the steepness of a line at angle $\\theta$: rise over run. Every right triangle with that angle has the same steepness.\nThe inverse runs the ratio backwards: it takes the ratio of the sides and gives the acute angle that has it."
      },
      {
       "w": "$180^\\circ - 33.69\\ldots^\\circ = 146^\\circ$",
       "r": "Turn from north to south, then go back by $\\theta$.",
       "m": "A1"
      },
      {
       "k": "The port is more to the south than to the east, so the bearing should be closer to $180^\\circ$ than to $090^\\circ$."
      }
     ],
     "ans": "$54.1$ km on a bearing of $146^\\circ$"
    }
   ],
   "marks": 4,
   "pages": [
    3,
    7
   ],
   "calc": true
  },
  {
   "id": "t4-b-s-f6",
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
    8
   ],
   "calc": true
  },
  {
   "id": "t4-b-s-f9",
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
    9
   ],
   "calc": false
  },
  {
   "id": "t4-b-s-f10",
   "type": "frq",
   "level": "On-level",
   "title": "Three points",
   "stem": "A triangle has corners $A(-2, 1)$, $B(4, -1)$ and $C(6, 5)$.",
   "hint": "sketch",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find the squares of the three side lengths.",
     "sol": [
      {
       "p": "The test uses squared lengths, so there is no need to take any roots."
      },
      {
       "f": "[[plot -4 8 -3 7 | grid | seg -2,1 4,-1 | seg 4,-1 6,5 | seg -2,1 6,5 | guide -2,1 4,1 | guide 4,1 4,-1 | name 1,1.25 6 | name 3.6,0.15 2 | pt -2,1 w A | pt 4,-1 s B | pt 6,5 ne C]]",
       "c": "Plot the corners. Each side is the hypotenuse of a right triangle on the grid. The one for $AB$ is dashed."
      },
      {
       "w": "$AB^2 = 6^2 + (-2)^2 = 40$",
       "r": "Square the change in $x$ and in $y$, and add.",
       "m": "M1",
       "rules": [
        [
         "Distance formula",
         "$d = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$",
         "from $(-2, 1)$ to $(4, -1)$"
        ]
       ],
       "y": "The two differences are the legs of a right triangle, and the distance is its hypotenuse."
      },
      {
       "w": "$BC^2 = 2^2 + 6^2 = 40$",
       "r": "Do the same from $B$ to $C$.",
       "m": "A1"
      },
      {
       "w": "$AC^2 = 8^2 + 4^2 = 80$",
       "r": "Do the same from $A$ to $C$.",
       "m": "A1"
      },
      {
       "k": "$AB$ goes $6$ across and $2$ down, while $BC$ goes $2$ across and $6$ up, so they are equally long."
      }
     ],
     "ans": "$40$, $40$, $80$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Describe the triangle fully.",
     "sol": [
      {
       "p": "Compare the largest square with the other two, then look for equal sides."
      },
      {
       "f": "[[plot -4 8 -3 7 | grid | seg -2,1 4,-1 | seg 4,-1 6,5 | seg -2,1 6,5 | pt -2,1 w A | pt 4,-1 s B | pt 6,5 ne C | name 0.6,-0.7 √40 | name 5.8,1.7 √40 | name 1.6,3.6 √80]]",
       "c": "Write the lengths on the sides. $AC$ is the longest, and it is opposite $B$."
      },
      {
       "w": "$80 = 40 + 40$, so there is a right angle at $B$",
       "r": "Compare the squares.",
       "m": "M1",
       "rules": [
        [
         "Pythagorean converse",
         "if $a^2 + b^2 = c^2$ for the longest side $c$, the triangle has a right angle",
         "$c = AC$"
        ]
       ],
       "y": "Only a right angle makes the squares balance. A wider angle makes $c^2$ too big and a sharper one too small."
      },
      {
       "w": "Right isosceles, with the right angle at $B$",
       "r": "Two sides are equal.",
       "m": "A1"
      },
      {
       "k": "The slopes of $AB$ and $BC$ are $-\\dfrac13$ and $3$, and their product is $-1$."
      }
     ],
     "ans": "Right isosceles, right angle at $B$"
    }
   ],
   "marks": 5,
   "pages": [
    10
   ],
   "calc": false
  },
  {
   "id": "t4-b-s-f7",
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
    2,
    3,
    6
   ],
   "calc": true
  },
  {
   "id": "t4-b-s-f8",
   "type": "frq",
   "level": "Multistage",
   "title": "A regular octagon",
   "stem": "A pool has the shape of a regular octagon with sides of $5$ m.\n\n[[geo auto | poly -2.5,-6.036 2.5,-6.036 6.036,-2.5 6.036,2.5 2.5,6.036 -2.5,6.036 -6.036,2.5 -6.036,-2.5 | side 2.5,-6.036 -2.5,-6.036 5 m]]",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find the area of the pool.",
     "sol": [
      {
       "p": "Lines from the center cut the octagon into $8$ equal isosceles triangles. Find the height of one of them."
      },
      {
       "w": "Central angle $\\dfrac{360^\\circ}{8} = 45^\\circ$, so half of it is $22.5^\\circ$",
       "r": "Divide the full turn by the number of sides.",
       "m": "M1",
       "rules": [
        [
         "Central angle of a regular polygon",
         "central angle $= \\dfrac{360^\\circ}{n}$",
         "$n = 8$"
        ],
        [
         "Isosceles triangle altitude",
         "the altitude to the base bisects the base and the top angle",
         "it cuts the angle and the side in half"
        ]
       ],
       "y": "The $n$ equal triangles meet at the center, and together their angles there make one full turn.\nThe altitude makes two right triangles with equal hypotenuses and a shared leg, so the two halves are congruent."
      },
      {
       "w": "$a = \\dfrac{2.5}{\\tan 22.5^\\circ} = 6.035\\ldots$",
       "r": "Let $a$ be the distance from the center to a side. Half the side is $2.5$ m.",
       "m": "A1",
       "rules": [
        [
         "Tangent ratio",
         "$\\tan\\theta = \\dfrac{\\text{opposite}}{\\text{adjacent}}$",
         "$\\theta = 22.5^\\circ$, opposite $2.5$, adjacent $a$"
        ]
       ],
       "y": "Tangent measures the steepness of a line at angle $\\theta$: rise over run. Every right triangle with that angle has the same steepness."
      },
      {
       "f": "[[geo auto | poly -2.5,-6.036 2.5,-6.036 6.036,-2.5 6.036,2.5 2.5,6.036 -2.5,6.036 -6.036,2.5 -6.036,-2.5 | part 0,0 -2.5,-6.036 2.5,-6.036 | dash 0,0 0,-6.036 | tag 0,-3.4 e a | side 2.5,-6.036 -2.5,-6.036 5]]",
       "c": ""
      },
      {
       "w": "$8 \\times \\dfrac12 \\times 5 \\times 6.035\\ldots = 121$ m$^2$ $(120.7\\ldots)$",
       "r": "Find the area of one triangle and multiply by $8$.",
       "m": "A1",
       "rules": [
        [
         "Area of a triangle",
         "$A = \\dfrac12 bh$",
         "$b = 5$, $h = 6.035\\ldots$"
        ]
       ],
       "y": "A triangle is half of a rectangle with the same base and height."
      },
      {
       "k": "The pool fits in a square with sides of about $12.1$ m, which has area $146$ m$^2$, so $121$ is reasonable."
      }
     ],
     "ans": "$121$ m$^2$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "A vertical pole stands at the center of the pool. From the middle of one side, the angle of elevation of its top is $28^\\circ$. Find the height of the pole above the level of the ground.",
     "sol": [
      {
       "p": "The pole and the line from the center to the middle of a side meet at a right angle. That line can be found from the octagon."
      },
      {
       "w": "Distance from the middle of a side to the center: $\\dfrac{2.5}{\\tan 22.5^\\circ} = 6.035\\ldots$ m",
       "r": "Use half a side, $2.5$ m, and half of the central angle, $22.5^\\circ$.",
       "m": "M1",
       "rules": [
        [
         "Tangent ratio",
         "$\\tan\\theta = \\dfrac{\\text{opposite}}{\\text{adjacent}}$",
         "$\\theta = 22.5^\\circ$, opposite $2.5$"
        ]
       ],
       "y": "Tangent measures the steepness of a line at angle $\\theta$: rise over run. Every right triangle with that angle has the same steepness."
      },
      {
       "w": "$\\tan 28^\\circ = \\dfrac{p}{6.035\\ldots}$",
       "r": "Let $p$ be the height of the pole.",
       "m": "M1",
       "rules": [
        [
         "Tangent ratio",
         "$\\tan\\theta = \\dfrac{\\text{opposite}}{\\text{adjacent}}$",
         "$\\theta = 28^\\circ$, adjacent $6.035\\ldots$"
        ]
       ],
       "y": "Tangent measures the steepness of a line at angle $\\theta$: rise over run. Every right triangle with that angle has the same steepness."
      },
      {
       "f": "[[geo auto | poly 0,0 6.036,0 6.036,3.209 | rt 6.036,0 0,0 6.036,3.209 | side 6.036,0 0,0 6.04 | side 6.036,3.209 6.036,0 p | ang 0,0 6.036,0 6.036,3.209 28°]]",
       "c": ""
      },
      {
       "w": "$p = 6.035\\ldots \\times \\tan 28^\\circ = 3.21$ m $(3.209\\ldots)$",
       "r": "Multiply both sides by the distance.",
       "m": "A1"
      },
      {
       "k": "The angle is well below $45^\\circ$, so the pole should be much shorter than $6$ m."
      }
     ],
     "ans": "$3.21$ m"
    }
   ],
   "marks": 6,
   "pages": [
    4,
    5,
    6
   ],
   "calc": true
  }
 ]
};
