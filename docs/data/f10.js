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
       "ok": false
      },
      {
       "t": "Either leg",
       "fb": "The legs are $a$ and $b$.",
       "ok": false
      },
      {
       "t": "The side next to the right angle",
       "fb": "Sides next to it are legs.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$c$ faces the right angle",
       "r": "The hypotenuse is always the longest side."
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
       "ok": false
      },
      {
       "t": "$10$",
       "fb": "$36 + 64 = 100$.",
       "ok": true
      },
      {
       "t": "$100$",
       "fb": "Take the square root at the end.",
       "ok": false
      },
      {
       "t": "$14$",
       "fb": "The legs are squared before adding.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$c^2 = 6^2 + 8^2 = 100$",
       "r": "Add the squares of the legs."
      },
      {
       "w": "$c = 10$",
       "r": "Take the square root."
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
       "ok": false
      },
      {
       "t": "Nothing is wrong",
       "fb": "The answer would be longer than the hypotenuse.",
       "ok": false
      },
      {
       "t": "They should add $13 + 5$",
       "fb": "Use the squares.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$b^2 = 13^2 - 5^2 = 144$, so $b = 12$",
       "r": "Subtract the known leg squared from the hypotenuse squared."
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
         "w": "$c^2 = 9^2 + 12^2 = 225$",
         "r": "Add the squares of the legs.",
         "m": "M1"
        },
        {
         "w": "$c = 15$ cm",
         "r": "Take the positive square root.",
         "m": "A1"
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
         "w": "$b^2 = 17^2 - 8^2 = 225$",
         "r": "Subtract the known leg squared.",
         "m": "M1"
        },
        {
         "w": "$b = 15$ cm",
         "r": "Take the square root.",
         "m": "A1"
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
         "w": "$d^2 = 24^2 + 10^2 = 676$",
         "r": "The diagonal is the hypotenuse of a right triangle.",
         "m": "M1"
        },
        {
         "w": "$d = 26$ cm",
         "r": "Take the square root.",
         "m": "A1"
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
         "w": "$24 + 10 = 34$ cm",
         "r": "Add the two sides.",
         "m": "M1"
        },
        {
         "w": "$34 - 26 = 8$ cm",
         "r": "Subtract the diagonal.",
         "m": "A1"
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
       "ok": false
      },
      {
       "t": "$5, 10, 12$",
       "fb": "$25 + 100 = 125 \\ne 144$.",
       "ok": false
      },
      {
       "t": "$4, 5, 6$",
       "fb": "$16 + 25 = 41 \\ne 36$.",
       "ok": false
      },
      {
       "t": "$7, 24, 25$",
       "fb": "$49 + 576 = 625$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "f": "[[geo auto | poly 0,0 24,0 24,7 | rt 24,0 0,0 24,7 | side 24,0 0,0 24 | side 24,7 24,0 7 | side 0,0 24,7 25]]",
       "c": ""
      },
      {
       "w": "$7^2 + 24^2 = 625 = 25^2$",
       "r": "Test the two shorter squares against the longest."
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
       "ok": false
      },
      {
       "t": "Multiply $9$ and $40$",
       "fb": "This is not the test.",
       "ok": false
      },
      {
       "t": "Square only the longest side",
       "fb": "Both sides of the equation are needed.",
       "ok": false
      },
      {
       "t": "Find the longest side and use it as $c$",
       "fb": "Then check $a^2 + b^2 = c^2$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "w": "$c = 41$",
       "r": "Choose the longest side as the hypotenuse."
      },
      {
       "w": "$81 + 1600 = 1681 = 41^2$",
       "r": "Compare."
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
       "ok": false
      },
      {
       "t": "Use $3 \\times 4$",
       "fb": "That is not a distance.",
       "ok": false
      },
      {
       "t": "Nothing is wrong",
       "fb": "$7$ is the walk along the grid lines.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[plot -1 7 -1 7 | grid | seg 1,2 4,6 | slope 1,2 4,6 | pt 1,2 w (1, 2) | pt 4,6 n (4, 6)]]",
       "c": "The run is 3 and the rise is 4. The distance is the hypotenuse."
      },
      {
       "w": "$d = \\sqrt{(4-1)^2 + (6-2)^2} = 5$",
       "r": "Use the Pythagorean theorem on the differences."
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
         "f": "[[geo auto | poly 0,0 16,0 16,12 | rt 16,0 0,0 16,12 | side 16,0 0,0 16 | side 16,12 16,0 12 | side 0,0 16,12 20]]",
         "c": "The longest side has to be the hypotenuse."
        },
        {
         "w": "$12^2 + 16^2 = 400$ and $20^2 = 400$",
         "r": "Compare the sum of the squares with the longest side squared.",
         "m": "M1"
        },
        {
         "w": "Yes",
         "r": "The two values are equal.",
         "m": "A1"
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
         "w": "$6^2 + 9^2 = 117$ and $11^2 = 121$",
         "r": "Compare the squares.",
         "m": "M1"
        },
        {
         "w": "No",
         "r": "$117 \\ne 121$.",
         "m": "A1"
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
         "r": "Use the Pythagorean theorem.",
         "m": "M1"
        },
        {
         "w": "$AB = 10$",
         "r": "Take the square root.",
         "m": "A1"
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
   "id": "f10-s-m1",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "Between which two whole numbers is $\\sqrt{70}$?",
   "opts": [
    {
     "t": "$35$ and $36$",
     "fb": "A square root is not half.",
     "ok": false
    },
    {
     "t": "$9$ and $10$",
     "fb": "$9^2 = 81 > 70$.",
     "ok": false
    },
    {
     "t": "$8$ and $9$",
     "fb": "$64 < 70 < 81$.",
     "ok": true
    },
    {
     "t": "$7$ and $8$",
     "fb": "$\\sqrt{64}$ is already $8$.",
     "ok": false
    }
   ],
   "sol": [
    {
     "f": "[[nl 7 10 | √70: {8.367}]]",
     "c": "√70 is between √64 = 8 and √81 = 9."
    },
    {
     "w": "$8^2 = 64$ and $9^2 = 81$",
     "r": "Find the squares on both sides."
    }
   ],
   "marks": 1,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "f10-s-f1",
   "type": "frq",
   "level": "On-level",
   "title": "A ladder",
   "stem": "A ladder $6.5$ m long leans against a wall. Its foot is $2.5$ m from the wall.\n\n[[geo auto | seg -1,0 3.125,0 | seg 2.5,0 2.5,6.72 | bold 0,0 2.5,6 | rt 2.5,0 0,0 2.5,6 | side 2.5,0 0,0 2.5 m | side 2.5,6 2.5,0 h | side 0,0 2.5,6 6.5 m]]",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "How high up the wall does it reach?",
     "sol": [
      {
       "w": "$h^2 + 2.5^2 = 6.5^2$",
       "r": "The ladder is the hypotenuse.",
       "m": "M1"
      },
      {
       "w": "$h^2 = 36$",
       "r": "Subtract the squares.",
       "m": "M1"
      },
      {
       "w": "$h = 6$ m",
       "r": "Take the square root.",
       "m": "A1"
      }
     ],
     "ans": "$6$ m"
    }
   ],
   "marks": 3,
   "pages": [
    3,
    4
   ],
   "calc": true
  },
  {
   "id": "f10-s-f2",
   "type": "frq",
   "level": "Advanced",
   "title": "Three points",
   "stem": "The points are $P(-3, 1)$, $Q(5, 7)$ and $T(8, 3)$.\n\n[[plot -5 11 -2 10 | grid | poly -3,1 5,7 8,3 | pt -3,1 w P | pt 5,7 n Q | pt 8,3 e T]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the length of $PQ$.",
     "sol": [
      {
       "w": "$\\sqrt{8^2 + 6^2}$",
       "r": "Use the distance formula.",
       "m": "M1"
      },
      {
       "w": "$10$",
       "r": "Work out the root.",
       "m": "A1"
      }
     ],
     "ans": "$10$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Show that triangle $PQT$ has a right angle at $Q$.",
     "sol": [
      {
       "w": "$QT = 5$ and $PT = \\sqrt{125}$",
       "r": "Find the other two sides.",
       "m": "M1"
      },
      {
       "w": "$10^2 + 5^2 = 125$",
       "r": "Compare the squares of the sides.",
       "m": "M1"
      },
      {
       "w": "The converse of the theorem gives a right angle at $Q$",
       "r": "State the conclusion.",
       "m": "R1"
      }
     ],
     "ans": "Shown"
    }
   ],
   "marks": 5,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "f10-s-m2",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "The range of $y = \\sqrt{x} + 6$ is",
   "opts": [
    {
     "t": "$y \\ge 6$",
     "fb": "The root is at least $0$.",
     "ok": true
    },
    {
     "t": "all real numbers",
     "fb": "A square root cannot be negative.",
     "ok": false
    },
    {
     "t": "$x \\ge 6$",
     "fb": "That describes $x$, not $y$.",
     "ok": false
    },
    {
     "t": "$y \\ge 0$",
     "fb": "The graph is shifted up.",
     "ok": false
    }
   ],
   "sol": [
    {
     "f": "[[plot -1 10 -1 10 | grid | root 1,0,6 | pt 0,6 nw (0, 6)]]",
     "c": "The lowest point is (0, 6)."
    },
    {
     "w": "$\\sqrt{x} \\ge 0$, so $y \\ge 6$",
     "r": "Add $6$ to the smallest root."
    }
   ],
   "marks": 1,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "f10-s-f3",
   "type": "frq",
   "level": "Advanced",
   "title": "Root meets line",
   "stem": "The curve is $y = \\sqrt{x + 10}$ and the line is $y = x - 2$.",
   "parts": [
    {
     "label": "a",
     "marks": 4,
     "text": "Find where they meet.",
     "sol": [
      {
       "w": "$x + 10 = (x - 2)^2$",
       "r": "Square both sides of the equation.",
       "m": "M1"
      },
      {
       "w": "$x^2 - 5x - 6 = 0$",
       "r": "Collect on one side.",
       "m": "M1"
      },
      {
       "w": "$x = 6$ or $x = -1$; only $6$ works",
       "r": "Check both values in the equation.",
       "m": "R1"
      },
      {
       "w": "$(6, 4)$",
       "r": "Find the value of $y$.",
       "m": "A1"
      },
      {
       "f": "[[plot -12 10 -4 6 | grid | root 1,-10,0 | dash 1,-2 | pt 6,4 se (6, 4)]]",
       "c": ""
      }
     ],
     "ans": "$(6, 4)$"
    }
   ],
   "marks": 4,
   "pages": [
    1,
    2
   ],
   "calc": true
  }
 ]
};
