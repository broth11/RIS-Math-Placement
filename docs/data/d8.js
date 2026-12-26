window.UNITS=window.UNITS||{};
window.UNITS.d8={
 "id": "d8",
 "no": 8,
 "title": "Surface Area and Volume",
 "pages": [
  {
   "n": 1,
   "title": "Three-dimensional figures",
   "skills": "Faces, edges and vertices of prisms and pyramids",
   "topic": "Surface area and volume",
   "uses": [],
   "goal": "A face is a flat surface, an edge is where two faces meet and a vertex is a corner.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "d8-p1-m1",
     "type": "mcq",
     "kind": "Faces",
     "stem": "How many faces does this triangular prism have?\n\n[[geo auto | seg 1.035,-1.623 2.828,1.188 | seg 1.035,-1.623 1.035,3.377 | seg 1.035,3.377 2.828,6.188 | dash 2.828,1.188 -3.864,0.435 | seg 2.828,1.188 2.828,6.188 | seg 2.828,6.188 -3.864,5.435 | seg -3.864,0.435 1.035,-1.623 | seg -3.864,0.435 -3.864,5.435 | seg -3.864,5.435 1.035,3.377]]",
     "opts": [
      {
       "t": "$6$",
       "fb": "That counts the corners.",
       "ok": false,
       "y": "Counted vertices."
      },
      {
       "t": "$5$",
       "fb": "Two triangles and three rectangles.",
       "ok": true
      },
      {
       "t": "$9$",
       "fb": "That counts the line segments.",
       "ok": false,
       "y": "Counted edges."
      },
      {
       "t": "$3$",
       "fb": "The two ends are faces too.",
       "ok": false,
       "y": "Counted only the rectangles."
      }
     ],
     "sol": [
      {
       "p": "Count the two bases, then the sides around them."
      },
      {
       "w": "$2 + 3 = 5$ faces",
       "r": "Two triangle ends and one rectangle on each side.",
       "rules": [
        [
         "Counting a prism",
         "a prism with an $n$-sided base has $n + 2$ faces, $3n$ edges and $2n$ vertices",
         "$n = 3$"
        ]
       ],
       "y": "There are two bases with $n$ sides each, joined by $n$ upright edges and $n$ side faces."
      },
      {
       "k": "A net of this solid has five pieces."
      }
     ],
     "marks": 1
    },
    {
     "id": "d8-p1-m2",
     "type": "mcq",
     "kind": "Edges",
     "stem": "How many edges does a rectangular prism have?",
     "opts": [
      {
       "t": "$6$",
       "fb": "That is the number of faces.",
       "ok": false,
       "y": "Counted faces."
      },
      {
       "t": "$12$",
       "fb": "Four on the top, four on the bottom and four upright.",
       "ok": true
      },
      {
       "t": "$4$",
       "fb": "Only the upright edges were counted.",
       "ok": false,
       "y": "Stopped early."
      },
      {
       "t": "$8$",
       "fb": "That is the number of corners.",
       "ok": false,
       "y": "Counted vertices."
      }
     ],
     "sol": [
      {
       "p": "Count in groups so none is missed."
      },
      {
       "f": "[[solid box 6 4 3]]",
       "c": "Four edges on the top, four on the bottom and four upright ones."
      },
      {
       "w": "$4 + 4 + 4 = 12$",
       "r": "Top, bottom and upright edges.",
       "rules": [
        [
         "Counting a prism",
         "a prism with an $n$-sided base has $n + 2$ faces, $3n$ edges and $2n$ vertices",
         "$n = 4$"
        ]
       ],
       "y": "There are two bases with $n$ sides each, joined by $n$ upright edges and $n$ side faces."
      },
      {
       "k": "Three times the four sides of the base is $12$."
      }
     ],
     "marks": 1
    },
    {
     "id": "d8-p1-m3",
     "type": "mcq",
     "kind": "Vertices",
     "stem": "Which solid has exactly $5$ vertices?",
     "opts": [
      {
       "t": "A cube",
       "fb": "It has $8$ vertices.",
       "ok": false,
       "y": "Picked a familiar solid."
      },
      {
       "t": "A square pyramid",
       "fb": "Four corners on the base and one apex.",
       "ok": true
      },
      {
       "t": "A triangular prism",
       "fb": "It has $6$ vertices.",
       "ok": false,
       "y": "Counted the faces instead."
      },
      {
       "t": "A triangular pyramid",
       "fb": "It has $4$ vertices.",
       "ok": false,
       "y": "Forgot which base it has."
      }
     ],
     "sol": [
      {
       "p": "Add the corners of the base to any apex or second base."
      },
      {
       "f": "[[solid pyr 6 6]]",
       "c": "A square pyramid has four corners on the base and one at the top."
      },
      {
       "w": "$4 + 1 = 5$",
       "r": "A square base and one point on top.",
       "rules": [
        [
         "Counting a pyramid",
         "a pyramid with an $n$-sided base has $n + 1$ faces, $2n$ edges and $n + 1$ vertices",
         "$n = 4$"
        ]
       ],
       "y": "One base, plus one side face, one base edge and one slanting edge for each side, meeting at the apex."
      },
      {
       "k": "The other choices have $6$, $8$ and $4$ corners."
      }
     ],
     "marks": 1
    },
    {
     "id": "d8-p1-f1",
     "type": "frq",
     "level": "Basic",
     "title": "A pentagonal prism",
     "stem": "The solid is a prism with a five-sided base.\n\n[[geo auto | seg 2.351,-1.359 3.804,0.519 | seg 2.351,-1.359 2.351,3.641 | seg 2.351,3.641 3.804,5.519 | dash 3.804,0.519 0,1.68 | seg 3.804,0.519 3.804,5.519 | seg 3.804,5.519 0,6.68 | dash 0,1.68 -3.804,0.519 | dash 0,1.68 0,6.68 | seg 0,6.68 -3.804,5.519 | seg -3.804,0.519 -2.351,-1.359 | seg -3.804,0.519 -3.804,5.519 | seg -3.804,5.519 -2.351,3.641 | seg -2.351,-1.359 2.351,-1.359 | seg -2.351,-1.359 -2.351,3.641 | seg -2.351,3.641 2.351,3.641]]",
     "parts": [
      {
       "label": "a",
       "marks": 1,
       "text": "How many faces does it have?",
       "sol": [
        {
         "p": "Two bases plus one face for each side of the base."
        },
        {
         "w": "$5 + 2 = 7$",
         "r": "Five rectangles and two pentagons.",
         "m": "A1",
         "rules": [
          [
           "Counting a prism",
           "a prism with an $n$-sided base has $n + 2$ faces, $3n$ edges and $2n$ vertices",
           "$n = 5$"
          ]
         ],
         "y": "There are two bases with $n$ sides each, joined by $n$ upright edges and $n$ side faces."
        },
        {
         "k": "Its net would have seven pieces."
        }
       ],
       "ans": "$7$"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "How many vertices does it have?",
       "sol": [
        {
         "p": "Each base has its own corners."
        },
        {
         "w": "$2 \\times 5 = 10$",
         "r": "Five on top and five underneath.",
         "m": "A1",
         "rules": [
          [
           "Counting a prism",
           "a prism with an $n$-sided base has $n + 2$ faces, $3n$ edges and $2n$ vertices",
           "$n = 5$"
          ]
         ],
         "y": "There are two bases with $n$ sides each, joined by $n$ upright edges and $n$ side faces."
        },
        {
         "k": "Every corner of one pentagon joins one corner of the other."
        }
       ],
       "ans": "$10$"
      }
     ],
     "marks": 2
    },
    {
     "id": "d8-p1-f2",
     "type": "frq",
     "level": "On-level",
     "title": "A hexagonal pyramid",
     "stem": "The solid is a pyramid with a six-sided base.\n\n[[geo auto | seg 2,-1.455 4,0 | seg 2,-1.455 0,6 | dash 4,0 2,1.455 | seg 4,0 0,6 | dash 2,1.455 -2,1.455 | dash 2,1.455 0,6 | dash -2,1.455 -4,0 | dash -2,1.455 0,6 | seg -4,0 -2,-1.455 | seg -4,0 0,6 | seg -2,-1.455 2,-1.455 | seg -2,-1.455 0,6]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "State the number of faces and the number of vertices.",
       "sol": [
        {
         "p": "A pyramid has one base and one apex."
        },
        {
         "w": "$6 + 1 = 7$ faces",
         "r": "Six triangles and the hexagon.",
         "m": "A1"
        },
        {
         "w": "$6 + 1 = 7$ vertices",
         "r": "Six base corners and the apex.",
         "m": "A1",
         "rules": [
          [
           "Counting a pyramid",
           "a pyramid with an $n$-sided base has $n + 1$ faces, $2n$ edges and $n + 1$ vertices",
           "$n = 6$"
          ]
         ],
         "y": "One base, plus one side face, one base edge and one slanting edge for each side, meeting at the apex."
        },
        {
         "k": "Faces and vertices always match on a pyramid."
        }
       ],
       "ans": "$7$ faces, $7$ vertices"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "State the number of edges.",
       "sol": [
        {
         "p": "Count the base edges and the slanting edges."
        },
        {
         "w": "$6 + 6 = 12$",
         "r": "Six around the base and six up to the apex.",
         "m": "A1",
         "rules": [
          [
           "Counting a pyramid",
           "a pyramid with an $n$-sided base has $n + 1$ faces, $2n$ edges and $n + 1$ vertices",
           "$n = 6$"
          ]
         ],
         "y": "One base, plus one side face, one base edge and one slanting edge for each side, meeting at the apex."
        },
        {
         "k": "Twice the six sides of the base is $12$."
        }
       ],
       "ans": "$12$"
      }
     ],
     "marks": 3
    },
    {
     "id": "d8-p1-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Work backwards",
     "stem": "A prism has $18$ edges.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "How many sides does its base have?",
       "sol": [
        {
         "p": "A prism has three edges for each side of the base."
        },
        {
         "w": "$3n = 18$",
         "r": "Let $n$ be the number of sides of the base.",
         "m": "M1"
        },
        {
         "w": "$n = 6$",
         "r": "Divide both sides by $3$.",
         "m": "A1",
         "rules": [
          [
           "Counting a prism",
           "a prism with an $n$-sided base has $n + 2$ faces, $3n$ edges and $2n$ vertices",
           "edges $= 3n$"
          ]
         ],
         "y": "There are two bases with $n$ sides each, joined by $n$ upright edges and $n$ side faces."
        },
        {
         "k": "A six-sided prism has $6$ top, $6$ bottom and $6$ upright edges."
        }
       ],
       "ans": "$6$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "How many faces and vertices does it have?",
       "sol": [
        {
         "p": "Use the number of sides just found."
        },
        {
         "f": "[[geo auto 170 190 | dash 4,0 2,1.212 | seg 4,5 2,6.212 | seg 4,0 4,5 | dash 2,1.212 -2,1.212 | seg 2,6.212 -2,6.212 | dash 2,1.212 2,6.212 | dash -2,1.212 -4,0 | seg -2,6.212 -4,5 | dash -2,1.212 -2,6.212 | seg -4,0 -2,-1.212 | seg -4,5 -2,3.788 | seg -4,0 -4,5 | seg -2,-1.212 2,-1.212 | seg -2,3.788 2,3.788 | seg -2,-1.212 -2,3.788 | seg 2,-1.212 4,0 | seg 2,3.788 4,5 | seg 2,-1.212 2,3.788]]",
         "c": "A prism with a six-sided base. Count two ends and one rectangle for each side of the base."
        },
        {
         "w": "$6 + 2 = 8$ faces",
         "r": "Six rectangles and two hexagons.",
         "m": "A1"
        },
        {
         "w": "$2 \\times 6 = 12$ vertices",
         "r": "Six corners on each base.",
         "m": "A1",
         "rules": [
          [
           "Counting a prism",
           "a prism with an $n$-sided base has $n + 2$ faces, $3n$ edges and $2n$ vertices",
           "$n = 6$"
          ]
         ],
         "y": "There are two bases with $n$ sides each, joined by $n$ upright edges and $n$ side faces."
        },
        {
         "k": "Faces plus vertices is $20$, two more than the $18$ edges."
        }
       ],
       "ans": "$8$ faces, $12$ vertices"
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
   "title": "Surface area of prisms",
   "skills": "Surface area of rectangular and triangular prisms",
   "topic": "Surface area and volume",
   "uses": [],
   "goal": "Surface area is the total area of every face. A net shows them all flat.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "d8-p2-m1",
     "type": "mcq",
     "kind": "Cube",
     "stem": "A cube has edges of $4$ cm. What is its surface area?",
     "opts": [
      {
       "t": "$64$ cm²",
       "fb": "That is the space inside.",
       "ok": false,
       "y": "Found the volume."
      },
      {
       "t": "$24$ cm²",
       "fb": "A square's area is side times side.",
       "ok": false,
       "y": "Multiplied $6$ by $4$."
      },
      {
       "t": "$16$ cm²",
       "fb": "That is one face only.",
       "ok": false,
       "y": "Stopped at one face."
      },
      {
       "t": "$96$ cm²",
       "fb": "Six squares of $16$ cm² each.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "All six faces of a cube match."
      },
      {
       "f": "[[geo auto 230 260 | part 0,0 4,0 4,4 0,4 | poly 0,4 4,4 4,8 0,8 | poly 0,-4 4,-4 4,0 0,0 | poly -4,0 0,0 0,4 -4,4 | poly 4,0 8,0 8,4 4,4 | poly 0,8 4,8 4,12 0,12 | side 4,-4 0,-4 4 cm | side 4,0 4,-4 4 cm | side -4,0 -4,4 4 cm]]",
       "c": "Unfold the cube. The net is six equal squares."
      },
      {
       "w": "$6 \\times 4 \\times 4 = 96$ cm²",
       "r": "Six equal square faces.",
       "rules": [
        [
         "Surface area of a prism",
         "$S =$ the sum of the areas of all the faces",
         "six squares"
        ]
       ],
       "y": "A net lays every face out flat, each one once."
      },
      {
       "k": "Three pairs of $16$ cm² faces give $96$."
      }
     ],
     "marks": 1
    },
    {
     "id": "d8-p2-m2",
     "type": "mcq",
     "kind": "Box",
     "stem": "What is the surface area of this box?\n\n[[solid box 5 3 2 | w 5 cm | d 3 cm | h 2 cm]]",
     "opts": [
      {
       "t": "$31$ cm²",
       "fb": "Every face has a matching one opposite.",
       "ok": false,
       "y": "Counted three faces only."
      },
      {
       "t": "$40$ cm²",
       "fb": "The top and bottom are still missing.",
       "ok": false,
       "y": "Left out a pair."
      },
      {
       "t": "$62$ cm²",
       "fb": "Each of the three pairs of faces is counted twice.",
       "ok": true
      },
      {
       "t": "$30$ cm²",
       "fb": "That is the space inside.",
       "ok": false,
       "y": "Found the volume."
      }
     ],
     "sol": [
      {
       "p": "Find the three different faces, then double."
      },
      {
       "f": "[[geo auto 280 230 | part 0,0 5,0 5,3 0,3 | name 2.5,1.5 15 | poly 0,3 5,3 5,5 0,5 | name 2.5,4 10 | poly 0,-2 5,-2 5,0 0,0 | name 2.5,-1 10 | poly -2,0 0,0 0,3 -2,3 | name -1,1.5 6 | poly 5,0 7,0 7,3 5,3 | name 6,1.5 6 | poly 0,5 5,5 5,8 0,8 | name 2.5,6.5 15 | side 5,-2 0,-2 5 cm | side 5,0 5,-2 2 cm | side -2,0 -2,3 3 cm]]",
       "c": "Unfold the box. Opposite faces are equal, so each area appears twice."
      },
      {
       "w": "$2(15 + 10 + 6) = 62$ cm²",
       "r": "Top, front and side, each twice.",
       "rules": [
        [
         "Surface area of a prism",
         "$S =$ the sum of the areas of all the faces",
         "three pairs"
        ]
       ],
       "y": "A net lays every face out flat, each one once."
      },
      {
       "k": "The four walls give $32$ and the two lids $30$, making $62$."
      }
     ],
     "marks": 1
    },
    {
     "id": "d8-p2-m3",
     "type": "mcq",
     "kind": "Largest face",
     "stem": "A box measures $10$ cm by $4$ cm by $3$ cm. What is the area of its largest face?",
     "opts": [
      {
       "t": "$40$ cm²",
       "fb": "The two longest edges make the biggest rectangle.",
       "ok": true
      },
      {
       "t": "$120$ cm²",
       "fb": "That is the space inside.",
       "ok": false,
       "y": "Found the volume."
      },
      {
       "t": "$12$ cm²",
       "fb": "That is the smallest face.",
       "ok": false,
       "y": "Used the two shortest edges."
      },
      {
       "t": "$30$ cm²",
       "fb": "A longer pair of edges exists.",
       "ok": false,
       "y": "Skipped a pair."
      }
     ],
     "sol": [
      {
       "p": "Pair up the two longest edges."
      },
      {
       "f": "[[solid box 10 4 3 | w 10 cm | d 4 cm | h 3 cm]]",
       "c": "The top and bottom use the two longest edges."
      },
      {
       "w": "$10 \\times 4 = 40$ cm²",
       "r": "These edges are longer than $3$ cm.",
       "rules": [
        [
         "Area of a rectangle",
         "$A = lw$",
         "$10$ by $4$"
        ]
       ],
       "y": "The unit squares fit in $w$ rows of $l$ squares each."
      },
      {
       "k": "The other faces are $30$ and $12$, both smaller."
      }
     ],
     "marks": 1
    },
    {
     "id": "d8-p2-f1",
     "type": "frq",
     "level": "Basic",
     "title": "A box",
     "stem": "Find the surface area of the box.\n\n[[solid box 8 5 3 | w 8 cm | d 5 cm | h 3 cm]]",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Give your answer in cm².",
       "sol": [
        {
         "p": "Work out three different rectangles and double the sum."
        },
        {
         "f": "[[geo auto | plain 0,0 8,0 8,3 0,3 | name 4,1.5 24 | plain 0,3 8,3 8,8 0,8 | name 4,5.5 40 | plain 0,8 8,8 8,11 0,11 | name 4,9.5 24 | plain 0,11 8,11 8,16 0,16 | name 4,13.5 40 | plain -3,3 0,3 0,8 -3,8 | name -1.5,5.5 15 | plain 8,3 11,3 11,8 8,8 | name 9.5,5.5 15]]",
         "c": "The net shows all six rectangles and their areas."
        },
        {
         "w": "$40 + 24 + 15 = 79$",
         "r": "Areas of the top, front and side.",
         "m": "M1"
        },
        {
         "w": "$2 \\times 79 = 158$",
         "r": "Each face has a partner.",
         "m": "M1"
        },
        {
         "w": "$158$ cm²",
         "r": "State the units.",
         "m": "A1",
         "rules": [
          [
           "Surface area of a prism",
           "$S =$ the sum of the areas of all the faces",
           "pairs of faces"
          ]
         ],
         "y": "A net lays every face out flat, each one once."
        },
        {
         "k": "Adding the six numbers on the net also gives $158$."
        }
       ],
       "ans": "$158$ cm²"
      }
     ],
     "marks": 3
    },
    {
     "id": "d8-p2-f2",
     "type": "frq",
     "level": "On-level",
     "title": "A triangular prism",
     "stem": "A prism is $10$ cm long. Its ends are right triangles with sides $3$ cm, $4$ cm and $5$ cm, with the right angle between the $3$ cm and $4$ cm sides.",
     "hint": "sketch",
     "parts": [
      {
       "label": "a",
       "marks": 1,
       "text": "Find the area of one triangular end.",
       "sol": [
        {
         "p": "The two short sides are the base and height."
        },
        {
         "f": "[[geo auto | poly 0,0 4,0 0,3 | rt 0,0 4,0 0,3 | side 4,0 0,0 4 cm | side 0,0 0,3 3 cm | side 0,3 4,0 5 cm]]",
         "c": "One end of the prism. The right angle is between the $3$ cm and $4$ cm sides."
        },
        {
         "w": "$\\dfrac12 \\times 3 \\times 4 = 6$ cm²",
         "r": "Half of a $3$ by $4$ rectangle.",
         "m": "A1",
         "rules": [
          [
           "Area of a triangle",
           "$A = \\dfrac12 bh$",
           "$b = 4$, $h = 3$"
          ]
         ],
         "y": "A triangle is half of a rectangle with the same base and height."
        },
        {
         "k": "Two of these triangles make a $12$ cm² rectangle."
        }
       ],
       "ans": "$6$ cm²"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the total surface area.",
       "sol": [
        {
         "p": "There are two triangles and three rectangles."
        },
        {
         "f": "[[geo auto 330 200 | poly 0,0 12,0 12,10 0,10 | seg 3,0 3,10 | seg 7,0 7,10 | side 3,0 0,0 3 | side 7,0 3,0 4 | side 12,0 7,0 5 | side 12,10 12,0 10 cm]]",
         "c": "Unfold the three rectangles. Together they make one rectangle, $12$ cm by $10$ cm."
        },
        {
         "w": "$(3 + 4 + 5) \\times 10 = 120$",
         "r": "Each rectangle is $10$ cm long and as wide as one side.",
         "m": "M1"
        },
        {
         "w": "$120 + 2 \\times 6 = 132$ cm²",
         "r": "Add both ends.",
         "m": "A1",
         "rules": [
          [
           "Surface area of a prism",
           "$S =$ the sum of the areas of all the faces",
           "ends plus sides"
          ]
         ],
         "y": "A net lays every face out flat, each one once."
        },
        {
         "k": "The rectangles $30$, $40$, $50$ and two $6$s total $132$."
        }
       ],
       "ans": "$132$ cm²"
      }
     ],
     "marks": 3
    },
    {
     "id": "d8-p2-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "An open box",
     "stem": "An open box with no lid is $30$ cm long, $20$ cm wide and $10$ cm high.",
     "hint": "sketch",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the area of cardboard needed.",
       "sol": [
        {
         "p": "Count the base once and each wall, but not the top."
        },
        {
         "f": "[[geo auto 330 260 | poly 0,0 30,0 30,20 0,20 | plain 0,20 30,20 30,30 0,30 | plain 0,0 30,0 30,-10 0,-10 | plain 0,0 0,20 -10,20 -10,0 | plain 30,0 30,20 40,20 40,0 | name 15,9 30 × 20 | name 15,24 30 × 10 | name 15,-6 30 × 10 | name -5,9 20 × 10 | name 35,9 20 × 10]]",
         "c": "Unfold the box. The shaded base appears once, and there is no lid."
        },
        {
         "w": "$30 \\times 20 + 2(30 \\times 10) + 2(20 \\times 10)$",
         "r": "One base and two pairs of walls.",
         "m": "M1"
        },
        {
         "w": "$600 + 600 + 400 = 1600$ cm²",
         "r": "Total the parts.",
         "m": "A1",
         "rules": [
          [
           "Surface area of a prism",
           "$S =$ the sum of the areas of all the faces",
           "without the top"
          ]
         ],
         "y": "A net lays every face out flat, each one once."
        },
        {
         "k": "A closed box would be $2200$, which is $600$ more for the lid."
        }
       ],
       "ans": "$1600$ cm²"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Cardboard costs $0.002$ dollars per cm². Find the cost of $50$ boxes.",
       "sol": [
        {
         "p": "Cost one box, then multiply by the number of boxes."
        },
        {
         "w": "$1600 \\times 0.002 = 3.20$ dollars",
         "r": "Price times area for a single box.",
         "m": "M1"
        },
        {
         "w": "$50 \\times 3.20 = 160$ dollars",
         "r": "Fifty boxes.",
         "m": "A1",
         "rules": [
          [
           "Multiplying decimals",
           "multiply as whole numbers, then give the answer as many decimal places as both factors have together",
           "$1600 \\times 0.002$"
          ]
         ],
         "y": "Each decimal place is one division by $10$."
        },
        {
         "k": "$80\\,000$ cm² at $0.002$ is also $160$."
        }
       ],
       "ans": "$160$ dollars"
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
   "title": "Surface area of pyramids",
   "skills": "Surface area of square pyramids",
   "topic": "Surface area and volume",
   "uses": [],
   "goal": "A square pyramid is a square base and four matching triangles. The slant height is measured up the middle of a triangle.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "d8-p3-m1",
     "type": "mcq",
     "kind": "Total",
     "stem": "A square pyramid has base edge $6$ cm and slant height $5$ cm. What is its surface area?\n\n[[solid pyr 6 4 | w 6 cm | s 5 cm]]",
     "opts": [
      {
       "t": "$96$ cm²",
       "fb": "The base is $36$ and the four triangles are $15$ each.",
       "ok": true
      },
      {
       "t": "$60$ cm²",
       "fb": "The bottom square is a face too.",
       "ok": false,
       "y": "Left out the base."
      },
      {
       "t": "$156$ cm²",
       "fb": "A triangle is half of base times height.",
       "ok": false,
       "y": "Forgot the half."
      },
      {
       "t": "$51$ cm²",
       "fb": "There are four triangles.",
       "ok": false,
       "y": "Counted one triangle."
      }
     ],
     "sol": [
      {
       "p": "Add the square to four triangles."
      },
      {
       "f": "[[geo auto 220 220 | part 0,0 6,0 6,6 0,6 | poly 0,0 6,0 3,-5 | poly 6,0 6,6 11,3 | poly 6,6 0,6 3,11 | poly 0,6 0,0 -5,3 | dash 6,3 11,3 | rt 6,3 6,6 11,3 | side 11,3 6,3 5 cm | side 6,6 0,6 6 cm]]",
       "c": "Unfold the pyramid into one square and four equal triangles."
      },
      {
       "w": "$36 + 4 \\times \\dfrac12 \\times 6 \\times 5 = 96$ cm²",
       "r": "Base plus four faces.",
       "rules": [
        [
         "Surface area of a pyramid",
         "base area $+$ each triangle $\\left(\\dfrac12 \\times \\text{side} \\times \\text{slant height}\\right)$",
         "$b = 6$, $s = 5$"
        ]
       ],
       "y": "The faces of a pyramid are its base and one triangle on every side."
      },
      {
       "k": "The net is a $36$ square with four $15$ triangles."
      }
     ],
     "marks": 1
    },
    {
     "id": "d8-p3-m2",
     "type": "mcq",
     "kind": "One face",
     "stem": "One triangular face of a pyramid has base $8$ cm and slant height $10$ cm. What is its area?",
     "opts": [
      {
       "t": "$32$ cm²",
       "fb": "That is the distance round the base square.",
       "ok": false,
       "y": "Used four edges."
      },
      {
       "t": "$80$ cm²",
       "fb": "That is the whole rectangle.",
       "ok": false,
       "y": "Forgot the half."
      },
      {
       "t": "$18$ cm²",
       "fb": "Area uses a product.",
       "ok": false,
       "y": "Added."
      },
      {
       "t": "$40$ cm²",
       "fb": "Half of $8$ times $10$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "A face is a triangle with the slant height as its height."
      },
      {
       "f": "[[geo auto 220 230 | poly 0,0 8,0 4,10 | side 8,0 0,0 8 cm | dash 4,0 4,10 | rt 4,0 8,0 4,10 | side 4,10 4,0 10 cm]]",
       "c": "The slant height is the height of the triangular face."
      },
      {
       "w": "$\\dfrac12 \\times 8 \\times 10 = 40$ cm²",
       "r": "Halve base times height.",
       "rules": [
        [
         "Area of a triangle",
         "$A = \\dfrac12 bh$",
         "$b = 8$, $h = 10$"
        ]
       ],
       "y": "A triangle is half of a rectangle with the same base and height."
      },
      {
       "k": "Two faces like this make an $80$ cm² rectangle."
      }
     ],
     "marks": 1
    },
    {
     "id": "d8-p3-m3",
     "type": "mcq",
     "kind": "Faces",
     "stem": "Which faces make up a square pyramid?",
     "opts": [
      {
       "t": "One square and four triangles",
       "fb": "One base, and a triangle on each of its sides.",
       "ok": true
      },
      {
       "t": "Five triangles",
       "fb": "The base is a square.",
       "ok": false,
       "y": "Treated the base as a triangle."
      },
      {
       "t": "Two squares and four rectangles",
       "fb": "That is a rectangular prism.",
       "ok": false,
       "y": "Mixed up prism and pyramid."
      },
      {
       "t": "One square and three triangles",
       "fb": "A square has four sides.",
       "ok": false,
       "y": "Missed a side."
      }
     ],
     "sol": [
      {
       "p": "Start at the base and look at each of its edges."
      },
      {
       "f": "[[geo auto 220 220 | part 0,0 4,0 4,4 0,4 | poly 0,0 4,0 2,-5 | poly 4,0 4,4 9,2 | poly 4,4 0,4 2,9 | poly 0,4 0,0 -5,2 | dash 4,2 9,2 | rt 4,2 4,4 9,2]]",
       "c": "The net of a square pyramid."
      },
      {
       "w": "One square and four triangles",
       "r": "Each edge of the square carries one triangle.",
       "rules": [
        [
         "Counting a pyramid",
         "a pyramid with an $n$-sided base has $n + 1$ faces, $2n$ edges and $n + 1$ vertices",
         "$n = 4$"
        ]
       ],
       "y": "One base, plus one side face, one base edge and one slanting edge for each side, meeting at the apex."
      },
      {
       "k": "That makes five faces, matching four sides plus the base."
      }
     ],
     "marks": 1
    },
    {
     "id": "d8-p3-f1",
     "type": "frq",
     "level": "Basic",
     "title": "A square pyramid",
     "stem": "A square pyramid has base edge $10$ m and slant height $13$ m.\n\n[[solid pyr 10 12 | w 10 m | s 13 m]]",
     "parts": [
      {
       "label": "a",
       "marks": 1,
       "text": "Find the area of one triangular face.",
       "sol": [
        {
         "p": "Base edge and slant height give a triangle's area."
        },
        {
         "w": "$\\dfrac12 \\times 10 \\times 13 = 65$ m²",
         "r": "Half of base times height.",
         "m": "A1",
         "rules": [
          [
           "Area of a triangle",
           "$A = \\dfrac12 bh$",
           "$b = 10$, $h = 13$"
          ]
         ],
         "y": "A triangle is half of a rectangle with the same base and height."
        },
        {
         "k": "$130$ halved is $65$."
        }
       ],
       "ans": "$65$ m²"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the total surface area.",
       "sol": [
        {
         "p": "Four triangles plus the square."
        },
        {
         "f": "[[geo auto | poly 0,0 10,0 10,10 0,10 | plain 0,0 10,0 5.0,-13 | plain 10,0 10,10 23,5.0 | plain 0,10 10,10 5.0,23 | plain 0,0 0,10 -13,5.0 | dash 5.0,0 5.0,-13 | name 5.0,5.0 10×10 | name 6.2,-5.85 13]]",
         "c": "The net: one square and four equal triangles."
        },
        {
         "w": "$4 \\times 65 + 10 \\times 10$",
         "r": "The faces and the base.",
         "m": "M1"
        },
        {
         "w": "$260 + 100 = 360$ m²",
         "r": "Add them.",
         "m": "A1",
         "rules": [
          [
           "Surface area of a pyramid",
           "base area $+$ each triangle $\\left(\\dfrac12 \\times \\text{side} \\times \\text{slant height}\\right)$",
           "$b = 10$"
          ]
         ],
         "y": "The faces of a pyramid are its base and one triangle on every side."
        },
        {
         "k": "Ten times thirteen doubled is $260$, plus the $100$ base."
        }
       ],
       "ans": "$360$ m²"
      }
     ],
     "marks": 3
    },
    {
     "id": "d8-p3-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Side faces",
     "stem": "A square pyramid has base edge $5$ cm and slant height $9$ cm.\n\n[[solid pyr 5 8.646 | w 5 cm | s 9 cm]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the lateral area, the area of the four triangles only.",
       "sol": [
        {
         "p": "Leave the base out."
        },
        {
         "f": "[[geo auto 220 220 | plain 0,0 5,0 5,5 0,5 | poly 0,0 5,0 2.5,-9 | poly 5,0 5,5 14,2.5 | poly 5,5 0,5 2.5,14 | poly 0,5 0,0 -9,2.5 | dash 5,2.5 14,2.5 | rt 5,2.5 5,5 14,2.5 | tag 14,2.5 e 9 cm | side 5,5 0,5 5 cm]]",
         "c": "The lateral area is the four shaded triangles only."
        },
        {
         "w": "$4 \\times \\dfrac12 \\times 5 \\times 9$",
         "r": "Four matching faces.",
         "m": "M1"
        },
        {
         "w": "$90$ cm²",
         "r": "Work out the product.",
         "m": "A1",
         "rules": [
          [
           "Surface area of a pyramid",
           "base area $+$ each triangle $\\left(\\dfrac12 \\times \\text{side} \\times \\text{slant height}\\right)$",
           "triangles only"
          ]
         ],
         "y": "The faces of a pyramid are its base and one triangle on every side."
        },
        {
         "k": "The distance round the base, $20$, times half the slant $4.5$ is $90$."
        }
       ],
       "ans": "$90$ cm²"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "Find the total surface area.",
       "sol": [
        {
         "p": "Add the base to the lateral area."
        },
        {
         "w": "$90 + 25 = 115$ cm²",
         "r": "The square adds $25$.",
         "m": "A1",
         "rules": [
          [
           "Surface area of a pyramid",
           "base area $+$ each triangle $\\left(\\dfrac12 \\times \\text{side} \\times \\text{slant height}\\right)$",
           "add the base"
          ]
         ],
         "y": "The faces of a pyramid are its base and one triangle on every side."
        },
        {
         "k": "Taking the base away from $115$ returns $90$."
        }
       ],
       "ans": "$115$ cm²"
      }
     ],
     "marks": 3
    },
    {
     "id": "d8-p3-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "A tent",
     "stem": "A tent is a square pyramid with no floor. The base edge is $2.4$ m and the slant height is $2$ m.",
     "hint": "sketch",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the area of fabric needed.",
       "sol": [
        {
         "p": "Only the four triangles use fabric."
        },
        {
         "f": "[[geo auto | poly 0,0 2.4,0 1.2,2 | dash 1.2,2 1.2,0 | rt 1.2,0 2.4,0 1.2,2 | side 2.4,0 0,0 2.4 m | name 1.42,0.7 2 m]]",
         "c": "One of the four equal faces. The slant height is the height of this triangle."
        },
        {
         "w": "$4 \\times \\dfrac12 \\times 2.4 \\times 2$",
         "r": "No floor, so no square.",
         "m": "M1"
        },
        {
         "w": "$9.6$ m²",
         "r": "Each face is $2.4$ m².",
         "m": "A1",
         "rules": [
          [
           "Surface area of a pyramid",
           "base area $+$ each triangle $\\left(\\dfrac12 \\times \\text{side} \\times \\text{slant height}\\right)$",
           "triangles only"
          ]
         ],
         "y": "The faces of a pyramid are its base and one triangle on every side."
        },
        {
         "k": "Four lots of $2.4$ is $9.6$."
        }
       ],
       "ans": "$9.6$ m²"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Fabric costs $6$ dollars per square metre. Find the cost.",
       "sol": [
        {
         "p": "Multiply the area by the price."
        },
        {
         "w": "$9.6 \\times 6$",
         "r": "Price for every square metre.",
         "m": "M1"
        },
        {
         "w": "$57.60$ dollars",
         "r": "Write it as money.",
         "m": "A1",
         "rules": [
          [
           "Unit rate",
           "$\\text{unit rate} = \\dfrac{\\text{amount}}{\\text{number of units}}$",
           "dollars per m²"
          ]
         ],
         "y": "Sharing the amount equally over all the units leaves the amount for one unit."
        },
        {
         "k": "Ten square metres would be $60$, a little more."
        }
       ],
       "ans": "$57.60$ dollars"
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
   "title": "Volume of rectangular prisms",
   "skills": "Volume, including fraction edge lengths",
   "topic": "Surface area and volume",
   "uses": [],
   "goal": "Volume is the space inside, measured in cubic units.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "d8-p4-m1",
     "type": "mcq",
     "kind": "Volume",
     "stem": "What is the volume of this box?\n\n[[solid box 5 4 3 | w 5 cm | d 4 cm | h 3 cm]]",
     "opts": [
      {
       "t": "$12$ cm³",
       "fb": "Volume multiplies the edges.",
       "ok": false,
       "y": "Added."
      },
      {
       "t": "$23$ cm³",
       "fb": "All three edges must be multiplied.",
       "ok": false,
       "y": "Multiplied two and added."
      },
      {
       "t": "$60$ cm³",
       "fb": "Multiply the three edges.",
       "ok": true
      },
      {
       "t": "$94$ cm³",
       "fb": "That is the area of the faces.",
       "ok": false,
       "y": "Found surface area."
      }
     ],
     "sol": [
      {
       "p": "Multiply length, width and height."
      },
      {
       "w": "$5 \\times 4 \\times 3 = 60$ cm³",
       "r": "Layers of $20$ cubes, three high.",
       "rules": [
        [
         "Prism volume",
         "$V = Bh$, where $B$ is the area of the base",
         "$B = 20$, $h = 3$"
        ]
       ],
       "y": "A prism is the same slice repeated up through its height."
      },
      {
       "k": "Sixty unit cubes would fill it exactly."
      }
     ],
     "marks": 1
    },
    {
     "id": "d8-p4-m2",
     "type": "mcq",
     "kind": "Fraction edge",
     "stem": "A box measures $2\\dfrac12$ cm by $4$ cm by $3$ cm. What is its volume?",
     "opts": [
      {
       "t": "$36$ cm³",
       "fb": "The first edge is less than $3$ cm.",
       "ok": false,
       "y": "Rounded up."
      },
      {
       "t": "$30$ cm³",
       "fb": "$\\dfrac52 \\times 4 \\times 3$ is $30$.",
       "ok": true
      },
      {
       "t": "$9\\dfrac12$ cm³",
       "fb": "Multiply the edges.",
       "ok": false,
       "y": "Added."
      },
      {
       "t": "$24$ cm³",
       "fb": "The half centimetre still counts.",
       "ok": false,
       "y": "Dropped the fraction."
      }
     ],
     "sol": [
      {
       "p": "Change the mixed number to a fraction, then multiply."
      },
      {
       "f": "[[solid box 4 3 2.5 | w 4 cm | d 3 cm | h 2.5 cm]]",
       "c": ""
      },
      {
       "w": "$\\dfrac52 \\times 4 \\times 3 = 30$ cm³",
       "r": "Five halves of the $12$ cm² end.",
       "rules": [
        [
         "Prism volume",
         "$V = Bh$, where $B$ is the area of the base",
         "edge $\\dfrac52$"
        ]
       ],
       "y": "A prism is the same slice repeated up through its height."
      },
      {
       "k": "It lies between $24$ and $36$, the volumes for $2$ cm and $3$ cm."
      }
     ],
     "marks": 1
    },
    {
     "id": "d8-p4-m3",
     "type": "mcq",
     "kind": "Small cubes",
     "stem": "How many cubes with edge $\\dfrac12$ cm fill a box $2$ cm by $1$ cm by $1$ cm?",
     "opts": [
      {
       "t": "$4$",
       "fb": "Cubes are needed in all three directions.",
       "ok": false,
       "y": "Counted one direction."
      },
      {
       "t": "$8$",
       "fb": "Check the long edge again.",
       "ok": false,
       "y": "Treated it as a $1$ cm cube."
      },
      {
       "t": "$2$",
       "fb": "That is the volume in cm³.",
       "ok": false,
       "y": "Gave the volume."
      },
      {
       "t": "$16$",
       "fb": "Four fit along the long edge and two along each other edge.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Count how many small cubes fit along each edge."
      },
      {
       "f": "[[geo auto 230 130 | poly 0,0 2,0 2,2 0,2 | poly 0,2 2,2 2,4 0,4 | poly 2,0 4,0 4,2 2,2 | poly 2,2 4,2 4,4 2,4 | poly 4,0 6,0 6,2 4,2 | poly 4,2 6,2 6,4 4,4 | poly 6,0 8,0 8,2 6,2 | poly 6,2 8,2 8,4 6,4 | side 8,0 0,0 2 cm: 4 cubes | side 8,4 8,0 1 cm: 2 cubes]]",
       "c": "The front of the box. It is also $2$ cubes deep."
      },
      {
       "w": "$4 \\times 2 \\times 2 = 16$",
       "r": "Two small cubes to each centimetre.",
       "rules": [
        [
         "Dividing fractions",
         "$\\dfrac ab \\div \\dfrac cd = \\dfrac ab \\cdot \\dfrac dc$",
         "$2 \\div \\dfrac12$"
        ]
       ],
       "y": "Dividing by $\\dfrac cd$ asks how many of them fit, which is the same as multiplying by $\\dfrac dc$."
      },
      {
       "k": "Each small cube is $\\dfrac18$ cm³ and sixteen make $2$ cm³."
      }
     ],
     "marks": 1
    },
    {
     "id": "d8-p4-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Volume",
     "stem": "A container is $7$ cm long, $2.5$ cm wide and $4$ cm high.\n\n[[solid box 7 2.5 4 | w 7 cm | d 2.5 cm | h 4 cm]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find its volume.",
       "sol": [
        {
         "p": "The volume is the product of the edges."
        },
        {
         "w": "$7 \\times 2.5 \\times 4$",
         "r": "Length, width and height.",
         "m": "M1"
        },
        {
         "w": "$70$ cm³",
         "r": "Do $2.5 \\times 4 = 10$ first.",
         "m": "A1",
         "rules": [
          [
           "Prism volume",
           "$V = Bh$, where $B$ is the area of the base",
           "$7$, $2.5$, $4$"
          ]
         ],
         "y": "A prism is the same slice repeated up through its height."
        },
        {
         "k": "Ten layers of $7$ is $70$."
        }
       ],
       "ans": "$70$ cm³"
      }
     ],
     "marks": 2
    },
    {
     "id": "d8-p4-f2",
     "type": "frq",
     "level": "On-level",
     "title": "An aquarium",
     "stem": "An aquarium is $60$ cm long, $30$ cm wide and $40$ cm high.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find its volume in cm³.",
       "sol": [
        {
         "p": "Multiply the three edges."
        },
        {
         "f": "[[solid box 60 30 40 | w 60 cm | d 30 cm | h 40 cm]]",
         "c": ""
        },
        {
         "w": "$60 \\times 30 \\times 40$",
         "r": "Edges in the same units.",
         "m": "M1"
        },
        {
         "w": "$72\\,000$ cm³",
         "r": "Six by three by four, with three zeros.",
         "m": "A1",
         "rules": [
          [
           "Prism volume",
           "$V = Bh$, where $B$ is the area of the base",
           "$B = 1800$, $h = 40$"
          ]
         ],
         "y": "A prism is the same slice repeated up through its height."
        },
        {
         "k": "The floor is $1800$ cm² and forty layers give $72\\,000$."
        }
       ],
       "ans": "$72\\,000$ cm³"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "One litre is $1000$ cm³. How many litres does it hold?",
       "sol": [
        {
         "p": "Change the unit by dividing."
        },
        {
         "w": "$72000 \\div 1000 = 72$ L",
         "r": "Count the thousands.",
         "m": "A1",
         "rules": [
          [
           "Conversion factor",
           "$\\dfrac{\\text{an amount}}{\\text{the same amount in another unit}} = 1$",
           "$1000$ cm³ per litre"
          ]
         ],
         "y": "Multiplying by $1$ changes the unit and not the size. Since $60$ min is $1$ h, $\\dfrac{60 \\text{ min}}{1 \\text{ h}} = 1$."
        },
        {
         "k": "$72$ litres of $1000$ cm³ rebuild $72\\,000$."
        }
       ],
       "ans": "$72$ L"
      }
     ],
     "marks": 3
    },
    {
     "id": "d8-p4-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Filling a case",
     "stem": "A case is $1\\dfrac12$ m long, $\\dfrac34$ m wide and $2$ m high.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find its volume.",
       "sol": [
        {
         "p": "Multiply, writing the mixed number as a fraction."
        },
        {
         "f": "[[solid box 1.5 0.75 2 | w 1 1/2 m | d 3/4 m | h 2 m]]",
         "c": ""
        },
        {
         "w": "$\\dfrac32 \\times \\dfrac34 \\times 2$",
         "r": "Length, width, height.",
         "m": "M1"
        },
        {
         "w": "$\\dfrac94$ m³",
         "r": "Multiply the tops and bottoms.",
         "m": "A1",
         "rules": [
          [
           "Multiplying fractions",
           "$\\dfrac ab \\cdot \\dfrac cd = \\dfrac{ac}{bd}$",
           "$\\dfrac32$, $\\dfrac34$"
          ]
         ],
         "y": "Taking $\\dfrac ab$ of $\\dfrac cd$ cuts into $b$ times as many parts and keeps $a$ times as many of them."
        },
        {
         "k": "$1.5 \\times 0.75 \\times 2$ is $2.25$."
        }
       ],
       "ans": "$\\dfrac94$ m³"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "How many cubes with edge $\\dfrac14$ m fit inside it?",
       "sol": [
        {
         "p": "Count the cubes along each edge."
        },
        {
         "w": "$6 \\times 3 \\times 8$",
         "r": "Quarter metres along length, width and height.",
         "m": "M1"
        },
        {
         "w": "$144$ cubes",
         "r": "Multiply the counts.",
         "m": "A1",
         "rules": [
          [
           "Dividing fractions",
           "$\\dfrac ab \\div \\dfrac cd = \\dfrac ab \\cdot \\dfrac dc$",
           "edge $\\div \\dfrac14$"
          ]
         ],
         "y": "Dividing by $\\dfrac cd$ asks how many of them fit, which is the same as multiplying by $\\dfrac dc$."
        },
        {
         "k": "Each cube is $\\dfrac{1}{64}$ m³ and $144$ of them make $\\dfrac94$."
        }
       ],
       "ans": "$144$"
      }
     ],
     "marks": 4
    }
   ],
   "calc": true,
   "mai": false
  }
 ],
 "set": [
  {
   "id": "d8-a-s-m1",
   "type": "mcq",
   "kind": "Counting",
   "stem": "How many edges does a triangular prism have?",
   "opts": [
    {
     "t": "$6$",
     "fb": "That is the number of corners.",
     "ok": false,
     "y": "Counted vertices."
    },
    {
     "t": "$9$",
     "fb": "Three on each end and three joining them.",
     "ok": true
    },
    {
     "t": "$5$",
     "fb": "That is the number of faces.",
     "ok": false,
     "y": "Counted faces."
    },
    {
     "t": "$12$",
     "fb": "That fits a rectangular prism.",
     "ok": false,
     "y": "Used a four-sided base."
    }
   ],
   "sol": [
    {
     "p": "Count each end and then the joining edges."
    },
    {
     "f": "[[geo auto 190 150 | seg 0,0 4,0 1.6,3 0,0 | seg 4,0 9,2 | seg 1.6,3 6.6,5 | seg 9,2 6.6,5 | dash 0,0 5,2 | dash 5,2 9,2 | dash 5,2 6.6,5]]",
     "c": "Three edges on each end and three joining them."
    },
    {
     "w": "$3 + 3 + 3 = 9$",
     "r": "Two triangles and three joins.",
     "rules": [
      [
       "Counting a prism",
       "a prism with an $n$-sided base has $n + 2$ faces, $3n$ edges and $2n$ vertices",
       "$n = 3$"
      ]
     ],
     "y": "There are two bases with $n$ sides each, joined by $n$ upright edges and $n$ side faces."
    },
    {
     "k": "Three times the three sides is $9$."
    }
   ],
   "marks": 1,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "d8-a-s-m2",
   "type": "mcq",
   "kind": "Box",
   "stem": "A box is $6$ cm by $2$ cm by $2$ cm. What is its surface area?",
   "opts": [
    {
     "t": "$28$ cm²",
     "fb": "Every face has a partner.",
     "ok": false,
     "y": "Halved the total."
    },
    {
     "t": "$56$ cm²",
     "fb": "Two ends of $4$ and four sides of $12$.",
     "ok": true
    },
    {
     "t": "$24$ cm²",
     "fb": "That is the space inside.",
     "ok": false,
     "y": "Found volume."
    },
    {
     "t": "$52$ cm²",
     "fb": "Both square ends are needed.",
     "ok": false,
     "y": "Missed an end."
    }
   ],
   "sol": [
    {
     "p": "Sort the faces into ends and sides."
    },
    {
     "f": "[[geo auto 280 230 | part 0,0 6,0 6,2 0,2 | name 3,1 12 | poly 0,2 6,2 6,4 0,4 | name 3,3 12 | poly 0,-2 6,-2 6,0 0,0 | name 3,-1 12 | poly -2,0 0,0 0,2 -2,2 | name -1,1 4 | poly 6,0 8,0 8,2 6,2 | name 7,1 4 | poly 0,4 6,4 6,6 0,6 | name 3,5 12 | side 6,-2 0,-2 6 cm | side 6,0 6,-2 2 cm | side -2,0 -2,2 2 cm]]",
     "c": "Unfold the box. Four faces are $6$ by $2$ and two are $2$ by $2$."
    },
    {
     "w": "$2 \\times 4 + 4 \\times 12 = 56$ cm²",
     "r": "Two squares and four rectangles.",
     "rules": [
      [
       "Surface area of a prism",
       "$S =$ the sum of the areas of all the faces",
       "ends and sides"
      ]
     ],
     "y": "A net lays every face out flat, each one once."
    },
    {
     "k": "Half the total is $28 = 12 + 12 + 4$."
    }
   ],
   "marks": 1,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "d8-a-s-m3",
   "type": "mcq",
   "kind": "Pyramid",
   "stem": "A square pyramid has base edge $4$ cm and slant height $7$ cm. What is its surface area?",
   "opts": [
    {
     "t": "$56$ cm²",
     "fb": "The base is missing.",
     "ok": false,
     "y": "Left out the base."
    },
    {
     "t": "$30$ cm²",
     "fb": "Four faces are needed.",
     "ok": false,
     "y": "Counted one face."
    },
    {
     "t": "$128$ cm²",
     "fb": "A triangle is half of base times height.",
     "ok": false,
     "y": "Forgot the half."
    },
    {
     "t": "$72$ cm²",
     "fb": "A $16$ base and four faces of $14$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "Square first, then four triangles."
    },
    {
     "f": "[[geo auto 220 220 | part 0,0 4,0 4,4 0,4 | poly 0,0 4,0 2,-7 | poly 4,0 4,4 11,2 | poly 4,4 0,4 2,11 | poly 0,4 0,0 -7,2 | dash 4,2 11,2 | rt 4,2 4,4 11,2 | tag 11,2 e 7 cm | side 4,4 0,4 4 cm]]",
     "c": "One square and four equal triangles."
    },
    {
     "w": "$16 + 4 \\times 14 = 72$ cm²",
     "r": "Each face is half of $4$ times $7$.",
     "rules": [
      [
       "Surface area of a pyramid",
       "base area $+$ each triangle $\\left(\\dfrac12 \\times \\text{side} \\times \\text{slant height}\\right)$",
       "$b = 4$, $s = 7$"
      ]
     ],
     "y": "The faces of a pyramid are its base and one triangle on every side."
    },
    {
     "k": "The faces total $56$ and the base adds $16$."
    }
   ],
   "marks": 1,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "d8-a-s-m4",
   "type": "mcq",
   "kind": "Volume",
   "stem": "A box is $8$ cm by $3$ cm by $\\dfrac12$ cm. What is its volume?",
   "opts": [
    {
     "t": "$48$ cm³",
     "fb": "Multiplying by $\\dfrac12$ halves.",
     "ok": false,
     "y": "Divided by the fraction."
    },
    {
     "t": "$12$ cm³",
     "fb": "Half of $24$.",
     "ok": true
    },
    {
     "t": "$24$ cm³",
     "fb": "The height is half a centimetre.",
     "ok": false,
     "y": "Ignored the height."
    },
    {
     "t": "$11\\dfrac12$ cm³",
     "fb": "Multiply the edges.",
     "ok": false,
     "y": "Added."
    }
   ],
   "sol": [
    {
     "p": "Multiply the base area by the height."
    },
    {
     "f": "[[solid box 8 3 1 | w 8 cm | d 3 cm | h 1/2 cm | cap Not to scale]]",
     "c": ""
    },
    {
     "w": "$24 \\times \\dfrac12 = 12$ cm³",
     "r": "Base $24$, height one half.",
     "rules": [
      [
       "Prism volume",
       "$V = Bh$, where $B$ is the area of the base",
       "$B = 24$"
      ]
     ],
     "y": "A prism is the same slice repeated up through its height."
    },
    {
     "k": "Two of these stacked make a $1$ cm high box of $24$."
    }
   ],
   "marks": 1,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "d8-a-s-f1",
   "type": "frq",
   "level": "On-level",
   "title": "An octagonal pyramid",
   "stem": "A pyramid has an eight-sided base.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "State its numbers of faces and edges.",
     "sol": [
      {
       "p": "Use the number of sides of the base."
      },
      {
       "f": "[[geo auto 190 180 | dash 4,0 2.828,0.99 | seg 4,0 0,6 | dash 2.828,0.99 0,1.4 | dash 2.828,0.99 0,6 | dash 0,1.4 -2.828,0.99 | dash 0,1.4 0,6 | dash -2.828,0.99 -4,0 | dash -2.828,0.99 0,6 | seg -4,0 -2.828,-0.99 | seg -4,0 0,6 | seg -2.828,-0.99 0,-1.4 | seg -2.828,-0.99 0,6 | seg 0,-1.4 2.828,-0.99 | seg 0,-1.4 0,6 | seg 2.828,-0.99 4,0 | seg 2.828,-0.99 0,6]]",
       "c": "One base, and one triangle on each of its $8$ sides."
      },
      {
       "w": "$8 + 1 = 9$ faces",
       "r": "Eight triangles and the base.",
       "m": "A1"
      },
      {
       "w": "$2 \\times 8 = 16$ edges",
       "r": "Eight round the base and eight slanting.",
       "m": "A1",
       "rules": [
        [
         "Counting a pyramid",
         "a pyramid with an $n$-sided base has $n + 1$ faces, $2n$ edges and $n + 1$ vertices",
         "$n = 8$"
        ]
       ],
       "y": "One base, plus one side face, one base edge and one slanting edge for each side, meeting at the apex."
      },
      {
       "k": "Faces plus $9$ corners is $18$, two above the $16$ edges."
      }
     ],
     "ans": "$9$ faces, $16$ edges"
    }
   ],
   "marks": 2,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "d8-a-s-f2",
   "type": "frq",
   "level": "On-level",
   "title": "A gift box",
   "stem": "Find the area of paper needed to cover the box exactly.\n\n[[solid box 9 6 4 | w 9 cm | d 6 cm | h 4 cm]]",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Give your answer in cm².",
     "sol": [
      {
       "p": "Three different faces, each twice."
      },
      {
       "f": "[[geo auto 280 230 | part 0,0 9,0 9,6 0,6 | name 4.5,3 54 | poly 0,6 9,6 9,10 0,10 | name 4.5,8 36 | poly 0,-4 9,-4 9,0 0,0 | name 4.5,-2 36 | poly -4,0 0,0 0,6 -4,6 | name -2,3 24 | poly 9,0 13,0 13,6 9,6 | name 11,3 24 | poly 0,10 9,10 9,16 0,16 | name 4.5,13 54 | side 9,-4 0,-4 9 cm | side 9,0 9,-4 4 cm | side -4,0 -4,6 6 cm]]",
       "c": "Unfold the box. Opposite faces are equal."
      },
      {
       "w": "$54 + 36 + 24 = 114$",
       "r": "Top, front and side.",
       "m": "M1"
      },
      {
       "w": "$2 \\times 114 = 228$",
       "r": "Opposite faces match.",
       "m": "M1"
      },
      {
       "w": "$228$ cm²",
       "r": "Include the unit.",
       "m": "A1",
       "rules": [
        [
         "Surface area of a prism",
         "$S =$ the sum of the areas of all the faces",
         "three pairs"
        ]
       ],
       "y": "A net lays every face out flat, each one once."
      },
      {
       "k": "The four walls are $120$ and the two $9$ by $6$ faces are $108$."
      }
     ],
     "ans": "$228$ cm²"
    }
   ],
   "marks": 3,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "d8-a-s-f3",
   "type": "frq",
   "level": "On-level",
   "title": "A paperweight",
   "stem": "A square pyramid has base edge $8$ cm and slant height $5$ cm.\n\n[[solid pyr 8 3 | w 8 cm | s 5 cm]]",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find its surface area.",
     "sol": [
      {
       "p": "Base and four triangles."
      },
      {
       "f": "[[geo auto 220 220 | part 0,0 8,0 8,8 0,8 | poly 0,0 8,0 4,-5 | poly 8,0 8,8 13,4 | poly 8,8 0,8 4,13 | poly 0,8 0,0 -5,4 | dash 8,4 13,4 | rt 8,4 8,8 13,4 | side 13,4 8,4 5 cm | side 8,8 0,8 8 cm | name 4,4 8 × 8]]",
       "c": "Unfold the pyramid into one square and four equal triangles."
      },
      {
       "w": "$8 \\times 8 = 64$",
       "r": "The square base.",
       "m": "M1"
      },
      {
       "w": "$4 \\times \\dfrac12 \\times 8 \\times 5 = 80$",
       "r": "The four faces.",
       "m": "M1"
      },
      {
       "w": "$144$ cm²",
       "r": "Add the two parts.",
       "m": "A1",
       "rules": [
        [
         "Surface area of a pyramid",
         "base area $+$ each triangle $\\left(\\dfrac12 \\times \\text{side} \\times \\text{slant height}\\right)$",
         "$b = 8$, $s = 5$"
        ]
       ],
       "y": "The faces of a pyramid are its base and one triangle on every side."
      },
      {
       "k": "Each face is $20$, so $64 + 20 + 20 + 20 + 20$ is $144$."
      }
     ],
     "ans": "$144$ cm²"
    }
   ],
   "marks": 3,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "d8-a-s-f4",
   "type": "frq",
   "level": "On-level",
   "title": "A planter",
   "stem": "A planter is $1.2$ m long, $0.5$ m wide and $0.4$ m deep.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the volume of soil that fills it.",
     "sol": [
      {
       "p": "Multiply the three edges."
      },
      {
       "f": "[[solid box 1.2 0.5 0.4 | w 1.2 m | d 0.5 m | h 0.4 m]]",
       "c": ""
      },
      {
       "w": "$1.2 \\times 0.5 \\times 0.4$",
       "r": "Length, width, depth.",
       "m": "M1"
      },
      {
       "w": "$0.24$ m³",
       "r": "Half of $1.2$ is $0.6$, then times $0.4$.",
       "m": "A1",
       "rules": [
        [
         "Prism volume",
         "$V = Bh$, where $B$ is the area of the base",
         "$B = 0.6$"
        ]
       ],
       "y": "A prism is the same slice repeated up through its height."
      },
      {
       "k": "In centimetres it is $240\\,000$ cm³, which is $0.24$ m³."
      }
     ],
     "ans": "$0.24$ m³"
    }
   ],
   "marks": 2,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "d8-a-s-f5",
   "type": "frq",
   "level": "Multistage",
   "title": "A cube",
   "stem": "A solid has $6$ square faces with edges of $5$ cm.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Name the solid and state its number of edges.",
     "sol": [
      {
       "p": "Six equal squares fit only one solid."
      },
      {
       "w": "A cube",
       "r": "All faces are matching squares.",
       "m": "A1"
      },
      {
       "w": "$12$ edges",
       "r": "Four on top, four below, four upright.",
       "m": "A1",
       "rules": [
        [
         "Counting a prism",
         "a prism with an $n$-sided base has $n + 2$ faces, $3n$ edges and $2n$ vertices",
         "$n = 4$"
        ]
       ],
       "y": "There are two bases with $n$ sides each, joined by $n$ upright edges and $n$ side faces."
      },
      {
       "k": "Each of the $6$ faces has $4$ sides and each edge is shared by two."
      }
     ],
     "ans": "cube, $12$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find its surface area.",
     "sol": [
      {
       "p": "Six equal faces."
      },
      {
       "f": "[[geo auto 230 260 | part 0,0 5,0 5,5 0,5 | name 2.5,2.5 25 | poly 0,5 5,5 5,10 0,10 | name 2.5,7.5 25 | poly 0,-5 5,-5 5,0 0,0 | name 2.5,-2.5 25 | poly -5,0 0,0 0,5 -5,5 | name -2.5,2.5 25 | poly 5,0 10,0 10,5 5,5 | name 7.5,2.5 25 | poly 0,10 5,10 5,15 0,15 | name 2.5,12.5 25 | side 5,-5 0,-5 5 cm | side 5,0 5,-5 5 cm | side -5,0 -5,5 5 cm]]",
       "c": "Unfold the cube into six equal squares."
      },
      {
       "w": "$6 \\times 25$",
       "r": "Area of one face is $25$.",
       "m": "M1"
      },
      {
       "w": "$150$ cm²",
       "r": "Total for all faces.",
       "m": "A1",
       "rules": [
        [
         "Surface area of a prism",
         "$S =$ the sum of the areas of all the faces",
         "six squares"
        ]
       ],
       "y": "A net lays every face out flat, each one once."
      },
      {
       "k": "Three pairs of $50$ cm² make $150$."
      }
     ],
     "ans": "$150$ cm²"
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
   "id": "d8-a-s-f6",
   "type": "frq",
   "level": "Multistage",
   "title": "A block and a point",
   "stem": "A block is a cube with edge $6$ cm. A square pyramid with base edge $6$ cm and slant height $4$ cm sits on top of it.",
   "hint": "sketch",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the volume of the cube.",
     "sol": [
      {
       "p": "A cube multiplies one edge three times."
      },
      {
       "w": "$6 \\times 6 \\times 6$",
       "r": "Three equal edges.",
       "m": "M1"
      },
      {
       "w": "$216$ cm³",
       "r": "Thirty six layers of six.",
       "m": "A1",
       "rules": [
        [
         "Prism volume",
         "$V = Bh$, where $B$ is the area of the base",
         "$B = 36$, $h = 6$"
        ]
       ],
       "y": "A prism is the same slice repeated up through its height."
      },
      {
       "k": "The base holds $36$ cubes and there are six layers."
      }
     ],
     "ans": "$216$ cm³"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Find the area of the outside of the whole solid, including the bottom.",
     "sol": [
      {
       "p": "The top of the cube and the pyramid base are hidden."
      },
      {
       "f": "[[geo auto | poly 0,0 6,0 6,6 0,6 | plain 0,6 6,6 3,10 | dash 3,10 3,6 | rt 3,6 6,6 3,10 | side 6,0 0,0 6 cm | side 6,6 6,0 6 cm | name 4.1,7 4 cm]]",
       "c": "The view facing one side: a square face with a triangular face above it. All four sides look like this, and the bottom adds one more square."
      },
      {
       "w": "$5 \\times 36 = 180$",
       "r": "Five cube faces still show.",
       "m": "M1"
      },
      {
       "w": "$4 \\times \\dfrac12 \\times 6 \\times 4 = 48$",
       "r": "Four triangles on top.",
       "m": "M1"
      },
      {
       "w": "$228$ cm²",
       "r": "Add the visible parts.",
       "m": "A1",
       "rules": [
        [
         "Surface area of a pyramid",
         "base area $+$ each triangle $\\left(\\dfrac12 \\times \\text{side} \\times \\text{slant height}\\right)$",
         "triangles only"
        ]
       ],
       "y": "The faces of a pyramid are its base and one triangle on every side."
      },
      {
       "k": "A cube is $216$; swapping its $36$ top for $48$ gives $228$."
      }
     ],
     "ans": "$228$ cm²"
    }
   ],
   "marks": 5,
   "pages": [
    3,
    4
   ],
   "calc": true
  }
 ],
 "setb": [
  {
   "id": "d8-b-s-m1",
   "type": "mcq",
   "kind": "Name the solid",
   "stem": "A solid has $6$ faces, all rectangles. What is it?",
   "opts": [
    {
     "t": "A hexagonal prism",
     "fb": "It has $8$ faces.",
     "ok": false,
     "y": "Read six as the base."
    },
    {
     "t": "A rectangular prism",
     "fb": "Three pairs of matching rectangles.",
     "ok": true
    },
    {
     "t": "A square pyramid",
     "fb": "It has triangular faces.",
     "ok": false,
     "y": "Ignored the shape of faces."
    },
    {
     "t": "A triangular prism",
     "fb": "It has $5$ faces.",
     "ok": false,
     "y": "Miscounted."
    }
   ],
   "sol": [
    {
     "p": "Match both the number and the shape of the faces."
    },
    {
     "w": "Six rectangles make a rectangular prism",
     "r": "Two bases and four sides.",
     "rules": [
      [
       "Counting a prism",
       "a prism with an $n$-sided base has $n + 2$ faces, $3n$ edges and $2n$ vertices",
       "$n = 4$"
      ]
     ],
     "y": "There are two bases with $n$ sides each, joined by $n$ upright edges and $n$ side faces."
    },
    {
     "k": "Its base has $4$ sides, giving $4 + 2 = 6$ faces."
    }
   ],
   "marks": 1,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "d8-b-s-m2",
   "type": "mcq",
   "kind": "Missing edge",
   "stem": "A cube has a surface area of $54$ cm². How long is an edge?",
   "opts": [
    {
     "t": "$6$ cm",
     "fb": "A $6$ cm cube has area $216$.",
     "ok": false,
     "y": "Used the face count."
    },
    {
     "t": "$3$ cm",
     "fb": "Each face is $9$ cm².",
     "ok": true
    },
    {
     "t": "$13.5$ cm",
     "fb": "There are six faces.",
     "ok": false,
     "y": "Divided by $4$."
    },
    {
     "t": "$9$ cm",
     "fb": "That is the area of one face.",
     "ok": false,
     "y": "Gave a face."
    }
   ],
   "sol": [
    {
     "p": "Find one face, then its side."
    },
    {
     "f": "[[geo auto 230 260 | part 0,0 3,0 3,3 0,3 | name 1.5,1.5 ? | poly 0,3 3,3 3,6 0,6 | name 1.5,4.5 ? | poly 0,-3 3,-3 3,0 0,0 | name 1.5,-1.5 ? | poly -3,0 0,0 0,3 -3,3 | name -1.5,1.5 ? | poly 3,0 6,0 6,3 3,3 | name 4.5,1.5 ? | poly 0,6 3,6 3,9 0,9 | name 1.5,7.5 ? | side 3,-3 0,-3 s | side 3,0 3,-3 s | side -3,0 -3,3 s]]",
     "c": "The six squares of the net share $54$ cm² equally. The edge is $s$."
    },
    {
     "w": "$54 \\div 6 = 9$ and $3 \\times 3 = 9$",
     "r": "The side of a square of area $9$ is $3$.",
     "rules": [
      [
       "Surface area of a prism",
       "$S =$ the sum of the areas of all the faces",
       "six squares"
      ]
     ],
     "y": "A net lays every face out flat, each one once."
    },
    {
     "k": "Six squares of side $3$ cover $54$."
    }
   ],
   "marks": 1,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "d8-b-s-m3",
   "type": "mcq",
   "kind": "Faces only",
   "stem": "A square pyramid has base edge $10$ cm and slant height $6$ cm. What is the area of its four triangles?",
   "opts": [
    {
     "t": "$220$ cm²",
     "fb": "The base was not asked for.",
     "ok": false,
     "y": "Added the base."
    },
    {
     "t": "$30$ cm²",
     "fb": "There are four faces.",
     "ok": false,
     "y": "Gave one face."
    },
    {
     "t": "$240$ cm²",
     "fb": "A triangle is half of base times height.",
     "ok": false,
     "y": "Forgot the half."
    },
    {
     "t": "$120$ cm²",
     "fb": "Four faces of $30$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "Find one triangle and multiply by four."
    },
    {
     "f": "[[geo auto 220 220 | plain 0,0 10,0 10,10 0,10 | poly 0,0 10,0 5,-6 | poly 10,0 10,10 16,5 | poly 10,10 0,10 5,16 | poly 0,10 0,0 -6,5 | dash 10,5 16,5 | rt 10,5 10,10 16,5 | side 16,5 10,5 6 cm | side 10,10 0,10 10 cm]]",
     "c": "Only the four shaded triangles count."
    },
    {
     "w": "$4 \\times 30 = 120$ cm²",
     "r": "Each is half of $10$ times $6$.",
     "rules": [
      [
       "Surface area of a pyramid",
       "base area $+$ each triangle $\\left(\\dfrac12 \\times \\text{side} \\times \\text{slant height}\\right)$",
       "triangles only"
      ]
     ],
     "y": "The faces of a pyramid are its base and one triangle on every side."
    },
    {
     "k": "The base distance $40$ times half of $6$ is $120$."
    }
   ],
   "marks": 1,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "d8-b-s-m4",
   "type": "mcq",
   "kind": "Missing height",
   "stem": "A box has volume $90$ cm³ and a base $6$ cm by $5$ cm. What is its height?",
   "opts": [
    {
     "t": "$18$ cm",
     "fb": "That divides by the width only.",
     "ok": false,
     "y": "Divided by $5$."
    },
    {
     "t": "$3$ cm",
     "fb": "The base is $30$ cm² and $30 \\times 3 = 90$.",
     "ok": true
    },
    {
     "t": "$79$ cm",
     "fb": "Volume is a product.",
     "ok": false,
     "y": "Subtracted."
    },
    {
     "t": "$15$ cm",
     "fb": "Divide by the whole base area.",
     "ok": false,
     "y": "Divided by one edge."
    }
   ],
   "sol": [
    {
     "p": "Divide the volume by the base area."
    },
    {
     "f": "[[solid box 6 5 3 | w 6 cm | d 5 cm | h h]]",
     "c": ""
    },
    {
     "w": "$90 \\div 30 = 3$ cm",
     "r": "The base holds $30$ cubes per layer.",
     "rules": [
      [
       "Prism volume",
       "$V = Bh$, where $B$ is the area of the base",
       "$B = 30$"
      ]
     ],
     "y": "A prism is the same slice repeated up through its height."
    },
    {
     "k": "Three layers of $30$ make $90$."
    }
   ],
   "marks": 1,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "d8-b-s-f1",
   "type": "frq",
   "level": "On-level",
   "title": "A heptagonal prism",
   "stem": "A prism has a seven-sided base.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "State its numbers of faces and vertices.",
     "sol": [
      {
       "p": "Two bases with seven corners each."
      },
      {
       "w": "$7 + 2 = 9$ faces",
       "r": "Seven rectangles and two bases.",
       "m": "A1"
      },
      {
       "w": "$2 \\times 7 = 14$ vertices",
       "r": "Seven on each base.",
       "m": "A1",
       "rules": [
        [
         "Counting a prism",
         "a prism with an $n$-sided base has $n + 2$ faces, $3n$ edges and $2n$ vertices",
         "$n = 7$"
        ]
       ],
       "y": "There are two bases with $n$ sides each, joined by $n$ upright edges and $n$ side faces."
      },
      {
       "k": "There are $21$ edges, and $9 + 14$ is two more than that."
      }
     ],
     "ans": "$9$ faces, $14$ vertices"
    }
   ],
   "marks": 2,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "d8-b-s-f2",
   "type": "frq",
   "level": "On-level",
   "title": "Painting a block",
   "stem": "A block is $12$ cm long, $5$ cm wide and $2$ cm high.",
   "hint": "sketch",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "All faces except the bottom are painted. Find the painted area.",
     "sol": [
      {
       "p": "Take the bottom from the full surface."
      },
      {
       "f": "[[solid box 12 5 2 | w 12 cm | d 5 cm | h 2 cm]]",
       "c": "Sketch the block. Its faces come in pairs: $12 \\times 5$, $12 \\times 2$ and $5 \\times 2$."
      },
      {
       "w": "$2(60 + 24 + 10) = 188$",
       "r": "The whole surface first.",
       "m": "M1"
      },
      {
       "w": "$188 - 60$",
       "r": "Remove the bottom face.",
       "m": "M1"
      },
      {
       "w": "$128$ cm²",
       "r": "What gets paint.",
       "m": "A1",
       "rules": [
        [
         "Surface area of a prism",
         "$S =$ the sum of the areas of all the faces",
         "minus one face"
        ]
       ],
       "y": "A net lays every face out flat, each one once."
      },
      {
       "k": "Top $60$, two sides $48$ and two ends $20$ give $128$."
      }
     ],
     "ans": "$128$ cm²"
    }
   ],
   "marks": 3,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "d8-b-s-f3",
   "type": "frq",
   "level": "On-level",
   "title": "A pyramid from its net",
   "stem": "The net of a square pyramid has a square of side $7$ cm with a triangle of height $6$ cm on each side.",
   "hint": "sketch",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find the surface area.",
     "sol": [
      {
       "p": "Add the square and the four triangles of the net."
      },
      {
       "f": "[[geo auto | poly 0,0 7,0 7,7 0,7 | plain 0,0 7,0 3.5,-6 | plain 7,0 7,7 13,3.5 | plain 0,7 7,7 3.5,13 | plain 0,0 0,7 -6,3.5 | dash 3.5,0 3.5,-6 | name 3.5,3.5 7×7 | name 4.7,-2.7 6]]",
       "c": "One square and four equal triangles."
      },
      {
       "w": "$7 \\times 7 = 49$",
       "r": "The middle square.",
       "m": "M1"
      },
      {
       "w": "$4 \\times \\dfrac12 \\times 7 \\times 6 = 84$",
       "r": "The four flaps.",
       "m": "M1"
      },
      {
       "w": "$133$ cm²",
       "r": "Total area of the net.",
       "m": "A1",
       "rules": [
        [
         "Surface area of a pyramid",
         "base area $+$ each triangle $\\left(\\dfrac12 \\times \\text{side} \\times \\text{slant height}\\right)$",
         "$b = 7$, $s = 6$"
        ]
       ],
       "y": "The faces of a pyramid are its base and one triangle on every side."
      },
      {
       "k": "Each flap is $21$, and $49 + 4 \\times 21$ is $133$."
      }
     ],
     "ans": "$133$ cm²"
    }
   ],
   "marks": 3,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "d8-b-s-f4",
   "type": "frq",
   "level": "On-level",
   "title": "Cereal",
   "stem": "A cereal box is $\\dfrac14$ m long, $\\dfrac15$ m wide and $\\dfrac{3}{10}$ m tall.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find its volume in m³.",
     "sol": [
      {
       "p": "Multiply the three fractions."
      },
      {
       "f": "[[solid box 0.25 0.2 0.3 | w 1/4 m | d 1/5 m | h 3/10 m]]",
       "c": ""
      },
      {
       "w": "$\\dfrac14 \\times \\dfrac15 \\times \\dfrac{3}{10}$",
       "r": "Edges multiplied together.",
       "m": "M1"
      },
      {
       "w": "$\\dfrac{3}{200}$ m³",
       "r": "Tops give $3$, bottoms $200$.",
       "m": "A1",
       "rules": [
        [
         "Multiplying fractions",
         "$\\dfrac ab \\cdot \\dfrac cd = \\dfrac{ac}{bd}$",
         "three edges"
        ]
       ],
       "y": "Taking $\\dfrac ab$ of $\\dfrac cd$ cuts into $b$ times as many parts and keeps $a$ times as many of them."
      },
      {
       "k": "In decimals, $0.25 \\times 0.2 \\times 0.3 = 0.015$."
      }
     ],
     "ans": "$\\dfrac{3}{200}$ m³"
    }
   ],
   "marks": 2,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "d8-b-s-f5",
   "type": "frq",
   "level": "Multistage",
   "title": "A prism with square ends",
   "stem": "A prism has square ends of side $3$ cm and is $8$ cm long.",
   "hint": "sketch",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "State its numbers of faces and edges.",
     "sol": [
      {
       "p": "A square end has four sides."
      },
      {
       "f": "[[solid box 8 3 3 | w 8 cm | d 3 cm | h 3 cm]]",
       "c": "The two ends are squares. Four rectangles join them."
      },
      {
       "w": "$6$ faces",
       "r": "Two squares and four rectangles.",
       "m": "A1"
      },
      {
       "w": "$12$ edges",
       "r": "Four per end and four joining.",
       "m": "A1",
       "rules": [
        [
         "Counting a prism",
         "a prism with an $n$-sided base has $n + 2$ faces, $3n$ edges and $2n$ vertices",
         "$n = 4$"
        ]
       ],
       "y": "There are two bases with $n$ sides each, joined by $n$ upright edges and $n$ side faces."
      },
      {
       "k": "A shoe box has the same counts."
      }
     ],
     "ans": "$6$, $12$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find its surface area.",
     "sol": [
      {
       "p": "Two squares and four equal rectangles."
      },
      {
       "w": "$2 \\times 9 + 4 \\times 24$",
       "r": "Ends and sides.",
       "m": "M1"
      },
      {
       "w": "$114$ cm²",
       "r": "Add $18$ and $96$.",
       "m": "A1",
       "rules": [
        [
         "Surface area of a prism",
         "$S =$ the sum of the areas of all the faces",
         "ends and sides"
        ]
       ],
       "y": "A net lays every face out flat, each one once."
      },
      {
       "k": "Unfolded, the sides form a $12$ by $8$ strip of $96$, plus $18$."
      }
     ],
     "ans": "$114$ cm²"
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
   "id": "d8-b-s-f6",
   "type": "frq",
   "level": "Multistage",
   "title": "Two containers",
   "stem": "Box P is a $4$ cm cube. Box Q is $8$ cm by $4$ cm by $2$ cm.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Show that the two boxes have the same volume.",
     "sol": [
      {
       "p": "Work out both products."
      },
      {
       "f": "[[solid box 4 4 4 | w 4 cm | d 4 cm | h 4 cm | box 8 4 2 | w 8 cm | d 4 cm | h 2 cm]]",
       "c": "Box P is on the left and Box Q on the right."
      },
      {
       "w": "$4 \\times 4 \\times 4 = 64$",
       "r": "Box P.",
       "m": "M1"
      },
      {
       "w": "$8 \\times 4 \\times 2 = 64$ so they match",
       "r": "Box Q.",
       "m": "R1",
       "rules": [
        [
         "Prism volume",
         "$V = Bh$, where $B$ is the area of the base",
         "two boxes"
        ]
       ],
       "y": "A prism is the same slice repeated up through its height."
      },
      {
       "k": "Halving one edge and doubling another keeps the product."
      }
     ],
     "ans": "$64$ cm³ each"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Which box uses less card, and by how much?",
     "sol": [
      {
       "p": "Compare the two surface areas."
      },
      {
       "w": "P: $6 \\times 16 = 96$",
       "r": "Six equal squares.",
       "m": "M1"
      },
      {
       "f": "[[geo auto 280 230 | part 0,0 8,0 8,4 0,4 | name 4,2 32 | poly 0,4 8,4 8,6 0,6 | name 4,5 16 | poly 0,-2 8,-2 8,0 0,0 | name 4,-1 16 | poly -2,0 0,0 0,4 -2,4 | name -1,2 8 | poly 8,0 10,0 10,4 8,4 | name 9,2 8 | poly 0,6 8,6 8,10 0,10 | name 4,8 32 | side 8,-2 0,-2 8 cm | side 8,0 8,-2 2 cm | side -2,0 -2,4 4 cm]]",
       "c": "The net of Box Q has three pairs of equal faces."
      },
      {
       "w": "Q: $2(32 + 16 + 8) = 112$",
       "r": "Three pairs.",
       "m": "M1"
      },
      {
       "w": "P by $16$ cm²",
       "r": "Subtract $96$ from $112$.",
       "m": "A1",
       "rules": [
        [
         "Surface area of a prism",
         "$S =$ the sum of the areas of all the faces",
         "compare"
        ]
       ],
       "y": "A net lays every face out flat, each one once."
      },
      {
       "k": "The cube is the more compact shape, so it needs less."
      }
     ],
     "ans": "P, by $16$ cm²"
    }
   ],
   "marks": 5,
   "pages": [
    3,
    4
   ],
   "calc": true
  }
 ]
};
