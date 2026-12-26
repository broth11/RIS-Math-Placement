window.UNITS=window.UNITS||{};
window.UNITS.g8={
 "id": "g8",
 "no": 8,
 "title": "Circles and Area",
 "pages": [
  {
   "n": 1,
   "title": "Circles and circumference",
   "skills": "Circumference of a circle",
   "topic": "Circles and area",
   "uses": [],
   "goal": "Find the distance round a circle, and work back from it. Use $3.14$ for $\\pi$.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "g8-p1-m1",
     "type": "mcq",
     "kind": "Circumference",
     "stem": "A circle has diameter $9$ cm. What is its circumference? Use $\\pi \\approx 3.14$.\n\n[[geo auto | circ 0,0 3 | dot 0,0 | seg -3,0 3,0 | side -3,0 3,0 9 cm]]",
     "opts": [
      {
       "t": "$28.26$ cm",
       "fb": "$3.14 \\times 9 = 28.26$.",
       "ok": true
      },
      {
       "t": "$14.13$ cm",
       "fb": "That is only half of the way round.",
       "ok": false,
       "y": "Used the radius once."
      },
      {
       "t": "$56.52$ cm",
       "fb": "The diameter is already two radii.",
       "ok": false,
       "y": "Doubled the diameter."
      },
      {
       "t": "$63.585$ cm",
       "fb": "That is the space inside.",
       "ok": false,
       "y": "Found the area."
      }
     ],
     "sol": [
      {
       "p": "The diameter is given, so multiply it by $\\pi$."
      },
      {
       "w": "$3.14 \\times 9 = 28.26$ cm",
       "r": "Multiply.",
       "rules": [
        [
         "Circumference",
         "$C = \\pi d = 2\\pi r$",
         "$d = 9$"
        ]
       ],
       "y": "$\\pi$ is the number of diameters that fit once round any circle."
      },
      {
       "k": "The answer is a little more than three diameters."
      }
     ],
     "marks": 1
    },
    {
     "id": "g8-p1-m2",
     "type": "mcq",
     "kind": "From the radius",
     "stem": "The radius of a circle is $11$ m. Which is its circumference?\n\n[[geo auto | circ 0,0 3 | dot 0,0 | side 0,0 3,0 11 m]]",
     "opts": [
      {
       "t": "$34.54$ m",
       "fb": "Use the diameter, not the radius.",
       "ok": false,
       "y": "Multiplied $\\pi$ by the radius only."
      },
      {
       "t": "$22$ m",
       "fb": "That is the diameter.",
       "ok": false,
       "y": "Forgot $\\pi$."
      },
      {
       "t": "$379.94$ m",
       "fb": "That is the area.",
       "ok": false,
       "y": "Squared the radius."
      },
      {
       "t": "$69.08$ m",
       "fb": "$2 \\times 3.14 \\times 11 = 69.08$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Double the radius, then multiply by $\\pi$."
      },
      {
       "w": "$2 \\times 3.14 \\times 11 = 69.08$ m",
       "r": "Work it out.",
       "rules": [
        [
         "Circumference",
         "$C = \\pi d = 2\\pi r$",
         "$r = 11$"
        ]
       ],
       "y": "$\\pi$ is the number of diameters that fit once round any circle."
      },
      {
       "k": "The diameter is $22$ and three of those is about $66$."
      }
     ],
     "marks": 1
    },
    {
     "id": "g8-p1-m3",
     "type": "mcq",
     "kind": "Back to the diameter",
     "stem": "The circumference of a circle is $50.24$ cm. What is its diameter?\n\n[[geo auto | circ 0,0 3 | dot 0,0 | name 0,-1 C = 50.24 cm]]",
     "opts": [
      {
       "t": "$16$ cm",
       "fb": "$50.24 \\div 3.14 = 16$.",
       "ok": true
      },
      {
       "t": "$25.12$ cm",
       "fb": "Divide by $\\pi$, not by $2$.",
       "ok": false,
       "y": "Divided by two."
      },
      {
       "t": "$8$ cm",
       "fb": "That is the radius.",
       "ok": false,
       "y": "Halved the answer."
      },
      {
       "t": "$157.75$ cm",
       "fb": "The diameter is shorter than the circumference.",
       "ok": false,
       "y": "Multiplied by $\\pi$."
      }
     ],
     "sol": [
      {
       "p": "Undo the multiplication by $\\pi$."
      },
      {
       "f": "[[geo auto 160 160 | circ 0,0 3 | dot 0,0 | seg -3,0 3,0 | side 3,0 -3,0 d | name 0,1.6 C = 50.24 cm]]",
       "c": "The diameter $d$ goes through the center."
      },
      {
       "w": "$50.24 \\div 3.14 = 16$ cm",
       "r": "Divide by $3.14$.",
       "rules": [
        [
         "Circumference",
         "$C = \\pi d = 2\\pi r$",
         "$C = 50.24$"
        ]
       ],
       "y": "$\\pi$ is the number of diameters that fit once round any circle."
      },
      {
       "k": "$3.14 \\times 16$ gives $50.24$."
      }
     ],
     "marks": 1
    },
    {
     "id": "g8-p1-f1",
     "type": "frq",
     "level": "Basic",
     "title": "A bicycle wheel",
     "stem": "A wheel has diameter $60$ cm. Use $\\pi \\approx 3.14$.\n\n[[geo auto | circ 0,0 3 | dot 0,0 | seg -3,0 3,0 | side -3,0 3,0 60 cm]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the circumference of the wheel.",
       "sol": [
        {
         "p": "The distance once round is $\\pi$ times the diameter."
        },
        {
         "w": "$3.14 \\times 60$",
         "r": "Put in the diameter.",
         "m": "M1"
        },
        {
         "w": "$188.4$ cm",
         "r": "Multiply it out.",
         "m": "A1",
         "rules": [
          [
           "Circumference",
           "$C = \\pi d = 2\\pi r$",
           "$d = 60$"
          ]
         ],
         "y": "$\\pi$ is the number of diameters that fit once round any circle."
        },
        {
         "k": "It is just over three diameters, which is $180$."
        }
       ],
       "ans": "$188.4$ cm"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "How far does it travel in $50$ turns? Give the distance in meters.",
       "sol": [
        {
         "p": "Each turn covers one circumference."
        },
        {
         "w": "$188.4 \\times 50 = 9420$ cm",
         "r": "Multiply by the number of turns.",
         "m": "M1"
        },
        {
         "w": "$94.2$ m",
         "r": "Change centimeters to meters.",
         "m": "A1"
        },
        {
         "k": "$100$ turns would be $188.4$ m, twice this."
        }
       ],
       "ans": "$94.2$ m"
      }
     ],
     "marks": 4
    },
    {
     "id": "g8-p1-f2",
     "type": "frq",
     "level": "On-level",
     "title": "A garden bed",
     "stem": "A round garden bed has circumference $37.68$ m.\n\n[[geo auto | circ 0,0 3 | dot 0,0 | name 0,-1 C = 37.68 m]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find its radius.",
       "sol": [
        {
         "p": "Work backwards: divide by $2\\pi$."
        },
        {
         "w": "$37.68 \\div 3.14 = 12$",
         "r": "Find the diameter first.",
         "m": "M1"
        },
        {
         "f": "[[geo auto 160 160 | circ 0,0 3 | dot 0,0 | seg 0,0 3,0 | side 0,0 3,0 ? | dash -3,0 0,0 | name 0,-1.5 diameter 12 m]]",
         "c": "The radius is half of the diameter."
        },
        {
         "w": "$12 \\div 2 = 6$ m",
         "r": "Halve the diameter.",
         "m": "A1",
         "rules": [
          [
           "Circumference",
           "$C = \\pi d = 2\\pi r$",
           "$C = 37.68$"
          ]
         ],
         "y": "$\\pi$ is the number of diameters that fit once round any circle."
        },
        {
         "k": "Running the formula forwards with $r = 6$ rebuilds the $37.68$ m edge."
        }
       ],
       "ans": "$6$ m"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Edging costs $4$ dollars per meter. How much does it cost to edge the whole bed?",
       "sol": [
        {
         "p": "The edging runs once round, so it uses the circumference."
        },
        {
         "w": "$37.68 \\times 4$",
         "r": "Multiply length by price.",
         "m": "M1"
        },
        {
         "w": "$150.72$ dollars",
         "r": "Work it out.",
         "m": "A1"
        },
        {
         "k": "About $38$ m at $4$ each is near $152$."
        }
       ],
       "ans": "$150.72$ dollars"
      }
     ],
     "marks": 4
    },
    {
     "id": "g8-p1-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "A big wheel",
     "stem": "A big wheel has radius $15$ m.\n\n[[geo auto | circ 0,0 3 | dot 0,0 | side 0,0 3,0 15 m]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "How far does a seat travel in one full turn?",
       "sol": [
        {
         "p": "The seat moves round a circle of radius $15$ m."
        },
        {
         "w": "$2 \\times 3.14 \\times 15$",
         "r": "Set up the circumference.",
         "m": "M1"
        },
        {
         "w": "$94.2$ m",
         "r": "Work it out.",
         "m": "A1",
         "rules": [
          [
           "Circumference",
           "$C = \\pi d = 2\\pi r$",
           "$r = 15$"
          ]
         ],
         "y": "$\\pi$ is the number of diameters that fit once round any circle."
        },
        {
         "k": "Six radii make $90$ m, and the circle is a bit longer."
        }
       ],
       "ans": "$94.2$ m"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "One turn takes $6$ minutes. Find the speed of the seat in meters per minute, then the distance it travels in $15$ minutes.",
       "sol": [
        {
         "p": "Speed is distance divided by time."
        },
        {
         "w": "$94.2 \\div 6$",
         "r": "Divide the distance by the time.",
         "m": "M1"
        },
        {
         "w": "$15.7$ m per minute",
         "r": "State the speed.",
         "m": "A1"
        },
        {
         "w": "$15.7 \\times 15 = 235.5$ m",
         "r": "Multiply by the new time.",
         "m": "A1"
        },
        {
         "k": "$15$ minutes is two and a half turns, and $2.5 \\times 94.2 = 235.5$."
        }
       ],
       "ans": "$15.7$ m per minute; $235.5$ m"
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
   "title": "Perimeters with curves",
   "skills": "Perimeter of semicircles and composite shapes",
   "topic": "Circles and area",
   "uses": [
    1
   ],
   "goal": "Add the straight edges to the curved parts of the outline.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "g8-p2-m1",
     "type": "mcq",
     "kind": "Semicircle",
     "stem": "Find the perimeter of this semicircle of diameter $12$ cm.\n\n[[geo auto | poly -3,0 3,0 2.99,0.26 2.95,0.52 2.9,0.78 2.82,1.03 2.72,1.27 2.6,1.5 2.46,1.72 2.3,1.93 2.12,2.12 1.93,2.3 1.72,2.46 1.5,2.6 1.27,2.72 1.03,2.82 0.78,2.9 0.52,2.95 0.26,2.99 0,3 -0.26,2.99 -0.52,2.95 -0.78,2.9 -1.03,2.82 -1.27,2.72 -1.5,2.6 -1.72,2.46 -1.93,2.3 -2.12,2.12 -2.3,1.93 -2.46,1.72 -2.6,1.5 -2.72,1.27 -2.82,1.03 -2.9,0.78 -2.95,0.52 -2.99,0.26 | side 3,0 -3,0 12 cm | dot 0,0]]",
     "opts": [
      {
       "t": "$30.84$ cm",
       "fb": "The arc is $18.84$ and the straight edge is $12$.",
       "ok": true
      },
      {
       "t": "$37.68$ cm",
       "fb": "That is the whole circle.",
       "ok": false,
       "y": "Used a full circle."
      },
      {
       "t": "$18.84$ cm",
       "fb": "That is only the curve.",
       "ok": false,
       "y": "Left out the straight edge."
      },
      {
       "t": "$49.68$ cm",
       "fb": "Only half the circle is there.",
       "ok": false,
       "y": "Added the diameter to a full circle."
      }
     ],
     "sol": [
      {
       "p": "The outline is half a circle and one straight edge."
      },
      {
       "f": "[[geo auto 220 150 | poly 3,0 2.963,0.469 2.853,0.927 2.673,1.362 2.427,1.763 2.121,2.121 1.763,2.427 1.362,2.673 0.927,2.853 0.469,2.963 0,3 -0.469,2.963 -0.927,2.853 -1.362,2.673 -1.763,2.427 -2.121,2.121 -2.427,1.763 -2.673,1.362 -2.853,0.927 -2.963,0.469 -3,0 | bold 3,0 2.963,0.469 2.853,0.927 2.673,1.362 2.427,1.763 2.121,2.121 1.763,2.427 1.362,2.673 0.927,2.853 0.469,2.963 0,3 -0.469,2.963 -0.927,2.853 -1.362,2.673 -1.763,2.427 -2.121,2.121 -2.427,1.763 -2.673,1.362 -2.853,0.927 -2.963,0.469 -3,0 -3,0 3,0 | side 3,0 -3,0 12 cm | tag 0,3 n half of π × 12]]",
       "c": "The perimeter goes along the curve and back along the diameter."
      },
      {
       "w": "$\\dfrac12 \\times 3.14 \\times 12 + 12 = 30.84$ cm",
       "r": "Add the arc and the diameter.",
       "rules": [
        [
         "Perimeter of a composite shape",
         "add only the edges on the outside",
         "arc plus diameter"
        ]
       ],
       "y": "A line inside the shape is not part of its boundary."
      },
      {
       "k": "The curve alone is a bit more than $1.5$ diameters."
      }
     ],
     "marks": 1
    },
    {
     "id": "g8-p2-m2",
     "type": "mcq",
     "kind": "Quarter circle",
     "stem": "A quarter circle has radius $8$ m. What is its perimeter?\n\n[[geo auto | poly 0,0 4,0 4,0.17 3.98,0.35 3.97,0.52 3.94,0.69 3.91,0.87 3.86,1.04 3.81,1.2 3.76,1.37 3.7,1.53 3.63,1.69 3.55,1.85 3.46,2 3.37,2.15 3.28,2.29 3.17,2.44 3.06,2.57 2.95,2.7 2.83,2.83 2.7,2.95 2.57,3.06 2.44,3.17 2.29,3.28 2.15,3.37 2,3.46 1.85,3.55 1.69,3.63 1.53,3.7 1.37,3.76 1.2,3.81 1.04,3.86 0.87,3.91 0.69,3.94 0.52,3.97 0.35,3.98 0.17,4 0,4 | side 4,0 0,0 8 m | rt 0,0 4,0 0,4]]",
     "opts": [
      {
       "t": "$12.56$ m",
       "fb": "That is just the curve.",
       "ok": false,
       "y": "Forgot both straight edges."
      },
      {
       "t": "$66.24$ m",
       "fb": "Only a quarter of the circle is there.",
       "ok": false,
       "y": "Used the whole circle."
      },
      {
       "t": "$20.56$ m",
       "fb": "There are two straight edges.",
       "ok": false,
       "y": "Added one radius only."
      },
      {
       "t": "$28.56$ m",
       "fb": "The arc is $12.56$ and two radii add $16$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "A quarter circle has one curve and two radii."
      },
      {
       "f": "[[geo auto 190 180 | poly 0,0 4,0 3.951,0.626 3.804,1.236 3.564,1.816 3.236,2.351 2.828,2.828 2.351,3.236 1.816,3.564 1.236,3.804 0.626,3.951 0,4 | bold 0,0 4,0 3.951,0.626 3.804,1.236 3.564,1.816 3.236,2.351 2.828,2.828 2.351,3.236 1.816,3.564 1.236,3.804 0.626,3.951 0,4 0,0 | side 4,0 0,0 8 m | side 0,0 0,4 8 m | tag 2.83,2.83 ne one quarter of the circle]]",
       "c": "The perimeter has one curve and two straight sides."
      },
      {
       "w": "$\\dfrac14 \\times 2 \\times 3.14 \\times 8 + 16 = 28.56$ m",
       "r": "Add the three edges.",
       "rules": [
        [
         "Perimeter of a composite shape",
         "add only the edges on the outside",
         "arc plus two radii"
        ]
       ],
       "y": "A line inside the shape is not part of its boundary."
      },
      {
       "k": "The curve is about $12.6$, more than one radius and less than two."
      }
     ],
     "marks": 1
    },
    {
     "id": "g8-p2-m3",
     "type": "mcq",
     "kind": "Rectangle and half circle",
     "stem": "A shape is a rectangle $9$ cm by $4$ cm with a semicircle on one short end. Which is its perimeter?\n\n[[geo auto | poly 0,0 9,0 9.17,0.01 9.35,0.03 9.52,0.07 9.68,0.12 9.85,0.19 10,0.27 10.15,0.36 10.29,0.47 10.41,0.59 10.53,0.71 10.64,0.85 10.73,1 10.81,1.15 10.88,1.32 10.93,1.48 10.97,1.65 10.99,1.83 11,2 10.99,2.17 10.97,2.35 10.93,2.52 10.88,2.68 10.81,2.85 10.73,3 10.64,3.15 10.53,3.29 10.41,3.41 10.29,3.53 10.15,3.64 10,3.73 9.85,3.81 9.68,3.88 9.52,3.93 9.35,3.97 9.17,3.99 9,4 0,4 | side 9,0 0,0 9 cm | side 0,0 0,4 4 cm | dash 9,0 9,4]]",
     "opts": [
      {
       "t": "$34.56$ cm",
       "fb": "Only half a circle sticks out.",
       "ok": false,
       "y": "Used a whole circle."
      },
      {
       "t": "$26$ cm",
       "fb": "That is the rectangle alone.",
       "ok": false,
       "y": "Ignored the curve."
      },
      {
       "t": "$28.28$ cm",
       "fb": "Three straight edges and a semicircle arc.",
       "ok": true
      },
      {
       "t": "$32.28$ cm",
       "fb": "The joining side is inside the shape.",
       "ok": false,
       "y": "Counted the hidden edge."
      }
     ],
     "sol": [
      {
       "p": "Trace the outside only."
      },
      {
       "f": "[[geo auto 280 140 | poly 0,0 9,0 9,0 9.313,0.025 9.618,0.098 9.908,0.218 10.176,0.382 10.414,0.586 10.618,0.824 10.782,1.092 10.902,1.382 10.975,1.687 11,2 10.975,2.313 10.902,2.618 10.782,2.908 10.618,3.176 10.414,3.414 10.176,3.618 9.908,3.782 9.618,3.902 9.313,3.975 9,4 0,4 | bold 0,0 9,0 9,0 9.313,0.025 9.618,0.098 9.908,0.218 10.176,0.382 10.414,0.586 10.618,0.824 10.782,1.092 10.902,1.382 10.975,1.687 11,2 10.975,2.313 10.902,2.618 10.782,2.908 10.618,3.176 10.414,3.414 10.176,3.618 9.908,3.782 9.618,3.902 9.313,3.975 9,4 0,4 0,0 | dash 9,0 9,4 | side 9,0 0,0 9 cm | side 0,4 9,4 9 cm | side 0,0 0,4 4 cm | tag 11,2 e half circle]]",
       "c": "Follow the outside. The dashed line is inside the shape, so it does not count."
      },
      {
       "w": "$9 + 9 + 4 + \\dfrac12 \\times 3.14 \\times 4 = 28.28$ cm",
       "r": "Add the outside edges.",
       "rules": [
        [
         "Perimeter of a composite shape",
         "add only the edges on the outside",
         "dashed edge left out"
        ]
       ],
       "y": "A line inside the shape is not part of its boundary."
      },
      {
       "k": "The curve of $6.28$ replaces the $4$ cm side."
      }
     ],
     "marks": 1
    },
    {
     "id": "g8-p2-f1",
     "type": "frq",
     "level": "Basic",
     "title": "A window frame",
     "stem": "A window is a semicircle of diameter $1.2$ m.\n\n[[geo auto | poly -3,0 3,0 2.99,0.26 2.95,0.52 2.9,0.78 2.82,1.03 2.72,1.27 2.6,1.5 2.46,1.72 2.3,1.93 2.12,2.12 1.93,2.3 1.72,2.46 1.5,2.6 1.27,2.72 1.03,2.82 0.78,2.9 0.52,2.95 0.26,2.99 0,3 -0.26,2.99 -0.52,2.95 -0.78,2.9 -1.03,2.82 -1.27,2.72 -1.5,2.6 -1.72,2.46 -1.93,2.3 -2.12,2.12 -2.3,1.93 -2.46,1.72 -2.6,1.5 -2.72,1.27 -2.82,1.03 -2.9,0.78 -2.95,0.52 -2.99,0.26 | side 3,0 -3,0 1.2 m | dot 0,0]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the length of the curved part.",
       "sol": [
        {
         "p": "The curve is half a circumference."
        },
        {
         "w": "$\\dfrac12 \\times 3.14 \\times 1.2$",
         "r": "Halve the circumference.",
         "m": "M1"
        },
        {
         "w": "$1.884$ m",
         "r": "Multiply it out.",
         "m": "A1",
         "rules": [
          [
           "Circumference",
           "$C = \\pi d = 2\\pi r$",
           "$d = 1.2$"
          ]
         ],
         "y": "$\\pi$ is the number of diameters that fit once round any circle."
        },
        {
         "k": "The curve is longer than the diameter."
        }
       ],
       "ans": "$1.884$ m"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "How much trim goes round the whole window?",
       "sol": [
        {
         "p": "Add the straight bottom."
        },
        {
         "f": "[[geo auto 220 150 | poly 3,0 2.963,0.469 2.853,0.927 2.673,1.362 2.427,1.763 2.121,2.121 1.763,2.427 1.362,2.673 0.927,2.853 0.469,2.963 0,3 -0.469,2.963 -0.927,2.853 -1.362,2.673 -1.763,2.427 -2.121,2.121 -2.427,1.763 -2.673,1.362 -2.853,0.927 -2.963,0.469 -3,0 | bold 3,0 2.963,0.469 2.853,0.927 2.673,1.362 2.427,1.763 2.121,2.121 1.763,2.427 1.362,2.673 0.927,2.853 0.469,2.963 0,3 -0.469,2.963 -0.927,2.853 -1.362,2.673 -1.763,2.427 -2.121,2.121 -2.427,1.763 -2.673,1.362 -2.853,0.927 -2.963,0.469 -3,0 -3,0 3,0 | side 3,0 -3,0 1.2 m | tag 0,3 n 1.884 m]]",
         "c": "The trim follows the curve and the straight side."
        },
        {
         "w": "$1.884 + 1.2 = 3.084$ m",
         "r": "Add the diameter.",
         "m": "A1",
         "rules": [
          [
           "Perimeter of a composite shape",
           "add only the edges on the outside",
           "arc plus diameter"
          ]
         ],
         "y": "A line inside the shape is not part of its boundary."
        },
        {
         "k": "The trim is about two and a half diameters."
        }
       ],
       "ans": "$3.084$ m"
      }
     ],
     "marks": 3
    },
    {
     "id": "g8-p2-f2",
     "type": "frq",
     "level": "On-level",
     "title": "A running track",
     "stem": "A track has two straight sides of $90$ m and a semicircle of diameter $40$ m at each end.\n\n[[geo auto | poly 9,0 9.17,0.01 9.35,0.03 9.52,0.07 9.68,0.12 9.85,0.19 10,0.27 10.15,0.36 10.29,0.47 10.41,0.59 10.53,0.71 10.64,0.85 10.73,1 10.81,1.15 10.88,1.32 10.93,1.48 10.97,1.65 10.99,1.83 11,2 10.99,2.17 10.97,2.35 10.93,2.52 10.88,2.68 10.81,2.85 10.73,3 10.64,3.15 10.53,3.29 10.41,3.41 10.29,3.53 10.15,3.64 10,3.73 9.85,3.81 9.68,3.88 9.52,3.93 9.35,3.97 9.17,3.99 9,4 0,4 -0.17,3.99 -0.35,3.97 -0.52,3.93 -0.68,3.88 -0.85,3.81 -1,3.73 -1.15,3.64 -1.29,3.53 -1.41,3.41 -1.53,3.29 -1.64,3.15 -1.73,3 -1.81,2.85 -1.88,2.68 -1.93,2.52 -1.97,2.35 -1.99,2.17 -2,2 -1.99,1.83 -1.97,1.65 -1.93,1.48 -1.88,1.32 -1.81,1.15 -1.73,1 -1.64,0.85 -1.53,0.71 -1.41,0.59 -1.29,0.47 -1.15,0.36 -1,0.27 -0.85,0.19 -0.68,0.12 -0.52,0.07 -0.35,0.03 -0.17,0.01 0,0 | side 9,0 0,0 90 m | seg 9,0 9,4 | side 9,4 9,0 40 m]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the length of one lap.",
       "sol": [
        {
         "p": "The two semicircles together make one full circle."
        },
        {
         "f": "[[geo auto 300 130 | bold 2,0 11,0 11,0 11.313,0.025 11.618,0.098 11.908,0.218 12.176,0.382 12.414,0.586 12.618,0.824 12.782,1.092 12.902,1.382 12.975,1.687 13,2 12.975,2.313 12.902,2.618 12.782,2.908 12.618,3.176 12.414,3.414 12.176,3.618 11.908,3.782 11.618,3.902 11.313,3.975 11,4 2,4 2,4 1.687,3.975 1.382,3.902 1.092,3.782 0.824,3.618 0.586,3.414 0.382,3.176 0.218,2.908 0.098,2.618 0.025,2.313 0,2 0.025,1.687 0.098,1.382 0.218,1.092 0.382,0.824 0.586,0.586 0.824,0.382 1.092,0.218 1.382,0.098 1.687,0.025 2,0 | dash 2,0 2,4 | dash 11,0 11,4 | side 11,0 2,0 90 m | side 2,4 11,4 90 m | name 6.5,2 two half circles make one circle]]",
         "c": "The lap is two straight sides and one whole circle of diameter $40$ m."
        },
        {
         "w": "$2 \\times 90 + 3.14 \\times 40$",
         "r": "Add the straights to the circle.",
         "m": "M1"
        },
        {
         "w": "$305.6$ m",
         "r": "Work it out.",
         "m": "A1",
         "rules": [
          [
           "Perimeter of a composite shape",
           "add only the edges on the outside",
           "two straights and one circle"
          ]
         ],
         "y": "A line inside the shape is not part of its boundary."
        },
        {
         "k": "The circle adds about $125$ to the $180$ of straight."
        }
       ],
       "ans": "$305.6$ m"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "A runner wants to run at least $1500$ m. How many whole laps are needed?",
       "sol": [
        {
         "p": "Divide the target by one lap and round up."
        },
        {
         "w": "$1500 \\div 305.6 \\approx 4.9$",
         "r": "Divide the target by the lap.",
         "m": "M1"
        },
        {
         "w": "$5$ laps",
         "r": "Round up to a whole lap.",
         "m": "A1"
        },
        {
         "k": "Four laps give only $1222.4$ m."
        }
       ],
       "ans": "$5$ laps"
      }
     ],
     "marks": 4
    },
    {
     "id": "g8-p2-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "A notched shape",
     "stem": "A rectangle $14$ cm by $8$ cm has a semicircle of diameter $8$ cm cut from one short end.\n\n[[geo auto | poly 0,0 14,0 13.65,0.02 13.31,0.06 12.96,0.14 12.63,0.24 12.31,0.37 12,0.54 11.71,0.72 11.43,0.94 11.17,1.17 10.94,1.43 10.72,1.71 10.54,2 10.37,2.31 10.24,2.63 10.14,2.96 10.06,3.31 10.02,3.65 10,4 10.02,4.35 10.06,4.69 10.14,5.04 10.24,5.37 10.37,5.69 10.54,6 10.72,6.29 10.94,6.57 11.17,6.83 11.43,7.06 11.71,7.28 12,7.46 12.31,7.63 12.63,7.76 12.96,7.86 13.31,7.94 13.65,7.98 14,8 0,8 | side 14,0 0,0 14 cm | side 0,0 0,8 8 cm | dash 14,0 14,8]]",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find the perimeter of the shape that is left.",
       "sol": [
        {
         "p": "The cut adds a curve and takes away one straight side."
        },
        {
         "f": "[[geo auto 240 160 | poly 0,0 14,0 14,0 13.374,0.049 12.764,0.196 12.184,0.436 11.649,0.764 11.172,1.172 10.764,1.649 10.436,2.184 10.196,2.764 10.049,3.374 10,4 10.049,4.626 10.196,5.236 10.436,5.816 10.764,6.351 11.172,6.828 11.649,7.236 12.184,7.564 12.764,7.804 13.374,7.951 14,8 0,8 | bold 0,0 14,0 14,0 13.374,0.049 12.764,0.196 12.184,0.436 11.649,0.764 11.172,1.172 10.764,1.649 10.436,2.184 10.196,2.764 10.049,3.374 10,4 10.049,4.626 10.196,5.236 10.436,5.816 10.764,6.351 11.172,6.828 11.649,7.236 12.184,7.564 12.764,7.804 13.374,7.951 14,8 0,8 0,0 | dash 14,0 14,8 | side 14,0 0,0 14 cm | side 0,8 14,8 14 cm | side 0,0 0,8 8 cm | name 7.5,4 curve]]",
         "c": "Follow the edge. The curve replaces the missing short side."
        },
        {
         "w": "$14 + 14 + 8$",
         "r": "Add the three straight edges.",
         "m": "M1"
        },
        {
         "w": "$\\dfrac12 \\times 3.14 \\times 8 = 12.56$",
         "r": "Find the curved edge.",
         "m": "M1"
        },
        {
         "w": "$36 + 12.56 = 48.56$ cm",
         "r": "Add them.",
         "m": "A1",
         "rules": [
          [
           "Perimeter of a composite shape",
           "add only the edges on the outside",
           "dashed edge left out"
          ]
         ],
         "y": "A line inside the shape is not part of its boundary."
        },
        {
         "k": "It is $4.56$ cm more than the rectangle's $44$ cm."
        }
       ],
       "ans": "$48.56$ cm"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Explain why the perimeter is bigger than the rectangle's even though the area is smaller.",
       "sol": [
        {
         "p": "Compare the edge that was lost with the edge that was gained."
        },
        {
         "w": "The $8$ cm side is replaced by a curve of $12.56$ cm",
         "r": "Compare the two edges.",
         "m": "M1"
        },
        {
         "w": "A curve between two points is longer than the straight line, while the cut removes area",
         "r": "Give the reason.",
         "m": "R1"
        },
        {
         "k": "The difference $12.56 - 8$ is exactly the $4.56$ cm gain."
        }
       ],
       "ans": "The curve is longer than the side it replaced."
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
   "title": "Area of circles",
   "skills": "Area of a circle",
   "topic": "Circles and area",
   "uses": [
    1
   ],
   "goal": "Find the space inside a circle or part of a circle.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "g8-p3-m1",
     "type": "mcq",
     "kind": "Area from the radius",
     "stem": "A circle has radius $6$ cm. What is its area?\n\n[[geo auto | circ 0,0 3 | dot 0,0 | side 0,0 3,0 6 cm]]",
     "opts": [
      {
       "t": "$18.84$ cm²",
       "fb": "The radius must be squared.",
       "ok": false,
       "y": "Multiplied $\\pi$ by the radius."
      },
      {
       "t": "$452.16$ cm²",
       "fb": "Square the radius, not the diameter.",
       "ok": false,
       "y": "Put $12$ in the formula."
      },
      {
       "t": "$113.04$ cm²",
       "fb": "$3.14 \\times 6^2 = 113.04$.",
       "ok": true
      },
      {
       "t": "$37.68$ cm²",
       "fb": "That is the circumference.",
       "ok": false,
       "y": "Used $2\\pi r$."
      }
     ],
     "sol": [
      {
       "p": "The radius is given, so square it first."
      },
      {
       "w": "$3.14 \\times 36 = 113.04$ cm²",
       "r": "Multiply.",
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
       "k": "It is a bit more than $3 \\times 36 = 108$."
      }
     ],
     "marks": 1
    },
    {
     "id": "g8-p3-m2",
     "type": "mcq",
     "kind": "From the diameter",
     "stem": "The diameter of a circle is $18$ m. Find its area.\n\n[[geo auto | circ 0,0 3 | dot 0,0 | seg -3,0 3,0 | side -3,0 3,0 18 m]]",
     "opts": [
      {
       "t": "$56.52$ m²",
       "fb": "That is the circumference.",
       "ok": false,
       "y": "Used the perimeter formula."
      },
      {
       "t": "$1017.36$ m²",
       "fb": "Halve the diameter first.",
       "ok": false,
       "y": "Squared the diameter."
      },
      {
       "t": "$127.17$ m²",
       "fb": "That is half a circle.",
       "ok": false,
       "y": "Took a semicircle."
      },
      {
       "t": "$254.34$ m²",
       "fb": "The radius is $9$ and $3.14 \\times 81 = 254.34$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Halve the diameter to get the radius."
      },
      {
       "f": "[[geo auto 160 160 | circ 0,0 3 | dot 0,0 | seg 0,0 3,0 | side 0,0 3,0 9 m | dash -3,0 0,0]]",
       "c": "The area formula needs the radius, which is half of $18$ m."
      },
      {
       "w": "$3.14 \\times 9^2 = 254.34$ m²",
       "r": "Square $9$ and multiply.",
       "rules": [
        [
         "Area of a circle",
         "$A = \\pi r^2$, where $r$ is the radius",
         "$r = 9$"
        ]
       ],
       "y": "Cutting a circle into thin slices and fitting them together makes almost a rectangle $r$ high and $\\pi r$ long."
      },
      {
       "k": "The circle fits inside a square of area $324$ m²."
      }
     ],
     "marks": 1
    },
    {
     "id": "g8-p3-m3",
     "type": "mcq",
     "kind": "Half a circle",
     "stem": "A semicircle has radius $10$ cm. What is its area?\n\n[[geo auto | poly -3,0 3,0 2.99,0.26 2.95,0.52 2.9,0.78 2.82,1.03 2.72,1.27 2.6,1.5 2.46,1.72 2.3,1.93 2.12,2.12 1.93,2.3 1.72,2.46 1.5,2.6 1.27,2.72 1.03,2.82 0.78,2.9 0.52,2.95 0.26,2.99 0,3 -0.26,2.99 -0.52,2.95 -0.78,2.9 -1.03,2.82 -1.27,2.72 -1.5,2.6 -1.72,2.46 -1.93,2.3 -2.12,2.12 -2.3,1.93 -2.46,1.72 -2.6,1.5 -2.72,1.27 -2.82,1.03 -2.9,0.78 -2.95,0.52 -2.99,0.26 | side 3,0 -3,0 radius 10 cm | dot 0,0]]",
     "opts": [
      {
       "t": "$157$ cm²",
       "fb": "Half of $314$.",
       "ok": true
      },
      {
       "t": "$314$ cm²",
       "fb": "That is the whole circle.",
       "ok": false,
       "y": "Forgot to halve."
      },
      {
       "t": "$31.4$ cm²",
       "fb": "That is a length.",
       "ok": false,
       "y": "Found the curved edge."
      },
      {
       "t": "$78.5$ cm²",
       "fb": "That is a quarter circle.",
       "ok": false,
       "y": "Halved twice."
      }
     ],
     "sol": [
      {
       "p": "Find the circle, then halve it."
      },
      {
       "f": "[[geo auto 170 170 | circ 0,0 3 | part 3,0 2.963,0.469 2.853,0.927 2.673,1.362 2.427,1.763 2.121,2.121 1.763,2.427 1.362,2.673 0.927,2.853 0.469,2.963 0,3 -0.469,2.963 -0.927,2.853 -1.362,2.673 -1.763,2.427 -2.121,2.121 -2.427,1.763 -2.673,1.362 -2.853,0.927 -2.963,0.469 -3,0 | seg 0,0 3,0 | side 0,0 3,0 10 cm]]",
       "c": "The shape is half of a full circle."
      },
      {
       "w": "$\\dfrac12 \\times 3.14 \\times 100 = 157$ cm²",
       "r": "Halve the circle's area.",
       "rules": [
        [
         "Area of a circle",
         "$A = \\pi r^2$, where $r$ is the radius",
         "half of $r = 10$"
        ]
       ],
       "y": "Cutting a circle into thin slices and fitting them together makes almost a rectangle $r$ high and $\\pi r$ long."
      },
      {
       "k": "A $20 \\times 10$ rectangle round it has area $200$."
      }
     ],
     "marks": 1
    },
    {
     "id": "g8-p3-f1",
     "type": "frq",
     "level": "Basic",
     "title": "A tray",
     "stem": "A round tray has radius $15$ cm.\n\n[[geo auto | circ 0,0 3 | dot 0,0 | side 0,0 3,0 15 cm]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the area of the tray.",
       "sol": [
        {
         "p": "Area needs the radius squared."
        },
        {
         "w": "$3.14 \\times 15^2$",
         "r": "Square the radius.",
         "m": "M1"
        },
        {
         "w": "$706.5$ cm²",
         "r": "Multiply by $3.14$.",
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
         "k": "Rounding $3.14$ down to $3$ predicts about $675$ for the tray."
        }
       ],
       "ans": "$706.5$ cm²"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "Cloth costs $2$ dollars for each $100$ cm². About how much does cloth for the tray cost?",
       "sol": [
        {
         "p": "Count how many hundreds of square centimeters there are."
        },
        {
         "w": "About $14.13$ dollars",
         "r": "Divide by $100$, then double.",
         "m": "A1"
        },
        {
         "k": "About $7$ hundreds at $2$ each is $14$."
        }
       ],
       "ans": "About $14.13$ dollars"
      }
     ],
     "marks": 3
    },
    {
     "id": "g8-p3-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Two pizza offers",
     "stem": "Offer A is a single $16$ inch pizza. Offer B is two $10$ inch pizzas. The numbers are diameters.\n\n[[geo auto 520 300 | circ 0,0 3 | dot 0,0 | seg -3,0 3,0 | side -3,0 3,0 16 in | circ 5.875,0 1.875 | dot 5.875,0 | seg 4,0 7.75,0 | side 4,0 7.75,0 10 in | circ 9.875,0 1.875 | dot 9.875,0 | seg 8,0 11.75,0 | side 8,0 11.75,0 10 in | name 0,-3.8 Offer A | name 7.875,-3.8 Offer B]]",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Which offer gives more pizza?",
       "sol": [
        {
         "p": "Compare areas, not diameters."
        },
        {
         "f": "[[geo auto 330 170 | circ 0,0 8 | dot 0,0 | side 0,0 8,0 8 in | circ 15,0 5 | dot 15,0 | side 15,0 20,0 5 in | circ 26,0 5 | dot 26,0 | side 26,0 31,0 5 in]]",
         "c": "Change the diameters to radii before using the area formula."
        },
        {
         "w": "$3.14 \\times 8^2 = 200.96$",
         "r": "Area of the large pizza.",
         "m": "M1"
        },
        {
         "w": "$2 \\times 3.14 \\times 5^2 = 157$",
         "r": "Area of the two small ones.",
         "m": "M1"
        },
        {
         "w": "Offer A, the single $16$ inch pizza",
         "r": "Choose the larger area.",
         "m": "A1",
         "rules": [
          [
           "Area of a circle",
           "$A = \\pi r^2$, where $r$ is the radius",
           "$r = 8$ and $r = 5$"
          ]
         ],
         "y": "Cutting a circle into thin slices and fitting them together makes almost a rectangle $r$ high and $\\pi r$ long."
        },
        {
         "k": "Two squares of side $10$ total $200$, less than one of side $16$ at $256$."
        }
       ],
       "ans": "Offer A, one $16$ inch pizza"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "By how many square inches?",
       "sol": [
        {
         "p": "Subtract the smaller area."
        },
        {
         "w": "$200.96 - 157 = 43.96$",
         "r": "Subtract.",
         "m": "A1"
        },
        {
         "k": "Adding $43.96$ to $157$ returns $200.96$."
        }
       ],
       "ans": "$43.96$ square inches"
      }
     ],
     "marks": 4
    },
    {
     "id": "g8-p3-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "From area to circumference",
     "stem": "A circle has area $200.96$ m².\n\n[[geo auto | circ 0,0 3 | dot 0,0 | name 0,-1 A = 200.96 m²]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find its radius.",
       "sol": [
        {
         "p": "Divide by $\\pi$, then find the number that squares to it."
        },
        {
         "w": "$200.96 \\div 3.14 = 64$",
         "r": "Divide by $3.14$ to leave the radius squared.",
         "m": "M1"
        },
        {
         "w": "$\\sqrt{64} = 8$ m",
         "r": "Take the positive square root.",
         "m": "A1",
         "rules": [
          [
           "Area of a circle",
           "$A = \\pi r^2$, where $r$ is the radius",
           "$A = 200.96$"
          ]
         ],
         "y": "Cutting a circle into thin slices and fitting them together makes almost a rectangle $r$ high and $\\pi r$ long."
        },
        {
         "k": "$3.14 \\times 8 \\times 8$ returns $200.96$."
        }
       ],
       "ans": "$8$ m"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find its circumference.",
       "sol": [
        {
         "p": "Use the radius just found."
        },
        {
         "w": "$2 \\times 3.14 \\times 8$",
         "r": "Put in the radius.",
         "m": "M1"
        },
        {
         "w": "$50.24$ m",
         "r": "Work it out.",
         "m": "A1",
         "rules": [
          [
           "Circumference",
           "$C = \\pi d = 2\\pi r$",
           "$r = 8$"
          ]
         ],
         "y": "$\\pi$ is the number of diameters that fit once round any circle."
        },
        {
         "k": "The circumference is about six radii."
        }
       ],
       "ans": "$50.24$ m"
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
   "title": "Composite areas",
   "skills": "Area of composite shapes",
   "topic": "Circles and area",
   "uses": [
    "1 3"
   ],
   "goal": "Split a shape into pieces you know, then add or take away.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "g8-p4-m1",
     "type": "mcq",
     "kind": "Adding parts",
     "stem": "A shape is a rectangle $8$ m by $6$ m with a semicircle on one $6$ m end. What is its area?\n\n[[geo auto | poly 0,0 8,0 8.26,0.01 8.52,0.05 8.78,0.1 9.03,0.18 9.27,0.28 9.5,0.4 9.72,0.54 9.93,0.7 10.12,0.88 10.3,1.07 10.46,1.28 10.6,1.5 10.72,1.73 10.82,1.97 10.9,2.22 10.95,2.48 10.99,2.74 11,3 10.99,3.26 10.95,3.52 10.9,3.78 10.82,4.03 10.72,4.27 10.6,4.5 10.46,4.72 10.3,4.93 10.12,5.12 9.93,5.3 9.72,5.46 9.5,5.6 9.27,5.72 9.03,5.82 8.78,5.9 8.52,5.95 8.26,5.99 8,6 0,6 | side 8,0 0,0 8 m | side 0,0 0,6 6 m | dash 8,0 8,6]]",
     "opts": [
      {
       "t": "$104.52$ m²",
       "fb": "The radius is $3$, not $6$.",
       "ok": false,
       "y": "Used the diameter as radius."
      },
      {
       "t": "$48$ m²",
       "fb": "The curved part counts too.",
       "ok": false,
       "y": "Left the semicircle out."
      },
      {
       "t": "$76.26$ m²",
       "fb": "Only half a circle sticks out.",
       "ok": false,
       "y": "Added a whole circle."
      },
      {
       "t": "$62.13$ m²",
       "fb": "$48 + 14.13$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Add a rectangle and a half circle of radius $3$."
      },
      {
       "f": "[[geo auto 260 150 | poly 0,0 8,0 8,6 0,6 | part 8,0 8,0 8.469,0.037 8.927,0.147 9.362,0.327 9.763,0.573 10.121,0.879 10.427,1.237 10.673,1.638 10.853,2.073 10.963,2.531 11,3 10.963,3.469 10.853,3.927 10.673,4.362 10.427,4.763 10.121,5.121 9.763,5.427 9.362,5.673 8.927,5.853 8.469,5.963 8,6 | side 8,0 0,0 8 m | side 0,0 0,6 6 m | dot 8,3 | seg 8,3 11,3 | side 8,3 11,3 3 m]]",
       "c": "Split the shape. The radius of the semicircle is half of $6$ m."
      },
      {
       "w": "$8 \\times 6 + \\dfrac12 \\times 3.14 \\times 3^2 = 62.13$ m²",
       "r": "Add the two areas.",
       "rules": [
        [
         "Composite area",
         "area of the whole $=$ sum of the parts, with any cut-out taken away",
         "rectangle plus semicircle"
        ]
       ],
       "y": "Parts that do not overlap cover the shape once each."
      },
      {
       "k": "The half circle is smaller than the $6 \\times 3$ box around it."
      }
     ],
     "marks": 1
    },
    {
     "id": "g8-p4-m2",
     "type": "mcq",
     "kind": "Taking away",
     "stem": "A circle of diameter $10$ cm is cut out of a square of side $10$ cm. What area is left?\n\n[[geo auto | poly 0,0 6,0 6,6 0,6 | circ 3,3 3 | dot 3,3 | side 6,0 0,0 10 cm]]",
     "opts": [
      {
       "t": "$78.5$ cm²",
       "fb": "That is the hole.",
       "ok": false,
       "y": "Found the circle only."
      },
      {
       "t": "$21.5$ cm²",
       "fb": "$100 - 78.5$.",
       "ok": true
      },
      {
       "t": "$178.5$ cm²",
       "fb": "The circle is removed, not added.",
       "ok": false,
       "y": "Added the two areas."
      },
      {
       "t": "$68.6$ cm²",
       "fb": "Subtract an area, not a length.",
       "ok": false,
       "y": "Took away the circumference."
      }
     ],
     "sol": [
      {
       "p": "Subtract the circle from the square."
      },
      {
       "f": "[[geo auto 170 170 | part 0,0 6,0 6,6 0,6 | circ 3,3 3 | dot 3,3 | seg 3,3 6,3 | side 3,3 6,3 5 cm | side 6,0 0,0 10 cm]]",
       "c": "The corners are what is left when the circle is cut out. The radius is half of $10$ cm."
      },
      {
       "w": "$100 - 3.14 \\times 5^2 = 21.5$ cm²",
       "r": "Take the hole from the square.",
       "rules": [
        [
         "Composite area",
         "area of the whole $=$ sum of the parts, with any cut-out taken away",
         "square minus circle"
        ]
       ],
       "y": "Parts that do not overlap cover the shape once each."
      },
      {
       "k": "The corners are a small part of the square."
      }
     ],
     "marks": 1
    },
    {
     "id": "g8-p4-m3",
     "type": "mcq",
     "kind": "L shape",
     "stem": "A $9$ cm by $7$ cm rectangle has a $4$ cm by $3$ cm corner removed. What is the area?\n\n[[geo auto | poly 0,0 9,0 9,4 5,4 5,7 0,7 | side 9,0 0,0 9 cm | side 0,0 0,7 7 cm | side 5,4 9,4 4 cm | side 5,7 5,4 3 cm]]",
     "opts": [
      {
       "t": "$12$ cm²",
       "fb": "That is the removed piece.",
       "ok": false,
       "y": "Found the wrong part."
      },
      {
       "t": "$63$ cm²",
       "fb": "That is before the corner is cut.",
       "ok": false,
       "y": "Forgot the cut."
      },
      {
       "t": "$75$ cm²",
       "fb": "The corner is removed.",
       "ok": false,
       "y": "Added the corner."
      },
      {
       "t": "$51$ cm²",
       "fb": "$63 - 12$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Big rectangle minus the corner."
      },
      {
       "f": "[[geo auto 210 170 | poly 0,0 9,0 9,4 5,4 5,7 0,7 | dash 5,7 9,7 9,4 | side 9,0 0,0 9 cm | side 0,0 0,7 7 cm | name 7,5.5 4 × 3]]",
       "c": "Complete the rectangle with dashed lines. Then take away the missing corner."
      },
      {
       "w": "$9 \\times 7 - 4 \\times 3 = 51$ cm²",
       "r": "Subtract the corner.",
       "rules": [
        [
         "Composite area",
         "area of the whole $=$ sum of the parts, with any cut-out taken away",
         "rectangle minus corner"
        ]
       ],
       "y": "Parts that do not overlap cover the shape once each."
      },
      {
       "k": "Cutting it into two rectangles also gives $51$."
      }
     ],
     "marks": 1
    },
    {
     "id": "g8-p4-f1",
     "type": "frq",
     "level": "Basic",
     "title": "A house shape",
     "stem": "A shape is a $6$ m by $4$ m rectangle with a triangle of height $2$ m on top.\n\n[[geo auto | poly 0,0 6,0 6,4 3,6 0,4 | side 6,0 0,0 6 m | side 0,0 0,4 4 m | seg 3,4 3,6 | side 3,4 3,6 2 m | dash 0,4 6,4]]",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find the total area.",
       "sol": [
        {
         "p": "Add the rectangle and the triangle."
        },
        {
         "f": "[[geo auto 190 190 | poly 0,0 6,0 6,4 0,4 | part 0,4 6,4 3,6 | dash 3,4 3,6 | name 3,2 6 × 4 | name 3.9,4.7 2 m | side 6,0 0,0 6 m]]",
         "c": "Split the shape. The base of the triangle is the $6$ m side."
        },
        {
         "w": "$6 \\times 4 = 24$",
         "r": "Rectangle area.",
         "m": "M1"
        },
        {
         "w": "$\\dfrac12 \\times 6 \\times 2 = 6$",
         "r": "Triangle area.",
         "m": "M1"
        },
        {
         "w": "$30$ m²",
         "r": "Add them.",
         "m": "A1",
         "rules": [
          [
           "Composite area",
           "area of the whole $=$ sum of the parts, with any cut-out taken away",
           "rectangle plus triangle"
          ]
         ],
         "y": "Parts that do not overlap cover the shape once each."
        },
        {
         "k": "The triangle is a quarter of the rectangle here."
        }
       ],
       "ans": "$30$ m²"
      }
     ],
     "marks": 3
    },
    {
     "id": "g8-p4-f2",
     "type": "frq",
     "level": "On-level",
     "title": "A lawn and a pond",
     "stem": "A lawn $20$ m by $12$ m has a round pond of radius $3$ m in it.\n\n[[geo auto | poly 0,0 10,0 10,6 0,6 | circ 5,3 1.5 | dot 5,3 | side 5,3 6.5,3 3 m | side 10,0 0,0 20 m | side 0,0 0,6 12 m]]",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find the area of grass.",
       "sol": [
        {
         "p": "Subtract the pond from the rectangle."
        },
        {
         "w": "$20 \\times 12 = 240$",
         "r": "Whole area.",
         "m": "M1"
        },
        {
         "w": "$3.14 \\times 3^2 = 28.26$",
         "r": "Pond area.",
         "m": "M1"
        },
        {
         "w": "$240 - 28.26 = 211.74$ m²",
         "r": "Subtract.",
         "m": "A1",
         "rules": [
          [
           "Composite area",
           "area of the whole $=$ sum of the parts, with any cut-out taken away",
           "rectangle minus circle"
          ]
         ],
         "y": "Parts that do not overlap cover the shape once each."
        },
        {
         "k": "Adding the pond back gives the full $240$ m²."
        }
       ],
       "ans": "$211.74$ m²"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "One bag of seed covers $25$ m². How many bags are needed?",
       "sol": [
        {
         "p": "Divide the area by the cover of one bag and round up."
        },
        {
         "w": "$211.74 \\div 25 \\approx 8.5$",
         "r": "Divide by the cover per bag.",
         "m": "M1"
        },
        {
         "w": "$9$ bags",
         "r": "Round up, since part bags are not sold.",
         "m": "A1"
        },
        {
         "k": "Eight bags cover only $200$ m²."
        }
       ],
       "ans": "$9$ bags"
      }
     ],
     "marks": 5
    },
    {
     "id": "g8-p4-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "A path round a pool",
     "stem": "A round pool of radius $4$ m has a path $1$ m wide around it.\n\n[[geo auto | circ 0,0 4 | circ 0,0 2.5 | dot 0,0 | side 0,0 2.5,0 4 m | seg 0,0 0,4 | side 0,2.5 0,4 1 m]]",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find the area of the path.",
       "sol": [
        {
         "p": "The path is a big circle minus the pool."
        },
        {
         "f": "[[geo auto 190 190 | circ 0,0 5 | circ 0,0 4 | dot 0,0 | seg 0,0 5,0 | side 0,0 5,0 5 m | seg 0,0 0,4 | side 0,0 0,4 4 m]]",
         "c": "The outer radius is $4 + 1$. The path is the big circle without the pool."
        },
        {
         "w": "$3.14 \\times 5^2 = 78.5$",
         "r": "Outer circle, radius $5$.",
         "m": "M1"
        },
        {
         "w": "$3.14 \\times 4^2 = 50.24$",
         "r": "Pool circle.",
         "m": "M1"
        },
        {
         "w": "$28.26$ m²",
         "r": "Subtract the pool.",
         "m": "A1",
         "rules": [
          [
           "Composite area",
           "area of the whole $=$ sum of the parts, with any cut-out taken away",
           "outer circle minus inner circle"
          ]
         ],
         "y": "Parts that do not overlap cover the shape once each."
        },
        {
         "k": "Also $3.14 \\times (25 - 16) = 28.26$."
        }
       ],
       "ans": "$28.26$ m²"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Tiles cost $30$ dollars per square meter. Find the cost of tiling the path.",
       "sol": [
        {
         "p": "Multiply the area by the price."
        },
        {
         "w": "$28.26 \\times 30$",
         "r": "Set up the cost.",
         "m": "M1"
        },
        {
         "w": "$847.80$ dollars",
         "r": "Work it out.",
         "m": "A1"
        },
        {
         "k": "About $28$ at $30$ each is $840$."
        }
       ],
       "ans": "$847.80$ dollars"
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
   "id": "g8-a-s-m1",
   "type": "mcq",
   "kind": "Circumference",
   "stem": "A round pool has diameter $15$ m. What is its circumference?\n\n[[geo auto | circ 0,0 3 | dot 0,0 | seg -3,0 3,0 | side -3,0 3,0 15 m]]",
   "opts": [
    {
     "t": "$176.625$ m",
     "fb": "That is the area.",
     "ok": false,
     "y": "Found the area."
    },
    {
     "t": "$23.55$ m",
     "fb": "Use the whole diameter.",
     "ok": false,
     "y": "Used half the diameter."
    },
    {
     "t": "$47.1$ m",
     "fb": "$3.14 \\times 15 = 47.1$.",
     "ok": true
    },
    {
     "t": "$94.2$ m",
     "fb": "The diameter is already given.",
     "ok": false,
     "y": "Doubled it."
    }
   ],
   "sol": [
    {
     "p": "Multiply the diameter by $\\pi$."
    },
    {
     "w": "$3.14 \\times 15 = 47.1$ m",
     "r": "Multiply.",
     "rules": [
      [
       "Circumference",
       "$C = \\pi d = 2\\pi r$",
       "$d = 15$"
      ]
     ],
     "y": "$\\pi$ is the number of diameters that fit once round any circle."
    },
    {
     "k": "Three times the diameter is $45$."
    }
   ],
   "marks": 1,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "g8-a-s-m2",
   "type": "mcq",
   "kind": "Semicircle edge",
   "stem": "What is the perimeter of a semicircle with diameter $22$ cm?\n\n[[geo auto | poly -3,0 3,0 2.99,0.26 2.95,0.52 2.9,0.78 2.82,1.03 2.72,1.27 2.6,1.5 2.46,1.72 2.3,1.93 2.12,2.12 1.93,2.3 1.72,2.46 1.5,2.6 1.27,2.72 1.03,2.82 0.78,2.9 0.52,2.95 0.26,2.99 0,3 -0.26,2.99 -0.52,2.95 -0.78,2.9 -1.03,2.82 -1.27,2.72 -1.5,2.6 -1.72,2.46 -1.93,2.3 -2.12,2.12 -2.3,1.93 -2.46,1.72 -2.6,1.5 -2.72,1.27 -2.82,1.03 -2.9,0.78 -2.95,0.52 -2.99,0.26 | side 3,0 -3,0 22 cm | dot 0,0]]",
   "opts": [
    {
     "t": "$34.54$ cm",
     "fb": "The straight edge is missing.",
     "ok": false,
     "y": "Gave the arc only."
    },
    {
     "t": "$45.54$ cm",
     "fb": "Add the whole diameter.",
     "ok": false,
     "y": "Added half the diameter."
    },
    {
     "t": "$56.54$ cm",
     "fb": "$34.54 + 22$.",
     "ok": true
    },
    {
     "t": "$69.08$ cm",
     "fb": "Only half the circle is there.",
     "ok": false,
     "y": "Used the whole circle."
    }
   ],
   "sol": [
    {
     "p": "Arc plus diameter."
    },
    {
     "f": "[[geo auto 220 150 | poly 3,0 2.963,0.469 2.853,0.927 2.673,1.362 2.427,1.763 2.121,2.121 1.763,2.427 1.362,2.673 0.927,2.853 0.469,2.963 0,3 -0.469,2.963 -0.927,2.853 -1.362,2.673 -1.763,2.427 -2.121,2.121 -2.427,1.763 -2.673,1.362 -2.853,0.927 -2.963,0.469 -3,0 | bold 3,0 2.963,0.469 2.853,0.927 2.673,1.362 2.427,1.763 2.121,2.121 1.763,2.427 1.362,2.673 0.927,2.853 0.469,2.963 0,3 -0.469,2.963 -0.927,2.853 -1.362,2.673 -1.763,2.427 -2.121,2.121 -2.427,1.763 -2.673,1.362 -2.853,0.927 -2.963,0.469 -3,0 -3,0 3,0 | side 3,0 -3,0 22 cm | tag 0,3 n half of π × 22]]",
     "c": "The perimeter goes along the curve and back along the diameter."
    },
    {
     "w": "$\\dfrac12 \\times 3.14 \\times 22 + 22 = 56.54$ cm",
     "r": "Add the two edges.",
     "rules": [
      [
       "Perimeter of a composite shape",
       "add only the edges on the outside",
       "arc plus diameter"
      ]
     ],
     "y": "A line inside the shape is not part of its boundary."
    },
    {
     "k": "The result is about two and a half diameters."
    }
   ],
   "marks": 1,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "g8-a-s-m3",
   "type": "mcq",
   "kind": "Area",
   "stem": "Find the area of a circle with radius $4$ m.\n\n[[geo auto | circ 0,0 3 | dot 0,0 | side 0,0 3,0 4 m]]",
   "opts": [
    {
     "t": "$25.12$ m²",
     "fb": "That is the circumference.",
     "ok": false,
     "y": "Used $2\\pi r$."
    },
    {
     "t": "$200.96$ m²",
     "fb": "The radius is already $4$.",
     "ok": false,
     "y": "Squared the diameter."
    },
    {
     "t": "$50.24$ m²",
     "fb": "$3.14 \\times 16 = 50.24$.",
     "ok": true
    },
    {
     "t": "$12.56$ m²",
     "fb": "Square the radius.",
     "ok": false,
     "y": "Multiplied by $r$ only once."
    }
   ],
   "sol": [
    {
     "p": "Square the radius."
    },
    {
     "w": "$3.14 \\times 4^2 = 50.24$ m²",
     "r": "Work it out.",
     "rules": [
      [
       "Area of a circle",
       "$A = \\pi r^2$, where $r$ is the radius",
       "$r = 4$"
      ]
     ],
     "y": "Cutting a circle into thin slices and fitting them together makes almost a rectangle $r$ high and $\\pi r$ long."
    },
    {
     "k": "A square of side $8$ holds the circle and has area $64$."
    }
   ],
   "marks": 1,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "g8-a-s-m4",
   "type": "mcq",
   "kind": "Cut shape",
   "stem": "A rectangle $11$ m by $8$ m has a semicircle of diameter $8$ m cut out of one end. Find the area left.\n\n[[geo auto | poly 0,0 11,0 10.65,0.02 10.31,0.06 9.96,0.14 9.63,0.24 9.31,0.37 9,0.54 8.71,0.72 8.43,0.94 8.17,1.17 7.94,1.43 7.72,1.71 7.54,2 7.37,2.31 7.24,2.63 7.14,2.96 7.06,3.31 7.02,3.65 7,4 7.02,4.35 7.06,4.69 7.14,5.04 7.24,5.37 7.37,5.69 7.54,6 7.72,6.29 7.94,6.57 8.17,6.83 8.43,7.06 8.71,7.28 9,7.46 9.31,7.63 9.63,7.76 9.96,7.86 10.31,7.94 10.65,7.98 11,8 0,8 | side 11,0 0,0 11 m | side 0,0 0,8 8 m | dash 11,0 11,8]]",
   "opts": [
    {
     "t": "$62.88$ m²",
     "fb": "$88 - 25.12$.",
     "ok": true
    },
    {
     "t": "$37.76$ m²",
     "fb": "Only half a circle is cut.",
     "ok": false,
     "y": "Removed a whole circle."
    },
    {
     "t": "$88$ m²",
     "fb": "That ignores the hole.",
     "ok": false,
     "y": "Left the rectangle whole."
    },
    {
     "t": "$113.12$ m²",
     "fb": "The semicircle is removed.",
     "ok": false,
     "y": "Added instead."
    }
   ],
   "sol": [
    {
     "p": "Take half a circle of radius $4$ away."
    },
    {
     "f": "[[geo auto 240 160 | poly 0,0 11,0 11,0 10.374,0.049 9.764,0.196 9.184,0.436 8.649,0.764 8.172,1.172 7.764,1.649 7.436,2.184 7.196,2.764 7.049,3.374 7,4 7.049,4.626 7.196,5.236 7.436,5.816 7.764,6.351 8.172,6.828 8.649,7.236 9.184,7.564 9.764,7.804 10.374,7.951 11,8 0,8 | dash 11,0 11,8 | dot 11,4 | dash 7,4 11,4 | tag 9,4 n 4 m | side 11,0 0,0 11 m | side 0,0 0,8 8 m]]",
     "c": "Take the semicircle away from the full rectangle. Its radius is half of $8$ m."
    },
    {
     "w": "$11 \\times 8 - \\dfrac12 \\times 3.14 \\times 4^2 = 62.88$ m²",
     "r": "Subtract.",
     "rules": [
      [
       "Composite area",
       "area of the whole $=$ sum of the parts, with any cut-out taken away",
       "rectangle minus semicircle"
      ]
     ],
     "y": "Parts that do not overlap cover the shape once each."
    },
    {
     "k": "The cut is less than a third of the rectangle."
    }
   ],
   "marks": 1,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "g8-a-s-f1",
   "type": "frq",
   "level": "On-level",
   "title": "A rolling hoop",
   "stem": "A hoop has diameter $80$ cm.\n\n[[geo auto | circ 0,0 3 | dot 0,0 | seg -3,0 3,0 | side -3,0 3,0 80 cm]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find its circumference.",
     "sol": [
      {
       "p": "Use $\\pi$ times the diameter."
      },
      {
       "w": "$3.14 \\times 80$",
       "r": "Put in the diameter.",
       "m": "M1"
      },
      {
       "w": "$251.2$ cm",
       "r": "Work it out.",
       "m": "A1",
       "rules": [
        [
         "Circumference",
         "$C = \\pi d = 2\\pi r$",
         "$d = 80$"
        ]
       ],
       "y": "$\\pi$ is the number of diameters that fit once round any circle."
      },
      {
       "k": "Three hoop widths, $240$ cm, is just under one turn."
      }
     ],
     "ans": "$251.2$ cm"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "It rolls $20$ full turns. How many meters does it travel?",
     "sol": [
      {
       "p": "One turn covers one circumference."
      },
      {
       "w": "$251.2 \\times 20 = 5024$ cm",
       "r": "Multiply by the turns.",
       "m": "M1"
      },
      {
       "w": "$50.24$ m",
       "r": "Change to meters.",
       "m": "A1"
      },
      {
       "k": "Each turn is about $2.5$ m, so $20$ turns are about $50$ m."
      }
     ],
     "ans": "$50.24$ m"
    }
   ],
   "marks": 4,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "g8-a-s-f2",
   "type": "frq",
   "level": "On-level",
   "title": "A doorway",
   "stem": "A doorway is a rectangle $1$ m wide and $2$ m tall with a semicircle on top.\n\n[[geo auto | poly 0,0 2,0 2,4 2,4.09 1.98,4.17 1.97,4.26 1.94,4.34 1.91,4.42 1.87,4.5 1.82,4.57 1.77,4.64 1.71,4.71 1.64,4.77 1.57,4.82 1.5,4.87 1.42,4.91 1.34,4.94 1.26,4.97 1.17,4.98 1.09,5 1,5 0.91,5 0.83,4.98 0.74,4.97 0.66,4.94 0.58,4.91 0.5,4.87 0.43,4.82 0.36,4.77 0.29,4.71 0.23,4.64 0.18,4.57 0.13,4.5 0.09,4.42 0.06,4.34 0.03,4.26 0.02,4.17 0,4.09 0,4 | side 2,0 0,0 1 m | side 0,0 0,4 2 m | dash 0,4 2,4]]",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "A frame goes all round the doorway, including the floor edge. How long is it?",
     "sol": [
      {
       "p": "The top of the rectangle is inside, so it does not count."
      },
      {
       "f": "[[geo auto 180 230 | poly 0,0 2,0 2,4 1.988,4.156 1.951,4.309 1.891,4.454 1.809,4.588 1.707,4.707 1.588,4.809 1.454,4.891 1.309,4.951 1.156,4.988 1,5 0.844,4.988 0.691,4.951 0.546,4.891 0.412,4.809 0.293,4.707 0.191,4.588 0.109,4.454 0.049,4.309 0.012,4.156 0,4 | bold 0,0 2,0 2,4 1.988,4.156 1.951,4.309 1.891,4.454 1.809,4.588 1.707,4.707 1.588,4.809 1.454,4.891 1.309,4.951 1.156,4.988 1,5 0.844,4.988 0.691,4.951 0.546,4.891 0.412,4.809 0.293,4.707 0.191,4.588 0.109,4.454 0.049,4.309 0.012,4.156 0,4 0,0 | dash 0,4 2,4 | side 2,0 0,0 1 m | side 2,4 2,0 2 m | side 0,0 0,4 2 m | tag 1,5 n half circle]]",
       "c": "Follow the frame. The dashed line is not part of it."
      },
      {
       "w": "$2 + 2 + 1$",
       "r": "Add the straight edges.",
       "m": "M1"
      },
      {
       "w": "$\\dfrac12 \\times 3.14 \\times 1 = 1.57$",
       "r": "Find the arc.",
       "m": "M1"
      },
      {
       "w": "$6.57$ m",
       "r": "Add them.",
       "m": "A1",
       "rules": [
        [
         "Perimeter of a composite shape",
         "add only the edges on the outside",
         "dashed edge left out"
        ]
       ],
       "y": "A line inside the shape is not part of its boundary."
      },
      {
       "k": "The frame is a little more than the $6$ m round a $2 \\times 1$ rectangle."
      }
     ],
     "ans": "$6.57$ m"
    }
   ],
   "marks": 3,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "g8-a-s-f3",
   "type": "frq",
   "level": "On-level",
   "title": "A sprinkler",
   "stem": "A sprinkler waters a circle of radius $12$ m.\n\n[[geo auto | circ 0,0 3 | dot 0,0 | side 0,0 3,0 12 m]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "What area does it water?",
     "sol": [
      {
       "p": "Square the radius and multiply by $\\pi$."
      },
      {
       "w": "$3.14 \\times 144$",
       "r": "Square $12$ first.",
       "m": "M1"
      },
      {
       "w": "$452.16$ m²",
       "r": "Multiply it out.",
       "m": "A1",
       "rules": [
        [
         "Area of a circle",
         "$A = \\pi r^2$, where $r$ is the radius",
         "$r = 12$"
        ]
       ],
       "y": "Cutting a circle into thin slices and fitting them together makes almost a rectangle $r$ high and $\\pi r$ long."
      },
      {
       "k": "It is near $3 \\times 144 = 432$."
      }
     ],
     "ans": "$452.16$ m²"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "The lawn has area $600$ m². About what percent of it is watered?",
     "sol": [
      {
       "p": "Divide the watered area by the whole."
      },
      {
       "f": "[[geo auto 330 100 | plain 0,0 12,0 12,1.1 0,1.1 | part 0,0 9.043,0 9.043,1.1 0,1.1 | seg 0,-0.25 0,1.35 | name 0,1.85 0% | name 0,-0.8 0 | seg 9.043,-0.25 9.043,1.35 | name 9.043,1.85 ? | name 9.043,-0.8 452.16 | seg 12,-0.25 12,1.35 | name 12,1.85 100% | name 12,-0.8 600]]",
       "c": ""
      },
      {
       "w": "$452.16 \\div 600 = 0.7536$",
       "r": "Divide part by whole.",
       "m": "M1"
      },
      {
       "w": "About $75\\%$",
       "r": "Change to a percent.",
       "m": "A1"
      },
      {
       "k": "Three quarters of $600$ is $450$."
      }
     ],
     "ans": "About $75\\%$"
    }
   ],
   "marks": 4,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "g8-a-s-f4",
   "type": "frq",
   "level": "On-level",
   "title": "A sports court",
   "stem": "A court is a $14$ m by $9$ m rectangle with a semicircle on each $9$ m end.\n\n[[geo auto | poly 7,0 7.2,0.01 7.39,0.03 7.58,0.08 7.77,0.14 7.95,0.21 8.12,0.3 8.29,0.41 8.45,0.53 8.59,0.66 8.72,0.8 8.84,0.96 8.95,1.13 9.04,1.3 9.11,1.48 9.17,1.67 9.22,1.86 9.24,2.05 9.25,2.25 9.24,2.45 9.22,2.64 9.17,2.83 9.11,3.02 9.04,3.2 8.95,3.38 8.84,3.54 8.72,3.7 8.59,3.84 8.45,3.97 8.29,4.09 8.12,4.2 7.95,4.29 7.77,4.36 7.58,4.42 7.39,4.47 7.2,4.49 7,4.5 0,4.5 -0.2,4.49 -0.39,4.47 -0.58,4.42 -0.77,4.36 -0.95,4.29 -1.12,4.2 -1.29,4.09 -1.45,3.97 -1.59,3.84 -1.72,3.7 -1.84,3.54 -1.95,3.38 -2.04,3.2 -2.11,3.02 -2.17,2.83 -2.22,2.64 -2.24,2.45 -2.25,2.25 -2.24,2.05 -2.22,1.86 -2.17,1.67 -2.11,1.48 -2.04,1.3 -1.95,1.12 -1.84,0.96 -1.72,0.8 -1.59,0.66 -1.45,0.53 -1.29,0.41 -1.13,0.3 -0.95,0.21 -0.77,0.14 -0.58,0.08 -0.39,0.03 -0.2,0.01 0,0 | side 7,0 0,0 14 m | seg 7,0 7,4.5 | side 7,4.5 7,0 9 m]]",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find the total area.",
     "sol": [
      {
       "p": "The two semicircles make one circle of diameter $9$."
      },
      {
       "f": "[[geo auto 290 150 | poly 4.5,0 18.5,0 18.5,9 4.5,9 | part 18.5,0 18.5,0 19.204,0.055 19.891,0.22 20.543,0.49 21.145,0.859 21.682,1.318 22.141,1.855 22.51,2.457 22.78,3.109 22.945,3.796 23,4.5 22.945,5.204 22.78,5.891 22.51,6.543 22.141,7.145 21.682,7.682 21.145,8.141 20.543,8.51 19.891,8.78 19.204,8.945 18.5,9 | part 4.5,9 3.796,8.945 3.109,8.78 2.457,8.51 1.855,8.141 1.318,7.682 0.859,7.145 0.49,6.543 0.22,5.891 0.055,5.204 0,4.5 0.055,3.796 0.22,3.109 0.49,2.457 0.859,1.855 1.318,1.318 1.855,0.859 2.457,0.49 3.109,0.22 3.796,0.055 4.5,0 | name 11.5,4.5 14 × 9 | side 18.5,4.5 23,4.5 4.5 m | seg 18.5,4.5 23,4.5]]",
       "c": "The two semicircles make one circle of radius $4.5$ m."
      },
      {
       "w": "$14 \\times 9 = 126$",
       "r": "Rectangle area.",
       "m": "M1"
      },
      {
       "w": "$3.14 \\times 4.5^2 = 63.585$",
       "r": "Area of the full circle.",
       "m": "M1"
      },
      {
       "w": "$189.585$ m²",
       "r": "Add the parts.",
       "m": "A1",
       "rules": [
        [
         "Composite area",
         "area of the whole $=$ sum of the parts, with any cut-out taken away",
         "rectangle plus circle"
        ]
       ],
       "y": "Parts that do not overlap cover the shape once each."
      },
      {
       "k": "The circle is about half the rectangle."
      }
     ],
     "ans": "$189.585$ m²"
    }
   ],
   "marks": 3,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "g8-a-s-f5",
   "type": "frq",
   "level": "Multistage",
   "title": "A circle from its edge",
   "stem": "A circle has circumference $31.4$ cm.\n\n[[geo auto | circ 0,0 3 | dot 0,0 | name 0,-1 C = 31.4 cm]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find its diameter and radius.",
     "sol": [
      {
       "p": "Divide by $\\pi$ to get the diameter, then halve it for the radius."
      },
      {
       "w": "$31.4 \\div 3.14 = 10$",
       "r": "Find the diameter.",
       "m": "M1"
      },
      {
       "w": "Diameter $10$ cm, radius $10 \\div 2 = 5$ cm",
       "r": "Halve it for the radius.",
       "m": "A1",
       "rules": [
        [
         "Circumference",
         "$C = \\pi d = 2\\pi r$",
         "$C = 31.4$"
        ]
       ],
       "y": "$\\pi$ is the number of diameters that fit once round any circle."
      },
      {
       "k": "Ten centimeters times $3.14$ gives back $31.4$."
      }
     ],
     "ans": "$10$ cm, $5$ cm"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find its area.",
     "sol": [
      {
       "p": "Use the radius from part (a)."
      },
      {
       "f": "[[geo auto 160 160 | circ 0,0 3 | dot 0,0 | seg 0,0 3,0 | side 0,0 3,0 5 cm]]",
       "c": "Use the radius that was just found."
      },
      {
       "w": "$3.14 \\times 5^2$",
       "r": "Square the radius.",
       "m": "M1"
      },
      {
       "w": "$78.5$ cm²",
       "r": "Work it out.",
       "m": "A1",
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
       "k": "The circle sits inside a $10$ by $10$ square."
      }
     ],
     "ans": "$78.5$ cm²"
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
   "id": "g8-a-s-f6",
   "type": "frq",
   "level": "Multistage",
   "title": "A flower bed",
   "stem": "A garden is a $12$ m by $6$ m rectangle with a semicircular flower bed joined to one $6$ m end.\n\n[[geo auto | poly 0,0 12,0 12.26,0.01 12.52,0.05 12.78,0.1 13.03,0.18 13.27,0.28 13.5,0.4 13.72,0.54 13.93,0.7 14.12,0.88 14.3,1.07 14.46,1.28 14.6,1.5 14.72,1.73 14.82,1.97 14.9,2.22 14.95,2.48 14.99,2.74 15,3 14.99,3.26 14.95,3.52 14.9,3.78 14.82,4.03 14.72,4.27 14.6,4.5 14.46,4.72 14.3,4.93 14.12,5.12 13.93,5.3 13.72,5.46 13.5,5.6 13.27,5.72 13.03,5.82 12.78,5.9 12.52,5.95 12.26,5.99 12,6 0,6 | side 12,0 0,0 12 m | side 0,0 0,6 6 m | dash 12,0 12,6]]",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find the total area.",
     "sol": [
      {
       "p": "Add a rectangle and half a circle of radius $3$."
      },
      {
       "f": "[[geo auto 270 140 | poly 0,0 12,0 12,6 0,6 | part 12,0 12,0 12.469,0.037 12.927,0.147 13.362,0.327 13.763,0.573 14.121,0.879 14.427,1.237 14.673,1.638 14.853,2.073 14.963,2.531 15,3 14.963,3.469 14.853,3.927 14.673,4.362 14.427,4.763 14.121,5.121 13.763,5.427 13.362,5.673 12.927,5.853 12.469,5.963 12,6 | name 6,3 12 × 6 | seg 12,3 15,3 | side 12,3 15,3 3 m]]",
       "c": "Split the shape. The radius is half of $6$ m."
      },
      {
       "w": "$12 \\times 6 = 72$",
       "r": "Rectangle area.",
       "m": "M1"
      },
      {
       "w": "$\\dfrac12 \\times 3.14 \\times 3^2 = 14.13$",
       "r": "Semicircle area.",
       "m": "M1"
      },
      {
       "w": "$86.13$ m²",
       "r": "Add them.",
       "m": "A1",
       "rules": [
        [
         "Composite area",
         "area of the whole $=$ sum of the parts, with any cut-out taken away",
         "rectangle plus semicircle"
        ]
       ],
       "y": "Parts that do not overlap cover the shape once each."
      },
      {
       "k": "Half a circle of radius $3$ fits in a $6 \\times 3$ box."
      }
     ],
     "ans": "$86.13$ m²"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "A fence goes round the outside. Fencing costs $8$ dollars per meter. Find the cost.",
     "sol": [
      {
       "p": "Trace the outside, leaving out the joining side."
      },
      {
       "w": "$12 + 12 + 6 + \\dfrac12 \\times 3.14 \\times 6 = 39.42$ m",
       "r": "Add the edges.",
       "m": "M1"
      },
      {
       "w": "$39.42 \\times 8$",
       "r": "Multiply by the price.",
       "m": "M1"
      },
      {
       "w": "$315.36$ dollars",
       "r": "Work it out.",
       "m": "A1",
       "rules": [
        [
         "Perimeter of a composite shape",
         "add only the edges on the outside",
         "dashed edge left out"
        ]
       ],
       "y": "A line inside the shape is not part of its boundary."
      },
      {
       "k": "About $40$ m at $8$ each is $320$."
      }
     ],
     "ans": "$315.36$ dollars"
    }
   ],
   "marks": 6,
   "pages": [
    2,
    4
   ],
   "calc": true
  }
 ],
 "setb": [
  {
   "id": "g8-b-s-m1",
   "type": "mcq",
   "kind": "Radius",
   "stem": "A circular plate has circumference $94.2$ cm. What is its radius?\n\n[[geo auto | circ 0,0 3 | dot 0,0 | name 0,-1 C = 94.2 cm]]",
   "opts": [
    {
     "t": "$30$ cm",
     "fb": "That is the diameter.",
     "ok": false,
     "y": "Stopped at the diameter."
    },
    {
     "t": "$295.788$ cm",
     "fb": "A radius is shorter than the edge.",
     "ok": false,
     "y": "Multiplied by $\\pi$."
    },
    {
     "t": "$47.1$ cm",
     "fb": "Divide by $\\pi$ too.",
     "ok": false,
     "y": "Only halved."
    },
    {
     "t": "$15$ cm",
     "fb": "$94.2 \\div 3.14 = 30$, then halve.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "Undo $\\pi$, then halve."
    },
    {
     "f": "[[geo auto 160 160 | circ 0,0 3 | dot 0,0 | seg 0,0 3,0 | side 0,0 3,0 r | dash -3,0 0,0 | name 0,1.6 C = 94.2 cm]]",
     "c": "The diameter is twice the radius $r$."
    },
    {
     "w": "$94.2 \\div 3.14 = 30$ and $30 \\div 2 = 15$",
     "r": "Divide twice.",
     "rules": [
      [
       "Circumference",
       "$C = \\pi d = 2\\pi r$",
       "$C = 94.2$"
      ]
     ],
     "y": "$\\pi$ is the number of diameters that fit once round any circle."
    },
    {
     "k": "A radius of $15$ sends the plate's edge back to $94.2$ cm."
    }
   ],
   "marks": 1,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "g8-b-s-m2",
   "type": "mcq",
   "kind": "Quarter turn",
   "stem": "Find the perimeter of a quarter circle with radius $10$ cm.\n\n[[geo auto | poly 0,0 4,0 4,0.17 3.98,0.35 3.97,0.52 3.94,0.69 3.91,0.87 3.86,1.04 3.81,1.2 3.76,1.37 3.7,1.53 3.63,1.69 3.55,1.85 3.46,2 3.37,2.15 3.28,2.29 3.17,2.44 3.06,2.57 2.95,2.7 2.83,2.83 2.7,2.95 2.57,3.06 2.44,3.17 2.29,3.28 2.15,3.37 2,3.46 1.85,3.55 1.69,3.63 1.53,3.7 1.37,3.76 1.2,3.81 1.04,3.86 0.87,3.91 0.69,3.94 0.52,3.97 0.35,3.98 0.17,4 0,4 | side 4,0 0,0 10 cm | rt 0,0 4,0 0,4]]",
   "opts": [
    {
     "t": "$15.7$ cm",
     "fb": "Count the two radii.",
     "ok": false,
     "y": "Curve only."
    },
    {
     "t": "$82.8$ cm",
     "fb": "Only a quarter of the circle is there.",
     "ok": false,
     "y": "Used the whole circle."
    },
    {
     "t": "$35.7$ cm",
     "fb": "$15.7$ of curve plus $20$ of straight edge.",
     "ok": true
    },
    {
     "t": "$25.7$ cm",
     "fb": "There are two radii.",
     "ok": false,
     "y": "Added one radius."
    }
   ],
   "sol": [
    {
     "p": "Curve plus two radii."
    },
    {
     "f": "[[geo auto 190 180 | poly 0,0 4,0 3.951,0.626 3.804,1.236 3.564,1.816 3.236,2.351 2.828,2.828 2.351,3.236 1.816,3.564 1.236,3.804 0.626,3.951 0,4 | bold 0,0 4,0 3.951,0.626 3.804,1.236 3.564,1.816 3.236,2.351 2.828,2.828 2.351,3.236 1.816,3.564 1.236,3.804 0.626,3.951 0,4 0,0 | side 4,0 0,0 10 cm | side 0,0 0,4 10 cm | tag 2.83,2.83 ne one quarter of the circle]]",
     "c": "The perimeter has one curve and two straight sides."
    },
    {
     "w": "$\\dfrac14 \\times 62.8 + 20 = 35.7$ cm",
     "r": "Add the edges.",
     "rules": [
      [
       "Perimeter of a composite shape",
       "add only the edges on the outside",
       "arc plus two radii"
      ]
     ],
     "y": "A line inside the shape is not part of its boundary."
    },
    {
     "k": "It is a little over three radii."
    }
   ],
   "marks": 1,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "g8-b-s-m3",
   "type": "mcq",
   "kind": "Half disc",
   "stem": "A semicircular table top has diameter $12$ m. What is its area?\n\n[[geo auto | poly -3,0 3,0 2.99,0.26 2.95,0.52 2.9,0.78 2.82,1.03 2.72,1.27 2.6,1.5 2.46,1.72 2.3,1.93 2.12,2.12 1.93,2.3 1.72,2.46 1.5,2.6 1.27,2.72 1.03,2.82 0.78,2.9 0.52,2.95 0.26,2.99 0,3 -0.26,2.99 -0.52,2.95 -0.78,2.9 -1.03,2.82 -1.27,2.72 -1.5,2.6 -1.72,2.46 -1.93,2.3 -2.12,2.12 -2.3,1.93 -2.46,1.72 -2.6,1.5 -2.72,1.27 -2.82,1.03 -2.9,0.78 -2.95,0.52 -2.99,0.26 | side 3,0 -3,0 12 m | dot 0,0]]",
   "opts": [
    {
     "t": "$113.04$ m²",
     "fb": "That is a whole circle.",
     "ok": false,
     "y": "Forgot to halve."
    },
    {
     "t": "$18.84$ m²",
     "fb": "That is the curved edge.",
     "ok": false,
     "y": "Found a length."
    },
    {
     "t": "$56.52$ m²",
     "fb": "Half of $3.14 \\times 36$.",
     "ok": true
    },
    {
     "t": "$226.08$ m²",
     "fb": "The radius is $6$, not $12$.",
     "ok": false,
     "y": "Used the diameter as radius."
    }
   ],
   "sol": [
    {
     "p": "Halve the diameter, then halve the circle."
    },
    {
     "f": "[[geo auto 170 170 | circ 0,0 3 | part 3,0 2.963,0.469 2.853,0.927 2.673,1.362 2.427,1.763 2.121,2.121 1.763,2.427 1.362,2.673 0.927,2.853 0.469,2.963 0,3 -0.469,2.963 -0.927,2.853 -1.362,2.673 -1.763,2.427 -2.121,2.121 -2.427,1.763 -2.673,1.362 -2.853,0.927 -2.963,0.469 -3,0 | seg 0,0 3,0 | side 0,0 3,0 6 m]]",
     "c": "The table is half of a full circle of radius $6$ m."
    },
    {
     "w": "$\\dfrac12 \\times 3.14 \\times 6^2 = 56.52$ m²",
     "r": "Work it out.",
     "rules": [
      [
       "Area of a circle",
       "$A = \\pi r^2$, where $r$ is the radius",
       "half of $r = 6$"
      ]
     ],
     "y": "Cutting a circle into thin slices and fitting them together makes almost a rectangle $r$ high and $\\pi r$ long."
    },
    {
     "k": "A $12$ by $6$ rectangle of area $72$ holds it."
    }
   ],
   "marks": 1,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "g8-b-s-m4",
   "type": "mcq",
   "kind": "Ring",
   "stem": "A ring is a circle of radius $5$ cm with a circle of radius $3$ cm cut from the middle. What is its area?\n\n[[geo auto | circ 0,0 4 | circ 0,0 2.4 | dot 0,0 | side 0,0 2.4,0 3 cm | seg 0,0 0,4 | name 0.7,3 5 cm]]",
   "opts": [
    {
     "t": "$12.56$ cm²",
     "fb": "Subtract areas, not radii.",
     "ok": false,
     "y": "Used $\\pi \\times 2^2$."
    },
    {
     "t": "$78.5$ cm²",
     "fb": "That is the whole disc.",
     "ok": false,
     "y": "Ignored the hole."
    },
    {
     "t": "$50.24$ cm²",
     "fb": "$78.5 - 28.26$.",
     "ok": true
    },
    {
     "t": "$106.76$ cm²",
     "fb": "The hole is removed.",
     "ok": false,
     "y": "Added the areas."
    }
   ],
   "sol": [
    {
     "p": "Big area minus small area."
    },
    {
     "f": "[[geo auto 180 180 | part 5,0 4.938,0.782 4.755,1.545 4.455,2.27 4.045,2.939 3.536,3.536 2.939,4.045 2.27,4.455 1.545,4.755 0.782,4.938 0,5 -0.782,4.938 -1.545,4.755 -2.27,4.455 -2.939,4.045 -3.536,3.536 -4.045,2.939 -4.455,2.27 -4.755,1.545 -4.938,0.782 -5,0 -4.938,-0.782 -4.755,-1.545 -4.455,-2.27 -4.045,-2.939 -3.536,-3.536 -2.939,-4.045 -2.27,-4.455 -1.545,-4.755 -0.782,-4.938 0,-5 0.782,-4.938 1.545,-4.755 2.27,-4.455 2.939,-4.045 3.536,-3.536 4.045,-2.939 4.455,-2.27 4.755,-1.545 4.938,-0.782 5,0 3,0 2.963,-0.469 2.853,-0.927 2.673,-1.362 2.427,-1.763 2.121,-2.121 1.763,-2.427 1.362,-2.673 0.927,-2.853 0.469,-2.963 0,-3 -0.469,-2.963 -0.927,-2.853 -1.362,-2.673 -1.763,-2.427 -2.121,-2.121 -2.427,-1.763 -2.673,-1.362 -2.853,-0.927 -2.963,-0.469 -3,0 -2.963,0.469 -2.853,0.927 -2.673,1.362 -2.427,1.763 -2.121,2.121 -1.763,2.427 -1.362,2.673 -0.927,2.853 -0.469,2.963 0,3 0.469,2.963 0.927,2.853 1.362,2.673 1.763,2.427 2.121,2.121 2.427,1.763 2.673,1.362 2.853,0.927 2.963,0.469 3,0 | circ 0,0 5 | circ 0,0 3 | dot 0,0 | seg 0,0 3,0 | side 0,0 3,0 3 cm | seg 0,0 0,5 | tag 0,4 w 5 cm]]",
     "c": "The ring is the large circle without the small one."
    },
    {
     "w": "$3.14 \\times 25 - 3.14 \\times 9 = 50.24$ cm²",
     "r": "Subtract the hole.",
     "rules": [
      [
       "Composite area",
       "area of the whole $=$ sum of the parts, with any cut-out taken away",
       "outer circle minus inner circle"
      ]
     ],
     "y": "Parts that do not overlap cover the shape once each."
    },
    {
     "k": "$3.14 \\times 16 = 50.24$ as well."
    }
   ],
   "marks": 1,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "g8-b-s-f1",
   "type": "frq",
   "level": "On-level",
   "title": "Measuring with a wheel",
   "stem": "A measuring wheel travels $31.4$ m in $20$ full turns.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "How far does it travel in one turn?",
     "sol": [
      {
       "p": "Share the distance between the turns."
      },
      {
       "w": "$31.4 \\div 20$",
       "r": "Divide by the turns.",
       "m": "M1"
      },
      {
       "w": "$1.57$ m",
       "r": "Work it out.",
       "m": "A1"
      },
      {
       "k": "Twenty lots of $1.57$ make $31.4$."
      }
     ],
     "ans": "$1.57$ m"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the diameter of the wheel.",
     "sol": [
      {
       "p": "One turn is one circumference."
      },
      {
       "f": "[[geo auto 160 160 | circ 0,0 3 | dot 0,0 | seg -3,0 3,0 | side 3,0 -3,0 d | tag 0,3 n 1.57 m around]]",
       "c": "One turn is one circumference. Let $d$ be the diameter."
      },
      {
       "w": "$d = 1.57 \\div 3.14$",
       "r": "Divide by $\\pi$.",
       "m": "M1"
      },
      {
       "w": "$0.5$ m",
       "r": "Work it out.",
       "m": "A1",
       "rules": [
        [
         "Circumference",
         "$C = \\pi d = 2\\pi r$",
         "$C = 1.57$"
        ]
       ],
       "y": "$\\pi$ is the number of diameters that fit once round any circle."
      },
      {
       "k": "Half a meter times $3.14$ is $1.57$."
      }
     ],
     "ans": "$0.5$ m"
    }
   ],
   "marks": 4,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "g8-b-s-f2",
   "type": "frq",
   "level": "On-level",
   "title": "Which needs more ribbon",
   "stem": "A round badge has diameter $10$ cm. A square badge has side $8$ cm. A ribbon goes round the edge of each.\n\n[[geo auto | circ 0,0 3 | dot 0,0 | seg -3,0 3,0 | side -3,0 3,0 10 cm | poly 5,-2.4 9.8,-2.4 9.8,2.4 5,2.4 | side 9.8,-2.4 5,-2.4 8 cm]]",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Which needs more ribbon, and how much more?",
     "sol": [
      {
       "p": "Find both distances round, then compare."
      },
      {
       "w": "$3.14 \\times 10 = 31.4$",
       "r": "Round the circle.",
       "m": "M1"
      },
      {
       "w": "$4 \\times 8 = 32$",
       "r": "Round the square.",
       "m": "M1"
      },
      {
       "w": "The square, by $0.6$ cm",
       "r": "Compare them.",
       "m": "A1",
       "rules": [
        [
         "Circumference",
         "$C = \\pi d = 2\\pi r$",
         "$d = 10$"
        ]
       ],
       "y": "$\\pi$ is the number of diameters that fit once round any circle."
      },
      {
       "k": "The gap between the two ribbons is only a little over half a centimeter."
      }
     ],
     "ans": "The square, by $0.6$ cm"
    }
   ],
   "marks": 3,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "g8-b-s-f3",
   "type": "frq",
   "level": "On-level",
   "title": "Sharing a cake",
   "stem": "A round cake has radius $10$ cm and is cut into $8$ equal slices.\n\n[[geo auto | circ 0,0 3 | dot 0,0 | seg 0,0 3,0 | seg 0,0 2.12,2.12 | seg 0,0 0,3 | seg 0,0 -2.12,2.12 | seg 0,0 -3,0 | seg 0,0 -2.12,-2.12 | seg 0,0 0,-3 | seg 0,0 2.12,-2.12 | side 0,0 3,0 10 cm]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the area of the top of the cake.",
     "sol": [
      {
       "p": "Use the radius squared."
      },
      {
       "w": "$3.14 \\times 100$",
       "r": "Square the radius.",
       "m": "M1"
      },
      {
       "w": "$314$ cm²",
       "r": "Work it out.",
       "m": "A1",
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
       "k": "It is a little over $3 \\times 100$."
      }
     ],
     "ans": "$314$ cm²"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "Find the area of the top of one slice.",
     "sol": [
      {
       "p": "The slices are equal."
      },
      {
       "w": "$314 \\div 8 = 39.25$ cm²",
       "r": "Share the area.",
       "m": "A1"
      },
      {
       "k": "Eight slices of $39.25$ rebuild $314$."
      }
     ],
     "ans": "$39.25$ cm²"
    }
   ],
   "marks": 3,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "g8-b-s-f4",
   "type": "frq",
   "level": "On-level",
   "title": "Tiling a floor",
   "stem": "The floor of a room has the L shape shown.\n\n[[geo auto | poly 0,0 9,0 9,5 4,5 4,9 0,9 | side 9,0 0,0 9 m | side 0,0 0,9 9 m | side 4,5 9,5 5 m | side 4,9 4,5 4 m]]",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find the floor area.",
     "sol": [
      {
       "p": "Split the shape into two rectangles."
      },
      {
       "f": "[[geo auto 190 180 | poly 0,0 9,0 9,5 0,5 | part 0,5 4,5 4,9 0,9 | name 4.5,2.5 9 × 5 | name 2,7 4 × 4]]",
       "c": "Cut the L into two rectangles."
      },
      {
       "w": "$9 \\times 5 = 45$",
       "r": "Bottom rectangle.",
       "m": "M1"
      },
      {
       "w": "$4 \\times 4 = 16$",
       "r": "Top rectangle.",
       "m": "M1"
      },
      {
       "w": "$61$ m²",
       "r": "Add them.",
       "m": "A1",
       "rules": [
        [
         "Composite area",
         "area of the whole $=$ sum of the parts, with any cut-out taken away",
         "two rectangles"
        ]
       ],
       "y": "Parts that do not overlap cover the shape once each."
      },
      {
       "k": "A $9 \\times 9$ square less the $5 \\times 4$ gap also gives $61$."
      }
     ],
     "ans": "$61$ m²"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Each tile covers $0.25$ m². How many tiles are needed?",
     "sol": [
      {
       "p": "Divide the area by the area of one tile."
      },
      {
       "w": "$61 \\div 0.25$",
       "r": "Divide by the tile area.",
       "m": "M1"
      },
      {
       "w": "$244$ tiles",
       "r": "Work it out.",
       "m": "A1"
      },
      {
       "k": "Four tiles cover each square meter, and $4 \\times 61 = 244$."
      }
     ],
     "ans": "$244$ tiles"
    }
   ],
   "marks": 5,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "g8-b-s-f5",
   "type": "frq",
   "level": "Multistage",
   "title": "Doubling a radius",
   "stem": "One circle has radius $3$ m and another has radius $6$ m.\n\n[[geo auto | circ 0,0 1.5 | dot 0,0 | side 0,0 1.5,0 3 m | circ 5,0 3 | dot 5,0 | side 5,0 8,0 6 m]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find both circumferences.",
     "sol": [
      {
       "p": "Use $2\\pi r$ twice."
      },
      {
       "w": "$2 \\times 3.14 \\times 3 = 18.84$",
       "r": "Small circle.",
       "m": "M1"
      },
      {
       "w": "$18.84$ m and $37.68$ m",
       "r": "Large circle.",
       "m": "A1",
       "rules": [
        [
         "Circumference",
         "$C = \\pi d = 2\\pi r$",
         "$r = 3$ and $r = 6$"
        ]
       ],
       "y": "$\\pi$ is the number of diameters that fit once round any circle."
      },
      {
       "k": "The second is exactly twice the first."
      }
     ],
     "ans": "$18.84$ m, $37.68$ m"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find both areas.",
     "sol": [
      {
       "p": "Square each radius."
      },
      {
       "w": "$3.14 \\times 9 = 28.26$",
       "r": "Small area.",
       "m": "M1"
      },
      {
       "w": "$28.26$ m² and $113.04$ m²",
       "r": "Large area.",
       "m": "A1",
       "rules": [
        [
         "Area of a circle",
         "$A = \\pi r^2$, where $r$ is the radius",
         "$r = 3$ and $r = 6$"
        ]
       ],
       "y": "Cutting a circle into thin slices and fitting them together makes almost a rectangle $r$ high and $\\pi r$ long."
      },
      {
       "k": "The radius $6$ gives $36$ squared units against $9$."
      }
     ],
     "ans": "$28.26$ m², $113.04$ m²"
    },
    {
     "label": "c",
     "marks": 1,
     "text": "How many times as large is the second area?",
     "sol": [
      {
       "p": "Divide the areas."
      },
      {
       "w": "$113.04 \\div 28.26 = 4$",
       "r": "Divide the larger by the smaller.",
       "m": "A1"
      },
      {
       "k": "Doubling a length multiplies an area by two twice."
      }
     ],
     "ans": "$4$ times"
    }
   ],
   "marks": 5,
   "pages": [
    1,
    3
   ],
   "calc": true
  },
  {
   "id": "g8-b-s-f6",
   "type": "frq",
   "level": "Multistage",
   "title": "An arched window",
   "stem": "A window is a rectangle $1.2$ m wide and $1.5$ m tall with a semicircle on top.\n\n[[geo auto | poly 0,0 2.4,0 2.4,3 2.4,3.1 2.38,3.21 2.36,3.31 2.33,3.41 2.29,3.51 2.24,3.6 2.18,3.69 2.12,3.77 2.05,3.85 1.97,3.92 1.89,3.98 1.8,4.04 1.71,4.09 1.61,4.13 1.51,4.16 1.41,4.18 1.3,4.2 1.2,4.2 1.1,4.2 0.99,4.18 0.89,4.16 0.79,4.13 0.69,4.09 0.6,4.04 0.51,3.98 0.43,3.92 0.35,3.85 0.28,3.77 0.22,3.69 0.16,3.6 0.11,3.51 0.07,3.41 0.04,3.31 0.02,3.21 0,3.1 0,3 | side 2.4,0 0,0 1.2 m | side 0,0 0,3 1.5 m | dash 0,3 2.4,3]]",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find the area of glass.",
     "sol": [
      {
       "p": "Add the rectangle and half a circle of radius $0.6$."
      },
      {
       "f": "[[geo auto 170 220 | poly 0,0 2.4,0 2.4,3 0,3 | part 2.4,3 2.385,3.188 2.341,3.371 2.269,3.545 2.171,3.705 2.049,3.849 1.905,3.971 1.745,4.069 1.571,4.141 1.388,4.185 1.2,4.2 1.012,4.185 0.829,4.141 0.655,4.069 0.495,3.971 0.351,3.849 0.229,3.705 0.131,3.545 0.059,3.371 0.015,3.188 0,3 | name 1.2,1.5 1.2 × 1.5 | seg 1.2,3 2.4,3 | tag 1.8,3 n 0.6 m]]",
       "c": "Split the window. The radius is half of $1.2$ m."
      },
      {
       "w": "$1.2 \\times 1.5 = 1.8$",
       "r": "Rectangle part.",
       "m": "M1"
      },
      {
       "w": "$\\dfrac12 \\times 3.14 \\times 0.6^2 = 0.5652$",
       "r": "Semicircle part.",
       "m": "M1"
      },
      {
       "w": "$2.3652$ m²",
       "r": "Add them.",
       "m": "A1",
       "rules": [
        [
         "Composite area",
         "area of the whole $=$ sum of the parts, with any cut-out taken away",
         "rectangle plus semicircle"
        ]
       ],
       "y": "Parts that do not overlap cover the shape once each."
      },
      {
       "k": "The half circle is under a third of the rectangle."
      }
     ],
     "ans": "$2.3652$ m²"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Find the length of the trim around the whole window.",
     "sol": [
      {
       "p": "Count the three straight sides and the arc."
      },
      {
       "w": "$1.5 + 1.5 + 1.2 = 4.2$",
       "r": "Add the straight sides.",
       "m": "M1"
      },
      {
       "w": "$\\dfrac12 \\times 3.14 \\times 1.2 = 1.884$",
       "r": "Find the arc.",
       "m": "M1"
      },
      {
       "w": "$6.084$ m",
       "r": "Add them.",
       "m": "A1",
       "rules": [
        [
         "Perimeter of a composite shape",
         "add only the edges on the outside",
         "dashed edge left out"
        ]
       ],
       "y": "A line inside the shape is not part of its boundary."
      },
      {
       "k": "It is a bit under the $6.6$ m round a $2.1$ by $1.2$ rectangle."
      }
     ],
     "ans": "$6.084$ m"
    }
   ],
   "marks": 6,
   "pages": [
    2,
    4
   ],
   "calc": true
  }
 ]
};
