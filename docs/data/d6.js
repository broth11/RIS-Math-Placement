window.UNITS=window.UNITS||{};
window.UNITS.d6={
 "id": "d6",
 "no": 6,
 "title": "Integers and the Coordinate Plane",
 "pages": [
  {
   "n": 1,
   "title": "Integers",
   "skills": "Integers, comparing and ordering",
   "topic": "Integers and the coordinate plane",
   "uses": [],
   "goal": "Numbers below zero are written with a minus sign.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "d6-p1-m1",
     "type": "mcq",
     "kind": "Representing",
     "stem": "Which integer stands for taking $12$ dollars out of an account?",
     "opts": [
      {
       "t": "$-1.2$",
       "fb": "The amount is twelve.",
       "ok": false,
       "y": "Misplaced the point."
      },
      {
       "t": "$12$",
       "fb": "Money leaving lowers the balance.",
       "ok": false,
       "y": "Ignored the direction."
      },
      {
       "t": "$-12$",
       "fb": "Money going out is negative.",
       "ok": true
      },
      {
       "t": "$0$",
       "fb": "The balance changes.",
       "ok": false,
       "y": "Thought nothing changes."
      }
     ],
     "sol": [
      {
       "p": "Decide whether the amount goes up or down."
      },
      {
       "w": "Down by $12$ is $-12$",
       "r": "A decrease is negative.",
       "rules": [
        [
         "Order on a number line",
         "the number further to the right is the greater one",
         "below zero is negative"
        ]
       ],
       "y": "Moving right always adds, so every step right gives a bigger value."
      },
      {
       "k": "A deposit of the same size would be positive twelve."
      }
     ],
     "marks": 1
    },
    {
     "id": "d6-p1-m2",
     "type": "mcq",
     "kind": "Greatest",
     "stem": "Which number is greatest?\n\n[[geo auto | arr 0,0 14.6,0 | arr 0,0 -0.6,0 | seg 0,-0.2 0,0.2 | name 0,-0.85 −12 | seg 1.167,-0.2 1.167,0.2 | seg 2.333,-0.2 2.333,0.2 | name 2.333,-0.85 −10 | seg 3.5,-0.2 3.5,0.2 | seg 4.667,-0.2 4.667,0.2 | name 4.667,-0.85 −8 | seg 5.833,-0.2 5.833,0.2 | seg 7,-0.2 7,0.2 | name 7,-0.85 −6 | seg 8.167,-0.2 8.167,0.2 | seg 9.333,-0.2 9.333,0.2 | name 9.333,-0.85 −4 | seg 10.5,-0.2 10.5,0.2 | seg 11.667,-0.2 11.667,0.2 | name 11.667,-0.85 −2 | seg 12.833,-0.2 12.833,0.2 | seg 14,-0.2 14,0.2 | name 14,-0.85 0 | dot 1.167,0 | name 1.167,0.9 −11 | dot 4.667,0 | name 4.667,0.9 −8 | dot 8.167,0 | name 8.167,0.9 −5 | dot 11.667,0 | name 11.667,0.9 −2]]",
     "opts": [
      {
       "t": "$-8$",
       "fb": "A bigger digit after the minus is smaller.",
       "ok": false,
       "y": "Compared digits."
      },
      {
       "t": "$-11$",
       "fb": "It is furthest left.",
       "ok": false,
       "y": "Compared the digits only."
      },
      {
       "t": "$-5$",
       "fb": "One number is to its right.",
       "ok": false,
       "y": "Stopped early."
      },
      {
       "t": "$-2$",
       "fb": "It lies furthest right.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Find the number furthest to the right."
      },
      {
       "w": "$-11 < -8 < -5 < -2$",
       "r": "Read the number line from left to right.",
       "rules": [
        [
         "Order on a number line",
         "the number further to the right is the greater one",
         "$-2$ is nearest zero"
        ]
       ],
       "y": "Moving right always adds, so every step right gives a bigger value."
      },
      {
       "k": "All four are negative, so the one nearest zero wins."
      }
     ],
     "marks": 1
    },
    {
     "id": "d6-p1-m3",
     "type": "mcq",
     "kind": "Opposite",
     "stem": "What is the opposite of $-7$?",
     "opts": [
      {
       "t": "$-7$",
       "fb": "That is the number itself.",
       "ok": false,
       "y": "Did not change the sign."
      },
      {
       "t": "$0$",
       "fb": "That is where the two balance.",
       "ok": false,
       "y": "Gave the middle."
      },
      {
       "t": "$\\dfrac{1}{7}$",
       "fb": "That is a reciprocal.",
       "ok": false,
       "y": "Confused the two ideas."
      },
      {
       "t": "$7$",
       "fb": "Same distance from zero on the other side.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Flip to the other side of zero."
      },
      {
       "f": "[[geo auto 340 120 | arr 0,0 12.6,0 | arr 0,0 -.6,0 | seg 0,-0.15 0,0.15 | name 0,-0.65 −8 | seg 0.75,-0.15 0.75,0.15 | seg 1.5,-0.15 1.5,0.15 | name 1.5,-0.65 −6 | seg 2.25,-0.15 2.25,0.15 | seg 3,-0.15 3,0.15 | name 3,-0.65 −4 | seg 3.75,-0.15 3.75,0.15 | seg 4.5,-0.15 4.5,0.15 | name 4.5,-0.65 −2 | seg 5.25,-0.15 5.25,0.15 | seg 6,-0.15 6,0.15 | name 6,-0.65 0 | seg 6.75,-0.15 6.75,0.15 | seg 7.5,-0.15 7.5,0.15 | name 7.5,-0.65 2 | seg 8.25,-0.15 8.25,0.15 | seg 9,-0.15 9,0.15 | name 9,-0.65 4 | seg 9.75,-0.15 9.75,0.15 | seg 10.5,-0.15 10.5,0.15 | name 10.5,-0.65 6 | seg 11.25,-0.15 11.25,0.15 | seg 12,-0.15 12,0.15 | name 12,-0.65 8 | dot 0.75,0 | name 0.75,0.7 −7 | dot 6,0 | name 6,0.7 0 | dot 11.25,0 | name 11.25,0.7 ?]]",
       "c": "Opposite numbers are the same distance from zero, on different sides."
      },
      {
       "w": "$7$",
       "r": "Seven steps the other way.",
       "rules": [
        [
         "Opposite numbers",
         "the opposite of $a$ is $-a$, the same distance from $0$ on the other side",
         "$-7$ and $7$"
        ]
       ],
       "y": "Flipping across zero keeps the distance and changes the direction."
      },
      {
       "k": "Both are seven steps from zero."
      }
     ],
     "marks": 1
    },
    {
     "id": "d6-p1-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Writing integers",
     "stem": "Write an integer for each situation.",
     "parts": [
      {
       "label": "a",
       "marks": 1,
       "text": "$9$ degrees below zero",
       "sol": [
        {
         "p": "Below zero is negative."
        },
        {
         "w": "$-9$",
         "r": "Below zero takes a minus sign.",
         "m": "A1",
         "rules": [
          [
           "Order on a number line",
           "the number further to the right is the greater one",
           "below zero"
          ]
         ],
         "y": "Moving right always adds, so every step right gives a bigger value."
        },
        {
         "k": "Nine degrees above would be positive."
        }
       ],
       "ans": "$-9$"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "$250$ m above sea level",
       "sol": [
        {
         "p": "Above sea level is positive."
        },
        {
         "w": "$250$",
         "r": "Above zero stays positive.",
         "m": "A1",
         "rules": [
          [
           "Order on a number line",
           "the number further to the right is the greater one",
           "above zero"
          ]
         ],
         "y": "Moving right always adds, so every step right gives a bigger value."
        },
        {
         "k": "The same depth below would be negative."
        }
       ],
       "ans": "$250$"
      }
     ],
     "marks": 2
    },
    {
     "id": "d6-p1-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Ordering integers",
     "stem": "Order the numbers $-4$, $6$, $-10$, $1$, $-1$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "List them from least to greatest.",
       "sol": [
        {
         "p": "Picture them on a number line."
        },
        {
         "w": "Negatives first: $-10, -4, -1$",
         "r": "The further left, the smaller.",
         "m": "M1"
        },
        {
         "w": "$-10, -4, -1, 1, 6$",
         "r": "Then the positives.",
         "m": "A1",
         "rules": [
          [
           "Order on a number line",
           "the number further to the right is the greater one",
           "left to right"
          ]
         ],
         "y": "Moving right always adds, so every step right gives a bigger value."
        },
        {
         "f": "[[geo auto | arr 0,0 14.6,0 | arr 0,0 -0.6,0 | seg 0,-0.2 0,0.2 | name 0,-0.85 −10 | seg 0.875,-0.2 0.875,0.2 | seg 1.75,-0.2 1.75,0.2 | name 1.75,-0.85 −8 | seg 2.625,-0.2 2.625,0.2 | seg 3.5,-0.2 3.5,0.2 | name 3.5,-0.85 −6 | seg 4.375,-0.2 4.375,0.2 | seg 5.25,-0.2 5.25,0.2 | name 5.25,-0.85 −4 | seg 6.125,-0.2 6.125,0.2 | seg 7,-0.2 7,0.2 | name 7,-0.85 −2 | seg 7.875,-0.2 7.875,0.2 | seg 8.75,-0.2 8.75,0.2 | name 8.75,-0.85 0 | seg 9.625,-0.2 9.625,0.2 | seg 10.5,-0.2 10.5,0.2 | name 10.5,-0.85 2 | seg 11.375,-0.2 11.375,0.2 | seg 12.25,-0.2 12.25,0.2 | name 12.25,-0.85 4 | seg 13.125,-0.2 13.125,0.2 | seg 14,-0.2 14,0.2 | name 14,-0.85 6 | dot 0,0 | name 0,0.9 −10 | dot 5.25,0 | name 5.25,0.9 −4 | dot 7.875,0 | name 7.875,0.9 −1 | dot 9.625,0 | name 9.625,0.9 1 | dot 14,0 | name 14,0.9 6]]",
         "c": "The five numbers on a number line."
        },
        {
         "k": "Each number is to the right of the one before it."
        }
       ],
       "ans": "$-10, -4, -1, 1, 6$"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "Which is greater, $-10$ or $-4$?",
       "sol": [
        {
         "p": "Compare positions."
        },
        {
         "w": "$-4$",
         "r": "It is to the right of $-10$.",
         "m": "A1",
         "rules": [
          [
           "Order on a number line",
           "the number further to the right is the greater one",
           "$-4$ is further right"
          ]
         ],
         "y": "Moving right always adds, so every step right gives a bigger value."
        },
        {
         "k": "Minus four degrees is warmer than minus ten."
        }
       ],
       "ans": "$-4$"
      }
     ],
     "marks": 3
    },
    {
     "id": "d6-p1-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "City temperatures",
     "stem": "Temperatures in degrees are shown.\n\n| Oslo ¦ Lima ¦ Cairo ¦ Moscow ¦ Toronto |\n| $-6$ ¦ $18$ ¦ $14$ ¦ $-11$ ¦ $-3$ |",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "List the cities from warmest to coldest.",
       "sol": [
        {
         "p": "Order the values from greatest to least."
        },
        {
         "w": "$18, 14, -3, -6, -11$",
         "r": "Positives first, then negatives nearest zero.",
         "m": "M1"
        },
        {
         "w": "Lima, Cairo, Toronto, Oslo, Moscow",
         "r": "Match names to values.",
         "m": "A1",
         "rules": [
          [
           "Order on a number line",
           "the number further to the right is the greater one",
           "warmest is furthest right"
          ]
         ],
         "y": "Moving right always adds, so every step right gives a bigger value."
        },
        {
         "k": "The coldest city has the value furthest from zero on the left."
        }
       ],
       "ans": "Lima, Cairo, Toronto, Oslo, Moscow"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "How much warmer is Oslo than Moscow?",
       "sol": [
        {
         "p": "Count the steps between them on a number line."
        },
        {
         "f": "[[geo auto 340 120 | arr 0,0 12.6,0 | arr 0,0 -.6,0 | seg 0,-0.15 0,0.15 | name 0,-0.65 −11 | seg 1.091,-0.15 1.091,0.15 | name 1.091,-0.65 −10 | seg 2.182,-0.15 2.182,0.15 | name 2.182,-0.65 −9 | seg 3.273,-0.15 3.273,0.15 | name 3.273,-0.65 −8 | seg 4.364,-0.15 4.364,0.15 | name 4.364,-0.65 −7 | seg 5.455,-0.15 5.455,0.15 | name 5.455,-0.65 −6 | seg 6.545,-0.15 6.545,0.15 | name 6.545,-0.65 −5 | seg 7.636,-0.15 7.636,0.15 | name 7.636,-0.65 −4 | seg 8.727,-0.15 8.727,0.15 | name 8.727,-0.65 −3 | seg 9.818,-0.15 9.818,0.15 | name 9.818,-0.65 −2 | seg 10.909,-0.15 10.909,0.15 | name 10.909,-0.65 −1 | seg 12,-0.15 12,0.15 | name 12,-0.65 0 | arr 0,0.75 5.455,0.75 | name 2.727,1.25 ? | dot 0,0 | dot 5.455,0]]",
         "c": "Count the steps from Moscow at $-11$ up to Oslo at $-6$."
        },
        {
         "w": "From $-11$ up to $-6$ is $5$ steps",
         "r": "Count the gap.",
         "m": "M1"
        },
        {
         "w": "$5$ degrees",
         "r": "State the difference.",
         "m": "A1",
         "rules": [
          [
           "Distance on a number line",
           "$|x - c|$ is the distance from $x$ to $c$",
           "between $-11$ and $-6$"
          ]
         ],
         "y": "Subtracting gives the gap between the two points, and the bars drop its direction."
        },
        {
         "k": "Eleven below is five further than six below."
        }
       ],
       "ans": "$5$ degrees"
      }
     ],
     "marks": 4
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 2,
   "title": "Rational numbers on a number line",
   "skills": "Fractions and decimals on a number line",
   "topic": "Integers and the coordinate plane",
   "uses": [
    1
   ],
   "goal": "Fractions and decimals have places between the integers.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "d6-p2-m1",
     "type": "mcq",
     "kind": "Read the point",
     "stem": "What number is at point $P$?\n\n[[geo auto | arr 0,0 14.6,0 | arr 0,0 -0.6,0 | seg 0,-0.2 0,0.2 | name 0,-0.85 −4 | seg 2,-0.2 2,0.2 | name 2,-0.85 −3 | seg 4,-0.2 4,0.2 | name 4,-0.85 −2 | seg 6,-0.2 6,0.2 | name 6,-0.85 −1 | seg 8,-0.2 8,0.2 | name 8,-0.85 0 | seg 10,-0.2 10,0.2 | name 10,-0.85 1 | seg 12,-0.2 12,0.2 | name 12,-0.85 2 | seg 14,-0.2 14,0.2 | name 14,-0.85 3 | dot 5,0 | name 5,0.9 P]]",
     "opts": [
      {
       "t": "$-1.5$",
       "fb": "Halfway between $-2$ and $-1$.",
       "ok": true
      },
      {
       "t": "$1.5$",
       "fb": "$P$ is left of zero.",
       "ok": false,
       "y": "Lost the sign."
      },
      {
       "t": "$-2.5$",
       "fb": "Count from zero towards the left.",
       "ok": false,
       "y": "Counted one extra step."
      },
      {
       "t": "$-0.5$",
       "fb": "It lies beyond $-1$.",
       "ok": false,
       "y": "Stopped too early."
      }
     ],
     "sol": [
      {
       "p": "See which two integers the point sits between."
      },
      {
       "w": "Halfway from $-2$ to $-1$",
       "r": "Read the position.",
       "rules": [
        [
         "Order on a number line",
         "the number further to the right is the greater one",
         "$-2 < -1.5 < -1$"
        ]
       ],
       "y": "Moving right always adds, so every step right gives a bigger value."
      },
      {
       "k": "Its distance from zero is one and a half."
      }
     ],
     "marks": 1
    },
    {
     "id": "d6-p2-m2",
     "type": "mcq",
     "kind": "Compare fractions",
     "stem": "Which is true?",
     "opts": [
      {
       "t": "$-\\dfrac23 < -\\dfrac34$",
       "fb": "With negatives, the order flips.",
       "ok": false,
       "y": "Compared the sizes as positives."
      },
      {
       "t": "$-\\dfrac34 > 0$",
       "fb": "A negative number is below zero.",
       "ok": false,
       "y": "Ignored the sign."
      },
      {
       "t": "$-\\dfrac23 > -\\dfrac34$",
       "fb": "$-\\dfrac23$ is nearer zero.",
       "ok": true
      },
      {
       "t": "$-\\dfrac23 = -\\dfrac34$",
       "fb": "They are different amounts.",
       "ok": false,
       "y": "Matched them."
      }
     ],
     "sol": [
      {
       "p": "Compare the sizes, then remember that negatives reverse."
      },
      {
       "f": "[[geo auto 340 120 | arr 0,0 12.6,0 | arr 0,0 -.6,0 | seg 0,-0.15 0,0.15 | name 0,-0.65 −1 | seg 1,-0.15 1,0.15 | seg 2,-0.15 2,0.15 | seg 3,-0.15 3,0.15 | seg 4,-0.15 4,0.15 | seg 5,-0.15 5,0.15 | seg 6,-0.15 6,0.15 | seg 7,-0.15 7,0.15 | seg 8,-0.15 8,0.15 | seg 9,-0.15 9,0.15 | seg 10,-0.15 10,0.15 | seg 11,-0.15 11,0.15 | seg 12,-0.15 12,0.15 | name 12,-0.65 0 | dot 4,0 | name 4,0.7 −2/3 | dot 3,0 | name 3,1.4 −3/4]]",
       "c": "Mark twelfths. The number farther right is greater."
      },
      {
       "w": "$\\dfrac23 = \\dfrac8{12}$ and $\\dfrac34 = \\dfrac9{12}$, so $-\\dfrac8{12}$ is greater",
       "r": "Write both in twelfths.",
       "rules": [
        [
         "Order on a number line",
         "the number further to the right is the greater one",
         "nearer zero is greater for negatives"
        ]
       ],
       "y": "Moving right always adds, so every step right gives a bigger value."
      },
      {
       "k": "Minus eight twelfths is one twelfth to the right."
      }
     ],
     "marks": 1
    },
    {
     "id": "d6-p2-m3",
     "type": "mcq",
     "kind": "Opposite of a mixed number",
     "stem": "What is the opposite of $-2\\dfrac15$?",
     "opts": [
      {
       "t": "$2\\dfrac15$",
       "fb": "Same distance, other side.",
       "ok": true
      },
      {
       "t": "$\\dfrac5{11}$",
       "fb": "That is a reciprocal.",
       "ok": false,
       "y": "Flipped it."
      },
      {
       "t": "$2\\dfrac51$",
       "fb": "Only the sign changes.",
       "ok": false,
       "y": "Flipped the fraction."
      },
      {
       "t": "$-2\\dfrac15$",
       "fb": "That is the same number.",
       "ok": false,
       "y": "Left the sign."
      }
     ],
     "sol": [
      {
       "p": "Change only the sign."
      },
      {
       "w": "$2\\dfrac15$",
       "r": "Keep the size.",
       "rules": [
        [
         "Opposite numbers",
         "the opposite of $a$ is $-a$, the same distance from $0$ on the other side",
         "$x$ and $-x$"
        ]
       ],
       "y": "Flipping across zero keeps the distance and changes the direction."
      },
      {
       "k": "Both are $2.2$ from zero."
      }
     ],
     "marks": 1
    },
    {
     "id": "d6-p2-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Compare and reflect",
     "stem": "Answer each question.",
     "parts": [
      {
       "label": "a",
       "marks": 1,
       "text": "Which is less, $-3.2$ or $-3.15$?",
       "sol": [
        {
         "p": "The one further left is less."
        },
        {
         "f": "[[geo auto 340 120 | arr 0,0 12.6,0 | arr 0,0 -.6,0 | seg 0,-0.15 0,0.15 | name 0,-0.65 −3.3 | seg 2,-0.15 2,0.15 | seg 4,-0.15 4,0.15 | name 4,-0.65 −3.2 | seg 6,-0.15 6,0.15 | seg 8,-0.15 8,0.15 | name 8,-0.65 −3.1 | seg 10,-0.15 10,0.15 | seg 12,-0.15 12,0.15 | name 12,-0.65 −3.0 | dot 4,0 | name 4,0.7 −3.2 | dot 6,0 | name 6,0.7 −3.15]]",
         "c": "The number farther left is less."
        },
        {
         "w": "$-3.2$",
         "r": "It is $0.05$ further from zero on the left.",
         "m": "A1",
         "rules": [
          [
           "Order on a number line",
           "the number further to the right is the greater one",
           "further left is less"
          ]
         ],
         "y": "Moving right always adds, so every step right gives a bigger value."
        },
        {
         "k": "Compare $3.20$ with $3.15$ and reverse."
        }
       ],
       "ans": "$-3.2$"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "Write the opposite of $\\dfrac49$.",
       "sol": [
        {
         "p": "Change the sign."
        },
        {
         "w": "$-\\dfrac49$",
         "r": "Same size on the other side.",
         "m": "A1",
         "rules": [
          [
           "Opposite numbers",
           "the opposite of $a$ is $-a$, the same distance from $0$ on the other side",
           "$\\dfrac49$ and $-\\dfrac49$"
          ]
         ],
         "y": "Flipping across zero keeps the distance and changes the direction."
        },
        {
         "k": "Each sits four ninths of a step from zero."
        }
       ],
       "ans": "$-\\dfrac49$"
      }
     ],
     "marks": 2
    },
    {
     "id": "d6-p2-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Ordering numbers",
     "stem": "Order $-1.2$, $-\\dfrac54$, $-1$ and $\\dfrac12$.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "List them from least to greatest.",
       "sol": [
        {
         "p": "Write each as a decimal."
        },
        {
         "w": "$-\\dfrac54 = -1.25$",
         "r": "Convert the fraction.",
         "m": "M1"
        },
        {
         "f": "[[geo auto 340 120 | arr 0,0 12.6,0 | arr 0,0 -.6,0 | seg 0,-0.15 0,0.15 | name 0,-0.65 −1.5 | seg 1.5,-0.15 1.5,0.15 | seg 3,-0.15 3,0.15 | name 3,-0.65 −1 | seg 4.5,-0.15 4.5,0.15 | seg 6,-0.15 6,0.15 | name 6,-0.65 −0.5 | seg 7.5,-0.15 7.5,0.15 | seg 9,-0.15 9,0.15 | name 9,-0.65 0 | seg 10.5,-0.15 10.5,0.15 | seg 12,-0.15 12,0.15 | name 12,-0.65 0.5 | dot 1.5,0 | name 1.5,0.7 −5/4 | dot 1.8,0 | name 1.8,1.4 −1.2 | dot 3,0 | name 3,0.7 −1 | dot 12,0 | name 12,0.7 1/2]]",
         "c": "Mark each number. Then read from left to right."
        },
        {
         "w": "$-1.25 < -1.2 < -1 < 0.5$",
         "r": "Compare on a number line.",
         "m": "M1"
        },
        {
         "w": "$-\\dfrac54, -1.2, -1, \\dfrac12$",
         "r": "Answer with the original forms.",
         "m": "A1",
         "rules": [
          [
           "Order on a number line",
           "the number further to the right is the greater one",
           "decimals side by side"
          ]
         ],
         "y": "Moving right always adds, so every step right gives a bigger value."
        },
        {
         "k": "Five quarters below zero is the furthest left."
        }
       ],
       "ans": "$-\\dfrac54, -1.2, -1, \\dfrac12$"
      }
     ],
     "marks": 3
    },
    {
     "id": "d6-p2-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Water level",
     "stem": "A water level changes by $-0.8$ m on Monday, $\\dfrac25$ m on Tuesday and $-\\dfrac7{10}$ m on Wednesday.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Order the changes from least to greatest.",
       "sol": [
        {
         "p": "Write the fractions as decimals."
        },
        {
         "w": "$\\dfrac25 = 0.4$ and $-\\dfrac7{10} = -0.7$",
         "r": "Convert both.",
         "m": "M1"
        },
        {
         "w": "$-0.8, -\\dfrac7{10}, \\dfrac25$",
         "r": "Order them.",
         "m": "A1",
         "rules": [
          [
           "Order on a number line",
           "the number further to the right is the greater one",
           "the fall of $0.8$ is furthest left"
          ]
         ],
         "y": "Moving right always adds, so every step right gives a bigger value."
        },
        {
         "k": "Both falls come before the rise."
        }
       ],
       "ans": "$-0.8, -\\dfrac7{10}, \\dfrac25$"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "On which day did the level fall the most?",
       "sol": [
        {
         "p": "Pick the most negative change."
        },
        {
         "w": "Monday",
         "r": "Its change is the furthest below zero.",
         "m": "A1",
         "rules": [
          [
           "Absolute value",
           "$|a|$ is the distance of $a$ from $0$ on a number line",
           "the size of each fall"
          ]
         ],
         "y": "A distance is never negative, so $-6$ and $6$ both give $6$."
        },
        {
         "k": "Eight tenths is more than seven tenths."
        }
       ],
       "ans": "Monday"
      }
     ],
     "marks": 3
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 3,
   "title": "Absolute value",
   "skills": "Absolute value",
   "topic": "Integers and the coordinate plane",
   "uses": [
    2
   ],
   "goal": "Absolute value is the distance from zero.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "d6-p3-m1",
     "type": "mcq",
     "kind": "Value",
     "stem": "What is $|-13|$?",
     "opts": [
      {
       "t": "$-13$",
       "fb": "A distance is never negative.",
       "ok": false,
       "y": "Kept the sign."
      },
      {
       "t": "$13$",
       "fb": "The distance from zero is thirteen.",
       "ok": true
      },
      {
       "t": "$\\dfrac1{13}$",
       "fb": "The bars do not flip a number.",
       "ok": false,
       "y": "Used a reciprocal."
      },
      {
       "t": "$0$",
       "fb": "That is zero's distance.",
       "ok": false,
       "y": "Misread the bars."
      }
     ],
     "sol": [
      {
       "p": "Find how far $-13$ is from zero."
      },
      {
       "f": "[[geo auto 340 120 | arr 0,0 12.6,0 | arr 0,0 -.6,0 | seg 0,-0.15 0,0.15 | name 0,-0.65 −14 | seg 0.75,-0.15 0.75,0.15 | seg 1.5,-0.15 1.5,0.15 | name 1.5,-0.65 −12 | seg 2.25,-0.15 2.25,0.15 | seg 3,-0.15 3,0.15 | name 3,-0.65 −10 | seg 3.75,-0.15 3.75,0.15 | seg 4.5,-0.15 4.5,0.15 | name 4.5,-0.65 −8 | seg 5.25,-0.15 5.25,0.15 | seg 6,-0.15 6,0.15 | name 6,-0.65 −6 | seg 6.75,-0.15 6.75,0.15 | seg 7.5,-0.15 7.5,0.15 | name 7.5,-0.65 −4 | seg 8.25,-0.15 8.25,0.15 | seg 9,-0.15 9,0.15 | name 9,-0.65 −2 | seg 9.75,-0.15 9.75,0.15 | seg 10.5,-0.15 10.5,0.15 | name 10.5,-0.65 0 | seg 11.25,-0.15 11.25,0.15 | seg 12,-0.15 12,0.15 | name 12,-0.65 2 | arr 0.75,0.75 10.5,0.75 | name 5.625,1.25 13 | dot 0.75,0]]",
       "c": "Absolute value is the distance from zero."
      },
      {
       "w": "$|-13| = 13$",
       "r": "Count the steps from zero.",
       "rules": [
        [
         "Absolute value",
         "$|a|$ is the distance of $a$ from $0$ on a number line",
         "$|-13|$"
        ]
       ],
       "y": "A distance is never negative, so $-6$ and $6$ both give $6$."
      },
      {
       "k": "Thirteen itself has the same distance."
      }
     ],
     "marks": 1
    },
    {
     "id": "d6-p3-m2",
     "type": "mcq",
     "kind": "Greatest distance",
     "stem": "Which has the greatest absolute value?",
     "opts": [
      {
       "t": "$-9$",
       "fb": "Nine is nearer zero.",
       "ok": false,
       "y": "Compared signs."
      },
      {
       "t": "$12$",
       "fb": "Twelve is nearer zero.",
       "ok": false,
       "y": "Compared signs."
      },
      {
       "t": "$-15$",
       "fb": "It is fifteen from zero.",
       "ok": true
      },
      {
       "t": "$14$",
       "fb": "Its distance is fourteen.",
       "ok": false,
       "y": "Picked the largest positive."
      }
     ],
     "sol": [
      {
       "p": "Compare the sizes without the signs."
      },
      {
       "w": "$15 > 14 > 12 > 9$",
       "r": "Look at each distance.",
       "rules": [
        [
         "Absolute value",
         "$|a|$ is the distance of $a$ from $0$ on a number line",
         "distances from zero"
        ]
       ],
       "y": "A distance is never negative, so $-6$ and $6$ both give $6$."
      },
      {
       "k": "On a number line $-15$ reaches furthest out."
      }
     ],
     "marks": 1
    },
    {
     "id": "d6-p3-m3",
     "type": "mcq",
     "kind": "Two values",
     "stem": "Which numbers satisfy $|x| = 6$?",
     "opts": [
      {
       "t": "$-6$ only",
       "fb": "There is one on each side.",
       "ok": false,
       "y": "Forgot the positive."
      },
      {
       "t": "$6$ only",
       "fb": "There is one on each side.",
       "ok": false,
       "y": "Forgot the negative."
      },
      {
       "t": "$0$ and $6$",
       "fb": "Zero is no distance from zero.",
       "ok": false,
       "y": "Added zero."
      },
      {
       "t": "$6$ and $-6$",
       "fb": "Both are six from zero.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Find all points six from zero."
      },
      {
       "f": "[[geo auto | arr 0,0 14.6,0 | arr 0,0 -0.6,0 | seg 0,-0.2 0,0.2 | name 0,-0.85 −7 | seg 1,-0.2 1,0.2 | name 1,-0.85 −6 | seg 2,-0.2 2,0.2 | name 2,-0.85 −5 | seg 3,-0.2 3,0.2 | name 3,-0.85 −4 | seg 4,-0.2 4,0.2 | name 4,-0.85 −3 | seg 5,-0.2 5,0.2 | name 5,-0.85 −2 | seg 6,-0.2 6,0.2 | name 6,-0.85 −1 | seg 7,-0.2 7,0.2 | name 7,-0.85 0 | seg 8,-0.2 8,0.2 | name 8,-0.85 1 | seg 9,-0.2 9,0.2 | name 9,-0.85 2 | seg 10,-0.2 10,0.2 | name 10,-0.85 3 | seg 11,-0.2 11,0.2 | name 11,-0.85 4 | seg 12,-0.2 12,0.2 | name 12,-0.85 5 | seg 13,-0.2 13,0.2 | name 13,-0.85 6 | seg 14,-0.2 14,0.2 | name 14,-0.85 7 | dot 1,0 | name 1,0.9 −6 | dot 13,0 | name 13,0.9 6]]",
       "c": "The two points are the same distance out."
      },
      {
       "w": "$x = 6$ or $x = -6$",
       "r": "One on each side.",
       "rules": [
        [
         "Absolute value",
         "$|a|$ is the distance of $a$ from $0$ on a number line",
         "two points"
        ]
       ],
       "y": "A distance is never negative, so $-6$ and $6$ both give $6$."
      },
      {
       "k": "Both give a distance of six."
      }
     ],
     "marks": 1
    },
    {
     "id": "d6-p3-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Finding values",
     "stem": "Find each value.",
     "parts": [
      {
       "label": "a",
       "marks": 1,
       "text": "$|-4.5|$",
       "sol": [
        {
         "p": "Take the distance from zero."
        },
        {
         "w": "$4.5$",
         "r": "The sign is dropped.",
         "m": "A1",
         "rules": [
          [
           "Absolute value",
           "$|a|$ is the distance of $a$ from $0$ on a number line",
           "$|-4.5|$"
          ]
         ],
         "y": "A distance is never negative, so $-6$ and $6$ both give $6$."
        },
        {
         "k": "It sits halfway between $4$ and $5$."
        }
       ],
       "ans": "$4.5$"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "$\\left|\\dfrac78\\right|$",
       "sol": [
        {
         "p": "A positive number is its own distance."
        },
        {
         "w": "$\\dfrac78$",
         "r": "Already positive.",
         "m": "A1",
         "rules": [
          [
           "Absolute value",
           "$|a|$ is the distance of $a$ from $0$ on a number line",
           "a positive number"
          ]
         ],
         "y": "A distance is never negative, so $-6$ and $6$ both give $6$."
        },
        {
         "k": "Its distance to zero is seven eighths."
        }
       ],
       "ans": "$\\dfrac78$"
      }
     ],
     "marks": 2
    },
    {
     "id": "d6-p3-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Balances",
     "stem": "Three account balances are $-25$, $-40$ and $15$ dollars.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Which account owes the most money?",
       "sol": [
        {
         "p": "A debt is a negative balance; compare the sizes."
        },
        {
         "f": "[[geo auto 340 120 | arr 0,0 12.6,0 | arr 0,0 -.6,0 | seg 0,-0.15 0,0.15 | seg 0.923,-0.15 0.923,0.15 | seg 1.846,-0.15 1.846,0.15 | seg 2.769,-0.15 2.769,0.15 | seg 3.692,-0.15 3.692,0.15 | seg 4.615,-0.15 4.615,0.15 | seg 5.538,-0.15 5.538,0.15 | seg 6.462,-0.15 6.462,0.15 | seg 7.385,-0.15 7.385,0.15 | seg 8.308,-0.15 8.308,0.15 | name 8.308,-0.65 0 | seg 9.231,-0.15 9.231,0.15 | seg 10.154,-0.15 10.154,0.15 | seg 11.077,-0.15 11.077,0.15 | seg 12,-0.15 12,0.15 | dot 0.923,0 | name 0.923,0.7 −40 | dot 3.692,0 | name 3.692,0.7 −25 | dot 11.077,0 | name 11.077,0.7 15]]",
         "c": "The debt farthest from zero is the largest."
        },
        {
         "w": "$|-25| = 25$ and $|-40| = 40$",
         "r": "Sizes of the debts.",
         "m": "M1"
        },
        {
         "w": "The $-40$ account",
         "r": "The bigger debt.",
         "m": "A1",
         "rules": [
          [
           "Absolute value",
           "$|a|$ is the distance of $a$ from $0$ on a number line",
           "sizes of the debts"
          ]
         ],
         "y": "A distance is never negative, so $-6$ and $6$ both give $6$."
        },
        {
         "k": "The third account has money in it."
        }
       ],
       "ans": "the $-40$ account"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "Which balances are debts of more than $30$ dollars?",
       "sol": [
        {
         "p": "Look for debts with size over thirty."
        },
        {
         "w": "Only $-40$",
         "r": "Its size is above $30$.",
         "m": "A1",
         "rules": [
          [
           "Absolute value",
           "$|a|$ is the distance of $a$ from $0$ on a number line",
           "size above $30$"
          ]
         ],
         "y": "A distance is never negative, so $-6$ and $6$ both give $6$."
        },
        {
         "k": "Twenty five is below thirty."
        }
       ],
       "ans": "$-40$"
      }
     ],
     "marks": 3
    },
    {
     "id": "d6-p3-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Sea level",
     "stem": "A submarine is at $-75$ m and a bird is $60$ m above sea level.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Which is farther from sea level?",
       "sol": [
        {
         "p": "Compare absolute values."
        },
        {
         "f": "[[geo auto 170 220 | seg -4,0 4,0 | tag 4,0 e 0 | dot 1,6 | tag 1,6 e bird 60 m | dot -1,-7.5 | tag -1,-7.5 e submarine −75 m | arr 1,0 1,5.7 | arr -1,0 -1,-7.2 | name -3,0.8 sea level]]",
         "c": "Compare the two distances from sea level."
        },
        {
         "w": "$|-75| = 75$ and $|60| = 60$",
         "r": "Distances from zero.",
         "m": "M1"
        },
        {
         "w": "The submarine",
         "r": "$75$ is more than $60$.",
         "m": "A1",
         "rules": [
          [
           "Absolute value",
           "$|a|$ is the distance of $a$ from $0$ on a number line",
           "heights as distances"
          ]
         ],
         "y": "A distance is never negative, so $-6$ and $6$ both give $6$."
        },
        {
         "k": "The sign tells above or below, not distance."
        }
       ],
       "ans": "the submarine"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Give an elevation below sea level that is as far away as the bird.",
       "sol": [
        {
         "p": "Use the opposite of the bird's height."
        },
        {
         "w": "$-60$",
         "r": "Opposite of $60$.",
         "m": "A1"
        },
        {
         "w": "The two are both $60$ m from zero",
         "r": "Check the distance.",
         "m": "R1",
         "rules": [
          [
           "Opposite numbers",
           "the opposite of $a$ is $-a$, the same distance from $0$ on the other side",
           "$60$ and $-60$"
          ]
         ],
         "y": "Flipping across zero keeps the distance and changes the direction."
        },
        {
         "k": "Sixty below matches sixty above."
        }
       ],
       "ans": "$-60$ m"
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
   "title": "The coordinate plane",
   "skills": "Four quadrants",
   "topic": "Integers and the coordinate plane",
   "uses": [
    3
   ],
   "goal": "The signs of the coordinates say where a point is.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "d6-p4-m1",
     "type": "mcq",
     "kind": "Quadrant",
     "stem": "In which quadrant is $(-3, 5)$?",
     "opts": [
      {
       "t": "II",
       "fb": "Left and up.",
       "ok": true
      },
      {
       "t": "I",
       "fb": "The $x$-value is negative.",
       "ok": false,
       "y": "Ignored the sign of $x$."
      },
      {
       "t": "IV",
       "fb": "That is right and down.",
       "ok": false,
       "y": "Swapped the signs."
      },
      {
       "t": "III",
       "fb": "The $y$-value is positive.",
       "ok": false,
       "y": "Gave both signs as negative."
      }
     ],
     "sol": [
      {
       "p": "Read the two signs."
      },
      {
       "f": "[[plot -6 6 -6 6 | grid | pt -3,5 n (−3, 5)]]",
       "c": "The point $(-3, 5)$ is left of the $y$-axis and above the $x$-axis."
      },
      {
       "w": "$(-,+)$ is quadrant II",
       "r": "Match the signs.",
       "rules": [
        [
         "Quadrants",
         "I $(+,+)$, II $(-,+)$, III $(-,-)$, IV $(+,-)$",
         "$(-,+)$"
        ]
       ],
       "y": "The signs of the two coordinates say which side of each axis the point is on."
      },
      {
       "k": "Three left and five up from the origin."
      }
     ],
     "marks": 1
    },
    {
     "id": "d6-p4-m2",
     "type": "mcq",
     "kind": "Read coordinates",
     "stem": "What are the coordinates of point $A$?\n\n[[plot -6 6 -6 6 | grid | pt 2,-4 s A]]",
     "opts": [
      {
       "t": "$(2, 4)$",
       "fb": "The point is below the axis.",
       "ok": false,
       "y": "Lost the sign."
      },
      {
       "t": "$(-4, 2)$",
       "fb": "The $x$-value comes first.",
       "ok": false,
       "y": "Swapped the order."
      },
      {
       "t": "$(2, -4)$",
       "fb": "Right two, down four.",
       "ok": true
      },
      {
       "t": "$(-2, -4)$",
       "fb": "The point is to the right.",
       "ok": false,
       "y": "Changed the sign of $x$."
      }
     ],
     "sol": [
      {
       "p": "Read across first, then up or down."
      },
      {
       "w": "Across $2$, down $4$",
       "r": "Follow the grid lines.",
       "rules": [
        [
         "Quadrants",
         "I $(+,+)$, II $(-,+)$, III $(-,-)$, IV $(+,-)$",
         "$(+,-)$"
        ]
       ],
       "y": "The signs of the two coordinates say which side of each axis the point is on."
      },
      {
       "k": "The point lies in the lower right quarter."
      }
     ],
     "marks": 1
    },
    {
     "id": "d6-p4-m3",
     "type": "mcq",
     "kind": "On an axis",
     "stem": "Which point is on the $y$-axis?",
     "opts": [
      {
       "t": "$(1, -6)$",
       "fb": "Its $x$-value is not zero.",
       "ok": false,
       "y": "Looked at $y$ only."
      },
      {
       "t": "$(-6, 0)$",
       "fb": "That is on the $x$-axis.",
       "ok": false,
       "y": "Swapped the axes."
      },
      {
       "t": "$(6, 6)$",
       "fb": "Neither value is zero.",
       "ok": false,
       "y": "Picked a diagonal point."
      },
      {
       "t": "$(0, -6)$",
       "fb": "Its $x$-value is zero.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Points on the $y$-axis have no sideways move."
      },
      {
       "f": "[[plot -7 7 -7 7 | grid | pt 0,-6 e (0, −6)]]",
       "c": "A point on the $y$-axis has not moved left or right."
      },
      {
       "w": "$x = 0$ gives $(0, -6)$",
       "r": "Look for a zero first coordinate.",
       "rules": [
        [
         "Quadrants",
         "I $(+,+)$, II $(-,+)$, III $(-,-)$, IV $(+,-)$",
         "on an axis"
        ]
       ],
       "y": "The signs of the two coordinates say which side of each axis the point is on."
      },
      {
       "k": "Six down, none across."
      }
     ],
     "marks": 1
    },
    {
     "id": "d6-p4-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Two points",
     "stem": "Points $B$ and $C$ are shown.\n\n[[plot -6 6 -6 6 | grid | pt -4,1 n B | pt 3,-2 s C]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Write the coordinates of $B$ and $C$.",
       "sol": [
        {
         "p": "Read across then up or down for each."
        },
        {
         "w": "$B(-4, 1)$",
         "r": "Left four, up one.",
         "m": "A1"
        },
        {
         "w": "$C(3, -2)$",
         "r": "Right three, down two.",
         "m": "A1",
         "rules": [
          [
           "Quadrants",
           "I $(+,+)$, II $(-,+)$, III $(-,-)$, IV $(+,-)$",
           "read $x$ first"
          ]
         ],
         "y": "The signs of the two coordinates say which side of each axis the point is on."
        },
        {
         "k": "Each pair matches its position on the grid."
        }
       ],
       "ans": "$B(-4,1)$, $C(3,-2)$"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "In which quadrant is each point?",
       "sol": [
        {
         "p": "Use the signs."
        },
        {
         "w": "$B$ is in II and $C$ is in IV",
         "r": "Signs $(-,+)$ and $(+,-)$.",
         "m": "A1",
         "rules": [
          [
           "Quadrants",
           "I $(+,+)$, II $(-,+)$, III $(-,-)$, IV $(+,-)$",
           "two quadrants"
          ]
         ],
         "y": "The signs of the two coordinates say which side of each axis the point is on."
        },
        {
         "k": "One is up and left, the other down and right."
        }
       ],
       "ans": "II and IV"
      }
     ],
     "marks": 3
    },
    {
     "id": "d6-p4-f2",
     "type": "frq",
     "level": "On-level",
     "title": "A map",
     "stem": "The school is at $(0, 0)$. The library is $4$ blocks east and $2$ blocks south.",
     "hint": "sketch",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "What are the library's coordinates?",
       "sol": [
        {
         "p": "East is positive $x$ and south is negative $y$."
        },
        {
         "f": "[[plot -6 6 -6 6 | grid | arr 0,0 4,0 | arr 4,0 4,-2 | pt 0,0 nw school | pt 4,-2 se library]]",
         "c": "Four blocks right for east, then two down for south."
        },
        {
         "w": "$x = 4$ and $y = -2$",
         "r": "East is positive, south is negative.",
         "m": "M1"
        },
        {
         "w": "$(4, -2)$",
         "r": "State the point.",
         "m": "A1",
         "rules": [
          [
           "Quadrants",
           "I $(+,+)$, II $(-,+)$, III $(-,-)$, IV $(+,-)$",
           "IV"
          ]
         ],
         "y": "The signs of the two coordinates say which side of each axis the point is on."
        },
        {
         "k": "Right of the school and below it."
        }
       ],
       "ans": "$(4, -2)$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "The gym is $3$ blocks west of the library. Where is it?",
       "sol": [
        {
         "p": "West changes only the $x$-value."
        },
        {
         "f": "[[plot -6 6 -6 6 | grid | arr 4,-2 1,-2 | pt 0,0 nw school | pt 4,-2 se library | pt 1,-2 s gym]]",
         "c": "West is to the left, along the same row."
        },
        {
         "w": "$x = 4 - 3 = 1$",
         "r": "Move three to the left.",
         "m": "M1"
        },
        {
         "w": "$(1, -2)$",
         "r": "The $y$-value stays.",
         "m": "A1",
         "rules": [
          [
           "Distance on a number line",
           "$|x - c|$ is the distance from $x$ to $c$",
           "three units left"
          ]
         ],
         "y": "Subtracting gives the gap between the two points, and the bars drop its direction."
        },
        {
         "k": "It stays two blocks south, so only the first value changed."
        }
       ],
       "ans": "$(1, -2)$"
      }
     ],
     "marks": 4
    },
    {
     "id": "d6-p4-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "A rectangle",
     "stem": "Three corners of a rectangle are $P(-2, 3)$, $Q(3, 3)$ and $R(3, -1)$.",
     "hint": "sketch",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the fourth corner.",
       "sol": [
        {
         "p": "Let $S$ be the missing corner, with the $x$-value of $P$ and the $y$-value of $R$."
        },
        {
         "f": "[[plot -6 6 -6 6 | grid | seg -2,3 3,3 cc | seg 3,3 3,-1 cc | guide 3,-1 -2,-1 | guide -2,-1 -2,3 | open -2,-1 | tag -2,3 nw P | tag 3,3 ne Q | tag 3,-1 se R | tag -2,-1 sw S]]",
         "c": "$S$ is straight below $P$ and straight across from $R$."
        },
        {
         "w": "$x = -2$ and $y = -1$",
         "r": "Line up with the other corners.",
         "m": "M1"
        },
        {
         "w": "$S(-2, -1)$",
         "r": "State the point.",
         "m": "A1",
         "rules": [
          [
           "Quadrants",
           "I $(+,+)$, II $(-,+)$, III $(-,-)$, IV $(+,-)$",
           "$(-,-)$"
          ]
         ],
         "y": "The signs of the two coordinates say which side of each axis the point is on."
        },
        {
         "k": "The sides are level or upright, as a rectangle needs."
        }
       ],
       "ans": "$(-2, -1)$"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "In which quadrant is $S$?",
       "sol": [
        {
         "p": "Both coordinates of the new corner tell us."
        },
        {
         "w": "III",
         "r": "Both values are negative.",
         "m": "A1",
         "rules": [
          [
           "Quadrants",
           "I $(+,+)$, II $(-,+)$, III $(-,-)$, IV $(+,-)$",
           "both negative"
          ]
         ],
         "y": "The signs of the two coordinates say which side of each axis the point is on."
        },
        {
         "k": "Left of the origin and below it."
        }
       ],
       "ans": "III"
      }
     ],
     "marks": 3
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 5,
   "title": "Reflections and distance",
   "skills": "Reflecting points and distance between points",
   "topic": "Integers and the coordinate plane",
   "uses": [
    4
   ],
   "goal": "Reflect across an axis by changing one sign.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "d6-p5-m1",
     "type": "mcq",
     "kind": "Across the x-axis",
     "stem": "Reflect $(2, -7)$ in the $x$-axis. What is the image?",
     "opts": [
      {
       "t": "$(-7, 2)$",
       "fb": "The values do not swap.",
       "ok": false,
       "y": "Swapped."
      },
      {
       "t": "$(-2, -7)$",
       "fb": "That is a reflection in the $y$-axis.",
       "ok": false,
       "y": "Changed $x$."
      },
      {
       "t": "$(-2, 7)$",
       "fb": "Change one coordinate only.",
       "ok": false,
       "y": "Changed both."
      },
      {
       "t": "$(2, 7)$",
       "fb": "The $y$ sign changes.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Keep $x$ and flip the sign of $y$."
      },
      {
       "f": "[[plot -8 8 -8 8 | grid | pt 2,-7 e (2, −7) | pt 2,7 e image | guide 2,-7 2,7]]",
       "c": "The $x$-axis is the mirror. The image is the same distance above it."
      },
      {
       "w": "$(2, -7) \\to (2, 7)$",
       "r": "Across the horizontal axis.",
       "rules": [
        [
         "Reflecting a point",
         "$x$-axis: $(x, y) \\to (x, -y)$, $y$-axis: $(x, y) \\to (-x, y)$",
         "$x$-axis"
        ]
       ],
       "y": "The mirror image is the same distance from the mirror on the other side, so only the distance measured from that axis changes sign."
      },
      {
       "k": "The two points are the same distance above and below."
      }
     ],
     "marks": 1
    },
    {
     "id": "d6-p5-m2",
     "type": "mcq",
     "kind": "Across the y-axis",
     "stem": "Reflect $(-4, 1)$ in the $y$-axis. What is the image?",
     "opts": [
      {
       "t": "$(1, -4)$",
       "fb": "The values do not swap.",
       "ok": false,
       "y": "Swapped."
      },
      {
       "t": "$(4, -1)$",
       "fb": "Change one coordinate only.",
       "ok": false,
       "y": "Changed both."
      },
      {
       "t": "$(-4, -1)$",
       "fb": "That is a reflection in the $x$-axis.",
       "ok": false,
       "y": "Changed $y$."
      },
      {
       "t": "$(4, 1)$",
       "fb": "The $x$ sign changes.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Keep $y$ and flip the sign of $x$."
      },
      {
       "f": "[[plot -8 8 -8 8 | grid | pt -4,1 n (−4, 1) | pt 4,1 n image | guide -4,1 4,1]]",
       "c": "The $y$-axis is the mirror. The image is the same distance to the right."
      },
      {
       "w": "$(-4, 1) \\to (4, 1)$",
       "r": "Across the upright axis.",
       "rules": [
        [
         "Reflecting a point",
         "$x$-axis: $(x, y) \\to (x, -y)$, $y$-axis: $(x, y) \\to (-x, y)$",
         "$y$-axis"
        ]
       ],
       "y": "The mirror image is the same distance from the mirror on the other side, so only the distance measured from that axis changes sign."
      },
      {
       "k": "Both points are four from the axis."
      }
     ],
     "marks": 1
    },
    {
     "id": "d6-p5-m3",
     "type": "mcq",
     "kind": "Distance",
     "stem": "How far apart are $(-2, 5)$ and $(-2, -3)$?",
     "opts": [
      {
       "t": "$2$",
       "fb": "The points are on opposite sides.",
       "ok": false,
       "y": "Subtracted the sizes."
      },
      {
       "t": "$-8$",
       "fb": "A distance is positive.",
       "ok": false,
       "y": "Kept a sign."
      },
      {
       "t": "$8$",
       "fb": "$5 + 3$.",
       "ok": true
      },
      {
       "t": "$4$",
       "fb": "Only the $y$-values differ.",
       "ok": false,
       "y": "Used the $x$-value."
      }
     ],
     "sol": [
      {
       "p": "Count from one to the other along the upright line."
      },
      {
       "f": "[[plot -6 6 -6 6 | grid | poly -2,5 -2,-3 | pt -2,5 n (−2, 5) | pt -2,-3 s (−2, −3)]]",
       "c": "The upright segment between the two points."
      },
      {
       "w": "$5$ units above and $3$ below make $8$",
       "r": "Cross the $x$-axis.",
       "rules": [
        [
         "Distance on a number line",
         "$|x - c|$ is the distance from $x$ to $c$",
         "$|5 - (-3)|$"
        ]
       ],
       "y": "Subtracting gives the gap between the two points, and the bars drop its direction."
      },
      {
       "k": "Five steps down to the axis and three more."
      }
     ],
     "marks": 1
    },
    {
     "id": "d6-p5-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Reflect and measure",
     "stem": "Answer each.",
     "parts": [
      {
       "label": "a",
       "marks": 1,
       "text": "Reflect $(6, 2)$ in the $y$-axis.",
       "sol": [
        {
         "p": "A mirror on the $y$-axis turns $x$ into $-x$."
        },
        {
         "f": "[[plot -8 8 -8 8 | grid | pt 6,2 n (6, 2) | pt -6,2 n image | guide 6,2 -6,2]]",
         "c": "The $y$-axis is the mirror."
        },
        {
         "w": "$(-6, 2)$",
         "r": "Keep $y$.",
         "m": "A1",
         "rules": [
          [
           "Reflecting a point",
           "$x$-axis: $(x, y) \\to (x, -y)$, $y$-axis: $(x, y) \\to (-x, y)$",
           "$y$-axis"
          ]
         ],
         "y": "The mirror image is the same distance from the mirror on the other side, so only the distance measured from that axis changes sign."
        },
        {
         "k": "It is six units on the other side."
        }
       ],
       "ans": "$(-6, 2)$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the distance between $(-5, 4)$ and $(3, 4)$.",
       "sol": [
        {
         "p": "The points are level, so count across."
        },
        {
         "f": "[[plot -7 5 -1 6 | grid | seg -5,4 3,4 cc | tag -2.5,4 n 5 | tag 1.5,4 n 3 | pt -5,4 w | pt 3,4 e]]",
         "c": "The segment crosses the $y$-axis, so add the distances on each side."
        },
        {
         "w": "$5 + 3$",
         "r": "From $-5$ to $0$, then to $3$.",
         "m": "M1"
        },
        {
         "w": "$8$ units",
         "r": "Add the two parts.",
         "m": "A1",
         "rules": [
          [
           "Distance on a number line",
           "$|x - c|$ is the distance from $x$ to $c$",
           "$|3 - (-5)|$"
          ]
         ],
         "y": "Subtracting gives the gap between the two points, and the bars drop its direction."
        },
        {
         "k": "Five to the left of zero and three to the right."
        }
       ],
       "ans": "$8$"
      }
     ],
     "marks": 3
    },
    {
     "id": "d6-p5-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Two reflections",
     "stem": "Point $M$ is at $(-3, -2)$.",
     "hint": "sketch",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Reflect $M$ in the $x$-axis, then in the $y$-axis.",
       "sol": [
        {
         "p": "Change one sign at a time."
        },
        {
         "f": "[[plot -5 5 -4 4 | grid | arr -3,-2 -3,1.8 | arr -3,2 2.8,2 | pt -3,-2 sw M | pt -3,2 nw 1st | pt 3,2 ne 2nd]]",
         "c": "Up across the $x$-axis first, then right across the $y$-axis."
        },
        {
         "w": "$(-3, 2)$ after the $x$-axis",
         "r": "Flip $y$.",
         "m": "M1"
        },
        {
         "w": "$(3, 2)$",
         "r": "Then flip $x$.",
         "m": "A1",
         "rules": [
          [
           "Reflecting a point",
           "$x$-axis: $(x, y) \\to (x, -y)$, $y$-axis: $(x, y) \\to (-x, y)$",
           "both axes"
          ]
         ],
         "y": "The mirror image is the same distance from the mirror on the other side, so only the distance measured from that axis changes sign."
        },
        {
         "k": "Both signs have changed by the end."
        }
       ],
       "ans": "$(3, 2)$"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "How far is $M$ from the $x$-axis?",
       "sol": [
        {
         "p": "The distance is the size of $y$."
        },
        {
         "f": "[[plot -5 5 -4 4 | grid | guide -3,-2 -3,0 | pt -3,-2 sw M | name -2.6,-1.2 2]]",
         "c": "Measure straight up to the axis."
        },
        {
         "w": "$2$ units",
         "r": "$|-2| = 2$.",
         "m": "A1",
         "rules": [
          [
           "Absolute value",
           "$|a|$ is the distance of $a$ from $0$ on a number line",
           "$|-2|$"
          ]
         ],
         "y": "A distance is never negative, so $-6$ and $6$ both give $6$."
        },
        {
         "k": "Two steps up reaches the axis."
        }
       ],
       "ans": "$2$"
      }
     ],
     "marks": 3
    },
    {
     "id": "d6-p5-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "A rectangle on the plane",
     "stem": "A rectangle has corners $(-4, -1)$, $(2, -1)$, $(2, 3)$ and $(-4, 3)$.",
     "hint": "sketch",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find its perimeter.",
       "sol": [
        {
         "p": "Find the width and the height."
        },
        {
         "f": "[[plot -6 6 -3 5 | grid | poly -4,-1 2,-1 2,3 -4,3 | name -1,-1.7 6 | name 2.4,1.3 4]]",
         "c": "Both sides cross an axis, so add the distances on each side of zero."
        },
        {
         "w": "Width $4 + 2 = 6$",
         "r": "Across the $y$-axis.",
         "m": "M1"
        },
        {
         "w": "Height $3 + 1 = 4$",
         "r": "Across the $x$-axis.",
         "m": "M1"
        },
        {
         "w": "$20$",
         "r": "$2 \\times 6 + 2 \\times 4 = 20$.",
         "m": "A1",
         "rules": [
          [
           "Distance on a number line",
           "$|x - c|$ is the distance from $x$ to $c$",
           "crossing zero"
          ]
         ],
         "y": "Subtracting gives the gap between the two points, and the bars drop its direction."
        },
        {
         "k": "Six plus four, taken twice."
        }
       ],
       "ans": "$20$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Reflect it in the $y$-axis. Give the new corners.",
       "sol": [
        {
         "p": "Flip each $x$-value."
        },
        {
         "f": "[[plot -6 6 -3 5 | grid | poly -4,-1 2,-1 2,3 -4,3 | image 4,-1 -2,-1 -2,3 4,3]]",
         "c": "The dashed rectangle is the reflection. The two overlap."
        },
        {
         "w": "$(4, -1)$ and $(-2, -1)$",
         "r": "The lower corners.",
         "m": "M1"
        },
        {
         "w": "$(-2, 3)$ and $(4, 3)$",
         "r": "The upper corners.",
         "m": "A1",
         "rules": [
          [
           "Reflecting a point",
           "$x$-axis: $(x, y) \\to (x, -y)$, $y$-axis: $(x, y) \\to (-x, y)$",
           "$y$-axis"
          ]
         ],
         "y": "The mirror image is the same distance from the mirror on the other side, so only the distance measured from that axis changes sign."
        },
        {
         "k": "The image is the same size, moved to the other side."
        }
       ],
       "ans": "$(4,-1), (-2,-1), (-2,3), (4,3)$"
      }
     ],
     "marks": 5
    }
   ],
   "calc": false,
   "mai": false
  }
 ],
 "set": [
  {
   "id": "d6-a-s-m1",
   "type": "mcq",
   "kind": "Underground",
   "stem": "Which integer stands for $6$ floors below ground level?",
   "opts": [
    {
     "t": "$6$",
     "fb": "Below is the negative direction.",
     "ok": false,
     "y": "Ignored direction."
    },
    {
     "t": "$-6$",
     "fb": "Below ground is negative.",
     "ok": true
    },
    {
     "t": "$-0.6$",
     "fb": "The size is six.",
     "ok": false,
     "y": "Misplaced the point."
    },
    {
     "t": "$0$",
     "fb": "The floor is not at ground level.",
     "ok": false,
     "y": "Chose ground."
    }
   ],
   "sol": [
    {
     "p": "Below means negative."
    },
    {
     "w": "$-6$",
     "r": "Six steps down.",
     "rules": [
      [
       "Order on a number line",
       "the number further to the right is the greater one",
       "below zero"
      ]
     ],
     "y": "Moving right always adds, so every step right gives a bigger value."
    },
    {
     "k": "Six floors up would be positive."
    }
   ],
   "marks": 1,
   "pages": [
    1
   ],
   "calc": false
  },
  {
   "id": "d6-a-s-m2",
   "type": "mcq",
   "kind": "True statement",
   "stem": "Which statement is true?",
   "opts": [
    {
     "t": "$-1.4 < -1.3$",
     "fb": "$-1.4$ is further left.",
     "ok": true
    },
    {
     "t": "$-1.3 < -2$",
     "fb": "$-2$ is further left.",
     "ok": false,
     "y": "Looked at digits."
    },
    {
     "t": "$-1.4 > -1.3$",
     "fb": "With negatives, the order reverses.",
     "ok": false,
     "y": "Compared as positives."
    },
    {
     "t": "$-1.4 = -1.3$",
     "fb": "They differ by a tenth.",
     "ok": false,
     "y": "Matched them."
    }
   ],
   "sol": [
    {
     "p": "Place the numbers on a number line."
    },
    {
     "f": "[[geo auto 340 120 | arr 0,0 12.6,0 | arr 0,0 -.6,0 | seg 0,-0.15 0,0.15 | name 0,-0.65 −2 | seg 0.6,-0.15 0.6,0.15 | seg 1.2,-0.15 1.2,0.15 | seg 1.8,-0.15 1.8,0.15 | seg 2.4,-0.15 2.4,0.15 | seg 3,-0.15 3,0.15 | seg 3.6,-0.15 3.6,0.15 | seg 4.2,-0.15 4.2,0.15 | seg 4.8,-0.15 4.8,0.15 | seg 5.4,-0.15 5.4,0.15 | seg 6,-0.15 6,0.15 | name 6,-0.65 −1 | seg 6.6,-0.15 6.6,0.15 | seg 7.2,-0.15 7.2,0.15 | seg 7.8,-0.15 7.8,0.15 | seg 8.4,-0.15 8.4,0.15 | seg 9,-0.15 9,0.15 | seg 9.6,-0.15 9.6,0.15 | seg 10.2,-0.15 10.2,0.15 | seg 10.8,-0.15 10.8,0.15 | seg 11.4,-0.15 11.4,0.15 | seg 12,-0.15 12,0.15 | name 12,-0.65 0 | dot 3.6,0 | name 3.6,0.7 −1.4 | dot 4.2,0 | name 4.2,1.3 −1.3]]",
     "c": "The number farther left is less."
    },
    {
     "w": "$-1.4$ is left of $-1.3$",
     "r": "Compare positions.",
     "rules": [
      [
       "Order on a number line",
       "the number further to the right is the greater one",
       "$-1.4$ and $-1.3$"
      ]
     ],
     "y": "Moving right always adds, so every step right gives a bigger value."
    },
    {
     "k": "A tenth colder than minus one point three."
    }
   ],
   "marks": 1,
   "pages": [
    2
   ],
   "calc": false
  },
  {
   "id": "d6-a-s-m3",
   "type": "mcq",
   "kind": "Distance",
   "stem": "What is $|-18|$?",
   "opts": [
    {
     "t": "$-18$",
     "fb": "Distances are not negative.",
     "ok": false,
     "y": "Kept the sign."
    },
    {
     "t": "$0$",
     "fb": "That is zero's distance.",
     "ok": false,
     "y": "Misread the bars."
    },
    {
     "t": "$18$",
     "fb": "Eighteen from zero.",
     "ok": true
    },
    {
     "t": "$81$",
     "fb": "The bars keep the digits.",
     "ok": false,
     "y": "Swapped digits."
    }
   ],
   "sol": [
    {
     "p": "Distance from zero."
    },
    {
     "w": "$18$",
     "r": "Count from zero.",
     "rules": [
      [
       "Absolute value",
       "$|a|$ is the distance of $a$ from $0$ on a number line",
       "$|-18|$"
      ]
     ],
     "y": "A distance is never negative, so $-6$ and $6$ both give $6$."
    },
    {
     "k": "The same distance as positive eighteen."
    }
   ],
   "marks": 1,
   "pages": [
    3
   ],
   "calc": false
  },
  {
   "id": "d6-a-s-m4",
   "type": "mcq",
   "kind": "Quadrant",
   "stem": "In which quadrant is $(5, -2)$?",
   "opts": [
    {
     "t": "I",
     "fb": "The $y$-value is negative.",
     "ok": false,
     "y": "Ignored a sign."
    },
    {
     "t": "II",
     "fb": "That is left and up.",
     "ok": false,
     "y": "Swapped the signs."
    },
    {
     "t": "III",
     "fb": "The $x$-value is positive.",
     "ok": false,
     "y": "Changed a sign."
    },
    {
     "t": "IV",
     "fb": "Right and down.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "Positive across and negative up points to one corner."
    },
    {
     "f": "[[plot -7 7 -7 7 | grid | pt 5,-2 s (5, −2) | name 4,5 I | name -4,5 II | name -4,-5 III | name 4,-5 IV]]",
     "c": ""
    },
    {
     "w": "$(+,-)$ is IV",
     "r": "Match the signs.",
     "rules": [
      [
       "Quadrants",
       "I $(+,+)$, II $(-,+)$, III $(-,-)$, IV $(+,-)$",
       "$(+,-)$"
      ]
     ],
     "y": "The signs of the two coordinates say which side of each axis the point is on."
    },
    {
     "k": "Five right of the origin and two below."
    }
   ],
   "marks": 1,
   "pages": [
    4
   ],
   "calc": false
  },
  {
   "id": "d6-a-s-m5",
   "type": "mcq",
   "kind": "Image",
   "stem": "Reflect $(-7, -4)$ in the $x$-axis.",
   "opts": [
    {
     "t": "$(-4, -7)$",
     "fb": "The values do not swap.",
     "ok": false,
     "y": "Swapped."
    },
    {
     "t": "$(-7, 4)$",
     "fb": "Flip the $y$ sign.",
     "ok": true
    },
    {
     "t": "$(7, 4)$",
     "fb": "Change one value.",
     "ok": false,
     "y": "Changed both."
    },
    {
     "t": "$(7, -4)$",
     "fb": "That is the $y$-axis.",
     "ok": false,
     "y": "Changed $x$."
    }
   ],
   "sol": [
    {
     "p": "Flip $y$ only."
    },
    {
     "f": "[[plot -8 8 -8 8 | grid | pt -7,-4 e (−7, −4) | pt -7,4 e image | guide -7,-4 -7,4]]",
     "c": "The $x$-axis is the mirror."
    },
    {
     "w": "$(-7, 4)$",
     "r": "Across the $x$-axis.",
     "rules": [
      [
       "Reflecting a point",
       "$x$-axis: $(x, y) \\to (x, -y)$, $y$-axis: $(x, y) \\to (-x, y)$",
       "$x$-axis"
      ]
     ],
     "y": "The mirror image is the same distance from the mirror on the other side, so only the distance measured from that axis changes sign."
    },
    {
     "k": "Four above mirrors four below."
    }
   ],
   "marks": 1,
   "pages": [
    5
   ],
   "calc": false
  },
  {
   "id": "d6-a-s-f1",
   "type": "frq",
   "level": "On-level",
   "title": "Temperatures",
   "stem": "At midnight it is $-8$ degrees and at noon it is $3$ degrees.",
   "parts": [
    {
     "label": "a",
     "marks": 1,
     "text": "Which time is warmer?",
     "sol": [
      {
       "p": "Compare the two numbers."
      },
      {
       "w": "Noon",
       "r": "$3$ is to the right of $-8$.",
       "m": "A1",
       "rules": [
        [
         "Order on a number line",
         "the number further to the right is the greater one",
         "$3 > -8$"
        ]
       ],
       "y": "Moving right always adds, so every step right gives a bigger value."
      },
      {
       "k": "Above zero is warmer than below."
      }
     ],
     "ans": "noon"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "How many degrees warmer is it at noon?",
     "sol": [
      {
       "p": "Count from $-8$ up to $3$ through zero."
      },
      {
       "f": "[[geo auto 340 120 | arr 0,0 12.6,0 | arr 0,0 -.6,0 | seg 0,-0.15 0,0.15 | name 0,-0.65 −9 | seg 0.923,-0.15 0.923,0.15 | name 0.923,-0.65 −8 | seg 1.846,-0.15 1.846,0.15 | name 1.846,-0.65 −7 | seg 2.769,-0.15 2.769,0.15 | name 2.769,-0.65 −6 | seg 3.692,-0.15 3.692,0.15 | name 3.692,-0.65 −5 | seg 4.615,-0.15 4.615,0.15 | name 4.615,-0.65 −4 | seg 5.538,-0.15 5.538,0.15 | name 5.538,-0.65 −3 | seg 6.462,-0.15 6.462,0.15 | name 6.462,-0.65 −2 | seg 7.385,-0.15 7.385,0.15 | name 7.385,-0.65 −1 | seg 8.308,-0.15 8.308,0.15 | name 8.308,-0.65 0 | seg 9.231,-0.15 9.231,0.15 | name 9.231,-0.65 1 | seg 10.154,-0.15 10.154,0.15 | name 10.154,-0.65 2 | seg 11.077,-0.15 11.077,0.15 | name 11.077,-0.65 3 | seg 12,-0.15 12,0.15 | name 12,-0.65 4 | arr 0.923,0.75 8.308,0.75 | name 4.615,1.25 8 | arr 8.308,1.9 11.077,1.9 | name 9.692,2.4 3 | dash 8.308,0.75 8.308,1.9 | dot 0.923,0 | dot 11.077,0]]",
       "c": "Go from midnight up to zero, then from zero up to noon."
      },
      {
       "w": "$8 + 3$",
       "r": "To zero, then up.",
       "m": "M1"
      },
      {
       "w": "$11$ degrees",
       "r": "Add.",
       "m": "A1",
       "rules": [
        [
         "Distance on a number line",
         "$|x - c|$ is the distance from $x$ to $c$",
         "crossing zero"
        ]
       ],
       "y": "Subtracting gives the gap between the two points, and the bars drop its direction."
      },
      {
       "k": "Eight below zero and three above."
      }
     ],
     "ans": "$11$"
    }
   ],
   "marks": 3,
   "pages": [
    1
   ],
   "calc": false
  },
  {
   "id": "d6-a-s-f2",
   "type": "frq",
   "level": "On-level",
   "title": "Ordering",
   "stem": "Order $-0.6$, $-\\dfrac23$, $\\dfrac14$ and $-0.7$.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "List them from least to greatest.",
     "sol": [
      {
       "p": "Write each as a decimal."
      },
      {
       "w": "$-\\dfrac23 \\approx -0.667$ and $\\dfrac14 = 0.25$",
       "r": "Convert the fractions.",
       "m": "M1"
      },
      {
       "f": "[[geo auto 340 120 | arr 0,0 12.6,0 | arr 0,0 -.6,0 | seg 0,-0.15 0,0.15 | name 0,-0.65 −0.8 | seg 1,-0.15 1,0.15 | seg 2,-0.15 2,0.15 | name 2,-0.65 −0.6 | seg 3,-0.15 3,0.15 | seg 4,-0.15 4,0.15 | name 4,-0.65 −0.4 | seg 5,-0.15 5,0.15 | seg 6,-0.15 6,0.15 | name 6,-0.65 −0.2 | seg 7,-0.15 7,0.15 | seg 8,-0.15 8,0.15 | name 8,-0.65 0 | seg 9,-0.15 9,0.15 | seg 10,-0.15 10,0.15 | name 10,-0.65 0.2 | seg 11,-0.15 11,0.15 | seg 12,-0.15 12,0.15 | name 12,-0.65 0.4 | dot 1,0 | name 1,2.1 −0.7 | dot 1.333,0 | name 1.333,1.4 −2/3 | dot 2,0 | name 2,0.7 −0.6 | dot 10.5,0 | name 10.5,0.7 1/4]]",
       "c": "Mark each number. Then read from left to right."
      },
      {
       "w": "$-0.7 < -0.667 < -0.6 < 0.25$",
       "r": "Compare.",
       "m": "M1"
      },
      {
       "w": "$-0.7, -\\dfrac23, -0.6, \\dfrac14$",
       "r": "Use the original forms.",
       "m": "A1",
       "rules": [
        [
         "Order on a number line",
         "the number further to the right is the greater one",
         "further left is smaller"
        ]
       ],
       "y": "Moving right always adds, so every step right gives a bigger value."
      },
      {
       "k": "The positive number comes last."
      }
     ],
     "ans": "$-0.7, -\\dfrac23, -0.6, \\dfrac14$"
    }
   ],
   "marks": 3,
   "pages": [
    2
   ],
   "calc": false
  },
  {
   "id": "d6-a-s-f3",
   "type": "frq",
   "level": "On-level",
   "title": "Divers",
   "stem": "One diver is at $-14$ m and another at $-9$ m.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Which diver is farther from the surface, and by how much?",
     "sol": [
      {
       "p": "Compare distances from zero."
      },
      {
       "f": "[[geo auto 170 170 | seg -4,0 4,0 | tag 4,0 e 0 | dot -1.5,-14 | tag -1.5,-14 e −14 m | dot 1,-9 | tag 1,-9 e −9 m | arr -1.5,0 -1.5,-13.6 | arr 1,0 1,-8.6 | name -2.6,1 surface]]",
       "c": "Compare the two distances from the surface."
      },
      {
       "w": "$|-14| = 14$ and $|-9| = 9$",
       "r": "Find the distances.",
       "m": "M1"
      },
      {
       "w": "The first, by $5$ m",
       "r": "Subtract.",
       "m": "A1",
       "rules": [
        [
         "Absolute value",
         "$|a|$ is the distance of $a$ from $0$ on a number line",
         "two depths"
        ]
       ],
       "y": "A distance is never negative, so $-6$ and $6$ both give $6$."
      },
      {
       "k": "Five more meters lie between nine and fourteen."
      }
     ],
     "ans": "the first diver, by $5$ m"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "Which is greater, $-14$ or $-9$?",
     "sol": [
      {
       "p": "The greater number is higher up."
      },
      {
       "w": "$-9$",
       "r": "It is nearer the surface.",
       "m": "A1",
       "rules": [
        [
         "Order on a number line",
         "the number further to the right is the greater one",
         "$-9$ is further right"
        ]
       ],
       "y": "Moving right always adds, so every step right gives a bigger value."
      },
      {
       "k": "Nine meters down is higher than fourteen."
      }
     ],
     "ans": "$-9$"
    }
   ],
   "marks": 3,
   "pages": [
    3
   ],
   "calc": false
  },
  {
   "id": "d6-a-s-f4",
   "type": "frq",
   "level": "On-level",
   "title": "A square",
   "stem": "A square has corners $A(-3, 2)$, $B(1, 2)$ and $C(1, -2)$.",
   "hint": "sketch",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the fourth corner $D$.",
     "sol": [
      {
       "p": "Match the $x$-value of $A$ with the $y$-value of $C$."
      },
      {
       "f": "[[plot -5 5 -5 5 | grid | seg -3,2 1,2 cc | seg 1,2 1,-2 cc | guide 1,-2 -3,-2 | guide -3,-2 -3,2 | open -3,-2 | tag -3,2 nw A | tag 1,2 ne B | tag 1,-2 se C | tag -3,-2 sw D]]",
       "c": "$D$ is straight below $A$ and straight across from $C$."
      },
      {
       "w": "$x = -3$ and $y = -2$",
       "r": "Line up the corner.",
       "m": "M1"
      },
      {
       "w": "$D(-3, -2)$",
       "r": "State it.",
       "m": "A1",
       "rules": [
        [
         "Quadrants",
         "I $(+,+)$, II $(-,+)$, III $(-,-)$, IV $(+,-)$",
         "$(-,-)$"
        ]
       ],
       "y": "The signs of the two coordinates say which side of each axis the point is on."
      },
      {
       "k": "All four sides are the same length."
      }
     ],
     "ans": "$(-3, -2)$"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "How long is each side?",
     "sol": [
      {
       "p": "Count along one side."
      },
      {
       "w": "$4$ units",
       "r": "From $x = -3$ to $x = 1$.",
       "m": "A1",
       "rules": [
        [
         "Distance on a number line",
         "$|x - c|$ is the distance from $x$ to $c$",
         "$|1 - (-3)|$"
        ]
       ],
       "y": "Subtracting gives the gap between the two points, and the bars drop its direction."
      },
      {
       "k": "The upright side from $2$ to $-2$ is also four."
      }
     ],
     "ans": "$4$"
    }
   ],
   "marks": 3,
   "pages": [
    4
   ],
   "calc": false
  },
  {
   "id": "d6-a-s-f5",
   "type": "frq",
   "level": "On-level",
   "title": "Distance and image",
   "stem": "Points $P(4, -6)$ and $Q(4, 5)$ are given.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the distance $PQ$.",
     "sol": [
      {
       "p": "Count upward through zero."
      },
      {
       "f": "[[plot -6 7 -7 7 | grid | seg 4,-6 4,5 cc | tag 4,2.5 e 5 | tag 4,-3 e 6 | pt 4,-6 w P | pt 4,5 w Q]]",
       "c": "The segment crosses the $x$-axis, so add the distances on each side."
      },
      {
       "w": "$6 + 5$",
       "r": "To the axis, then up.",
       "m": "M1"
      },
      {
       "w": "$11$",
       "r": "Add.",
       "m": "A1",
       "rules": [
        [
         "Distance on a number line",
         "$|x - c|$ is the distance from $x$ to $c$",
         "$|5 - (-6)|$"
        ]
       ],
       "y": "Subtracting gives the gap between the two points, and the bars drop its direction."
      },
      {
       "k": "Six below and five above the axis."
      }
     ],
     "ans": "$11$"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "Reflect $Q$ in the $y$-axis.",
     "sol": [
      {
       "p": "Mirroring left to right changes only the first value."
      },
      {
       "w": "$(-4, 5)$",
       "r": "Keep $y$.",
       "m": "A1",
       "rules": [
        [
         "Reflecting a point",
         "$x$-axis: $(x, y) \\to (x, -y)$, $y$-axis: $(x, y) \\to (-x, y)$",
         "$y$-axis"
        ]
       ],
       "y": "The mirror image is the same distance from the mirror on the other side, so only the distance measured from that axis changes sign."
      },
      {
       "k": "The image is as far left as $Q$ is right."
      }
     ],
     "ans": "$(-4, 5)$"
    }
   ],
   "marks": 3,
   "pages": [
    5
   ],
   "calc": false
  },
  {
   "id": "d6-a-s-f6",
   "type": "frq",
   "level": "Multistage",
   "title": "Bank balances",
   "stem": "Three balances are $-45$, $-20$ and $30$ dollars.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Order them from least to greatest.",
     "sol": [
      {
       "p": "Negatives first, by size."
      },
      {
       "w": "$-45 < -20$",
       "r": "The bigger debt is lower.",
       "m": "M1"
      },
      {
       "w": "$-45, -20, 30$",
       "r": "Add the positive.",
       "m": "A1",
       "rules": [
        [
         "Order on a number line",
         "the number further to the right is the greater one",
         "debts below zero"
        ]
       ],
       "y": "Moving right always adds, so every step right gives a bigger value."
      },
      {
       "k": "The positive balance is the greatest."
      }
     ],
     "ans": "$-45, -20, 30$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Which balance is farthest from zero, and how far is it from the $30$ balance?",
     "sol": [
      {
       "p": "Find sizes, then count from the lowest to the highest."
      },
      {
       "f": "[[geo auto 340 120 | arr 0,0 12.6,0 | arr 0,0 -.6,0 | seg 0,-0.15 0,0.15 | name 0,-0.65 −50 | seg 1.333,-0.15 1.333,0.15 | name 1.333,-0.65 −40 | seg 2.667,-0.15 2.667,0.15 | name 2.667,-0.65 −30 | seg 4,-0.15 4,0.15 | name 4,-0.65 −20 | seg 5.333,-0.15 5.333,0.15 | name 5.333,-0.65 −10 | seg 6.667,-0.15 6.667,0.15 | name 6.667,-0.65 0 | seg 8,-0.15 8,0.15 | name 8,-0.65 10 | seg 9.333,-0.15 9.333,0.15 | name 9.333,-0.65 20 | seg 10.667,-0.15 10.667,0.15 | name 10.667,-0.65 30 | seg 12,-0.15 12,0.15 | name 12,-0.65 40 | arr 0.667,0.75 6.667,0.75 | name 3.667,1.25 ? | arr 6.667,1.9 10.667,1.9 | name 8.667,2.4 ? | dash 6.667,0.75 6.667,1.9 | dot 0.667,0 | dot 4,0 | dot 10.667,0]]",
       "c": "Zero is between $-45$ and $30$, so add the two distances."
      },
      {
       "w": "$-45$, since $45$ is the largest size",
       "r": "Compare distances from zero.",
       "m": "M1"
      },
      {
       "w": "$45 + 30$",
       "r": "Up to zero, then on to $30$.",
       "m": "M1"
      },
      {
       "w": "$75$ dollars",
       "r": "Add.",
       "m": "A1",
       "rules": [
        [
         "Distance on a number line",
         "$|x - c|$ is the distance from $x$ to $c$",
         "from $-45$ to $30$"
        ]
       ],
       "y": "Subtracting gives the gap between the two points, and the bars drop its direction."
      },
      {
       "k": "Forty five and thirty are both measured from zero."
      }
     ],
     "ans": "$-45$; $75$ dollars"
    }
   ],
   "marks": 5,
   "pages": [
    1,
    3
   ],
   "calc": false
  },
  {
   "id": "d6-a-s-f7",
   "type": "frq",
   "level": "Multistage",
   "title": "A park map",
   "stem": "A fountain is at $(-3, 4)$, a bench at $(-3, -2)$ and a gate at $(5, 4)$.\n\n[[plot -7 7 -7 7 | grid | pt -3,4 n fountain | pt -3,-2 s bench | pt 5,4 n gate]]",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "How far is the fountain from the bench and from the gate?",
     "sol": [
      {
       "p": "One pair is upright and the other level."
      },
      {
       "f": "[[plot -7 7 -7 7 | grid | pt -3,4 n fountain | pt -3,-2 s bench | pt 5,4 n gate | guide -3,4 -3,-2 | guide -3,4 5,4 | tag -3,2 w 4 | tag -3,-1 w 2 | tag -1.5,4 s 3 | tag 2.5,4 s 5]]",
       "c": "Both paths cross an axis, so each length has two parts."
      },
      {
       "w": "Bench: $4 + 2 = 6$",
       "r": "Count down through zero.",
       "m": "M1"
      },
      {
       "w": "Gate: $3 + 5 = 8$",
       "r": "Count across through zero.",
       "m": "M1"
      },
      {
       "w": "$6$ and $8$ units",
       "r": "State both.",
       "m": "A1",
       "rules": [
        [
         "Distance on a number line",
         "$|x - c|$ is the distance from $x$ to $c$",
         "crossing zero"
        ]
       ],
       "y": "Subtracting gives the gap between the two points, and the bars drop its direction."
      },
      {
       "k": "Both distances are found by adding the two halves."
      }
     ],
     "ans": "$6$ and $8$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "A statue is the reflection of the fountain in the $y$-axis. Where is it?",
     "sol": [
      {
       "p": "The mirror image in the $y$-axis has the opposite first value."
      },
      {
       "f": "[[plot -7 7 -1 7 | grid | pt -3,4 n fountain | pt 3,4 n statue | guide -3,4 3,4]]",
       "c": "The $y$-axis is the mirror."
      },
      {
       "w": "$x$ becomes $3$",
       "r": "Change the sign.",
       "m": "M1"
      },
      {
       "w": "$(3, 4)$",
       "r": "Keep $y$.",
       "m": "A1",
       "rules": [
        [
         "Reflecting a point",
         "$x$-axis: $(x, y) \\to (x, -y)$, $y$-axis: $(x, y) \\to (-x, y)$",
         "$y$-axis"
        ]
       ],
       "y": "The mirror image is the same distance from the mirror on the other side, so only the distance measured from that axis changes sign."
      },
      {
       "k": "The statue is three right, as the fountain is three left."
      }
     ],
     "ans": "$(3, 4)$"
    }
   ],
   "marks": 5,
   "pages": [
    4,
    5
   ],
   "calc": false
  }
 ],
 "setb": [
  {
   "id": "d6-b-s-m1",
   "type": "mcq",
   "kind": "Opposite",
   "stem": "What is the opposite of $15$?",
   "opts": [
    {
     "t": "$15$",
     "fb": "The sign must change.",
     "ok": false,
     "y": "Gave the number."
    },
    {
     "t": "$51$",
     "fb": "Only the sign changes.",
     "ok": false,
     "y": "Swapped digits."
    },
    {
     "t": "$\\dfrac1{15}$",
     "fb": "That is a reciprocal.",
     "ok": false,
     "y": "Flipped it."
    },
    {
     "t": "$-15$",
     "fb": "Other side of zero.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "Change the sign."
    },
    {
     "f": "[[geo auto 340 120 | arr 0,0 12.6,0 | arr 0,0 -.6,0 | seg 0,-0.15 0,0.15 | seg 2,-0.15 2,0.15 | seg 4,-0.15 4,0.15 | seg 6,-0.15 6,0.15 | seg 8,-0.15 8,0.15 | seg 10,-0.15 10,0.15 | seg 12,-0.15 12,0.15 | dot 0,0 | name 0,0.7 ? | dot 6,0 | name 6,0.7 0 | dot 12,0 | name 12,0.7 15]]",
     "c": "Opposite numbers are the same distance from zero, on different sides."
    },
    {
     "w": "$-15$",
     "r": "Same size.",
     "rules": [
      [
       "Opposite numbers",
       "the opposite of $a$ is $-a$, the same distance from $0$ on the other side",
       "$15$ and $-15$"
      ]
     ],
     "y": "Flipping across zero keeps the distance and changes the direction."
    },
    {
     "k": "Both are fifteen from zero."
    }
   ],
   "marks": 1,
   "pages": [
    1
   ],
   "calc": false
  },
  {
   "id": "d6-b-s-m2",
   "type": "mcq",
   "kind": "Between",
   "stem": "Which number lies between $-4$ and $-3$?",
   "opts": [
    {
     "t": "$3.5$",
     "fb": "The numbers are negative.",
     "ok": false,
     "y": "Lost the sign."
    },
    {
     "t": "$-4.5$",
     "fb": "That is left of $-4$.",
     "ok": false,
     "y": "Went too far."
    },
    {
     "t": "$-3.5$",
     "fb": "Halfway between.",
     "ok": true
    },
    {
     "t": "$-2.5$",
     "fb": "That is right of $-3$.",
     "ok": false,
     "y": "Stopped short."
    }
   ],
   "sol": [
    {
     "p": "Look for a value in the gap."
    },
    {
     "f": "[[geo auto 340 120 | arr 0,0 12.6,0 | arr 0,0 -.6,0 | seg 0,-0.15 0,0.15 | name 0,-0.65 −5 | seg 2,-0.15 2,0.15 | seg 4,-0.15 4,0.15 | name 4,-0.65 −4 | seg 6,-0.15 6,0.15 | seg 8,-0.15 8,0.15 | name 8,-0.65 −3 | seg 10,-0.15 10,0.15 | seg 12,-0.15 12,0.15 | name 12,-0.65 −2 | dot 6,0 | name 6,0.7 ?]]",
     "c": ""
    },
    {
     "w": "$-4 < -3.5 < -3$",
     "r": "Order them.",
     "rules": [
      [
       "Order on a number line",
       "the number further to the right is the greater one",
       "between two integers"
      ]
     ],
     "y": "Moving right always adds, so every step right gives a bigger value."
    },
    {
     "k": "It is half a step from each end."
    }
   ],
   "marks": 1,
   "pages": [
    2
   ],
   "calc": false
  },
  {
   "id": "d6-b-s-m3",
   "type": "mcq",
   "kind": "Difference of sizes",
   "stem": "What is $|-7| - |3|$?",
   "opts": [
    {
     "t": "$-10$",
     "fb": "Each bar gives a positive size.",
     "ok": false,
     "y": "Kept the minus."
    },
    {
     "t": "$10$",
     "fb": "The sizes are subtracted.",
     "ok": false,
     "y": "Added."
    },
    {
     "t": "$4$",
     "fb": "$7 - 3$.",
     "ok": true
    },
    {
     "t": "$-4$",
     "fb": "The first size is larger.",
     "ok": false,
     "y": "Reversed."
    }
   ],
   "sol": [
    {
     "p": "Find each distance, then subtract."
    },
    {
     "w": "$7 - 3 = 4$",
     "r": "Both sizes are positive.",
     "rules": [
      [
       "Absolute value",
       "$|a|$ is the distance of $a$ from $0$ on a number line",
       "two sizes"
      ]
     ],
     "y": "A distance is never negative, so $-6$ and $6$ both give $6$."
    },
    {
     "k": "Seven is four more than three."
    }
   ],
   "marks": 1,
   "pages": [
    3
   ],
   "calc": false
  },
  {
   "id": "d6-b-s-m4",
   "type": "mcq",
   "kind": "On the axis",
   "stem": "Which point is on the $x$-axis, to the left of the origin?",
   "opts": [
    {
     "t": "$(5, 0)$",
     "fb": "That is to the right.",
     "ok": false,
     "y": "Lost a sign."
    },
    {
     "t": "$(0, -5)$",
     "fb": "That is on the $y$-axis.",
     "ok": false,
     "y": "Swapped."
    },
    {
     "t": "$(-5, -5)$",
     "fb": "It is not on an axis.",
     "ok": false,
     "y": "Ignored the zero."
    },
    {
     "t": "$(-5, 0)$",
     "fb": "$y = 0$ and $x < 0$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "Make $y$ zero and $x$ negative."
    },
    {
     "f": "[[plot -7 7 -7 7 | grid | pt -5,0 n (−5, 0)]]",
     "c": "Left of the origin, and not up or down."
    },
    {
     "w": "$(-5, 0)$",
     "r": "Left of zero.",
     "rules": [
      [
       "Quadrants",
       "I $(+,+)$, II $(-,+)$, III $(-,-)$, IV $(+,-)$",
       "on an axis"
      ]
     ],
     "y": "The signs of the two coordinates say which side of each axis the point is on."
    },
    {
     "k": "Five steps left and none down."
    }
   ],
   "marks": 1,
   "pages": [
    4
   ],
   "calc": false
  },
  {
   "id": "d6-b-s-m5",
   "type": "mcq",
   "kind": "Level distance",
   "stem": "How far apart are $(-6, -1)$ and $(3, -1)$?",
   "opts": [
    {
     "t": "$9$",
     "fb": "$6 + 3$.",
     "ok": true
    },
    {
     "t": "$5$",
     "fb": "Only $x$ differs.",
     "ok": false,
     "y": "Used $y$."
    },
    {
     "t": "$3$",
     "fb": "They are on opposite sides of the $y$-axis.",
     "ok": false,
     "y": "Subtracted sizes."
    },
    {
     "t": "$-9$",
     "fb": "A distance is positive.",
     "ok": false,
     "y": "Kept a sign."
    }
   ],
   "sol": [
    {
     "p": "Count across."
    },
    {
     "f": "[[plot -8 5 -4 3 | grid | seg -6,-1 3,-1 cc | pt -6,-1 s | pt 3,-1 s | tag -3,-1 s 6 | tag 1.5,-1 s 3]]",
     "c": "The segment crosses the $y$-axis, so add the distances on each side."
    },
    {
     "w": "$6 + 3 = 9$",
     "r": "Through zero.",
     "rules": [
      [
       "Distance on a number line",
       "$|x - c|$ is the distance from $x$ to $c$",
       "$|3 - (-6)|$"
      ]
     ],
     "y": "Subtracting gives the gap between the two points, and the bars drop its direction."
    },
    {
     "k": "Six left of the axis and three right."
    }
   ],
   "marks": 1,
   "pages": [
    5
   ],
   "calc": false
  },
  {
   "id": "d6-b-s-f1",
   "type": "frq",
   "level": "On-level",
   "title": "Elevations",
   "stem": "Three places have elevations $-430$ m, $-86$ m and $-155$ m.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "List the elevations from lowest to highest.",
     "sol": [
      {
       "p": "The more negative, the lower."
      },
      {
       "w": "$430 > 155 > 86$",
       "r": "Compare the sizes.",
       "m": "M1"
      },
      {
       "w": "$-430, -155, -86$",
       "r": "Reverse for negatives.",
       "m": "A1",
       "rules": [
        [
         "Order on a number line",
         "the number further to the right is the greater one",
         "lowest is furthest left"
        ]
       ],
       "y": "Moving right always adds, so every step right gives a bigger value."
      },
      {
       "k": "The lowest place has the largest size."
      }
     ],
     "ans": "$-430, -155, -86$"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "Which is closest to sea level?",
     "sol": [
      {
       "p": "Smallest size wins."
      },
      {
       "w": "$-86$",
       "r": "It has the smallest distance from zero.",
       "m": "A1",
       "rules": [
        [
         "Absolute value",
         "$|a|$ is the distance of $a$ from $0$ on a number line",
         "smallest size"
        ]
       ],
       "y": "A distance is never negative, so $-6$ and $6$ both give $6$."
      },
      {
       "k": "Eighty six is under a hundred."
      }
     ],
     "ans": "$-86$ m"
    }
   ],
   "marks": 3,
   "pages": [
    1
   ],
   "calc": false
  },
  {
   "id": "d6-b-s-f2",
   "type": "frq",
   "level": "On-level",
   "title": "Points on a line",
   "stem": "Three points are shown.\n\n[[geo auto | arr 0,0 14.6,0 | arr 0,0 -0.6,0 | seg 0,-0.2 0,0.2 | name 0,-0.85 −4 | seg 2,-0.2 2,0.2 | name 2,-0.85 −3 | seg 4,-0.2 4,0.2 | name 4,-0.85 −2 | seg 6,-0.2 6,0.2 | name 6,-0.85 −1 | seg 8,-0.2 8,0.2 | name 8,-0.85 0 | seg 10,-0.2 10,0.2 | name 10,-0.85 1 | seg 12,-0.2 12,0.2 | name 12,-0.85 2 | seg 14,-0.2 14,0.2 | name 14,-0.85 3 | dot 3,0 | name 3,0.9 A | dot 7,0 | name 7,0.9 B | dot 11,0 | name 11,0.9 C]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write the values of $A$, $B$ and $C$.",
     "sol": [
      {
       "p": "Read halfway marks between integers."
      },
      {
       "w": "$A = -2.5$ and $B = -0.5$",
       "r": "Read the two left points.",
       "m": "A1"
      },
      {
       "w": "$C = 1.5$",
       "r": "Read the right point.",
       "m": "A1",
       "rules": [
        [
         "Order on a number line",
         "the number further to the right is the greater one",
         "halves between integers"
        ]
       ],
       "y": "Moving right always adds, so every step right gives a bigger value."
      },
      {
       "k": "The points are spaced two apart."
      }
     ],
     "ans": "$-2.5, -0.5, 1.5$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Write the opposite of each.",
     "sol": [
      {
       "p": "Change each sign."
      },
      {
       "w": "$2.5$ and $0.5$",
       "r": "From $A$ and $B$.",
       "m": "A1"
      },
      {
       "w": "$-1.5$",
       "r": "From $C$.",
       "m": "A1",
       "rules": [
        [
         "Opposite numbers",
         "the opposite of $a$ is $-a$, the same distance from $0$ on the other side",
         "three values"
        ]
       ],
       "y": "Flipping across zero keeps the distance and changes the direction."
      },
      {
       "k": "Each pair is equally far from zero."
      }
     ],
     "ans": "$2.5, 0.5, -1.5$"
    }
   ],
   "marks": 4,
   "pages": [
    2
   ],
   "calc": false
  },
  {
   "id": "d6-b-s-f3",
   "type": "frq",
   "level": "On-level",
   "title": "Units from a number",
   "stem": "A number is $4$ units from $-1$ on a number line.",
   "hint": "sketch",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find both possible numbers.",
     "sol": [
      {
       "p": "Go four each way."
      },
      {
       "f": "[[geo auto | arr 0,0 14.6,0 | arr 0,0 -0.6,0 | seg 0,-0.2 0,0.2 | name 0,-0.85 −6 | seg 1.4,-0.2 1.4,0.2 | name 1.4,-0.85 −5 | seg 2.8,-0.2 2.8,0.2 | name 2.8,-0.85 −4 | seg 4.2,-0.2 4.2,0.2 | name 4.2,-0.85 −3 | seg 5.6,-0.2 5.6,0.2 | name 5.6,-0.85 −2 | seg 7,-0.2 7,0.2 | name 7,-0.85 −1 | seg 8.4,-0.2 8.4,0.2 | name 8.4,-0.85 0 | seg 9.8,-0.2 9.8,0.2 | name 9.8,-0.85 1 | seg 11.2,-0.2 11.2,0.2 | name 11.2,-0.85 2 | seg 12.6,-0.2 12.6,0.2 | name 12.6,-0.85 3 | seg 14,-0.2 14,0.2 | name 14,-0.85 4 | dot 1.4,0 | name 1.4,0.9 −5 | dot 7,0 | name 7,0.9 −1 | dot 12.6,0 | name 12.6,0.9 3]]",
       "c": "Mark $-1$, then count four steps each way."
      },
      {
       "w": "$-1 + 4 = 3$",
       "r": "Move right.",
       "m": "M1"
      },
      {
       "w": "$3$ and $-5$",
       "r": "Move left as well.",
       "m": "A1",
       "rules": [
        [
         "Distance on a number line",
         "$|x - c|$ is the distance from $x$ to $c$",
         "two directions"
        ]
       ],
       "y": "Subtracting gives the gap between the two points, and the bars drop its direction."
      },
      {
       "k": "Both answers are four steps away."
      }
     ],
     "ans": "$3$ and $-5$"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "Which of them has the greater absolute value?",
     "sol": [
      {
       "p": "Compare sizes."
      },
      {
       "w": "$-5$",
       "r": "$5 > 3$.",
       "m": "A1",
       "rules": [
        [
         "Absolute value",
         "$|a|$ is the distance of $a$ from $0$ on a number line",
         "two answers"
        ]
       ],
       "y": "A distance is never negative, so $-6$ and $6$ both give $6$."
      },
      {
       "k": "Minus five is farther from zero."
      }
     ],
     "ans": "$-5$"
    }
   ],
   "marks": 3,
   "pages": [
    3
   ],
   "calc": false
  },
  {
   "id": "d6-b-s-f4",
   "type": "frq",
   "level": "On-level",
   "title": "Signs",
   "stem": "A point $(a, b)$ has $a < 0$ and $b > 0$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Which quadrant is it in? Give an example.",
     "sol": [
      {
       "p": "Read the signs."
      },
      {
       "f": "[[plot -5 5 -5 5 | grid | pt -2,3 n a point (a, b) | name 3,3 I | name -4,1 II | name -3,-3 III | name 3,-3 IV]]",
       "c": "A negative $x$-coordinate goes left. A positive $y$-coordinate goes up."
      },
      {
       "w": "Quadrant II",
       "r": "Signs $(-,+)$.",
       "m": "A1"
      },
      {
       "w": "For example $(-2, 3)$",
       "r": "Any negative $x$ with positive $y$.",
       "m": "A1",
       "rules": [
        [
         "Quadrants",
         "I $(+,+)$, II $(-,+)$, III $(-,-)$, IV $(+,-)$",
         "$(-,+)$"
        ]
       ],
       "y": "The signs of the two coordinates say which side of each axis the point is on."
      },
      {
       "k": "The example is left of the origin and above it."
      }
     ],
     "ans": "II, e.g. $(-2,3)$"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "Where is its reflection in the $x$-axis?",
     "sol": [
      {
       "p": "Flip the sign of $b$."
      },
      {
       "w": "Quadrant III",
       "r": "Now both signs are negative.",
       "m": "A1",
       "rules": [
        [
         "Reflecting a point",
         "$x$-axis: $(x, y) \\to (x, -y)$, $y$-axis: $(x, y) \\to (-x, y)$",
         "$x$-axis"
        ]
       ],
       "y": "The mirror image is the same distance from the mirror on the other side, so only the distance measured from that axis changes sign."
      },
      {
       "k": "A point on the left stays on the left."
      }
     ],
     "ans": "III"
    }
   ],
   "marks": 3,
   "pages": [
    4
   ],
   "calc": false
  },
  {
   "id": "d6-b-s-f5",
   "type": "frq",
   "level": "On-level",
   "title": "A point reflected",
   "stem": "Point $T$ is at $(2, -3)$.",
   "hint": "sketch",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Reflect $T$ in the $x$-axis and then in the $y$-axis.",
     "sol": [
      {
       "p": "Change one sign each time."
      },
      {
       "f": "[[plot -5 5 -4 4 | grid | arr 2,-3 2,2.8 | arr 2,3 -1.8,3 | pt 2,-3 se T | pt 2,3 ne 1st | pt -2,3 nw 2nd]]",
       "c": "Up across the $x$-axis first, then left across the $y$-axis."
      },
      {
       "w": "$(2, 3)$",
       "r": "Flip $y$ first.",
       "m": "M1"
      },
      {
       "w": "$(-2, 3)$",
       "r": "Then flip $x$.",
       "m": "A1",
       "rules": [
        [
         "Reflecting a point",
         "$x$-axis: $(x, y) \\to (x, -y)$, $y$-axis: $(x, y) \\to (-x, y)$",
         "both axes"
        ]
       ],
       "y": "The mirror image is the same distance from the mirror on the other side, so only the distance measured from that axis changes sign."
      },
      {
       "k": "The final point has both signs changed."
      }
     ],
     "ans": "$(-2, 3)$"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "How far is $T$ from its reflection in the $x$-axis?",
     "sol": [
      {
       "p": "The two points differ in $y$ only."
      },
      {
       "f": "[[plot -5 5 -4 4 | grid | guide 2,-3 2,3 | pt 2,-3 se T | pt 2,3 ne (2, 3) | name 2.4,1.3 3 | name 2.4,-1.7 3]]",
       "c": "Three units on each side of the axis."
      },
      {
       "w": "$6$ units",
       "r": "$3 + 3 = 6$.",
       "m": "A1",
       "rules": [
        [
         "Distance on a number line",
         "$|x - c|$ is the distance from $x$ to $c$",
         "$|3 - (-3)|$"
        ]
       ],
       "y": "Subtracting gives the gap between the two points, and the bars drop its direction."
      },
      {
       "k": "Three to the axis and three more."
      }
     ],
     "ans": "$6$"
    }
   ],
   "marks": 3,
   "pages": [
    5
   ],
   "calc": false
  },
  {
   "id": "d6-b-s-f6",
   "type": "frq",
   "level": "Multistage",
   "title": "Winter temperatures",
   "stem": "Four towns have temperatures $-7$, $2$, $-12$ and $5$ degrees.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "List them from coldest to warmest.",
     "sol": [
      {
       "p": "Order from most negative."
      },
      {
       "w": "$-12, -7$",
       "r": "Negatives first.",
       "m": "M1"
      },
      {
       "w": "$-12, -7, 2, 5$",
       "r": "Then the positives.",
       "m": "A1",
       "rules": [
        [
         "Order on a number line",
         "the number further to the right is the greater one",
         "coldest is furthest left"
        ]
       ],
       "y": "Moving right always adds, so every step right gives a bigger value."
      },
      {
       "k": "The last value is the warmest."
      }
     ],
     "ans": "$-12, -7, 2, 5$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Which is farthest from zero, and how far apart are the coldest and warmest?",
     "sol": [
      {
       "p": "Compare sizes, then count from lowest to highest."
      },
      {
       "w": "$-12$",
       "r": "Its size $12$ is the largest.",
       "m": "M1"
      },
      {
       "f": "[[geo auto 340 120 | arr 0,0 12.6,0 | arr 0,0 -.6,0 | seg 0,-0.15 0,0.15 | seg 0.632,-0.15 0.632,0.15 | name 0.632,-0.65 −12 | seg 1.263,-0.15 1.263,0.15 | seg 1.895,-0.15 1.895,0.15 | seg 2.526,-0.15 2.526,0.15 | seg 3.158,-0.15 3.158,0.15 | seg 3.789,-0.15 3.789,0.15 | name 3.789,-0.65 −7 | seg 4.421,-0.15 4.421,0.15 | seg 5.053,-0.15 5.053,0.15 | seg 5.684,-0.15 5.684,0.15 | seg 6.316,-0.15 6.316,0.15 | seg 6.947,-0.15 6.947,0.15 | seg 7.579,-0.15 7.579,0.15 | seg 8.211,-0.15 8.211,0.15 | name 8.211,-0.65 0 | seg 8.842,-0.15 8.842,0.15 | seg 9.474,-0.15 9.474,0.15 | name 9.474,-0.65 2 | seg 10.105,-0.15 10.105,0.15 | seg 10.737,-0.15 10.737,0.15 | seg 11.368,-0.15 11.368,0.15 | name 11.368,-0.65 5 | seg 12,-0.15 12,0.15 | arr 0.632,0.75 8.211,0.75 | name 4.421,1.25 12 | arr 8.211,1.9 11.368,1.9 | name 9.789,2.4 5 | dash 8.211,0.75 8.211,1.9 | dot 0.632,0 | dot 3.789,0 | dot 9.474,0 | dot 11.368,0]]",
       "c": "Add the distances on the two sides of zero."
      },
      {
       "w": "$12 + 5$",
       "r": "To zero and on.",
       "m": "M1"
      },
      {
       "w": "$17$ degrees",
       "r": "Add.",
       "m": "A1",
       "rules": [
        [
         "Distance on a number line",
         "$|x - c|$ is the distance from $x$ to $c$",
         "from $-12$ to $5$"
        ]
       ],
       "y": "Subtracting gives the gap between the two points, and the bars drop its direction."
      },
      {
       "k": "Twelve below and five above make seventeen."
      }
     ],
     "ans": "$-12$; $17$ degrees"
    }
   ],
   "marks": 5,
   "pages": [
    1,
    3
   ],
   "calc": false
  },
  {
   "id": "d6-b-s-f7",
   "type": "frq",
   "level": "Multistage",
   "title": "A triangle",
   "stem": "A triangle has corners $(-1, 1)$, $(5, 1)$ and $(-1, -4)$.\n\n[[plot -7 7 -7 7 | grid | poly -1,1 5,1 -1,-4 | pt -1,1 n  | pt 5,1 n  | pt -1,-4 s ]]",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find the lengths of its level and upright sides.",
     "sol": [
      {
       "p": "Count across and down through zero."
      },
      {
       "f": "[[plot -3 7 -6 3 | grid | poly -1,1 5,1 -1,-4 | tag -0.5,1 n 1 | tag 2.5,1 n 5 | tag -1,0.5 w 1 | tag -1,-2 w 4]]",
       "c": "Each side crosses an axis, so each length has two parts."
      },
      {
       "w": "Level side $1 + 5 = 6$",
       "r": "From $-1$ to $5$.",
       "m": "M1"
      },
      {
       "w": "Upright side $1 + 4 = 5$",
       "r": "From $1$ down to $-4$.",
       "m": "M1"
      },
      {
       "w": "$6$ and $5$",
       "r": "State them.",
       "m": "A1",
       "rules": [
        [
         "Distance on a number line",
         "$|x - c|$ is the distance from $x$ to $c$",
         "crossing zero"
        ]
       ],
       "y": "Subtracting gives the gap between the two points, and the bars drop its direction."
      },
      {
       "k": "The two sides meet at a right angle."
      }
     ],
     "ans": "$6$ and $5$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find its area.",
     "sol": [
      {
       "p": "Half of base times height."
      },
      {
       "w": "$\\dfrac12 \\times 6 \\times 5$",
       "r": "The two sides are base and height.",
       "m": "M1"
      },
      {
       "w": "$15$",
       "r": "Work it out.",
       "m": "A1",
       "rules": [
        [
         "Area of a triangle",
         "$A = \\dfrac12 bh$",
         "$6$ and $5$"
        ]
       ],
       "y": "A triangle is half of a rectangle with the same base and height."
      },
      {
       "k": "A $6$ by $5$ box holds thirty."
      }
     ],
     "ans": "$15$"
    }
   ],
   "marks": 5,
   "pages": [
    4,
    5
   ],
   "calc": false
  }
 ]
};
