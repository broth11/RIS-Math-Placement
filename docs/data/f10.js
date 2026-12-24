window.UNITS=window.UNITS||{};
window.UNITS.f10={
 "id": "f10",
 "no": 10,
 "title": "Square Root Functions and Geometry",
 "pages": [
  {
   "n": 1,
   "title": "Graphing square root functions",
   "skills": "Graphing square root functions",
   "topic": "Square root functions",
   "uses": [
    "f8.4"
   ],
   "goal": "Find the domain and range and describe how the graph of $y = \\sqrt{x}$ is moved.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "f10-p1-m1",
     "type": "mcq",
     "kind": "Definition",
     "stem": "The domain of $y = \\sqrt{x}$ is",
     "opts": [
      {
       "t": "$x \\ge 0$",
       "fb": "A negative number has no real square root.",
       "ok": true
      },
      {
       "t": "$y \\ge 0$",
       "fb": "That is the range.",
       "ok": false
      },
      {
       "t": "$x > 0$",
       "fb": "$\\sqrt0 = 0$ is allowed.",
       "ok": false
      },
      {
       "t": "all real numbers",
       "fb": "Negative inputs do not work.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[plot -3 10 -1 4 | grid | root 1,0,0 | pt 0,0 se (0, 0)]]",
       "c": "The graph starts at x = 0 and has no points to the left."
      },
      {
       "w": "The number under the root cannot be negative",
       "r": "State the restriction."
      }
     ],
     "marks": 1
    },
    {
     "id": "f10-p1-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "What is the domain of $y = \\sqrt{x - 5}$?",
     "opts": [
      {
       "t": "$x \\ge 5$",
       "fb": "$x - 5 \\ge 0$.",
       "ok": true
      },
      {
       "t": "$x \\ge 0$",
       "fb": "The inside must be nonnegative.",
       "ok": false
      },
      {
       "t": "$x \\ge -5$",
       "fb": "The inside is $x - 5$.",
       "ok": false
      },
      {
       "t": "$x \\le 5$",
       "fb": "Larger $x$ works.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[plot -1 15 -1 4 | grid | root 1,5,0 | pt 5,0 nw (5, 0)]]",
       "c": "The graph starts at x = 5."
      },
      {
       "w": "$x - 5 \\ge 0$",
       "r": "Set the inside at least $0$."
      }
     ],
     "marks": 1
    },
    {
     "id": "f10-p1-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student says $y = -\\sqrt{x} + 4$ has range $y \\ge 4$. What is true?",
     "opts": [
      {
       "t": "Nothing is wrong",
       "fb": "At $x = 9$, $y = 1$.",
       "ok": false
      },
      {
       "t": "The range is $y \\le 4$",
       "fb": "The minus sign reflects the graph downward.",
       "ok": true
      },
      {
       "t": "The range is all real numbers",
       "fb": "It never goes above $4$.",
       "ok": false
      },
      {
       "t": "The range is $y \\ge 0$",
       "fb": "The graph goes below the axis.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[plot -1 12 -1 6 | grid | root -1,0,4 | pt 0,4 ne (0, 4)]]",
       "c": "The highest point is (0, 4)."
      },
      {
       "w": "$-\\sqrt{x} \\le 0$, so $y \\le 4$",
       "r": "Think about the sign of the root."
      }
     ],
     "marks": 1
    },
    {
     "id": "f10-p1-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Values",
     "stem": "Let $y = \\sqrt{x}$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find $y$ for $x = 0, 4, 25$.",
       "sol": [
        {
         "w": "$0$ and $2$",
         "r": "Take the square root.",
         "m": "A1"
        },
        {
         "w": "$5$",
         "r": "Take the square root of $25$.",
         "m": "A1"
        },
        {
         "f": "[[plot 0 30 0 7 | root 1,0,0 | pt 4,2 se (4, 2) | pt 25,5 se (25, 5)]]",
         "c": ""
        }
       ],
       "ans": "$0, 2, 5$"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "State the range.",
       "sol": [
        {
         "w": "$y \\ge 0$",
         "r": "A square root is never negative.",
         "m": "A1"
        }
       ],
       "ans": "$y \\ge 0$"
      }
     ],
     "marks": 3
    },
    {
     "id": "f10-p1-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Shifted graph",
     "stem": "Let $y = -2\\sqrt{x + 5}$.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "State the domain and range and find $y$ at $x = 11$.",
       "sol": [
        {
         "w": "$x \\ge -5$",
         "r": "The inside is at least $0$.",
         "m": "A1"
        },
        {
         "w": "$y \\le 0$",
         "r": "The factor $-2$ makes outputs zero or negative.",
         "m": "A1"
        },
        {
         "w": "$y = -8$",
         "r": "Put $x = 11$ into the rule.",
         "m": "A1"
        },
        {
         "f": "[[plot -8 14 -10 3 | root -2,-5,0 | pt -5,0 ne (−5, 0) | pt 11,-8 ne (11, −8)]]",
         "c": ""
        }
       ],
       "ans": "$x \\ge -5$, $y \\le 0$, $-8$"
      }
     ],
     "marks": 3
    },
    {
     "id": "f10-p1-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Two moves",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "The graph of $y = \\sqrt{x}$ is moved $3$ units left and $2$ units down. Write the new rule and its range.",
       "sol": [
        {
         "w": "$y = \\sqrt{x + 3} - 2$",
         "r": "Left adds inside; down subtracts outside.",
         "m": "M1"
        },
        {
         "w": "Domain $x \\ge -3$",
         "r": "The inside must be at least $0$.",
         "m": "A1"
        },
        {
         "w": "Range $y \\ge -2$",
         "r": "The lowest output moves down by $2$.",
         "m": "A1"
        }
       ],
       "ans": "$y = \\sqrt{x+3} - 2$, $y \\ge -2$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Where does it cross the $x$-axis?",
       "sol": [
        {
         "w": "$\\sqrt{x + 3} = 2$",
         "r": "Set $y = 0$.",
         "m": "M1"
        },
        {
         "w": "$x = 1$",
         "r": "Square both sides and subtract $3$.",
         "m": "A1"
        },
        {
         "f": "[[plot -5 8 -3 4 | grid | root 1,-3,-2 | fd sqrt(x) | pt -3,-2 e (−3, −2) | pt 1,0 n (1, 0)]]",
         "c": "The dashed curve is y = √x."
        }
       ],
       "ans": "$(1, 0)$"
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
   "title": "Solving square root equations",
   "skills": "Solving square root equations",
   "topic": "Square root functions",
   "uses": [
    1,
    "f9.2"
   ],
   "goal": "Isolate the root, square both sides and check for false solutions.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "f10-p2-m1",
     "type": "mcq",
     "kind": "First step",
     "stem": "To solve $\\sqrt{x - 5} = 4$,",
     "opts": [
      {
       "t": "add $5$ to the right side first",
       "fb": "The $-5$ is under the root.",
       "ok": false
      },
      {
       "t": "take the square root of $4$",
       "fb": "The root is already there.",
       "ok": false
      },
      {
       "t": "square only the left side",
       "fb": "Both sides must change.",
       "ok": false
      },
      {
       "t": "square both sides",
       "fb": "This removes the root.",
       "ok": true
      }
     ],
     "sol": [
      {
       "w": "$x - 5 = 16$",
       "r": "Square both sides."
      }
     ],
     "marks": 1
    },
    {
     "id": "f10-p2-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "How many real solutions does $\\sqrt{x} = -4$ have?",
     "opts": [
      {
       "t": "one, $x = -16$",
       "fb": "$\\sqrt{-16}$ is not real.",
       "ok": false
      },
      {
       "t": "one, $x = 16$",
       "fb": "$\\sqrt{16} = 4$, not $-4$.",
       "ok": false
      },
      {
       "t": "two",
       "fb": "No value works.",
       "ok": false
      },
      {
       "t": "none",
       "fb": "A square root is never negative.",
       "ok": true
      }
     ],
     "sol": [
      {
       "f": "[[plot -2 18 -6 6 | root 1,0,0 | dash 0,-4]]",
       "c": "The graph of y = √x never reaches y = −4."
      },
      {
       "w": "$\\sqrt{x} \\ge 0$",
       "r": "Compare the signs."
      }
     ],
     "marks": 1
    },
    {
     "id": "f10-p2-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student solves $\\sqrt{2x + 3} = x$ and gets $x = 3$ and $x = -1$. What should be checked?",
     "opts": [
      {
       "t": "Both work",
       "fb": "$\\sqrt{1}$ is not $-1$.",
       "ok": false
      },
      {
       "t": "Neither works",
       "fb": "$3$ works.",
       "ok": false
      },
      {
       "t": "$x = 3$ fails",
       "fb": "$\\sqrt9 = 3$.",
       "ok": false
      },
      {
       "t": "$x = -1$ fails: $\\sqrt1 = 1 \\ne -1$",
       "fb": "Squaring can create a false solution.",
       "ok": true
      }
     ],
     "sol": [
      {
       "f": "[[plot -3 6 -3 5 | grid | root 1.4142,-1.5,0 | dash 1,0 | pt 3,3 se (3, 3) | open -1,-1]]",
       "c": "The curve and the line meet only at x = 3. At x = −1 the curve is above the x-axis and the line is below it."
      },
      {
       "w": "$\\sqrt{2(-1) + 3} = 1 \\ne -1$",
       "r": "Put each value back."
      }
     ],
     "marks": 1
    },
    {
     "id": "f10-p2-f1",
     "type": "frq",
     "level": "Basic",
     "title": "One step",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Solve $\\sqrt{x} = 12$.",
       "sol": [
        {
         "w": "$x = 12^2$",
         "r": "Square both sides.",
         "m": "M1"
        },
        {
         "w": "$x = 144$",
         "r": "Work out the square.",
         "m": "A1"
        }
       ],
       "ans": "$144$"
      }
     ],
     "marks": 2
    },
    {
     "id": "f10-p2-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Isolate first",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Solve $\\sqrt{x - 4} + 2 = 8$.",
       "sol": [
        {
         "w": "$\\sqrt{x - 4} = 6$",
         "r": "Subtract $2$.",
         "m": "M1"
        },
        {
         "w": "$x - 4 = 36$",
         "r": "Square both sides.",
         "m": "M1"
        },
        {
         "w": "$x = 40$",
         "r": "Add $4$.",
         "m": "A1"
        }
       ],
       "ans": "$40$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Solve $-3\\sqrt{x} + 10 = 4$.",
       "sol": [
        {
         "w": "$\\sqrt{x} = 2$",
         "r": "Subtract $10$ and divide by $-3$.",
         "m": "M1"
        },
        {
         "w": "$x = 4$",
         "r": "Square both sides.",
         "m": "A1"
        }
       ],
       "ans": "$4$"
      }
     ],
     "marks": 5
    },
    {
     "id": "f10-p2-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Check solutions",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "Solve $\\sqrt{2x + 8} = x$.",
       "sol": [
        {
         "w": "$2x + 8 = x^2$",
         "r": "Square both sides.",
         "m": "M1"
        },
        {
         "w": "$x^2 - 2x - 8 = 0$, so $x = 4$ or $x = -2$",
         "r": "Rearrange and factor.",
         "m": "M1"
        },
        {
         "w": "Check: $\\sqrt{16} = 4$ works; $\\sqrt{4} = 2 \\ne -2$",
         "r": "Put both back in.",
         "m": "R1"
        },
        {
         "w": "$x = 4$",
         "r": "Keep only the true solution.",
         "m": "A1"
        },
        {
         "f": "[[plot -5 8 -4 7 | grid | root 1.4142,-4,0 | dash 1,0 | pt 4,4 se (4, 4)]]",
         "c": "The curve meets the line y = x only at x = 4."
        }
       ],
       "ans": "$x = 4$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Solve $\\sqrt{3x - 1} = \\sqrt{x + 7}$.",
       "sol": [
        {
         "w": "$3x - 1 = x + 7$",
         "r": "Square both sides.",
         "m": "M1"
        },
        {
         "w": "$x = 4$, which gives $\\sqrt{11}$ on both sides",
         "r": "Solve and check.",
         "m": "A1"
        },
        {
         "f": "[[plot -8 10 -1 6 | grid | root 1.7321,0.3333,0 | root 1,-7,0 | pt 4,3.3166 se x = 4]]",
         "c": ""
        }
       ],
       "ans": "$4$"
      }
     ],
     "marks": 6
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 3,
   "title": "The Pythagorean theorem",
   "skills": "The Pythagorean theorem",
   "topic": "Pythagorean theorem",
   "uses": [
    "f6.1"
   ],
   "goal": "Find a missing side of a right triangle, including in three dimensions.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "f10-p3-m1",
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
       "t": "The shortest side",
       "fb": "The shortest side is a leg.",
       "ok": false,
       "y": "A leg is shorter than the side across from the right angle."
      },
      {
       "t": "Either leg",
       "fb": "The legs are $a$ and $b$.",
       "ok": false,
       "y": "Those two letters are the legs."
      },
      {
       "t": "The side next to the right angle",
       "fb": "Sides next to it are legs.",
       "ok": false,
       "y": "The sides that meet at the right angle are the legs."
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
     "id": "f10-p3-m2",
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
       "t": "$100$",
       "fb": "Take the square root at the end.",
       "ok": false,
       "y": "Stopped before taking the square root."
      },
      {
       "t": "$14$",
       "fb": "The legs are squared before adding.",
       "ok": false,
       "y": "Added the sides without squaring them."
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
     "id": "f10-p3-m3",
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
       "t": "Nothing is wrong",
       "fb": "The answer would be longer than the hypotenuse.",
       "ok": false,
       "y": "That sum gives a side longer than the hypotenuse, which a leg cannot be."
      },
      {
       "t": "They should add $13 + 5$",
       "fb": "Use the squares.",
       "ok": false,
       "y": "Adding the squares is right only when the hypotenuse is missing."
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
     "id": "f10-p3-f1",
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
     "id": "f10-p3-f2",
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
         "f": "[[geo auto | poly 0,0 24,0 24,10 0,10 | side 24,0 0,0 24 cm | side 24,10 24,0 10 cm | dash 0,0 24,10 | side 0,0 24,10 d]]",
         "c": ""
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
     "id": "f10-p3-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Inside a box",
     "stem": "A box is $2$ cm by $3$ cm by $6$ cm.\n\n[[solid box 5 4 7 | w 2 cm | d 3 cm | h 6 cm]]",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find the length of the longest diagonal.",
       "sol": [
        {
         "f": "[[geo auto | poly 0,0 3.606,0 3.606,6 | rt 3.606,0 0,0 3.606,6 | side 3.606,0 0,0 √13 cm | side 3.606,6 3.606,0 6 cm | side 0,0 3.606,6 ?]]",
         "c": "The diagonal of the 2 by 3 base is √13 cm. It makes a right angle with the 6 cm edge."
        },
        {
         "w": "Base diagonal $d^2 = 2^2 + 3^2 = 13$",
         "r": "Use the two base sides.",
         "m": "M1"
        },
        {
         "w": "$D^2 = 13 + 6^2 = 49$",
         "r": "Use $d$ and the height as legs.",
         "m": "M1"
        },
        {
         "w": "$D = 7$ cm",
         "r": "Take the square root.",
         "m": "A1"
        }
       ],
       "ans": "$7$ cm"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "A right triangle has legs $\\sqrt{8}$ and $6$. Find the hypotenuse.",
       "sol": [
        {
         "f": "[[geo auto | poly 0,0 6,0 6,2.828 | rt 6,0 0,0 6,2.828 | side 6,0 0,0 6 | side 6,2.828 6,0 √8 | side 0,0 6,2.828 ?]]",
         "c": ""
        },
        {
         "w": "$c^2 = 8 + 36 = 44$",
         "r": "Square the legs.",
         "m": "M1"
        },
        {
         "w": "$c = 2\\sqrt{11}$",
         "r": "Simplify the root.",
         "m": "A1"
        }
       ],
       "ans": "$2\\sqrt{11}$"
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
   "title": "Using the Pythagorean theorem",
   "skills": "Using the Pythagorean theorem",
   "topic": "Pythagorean theorem",
   "uses": [
    3
   ],
   "goal": "Test for right angles and find distances between points.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "f10-p4-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Which side lengths make a right triangle?",
     "opts": [
      {
       "t": "$8, 9, 10$",
       "fb": "$64 + 81 = 145 \\ne 100$.",
       "ok": false,
       "y": "The smaller squares overshoot by a long way, so no angle is a right angle."
      },
      {
       "t": "$5, 10, 12$",
       "fb": "$25 + 100 = 125 \\ne 144$.",
       "ok": false,
       "y": "The smaller squares fall short here, so the angle is wider than a right angle."
      },
      {
       "t": "$4, 5, 6$",
       "fb": "$16 + 25 = 41 \\ne 36$.",
       "ok": false,
       "y": "The two smaller squares come to more than the largest one."
      },
      {
       "t": "$7, 24, 25$",
       "fb": "$49 + 576 = 625$.",
       "ok": true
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
     "id": "f10-p4-m2",
     "type": "mcq",
     "kind": "First step",
     "stem": "To test if $9, 40, 41$ make a right triangle, what should you do first?",
     "opts": [
      {
       "t": "Add all three sides",
       "fb": "A perimeter does not test the angle.",
       "ok": false,
       "y": "A perimeter says nothing about an angle."
      },
      {
       "t": "Multiply $9$ and $40$",
       "fb": "This is not the test.",
       "ok": false,
       "y": "A product of two sides is no part of the test."
      },
      {
       "t": "Square only the longest side",
       "fb": "Both sides of the equation are needed.",
       "ok": false,
       "y": "One square alone has nothing to be compared with."
      },
      {
       "t": "Find the longest side and use it as $c$",
       "fb": "Then check $a^2 + b^2 = c^2$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "The test compares one side with the other two. Decide which side stands alone."
      },
      {
       "w": "$c = 41$",
       "r": "Choose the longest side as the hypotenuse."
      },
      {
       "w": "$81 + 1600 = 1681 = 41^2$",
       "r": "Compare the squares.",
       "rules": [
        [
         "Pythagorean converse",
         "if $a^2 + b^2 = c^2$ for the longest side $c$, the triangle has a right angle",
         "$a = 9$, $b = 40$, $c = 41$"
        ]
       ],
       "y": "Only a right angle makes the squares balance. A wider angle makes $c^2$ too big and a sharper one too small."
      },
      {
       "k": "The difference $41^2 - 40^2$ is $81$, which is $9^2$."
      }
     ],
     "marks": 1
    },
    {
     "id": "f10-p4-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "To find the distance between $(1, 2)$ and $(4, 6)$, a student writes $3 + 4 = 7$. What is wrong?",
     "opts": [
      {
       "t": "Use $\\sqrt{3^2 + 4^2}$",
       "fb": "The distance is the hypotenuse, $5$.",
       "ok": true
      },
      {
       "t": "Use $4^2 - 3^2$",
       "fb": "The distance is a hypotenuse, so add the squares.",
       "ok": false,
       "y": "Subtracting squares is how a leg is found."
      },
      {
       "t": "Use $3 \\times 4$",
       "fb": "That is not a distance.",
       "ok": false,
       "y": "A product of the differences is not a length."
      },
      {
       "t": "Nothing is wrong",
       "fb": "$7$ is the walk along the grid lines.",
       "ok": false,
       "y": "That adds the two differences, which measures the walk round the corner."
      }
     ],
     "sol": [
      {
       "p": "The walk along the grid lines turns a corner. The distance asked for is the straight line."
      },
      {
       "f": "[[plot -1 7 -1 7 | grid | seg 1,2 4,6 | slope 1,2 4,6 | pt 1,2 w (1, 2) | pt 4,6 n (4, 6)]]",
       "c": "The run is 3 and the rise is 4. The distance is the hypotenuse."
      },
      {
       "w": "$\\text{distance} = \\sqrt{(4-1)^2 + (6-2)^2} = 5$",
       "r": "Put the two differences into the theorem.",
       "rules": [
        [
         "Pythagorean theorem",
         "$a^2 + b^2 = c^2$, where $c$ is the hypotenuse",
         "the legs are $3$ and $4$"
        ]
       ],
       "y": "The squares built on the two legs have together the same area as the square on the hypotenuse: $9 + 16 = 25$."
      },
      {
       "k": "The straight line must be shorter than the walk of $7$."
      }
     ],
     "marks": 1
    },
    {
     "id": "f10-p4-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Right or not",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Do $12, 16, 20$ make a right triangle?",
       "sol": [
        {
         "p": "Take the longest side as the possible hypotenuse and see whether the squares balance."
        },
        {
         "f": "[[geo auto | poly 0,0 16,0 16,12 | rt 16,0 0,0 16,12 | side 16,0 0,0 16 | side 16,12 16,0 12 | side 0,0 16,12 20]]",
         "c": "The longest side has to be the hypotenuse."
        },
        {
         "w": "$12^2 + 16^2 = 400$ and $20^2 = 400$",
         "r": "Compare the sum of the squares with the longest side squared.",
         "m": "M1",
         "rules": [
          [
           "Pythagorean converse",
           "if $a^2 + b^2 = c^2$ for the longest side $c$, the triangle has a right angle",
           "$a = 12$, $b = 16$, $c = 20$"
          ]
         ],
         "y": "Only a right angle makes the squares balance. A wider angle makes $c^2$ too big and a sharper one too small."
        },
        {
         "w": "Yes",
         "r": "The two values are equal.",
         "m": "A1"
        },
        {
         "k": "Dividing each side by $4$ gives $3$, $4$, $5$."
        }
       ],
       "ans": "Yes"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Do $6, 9, 11$ make a right triangle?",
       "sol": [
        {
         "p": "Apply the same test: square the two shorter sides and compare with the longest squared."
        },
        {
         "w": "$6^2 + 9^2 = 117$ and $11^2 = 121$",
         "r": "Compare the squares.",
         "m": "M1",
         "rules": [
          [
           "Pythagorean converse",
           "if $a^2 + b^2 = c^2$ for the longest side $c$, the triangle has a right angle",
           "$a = 6$, $b = 9$, $c = 11$"
          ]
         ],
         "y": "Only a right angle makes the squares balance. A wider angle makes $c^2$ too big and a sharper one too small."
        },
        {
         "w": "No",
         "r": "The two values differ.",
         "m": "A1"
        },
        {
         "k": "With a right angle between $6$ and $9$ the third side would be $\\sqrt{117}$, about $10.8$, not $11$."
        }
       ],
       "ans": "No"
      }
     ],
     "marks": 4
    },
    {
     "id": "f10-p4-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Distance on a grid",
     "stem": "Points $A(-2, 1)$ and $B(4, 9)$ are on a grid.\n\n[[plot -6 8 -1 10 | grid | seg -2,1 4,9 | pt -2,1 w A | pt 4,9 e B]]",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find the distance $AB$.",
       "sol": [
        {
         "p": "Turn the slanted segment into a right triangle whose legs follow the grid lines."
        },
        {
         "f": "[[plot -6 8 -1 10 | grid | seg -2,1 4,9 | slope -2,1 4,9 | pt -2,1 w A | pt 4,9 n B]]",
         "c": "AB is the hypotenuse of a right triangle with legs 6 and 8."
        },
        {
         "w": "Horizontal $4 - (-2) = 6$, vertical $9 - 1 = 8$",
         "r": "Find the two legs.",
         "m": "M1"
        },
        {
         "w": "$AB^2 = 6^2 + 8^2 = 100$",
         "r": "Put the legs into the theorem.",
         "m": "M1",
         "rules": [
          [
           "Pythagorean theorem",
           "$a^2 + b^2 = c^2$, where $c$ is the hypotenuse",
           "$a = 6$, $b = 8$, $c = AB$"
          ]
         ],
         "y": "The squares built on the two legs have together the same area as the square on the hypotenuse: $9 + 16 = 25$."
        },
        {
         "w": "$AB = 10$",
         "r": "Take the square root.",
         "m": "A1"
        },
        {
         "k": "It is a $6$, $8$, $10$ triangle, which is $3$, $4$, $5$ doubled."
        }
       ],
       "ans": "$10$ units"
      }
     ],
     "marks": 3
    },
    {
     "id": "f10-p4-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "A triangle on a grid",
     "stem": "The points are $A(1, 7)$, $B(4, 13)$ and $C(6, -5)$.\n\n[[plot -9 17 -6 14 | poly 1,7 4,13 6,-5 | pt 1,7 w A(1, 7) | pt 4,13 e B(4, 13) | pt 6,-5 e C(6, −5)]]",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find the three side lengths exactly.",
       "sol": [
        {
         "w": "$AB = \\sqrt{9 + 36} = \\sqrt{45}$",
         "r": "Use the distance formula.",
         "m": "M1"
        },
        {
         "w": "$AC = \\sqrt{25 + 144} = 13$",
         "r": "Do the same for $AC$.",
         "m": "A1"
        },
        {
         "w": "$BC = \\sqrt{4 + 324} = \\sqrt{328}$",
         "r": "Do the same for $BC$.",
         "m": "A1"
        }
       ],
       "ans": "$\\sqrt{45}$, $13$, $\\sqrt{328}$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Is it a right triangle?",
       "sol": [
        {
         "w": "$45 + 169 = 214 \\ne 328$",
         "r": "Test the two shorter sides against the longest.",
         "m": "M1"
        },
        {
         "w": "No",
         "r": "The converse of the theorem fails.",
         "m": "A1"
        }
       ],
       "ans": "No"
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
   "id": "f10-a-s-m1",
   "type": "mcq",
   "kind": "Domain",
   "stem": "What is the domain of $y = \\sqrt{x - 4} + 1$?",
   "opts": [
    {
     "t": "$x \\ge 1$",
     "fb": "The $1$ outside moves the graph up.",
     "ok": false
    },
    {
     "t": "$x \\ge -4$",
     "fb": "$x - 4 \\ge 0$ gives $x \\ge 4$.",
     "ok": false
    },
    {
     "t": "all real numbers",
     "fb": "A square root needs $x - 4 \\ge 0$.",
     "ok": false
    },
    {
     "t": "$x \\ge 4$",
     "fb": "The inside of a square root cannot be negative.",
     "ok": true
    }
   ],
   "sol": [
    {
     "w": "$x - 4 \\ge 0$, so $x \\ge 4$",
     "r": "The inside must be zero or more."
    }
   ],
   "marks": 1,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "f10-a-s-m2",
   "type": "mcq",
   "kind": "Solve",
   "stem": "What is the solution of $\\sqrt{x + 5} = 6$?",
   "opts": [
    {
     "t": "$x = 41$",
     "fb": "Subtract $5$ after squaring.",
     "ok": false
    },
    {
     "t": "$x = 7$",
     "fb": "The square of $6$ is $36$.",
     "ok": false
    },
    {
     "t": "$x = 31$",
     "fb": "$\\sqrt{36} = 6$.",
     "ok": true
    },
    {
     "t": "$x = 1$",
     "fb": "Square both sides first.",
     "ok": false
    }
   ],
   "sol": [
    {
     "w": "$x + 5 = 36$, so $x = 31$",
     "r": "Square both sides, then subtract $5$."
    }
   ],
   "marks": 1,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "f10-a-s-m3",
   "type": "mcq",
   "kind": "Hypotenuse",
   "stem": "A right triangle has legs $9$ cm and $40$ cm. The hypotenuse is\n\n[[geo auto 200 150 | poly 0,0 8,0 0,3 | rt 0,0 8,0 0,3 | side 8,0 0,0 40 cm | side 0,0 0,3 9 cm | side 0,3 8,0 c]]",
   "opts": [
    {
     "t": "$41$ cm",
     "fb": "$81 + 1600 = 1681 = 41^2$.",
     "ok": true
    },
    {
     "t": "$1681$ cm",
     "fb": "Take the square root.",
     "ok": false,
     "y": "Stopped before taking the square root."
    },
    {
     "t": "$31$ cm",
     "fb": "The legs are not subtracted.",
     "ok": false,
     "y": "Took the difference of the legs."
    },
    {
     "t": "$49$ cm",
     "fb": "The legs are not added.",
     "ok": false,
     "y": "Added the two legs together."
    }
   ],
   "sol": [
    {
     "p": "The hypotenuse faces the right angle, so square the legs and add."
    },
    {
     "w": "$c^2 = 9^2 + 40^2 = 1681$",
     "r": "Add the squares of the legs.",
     "rules": [
      [
       "Pythagorean theorem",
       "$a^2 + b^2 = c^2$, where $c$ is the hypotenuse",
       "$a = 9$, $b = 40$"
      ]
     ],
     "y": "The squares built on the two legs have together the same area as the square on the hypotenuse: $9 + 16 = 25$."
    },
    {
     "w": "$c = 41$",
     "r": "Take the square root."
    },
    {
     "k": "It is longer than $40$ and shorter than $9 + 40$."
    }
   ],
   "marks": 1,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "f10-a-s-m4",
   "type": "mcq",
   "kind": "Ladder",
   "stem": "A ladder $5$ m long leans on a wall. Its foot is $1.4$ m from the wall. How high up the wall does it reach?\n\n[[geo auto 150 190 | poly 0,0 2,0 0,7 | rt 0,0 2,0 0,7 | side 2,0 0,0 1.4 m | side 0,7 2,0 5 m | side 0,0 0,7 h]]",
   "opts": [
    {
     "t": "$5.2$ m",
     "fb": "The ladder is the hypotenuse, so subtract.",
     "ok": false,
     "y": "Added where a leg is wanted."
    },
    {
     "t": "$3.6$ m",
     "fb": "The sides are not subtracted.",
     "ok": false,
     "y": "Subtracted the lengths instead of the squares."
    },
    {
     "t": "$4.8$ m",
     "fb": "$25 - 1.96 = 23.04 = 4.8^2$.",
     "ok": true
    },
    {
     "t": "$23.04$ m",
     "fb": "Take the square root.",
     "ok": false,
     "y": "Stopped at the square of the height."
    }
   ],
   "sol": [
    {
     "p": "The ladder faces the right angle between wall and ground, so it is the hypotenuse."
    },
    {
     "w": "$h^2 = 5^2 - 1.4^2 = 23.04$",
     "r": "Subtract the square of the known leg.",
     "rules": [
      [
       "Pythagorean theorem",
       "$a^2 + b^2 = c^2$, where $c$ is the hypotenuse",
       "$c = 5$, $a = 1.4$"
      ]
     ],
     "y": "The squares built on the two legs have together the same area as the square on the hypotenuse: $9 + 16 = 25$."
    },
    {
     "w": "$h = 4.8$",
     "r": "Take the square root."
    },
    {
     "k": "The height is less than the length of the ladder."
    }
   ],
   "marks": 1,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "f10-a-s-f1",
   "type": "frq",
   "level": "On-level",
   "title": "Graph a root",
   "stem": "The function is $f(x) = \\sqrt{x + 2}$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Complete a table for $x = -2, -1, 2, 7$.",
     "sol": [
      {
       "w": "$\\sqrt0, \\sqrt1, \\sqrt4, \\sqrt9$",
       "r": "Substitute each $x$ into the rule.",
       "m": "M1"
      },
      {
       "w": "$0, 1, 2, 3$",
       "r": "Take the square roots.",
       "m": "A1"
      }
     ],
     "ans": "$0, 1, 2, 3$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Sketch the graph and give its range.",
     "sol": [
      {
       "w": "[[plot -4 9 -2 5 | grid | root 1,-2,0 | pt -2,0 s (−2, 0) | pt -1,1 nw (−1, 1) | pt 2,2 n (2, 2) | pt 7,3 n (7, 3)]]",
       "r": "Plot the points and join them with a curve.",
       "m": "M1"
      },
      {
       "w": "$y \\ge 0$",
       "r": "A square root is never negative.",
       "m": "A1"
      }
     ],
     "ans": "$y \\ge 0$"
    }
   ],
   "marks": 4,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "f10-a-s-f2",
   "type": "frq",
   "level": "On-level",
   "title": "Check the answers",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Solve $\\sqrt{2x + 3} = x$.",
     "sol": [
      {
       "w": "$2x + 3 = x^2$",
       "r": "Square both sides.",
       "m": "M1"
      },
      {
       "w": "$x^2 - 2x - 3 = 0$, so $x = 3$ or $x = -1$",
       "r": "Factor the equation.",
       "m": "A1"
      },
      {
       "w": "$x = 3$ only",
       "r": "$\\sqrt1 = 1$, not $-1$, so $x = -1$ fails.",
       "m": "A1"
      }
     ],
     "ans": "$x = 3$"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "Explain why $\\sqrt{x} = -2$ has no solution.",
     "sol": [
      {
       "w": "A square root is never negative",
       "r": "The left side is $0$ or more.",
       "m": "R1"
      }
     ],
     "ans": "no solution"
    }
   ],
   "marks": 4,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "f10-a-s-f3",
   "type": "frq",
   "level": "On-level",
   "title": "Is it a right triangle",
   "stem": "A triangle has sides $8$ cm, $15$ cm and $17$ cm.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Show that it is a right triangle.",
     "sol": [
      {
       "p": "Test whether the two shorter squares add up to the longest one."
      },
      {
       "w": "$8^2 + 15^2 = 64 + 225 = 289$",
       "r": "Add the squares of the two shorter sides.",
       "m": "M1",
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
       "w": "$17^2 = 289$, so yes",
       "r": "It equals the square of the longest side.",
       "m": "R1"
      },
      {
       "k": "Working backwards, $289 - 225 = 64 = 8^2$."
      }
     ],
     "ans": "Yes"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find its area.",
     "sol": [
      {
       "p": "The two shorter sides meet at the right angle, so one is the base and the other the height."
      },
      {
       "w": "$\\dfrac12 \\times 8 \\times 15$",
       "r": "Use the legs as base and height.",
       "m": "M1",
       "rules": [
        [
         "Area of a triangle",
         "$A = \\dfrac12 bh$",
         "base $8$, height $15$"
        ]
       ],
       "y": "A triangle is half of a rectangle with the same base and height."
      },
      {
       "w": "$60$ cm²",
       "r": "Work out the value.",
       "m": "A1"
      },
      {
       "k": "Half of an $8$ by $15$ rectangle of area $120$ is $60$."
      }
     ],
     "ans": "$60$ cm²"
    }
   ],
   "marks": 4,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "f10-a-s-f4",
   "type": "frq",
   "level": "On-level",
   "title": "A screen",
   "stem": "A screen is $32$ inches wide and $24$ inches tall.\n\n[[geo auto 220 170 | poly 0,0 8,0 8,6 0,6 | dash 0,0 8,6 | side 8,0 0,0 32 | side 0,6 0,0 24]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the length of its diagonal.",
     "sol": [
      {
       "p": "The diagonal splits the screen into two right triangles."
      },
      {
       "w": "$d^2 = 32^2 + 24^2 = 1600$",
       "r": "Let $d$ be the diagonal, the hypotenuse.",
       "m": "M1",
       "rules": [
        [
         "Pythagorean theorem",
         "$a^2 + b^2 = c^2$, where $c$ is the hypotenuse",
         "$a = 32$, $b = 24$"
        ]
       ],
       "y": "The squares built on the two legs have together the same area as the square on the hypotenuse: $9 + 16 = 25$."
      },
      {
       "w": "$d = 40$ inches",
       "r": "Take the square root.",
       "m": "A1"
      },
      {
       "f": "[[geo auto 220 170 | poly 0,0 8,0 8,6 0,6 | dash 0,0 8,6 | side 8,0 0,0 32 | side 0,6 0,0 24 | name 3.2,3.2 d = 40]]",
       "c": ""
      },
      {
       "k": "The sides $32$, $24$, $40$ are $3$, $4$, $5$ with each side taken $8$ times."
      }
     ],
     "ans": "$40$ inches"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "A second screen has a diagonal of $50$ inches and is $40$ inches wide. Which screen has the greater area?",
     "sol": [
      {
       "p": "Find the missing side of the second screen, then compare the two areas."
      },
      {
       "w": "height $= \\sqrt{2500 - 1600} = 30$ and area $1200$",
       "r": "Find the missing side.",
       "m": "M1",
       "rules": [
        [
         "Pythagorean theorem",
         "$a^2 + b^2 = c^2$, where $c$ is the hypotenuse",
         "$c = 50$, $a = 40$"
        ]
       ],
       "y": "The squares built on the two legs have together the same area as the square on the hypotenuse: $9 + 16 = 25$."
      },
      {
       "w": "The second screen",
       "r": "$1200$ is more than $32 \\times 24 = 768$.",
       "m": "R1"
      },
      {
       "k": "The sides $30$, $40$, $50$ form a right triangle."
      }
     ],
     "ans": "the second screen"
    }
   ],
   "marks": 4,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "f10-a-s-f5",
   "type": "frq",
   "level": "Multistage",
   "title": "A falling object",
   "stem": "The time $t$ seconds for a ball to fall $h$ meters is $t = \\sqrt{\\dfrac{h}{5}}$.\n\n[[plot 0 100 0 6 | fn (x/5)^0.5 ; 0 100 | xl height h (m) | yl time t (s)]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "How long does a ball take to fall $80$ m?",
     "sol": [
      {
       "w": "$t = \\sqrt{\\dfrac{80}{5}} = \\sqrt{16}$",
       "r": "Substitute $h = 80$.",
       "m": "M1"
      },
      {
       "w": "$4$ seconds",
       "r": "Take the square root.",
       "m": "A1"
      }
     ],
     "ans": "$4$ s"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "From what height does it take $3$ seconds?",
     "sol": [
      {
       "w": "$3 = \\sqrt{\\dfrac h5}$, so $9 = \\dfrac h5$",
       "r": "Square both sides.",
       "m": "M1"
      },
      {
       "w": "$h = 45$ m",
       "r": "Multiply by $5$.",
       "m": "A1"
      }
     ],
     "ans": "$45$ m"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "How many times greater must the height be to double the time?",
     "sol": [
      {
       "w": "$\\sqrt{\\dfrac{kh}{5}} = 2 \\sqrt{\\dfrac h5}$",
       "r": "Put the factor inside the root.",
       "m": "M1"
      },
      {
       "w": "$k = 4$ times",
       "r": "Square both sides.",
       "m": "A1"
      }
     ],
     "ans": "$4$ times"
    }
   ],
   "marks": 6,
   "pages": [
    1,
    2
   ],
   "calc": true
  },
  {
   "id": "f10-a-s-f6",
   "type": "frq",
   "level": "Multistage",
   "title": "A path round a pond",
   "stem": "A square pond has sides of $12$ m. A path goes straight across from one corner to the opposite corner.\n\n[[geo auto 180 160 | poly 0,0 6,0 6,6 0,6 | dash 0,0 6,6 | side 6,0 0,0 12 m]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the length of the path as a radical.",
     "sol": [
      {
       "w": "$d^2 = 12^2 + 12^2 = 288$",
       "r": "The diagonal is the hypotenuse.",
       "m": "M1"
      },
      {
       "w": "$d = 12\\sqrt2$ m",
       "r": "Simplify $\\sqrt{288} = \\sqrt{144 \\cdot 2}$.",
       "m": "A1"
      }
     ],
     "ans": "$12\\sqrt2$ m"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "How much shorter is it than walking along two sides? Round to the nearest tenth.",
     "sol": [
      {
       "w": "$24 - 12\\sqrt2$",
       "r": "Subtract the path from the two sides.",
       "m": "M1"
      },
      {
       "w": "$7.0$ m",
       "r": "Work out the value.",
       "m": "A1"
      }
     ],
     "ans": "$7.0$ m"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "A second square has a diagonal of $20$ m. What is its area?",
     "sol": [
      {
       "w": "$2s^2 = 400$",
       "r": "Use $s^2 + s^2 = d^2$.",
       "m": "M1"
      },
      {
       "w": "$200$ m²",
       "r": "The area is $s^2$.",
       "m": "A1"
      }
     ],
     "ans": "$200$ m²"
    }
   ],
   "marks": 6,
   "pages": [
    3,
    4
   ],
   "calc": true
  }
 ],
 "setb": [
  {
   "id": "f10-b-s-m1",
   "type": "mcq",
   "kind": "Match the graph",
   "stem": "Which graph is $y = \\sqrt{x - 1} + 2$?\n\n[[plot -2 8 -1 7 | grid | root 1,1,2 | @ 1,2 5,4]]",
   "opts": [
    {
     "t": "The graph shown, which starts at $(1, 2)$",
     "fb": "The graph of $\\sqrt x$ moves $1$ right and $2$ up.",
     "ok": true
    },
    {
     "t": "A graph that starts at $(1, -2)$",
     "fb": "$+2$ moves up.",
     "ok": false
    },
    {
     "t": "A graph that starts at $(-1, 2)$",
     "fb": "$x - 1$ moves right, not left.",
     "ok": false
    },
    {
     "t": "A graph that starts at $(2, 1)$",
     "fb": "The $1$ is horizontal and the $2$ is vertical.",
     "ok": false
    }
   ],
   "sol": [
    {
     "w": "Start point is $(1, 2)$",
     "r": "At $x = 1$ the square root is zero."
    }
   ],
   "marks": 1,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "f10-b-s-m2",
   "type": "mcq",
   "kind": "Extra solution",
   "stem": "How many solutions does $\\sqrt{x - 3} = -4$ have?",
   "opts": [
    {
     "t": "none",
     "fb": "A square root is never negative.",
     "ok": true
    },
    {
     "t": "two",
     "fb": "A square root gives one value.",
     "ok": false
    },
    {
     "t": "one, $x = -13$",
     "fb": "The inside cannot be negative.",
     "ok": false
    },
    {
     "t": "one, $x = 19$",
     "fb": "$\\sqrt{16} = 4$, not $-4$.",
     "ok": false
    }
   ],
   "sol": [
    {
     "w": "A square root is at least $0$",
     "r": "The left side cannot be $-4$."
    }
   ],
   "marks": 1,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "f10-b-s-m3",
   "type": "mcq",
   "kind": "Missing leg",
   "stem": "A right triangle has a hypotenuse of $25$ cm and one leg of $7$ cm. The other leg is\n\n[[geo auto 200 150 | poly 0,0 8,0 0,3 | rt 0,0 8,0 0,3 | side 8,0 0,0 x | side 0,0 0,3 7 cm | side 0,3 8,0 25 cm]]",
   "opts": [
    {
     "t": "$576$ cm",
     "fb": "Take the square root.",
     "ok": false,
     "y": "Forgot the square root."
    },
    {
     "t": "$24$ cm",
     "fb": "$625 - 49 = 576 = 24^2$.",
     "ok": true
    },
    {
     "t": "$26$ cm",
     "fb": "The hypotenuse is the longest side.",
     "ok": false,
     "y": "A leg cannot be longer than the hypotenuse."
    },
    {
     "t": "$18$ cm",
     "fb": "The sides are not subtracted.",
     "ok": false,
     "y": "Subtracted the lengths without squaring."
    }
   ],
   "sol": [
    {
     "p": "The unknown side is a leg, so subtract the known leg squared from the hypotenuse squared."
    },
    {
     "w": "$x^2 = 25^2 - 7^2 = 576$",
     "r": "Subtract the squares.",
     "rules": [
      [
       "Pythagorean theorem",
       "$a^2 + b^2 = c^2$, where $c$ is the hypotenuse",
       "$c = 25$, $a = 7$"
      ]
     ],
     "y": "The squares built on the two legs have together the same area as the square on the hypotenuse: $9 + 16 = 25$."
    },
    {
     "w": "$x = 24$",
     "r": "Take the square root."
    },
    {
     "k": "Adding back, $49 + 576 = 625$."
    }
   ],
   "marks": 1,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "f10-b-s-m4",
   "type": "mcq",
   "kind": "Which is right",
   "stem": "Which set of side lengths gives a right triangle?",
   "opts": [
    {
     "t": "$6, 7, 9$",
     "fb": "$36 + 49 = 85$, but $9^2 = 81$.",
     "ok": false,
     "y": "The sum of the smaller squares is a little too big here."
    },
    {
     "t": "$10, 11, 14$",
     "fb": "$100 + 121 = 221$, but $14^2 = 196$.",
     "ok": false,
     "y": "These squares do not balance, the sum being too large."
    },
    {
     "t": "$12, 35, 37$",
     "fb": "$144 + 1225 = 1369 = 37^2$.",
     "ok": true
    },
    {
     "t": "$5, 9, 11$",
     "fb": "$25 + 81 = 106$, but $11^2 = 121$.",
     "ok": false,
     "y": "The two smaller squares fall short."
    }
   ],
   "sol": [
    {
     "p": "Test each set by comparing the two shorter squares with the longest."
    },
    {
     "w": "$12^2 + 35^2 = 1369 = 37^2$",
     "r": "Test the two shorter sides against the longest.",
     "rules": [
      [
       "Pythagorean converse",
       "if $a^2 + b^2 = c^2$ for the longest side $c$, the triangle has a right angle",
       "$a = 12$, $b = 35$, $c = 37$"
      ]
     ],
     "y": "Only a right angle makes the squares balance. A wider angle makes $c^2$ too big and a sharper one too small."
    },
    {
     "k": "The difference $1369 - 1225 = 144$ is $12^2$."
    }
   ],
   "marks": 1,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "f10-b-s-f1",
   "type": "frq",
   "level": "On-level",
   "title": "Read a graph",
   "stem": "The graph shows $f(x) = \\sqrt{x} - 2$.\n\n[[plot -1 17 -3 3 | grid | fn x^0.5-2 ; 0 16 | pt 0,-2 e (0, −2) | pt 4,0 nw (4, 0) | pt 16,2 n (16, 2)]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write the domain and range.",
     "sol": [
      {
       "w": "$x \\ge 0$",
       "r": "The inside of the root cannot be negative.",
       "m": "A1"
      },
      {
       "w": "$y \\ge -2$",
       "r": "The smallest value is $-2$ at $x = 0$.",
       "m": "A1"
      }
     ],
     "ans": "$x \\ge 0$, $y \\ge -2$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Solve $\\sqrt x - 2 = 3$.",
     "sol": [
      {
       "w": "$\\sqrt x = 5$",
       "r": "Add $2$.",
       "m": "M1"
      },
      {
       "w": "$x = 25$",
       "r": "Square both sides.",
       "m": "A1"
      }
     ],
     "ans": "$x = 25$"
    }
   ],
   "marks": 4,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "f10-b-s-f2",
   "type": "frq",
   "level": "On-level",
   "title": "Two roots",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Solve $\\sqrt{3x - 2} = \\sqrt{x + 8}$.",
     "sol": [
      {
       "w": "$3x - 2 = x + 8$",
       "r": "Square both sides.",
       "m": "M1"
      },
      {
       "w": "$x = 5$",
       "r": "Solve the linear equation.",
       "m": "A1"
      },
      {
       "w": "$\\sqrt{13} = \\sqrt{13}$",
       "r": "Check that both insides are not negative.",
       "m": "R1"
      }
     ],
     "ans": "$x = 5$"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "Find the value of $\\sqrt{3x - 2}$ when $x = 6$.",
     "sol": [
      {
       "w": "$\\sqrt{16} = 4$",
       "r": "Substitute $x = 6$.",
       "m": "A1"
      }
     ],
     "ans": "$4$"
    }
   ],
   "marks": 4,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "f10-b-s-f3",
   "type": "frq",
   "level": "On-level",
   "title": "Distance on a grid",
   "stem": "The points $A(-2, 1)$ and $B(4, 9)$ are on a coordinate plane.\n\n[[plot -4 8 -1 11 | grid | seg -2,1 4,9 cc | dash 0,1 | pt -2,1 sw A | pt 4,9 ne B | guide -2,1 4,1 | guide 4,1 4,9]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the horizontal and vertical distances from $A$ to $B$.",
     "sol": [
      {
       "p": "Move across and then up, and measure each move with the coordinates."
      },
      {
       "w": "Horizontal $4 - (-2) = 6$",
       "r": "Subtract the $x$-values.",
       "m": "A1"
      },
      {
       "w": "Vertical $9 - 1 = 8$",
       "r": "Subtract the $y$-values.",
       "m": "A1"
      },
      {
       "k": "Counting grid squares gives the same $6$ and $8$."
      }
     ],
     "ans": "$6$ and $8$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the distance $AB$.",
     "sol": [
      {
       "p": "The two distances are the legs of a right triangle, and $AB$ is its hypotenuse."
      },
      {
       "w": "$AB^2 = 6^2 + 8^2 = 100$",
       "r": "Add the squares of the two distances.",
       "m": "M1",
       "rules": [
        [
         "Pythagorean theorem",
         "$a^2 + b^2 = c^2$, where $c$ is the hypotenuse",
         "$a = 6$, $b = 8$, $c = AB$"
        ]
       ],
       "y": "The squares built on the two legs have together the same area as the square on the hypotenuse: $9 + 16 = 25$."
      },
      {
       "w": "$AB = 10$",
       "r": "Take the square root.",
       "m": "A1"
      },
      {
       "k": "The straight route is shorter than $6 + 8 = 14$."
      }
     ],
     "ans": "$10$"
    }
   ],
   "marks": 4,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "f10-b-s-f4",
   "type": "frq",
   "level": "On-level",
   "title": "A short cut",
   "stem": "A park is a rectangle $60$ m by $45$ m. Ming walks straight across from one corner to the opposite corner.\n\n[[geo auto 220 170 | poly 0,0 8,0 8,6 0,6 | dash 0,0 8,6 | side 8,0 0,0 60 m | side 0,6 0,0 45 m]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "How long is the path across?",
     "sol": [
      {
       "p": "The path is the diagonal of the rectangle, a hypotenuse."
      },
      {
       "w": "$d^2 = 60^2 + 45^2 = 5625$",
       "r": "Let $d$ be the length of the path.",
       "m": "M1",
       "rules": [
        [
         "Pythagorean theorem",
         "$a^2 + b^2 = c^2$, where $c$ is the hypotenuse",
         "$a = 60$, $b = 45$"
        ]
       ],
       "y": "The squares built on the two legs have together the same area as the square on the hypotenuse: $9 + 16 = 25$."
      },
      {
       "w": "$d = 75$ m",
       "r": "Take the square root.",
       "m": "A1"
      },
      {
       "f": "[[geo auto 220 170 | poly 0,0 8,0 8,6 0,6 | dash 0,0 8,6 | side 8,0 0,0 60 m | side 0,6 0,0 45 m | name 3,3.2 d = 75 m]]",
       "c": ""
      },
      {
       "k": "It is $3$, $4$, $5$ scaled by $15$."
      }
     ],
     "ans": "$75$ m"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "How much shorter is it than walking along two sides?",
     "sol": [
      {
       "p": "Compare the walk along two edges with the straight path."
      },
      {
       "w": "$60 + 45 - 75$",
       "r": "Subtract the path from the two sides.",
       "m": "M1"
      },
      {
       "w": "$30$ m",
       "r": "Work out the value.",
       "m": "A1"
      },
      {
       "k": "The walk along the edges is $105$ m, and $105 - 30 = 75$."
      }
     ],
     "ans": "$30$ m"
    }
   ],
   "marks": 4,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "f10-b-s-f5",
   "type": "frq",
   "level": "Multistage",
   "title": "A swinging pendulum",
   "stem": "The time $T$ seconds for one swing of a pendulum of length $L$ meters is about $T = 2\\sqrt{L}$.\n\n[[plot 0 10 0 7 | fn 2*x^0.5 ; 0 9 | xl length L (m) | yl time T (s)]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find $T$ when $L = 2.25$.",
     "sol": [
      {
       "w": "$T = 2\\sqrt{2.25}$",
       "r": "Substitute $L = 2.25$.",
       "m": "M1"
      },
      {
       "w": "$3$ seconds",
       "r": "$\\sqrt{2.25} = 1.5$.",
       "m": "A1"
      }
     ],
     "ans": "$3$ s"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "What length gives $T = 5$?",
     "sol": [
      {
       "w": "$\\sqrt L = 2.5$",
       "r": "Divide by $2$.",
       "m": "M1"
      },
      {
       "w": "$L = 6.25$ m",
       "r": "Square both sides.",
       "m": "A1"
      }
     ],
     "ans": "$6.25$ m"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "If $L$ is made $9$ times longer, how does $T$ change?",
     "sol": [
      {
       "w": "$2\\sqrt{9L} = 3 \\cdot 2\\sqrt L$",
       "r": "Take the $9$ out of the root.",
       "m": "M1"
      },
      {
       "w": "$T$ becomes $3$ times longer",
       "r": "The factor is the square root of $9$.",
       "m": "A1"
      }
     ],
     "ans": "$3$ times"
    }
   ],
   "marks": 6,
   "pages": [
    1,
    2
   ],
   "calc": true
  },
  {
   "id": "f10-b-s-f6",
   "type": "frq",
   "level": "Multistage",
   "title": "A ramp",
   "stem": "A ramp rises $1.5$ m over a horizontal distance of $8$ m.\n\n[[geo auto 240 130 | poly 0,0 8,0 8,1.5 | rt 8,0 0,0 8,1.5 | side 0,0 8,0 8 m | side 8,0 8,1.5 1.5 m]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the length of the ramp to the nearest tenth.",
     "sol": [
      {
       "w": "$c^2 = 8^2 + 1.5^2 = 66.25$",
       "r": "Use the Pythagorean theorem.",
       "m": "M1"
      },
      {
       "w": "$c \\approx 8.1$ m",
       "r": "Take the square root.",
       "m": "A1"
      }
     ],
     "ans": "$8.1$ m"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "A second ramp is $10$ m long and rises $1.5$ m. How far does it go horizontally?",
     "sol": [
      {
       "w": "$x^2 = 10^2 - 1.5^2 = 97.75$",
       "r": "Subtract the rise squared.",
       "m": "M1"
      },
      {
       "w": "$x \\approx 9.9$ m",
       "r": "Take the square root.",
       "m": "A1"
      }
     ],
     "ans": "$9.9$ m"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "A safe ramp rises at most $1$ m for every $12$ m of horizontal distance. Is the first ramp safe?",
     "sol": [
      {
       "w": "$\\dfrac{1.5}{8} \\approx 0.19$ and $\\dfrac1{12} \\approx 0.08$",
       "r": "Compare the slopes.",
       "m": "M1"
      },
      {
       "w": "No",
       "r": "The ramp is steeper than allowed.",
       "m": "R1"
      }
     ],
     "ans": "No"
    }
   ],
   "marks": 6,
   "pages": [
    3,
    4
   ],
   "calc": true
  }
 ]
};
